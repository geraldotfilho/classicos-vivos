// Página de anotações da ficha de um laboratório, para o humano aprovar antes de programar (docs/RECEITA-CLASSICO-VIVO.md §7.4).
// Uso: node tools/anotacoes/gerar-ficha.mjs <caderno.md> <número do laboratório> <pasta de saída> [demonstração.html]
// Lê a "### Ficha do laboratório N" do caderno: cada "####" vira uma seção; cada parágrafo, item ou linha de tabela ganha um campo.
// "#### Para você decidir" vai para o topo, com botões. A demonstração, se houver, é um trecho de HTML com o próprio script.
// Estilo e gravação das notas (banco do artefato, coleção `notas`) são os de modelo-escaleta.html. Não publica nada.
import { readFileSync, writeFileSync } from 'node:fs';

const [caderno, num, saida, demo] = process.argv.slice(2);
if (!saida) { console.error('Uso: node tools/anotacoes/gerar-ficha.mjs <caderno.md> <número> <pasta de saída> [demonstração.html]'); process.exit(1); }
const md = readFileSync(caderno, 'utf8'), ini = md.indexOf(`### Ficha do laboratório ${num}`);
if (ini < 0) throw new Error(`não há ficha do laboratório ${num} em ${caderno}`);
const resto = md.slice(ini + 4), fim = resto.search(/\n#{2,3} (?!#)/), ficha = fim < 0 ? resto : resto.slice(0, fim);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const linha = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\[([^\]]+)\]\((https:[^)]+)\)/g, '<a href="$2">$1</a>').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/`([^`]+)`/g, '$1');
const titulo = ficha.split('\n')[0].replace(/^Ficha do laboratório \d+: /, '').replace(/ \(.*/, ''), nome = titulo[0].toUpperCase() + titulo.slice(1);
const campo = (i, rot, aberto) => `<div class="nota" id="n-${i}"${aberto ? '' : ' hidden'}><label for="t-${i}">${esc(rot)}</label><textarea id="t-${i}" data-i="${i}" data-rot="${esc(rot)}" rows="2" placeholder="O que você mudaria aqui?"></textarea><small id="s-${i}" role="status"></small></div>`;
const item = (i, rot, corpo) => `<div class="it"><div class="tx">${corpo}</div><button class="an" type="button" data-abre="${i}" aria-expanded="false" aria-controls="n-${i}">Anotar</button>${campo(i, `Sua nota sobre ${rot}`)}</div>`;
const botoes = (i, ops) => `<div class="esc" role="group" aria-label="Sua resposta">${ops.map(([v, t]) => `<button type="button" class="op" data-r="${i}" data-v="${v}" aria-pressed="false">${t}</button>`).join('')}</div>`;

const partes = ficha.split(/\n#### /).slice(1).map(p => { const [t, ...c] = p.split('\n'); return { t: t.trim(), c: c.filter(l => l.trim()) }; });
const decidir = partes.find(p => p.t === 'Para você decidir'), secoes = partes.filter(p => p !== decidir);
const decs = decidir.c.map((l, k) => { const m = l.match(/^- \*\*(.+?)\*\*\s*(.*)$/), i = `d${k + 1}`; return `<article class="dec"><h3>${linha(m[1])}</h3><p>${linha(m[2])}</p>${botoes(i, [['sim', 'Sim'], ['nao', 'Não'], ['duvida', 'Quero pensar']])}${campo(i, `Sua resposta: ${m[1].replace(/\*/g, '')}`, true)}</article>`; }).join('');
const caps = secoes.map((s, n) => {
    let k = 0, cab = null; const corpo = [];
    for (const l of s.c) {
        const id = () => `c${n}-${++k}`, rot = () => `${s.t}, item ${k}`;
        if (/^\| ?:?-/.test(l)) continue;
        if (l.startsWith('|')) {
            const cel = l.split('|').slice(1, -1).map(x => x.trim());
            if (!cab) { cab = cel; continue; }
            const i = id(); corpo.push(item(i, rot(), `<h3>${linha(cel[0])}</h3><dl>${cel.slice(1).map((v, q) => `<div><dt>${linha(cab[q + 1])}</dt><dd>${linha(v)}</dd></div>`).join('')}</dl>`));
        } else { cab = null; const i = id(); corpo.push(item(i, rot(), `<p>${linha(l.replace(/^- /, ''))}</p>`)); }
    }
    return `<section class="cap" id="cap-${n}"><header><span aria-hidden="true">${n + 1}</span><h2>${linha(s.t)}</h2></header>${corpo.join('')}<div class="fim">${campo(`c${n}`, `Sobre a parte "${s.t}" inteira`, true)}${botoes(`c${n}`, [['sim', 'Aprovo esta parte']])}</div></section>`;
}).join('');
const nav = secoes.map((s, n) => `<a href="#cap-${n}" data-cap="${n}" aria-label="${esc(s.t)}">${n + 1}<i></i></a>`).join('');

const modelo = readFileSync(new URL('./modelo-escaleta.html', import.meta.url), 'utf8');
const css = modelo.match(/<style>([\s\S]*?)<\/style>/)[1];
const js = modelo.slice(modelo.indexOf('<script>{') + 8, modelo.lastIndexOf('</script>')).replace("'escaleta-v{{VER}}:'", `'ficha-lab${num}:'`).replaceAll('{{COL}}', 'notas').replace(/^\$\('virar'\).*$/m, '');
if (js.includes('{{') || js.includes("'virar'")) throw new Error('o script do modelo mudou: ajuste gerar-ficha.mjs');
writeFileSync(`${saida}/index.html`, `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(nome)}: ficha do laboratório ${num}</title>
<meta name="claude:search" content="Ficha de um jogo de ciências para crianças, para revisar antes de programar: ideia, três tempos, pistas, objetos, riscos e custo, com um campo de anotação em cada trecho, botões de aprovar e decisões no topo. As notas se salvam sozinhas. Também: plano de laboratório, revisão de jogo.">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;600;700&family=Vollkorn:wght@700;800&display=swap">
<style>${css}
dl{margin:6px 0 0;display:grid;gap:6px}dl div{display:grid;grid-template-columns:minmax(0,9em) minmax(0,1fr);gap:12px}dt{color:var(--dim);font-size:15px}dd{margin:0}
.cap a,.dec a{color:var(--lava)}.demo canvas{display:block;width:100%;height:auto;border-radius:10px;touch-action:none}.demo input[type=range]{width:100%;height:44px;accent-color:#c22d14}.demo .esc{margin:10px 0 0}
@media(max-width:480px){dl div{grid-template-columns:minmax(0,1fr);gap:0}}
</style></head><body>
<div id="av" role="alert" hidden></div>
<div class="b topo"><div><div><h1>${esc(nome)}</h1>
<p>A ficha do laboratório ${num}, para você aprovar antes de eu programar.</p>
<p>Toque em <b>Anotar</b> ao lado de qualquer trecho. Tudo se salva sozinho, e dá para continuar em outro aparelho. Quando terminar, diga na conversa: <b>“anotei”</b>.</p></div>
<div class="demo">${demo ? readFileSync(demo, 'utf8') : ''}</div></div></div>
<nav aria-label="Partes da ficha"><div><div class="cs">${nav}</div><span id="tot" role="status">Carregando suas notas…</span></div></nav>
<main><section class="b" id="decisoes"><h2>Para você decidir</h2><div class="decs">${decs}</div></section>
<div class="b" style="padding-top:0"><div>${caps}</div></div>
<section class="b topo" id="geral"><h2>Para terminar</h2><section style="display:block;margin-top:16px">${campo('geral', 'Anotação geral sobre este laboratório', true)}<p style="margin-top:16px"><button type="button" id="copiar">Copiar todas as notas</button></p></section></section></main>
<script>${js}</script></body></html>`);
console.log(`${saida}/index.html: ${secoes.length} partes, ${decidir.c.length} decisões`);
