// Tradução capítulo a capítulo, por uma equipe de especialistas (docs/EQUIPE-TRADUCAO.md).
//
//   node tools/traducao-capitulos.mjs preparar <livro> <parte> <idioma>
//       Cria docs/traducao/<livro>-<idioma>/parte-N/pt/pagina-NN.json: tudo o que a equipe traduz numa página
//       (capítulo, título, texto com as frases numeradas como o motor numera, cartões da atividade, textos soltos
//       da cena e os pontos de sincronia da narração), e pt/geral.json (o que não é de uma página só).
//       Não mexe em en/ nem em mural/ (o trabalho da equipe).
//
//   node tools/traducao-capitulos.mjs montar <livro> <parte> <idioma>
//       Junta <idioma>/pagina-NN.json + <idioma>/geral.json em <livro>/traducoes/parte-N.<idioma>.js e confere
//       o que o `conferir:traducoes` não vê: parágrafos e frases alinhados nas páginas com sincronia da narração
//       e as palavras de âncora ({ palavra }) presentes na frase traduzida.
//
//   node tools/traducao-capitulos.mjs conferir <livro> <parte> <idioma> [NN]
//       Só a conferência de alinhamento (de uma página, ou de todas as que já existem em <idioma>/).
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import vm from 'node:vm';

const require = createRequire(import.meta.url);
const Texto = require('../assets/js/texto.js');

const [cmd, livroDir, parteStr, idioma, soPagina] = process.argv.slice(2);
if (!cmd || !livroDir || !parteStr || !idioma) {
    console.log('uso: node tools/traducao-capitulos.mjs preparar|montar|conferir <livro> <parte> <idioma> [NN]');
    process.exit(2);
}
const parte = Number(parteStr);
const base = `docs/traducao/${livroDir}-${idioma}/parte-${parte}`;
const nn = (i) => String(i).padStart(2, '0');

function carregarLivro() {
    const html = readFileSync(`${livroDir}/parte-${parte}.html`, 'utf8');
    const bloco = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]).find(c => c.includes('window.LIVRO'));
    const contexto = { window: {} };
    vm.runInNewContext(bloco, contexto);
    return { livro: contexto.window.LIVRO, fonte: bloco };
}

/* Tipografia do idioma, aplicada ao montar e ao conferir: a equipe escreve com espaços e apóstrofos comuns.
   Francês: espaço que não quebra antes de ! ? : ; » e depois de «, e apóstrofo curvo.
   Inglês: apóstrofo curvo (it's, Hans's, the boys' boots); as aspas a equipe já digita curvas. */
function tipografia(texto) {
    if (typeof texto !== 'string') return texto;
    if (idioma === 'fr') return texto.replace(/(\p{L})'(?=\p{L}|«|\{\{)/gu, '$1’').replace(/«[ \u202F]?/g, '«\u00A0').replace(/[ \u202F](?=[!?:;»])/g, '\u00A0');
    if (idioma === 'en') return texto.replace(/(?<=[\p{L}\d…}])'/gu, '’').replace(/'(?=(?:em|til|twas|tis)\b)/g, '’');
    return texto;
}

/* Páginas em que a cena anda pelo número da frase (e não só pelo parágrafo e pela palavra): exigem o mesmo número de frases */
function andaPelaFrase(cena) {
    const ancoras = [...(Array.isArray(cena.narracaoEtapas) ? cena.narracaoEtapas : []), ...((cena.narracaoAcoes || []).map(a => a.em))];
    return cena.narracaoEtapas !== undefined || ancoras.some(a => typeof a === 'string' || (a && a.frase));
}

/* Frases numeradas como o motor numera (ids p<i>-s<k>), parágrafo a parágrafo */
function frasesNumeradas(texto, i) {
    return Texto.frasesDaPagina(texto || '', i).map(par => par.map(f => `${f.id.replace(/^p\d+-/, '')}: ${Texto.textoDaFrase(f.frase)}`));
}

function semFuncoes(v) {
    return JSON.parse(JSON.stringify(v ?? null, (k, x) => (typeof x === 'function' ? '[função]' : x)));
}

function preparar() {
    const fonteJson = JSON.parse(readFileSync(`docs/traducao/fonte-${livroDir}-parte-${parte}.json`, 'utf8'));
    const { livro, fonte } = carregarLivro();
    // Onde cada página começa no código (pelo título), para achar a página de legendas calculadas
    const inicios = [];
    let desde = 0;
    livro.paginas.forEach((p) => {
        const lit = JSON.stringify(p.titulo).slice(1, -1).replace(/\\"/g, '"');
        let k = fonte.indexOf(lit, desde);
        if (k < 0) k = desde;
        inicios.push(k);
        desde = k + 1;
    });
    const paginaDoOffset = (off) => { let pg = -1; inicios.forEach((k, i) => { if (off >= k) pg = i; }); return pg; };

    const porPagina = livro.paginas.map(() => []);
    const geral = [];
    for (const t of fonteJson.textos) {
        const m = t.onde.map(o => o.match(/^página (\d+):/)).find(Boolean);
        if (m) { porPagina[Number(m[1])].push(t); continue; }
        if (t.onde.some(o => /fim da parte|próxima parte/.test(o))) { geral.push(t); continue; }
        const off = fonte.indexOf(JSON.stringify(t.texto).slice(1, -1));
        const off2 = off >= 0 ? off : fonte.indexOf(t.texto);
        const pg = off2 >= 0 ? paginaDoOffset(off2) : -1;
        if (pg >= 0) porPagina[pg].push({ ...t, onde: t.onde.map(o => `página ${pg} (achada no código): ${o}`) });
        else geral.push(t);
    }

    mkdirSync(`${base}/pt`, { recursive: true });
    mkdirSync(`${base}/${idioma}`, { recursive: true });
    mkdirSync(`${base}/mural`, { recursive: true });
    fonteJson.paginas.forEach((p, i) => {
        const cena = livro.paginas[i].cena || {};
        const sincronia = {};
        if (cena.narracaoEtapas !== undefined) sincronia.narracaoEtapas = semFuncoes(cena.narracaoEtapas);
        if (cena.narracaoAcoes !== undefined) sincronia.narracaoAcoes = semFuncoes(cena.narracaoAcoes);
        const c = cena.cartoes || {};
        const atividade = c.tipo ? semFuncoes({ ...c }) : undefined;
        if (atividade) { delete atividade.etapas; delete atividade.variantes; }
        const saida = {
            indice: i,
            hash: p.hash,
            ...(p.capa ? { capa: true } : {}),
            ...(p.capitulo ? { capitulo: p.capitulo } : {}),
            titulo: p.titulo,
            texto: p.texto,
            frases: frasesNumeradas(livro.paginas[i].texto, i),
            ...(livro.paginas[i].comandoAtividade ? { comandoAtividade: livro.paginas[i].comandoAtividade } : {}),
            ...(p.cartoes ? { cartoes: p.cartoes } : {}),
            ...(atividade ? { atividadeCompleta: atividade } : {}),
            textos: porPagina[i],
            ...(Object.keys(sincronia).length ? { sincronia } : {})
        };
        writeFileSync(`${base}/pt/pagina-${nn(i)}.json`, JSON.stringify(saida, null, 2) + '\n');
    });
    writeFileSync(`${base}/pt/geral.json`, JSON.stringify({ obra: fonteJson.obra, textos: geral }, null, 2) + '\n');
    console.log(`${base}/pt: ${fonteJson.paginas.length} páginas, ${geral.length} textos gerais`);
}

/* Confere uma página traduzida contra a original: parágrafos, frases e âncoras da narração */
function conferirPagina(i, livro, tr, avisar, errar) {
    const original = livro.paginas[i];
    const cena = original.cena || {};
    const ptPar = Texto.frasesDaPagina(original.texto || '', i);
    const trPar = Texto.frasesDaPagina(tr.texto || '', i);
    // Cartões em ordem: AGENTS.md §2.8 pede `cartoes: { ordem, itens }` no idioma (o conferir:traducoes também acusa)
    if (cena.cartoes && cena.cartoes.tipo === 'ordem' && !(tr.cartoes && tr.cartoes.ordem && tr.cartoes.itens)) errar(`página ${i}: atividade em ordem precisa de "cartoes": { "ordem", "itens" } com as palavras no idioma`);
    const sincronizada = cena.narracaoEtapas !== undefined || cena.narracaoAcoes !== undefined;
    if (ptPar.length !== trPar.length) (sincronizada ? errar : avisar)(`página ${i}: ${trPar.length} parágrafos, o original tem ${ptPar.length}`);
    if (sincronizada) {
        ptPar.forEach((par, k) => {
            const t = trPar[k] || [];
            if (t.length !== par.length && andaPelaFrase(cena)) errar(`página ${i}, parágrafo ${k + 1}: ${t.length} frases, o original tem ${par.length} (a narração desta página usa os números das frases)`);
        });
        const dic = tr._textos || {};
        const ancoras = [...(Array.isArray(cena.narracaoEtapas) ? cena.narracaoEtapas : []), ...((cena.narracaoAcoes || []).map(a => a.em))];
        const todas = trPar.flat();
        for (const a of ancoras) {
            if (!a || typeof a !== 'object' || !a.palavra) continue;
            const palavra = String(dic[a.palavra] || a.palavra);
            let onde = todas;
            if (a.frase) { const id = `p${i}-${String(a.frase).replace(/^p\d+-/, '')}`; onde = todas.filter(f => f.id === id); }
            else if (a.paragrafo) onde = trPar[a.paragrafo - 1] || [];
            const achou = onde.some(f => Texto.textoDaFrase(f.frase).toLocaleUpperCase(idioma).includes(palavra.toLocaleUpperCase(idioma)));
            // Trecho que a criança toca: o motor o procura inteiro, dentro de uma frase só e fora das palavras-chave
            const inteiro = (x, trecho = palavra) => new RegExp(`(?<![\\p{L}\\d])${trecho.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}\\d])`, 'iu').test(x);
            // `tocavel: true` toca a própria âncora; `tocavel: 'trecho'` toca outro trecho, que também passa pelo dicionário
            const acaoTocavel = (cena.narracaoAcoes || []).find(x => x.em === a && x.tocavel);
            if (achou && acaoTocavel) {
                const pt = typeof acaoTocavel.tocavel === 'string' ? acaoTocavel.tocavel : null;
                const trecho = pt ? String(dic[pt] || pt) : palavra;
                // Se no próprio português o trecho só existe como palavra-chave, não há o que cobrar
                const noPt = ptPar.flat().some(f => f.frase.partes.some(x => x.tipo !== 'palavra' && inteiro(x.texto, pt || a.palavra)));
                if (noPt && !onde.some(f => f.frase.partes.some(x => x.tipo !== 'palavra' && inteiro(x.texto, trecho)))) errar(`página ${i}: o trecho tocável "${trecho}"${pt ? ` (de "${pt}")` : ''} precisa estar inteiro numa frase só do mesmo lugar da âncora, sem palavra-chave no meio`);
            }
            if (!achou) errar(`página ${i}: a âncora "${a.palavra}" vira "${palavra}" no dicionário, mas não aparece ${a.frase ? 'na frase ' + a.frase : a.paragrafo ? 'no parágrafo ' + a.paragrafo : 'no texto'} traduzido`);
        }
    }
}

function lerTraducoes() {
    const dir = `${base}/${idioma}`;
    if (!existsSync(dir)) return [];
    return readdirSync(dir).filter(f => /^pagina-\d+\.json$/.test(f)).sort()
        .map(f => {
            const p = JSON.parse(readFileSync(`${dir}/${f}`, 'utf8'));
            for (const c of ['capitulo', 'titulo', 'texto']) if (p[c]) p[c] = tipografia(p[c]);
            for (const k of Object.keys(p.textos || {})) p.textos[k] = tipografia(p.textos[k]);
            return { i: Number(f.match(/\d+/)[0]), p };
        });
}

function conferir(apenas) {
    const { livro } = carregarLivro();
    let erros = 0; let avisos = 0;
    const errar = (m) => { erros++; console.log(`  ❌ ${m}`); };
    const avisar = (m) => { avisos++; console.log(`  ⚠️  ${m}`); };
    const pt = (i) => JSON.parse(readFileSync(`${base}/pt/pagina-${nn(i)}.json`, 'utf8'));
    for (const { i, p } of lerTraducoes()) {
        if (apenas !== undefined && i !== Number(apenas)) continue;
        const original = pt(i);
        if (p.hash !== original.hash) avisar(`página ${i}: hash ${p.hash} ≠ ${original.hash} (o português mudou?)`);
        const faltam = original.textos.map(t => t.texto).filter(t => !(t in (p.textos || {})));
        if (faltam.length) errar(`página ${i}: faltam ${faltam.length} textos soltos: ${faltam.slice(0, 3).map(x => JSON.stringify(x)).join(', ')}`);
        // A barra da cena corta a legenda no dois-pontos (legendaCurta, no motor): em legenda de uma parte sem lente, evite-os
        if (livro.cenaTraduzivel) original.textos.filter(t => t.onde.some(o => /selo d[ae]/.test(o)) && !t.texto.includes(':')).forEach(t => {
            if (/:./.test((p.textos || {})[t.texto] || '')) errar(`página ${i}: a legenda "${p.textos[t.texto]}" tem dois-pontos, e a barra da cena só mostraria o que vem depois`);
        });
        // Botões e letras dentro do desenho têm lugar contado
        if (livro.cenaTraduzivel) original.textos.filter(t => t.onde.some(o => /palavra dentro da cena/.test(o))).forEach(t => {
            const novo = (p.textos || {})[t.texto] || '';
            if (novo.length > Math.max(t.texto.length * 1.35, t.texto.length + 5)) avisar(`página ${i}: "${novo}" é bem mais comprido que "${t.texto}" (${novo.length} letras contra ${t.texto.length}); veja se cabe`);
        });
        conferirPagina(i, livro, { texto: p.texto, cartoes: p.cartoes, _textos: p.textos }, avisar, errar);
    }
    console.log(`${erros} erro(s), ${avisos} aviso(s)`);
    return erros;
}

function montar() {
    const geralPt = JSON.parse(readFileSync(`${base}/pt/geral.json`, 'utf8'));
    const geral = JSON.parse(readFileSync(`${base}/${idioma}/geral.json`, 'utf8'));
    const { livro } = carregarLivro();
    const trs = lerTraducoes();
    if (trs.length !== livro.paginas.length) { console.log(`❌ ${trs.length} páginas traduzidas, o original tem ${livro.paginas.length}`); process.exit(1); }
    if (geral.fim) for (const k of Object.keys(geral.fim)) geral.fim[k] = tipografia(geral.fim[k]);
    const textos = Object.fromEntries(Object.entries(geral.textos || {}).map(([k, v]) => [k, tipografia(v)]));
    const paginas = trs.map(({ i, p }) => {
        for (const [k, v] of Object.entries(p.textos || {})) {
            // Um dicionário só por Parte: a mesma chave não pode ter duas traduções
            if (k in textos && textos[k] !== v) { console.log(`  ❌ página ${i}: "${k}" já é "${textos[k]}" nesta Parte, e aqui virou "${v}"`); process.exitCode = 1; }
            textos[k] = v;
        }
        const o = { hash: p.hash };
        if (p.capitulo) o.capitulo = p.capitulo;
        o.titulo = p.titulo;
        o.texto = p.texto;
        if (p.cartoes) o.cartoes = p.cartoes;
        if (p.trocas) o.trocas = p.trocas;
        return { i, o };
    });
    for (const t of geralPt.textos) if (!(t.texto in textos)) console.log(`  ⚠️  geral: falta "${t.texto.slice(0, 60)}"`);
    const linhas = [];
    linhas.push(`/* ${geral.obra || livro.obra} — Parte ${parte} — ${geral.rotuloIdioma || idioma}`);
    linhas.push(`   Gerado por tools/traducao-capitulos.mjs a partir de ${base}/${idioma}/ (não edite aqui: edite as páginas e monte de novo).`);
    linhas.push(`   Equipe e fluxo: docs/EQUIPE-TRADUCAO.md. Confira com: npm run conferir:traducoes */`);
    linhas.push(`(window.TRADUCOES = window.TRADUCOES || {})[${JSON.stringify(idioma)}] = {`);
    linhas.push(`    obra: ${JSON.stringify(geral.obra)},`);
    if (geral.fim) linhas.push(`    fim: ${JSON.stringify(geral.fim, null, 4).replace(/\n/g, '\n    ')},`);
    linhas.push('    paginas: [');
    paginas.forEach(({ i, o }, k) => {
        const corpo = JSON.stringify(o, null, 4).replace(/\n/g, '\n        ');
        linhas.push(`        // página ${i}${i === 0 ? ' (capa)' : ''}`);
        linhas.push(`        ${corpo}${k < paginas.length - 1 ? ',' : ''}`);
    });
    linhas.push('    ],');
    linhas.push(`    textos: ${JSON.stringify(textos, null, 4).replace(/\n/g, '\n    ')}`);
    linhas.push('};');
    const destino = `${livroDir}/traducoes/parte-${parte}.${idioma}.js`;
    mkdirSync(`${livroDir}/traducoes`, { recursive: true });
    writeFileSync(destino, linhas.join('\n') + '\n');
    console.log(`${destino}: ${paginas.length} páginas, ${Object.keys(textos).length} textos`);
    if (conferir() > 0) process.exit(1);
}

if (cmd === 'preparar') preparar();
else if (cmd === 'montar') montar();
else if (cmd === 'conferir') process.exit(conferir(soPagina) > 0 ? 1 : 0);
else { console.log(`comando desconhecido: ${cmd}`); process.exit(2); }
