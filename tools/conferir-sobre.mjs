// Confere a página para adultos (sobre.html + assets/js/sobre.js) contra os livros de verdade.
// Nasceu em 2026-12-28: a aba Acervo dizia "só em português" de livros já traduzidos e tinha perdido uma parte inteira.
// Erros (saída 1): chave de texto sem tradução ou sobrando; parte publicada fora do acervo; rascunho dentro dele;
// número de páginas, título, total de partes ou capa que não batem com o livro. Rode com: npm run conferir:sobre
import { readFileSync, existsSync, globSync } from 'node:fs';
import vm from 'node:vm';

const erros = [];
const html = readFileSync('sobre.html', 'utf8');
const contexto = {};
vm.runInNewContext(readFileSync('assets/js/sobre.js', 'utf8'), contexto);
const TEXTOS = contexto.TEXTOS_SOBRE;

function livroDoHtml(arquivo) {
    const bloco = [...readFileSync(arquivo, 'utf8').matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]).find(c => c.includes('window.LIVRO'));
    if (!bloco) return null;
    const c = { window: {} };
    vm.runInNewContext(bloco, c);
    return c.window.LIVRO;
}
function tituloTraduzido(arquivo, idioma) {
    const js = arquivo.replace(/parte-(\d+)\.html$/, `traducoes/parte-$1.${idioma}.js`);
    if (!existsSync(js)) return null;
    const c = { window: {} };
    vm.runInNewContext(readFileSync(js, 'utf8'), c);
    return c.window.TRADUCOES[idioma].paginas[0].titulo;
}
const semNumero = (t) => String(t).replace(/^(?:(?:Parte|Part|Partie)\s+\d+|Posfácio|Afterword|Postface|Epílogo)\s*:\s*/, '').trim();
const limpo = (t) => String(t).replace(/&amp;/g, '&').replace(/\u00a0/g, ' ').replace(/[’']/g, "'").trim();

/* 1. Toda chave do HTML existe nos três idiomas, e nenhuma sobra */
const chaves = new Set([...html.matchAll(/data-t(?:-aria)?="([^"]+)"/g)].map(m => m[1]));
for (const [idioma, tx] of Object.entries(TEXTOS)) {
    for (const k of chaves) if (!tx[k]) erros.push(`assets/js/sobre.js (${idioma}): falta a tradução de "${k}"`);
    for (const k of Object.keys(tx)) if (k !== 'parte' && !chaves.has(k)) erros.push(`assets/js/sobre.js (${idioma}): "${k}" não é usada em sobre.html`);
}

/* 2. O acervo é o que está publicado */
const cartoes = new Map([...html.matchAll(/<a class="parte" href="\.\/([^"]+)">([\s\S]*?)<\/a>/g)].map(m => [m[1], m[2]]));
const publicadas = globSync('*/parte-*.html').map(f => f.replace(/\\/g, '/')).filter(f => /\/parte-\d+\.html$/.test(f))
    .map(f => [f, livroDoHtml(f)]).filter(([, l]) => l && !l.rascunho);
for (const [arquivo, livro] of publicadas) {
    const cartao = cartoes.get(arquivo);
    if (!cartao) { erros.push(`sobre.html: ${arquivo} está publicada e não aparece no acervo`); continue; }
    const paginas = Number((cartao.match(/data-paginas="(\d+)"/) || [])[1]);
    if (paginas !== livro.paginas.length || !cartao.includes(`· ${livro.paginas.length} páginas`)) erros.push(`sobre.html: ${arquivo} tem ${livro.paginas.length} páginas, e o acervo diz outra coisa`);
    const [, chave, titulo] = cartao.match(/<strong data-t="([^"]+)">([^<]*)</) || [];
    if (limpo(titulo) !== limpo(semNumero(livro.paginas[0].titulo))) erros.push(`sobre.html: ${arquivo} se chama "${semNumero(livro.paginas[0].titulo)}", e o acervo diz "${titulo}"`);
    for (const idioma of Object.keys(TEXTOS)) {
        const t = tituloTraduzido(arquivo, idioma);
        if (t && limpo(TEXTOS[idioma][chave]) !== limpo(semNumero(t))) erros.push(`assets/js/sobre.js (${idioma}): ${arquivo} se chama "${semNumero(t)}", e "${chave}" diz "${TEXTOS[idioma][chave]}"`);
    }
    const capa = (cartao.match(/<img src="\.\/([^"]+)"/) || [])[1];
    if (!capa || !existsSync(capa)) erros.push(`sobre.html: ${arquivo} está sem a capa (${capa})`);
}
for (const arquivo of cartoes.keys()) if (!publicadas.some(([f]) => f === arquivo)) erros.push(`sobre.html: ${arquivo} está no acervo, mas não está publicada`);

/* 3. Os números do alto da página */
const obras = new Set(publicadas.map(([f]) => f.split('/')[0])).size;
const contadas = publicadas.filter(([, l]) => !l.posfacio).length;   // o posfácio fecha a obra, fora da conta das partes
const numero = (idioma, chave) => parseInt(idioma ? TEXTOS[idioma][chave] : (html.match(new RegExp(`data-t="${chave}">([^<]*)<`)) || [])[1], 10);
for (const idioma of [null, ...Object.keys(TEXTOS)]) {
    if (numero(idioma, 'fato1a') !== obras) erros.push(`página sobre (${idioma || 'pt'}): são ${obras} obras publicadas ("fato1a")`);
    if (numero(idioma, 'fato1b') !== contadas) erros.push(`página sobre (${idioma || 'pt'}): são ${contadas} partes publicadas ("fato1b")`);
}

erros.forEach(e => console.log(`❌ ${e}`));
console.log(erros.length ? `\n${erros.length} erro(s) na página sobre.` : `✅ Página sobre: ${chaves.size} textos em 4 idiomas; ${contadas} partes e ${publicadas.length - contadas} posfácio(s) conferidos com os livros.`);
process.exit(erros.length ? 1 : 0);
