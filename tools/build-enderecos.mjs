// Prepara os endereços do site para o Google e para as prévias de link (AGENTS.md §2.11). Roda antes do build:sw.
//   1. <head> da estante, do sobre.html e de cada parte publicada: título, descrição, endereço canônico, hreflang e
//      prévia de link, entre os marcadores `enderecos:inicio` e `enderecos:fim` (não edite ali: edite tools/enderecos-textos.mjs).
//   2. Os endereços em inglês (`parte-N.en.html`, `index.en.html`, `sobre.en.html`): cópias GERADAS da página em português,
//      com o <head> em inglês. O texto do livro continua vindo de <livro>/traducoes/; o motor lê o idioma do endereço.
//   3. O sitemap.xml, com todas as páginas públicas. `lastmod` só muda quando o conteúdo da página muda (hash no comentário).
// Rascunhos (`rascunho: true`) ganham `noindex` e ficam fora do sitemap.
// Uso: npm run build:enderecos   (já incluído em `npm run build:sw` e `npm run build`)
import { readFileSync, writeFileSync, existsSync, globSync, rmSync } from 'node:fs';
import { createHash } from 'node:crypto';
import vm from 'node:vm';
import { SITE, IDIOMAS, PAGINAS, PARTES } from './enderecos-textos.mjs';

const TRADUZIDOS = Object.keys(IDIOMAS).filter(c => c !== 'pt');
const avisos = [];
const ler = (f) => readFileSync(f, 'utf8');
const gravar = (f, texto) => { if (!existsSync(f) || ler(f) !== texto) writeFileSync(f, texto); };
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const comIdioma = (arquivo, cod) => cod === 'pt' ? arquivo : arquivo.replace(/\.html$/, `.${cod}.html`);

/* ---------- Leitura dos livros ---------- */
function lerLivro(html) {
    const bloco = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]).find(c => c.includes('window.LIVRO'));
    const contexto = { window: {} };
    vm.runInNewContext(bloco, contexto);
    return contexto.window.LIVRO;
}

function lerTraducao(pasta, n, cod) {
    const arquivo = `${pasta}/traducoes/parte-${n}.${cod}.js`;
    if (!existsSync(arquivo)) return null;
    const contexto = { window: {} };
    vm.runInNewContext(ler(arquivo), contexto);
    return { ...contexto.window.TRADUCOES[cod], arquivo };
}

/* ---------- Blocos gerados ---------- */
const INICIO = '<!-- enderecos:inicio (gerado por tools/build-enderecos.mjs; textos em tools/enderecos-textos.mjs) -->';
const FIM = '<!-- enderecos:fim -->';

/* `versoes`: { pt: url, en: url } das páginas equivalentes, que se apontam umas às outras (hreflang) */
function cabeca({ cod, titulo, descricao, url, imagem, alt, versoes, noindex }) {
    const id = IDIOMAS[cod];
    const linhas = [INICIO, `<title>${esc(titulo)}</title>`, `<meta name="description" content="${esc(descricao)}">`];
    if (noindex) linhas.push('<meta name="robots" content="noindex">');
    else {
        linhas.push(`<link rel="canonical" href="${url}">`);
        if (Object.keys(versoes).length > 1) for (const [c, u] of Object.entries(versoes)) linhas.push(`<link rel="alternate" hreflang="${IDIOMAS[c].hreflang}" href="${u}">`);
    }
    linhas.push(
        '<!-- Prévia do link no WhatsApp, redes sociais etc. (Open Graph); a imagem precisa de endereço absoluto -->',
        '<meta property="og:type" content="website">',
        `<meta property="og:site_name" content="${esc(id.marca)}">`,
        `<meta property="og:locale" content="${id.locale}">`,
        `<meta property="og:url" content="${url}">`,
        `<meta property="og:title" content="${esc(titulo)}">`,
        `<meta property="og:description" content="${esc(descricao)}">`,
        `<meta property="og:image" content="${SITE}${imagem}">`,
        '<meta property="og:image:type" content="image/jpeg">',
        '<meta property="og:image:width" content="1200">',
        '<meta property="og:image:height" content="630">',
        `<meta property="og:image:alt" content="${esc(alt)}">`,
        '<meta name="twitter:card" content="summary_large_image">',
        FIM
    );
    return linhas.map((l, i) => (i ? '    ' : '') + l).join('\n');
}

/* Troca o bloco marcado; na primeira vez, entra no lugar do <title> */
function porCabeca(html, bloco, arquivo) {
    const marcado = /<!-- enderecos:inicio[\s\S]*?<!-- enderecos:fim -->/;
    if (marcado.test(html)) return html.replace(marcado, () => bloco);
    if (!/<title>[^<]*<\/title>/.test(html)) throw new Error(`${arquivo}: sem <title> no <head>`);
    return html.replace(/<title>[^<]*<\/title>/, () => bloco);
}

/* Sem JavaScript, o livro não abre: o <noscript> deixa o título, a descrição e os capítulos legíveis (outros buscadores) */
function semScript({ cod, titulo, descricao, capitulos, versoes, arquivo }) {
    const id = IDIOMAS[cod];
    const outros = Object.keys(versoes).filter(c => c !== cod);
    const nome = arquivo.split('/').pop();
    return `<!-- sem-script:inicio (gerado por tools/build-enderecos.mjs) --><noscript><main lang="${id.lang}">
    <h1>${esc(titulo)}</h1>
    <p>${esc(descricao)}</p>
    <h2>${esc(id.sumario)}</h2>
    <ul>
${capitulos.map(c => `        <li>${esc(c)}</li>`).join('\n')}
    </ul>
    <p>${esc(id.noscript)}</p>
    <p><a href="../${comIdioma('index.html', cod)}">${esc(id.estante)}</a>${outros.map(c => ` · <a href="./${comIdioma(nome, c)}" hreflang="${IDIOMAS[c].hreflang}">${c === 'pt' ? 'Português' : c === 'en' ? 'English' : c}</a>`).join('')}</p>
</main></noscript><!-- sem-script:fim -->`;
}

function porSemScript(html, bloco) {
    const marcado = /<!-- sem-script:inicio[\s\S]*?<!-- sem-script:fim -->/;
    if (marcado.test(html)) return html.replace(marcado, () => bloco);
    return html.replace(/<body[^>]*>/, m => `${m}\n${bloco}`);
}

/* A versão em outro idioma é a página em português com outro <head>; o aviso no topo evita edição à mão */
function copiaNoIdioma(html, cod, origem) {
    return html
        .replace(/<!DOCTYPE html>\s*/i, `<!DOCTYPE html>\n<!-- GERADO por tools/build-enderecos.mjs a partir de ${origem}: não edite este arquivo, edite o original e rode npm run build. -->\n`)
        .replace(/<html lang="pt-BR">/, `<html lang="${IDIOMAS[cod].lang}">`);
}

/* ---------- Páginas ---------- */
const publicadas = [];   // { url, conteudo } na ordem do sitemap
const geradas = new Set();

for (const [arquivo, pagina] of Object.entries(PAGINAS)) {
    const versoes = Object.fromEntries(Object.keys(IDIOMAS).map(c => [c, SITE + (c === 'pt' ? pagina.endereco : comIdioma(arquivo, c))]));
    const dicionario = ler('assets/js/i18n-site.js');
    let original = ler(arquivo);
    for (const cod of Object.keys(IDIOMAS)) {
        const tx = pagina[cod];
        if (!dicionario.includes(`'${tx.titulo}'`)) avisos.push(`${arquivo} (${cod}): o título "${tx.titulo}" não é o mesmo do assets/js/i18n-site.js`);
        const bloco = cabeca({ cod, ...tx, url: versoes[cod], imagem: pagina.imagem, versoes });
        let html = porCabeca(original, bloco, arquivo);
        if (cod === 'pt') original = html;
        else {
            // Links para as outras páginas do site já no idioma (o i18n-site.js faz o mesmo ao trocar a bandeirinha)
            html = copiaNoIdioma(html, cod, arquivo).replace(/(<a\b[^>]*\bhref="\.\/(?:[a-z-]+\/parte-\d+|index|sobre))\.html"/g, `$1.${cod}.html"`);
            geradas.add(comIdioma(arquivo, cod));
        }
        gravar(comIdioma(arquivo, cod), html);
        publicadas.push({ url: versoes[cod], conteudo: html });
    }
}

const partes = globSync('*/parte-*.html').map(f => f.replace(/\\/g, '/')).filter(f => /\/parte-[^/.]+\.html$/.test(f)).sort();
for (const arquivo of partes) {
    let original = ler(arquivo);
    const livro = lerLivro(original);
    const chave = arquivo.replace(/\.html$/, '');
    const pasta = arquivo.split('/')[0];
    const rascunho = !!livro.rascunho;
    const traducoes = Object.fromEntries(TRADUZIDOS.map(c => [c, rascunho ? null : lerTraducao(pasta, livro.parte, c)]));
    // Só entram no hreflang (e no sitemap) os idiomas em que a parte existe de verdade
    const versoes = Object.fromEntries(Object.keys(IDIOMAS).filter(c => c === 'pt' || traducoes[c]).map(c => [c, SITE + comIdioma(arquivo, c)]));
    const nomeImagem = `assets/icones/compartilhar/${pasta}-parte-${livro.parte}.jpg`;
    const imagem = existsSync(nomeImagem) ? nomeImagem : `assets/icones/compartilhar-${pasta}.jpg`;
    if (!rascunho && imagem !== nomeImagem) avisos.push(`${arquivo}: sem imagem de prévia própria (rode: npm run build:previas)`);

    for (const cod of Object.keys(IDIOMAS)) {
        if (rascunho && cod !== 'pt') continue;
        const tr = cod === 'pt' ? null : traducoes[cod];
        const textos = PARTES[chave] || {};
        const no = tr || cod === 'pt' ? cod : 'pt';   // parte sem tradução: o endereço existe (os links do idioma não quebram), em português e fora do Google
        const capa = { ...livro.paginas[0], ...(tr ? tr.paginas[0] : {}) };
        // Mesma fórmula de tituloDaAba() em assets/js/livro.js
        const titulo = `${(tr && tr.obra) || livro.obra}, ${capa.titulo} — ${IDIOMAS[no].marca}`;
        let descricao = textos[no];
        if (!descricao) {
            if (!rascunho) avisos.push(`${arquivo} (${no}): falta a descrição em tools/enderecos-textos.mjs (usei o começo da capa)`);
            descricao = String(capa.texto || '').replace(/\{\{([^|}]*)[^}]*\}\}/g, (m, p) => p.toLowerCase()).replace(/\s+/g, ' ').trim().slice(0, 157).replace(/\s\S*$/, '…');
        }
        const alt = (tr && tr.textos && tr.textos[livro.paginas[0].cena.alt]) || livro.paginas[0].cena.alt || titulo;
        const bloco = cabeca({ cod: no, titulo, descricao, url: versoes[no], imagem, alt, versoes, noindex: rascunho || no !== cod });
        const capitulos = livro.paginas.slice(1).map((p, i) => {
            const t = tr && tr.paginas[i + 1] ? { ...p, ...tr.paginas[i + 1] } : p;
            return [t.capitulo, t.titulo].filter(Boolean).join(': ');
        });
        let html = porCabeca(original, bloco, arquivo);
        html = porSemScript(html, semScript({ cod: no, titulo, descricao, capitulos, versoes, arquivo }));
        if (cod === 'pt') original = html;
        else {
            html = copiaNoIdioma(html, cod, arquivo.split('/').pop());
            geradas.add(comIdioma(arquivo, cod));
        }
        gravar(comIdioma(arquivo, cod), html);
        if (!rascunho && no === cod) publicadas.push({ url: versoes[cod], conteudo: html + (tr ? ler(tr.arquivo) : '') });
    }
}

// Cópias que sobraram (parte apagada, renomeada ou que voltou a ser rascunho)
for (const f of [...globSync('*.html'), ...globSync('*/parte-*.html')].map(f => f.replace(/\\/g, '/'))) {
    if (new RegExp(`\\.(${TRADUZIDOS.join('|')})\\.html$`).test(f) && !geradas.has(f)) { rmSync(f); console.log(`removido: ${f}`); }
}

/* ---------- sitemap.xml ---------- */
// O Google só usa o lastmod se ele for confiável: a data muda quando o conteúdo muda, e o hash fica no comentário.
// dom-quixote/, dom-quixote/volume-2/ e robin-hood/ ficam de fora: são só redirecionamentos para a estante.
const antigo = existsSync('sitemap.xml') ? ler('sitemap.xml') : '';
const antes = new Map([...antigo.matchAll(/<loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod><\/url>(?: <!-- (\w+) -->)?/g)].map(m => [m[1], { data: m[2], hash: m[3] }]));
const hoje = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Recife' }).format(new Date());
const linhas = publicadas.map(({ url, conteudo }) => {
    const hash = createHash('sha256').update(conteudo).digest('hex').slice(0, 10);
    const a = antes.get(url);
    return `  <url><loc>${url}</loc><lastmod>${a && a.hash === hash ? a.data : hoje}</lastmod></url> <!-- ${hash} -->`;
});
gravar('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<!-- GERADO por tools/build-enderecos.mjs: não edite à mão. -->\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${linhas.join('\n')}\n</urlset>\n`);

for (const a of avisos) console.warn('⚠️ ', a);
console.log(`Endereços prontos: ${publicadas.length} páginas no sitemap.xml, ${geradas.size} geradas em ${TRADUZIDOS.join(', ')}.`);
