// Tradução capítulo a capítulo, por uma equipe de especialistas (docs/EQUIPE-TRADUCAO-INGLES.md).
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
            if (t.length !== par.length) errar(`página ${i}, parágrafo ${k + 1}: ${t.length} frases, o original tem ${par.length} (a narração desta página usa os números das frases)`);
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
            if (!achou) errar(`página ${i}: a âncora "${a.palavra}" vira "${palavra}" no dicionário, mas não aparece ${a.frase ? 'na frase ' + a.frase : a.paragrafo ? 'no parágrafo ' + a.paragrafo : 'no texto'} traduzido`);
        }
    }
}

function lerTraducoes() {
    const dir = `${base}/${idioma}`;
    if (!existsSync(dir)) return [];
    return readdirSync(dir).filter(f => /^pagina-\d+\.json$/.test(f)).sort()
        .map(f => ({ i: Number(f.match(/\d+/)[0]), p: JSON.parse(readFileSync(`${dir}/${f}`, 'utf8')) }));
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
    const textos = { ...(geral.textos || {}) };
    const paginas = trs.map(({ i, p }) => {
        Object.assign(textos, p.textos || {});
        const o = { hash: p.hash };
        if (p.capitulo) o.capitulo = p.capitulo;
        o.titulo = p.titulo;
        o.texto = p.texto;
        if (p.cartoes) o.cartoes = p.cartoes;
        return { i, o };
    });
    for (const t of geralPt.textos) if (!(t.texto in textos)) console.log(`  ⚠️  geral: falta "${t.texto.slice(0, 60)}"`);
    const linhas = [];
    linhas.push(`/* ${geral.obra || livro.obra} — Parte ${parte} — ${geral.rotuloIdioma || idioma}`);
    linhas.push(`   Gerado por tools/traducao-capitulos.mjs a partir de ${base}/${idioma}/ (não edite aqui: edite as páginas e monte de novo).`);
    linhas.push(`   Equipe e fluxo: docs/EQUIPE-TRADUCAO-INGLES.md. Confira com: npm run conferir:traducoes */`);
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
