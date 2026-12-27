// Laboratório 9 — Qual delas mente? Duas bússolas discordam. A criança descobre qual mente e desde quando, passeia com a bola de luz por
// cima de uma porção de agulhas e desvira as flechinhas do caderno: no mapa, o caminho inteiro se desdobra para o outro lado do mar.
// Ficha: FICHA.md. Testes: ?fase=cortina|caderno|quando|luz|minha|mapa|onde|viagem|nevoeiro|figura, ?q=0..4, ?rapido=1, ?medir=1
import { Tela, mancha, redondo } from '../calor/tela.js';
import { Voz, RAPIDO } from '../nucleo/voz.js';
import { FALAS } from './dados.js';
import { PI, volta, longe, Agulha, correr, flecha, rumoLido, caminho, certo, VIAGEM, PORTO, MARGEM, OUTRA, OUTRAS, inventar, discorda, FIGURAS } from './agulha.js';
import * as C from './cena.js';
import GRAVADAS from './voz/indice.json';

const $ = (id) => document.getElementById(id), q = new URLSearchParams(location.search);
const espera = (s) => new Promise(r => setTimeout(r, RAPIDO ? Math.min(50, s * 100) : s * 1000));
const estado = { fase: 'abrindo', cena: 'mesa', caixas: [], cortina: 0, sino: 0, escolhe: false, escolhido: null, folhas: [], folha: 0, grade: 'lado', vira: false, pergunta: false, dia: null, bola: null, solta: 0, traco: 0, desvira: false, toques: 0, onde: false, praia: null, chegou: 0, figura: null, livre: false, lugares: null, lugar: null };
let tela, vez = 0, auto = null, toque = null, falaAtual = null, falante = 'axel', maoAte = null, relogio = 0, veu = 0, tioX = 0, grade = null, claro = 0, faisca = 0, torres = [];

const sons = {}; for (const s of ['toc', 'tof', 'tlim', 'tum', 'puf']) sons[s] = Array.from({ length: s === 'toc' ? 4 : 3 }, () => { const a = new Audio(`./som/${s}.mp3`); a.preload = 'auto'; a.preservesPitch = false; return a; });
const som = (s, v = 0.6, tom = 1) => { if (!Voz.ligada) return; const a = sons[s].find(x => x.paused) || sons[s][0]; a.volume = Math.min(1, v); a.playbackRate = tom; try { a.currentTime = 0; } catch { /* ainda carregando */ } a.play().catch(() => {}); };
const blem = () => { for (let k = 0; k < 3; k++) setTimeout(() => { estado.sino = 1; som('tum', 0.7, 0.72); som('tlim', 0.35, 0.5); }, RAPIDO ? 0 : k * 650); };
const vibrar = () => { if (navigator.vibrate) try { navigator.vibrate(30); } catch { /* sem vibração */ } };

/* ---------- Falas e cenas ---------- */
Voz.gravadas = GRAVADAS;
Voz.aoFalar = (_, texto) => { $('fala').hidden = false; $('texto').textContent = texto; const i = $('quem'); i.src = `./img/${falante}.webp`; i.alt = { tio: 'Meu tio', axel: 'Axel', grauben: 'Grauben' }[falante]; i.classList.remove('fala'); void i.offsetWidth; i.classList.add('fala'); };
async function dizer(nome) { const f = FALAS[nome]; falaAtual = f; falante = f[0]; return Voz.falar(f[0], f[1]); }
const novaCena = () => { const c = ++vez; auto = null; mao(null); return () => c === vez; };
const falas = async (vivo, ...nomes) => { for (const n of nomes) { if (!vivo()) return false; await dizer(n); } return vivo(); };
const ate = async (f, vivo) => { while (!f()) { await espera(0.05); if (!vivo()) return false; } return vivo(); };
const animar = (seg, f, vivo = () => true) => new Promise(fim => { const t0 = performance.now(), ms = RAPIDO ? 60 : seg * 1000, passo = () => { if (!vivo()) return fim(false); const u = Math.min(1, (performance.now() - t0) / ms); f(u * u * (3 - 2 * u)); u < 1 ? requestAnimationFrame(passo) : fim(true); }; passo(); });
const trocar = async (vivo, f) => { await animar(0.4, u => { veu = u; }, vivo); if (!vivo()) return false; f(); tela.respirar(); animar(0.5, u => { veu = 1 - u; }); return true; };

/* ---------- Lugares ---------- */
const alcas = () => { try { return parent !== window && parent.document.body.classList.contains('barras-auto'); } catch { return false; } };
const U = () => tela.U, folga = () => alcas() ? 40 : 0, topo = () => 72 + (folga() ? 34 : 0), base = () => tela.h - folga() - 104, R = (p, d) => tela.emPe ? p : d;
const QT = () => C.QUARTO[R('p', 'd')], fundo = () => C.cobrir(QT().img, tela.w, tela.h, R(0.35, 0.5));
const torre = () => fundo().em(...QT().torre);
/* Onde ficam as bússolas: duas na mesa; no nevoeiro, três, ou uma grande no meio */
function posto(k, n = estado.caixas.length) {
    const { w } = tela, u = U(), y0 = estado.cena === 'nevoa' ? topo() : fundo().em(0, QT().mesa)[1], meio = (y0 + base()) / 2;
    if (n === 1) return { x: w / 2, y: (topo() + base()) / 2, r: R(150, 108) * u };
    if (n === 2) return { x: w * R([0.27, 0.73], [0.37, 0.63])[k], y: meio + 6 * u, r: Math.min(R(150, 122) * u, (base() - y0) * 0.41) };
    return R([{ x: w * 0.27, y: meio - 175 * u }, { x: w * 0.73, y: meio - 175 * u }, { x: w * 0.5, y: meio + 175 * u }], [0.2, 0.5, 0.8].map(x => ({ x: w * x, y: meio }))).map(p => ({ ...p, r: R(122, 118) * u }))[k];
}
/* O mapa (ou a folha grande) de um lado, e as folhas pequenas do outro; ou as folhas todas, tomando a tela */
function painel() {
    const a = topo() + 4, H = base() - 14 - a, { w } = tela, n = estado.folhas.length || 6;
    if (tela.emPe) { const l = Math.min((w - 72) / 3, H * 0.235), h = Math.min(H - 2 * l - 34, (w - 44) / 1.25); return { x: (w - h * 1.25) / 2, y: a + 4, w: h * 1.25, h, l, gx: w / 2 - l - 14, gy: a + h + 32 + l / 2, col: 3, passo: l + 14 }; }
    const lin = Math.ceil(n / 2), h = Math.min(H - 8, w * 0.6 / 1.25), W = h * 1.25, sobra = w - W - 62, l = Math.min((sobra - 16) / 2, (H - 12 * (lin - 1)) / lin); return { x: 26, y: a + (H - h) / 2, w: W, h, l, gx: 26 + W + 18 + sobra / 2 - (l + 12) / 2, gy: a + (H - (l + 12) * lin + 12) / 2 + l / 2, col: 2, passo: l + 12 };
}
function vaga(k) {   // para onde a folha k vai
    const P = painel(), n = estado.folhas.length; if (estado.fase === 'caderno' && k === estado.folha) { const l = Math.min(P.h, P.w) * 0.97; return { x: P.x + P.w / 2, y: P.y + P.h / 2, l }; }
    if (estado.fase === 'caderno' && k > estado.folha) return { x: P.x + P.w / 2 + 10, y: P.y + P.h / 2 + 8, l: Math.min(P.h, P.w) * 0.97, escondida: true };
    if (estado.grade === 'cheia') { const col = R(2, 3), lin = Math.ceil(n / col), a = topo(), H = base() - 12 - a, l = Math.min((tela.w - 40 - 18 * (col - 1)) / col, (H - 16 * (lin - 1)) / lin); return { x: tela.w / 2 + (k % col - (col - 1) / 2) * (l + 18), y: a + H / 2 + (Math.floor(k / col) - (lin - 1) / 2) * (l + 16), l }; }
    return { x: P.gx + (k % P.col) * P.passo, y: P.gy + Math.floor(k / P.col) * P.passo, l: P.l };
}
const flechinha = (k) => { const f = estado.folhas[k]; return { x: f.x + C.CIRCULO[0] * f.l, y: f.y + C.CIRCULO[1] * f.l, r: C.CIRCULO[2] * f.l }; };
/* O campo de agulhas: quantas couberem, com o passo do tamanho de um dedo */
function malha() {
    const a = topo() - 6, H = base() - 2 - a, col = R(7, 11), s = Math.min(tela.w / (col + 0.3), H / 5.2), lin = Math.max(5, Math.floor(H / s)), cols = Math.max(5, Math.floor(tela.w / s));
    return { s, lin, col: cols, x: (tela.w - (cols - 1) * s) / 2, y: a + (H - (lin - 1) * s) / 2 };
}
const naMalha = (p) => ({ x: grade.x + p.x * grade.s, y: grade.y + p.y * grade.s }), daMalha = (x, y) => ({ x: (x - grade.x) / grade.s, y: (y - grade.y) / grade.s });
function semear() { const g = malha(); grade = { ...g, v: [] }; for (let y = 0; y < g.lin; y++) for (let x = 0; x < g.col; x++) { const a = new Agulha(x, y); a.a = (Math.random() - 0.5) * 2; grade.v.push(a); } }
const aMinha = () => grade.v.find(a => a.x === Math.floor(grade.col / 2) && a.y === Math.floor(grade.lin / 2));

function mao(gesto) { maoAte = gesto ? { gesto, desde: performance.now() } : null; $('mao').style.opacity = 0; }
function moverMao(t) { const p = maoAte && !toque && !estado.bola && performance.now() - maoAte.desde > 2200 && maoAte.gesto(t); if (!p) { $('mao').style.opacity = 0; return; } $('mao').style.opacity = 1; $('mao').style.transform = `translate(${p.x - 20}px, ${p.y - 4}px)`; }
const bate = (f) => (t) => { const p = f(); return p && { x: p.x, y: p.y + Math.abs(Math.sin(t * 3)) * 12 }; };
const limpar = () => { Object.assign(estado, { escolhe: false, escolhido: null, bola: null, vira: false, pergunta: false, dia: null, desvira: false, onde: false, praia: null, chegou: 0, figura: null, livre: false, lugares: null, lugar: null, minha: false, grade: 'lado', traco: 0, mar: false, fios: 0 }); tioX = 0; veu = 0; toque = null; torres = []; for (const i of ['fim', 'aqui', 'apagar']) $(i).hidden = true; $('ajuda').hidden = false; };
/* Uma bússola: dona, giro da caixa e a agulha dela. `virada` é a que mente */
const nova = (dono, virada, caixa = 0) => { const ag = new Agulha(0, 0); ag.virada = virada; ag.a = virada ? PI - 0.7 : 0.7; return { dono, ag, caixa, vc: 0, alvo: null, girou: 0, treme: 0 }; };
/* No quarto, a agulha aponta para a torre pintada; no nevoeiro, para onde ela estiver */
const rumoDe = (k) => { if (estado.cena === 'nevoa') return estado.norte; const p = posto(k), [x, y] = torre(); return Math.atan2(x - p.x, p.y - y); };

/* ---------- 1. Teimosas ---------- */
async function mesa() {
    const vivo = novaCena(); limpar(); Object.assign(estado, { fase: 'mesa', cena: 'mesa', cortina: 0, caixas: [nova('axel', true, 0.2), nova('grauben', false, -0.15)] }); tela.respirar();
    dizer('gire'); mao((t) => { const k = estado.caixas[0].girou > 1.2 ? 1 : 0, p = posto(k), a = -1.2 + (t * 0.9 % 1) * 2.4; return { x: p.x + Math.sin(a) * p.r * 0.9, y: p.y - Math.cos(a) * p.r * 0.9 }; }); auto = () => { for (const b of estado.caixas) b.alvo = b.caixa + PI * 0.8; };
    if (!await ate(() => estado.caixas.reduce((s, b) => s + b.girou, 0) > 3, vivo)) return; mao(null); await espera(1.2); if (!vivo()) return; if (!await falas(vivo, 'teimosa')) return;
    estado.escolhe = true; dizer('palpite'); auto = () => { estado.escolhido = 0; }; mao(bate(() => posto(Math.floor(relogio / 1.6) % 2))); if (!await ate(() => estado.escolhido !== null, vivo)) return; estado.escolhe = false; auto = null; mao(null); som('toc', 0.5); await espera(0.7); if (vivo()) cortina();
}
/* ---------- 2. A torre ---------- */
async function cortina() {
    const vivo = novaCena(); if (estado.fase !== 'mesa') { limpar(); Object.assign(estado, { cena: 'mesa', cortina: 0, caixas: [nova('axel', true, 0.2), nova('grauben', false, -0.15)] }); } estado.fase = 'cortina'; dizer('cortina');
    const meio = () => { const f = fundo(), j = QT().janela; return { x: f.em(0.5, 0)[0], y: f.em(0, (j[1] + j[3]) / 2)[1] }; }; mao((t) => { const m = meio(); return { x: m.x + (t * 0.8 % 1) * tela.w * R(0.24, 0.14), y: m.y }; }); auto = () => { auto = null; animar(0.8, u => { estado.cortina = Math.max(estado.cortina, u); }, vivo); };
    if (!await ate(() => estado.cortina > 0.55, vivo)) return; auto = null; toque = null; mao(null); const de = estado.cortina; animar(0.4, u => { estado.cortina = de + (1 - de) * u; }); blem(); claro = 0.6; await espera(1.6); if (!vivo()) return;
    estado.escolhido = null; animar(1.2, u => { estado.fios = u; }, vivo); if (!await falas(vivo, 'torre', 'minha', 'mapaTio')) return; await espera(0.3); if (vivo()) caderno();
}
/* ---------- 3. Desde quando? ---------- */
function abrirCaderno() { estado.folhas = VIAGEM().map((p, k) => ({ ...p, k, g: rumoLido({ ...p, rumo: p.rumo || 0 }), a: (Math.random() - 0.5) * 3, v: 0, x: tela.w / 2, y: tela.h * 0.6, l: 10, acesa: 0 })); }
async function caderno() {
    const vivo = novaCena(); if (!await trocar(vivo, () => { limpar(); Object.assign(estado, { fase: 'caderno', cena: 'caderno', folha: 0 }); abrirCaderno(); })) return;
    if (!await falas(vivo, 'desde', 'regra')) return; dizer('atras'); auto = () => { estado.passar = true; }; mao(bate(() => { const v = vaga(estado.folha); return { x: v.x + v.l * 0.36, y: v.y + v.l * 0.36 }; })); estado.passar = false;
    for (let k = 0; k < 6; k++) { estado.vira = true; if (k === 3 && !await falas(vivo, 'semFlecha')) return; if (!await ate(() => estado.passar, vivo)) return; estado.passar = false; som('tof', 0.5, 1.1); estado.folha = k + 1; if (maoAte) maoAte.desde = performance.now(); estado.vira = false; await espera(0.45); if (!vivo()) return; }
    quando();
}
async function quando() {
    const vivo = novaCena(), veio = estado.fase === 'caderno'; if (!veio) { limpar(); estado.cena = 'caderno'; abrirCaderno(); } Object.assign(estado, { fase: 'quando', grade: 'cheia', folha: 6, pergunta: true, dia: null }); dizer('quando');
    auto = () => { estado.dia = 3; }; let n = 0; mao(null);
    for (;;) { if (!await ate(() => estado.dia !== null, vivo)) return; const d = estado.dia, f = estado.folhas[d]; estado.dia = null; f.acesa = 1; som('toc', 0.5); if (d === 3) break; estado.enganos = (estado.enganos || 0) + 1; f.v += 9; dizer(d < 3 ? 'ainda' : 'antes'); if (++n > 1) mao(bate(() => estado.folhas[3])); }
    auto = null; mao(null); estado.pergunta = false; som('tlim', 0.5); if (!await falas(vivo, 'foi')) return; if (vivo()) luz();
}
/* ---------- 4. O brinquedo: a luz que passeia ---------- */
const paradas = () => grade.v.every(a => a.parada), viradas = () => grade.v.filter(a => a.virada).length;
/* Axel leva a luz sozinho, por uma ondinha ou pelos pontos dados */
const levar = async (vivo, pts, seg) => { toque = null; await animar(seg, u => { const k = Math.min(pts.length - 1.001, u * (pts.length - 1)), i = Math.floor(k), f = k - i; porBola(pts[i].x + (pts[i + 1].x - pts[i].x) * f, pts[i].y + (pts[i + 1].y - pts[i].y) * f); }, vivo); soltarBola(); };
/* Cada trechinho do dedo conta na hora: no tablet lento, vários chegam entre um quadro e outro */
function porBola(x, y) { const p = daMalha(x, y); if (estado.bola) { const de = { x: estado.bola.x, y: estado.bola.y }; Object.assign(estado.bola, p, { de }); correr(grade.v, 0.001, estado.bola); estado.bola.de = p; } else { estado.bola = { ...p, de: p, luz: 1 }; estado.passeio = 0; som('puf', 0.3, 1.3); } }
function soltarBola() { if (!estado.bola) return; correr(grade.v, 0.004, estado.bola); faisca = 1; estado.cai = naMalha(estado.bola); estado.bola = null; estado.solta++; som('puf', 0.4, 0.8); }
async function luz() {
    const vivo = novaCena(); if (!await trocar(vivo, () => { limpar(); Object.assign(estado, { fase: 'luz', cena: 'agulhas' }); semear(); })) return; if (!await falas(vivo, 'sera')) return; dizer('passeie'); estado.livre = true;
    const onda = (y) => Array.from({ length: 24 }, (_, i) => ({ x: tela.w * (0.12 + 0.76 * i / 23), y: grade.y + grade.s * (y + Math.sin(i * 0.5) * 1.3) }));
    mao((t) => { const o = onda(grade.lin / 2 - 0.5), k = Math.min(23, Math.floor((t * 0.35 % 1) * 26)); return o[k]; }); auto = () => { if (!estado.bola && !viradas()) levar(vivo, onda(grade.lin / 2 - 0.5), 2.6); };
    for (let n = 0; ; n++) {
        const s = estado.solta; let disse = false; if (!await ate(() => { if (!disse && !n && estado.passeio > 1.6) { disse = true; dizer('roda'); } return estado.solta > s; }, vivo)) return; mao(null); const t0 = performance.now(); if (!await ate(() => paradas() || performance.now() - t0 > 3500, vivo)) return;
        if (estado.bola) continue; if (viradas()) break; dizer('ninguem'); if (n) mao((t) => { const a = naMalha(aMinha()), u = t * 0.6 % 1; return { x: a.x + (u - 0.5) * grade.s * 4, y: a.y }; });
    }
    auto = null; if (!await falas(vivo, 'voltam', 'ficaram')) return;
    // quem quiser continuar brincando continua: a história só segue quando o dedo descansa
    let pula = false, desde = performance.now(); auto = () => { pula = true; }; if (!await ate(() => { if (estado.bola) desde = performance.now(); return pula || performance.now() - desde > (RAPIDO ? 300 : 4500); }, vivo)) return; auto = null; toque = null; soltarBola(); await espera(0.3); if (vivo()) minha();
}
async function minha() {
    const vivo = novaCena(); if (estado.fase !== 'luz') { limpar(); estado.cena = 'agulhas'; semear(); } estado.fase = 'minha'; estado.bola = null; toque = null; const a = aMinha(); a.virada = a.embaixo = false; a.viradas = 0; estado.minha = true; estado.livre = true; som('tlim', 0.4); dizer('minhaVez');
    const p = () => naMalha(aMinha()); mao((t) => { const u = t * 0.6 % 1; return { x: p().x + (u - 0.5) * grade.s * 4, y: p().y }; }); auto = () => { if (!estado.bola && !aMinha().virada) levar(vivo, [-2, 0, 0.1, 2].map(d => ({ x: p().x + d * grade.s, y: p().y })), 2.2); };
    if (!await ate(() => !estado.bola && aMinha().virada && !aMinha().embaixo && (RAPIDO || aMinha().parada), vivo)) return; estado.livre = false; auto = null; mao(null); vibrar(); som('tlim', 0.5, 0.8); if (!await falas(vivo, 'culpada')) return; await espera(0.3); if (vivo()) mapa();
}
/* ---------- 5. O caminho no mapa ---------- */
const pontos = () => { const f = estado.folhas; return caminho(f.map(p => p.sem ? p : { ...p, rumo: p.g, mente: false, desvirada: false }), estado.inicio); };
/* Desvira a flechinha k, e o pedaço do caminho dela gira em volta do ponto onde começa */
async function desvirar(k) { const f = estado.folhas[k]; if (!f || f.sem || f.gira) return; f.gira = true; f.desvirada = !f.desvirada; f.v += 6; som('toc', 0.6, f.desvirada ? 1.2 : 0.9); som('tof', 0.4); const de = f.g; await animar(0.9, u => { f.g = de + PI * u; }); f.g = volta(de + PI); f.gira = false; estado.toques++; estado.ultima = k; }
async function mapa(pronto = false) {
    const vivo = novaCena(), veio = estado.fase === 'minha'; if (veio && !await trocar(vivo, () => {})) return; if (!vivo()) return; limpar(); Object.assign(estado, { fase: 'mapa', cena: 'mapa', folha: 6, inicio: PORTO }); abrirCaderno();
    if (pronto) { for (const f of estado.folhas) if (f.mente) { f.desvirada = true; f.g = rumoLido(f); } estado.traco = 6; onde(); return; }
    dizer('mapa'); await espera(0.6); if (!await animar(4.2, u => { estado.traco = u * 6; }, vivo)) return; if (!await falas(vivo, 'meiaVolta')) return; dizer('desvire'); estado.desvira = true; estado.toques = 0; estado.depois = true;
    const falta = () => estado.folhas.findIndex(f => !f.sem && !!f.mente !== !!f.desvirada); auto = () => { const k = falta(); if (k >= 0) desvirar(k); }; mao(bate(() => falta() >= 0 && flechinha(falta())));
    for (let n = 0; !certo(estado.folhas) || estado.folhas.some(f => f.gira);) { if (!await ate(() => estado.toques > n, vivo)) return; n = estado.toques; if (maoAte) maoAte.desde = performance.now(); if (certo(estado.folhas)) continue; const f = estado.folhas[estado.ultima]; if (!f.mente && f.desvirada) dizer('paraTras'); else if (f.mente && f.desvirada) dizer('mexeu'); }
    estado.desvira = false; auto = null; mao(null); som('tlim', 0.4); await espera(0.7); if (vivo()) onde();
}
async function onde() {
    const vivo = novaCena(); estado.fase = 'onde'; estado.onde = true; estado.praia = null; dizer('onde'); auto = () => { estado.praia = 'outra'; }; let n = 0;
    for (;;) { if (!await ate(() => estado.praia, vivo)) return; if (estado.praia === 'outra') break; estado.praia = null; som('toc', 0.4); dizer('daqui'); if (++n) mao(bate(() => { const Q = painel(), p = pontos(), m = C.noMapa(Q, p[5]); return { x: m[0], y: m[1] }; })); }
    auto = null; mao(null); estado.onde = false; $('ajuda').hidden = true; claro = 0.9; vibrar(); som('tlim', 0.6); som('tum', 0.5, 1.3); animar(1.4, u => { estado.chegou = u; }); if (!await falas(vivo, 'outra', 'atravessamos', 'uvas')) return; som('tof', 0.5); animar(0.6, u => { tioX = u; }, vivo); if (!await falas(vivo, 'briguei')) return; await espera(0.3); if (vivo()) fim(true);
}

/* ---------- Jogar de novo ---------- */
/* Outra viagem: a jangada só chega à ilha quando nenhuma flechinha mente */
async function viagem() {
    const vivo = novaCena(); limpar(); estado.certos = 0; const rodadas = [Math.random() < 0.5 ? 0 : 1, Math.random() < 0.5 ? 2 : 3];
    for (let r = 0; r < 2; r++) {
        const o = OUTRAS[rodadas[r]], ps = inventar(o.rumos, o.dias); Object.assign(estado, { fase: 'viagem', cena: 'mapa', mar: true, inicio: o.inicio, folha: 9, traco: 0, chegou: 0, folhas: ps.map((p, k) => ({ ...p, k, g: rumoLido(p), a: 0, v: 5, x: tela.w / 2, y: tela.h * 0.7, l: 10, acesa: 0 })) }); estado.fimCerto = caminho(ps.map(p => ({ ...p, desvirada: p.mente })), o.inicio).pop(); tela.respirar();
        dizer(r ? 'duasBolas' : 'viagem'); await espera(0.5); if (!await animar(2.6, u => { estado.traco = u * ps.length; }, vivo)) return; estado.desvira = true; const falta = () => estado.folhas.findIndex(f => !!f.mente !== !!f.desvirada); auto = () => { const k = falta(); if (k >= 0) desvirar(k); }; if (!r) mao(bate(() => !estado.toques && falta() >= 0 && flechinha(falta()))); estado.toques = 0;
        if (!await ate(() => certo(estado.folhas) && !estado.folhas.some(f => f.gira), vivo)) return; estado.desvira = false; auto = null; mao(null); som('tlim', 0.6); vibrar(); animar(1, u => { estado.chegou = u; }); estado.certos++; if (!await falas(vivo, r ? 'entre' : 'chegou')) return; await espera(0.9); if (!vivo()) return;
    }
    fim(false);
}
/* No nevoeiro: sem torre. Primeiro, quem discorda; depois, a mentirosa sozinha ainda mostra o caminho */
const sortear = (l) => l.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(v => v[1]);
async function nevoeiro() {
    const vivo = novaCena(); limpar(); Object.assign(estado, { fase: 'nevoeiro', cena: 'nevoa', certos: 0 }); let antes = -1;
    for (let r = 0; r < 2; r++) {
        let m = Math.floor(Math.random() * 3); if (m === antes) m = (m + 1) % 3; antes = m; estado.norte = (Math.random() * 2 - 1) * PI; estado.caixas = ['axel', 'grauben', 'tio'].map((d, k) => nova(d, k === m, Math.random() * 6)); for (const b of estado.caixas) b.ag.a = Math.random() * 6 - 3; estado.mente = m; estado.fios = 0; estado.escolhido = null;
        if (!r) dizer('nevoeiro'); await espera(1.2); if (!vivo()) return; estado.escolhe = true; auto = () => { estado.escolhido = m; }; for (;;) { if (!await ate(() => estado.escolhido !== null, vivo)) return; if (estado.escolhido === discorda(estado.caixas.map(b => estado.norte + (b.ag.virada ? PI : 0)))) break; estado.enganos = (estado.enganos || 0) + 1; estado.caixas[estado.escolhido].treme = 1; estado.escolhido = null; som('toc', 0.4); dizer('concorda'); }
        estado.escolhe = false; auto = null; estado.certos++; som('tlim', 0.5); animar(1, u => { estado.fios = u; }, vivo); if (!r) { if (!await falas(vivo, 'discorda')) return; } else await espera(1.6); await espera(0.8); if (!vivo()) return;
    }
    for (let r = 0; r < 2; r++) {
        const certa = Math.floor(Math.random() * 4); Object.assign(estado, { caixas: [nova('axel', true, Math.random() * 6)], lugares: [0, 1, 2, 3], fios: 0, escolhido: null, lugar: null, vazios: [] }); torres = [0, 0, 0, 0]; estado.certa = certa; estado.norte = rumoLugar(certa); estado.caixas[0].ag.a = Math.random() * 6 - 3; tela.respirar(); if (!r) dizer('sobrou'); await espera(1); if (!vivo()) return; estado.procura = true; auto = () => { estado.lugar = certa; };
        for (;;) { if (!await ate(() => estado.lugar !== null, vivo)) return; const l = estado.lugar; estado.lugar = null; animar(0.8, u => { torres[l] = u; }, vivo); if (l === certa) break; estado.enganos = (estado.enganos || 0) + 1; som('tof', 0.4); dizer('aliNao'); }
        estado.procura = false; auto = null; blem(); estado.certos++; animar(1, u => { estado.fios = u; }, vivo); if (!r) { if (!await falas(vivo, 'contrario')) return; } else await espera(2.2); await espera(0.6); if (!vivo()) return;
    }
    fim(false);
}
const lugar = (k) => { const m = posto(0, 1), rx = tela.w * R(0.32, 0.33), ry = (base() - topo()) * R(0.35, 0.29); return { x: m.x + [-1, 1, 1, -1][k] * rx, y: m.y + [-1, -1, 1, 1][k] * ry }; };
const rumoLugar = (k) => { const m = posto(0, 1), p = lugar(k); return Math.atan2(p.x - m.x, m.y - p.y); };
/* Desenhar com a luz: virar só as marcadas */
async function figura() {
    const vivo = novaCena(); limpar(); Object.assign(estado, { cena: 'agulhas', certos: 0 }); tela.respirar();
    for (let r = 0; r < FIGURAS.length; r++) {
        semear(); estado.fase = 'figura'; estado.livre = true; const F = FIGURAS[r], ox = Math.floor((grade.col - 5) / 2), oy = Math.floor((grade.lin - 5) / 2); for (const a of grade.v) a.marca = F[a.y - oy]?.[a.x - ox] === '#'; estado.figura = r; if (!r) { dizer('figura'); mao((t) => { const l = grade.v.filter(a => a.marca), a = l[Math.floor(t * 2) % l.length]; return naMalha(a); }); }
        auto = async () => { if (estado.bola) return; auto = null; for (const a of grade.v.filter(a => a.virada !== a.marca)) { const p = naMalha(a); await levar(vivo, [{ x: p.x, y: p.y }, { x: p.x + 1, y: p.y }], 0.22); if (!vivo()) return; await espera(0.12); } };
        if (!await ate(() => { if (viradas()) mao(null); return !estado.bola && grade.v.every(a => a.virada === a.marca && !a.embaixo); }, vivo)) return; estado.livre = false; toque = null; auto = null; estado.certos++; som('tlim', 0.6); vibrar(); claro = 0.4; if (!await falas(vivo, 'igual')) return; await espera(1); if (!vivo()) return;
    }
    semear(); estado.fase = 'livre'; estado.figura = null; estado.livre = true; $('ajuda').hidden = true; let ok = false; $('aqui').hidden = $('apagar').hidden = false; $('aqui').onclick = () => { ok = true; }; $('apagar').onclick = () => { for (const a of grade.v) a.virada = a.embaixo = false; som('tof', 0.5); }; dizer('invente'); if (await ate(() => ok, vivo)) fim(false);
}
const ritmo = [];
function fim(historia) { novaCena(); estado.bola = null; toque = null; estado.livre = false; estado.fase = 'fim'; for (const i of ['ajuda', 'aqui', 'apagar']) $(i).hidden = true; $('fim').hidden = false; $('fim').classList.toggle('lado', estado.cena === 'mapa'); if (tioX && !tela.emPe) animar(0.5, u => { tioX = 1 - u; }); /* deitado, meu tio dá lugar aos botões */ if (historia) avisar('feito'); const o = [...ritmo].sort((a, b) => a - b); if (o.length && q.get('medir') === '1') $('ritmo').textContent = `teste: ${o[o.length >> 1]} quadros por segundo; no pior momento, ${o[Math.floor(o.length * 0.05)]}; nitidez ${tela.nivel}`; }

/* ---------- Toques ---------- */
const avisar = (o) => { if (parent !== window) parent.postMessage({ laboratorio: 'agulhas', acao: o }, location.origin); };
const perto = (p, x, y, d) => Math.hypot(p.x - x, p.y - y) < d, noAngulo = (p, x, y) => Math.atan2(x - p.x, p.y - y);
const naFolha = (x, y) => estado.folhas.findIndex(f => Math.abs(x - f.x) < f.l / 2 + 7 && Math.abs(y - f.y) < f.l / 2 + 6);
function ligarToques() {
    const c = $('tela');
    c.addEventListener('pointerdown', (e) => {
        if (toque || estado.fase === 'fim' || estado.fase === 'abrindo') return; const x = e.clientX, y = e.clientY; if (maoAte) maoAte.desde = performance.now(); try { c.setPointerCapture(e.pointerId); } catch { /* toque simulado */ } const T = { id: e.pointerId, x, y, andou: false };
        if (estado.cena === 'mesa' || estado.cena === 'nevoa') {
            const k = estado.caixas.findIndex((_, k) => perto(posto(k), x, y, posto(k).r * 1.18)); if (k >= 0) { toque = { ...T, que: 'caixa', k, a: noAngulo(posto(k), x, y) }; estado.caixas[k].alvo = null; return; }
            if (estado.fase === 'cortina' && y < fundo().em(0, QT().mesa)[1]) { toque = { ...T, que: 'cortina', de: estado.cortina, lado: x < tela.w / 2 ? -1 : 1 }; return; }
            if (estado.procura) { const l = estado.lugares.findIndex(l => perto(lugar(l), x, y, 115 * U())); if (l >= 0) estado.lugar = l; } return;
        }
        if (estado.cena === 'agulhas') { if (estado.livre) { toque = { ...T, que: 'luz' }; porBola(x, y); } return; }
        if (estado.vira) { toque = { ...T, que: 'folha' }; return; }
        if (estado.onde) { const Q = painel(); if (x > Q.x && x < Q.x + Q.w && y > Q.y && y < Q.y + Q.h) { const my = (y - Q.y) / Q.h * 8; if (my > 4.9) estado.praia = 'outra'; else if (my < 3.1) estado.praia = 'saida'; } return; }
        const k = naFolha(x, y); if (k < 0) return; if (estado.pergunta) estado.dia = k; else if (estado.desvira) desvirar(k);
    });
    c.addEventListener('pointermove', (e) => {
        if (!toque || e.pointerId !== toque.id) return; const x = e.clientX, y = e.clientY; if (Math.hypot(x - toque.x, y - toque.y) > 10) toque.andou = true;
        if (toque.que === 'caixa') { const b = estado.caixas[toque.k]; if (!b) return; const a = noAngulo(posto(toque.k), x, y), d = volta(a - toque.a); toque.a = a; if (!toque.andou) return; girarCaixa(b, d); b.vc = d * 40; }
        else if (toque.que === 'cortina' && estado.fase === 'cortina') estado.cortina = Math.max(toque.de, Math.min(1, toque.de + Math.abs(x - toque.x) / (tela.w * R(0.24, 0.15)) * 0.7)); else if (toque.que === 'luz' && estado.livre) { const l = e.getCoalescedEvents?.() || []; for (const m of l) porBola(m.clientX, m.clientY); porBola(x, y); }   // os pontos que o navegador juntou num quadro só
    });
    const solto = (e) => {
        if (!toque || e.pointerId !== toque.id) return; const t = toque; toque = null; if (maoAte) maoAte.desde = performance.now();
        if (t.que === 'caixa' && !t.andou) { if (estado.escolhe) estado.escolhido = t.k; else { const b = estado.caixas[t.k]; if (b) b.alvo = b.caixa + PI * 0.5; som('toc', 0.4); } }
        else if (t.que === 'cortina' && !t.andou && auto) auto(); else if (t.que === 'luz') soltarBola(); else if (t.que === 'folha') estado.passar = true;
    };
    c.addEventListener('pointerup', solto); c.addEventListener('pointercancel', solto); addEventListener('contextmenu', (e) => e.preventDefault());
    for (const b of document.querySelectorAll('[data-jogo]')) b.onclick = () => ({ viagem, nevoeiro, figura })[b.dataset.jogo]();
    $('ajuda').onclick = () => { if (auto) auto(); };
    $('repetir').onclick = () => { if (falaAtual && !Voz.falando) { falante = falaAtual[0]; Voz.repetir(...falaAtual); } };
    $('voz').onclick = () => { const l = Voz.alternar(); $('voz').textContent = l ? '🔊' : '🔇'; $('voz').setAttribute('aria-pressed', String(l)); };
    $('sair').onclick = () => { Voz.calar(); if (parent !== window) avisar('sair'); else location.href = '../../parte-3.html'; };
    $('seguir').onclick = () => { Voz.calar(); if (parent !== window) avisar('seguir'); else location.href = '../../parte-3.html'; };
}
/* A caixa roda, e a agulha só leva um tranquinho */
function girarCaixa(b, d) { b.caixa += d; b.girou += Math.abs(d); b.ag.v += d * 2.4; b.passo = (b.passo || 0) + Math.abs(d); if (b.passo > 0.5) { b.passo = 0; som('toc', 0.18, 1.7); } }

/* ---------- A cada quadro ---------- */
const falando = (quem) => falante === quem && Voz.falando;
function asBussolas(c, dt, t) {
    estado.caixas.forEach((b, k) => {
        const p = posto(k), alem = rumoDe(k); if (b.alvo !== null) { const d = (b.alvo - b.caixa) * Math.min(1, dt * 7); girarCaixa(b, d); if (Math.abs(b.alvo - b.caixa) < 0.02) b.alvo = null; } else if (!toque || toque.k !== k) { b.vc *= Math.exp(-dt * 4); if (Math.abs(b.vc) > 0.05) girarCaixa(b, b.vc * dt); }
        correr([b.ag], dt, null); b.treme = Math.max(0, b.treme - dt * 1.4); const a = b.ag.a + alem + Math.sin(t * 40) * b.treme * 0.08; b.rumo = a;
        if (estado.escolhe) C.brilho(c, p.x, p.y, p.r * (1.6 + Math.sin(t * 3 + k * 1.5) * 0.08), C.COR.ouro, 0.5); if (estado.escolhido === k) C.brilho(c, p.x, p.y, p.r * 1.9, C.COR.ouro, 0.9);
        C.bussola(c, b.dono, p.x, p.y, p.r, b.caixa, a);
        if (estado.fios > 0) { const l = estado.cena === 'mesa' ? 0 : p.r * 0.95, x0 = p.x + Math.sin(a) * p.r * 0.62, y0 = p.y - Math.cos(a) * p.r * 0.62, [tx, ty] = l ? [x0 + Math.sin(a) * l, y0 - Math.cos(a) * l] : b.ag.virada ? [x0 + Math.sin(a) * p.r * 0.9, y0 - Math.cos(a) * p.r * 0.9] : torre(); C.fio(c, x0, y0, tx, ty, t, '#ff6a4a', 6 * U(), estado.fios); }
    });
}
function cenaMesa(c, dt, t) {
    const { w, h } = tela, f = fundo(), Q = QT(), u = U(), chave = `${Q.img}`; tela.por(tela.camada('quarto', chave, k => k.drawImage(f.i, f.x, f.y, f.W, f.H)));
    estado.sino = Math.max(0, estado.sino - dt * 1.2); if (estado.sino > 0) { const [x, y] = torre(); for (let k = 0; k < 3; k++) { const z = ((1 - estado.sino) + k * 0.33) % 1; c.strokeStyle = `rgba(255,240,190,${(1 - z) * 0.8 * estado.sino})`; c.lineWidth = 4 * u; c.beginPath(); c.arc(x, y, (20 + z * 90) * u, 0, 7); c.stroke(); } }
    const i = C.IMG.cortina, [x0, y0] = f.em(Q.janela[0], Q.janela[1]), [x1, y1] = f.em(Q.janela[2], Q.janela[3]), m = 16 * u, W = (x1 - x0) / 2 + m + 7 * u, larg = W * (1 - 0.74 * estado.cortina), alt = (y1 - y0) + m * 1.6, onda = toque?.que === 'cortina' ? Math.sin(t * 12) * 0.01 : 0;
    if (i) { c.drawImage(i, x0 - m, y0 - m, larg, alt * (1 + onda)); c.save(); c.translate(x1 + m, 0); c.scale(-1, 1); c.drawImage(i, 0, y0 - m, larg, alt * (1 + onda)); c.restore(); } c.fillStyle = '#6a431f'; redondo(c, x0 - m * 2, y0 - m * 1.7, x1 - x0 + m * 4, 13 * u, 6 * u); c.fill();
    // Axel e Grauben, atrás da mesa
    const my = f.em(0, Q.mesa)[1], A = R(560, 500) * u, pe = my + A * R(0.4, 0.4); C.boneco(c, estado.escolhe || estado.cortina < 0.5 ? 'axel-ouve' : 'axel-espanto', w * R(0.13, 0.15), pe, A, { cara: falando('axel') && Math.sin(t * 21) + Math.sin(t * 13.3) > -0.25 ? 'axel-fala' : null, balanco: falando('axel') ? Math.sin(t * 4) * 0.01 : 0, sombra: false }); C.boneco(c, estado.cortina > 0.6 ? 'grauben-alegre' : 'grauben-fala', w * R(0.87, 0.85), pe, A, { balanco: falando('grauben') ? Math.sin(t * 5) * 0.014 : 0, sombra: false });
    c.save(); c.beginPath(); c.rect(0, my, w, h - my); c.clip(); c.drawImage(tela.guardadas.get('quarto').k, 0, 0, w, h); c.restore(); asBussolas(c, dt, t);
}
function asFolhas(c, dt, t) {
    const ordem = estado.folhas.map((_, k) => k).sort((a, b) => a === estado.folha ? 1 : b === estado.folha ? -1 : a - b);
    for (const k of ordem) {
        const f = estado.folhas[k], v = vaga(k), z = 1 - Math.exp(-dt * (RAPIDO ? 40 : 7)); if (v.escondida) { Object.assign(f, { x: v.x, y: v.y, l: v.l }); if (k !== estado.folha + 1) continue; } else { f.x += (v.x - f.x) * z; f.y += (v.y - f.y) * z; f.l += (v.l - f.l) * z; }
        if (!f.sem && !v.escondida) { const falta = volta(flecha(f) - f.a); f.v += ((Math.abs(falta) > 3 ? Math.sign(falta || 1) * 0.35 : Math.sin(falta)) * 46 - f.v * 5) * dt; f.a = volta(f.a + f.v * dt); } f.acesa = Math.max(0, f.acesa - dt * 0.45);
        const alvo = estado.pergunta || estado.desvira && !f.sem, neutra = !!estado.mar; if (alvo) C.brilho(c, f.x, f.y, f.l * (0.82 + Math.sin(t * 3 + k) * 0.03), C.COR.ouro, 0.4);
        C.pagina(c, k, f.x, f.y, f.l, { a: f.sem || v.escondida ? null : f.a, dia: k, acesa: f.acesa, bola: f.bola && (neutra || estado.fase !== 'caderno' || k === estado.folha), interroga: !neutra && f.nome === 'praia', neutra, t, tomba: v.escondida ? 0.02 : 0 });
        // na folha grande, um fio liga a ponta vermelha ao que ela mostra
        if (estado.fase === 'caderno' && k === estado.folha && !f.sem && Math.abs(f.v) < 1.2) { const p = flechinha(k), a = f.a; C.fio(c, p.x + Math.sin(a) * p.r * 0.95, p.y - Math.cos(a) * p.r * 0.95, p.x + Math.sin(a) * p.r * 2.2, p.y - Math.cos(a) * p.r * 2.2, t, '#ff6a4a', f.l * 0.011); }
    }
}
function cenaCaderno(c, dt, t) { madeira(c); if (estado.fase === 'caderno') { const P = painel(); c.strokeStyle = 'rgba(255,240,205,0.4)'; c.lineWidth = 3; c.setLineDash([9, 9]); for (let k = estado.folha; k < 6; k++) { redondo(c, P.gx + (k % P.col) * P.passo - P.l / 2, P.gy + Math.floor(k / P.col) * P.passo - P.l / 2, P.l, P.l, P.l * 0.05); c.stroke(); } c.setLineDash([]); } if (estado.grade === 'cheia') { c.strokeStyle = 'rgba(255,240,205,0.5)'; c.lineWidth = 6 * U(); c.setLineDash([2, 16 * U()]); c.lineCap = 'round'; c.beginPath(); estado.folhas.forEach((f, k) => c[k ? 'lineTo' : 'moveTo'](f.x, f.y)); c.stroke(); c.setLineDash([]); } asFolhas(c, dt, t); }
/* A mesa vista de cima: a mesma madeira do quarto */
function madeira(c) { tela.por(tela.camada('madeira', 'm', k => { const { w, h } = tela, i = C.IMG['quarto-d']; if (i) { const y = i.naturalHeight * 0.7, H = i.naturalHeight * 0.29; k.drawImage(i, i.naturalWidth * 0.2, y, H * Math.min(2, w / h), H, 0, 0, w, h); } k.fillStyle = 'rgba(40,20,8,0.28)'; k.fillRect(0, 0, w, h); })); }
function cenaMapa(c, dt, t) {
    madeira(c); const Q = painel(), u = U(); C.mapa(c, Q, estado.mar); const pts = pontos(), px = (p) => C.noMapa(Q, p), s = Q.w * 0.055;
    if (estado.mar) { const [x, y] = px(estado.fimCerto); C.brilho(c, x, y, s * (3.2 + Math.sin(t * 3) * 0.2 + estado.chegou), C.COR.ouro, 0.35 + estado.chegou * 0.4); C.ilha(c, x, y, s * 0.95, t); const [a, b] = px(estado.inicio); c.fillStyle = '#d9b977'; c.beginPath(); c.arc(a, b, s * 0.5, 0, 7); c.fill(); }
    if (estado.onde || estado.chegou && !estado.mar) for (const [y, on] of [[MARGEM, estado.onde], [OUTRA, true]]) if (on) { c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.28 + Math.sin(t * 4 + y) * 0.1; const [a, b] = px({ x: 5, y }); c.drawImage(mancha(C.COR.ouro), a - Q.w * 0.52, b - s * 1.7, Q.w * 1.04, s * 3.4); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; }
    const [x, y] = C.trilha(c, Q, pts, estado.traco, { acesa: estado.chegou, pe: estado.mar ? 99 : 5 });
    if (estado.chegou && estado.traco >= pts.length - 1) { const v = (t * 1.5) % (pts.length + 1), k = Math.min(pts.length - 2, Math.floor(v)), f = Math.min(1, v - k), p = px({ x: pts[k].x + (pts[k + 1].x - pts[k].x) * f, y: pts[k].y + (pts[k + 1].y - pts[k].y) * f }); C.brilho(c, ...p, s * 1.5, C.COR.ouro, estado.chegou); }
    // onde a bola passou, no caminho
    estado.folhas.forEach((f, k) => { if (f.bola && estado.traco > k) { const p = px(f.sem ? pts[k] : { x: (pts[k].x + pts[k + 1].x) / 2, y: (pts[k].y + pts[k + 1].y) / 2 }); C.bolaDeLuz(c, ...p, s * 0.32, t); } });
    if (estado.traco < 5 || estado.mar) { const k = Math.min(estado.folhas.length - 1, Math.floor(Math.min(estado.traco, estado.folhas.length - 0.01))); c.save(); c.translate(x, y); c.rotate(estado.folhas[k].sem ? estado.folhas[k - 1].g : estado.folhas[k].g); C.jangada(c, 0, 0, s * 1.5); c.restore(); }
    else { const p = px(pts[5]); c.save(); c.translate(...p); c.rotate(estado.folhas[4].g); C.jangada(c, 0, 0, s * 1.25); c.restore(); }
    if (estado.fase !== 'fim' || estado.mar) asFolhas(c, dt, t); if (tioX > 0) C.boneco(c, 'tio-contente', tela.w * (1.25 - R(0.45, 0.37) * tioX), R(tela.h - folga() - 30, base() + 40 * u), R(470, 560) * u, { balanco: (1 - tioX) * 0.5 + (falando('tio') ? Math.sin(t * 6) * 0.02 : 0) });
}
function cenaAgulhas(c, dt, t) {
    const { w, h } = tela, s = grade.s; tela.por(tela.camada('noite', `${estado.figura}`, k => {
        const f = C.cobrir('tempestade', w, h); if (f.i) k.drawImage(f.i, f.x, f.y, f.W, f.H); for (const a of grade.v) { const p = naMalha(a); k.fillStyle = 'rgba(10,14,30,0.45)'; k.beginPath(); k.arc(p.x + s * 0.02, p.y + s * 0.04, s * 0.43, 0, 7); k.fill(); k.fillStyle = a.marca ? '#ffc861' : '#d8c8a4'; k.beginPath(); k.arc(p.x, p.y, s * 0.41, 0, 7); k.fill(); k.fillStyle = a.marca ? '#fff0c4' : '#c4b28c'; k.beginPath(); k.arc(p.x, p.y, s * (a.marca ? 0.33 : 0.35), 0, 7); k.fill(); }
    }));
    if (estado.bola) { estado.passeio += dt; correr(grade.v, dt, estado.bola); estado.bola.de = { x: estado.bola.x, y: estado.bola.y }; } else correr(grade.v, dt * (RAPIDO ? 3 : 1), null);
    for (const a of grade.v) { if (a.viradas !== (a.ouvi || 0)) { a.ouvi = a.viradas; a.pulo = 1; som('toc', 0.35, a.virada ? 0.85 : 1.3); } a.pulo = Math.max(0, (a.pulo || 0) - dt * 2.2); }
    const mi = estado.minha && aMinha(); if (estado.bola) { const p = naMalha(estado.bola); C.brilho(c, p.x, p.y, s * 3.4, C.COR.luz, 0.35); if (!mi) C.bolaDeLuz(c, p.x, p.y, s * 0.42, t); }   // a luz por baixo, para se ver a agulha rodando
    for (const a of grade.v) { if (a === mi) continue; const p = naMalha(a); if (a.pulo > 0) C.brilho(c, p.x, p.y, s * 0.9, C.COR.ouro, a.pulo * 0.8); C.agulha(c, p.x, p.y, s * 0.74 * (1 + a.pulo * 0.18), a.a, { alfa: mi ? 0.55 : 1 }); }
    if (mi) { const p = naMalha(mi); C.brilho(c, p.x, p.y, s * (2 + Math.sin(t * 3) * 0.15), C.COR.ouro, 0.55); C.bussola(c, 'axel', p.x, p.y, s * 0.78, 0, mi.a); }
    if (estado.bola) { const p = naMalha(estado.bola); C.bolaDeLuz(c, p.x, p.y, s * 0.42, t, mi ? 0.75 : 0.3); if (mi && mi.embaixo) { const m = naMalha(mi); C.agulha(c, m.x, m.y, s * 0.92, mi.a); } } faisca = Math.max(0, faisca - dt * 2.6); if (faisca > 0 && estado.cai) C.bolaDeLuz(c, estado.cai.x, estado.cai.y, s * (0.42 + (1 - faisca) * 0.7), t, faisca * 0.8);
}
function cenaNevoa(c, dt, t) {
    const { w, h } = tela, u = U(); tela.por(tela.camada('campo', 'c', k => { const f = C.cobrir('campo', w, h); if (f.i) k.drawImage(f.i, f.x, f.y, f.W, f.H); }));
    c.fillStyle = `rgba(232,238,242,${0.42 - 0.2 * estado.sino})`; c.fillRect(0, 0, w, h);
    const nuvem = (x, y, r, f) => { c.globalAlpha = f; c.drawImage(mancha('236,240,243', 0.25), x - r, y - r * 0.72, r * 2, r * 1.44); c.globalAlpha = 1; };
    if (estado.lugares) estado.lugares.forEach((l) => { const p = lugar(l); if (torres[l] > 0 && l === estado.certa) { const i = C.IMG.torre, H = 250 * u; if (i) c.drawImage(i, p.x - H * i.naturalWidth / i.naturalHeight / 2, p.y - H * 0.62, H * i.naturalWidth / i.naturalHeight, H); } });
    for (let k = 0; k < 14; k++) { const a = k * 2.4 + t * 0.03 * (k % 2 ? 1 : -1), rx = w * (0.36 + 0.2 * ((k * 7) % 5) / 5), ry = h * (0.34 + 0.2 * ((k * 3) % 5) / 5), x = w / 2 + Math.cos(a) * rx, y = h * 0.45 + Math.sin(a) * ry; let f = 0.8; if (estado.lugares) for (const l of estado.lugares) { const p = lugar(l); if (torres[l] && Math.hypot(p.x - x, p.y - y) < 260 * u) f *= 1 - torres[l]; } nuvem(x, y, 250 * u, f); }
    if (estado.lugares) estado.lugares.forEach((l) => { const p = lugar(l), f = 1 - (torres[l] || 0); if (f > 0) { nuvem(p.x, p.y, (175 + Math.sin(t * 2 + l) * 8) * u, f); nuvem(p.x - 40 * u, p.y + 20 * u, 120 * u, f); nuvem(p.x + 50 * u, p.y - 10 * u, 120 * u, f); if (estado.procura) { c.globalAlpha = f; c.fillStyle = '#6d7f8c'; c.font = `700 ${64 * u}px Fredoka, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', p.x, p.y + Math.sin(t * 3 + l) * 4 * u); c.globalAlpha = 1; } } });
    if (estado.sino > 0) { estado.sino = Math.max(0, estado.sino - dt * 1.2); const p = lugar(estado.certa || 0); C.brilho(c, p.x, p.y, 200 * u, C.COR.ouro, estado.sino * 0.3); } asBussolas(c, dt, t);
}
function desenhar(c, dt, t) {
    relogio = t; if (estado.fase === 'abrindo') { c.fillStyle = '#1d2436'; c.fillRect(0, 0, tela.w, tela.h); return; }
    ({ mesa: cenaMesa, caderno: cenaCaderno, mapa: cenaMapa, agulhas: cenaAgulhas, nevoa: cenaNevoa })[estado.cena](c, dt, t);
    if (claro > 0) { claro = Math.max(0, claro - dt * 1.1); c.fillStyle = `rgba(255,246,220,${claro * 0.6})`; c.fillRect(0, 0, tela.w, tela.h); } if (veu > 0) { c.globalAlpha = veu; c.fillStyle = '#141a2b'; c.fillRect(0, 0, tela.w, tela.h); c.globalAlpha = 1; } moverMao(t);
}
function arrumar() {
    document.body.classList.toggle('alcas', !!folga()); if (!grade) return; const g = malha(); if (g.col === grade.col && g.lin === grade.lin) { Object.assign(grade, g); return; }
    const velha = grade; semear(); if (velha.v[0] && estado.figura !== null) { const F = FIGURAS[estado.figura], ox = Math.floor((grade.col - 5) / 2), oy = Math.floor((grade.lin - 5) / 2); for (const a of grade.v) a.marca = F[a.y - oy]?.[a.x - ox] === '#'; } estado.bola = null;   // o tablet virou: outra malha, a mesma cena
}
async function comecar() {
    const passo = (f) => { window.arrumando?.(f); return new Promise(r => requestAnimationFrame(() => setTimeout(r))); }; await passo(0.88); await Promise.all(['600 40px Fredoka', '700 40px Fredoka'].map(f => document.fonts.load(f).catch(() => {})));
    await C.carregar(['quarto-d', 'quarto-p', 'cortina', 'torre', 'bussola-axel', 'bussola-grauben', 'bussola-tio', 'pag-0', 'pag-1', 'pag-2', 'pag-3', 'pag-4', 'pag-5', 'mapa', 'jangada', 'tempestade', 'campo', 'grauben-fala', 'grauben-alegre', 'axel-fala', 'axel-ouve', 'axel-espanto', 'tio-contente']); await passo(0.94);
    tela = new Tela($('tela'), { nivel: q.has('q') ? Number(q.get('q')) : null }); tela.aoMedir = arrumar; arrumar(); tela.desenhar = desenhar; tela.aoContar = (n) => { ritmo.push(n); if (ritmo.length > 900) ritmo.shift(); if (q.get('medir') === '1') { $('medida').hidden = false; $('medida').textContent = `${n} q/s · nível ${tela.nivel}`; } };
    let tinha = alcas(); setInterval(() => { if (alcas() !== tinha) { tinha = alcas(); tela.medir(); } }, 1000);
    ligarToques(); window.LAB = { estado, get tela() { return tela; }, get grade() { return grade; }, posto: (k) => posto(k), folha: (k) => ({ x: estado.folhas[k].x, y: estado.folhas[k].y, l: estado.folhas[k].l }), flechinha, naMalha: (a) => naMalha(a), minha: () => naMalha(aMinha()), lugar, noMapa: (p) => { const m = C.noMapa(painel(), p); return { x: m[0], y: m[1] }; }, pontos, cortina: () => { const f = fundo(), j = QT().janela; return { x: tela.w / 2, y: f.em(0, (j[1] + j[3]) / 2)[1] }; }, ajudar: () => auto && auto() };
    const jogos = { cortina, caderno, quando, luz, minha, mapa: () => mapa(), onde: () => mapa(true), viagem, nevoeiro, figura }; (jogos[q.get('fase')] || mesa)();
    setTimeout(() => Voz.preparar(), 5000); await passo(0.98); requestAnimationFrame(() => requestAnimationFrame(() => { window.arrumando?.(1); $('abrindo').classList.add('pronto'); setTimeout(() => $('abrindo').remove(), 600); }));
}
comecar().catch((e) => { console.error(e); $('abrindo').innerHTML = '<p>Este aparelho não consegue abrir o laboratório.</p>'; const b = document.createElement('button'); b.textContent = 'Voltar ao livro'; b.onclick = () => parent !== window ? avisar('sair') : history.back(); $('abrindo').append(b); });
