// Traduções dos livros (inglês, francês, espanhol...): o português continua sendo o original,
// em <livro>/parte-N.html; cada tradução fica em <livro>/traducoes/parte-N.<idioma>.js.
//
//   npm run exportar:traducoes   gera docs/traducao/fonte-<livro>-parte-N.json, a lista do que traduzir
//                                (texto das páginas, legendas, cartões, falas), com o `hash` de cada página
//   npm run conferir:traducoes   confere as traduções: páginas, palavras-chave, sílabas, textos que faltam
//                                e páginas desatualizadas (o `hash` do português mudou desde a tradução)
//
// Formato do arquivo de tradução: ver AGENTS.md §2.8.
import { readFileSync, writeFileSync, mkdirSync, globSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import vm from 'node:vm';

const require = createRequire(import.meta.url);
const Texto = require('../assets/js/texto.js');
const hash = (t) => createHash('sha1').update(t).digest('hex').slice(0, 10);
const PALAVRA = /\{\{([^|}]+)\|([^|}]+)\|([^}]+)\}\}/g;

function carregarLivro(arquivo) {
    const html = readFileSync(arquivo, 'utf8');
    const bloco = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]).find(c => c.includes('window.LIVRO'));
    const contexto = { window: {} };
    vm.runInNewContext(bloco, contexto);
    return { livro: contexto.window.LIVRO, fonte: bloco };
}

/* Hash do que o tradutor traduziu numa página: muda quando o português muda */
function hashDaPagina(pagina) {
    return hash(JSON.stringify([pagina.capitulo || '', pagina.titulo || '', pagina.texto || '', pagina.etiqueta || '']));
}

/* Textos soltos da página (legendas, cartões, falas...), traduzidos por dicionário: português → idioma */
function textosDoLivro(livro, fonte) {
    const textos = new Map();
    const add = (t, onde) => {
        if (typeof t !== 'string' || !t.trim()) return;
        if (!textos.has(t)) textos.set(t, new Set());
        textos.get(t).add(onde);
    };
    // Crédito do cabeçalho: só quando tem palavras a traduzir (nome de pessoa fica igual nos idiomas)
    if (/ e /.test(livro.autor || '')) add(livro.autor, 'crédito no cabeçalho do livro');
    livro.paginas.forEach((pagina, i) => {
        const cena = pagina.cena || {};
        const c = cena.cartoes || {};
        const onde = (o) => `página ${i}: ${o}`;
        add(pagina.comandoAtividade, onde('instrução da atividade'));
        add(c.comando, onde('instrução da atividade'));
        add(cena.alt, onde('descrição da ilustração (leitor de tela)'));
        add(cena.legendaReal, onde('selo da Lente da Realidade'));
        add(cena.legendaImag, onde('selo da Lente da Imaginação'));
        (c.legendas || []).forEach(l => add(l, onde('selo da cena, a cada etapa')));
        add(c.legendaTodas, onde('selo da cena, ao usar todos os cartões'));
        Object.values(c.variantes || {}).forEach(v => add(v.legenda, onde('selo da cena, ao tocar num cartão')));
        (c.falas || []).forEach(f => add(f, onde('fala da voz a cada toque no cartão')));
        add(c.faixaVazia, onde('faixa onde as palavras são escritas'));
        add(c.rotulo, onde('rótulo da faixa do pedido'));
        if (c.tipo !== 'ordem' && c.tipo !== 'pedido' && c.tipo !== 'completar' && c.tipo !== 'escolha' && c.tipo !== 'silabas' && c.tipo !== 'separar') (c.itens || []).forEach(item => add(item.palavra, onde('cartão (MAIÚSCULAS, curto)')));
        (cena.hotspots || []).forEach(h => add(h.titulo || h.palavra, onde('dica ao passar o dedo na cena')));
    });
    // Legendas escritas dentro de funções (realCena): `legenda: '...'`
    for (const m of fonte.matchAll(/legenda:\s*(?:[^'"]*?\?\s*)?(['"])((?:(?!\1).)+)\1/g)) add(m[2], 'selo da cena (calculado pelo estado)');
    for (const m of fonte.matchAll(/\?\s*(['"])(👓[^'"]+|✨[^'"]+)\1/g)) add(m[2], 'selo da cena (calculado pelo estado)');
    for (const m of fonte.matchAll(/:\s*(['"])(👓[^'"]+|✨[^'"]+)\1/g)) add(m[2], 'selo da cena');
    // Legendas numa lista indexada pelo estado (`legenda: ['', '👓 ...', '👓 ...'][n]`, Parte 5 cap. 42)
    for (const lista of fonte.matchAll(/legenda:\s*\[([^\]]*)\]/g)) {
        for (const m of lista[1].matchAll(/(['"])((?:(?!\1).)*)\1/g)) add(m[2], 'selo da cena (calculado pelo estado)');
    }
    // Legendas numa lista dentro de realCena (`const legendas = [null, '🍃 ...', ...]`, Robin Hood Parte 1 cap. 4)
    // (também `const LEGENDAS = [...]`, Robin Hood Partes 4 e 5)
    for (const lista of fonte.matchAll(/legendas\s*=\s*\[([^\]]*)\]/gi)) {
        for (const m of lista[1].matchAll(/(['"])((?:(?!\1).)+)\1/g)) add(m[2], 'selo da cena (calculado pelo estado)');
    }
    // Falas de comemoração ditas pelo controlador da página (`api.falar('...')`, Robin Hood Partes 4 a 6);
    // o motor passa a fala pelo dicionário antes de falar
    for (const m of fonte.matchAll(/api\.falar\(\s*(['"])((?:(?!\1).)+)\1\s*\)/g)) add(m[2], 'fala de comemoração ao completar a atividade');
    // Selos e botões que o controlador escreve direto na página (Robin Hood Parte 6, `RH6`): `definirLegenda(n, '...')`,
    // `btn.textContent = '...'` e os botões `.rh6-btn-acao` das barras de ação. Só textos que começam por emoji
    // (assim ficam de fora comparações como `fase === 'antes'`); o controlador passa cada um pelo dicionário do idioma.
    const comEmoji = (s) => /^\P{L}/u.test(s) && !/^\s/.test(s);
    for (const m of fonte.matchAll(/definirLegenda\(\s*\d+\s*,([^;]*?)\);/gs)) {
        for (const q of m[1].matchAll(/(['"])((?:(?!\1).)+)\1/g)) if (comEmoji(q[2])) add(q[2], 'selo da cena (escrito pelo controlador)');
    }
    for (const m of fonte.matchAll(/(?:\bbtn\.textContent\s*=|\brotular\(\s*btn\s*,)([^;]*);/g)) {
        for (const q of m[1].matchAll(/(['"])((?:(?!\1).)+)\1/g)) if (comEmoji(q[2])) add(q[2], 'botão da barra de ação');
    }
    for (const m of fonte.matchAll(/class="rh6-btn-acao"[^>]*>([^<]+)<\/button>/g)) if (comEmoji(m[1].trim())) add(m[1].trim(), 'botão da barra de ação');
    // Legendas, botões e placas que o controlador escreve sozinho e passa por `trCena` (Robin Hood Partes 2, 3 e 5, 2026-12-30)
    if (/const trCena =/.test(fonte)) {
        const escritas = [
            ...[...fonte.matchAll(/(?<!function )\blegenda\(([^;]*?)\);/g)].flatMap(m => [...m[1].matchAll(/'([^']+)'/g)]),
            ...fonte.matchAll(/trCena\('([^']+)'\)/g),
            ...fonte.matchAll(/const LEGENDA_\w+ = '([^']+)'/g),
            ...[...fonte.matchAll(/rotularFixo\(([^;]*?)\);/g)].flatMap(m => [...m[1].matchAll(/'([^']+)'/g)]),
            ...fonte.matchAll(/data-tr(?:-aria)?="([^"$]+)"/g),
            ...fonte.matchAll(/\bnome: '(\d+\. [^']+)'/g)   // placas do mapa (Parte 5, pág. 4)
        ];
        for (const m of escritas) add(m[1], 'selo, botão ou placa que o controlador da cena escreve');
    }
    // Palavras dentro da cena (`cenaTraduzivel: true`): botões, letras dos desenhos e legendas de cena.extra e cena.extraAbaixo,
    // e o que o controlador escreve sozinho com VG.tr('...'). Letras soltas e números ficam de fora (o motor também os ignora).
    if (livro.cenaTraduzivel) {
        const desfazer = (x) => x.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
        livro.paginas.forEach((pagina, i) => {
            const cena = pagina.cena || {};
            const html = `${cena.extra || ''}${cena.extraAbaixo || ''}`;
            const palavras = (x) => /\p{L}{2}/u.test(x);
            for (const m of html.matchAll(/>([^<>]+)</g)) if (palavras(m[1])) add(desfazer(m[1]).trim(), `página ${i}: palavra dentro da cena (botão, desenho ou legenda: curta, cabe no mesmo lugar)`);
            for (const m of html.matchAll(/(?:aria-label|title|alt)="([^"]+)"/g)) if (palavras(m[1])) add(desfazer(m[1]).trim(), `página ${i}: rótulo para leitor de tela`);
        });
        for (const m of fonte.matchAll(/VG\.tr\('([^']+)'\)/g)) add(m[1], 'palavra que a cena escreve sozinha');
    }
    add(livro.fim?.mensagem, 'mensagem do fim da parte');
    add(livro.fim?.proximaRotulo, 'botão para a próxima parte');
    return [...textos].map(([texto, onde]) => ({ texto, onde: [...onde] }));
}

function exportar() {
    mkdirSync('docs/traducao', { recursive: true });
    for (const arquivo of globSync('*/parte-*.html').filter(f => !/\.[a-z]{2}\.html$/.test(f)).sort()) {
        const { livro, fonte } = carregarLivro(arquivo);
        const pasta = arquivo.split(/[\\/]/)[0];
        const paginas = livro.paginas.map((pagina, i) => {
            const c = (pagina.cena || {}).cartoes || {};
            const p = { indice: i, hash: hashDaPagina(pagina) };
            if (pagina.capa) p.capa = true;
            if (pagina.capitulo) p.capitulo = pagina.capitulo;
            p.titulo = pagina.titulo;
            if (pagina.etiqueta) p.etiqueta = pagina.etiqueta;
            p.texto = pagina.texto.trim().split(/\n\s*\n/).map(par => par.trim().replace(/\s*\n\s*/g, ' ')).join('\n\n');
            if (c.tipo === 'ordem') p.cartoes = { tipo: 'ordem', ordem: c.ordem, itens: c.itens.map(({ id, palavra, emoji, dica }) => ({ id, palavra, emoji, dica })) };
            // Pedido: as pegadinhas são palavras parecidas com as certas (PÃO/PIÃO); cada idioma escolhe as suas
            if (c.tipo === 'pedido') p.cartoes = { tipo: 'pedido', pedidos: c.pedidos, itens: c.itens.map(({ id, palavra, emoji, figura, pegadinha }) => ({ id, palavra, emoji, figura, pegadinha })) };
            // Completar a letra: cada idioma tem as suas palavras, a letra que falta, as distratoras e as dicas
            if (c.tipo === 'completar') p.cartoes = { tipo: 'completar', ordem: c.ordem, itens: c.itens.map(({ id, palavra, silabas, falta, posicao, emoji, figura, opcoes, dicas }) => ({ id, palavra, silabas, falta, posicao, emoji, figura, opcoes, dicas })) };
            // Escolha guiada: a frase/pergunta, as opções (palavras ou frases que diferem por pouco) e as dicas mudam com o idioma
            if (c.tipo === 'escolha') p.cartoes = { tipo: 'escolha', ordem: c.ordem, itens: c.itens.map(({ id, frase, opcoes, rima, inicio, pista, fala, emoji }) => ({ id, frase, opcoes, rima, inicio, pista, fala, emoji })) };
            // Separar palavras: cada idioma traz a sua frase com espaços e as suas dicas
            if (c.tipo === 'separar') p.cartoes = { tipo: 'separar', ordem: c.ordem, itens: c.itens.map(({ id, frase, pista, fala, dicas, emoji }) => ({ id, frase, pista, fala, dicas, emoji })) };
            return p;
        });
        const destino = `docs/traducao/fonte-${pasta}-parte-${livro.parte}.json`;
        writeFileSync(destino, JSON.stringify({
            obra: livro.obra,
            autor: livro.autor,
            parte: livro.parte,
            traducao: `${pasta}/traducoes/parte-${livro.parte}.<idioma>.js`,
            paginas,
            textos: textosDoLivro(livro, fonte)
        }, null, 2) + '\n');
        console.log(`${destino}: ${paginas.length} páginas`);
    }
}

function normalizarPalavra(t) {
    return t.normalize('NFC').replace(/[\s•·\-‑]/g, '').toUpperCase();
}

function conferir() {
    let erros = 0;
    let avisos = 0;
    const erro = (m) => { erros++; console.log(`  ❌ ${m}`); };
    const aviso = (m) => { avisos++; console.log(`  ⚠️  ${m}`); };
    for (const arquivo of globSync('*/parte-*.html').filter(f => !/\.[a-z]{2}\.html$/.test(f)).sort()) {
        const { livro, fonte } = carregarLivro(arquivo);
        // Rascunho não carrega traduções (AGENTS §2.5); as de parte-N.<idioma>.js são da versão publicada
        if (livro.rascunho) continue;
        const pasta = arquivo.split(/[\\/]/)[0];
        const textos = textosDoLivro(livro, fonte).map(t => t.texto);
        const traducoes = globSync(`${pasta}/traducoes/parte-${livro.parte}.*.js`).sort();
        for (const arqTraducao of traducoes) {
            const idioma = arqTraducao.match(/\.([a-z]{2}(?:-[A-Z]{2})?)\.js$/)[1];
            console.log(`${arqTraducao}`);
            const errosAntes = erros;
            const contexto = { window: {} };
            try {
                vm.runInNewContext(readFileSync(arqTraducao, 'utf8'), contexto);
            } catch (e) {
                erro(`não abre: ${e.message}`);
                continue;
            }
            const t = (contexto.window.TRADUCOES || {})[idioma];
            if (!t) { erro(`não define window.TRADUCOES['${idioma}']`); continue; }
            if (!t.obra) erro('falta `obra`');
            if ((t.paginas || []).length !== livro.paginas.length) erro(`${(t.paginas || []).length} páginas, o original tem ${livro.paginas.length}`);
            livro.paginas.forEach((original, i) => {
                const p = (t.paginas || [])[i];
                if (!p) return;
                const onde = `página ${i}`;
                if (!p.titulo) erro(`${onde}: falta \`titulo\``);
                if (original.capitulo && !p.capitulo) erro(`${onde}: falta \`capitulo\``);
                if (!p.texto) { erro(`${onde}: falta \`texto\``); return; }
                if (p.hash !== hashDaPagina(original)) aviso(`${onde}: desatualizada (o português mudou depois da tradução; hash ${p.hash} ≠ ${hashDaPagina(original)})`);
                const abertas = (p.texto.match(/\{\{/g) || []).length;
                const palavras = [...p.texto.matchAll(PALAVRA)];
                if (abertas !== palavras.length) erro(`${onde}: palavra-chave mal formada (use {{PALAVRA|SÍ • LA • BAS|emoji}})`);
                const originais = (original.texto.match(PALAVRA) || []).length;
                if (palavras.length !== originais) aviso(`${onde}: ${palavras.length} palavras-chave, o original tem ${originais}`);
                palavras.forEach(([, palavra, silabas]) => {
                    if (palavra !== palavra.toLocaleUpperCase(idioma)) erro(`${onde}: palavra-chave fora de MAIÚSCULAS: ${palavra}`);
                    if (normalizarPalavra(palavra) !== normalizarPalavra(silabas)) erro(`${onde}: as sílabas "${silabas}" não formam "${palavra}"`);
                });
                try { Texto.paginaParaHtml(p.texto, i); } catch (e) { erro(`${onde}: ${e.message}`); }
                const c = (original.cena || {}).cartoes || {};
                if (c.tipo === 'ordem') {
                    const tc = p.cartoes || {};
                    const ids = new Set((tc.itens || []).map(item => item.id));
                    if (!tc.itens || !tc.ordem) erro(`${onde}: cartões em ordem precisam de \`cartoes: { ordem, itens }\` no idioma`);
                    // Itens fora de `ordem` são distratoras (ex.: CAI, que João não fez): valem, desde que cada id da ordem exista e não se repita
                    else if (new Set(tc.ordem).size !== tc.ordem.length || !tc.ordem.every(id => ids.has(id))) erro(`${onde}: \`cartoes.ordem\` e \`cartoes.itens\` não batem (ids únicos, um por palavra)`);
                }
                if (c.tipo === 'escolha') {
                    const tc = p.cartoes || {};
                    if (!tc.itens) erro(`${onde}: a escolha guiada precisa de \`cartoes: { itens }\` no idioma (frase, opcoes com uma certa, dicas)`);
                    else tc.itens.forEach(item => {
                        const certas = Texto.opcoesDaEscolha(item).filter(o => o.certa).length;
                        if (certas !== 1) erro(`${onde}: a rodada "${item.id}" precisa de exatamente uma opção \`certa\` (tem ${certas})`);
                        if (item.rima && !Texto.opcoesDaEscolha(item).some(o => o.certa && o.texto.toLocaleUpperCase().endsWith(String(item.rima).toLocaleUpperCase()))) aviso(`${onde}: a opção certa de "${item.id}" não termina com a rima "${item.rima}"`);
                        if (item.inicio && !Texto.opcoesDaEscolha(item).some(o => o.certa && o.texto.toLocaleUpperCase().startsWith(String(item.inicio).toLocaleUpperCase()))) aviso(`${onde}: a opção certa de "${item.id}" não começa com "${item.inicio}"`);
                    });
                }
                if (c.tipo === 'separar') {
                    const tc = p.cartoes || {};
                    if (!tc.itens) erro(`${onde}: separar palavras precisa de \`cartoes: { itens }\` no idioma (frase com espaços e dicas)`);
                    else tc.itens.forEach(item => {
                        if (!/\s/.test(String(item.frase || '').trim())) erro(`${onde}: a frase de "${item.id}" em \`separar\` precisa de ao menos um espaço`);
                    });
                }
                if (c.tipo === 'pedido') {
                    const tc = p.cartoes || {};
                    const ids = new Set((tc.itens || []).map(item => item.id));
                    if (!tc.itens || !tc.pedidos) erro(`${onde}: cartões de pedido precisam de \`cartoes: { pedidos, itens }\` no idioma (com as pegadinhas do idioma)`);
                    else if (!tc.pedidos.every(id => ids.has(id))) erro(`${onde}: \`cartoes.pedidos\` cita um id que não está em \`cartoes.itens\``);
                }
                if (c.tipo === 'completar') {
                    const tc = p.cartoes || {};
                    const ids = new Set((tc.itens || []).map(item => item.id));
                    if (!tc.itens) erro(`${onde}: completar a letra precisa de \`cartoes: { ordem, itens }\` no idioma (palavra, falta, posicao, opcoes, dicas)`);
                    else {
                        if (tc.ordem && !tc.ordem.every(id => ids.has(id))) erro(`${onde}: \`cartoes.ordem\` cita um id que não está em \`cartoes.itens\``);
                        tc.itens.forEach(item => {
                            const { letras, ini, fim } = Texto.lacunaDoCompletar(item, (x) => x);
                            if (letras.slice(ini, fim).join('').toLocaleUpperCase() !== String(item.falta || '').normalize('NFC').toLocaleUpperCase()) erro(`${onde}: "${item.falta}" não está em "${item.palavra}"`);
                            else if (Number.isInteger(item.posicao) && item.posicao !== ini) aviso(`${onde}: \`posicao\` ${item.posicao} de "${item.palavra}" não bate; vale a primeira ocorrência (${ini})`);
                            if ((item.opcoes || []).length < 2) aviso(`${onde}: "${item.palavra}" tem menos de duas letras para escolher`);
                        });
                    }
                }
            });
            // Mini Enciclopédia: cada palavra-chave que abre verbete em português precisa abrir o mesmo no idioma
            const encId = arqTraducao.replace(/parte-\d+\./, 'enciclopedia.'), encPt = arqTraducao.replace(/traducoes\/.*$/, 'enciclopedia.js');
            if (existsSync(encPt) && !existsSync(encId)) aviso(`falta ${encId}: as palavras-chave não abrem a enciclopédia`);
            if (existsSync(encPt) && existsSync(encId)) {
                const w = {};
                for (const f of [encPt, encId]) vm.runInNewContext(readFileSync(f, 'utf8'), { window: w });
                const mapa = w.ENCICLOPEDIA, noIdioma = (w.ENCICLOPEDIA_TRADUCOES || {})[idioma] || {};
                const chaveDe = (palavra, palavras = {}) => {
                    let k = Texto.slug(palavra); k = palavras[k] || k;
                    const v = mapa[k];
                    return !v ? null : typeof v === 'string' ? v : v.alias || k;
                };
                const palavras = (x) => [...String(x || '').matchAll(/\{\{([^|}]+)\|/g)].map(m => m[1]);
                livro.paginas.forEach((orig, i) => {
                    const la = palavras((t.paginas[i] || {}).texto);
                    palavras(orig.texto).forEach((pt, k) => {
                        const quer = chaveDe(pt), tem = la[k] && chaveDe(la[k], noIdioma.palavras);
                        if (quer && quer !== tem) erro(`página ${i}: "${la[k]}" não abre o verbete "${quer}" da enciclopédia (palavras em ${encId})`);
                        if (quer && !(noIdioma.verbetes || {})[quer]) erro(`verbete "${quer}" sem tradução em ${encId}`);
                    });
                });
            }
            const dic = t.textos || {};
            const faltam = textos.filter(x => !(x in dic));
            if (faltam.length) erro(`faltam ${faltam.length} textos soltos: ${faltam.slice(0, 5).map(x => JSON.stringify(x)).join(', ')}${faltam.length > 5 ? '…' : ''}`);
            // Palavras-âncora da sincronia (narracaoEtapas/narracaoAcoes, inclusive o `tocavel` em texto) podem ser traduzidas pelo dicionário
            // mesmo sem serem texto solto (ex.: onomatopeia FIUUU → WHOOSH, Robin Hood P2): não contam como sobra
            const ancoras = new Set(livro.paginas.flatMap(pg => {
                const c = pg.cena || {};
                return [...(Array.isArray(c.narracaoEtapas) ? c.narracaoEtapas : []), ...((c.narracaoAcoes || []).map(a => a.em || {}))].map(a => a && a.palavra)
                    .concat((c.narracaoAcoes || []).map(a => typeof a.tocavel === 'string' ? a.tocavel : null)).filter(Boolean);
            }));
            if (livro.autor) ancoras.add(livro.autor);   // o nome do autor, no topo, também passa pelo dicionário (Júlio Verne → Jules Verne)
            const sobram = Object.keys(dic).filter(x => !textos.includes(x) && !ancoras.has(x));
            if (sobram.length) aviso(`${sobram.length} textos que o original não usa mais: ${sobram.slice(0, 3).map(x => JSON.stringify(x)).join(', ')}${sobram.length > 3 ? '…' : ''}`);
            if (erros === errosAntes) console.log('  ✅ ok');
        }
    }
    console.log(`\n${erros} erro(s), ${avisos} aviso(s)`);
    if (erros) process.exit(1);
}

if (process.argv[2] === 'exportar') exportar();
else conferir();
