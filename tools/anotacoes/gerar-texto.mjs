// Página de anotações de uma parte pronta (texto e ilustrações), para o humano revisar (docs/RECEITA-CLASSICO-VIVO.md §7.4).
//
// Uso: node tools/anotacoes/gerar-texto.mjs <livro>/parte-N.html <decisoes.json> <pasta de saída>
//
// Lê o window.LIVRO da parte e põe um campo de anotação em cada parágrafo, em cada gravura e na página inteira.
// decisoes.json: { titulo, intro, link, decisoes: [{ titulo, texto }], leitura: [html], gravuras: { "<página>": [{ arquivo, legenda }] } }.
// As gravuras ficam ao lado do index.html (caminhos relativos). O estilo e o script são os de modelo-escaleta.html: as notas se
// salvam no banco do artefato, coleção `notas`. Não publica nada: quem publica é o agente, como artefato privado, declarando `db`.
import { readFileSync, writeFileSync } from 'node:fs';
import vm from 'node:vm';

const [parte, dados, saida] = process.argv.slice(2);
if (!saida) { console.error('Uso: node tools/anotacoes/gerar-texto.mjs <parte.html> <decisoes.json> <pasta de saída>'); process.exit(1); }
const html = readFileSync(parte, 'utf8');
const codigo = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]).find(c => c.includes('window.LIVRO'));
const ctx = { window: {}, console };
vm.runInNewContext(codigo, ctx);
const L = ctx.window.LIVRO, D = JSON.parse(readFileSync(dados, 'utf8'));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const campo = (i, rot, aberto, ph = 'O que você mudaria aqui?') => `<div class="nota" id="n-${i}"${aberto ? '' : ' hidden'}><label for="t-${i}">${esc(rot)}</label><textarea id="t-${i}" data-i="${i}" data-rot="${esc(rot)}" rows="2" placeholder="${ph}"></textarea><small id="s-${i}" role="status"></small></div>`;
const item = (tag, i, rot, corpo, cls = '') => `<${tag} class="it ${cls}"><div class="tx">${corpo}</div><button class="an" type="button" data-abre="${i}" aria-expanded="false" aria-controls="n-${i}">Anotar</button>${campo(i, `Sua nota sobre ${rot}`)}</${tag}>`;

const nomes = [];
const caps = L.paginas.map((p, n) => {
    const [antes, nome] = p.capa ? ['', 'Capa'] : p.capitulo.includes(' • ') ? p.capitulo.split(' • ') : ['', p.capitulo.replace(/^\P{L}+/u, '')];   // página sem número: "O que é de verdade?"
    const num = (antes.match(/\d+/) || [''])[0], lab = /Laborat/.test(antes);
    const dia = antes.replace(/^\P{L}+/u, '').slice(0, 3);   // capítulo com dia no lugar do número (posfácio): Dom, Seg, Ter
    const curto = p.capa ? 'Capa' : lab ? `L${num}` : num || dia || (n === L.paginas.length - 1 ? 'Fim' : '•'), chamado = p.capa ? 'a capa' : !num ? `a página ${nome}` : lab ? `o laboratório ${num}` : `o capítulo ${num}`;
    nomes.push([curto, chamado]);
    const pars = p.texto.trim().split(/\n\s*\n/).map(t => esc(t.replace(/\s+/g, ' ').trim()).replace(/\{\{([^|}]+)\|[^}]*\}\}/g, '<b>$1</b>'));
    const figs = (D.gravuras[n] || []).map((g, k) => item('figure', `c${n}-g${k + 1}`, `a gravura ${k + 1}, ${chamado}`, `<img src="${esc(g.arquivo)}" alt="${esc(k ? g.legenda : p.cena.alt)}" loading="${n > 1 ? 'lazy' : 'eager'}" width="1266" height="712"><figcaption>${esc(g.legenda)}</figcaption>`));
    return `<section class="cap${lab ? ' labo' : ''}" id="cap-${n}"><header><span aria-hidden="true">${/\d/.test(curto) ? curto : ''}</span><div><h2>${esc(nome)}</h2><p>${esc(p.titulo)}</p></div></header><div class="col"><div class="figs">${figs.join('')}</div><div class="txt">${pars.map((t, k) => item('div', `c${n}-${k + 1}`, `o parágrafo ${k + 1}, ${chamado}`, `<p>${t}</p>`)).join('')}</div></div><div class="fim">${campo(`c${n}`, `Sobre ${chamado}, texto e ilustração`, true, 'Ritmo, graça, o que ele perguntou, onde ele riu…')}<button type="button" class="op ok" data-r="c${n}" data-v="sim" aria-pressed="false">Aprovo ${chamado}</button></div></section>`;
}).join('');
const nav = nomes.map(([c, chamado], n) => `<a href="#cap-${n}" data-cap="${n}" aria-label="${c === 'Capa' ? 'Capa' : c === 'Fim' ? 'Fim' : /^L\d/.test(c) ? `Laboratório ${c.slice(1)}` : /\d/.test(c) ? `Capítulo ${c}` : esc(chamado)}">${c === 'Capa' ? '★' : c}<i></i></a>`).join('');
const decs = D.decisoes.map((d, k) => `<article class="dec"><h3>${esc(d.titulo)}</h3><p>${esc(d.texto)}</p><div class="esc" role="group" aria-label="Sua resposta">${[['sim', 'Sim'], ['nao', 'Não'], ['duvida', 'Quero pensar']].map(([v, t]) => `<button type="button" class="op" data-r="d${k + 1}" data-v="${v}" aria-pressed="false">${t}</button>`).join('')}</div>${campo(`d${k + 1}`, `Comentário: ${d.titulo}`, true, 'Se quiser, diga por quê')}</article>`).join('');

const modelo = readFileSync(new URL('./modelo-escaleta.html', import.meta.url), 'utf8');
const css = modelo.match(/<style>([\s\S]*?)<\/style>/)[1];
let js = modelo.slice(modelo.indexOf('<script>{') + 8, modelo.lastIndexOf('</script>'));
js = js.replace("'escaleta-v{{VER}}:'", "'texto-v1:'").replaceAll('{{COL}}', 'notas').replace(/^\$\('virar'\).*$/m, '');
if (js.includes('{{') || js.includes("'virar'")) throw new Error('o script do modelo mudou: ajuste gerar-texto.mjs');
writeFileSync(`${saida}/index.html`, `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(D.titulo)}</title>
<meta name="claude:search" content="${esc(D.busca)}">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;600;700&family=Vollkorn:wght@700;800&display=swap">
<style>${css}
.topo img,figure img{width:100%;height:auto;display:block;border-radius:6px}figure{margin:0}figcaption{font-size:14px;color:var(--dim);margin-top:6px}
.lnk{display:inline-block;font-weight:700;color:inherit;border:1.5px solid;border-radius:8px;padding:12px 18px;margin-top:8px}
.col{grid-template-columns:minmax(0,1fr) minmax(0,1.1fr)}.txt p{font-size:18px}.labo header span{font-size:44px}
.guia{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:clamp(20px,3vw,44px);margin-top:16px}.guia h3{margin-bottom:6px}
@media(max-width:820px){.col{grid-template-columns:minmax(0,1fr)}}
</style></head><body>
<div id="av" role="alert" hidden></div>
<div class="b topo"><div><div><h1>${esc(D.titulo)}</h1>${D.intro.map(t => `<p>${t}</p>`).join('')}<a class="lnk" href="${esc(D.link)}">Abrir o livro</a></div><img src="${esc(D.gravuras[0][0].arquivo)}" alt="${esc(L.paginas[0].cena.alt)}" width="1266" height="712"></div></div>
<nav aria-label="Páginas"><div><div class="cs">${nav}</div><span id="tot" role="status">Carregando suas notas…</span></div></nav>
<main><section class="b" id="decisoes"><h2>O que a noite decidiu por você</h2><div class="decs">${decs}</div></section>
<section class="b" id="leitura" style="padding-top:0"><h2>Para ler com o seu filho</h2><div class="guia">${D.leitura.join('')}</div></section>
<div class="b" style="padding-top:0"><div>${caps}</div></div>
<section class="b topo" id="geral"><h2>Para terminar</h2><section style="display:block;margin-top:16px">${campo('geral', 'Anotação geral, sobre a Parte ${L.parte} toda', true, 'Qualquer coisa que não coube acima')}<p style="margin-top:16px"><button type="button" id="copiar">Copiar todas as notas</button></p></section></section></main>
<script>${js}</script></body></html>`);
console.log(`${saida}/index.html: ${L.paginas.length} páginas`);
