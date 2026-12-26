// Laboratório 6 — A voz que viaja. Um verbo só, bater e contar: o som é uma luz que corre pela pedra, e a cada tempinho uma
// pedrinha entra no cordão, até a resposta voltar. Dobrado ao meio (a voz foi e voltou), o cordão mostra onde meu tio está.
// Ficha: ./FICHA.md. Testes: ?fase=bocas|conta|palpite|dobra|tres|tocas|bater|esconder, ?q=0..4, ?rapido=1
import * as THREE from 'three';
import { Palco } from '../nucleo/palco.js';
import { Voz, RAPIDO } from '../nucleo/voz.js';
import { Cena, COR } from './cena.js';
import { voz, cordao, prova, duasBatidas, CHAMAR, BATER, TOTAL, META, POR_KM } from './onda.js';
import { FALAS } from './dados.js';
import GRAVADAS from './voz/indice.json';

const $ = (id) => document.getElementById(id), q = new URLSearchParams(location.search);
const espera = (s) => new Promise(r => setTimeout(r, RAPIDO ? Math.min(50, s * 100) : s * 1000));
const TEMPO = 0.5, LONGO = 16;   // segundos de jogo por pedrinha; pedrinhas que cabem no túnel dos degraus
const CORES = ['#ffb347', '#5fd6bd', '#ff8d6e', '#b99cff'];   // os grupos de três
/* conta: pedrinhas no cordão; cabe: quantas o túnel mede; ponta: onde está a ponta do cordão (total = esticado, 0 = dobrado) */
const estado = { fase: 'abrindo', forma: 'arco', conta: 0, cabe: TOTAL, ponta: TOTAL, grupos: 0, achou: [], toques: 0, bocas: [6, 2], podeBoca: [], boca: null, chama: false, chamou: 0, pondo: false, palpite: null, puxa: false, separa: false, tocas: null, toca: null, enganos: 0, certos: 0, provas: 0 };
let palco, cena, vez = 0, auto = null, toque = null, falaAtual = null, falante = 'axel', maoAte = null, voando = null, resto = {};

/* ---------- Sons: os mesmos dos outros laboratórios; o eco é a mesma batida, mais baixa e mais tarde ---------- */
const sons = {}; for (const s of ['toc', 'tof', 'tlim', 'tum', 'puf']) sons[s] = Array.from({ length: s === 'toc' ? 4 : 2 }, () => { const a = new Audio(`./som/${s}.mp3`); a.preload = 'auto'; a.preservesPitch = false; return a; });
const som = (s, v = 0.6, tom = 1) => { if (!Voz.ligada) return; const a = sons[s].find(x => x.paused) || sons[s][0]; a.volume = Math.min(1, v); a.playbackRate = tom; try { a.currentTime = 0; } catch { /* ainda carregando */ } a.play().catch(() => {}); };
const longe = new Audio();   // uma fala já gravada, devolvida baixinho pelo fundo do túnel
const devolver = (texto, v) => { som('toc', v * 0.6, 0.8); if (!Voz.ligada || !GRAVADAS[texto]) return; longe.src = `./voz/${GRAVADAS[texto]}`; longe.volume = v; longe.play().catch(() => {}); };

/* ---------- Falas ---------- */
Voz.gravadas = GRAVADAS;
Voz.aoFalar = (_, texto) => { $('fala').hidden = false; $('texto').textContent = texto; const i = $('quem'); i.src = `./img/${falante}.webp`; i.alt = { tio: 'Meu tio', hans: 'Hans', axel: 'Axel' }[falante]; i.classList.remove('fala'); void i.offsetWidth; i.classList.add('fala'); };
async function dizer(nome) { const f = FALAS[nome]; falaAtual = f; falante = f[0]; return Voz.falar(f[0] === 'hans' ? 'tio' : f[0], f[1]); }   // sem gravação, Hans usa a voz grave do aparelho
const novaCena = () => { const c = ++vez; auto = null; mao(null); return () => c === vez; };
const falas = async (vivo, ...nomes) => { for (const n of nomes) { if (!vivo()) return false; await dizer(n); } return vivo(); };
const ate = async (f, vivo) => { while (!f()) { await espera(0.05); if (!vivo()) return false; } return vivo(); };
const calado = (vivo) => ate(() => RAPIDO || !Voz.falando, vivo);
const animar = (seg, f, vivo = () => true, reto = false) => new Promise(fim => { const t0 = performance.now(), ms = RAPIDO ? Math.max(60, seg * 60) : seg * 1000, passo = () => { if (!vivo()) return fim(false); const u = Math.min(1, (performance.now() - t0) / ms); f(reto ? u : u * u * (3 - 2 * u)); u < 1 ? requestAnimationFrame(passo) : fim(true); }; passo(); });

/* ---------- Tela ---------- */
const alcas = () => { try { return parent !== window && parent.document.body.classList.contains('barras-auto'); } catch { return false; } };
const folga = () => alcas() ? 40 : 0;
function arrumarTela() { document.body.classList.toggle('alcas', !!folga()); cena.medir(); $('aqui').style.left = `${palco.w - 100}px`; $('aqui').style.top = `${palco.h - folga() - 172}px`; }
function mao(gesto, ja = false) { maoAte = gesto ? { gesto, desde: performance.now() - (ja ? 1500 : 0) } : null; $('mao').style.opacity = 0; }
function moverMao(t) { const p = maoAte && !toque && performance.now() - maoAte.desde > 1800 && maoAte.gesto(t); if (!p) { $('mao').style.opacity = 0; return; } $('mao').style.opacity = 1; $('mao').style.transform = `translate(${p[0] - 20}px, ${p[1] - 4}px)`; }
const bate = (p) => (t) => [p().x, p().y + Math.abs(Math.sin(t * 3)) * 12];
/* A mão leva a ponta do cordão de volta, por dentro do túnel */
const peloTunel = (t) => { const u = Math.min(1, (t * 0.36 % 1) / 0.8), p = emTunel(estado.ponta * (1 - u * u * (3 - 2 * u))); return [p.x, p.y]; };

/* ---------- Onde ficam as coisas ---------- */
const base = () => cena.h - folga() - (cena.o === 'p' ? 166 : 148);
/* O cordão pendurado na mão de Axel, na caverna */
function noArco(i) { const a = cena.o === 'p' ? 0.06 : 0.27, u = i / (TOTAL - 1), x = cena.w * (a + (0.95 - a) * u); return { x, y: base() + Math.sin(u * Math.PI) * 34 }; }
const raioArco = () => Math.min(17, cena.w * (cena.o === 'p' ? 0.89 : 0.68) / (TOTAL - 1) * 0.42);
const raioTunel = () => Math.min(19, cena.passo(estado.cabe) * 0.37);
function noCordao(i) {   // a pedrinha i (de 0 a conta - 1) no túnel, com o cordão dobrado até onde estiver a ponta
    const n = estado.conta, c = cordao(n, estado.ponta), m = i + 0.5, s = c.em(m), volta = c.volta(m), abre = Math.min(1, Math.abs(m - c.dobra) / 0.8) * Math.min(1, (n - estado.ponta) / 2);
    return cena.noTunel(s, estado.cabe, (volta ? 1 : -1) * raioTunel() * 1.08 * abre);
}
const emTunel = (s, lado = 0) => cena.noTunel(s, estado.cabe, lado);
const pontaDoCordao = () => cena.P[Math.max(0, estado.conta - 1)];
const bocaDaVoz = () => { const a = cena.bonecos.axel; return { x: a.x + a.alt * 0.1, y: a.y - a.alt * 0.76 }; };
/* Bonecos pequenos ao lado do túnel, na altura da pedrinha s */
function aoLado(s, alt) { const p = emTunel(s), r = raioTunel(); return cena.o === 'p' ? { x: p.x + r * 2.6 + alt * 0.2, y: p.y + alt * 0.45 } : { x: p.x, y: p.y - r * 1.7 }; }
const altPequeno = () => cena.o === 'p' ? Math.min(190, cena.h * 0.15) : Math.min(180, cena.h * 0.22);

/* ---------- A voz que corre ---------- */
/* Batida na caverna: o anel corre, e cada coisa responde quando ele chega nela */
function bater(x, y, cor = COR.axel, f = 1.15) {
    const a = cena.anel(x, y, cor, { f, vel: Math.max(cena.w, cena.h) * 0.42, alcance: Math.max(cena.w, cena.h) * 0.42 });
    if (cena.mapa < 0.5) a.falta = ['cristal', 'pingos', 'lanterna'].map(n => ({ n, d: Math.hypot(cena.coisa(n).x - x, cena.coisa(n).y - y) })); som('toc', 0.7); return a;
}
const RESPOSTA = { cristal: ['#c9b0ff', 'tlim', 1.25], pingos: ['#ff9d8a', 'toc', 1.7], lanterna: ['#ffd36b', 'tlim', 0.75] };
function respostas() {
    for (const a of cena.aneis) if (a.falta) for (const c of a.falta) if (!c.foi && a.r >= c.d) { c.foi = true; if (c.d > Math.max(cena.w, cena.h) * 0.75) continue; const [cor, s, tom] = RESPOSTA[c.n], p = cena.coisa(c.n), f = Math.max(0.25, 1 - c.d / Math.max(cena.w, cena.h)); cena.anel(p.x, p.y, cor, { f: 0.8 * f, vel: 300, alcance: 190 }); resto[c.n] = 1; som(s, 0.45 * f, tom); if (c.d < Math.max(cena.w, cena.h) * 0.3 && estado.fase === 'pedra' && !estado.achou.includes(c.n)) estado.achou.push(c.n); }
}
/* A luz some para dentro da boca k (fundo de 0 a 1) */
const noFundo = (k, fundo, cor) => { voando = { boca: k, fundo, cor }; };
/* A voz no túnel de lado: sai de Axel, chega em n e volta; as pedrinhas acendem uma por passo. Devolve se a cena segue */
async function viajar(vivo, n, { passo = 0.15, limite = 99, acende = true } = {}) {
    const fim = Math.min(2 * n, limite); let ult = 0, virou = false; cena.anel(emTunel(0).x, emTunel(0).y, COR.axel, { f: 0.7, vel: 300, alcance: 160 }); som('toc', 0.6);
    const ok = await animar(fim * passo, u => {
        const t = u * fim, v = voz(n, t), p = emTunel(v.p); voando = { x: p.x, y: p.y, cor: v.volta ? COR.tio : COR.axel };
        if (v.volta && !virou) { virou = true; cena.anel(p.x, p.y, COR.tio, { f: 0.9, vel: 300, alcance: 170 }); som('tlim', 0.35, 0.9); }
        const c = Math.floor(t + 0.001); while (ult < c) { ult++; if (acende && ult <= estado.conta) { const P = cena.P[ult - 1]; P.pulo = 1; P.tc.set(COR.acesa); som('toc', 0.3, 0.9 + ult * 0.018); } }
    }, vivo, true);
    if (!ok || 2 * n <= limite) voando = null;   // acabaram as pedrinhas: a voz fica à vista, ainda no caminho
    if (ok && 2 * n <= limite) { cena.anel(emTunel(0).x, emTunel(0).y, COR.tio, { f: 1, vel: 320, alcance: 200 }); som('tlim', 0.5); } return ok;
}
const cruas = () => cena.P.forEach(p => p.tc.set(COR.pedra));
/* Uma pedrinha por tempinho, sozinha; devolve se a cena segue */
async function contar(vivo, n, tempo, cada = () => {}) { for (let k = 1; k <= n; k++) { await animar(tempo, u => cada(k - 1 + u, k), vivo, true); if (!vivo()) return false; estado.conta = k; nascer(k - 1); som('toc', 0.42, 0.88 + k * 0.02); } return true; }
function nascer(i) { const P = cena.P[i], p = estado.forma === 'arco' ? noArco(i) : noCordao(i), a = estado.forma === 'arco' ? bocaDaVoz() : p; P.x = estado.forma === 'arco' ? (a.x + p.x) / 2 : p.x; P.y = estado.forma === 'arco' ? p.y - 70 : p.y - 26; P.e = 0; P.pulo = 0.7; P.tc.set(COR.pedra); P.cor.set(COR.acesa); }

function limpar() {
    Object.assign(estado, { conta: 0, ponta: TOTAL, grupos: 0, podeBoca: [], boca: null, chama: false, pondo: false, palpite: null, puxa: false, separa: false, tocas: null, toca: null, enganos: 0, provas: 0, numero: null, bocaConta: [0, 0], mostraTocas: false, dobrou: false });
    voando = null; toque = null; for (const l of Object.values(cena.luzes)) l.alvo = 0; for (const i of ['aqui', 'fim', 'passar', 'caminhos']) $(i).hidden = true; $('ajuda').hidden = false; cena.bonecos.tio.ta = cena.bonecos.hans.ta = 0; cruas();
}
const caverna = () => { estado.forma = 'arco'; cena.mapaAlvo = 0; estado.modo = 'caverna'; };
const tunel = (cabe) => { estado.forma = 'tunel'; estado.cabe = cabe; cena.mapaAlvo = 1; estado.modo = 'tunel'; };
const pose = (n) => { cena.bonecos.axel.pose = ['ouve', 'grita', 'alegre'].indexOf(n); };

/* ---------- 1. A voz chega, e a pedra acende ---------- */
async function pedra() {
    const vivo = novaCena(); limpar(); estado.fase = 'pedra'; estado.achou = []; estado.toques = 0; caverna(); pose('ouve'); await espera(0.5); if (!vivo()) return;
    const chega = () => { const b = cena.boca(2); cena.anel(b.x, b.y, COR.tio, { f: 1.5, vel: Math.max(cena.w, cena.h) * 0.4, alcance: Math.max(cena.w, cena.h) * 0.8 }); noFundo(2, 0.05, COR.tio); setTimeout(() => { voando = null; }, 900); som('tlim', 0.4, 0.8); };
    chega(); if (!await falas(vivo, 'chega')) return; pose('alegre'); if (estado.toques === 0 && !await falas(vivo, 'luz')) return; if (estado.toques === 0) dizer('toque');
    const alvo = () => { const n = ['cristal', 'pingos', 'lanterna'].find(x => !estado.achou.includes(x)); return n ? cena.coisa(n) : { x: cena.w / 2, y: cena.h / 2 }; }; mao(bate(alvo)); auto = () => { const p = alvo(); estado.toques++; bater(p.x + 40, p.y + 30); };
    for (let k = 0; k < 3; k++) { let desde = performance.now(); const n = estado.toques; if (!await ate(() => estado.achou.length > k || estado.toques > n + 3 && performance.now() - desde > 7000 && k > 0, vivo)) return; if (estado.achou.length <= k) break; mao(null); pose('ouve'); await dizer(estado.achou[k]); if (!vivo()) return; mao(bate(alvo)); }
    mao(null); auto = null; await espera(0.8); if (vivo()) bocas();
}

/* ---------- 2. Dois túneis iguaizinhos ---------- */
async function eco(vivo, k) {
    const n = estado.bocas[k], b = cena.boca(k), m = bocaDaVoz(); estado.podeBoca = []; mao(null); pose('grita'); dizer('oi'); cena.anel(m.x, m.y, COR.axel, { f: 0.9, vel: 700, alcance: 260 }); await animar(0.45, u => { voando = { x: m.x + (b.x - m.x) * u, y: m.y + (b.y - m.y) * u, cor: COR.axel }; }, vivo); if (!vivo()) return false;
    pose('ouve'); estado.bocaConta[k] = 0;
    for (let c = 1; c <= n; c++) { await animar(TEMPO * 1.15, u => { const t = c - 1 + u, f = 1 - Math.abs(t / n * 2 - 1); noFundo(k, f, t < n / 2 ? COR.axel : COR.eco); }, vivo, true); if (!vivo()) return false; estado.bocaConta[k] = c; cena.P[24 + k * 8 + c - 1].pulo = 1; som('toc', 0.42, 0.9 + c * 0.04); }
    voando = null; cena.anel(b.x, b.y, COR.eco, { f: 0.95, vel: 620, alcance: 420 }); devolver(FALAS.oi[1], 0.45); pose('alegre'); await espera(0.9); return vivo();
}
async function bocas() {
    const vivo = novaCena(); limpar(); estado.fase = 'bocas'; caverna(); pose('ouve'); estado.bocas = q.get('longo') === '1' || Math.random() < 0.5 && !q.has('longo') ? [2, 6] : [6, 2]; const foi = [];
    const pedir = (pode) => { estado.boca = null; estado.podeBoca = pode; mao(bate(() => cena.boca(pode[0]))); auto = () => { estado.boca = pode[0]; }; };
    dizer('bocas'); pedir([0, 1]); if (!await ate(() => estado.boca !== null, vivo)) return; foi.push(estado.boca); auto = null; if (!await eco(vivo, foi[0]) || !await falas(vivo, 'fundo')) return;
    pedir([1 - foi[0]]); if (!await ate(() => estado.boca !== null, vivo)) return; auto = null; if (!await eco(vivo, 1 - foi[0])) return;
    const longa = estado.bocas.indexOf(6); pose('ouve'); dizer('qual'); estado.boca = null; estado.podeBoca = [0, 1]; auto = () => { estado.boca = longa; }; mao((t) => { const b = cena.boca(Math.floor(t / 1.4) % 2); return [b.x, b.y + Math.abs(Math.sin(t * 2.24)) * 12]; });
    if (!await ate(() => estado.boca !== null, vivo)) return; const certo = estado.boca === longa; auto = null; mao(null); estado.podeBoca = []; const b = cena.boca(longa); for (let c = 0; c < 6; c++) cena.P[24 + longa * 8 + c].pulo = 1; cena.luz('boca', { x: b.x, y: b.y, r: b.r * 2, alvo: 1.4, cor: COR.axel }); som('tlim', certo ? 0.5 : 0.3); if (certo) pose('alegre');
    if (!await falas(vivo, certo ? 'compridoSim' : 'compridoNao')) return; await espera(0.5); if (vivo()) conta();
}

/* ---------- 3. Vinte e quatro pedrinhas ---------- */
async function conta() {
    const vivo = novaCena(); limpar(); estado.fase = 'conta'; caverna(); pose('ouve'); const b = () => cena.boca(2); cena.luz('boca', { x: b().x, y: b().y, r: b().r * 1.9, alvo: 0.9, cor: COR.tio }); dizer('grande');
    estado.podeBoca = [2]; mao(bate(b)); auto = () => { estado.boca = 2; }; if (!await ate(() => estado.boca !== null, vivo)) return; auto = null; mao(null); estado.podeBoca = []; cena.luz('boca').alvo = 0;
    const m = bocaDaVoz(); pose('grita'); dizer('grito'); cena.anel(m.x, m.y, COR.axel, { f: 1.1, vel: 700, alcance: 340 }); await animar(0.5, u => { voando = { x: m.x + (b().x - m.x) * u, y: m.y + (b().y - m.y) * u, cor: COR.axel }; }, vivo); if (!vivo()) return; pose('ouve'); estado.contando = true;
    let disse = 0; const ok = await contar(vivo, TOTAL, TEMPO, (t, k) => { noFundo(2, t < META ? t / META : 2 - t / META, t < META ? COR.axel : COR.tio); if (k === 2 && !disse) { disse = 1; dizer('conta'); } if (k === 15 && disse < 2 && !Voz.falando) { disse = 2; dizer('ainda'); } }); estado.contando = false; voando = null; if (!ok) return;
    cena.anel(b().x, b().y, COR.tio, { f: 1.6, vel: Math.max(cena.w, cena.h) * 0.6, alcance: Math.max(cena.w, cena.h) * 0.9 }); som('tlim', 0.55, 0.85); pose('alegre'); estado.numero = TOTAL; if (!await falas(vivo, 'demora', 'eu')) return; await espera(0.4); if (vivo()) palpite();
}
const comCordao = () => { estado.conta = TOTAL; estado.ponta = TOTAL; };

/* ---------- 4 e 5. O palpite, e a prova dele ---------- */
async function palpite() {
    const vivo = novaCena(); limpar(); comCordao(); estado.fase = 'palpite'; tunel(TOTAL); pose('ouve'); dizer('mapa'); await espera(1.4); if (!await calado(vivo)) return;
    for (let k = 0; k < 2; k++) {
        const p = await porTio(vivo, k ? null : 'palpite', k ? META : 17); if (p === null) return; estado.provas++; cruas(); pose('grita'); dizer('teste'); await espera(0.7); if (!vivo()) return; const r = prova(p); estado.resultado = r;
        if (!await viajar(vivo, p, { limite: TOTAL + (r === 'tarde' ? 5 : 0) })) return; pose(r === 'bem' ? 'alegre' : 'ouve'); if (r === 'cedo') for (let i = Math.floor(2 * p); i < TOTAL; i++) cena.P[i].pulo = 1;
        if (!await falas(vivo, r)) return; await espera(0.5); voando = null; if (r === 'bem') break; if (k === 0 && !await falas(vivo, 'outra')) return;
    }
    await espera(0.3); if (vivo()) dobra();
}
/* A criança põe meu tio em algum lugar do túnel e confirma; devolve a pedrinha onde ele ficou */
async function porTio(vivo, fala, ajuda, inteiro = false) {
    voando = null; estado.pondo = true; estado.inteiro = inteiro; let ok = false; if (estado.palpite === null) cena.bonecos.tio.ta = 0; else $('aqui').hidden = false; $('aqui').onclick = () => { if (estado.palpite !== null) ok = true; }; if (fala) dizer(fala);
    auto = () => { auto = null; por(ajuda); ok = true; }; mao((t) => { const u = 0.15 + 0.7 * (0.5 - 0.5 * Math.cos(t * 0.9)), p = emTunel(u * estado.cabe); return [p.x, p.y]; }); if (!await ate(() => ok, vivo)) return null; auto = null; estado.pondo = false; $('aqui').hidden = true; mao(null); som('tof', 0.5); return estado.palpite;
}
function por(s) { const n = estado.inteiro ? Math.max(2, Math.min(LONGO / 2, Math.round(s))) : Math.max(1, Math.min(estado.cabe, Math.round(s * 2) / 2)); if (estado.palpite === null) cena.bonecos.tio.pulo = 0.6; if (estado.palpite === null || Math.floor(estado.palpite) !== Math.floor(n)) som('toc', 0.3, 1.2); estado.palpite = n; cena.bonecos.tio.ta = 1; cena.bonecos.tio.pose = 0; $('aqui').hidden = false; mao(null); }

/* ---------- 6. A dobra ---------- */
async function dobra() {
    const vivo = novaCena(); estado.fase = 'dobra'; voando = null; tunel(TOTAL); comCordao(); cruas(); pose('ouve'); if (!await falas(vivo, 'voltou')) return; dizer('dobre'); if (!await puxar(vivo)) return;
    estado.palpite = META; const t = cena.bonecos.tio; t.ta = 1; t.pose = 1; t.pulo = 1; pose('alegre'); const p = emTunel(META); cena.luz('tio', { x: p.x, y: p.y, r: 150, alvo: 1.3, cor: COR.tio }); cena.anel(p.x, p.y, COR.tio, { f: 1.3, vel: 420, alcance: 420 }); som('tlim', 0.6); cena.claro = 0.7; vibrar(); await espera(1.1); if (!vivo()) return;
    const f = dizer('doze'); if (!await viajar(vivo, META, { passo: 0.12 })) return; await f; await espera(0.4); if (vivo()) tres();
}
/* A criança leva a ponta do cordão de volta até Axel */
async function puxar(vivo) {
    estado.puxa = true; estado.dobrou = false; mao(peloTunel, true); auto = () => { auto = null; toque = null; const de = estado.ponta; animar(1.8, u => { mover(de * (1 - u)); }, vivo); };
    if (!await ate(() => estado.dobrou, vivo)) return false; estado.puxa = false; auto = null; mao(null); toque = null; estado.ponta = 0; return true;
}
function mover(s) { const antes = Math.floor(estado.ponta); estado.ponta = Math.max(0, Math.min(estado.conta, s)); const agora = Math.floor(estado.ponta); if (agora !== antes) som('toc', 0.28, 1.35 - agora * 0.02); if (estado.ponta < 1.1) { estado.ponta = 0; estado.dobrou = true; } }
const vibrar = () => { if (navigator.vibrate) try { navigator.vibrate(30); } catch { /* sem vibração */ } };

/* ---------- 7. De três em três ---------- */
async function tres() {
    const vivo = novaCena(); estado.fase = 'tres'; cruas(); estado.grupos = 0; estado.separa = true; cena.bonecos.tio.pose = 1; dizer('tres'); mao((t) => { const u = Math.min(1, (t * 0.35 % 1) / 0.8), p = emTunel(estado.grupos * 3 + 0.4 + u * 2.6); return [p.x, p.y]; });
    auto = async () => { auto = null; while (vivo() && estado.grupos < 4) { juntar(); await espera(0.55); } }; if (!await ate(() => estado.grupos >= 4, vivo)) return; auto = null; mao(null); estado.separa = false; $('ajuda').hidden = true; await espera(0.6); if (!vivo()) return; pose('alegre'); cena.claro = 0.6; som('tlim', 0.5);
    const f = dizer('quatro'); for (let k = 0; k < 4; k++) { for (let i = k * 3; i < k * 3 + 3; i++) cena.P[i].pulo = cena.P[23 - i].pulo = 1; som('toc', 0.4, 1 + k * 0.12); await espera(0.55); } await f; if (!await falas(vivo, 'andar')) return; fim(true);
}
function juntar() { if (estado.grupos >= META / POR_KM) return; const g = estado.grupos++; for (let i = g * 3; i < g * 3 + 3; i++) for (const j of [i, 23 - i]) { cena.P[j].tc.set(CORES[g]); cena.P[j].pulo = 1; } const p = emTunel(g * 3 + 3); cena.anel(p.x, p.y, CORES[g], { f: 0.6, vel: 260, alcance: 120 }); som('tof', 0.5, 1 + g * 0.1); som('toc', 0.4, 1 + g * 0.12); }

/* ---------- Jogar de novo ---------- */
const sortear = (l) => l.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(v => v[1]);
/* Axel chama, e a resposta demora 2n pedrinhas; a voz não aparece: só a conta */
async function chamar(vivo, n, tempo) {
    estado.conta = 0; estado.ponta = 0; estado.chama = true; estado.chamou = 0; cruas(); mao(bate(() => ({ x: cena.bonecos.axel.x, y: cena.bonecos.axel.y - cena.bonecos.axel.alt * 0.4 }))); auto = () => { estado.chamou = 1; }; if (!await ate(() => estado.chamou, vivo)) return false; auto = null; mao(null); estado.chama = false; Voz.calar();
    pose('grita'); dizer('grito'); const p = emTunel(0); cena.anel(p.x, p.y, COR.axel, { f: 1, vel: 420, alcance: 190 }); estado.livreCresce = true; const ok = await contar(vivo, 2 * n, tempo); estado.livreCresce = false; if (!ok) return false; estado.ponta = estado.conta; cena.anel(p.x, p.y, COR.tio, { f: 1.2, vel: 420, alcance: 260 }); som('tlim', 0.55, 0.85); pose('ouve'); return true;
}
/* Escolher uma toca; o cordão pode ser dobrado para conferir. Devolve a pedrinha da toca */
async function escolher(vivo, certa, dobravel) { voando = null; estado.toca = null; estado.tocaPode = true; estado.puxa = dobravel; estado.dobrou = false; auto = async () => { auto = null; if (dobravel) await animar(1.2, u => mover(estado.conta * (1 - u)), vivo); await espera(0.5); if (vivo()) estado.toca = certa; }; if (!await ate(() => estado.toca !== null, vivo)) return null; auto = null; mao(null); estado.puxa = estado.tocaPode = false; toque = null; return estado.toca; }
async function tocas() {
    const vivo = novaCena(); limpar(); estado.fase = 'tocas'; estado.certos = 0; tunel(LONGO); const rodadas = [CHAMAR[Math.floor(Math.random() * 2)], ...sortear(CHAMAR.slice(2)).slice(0, 2)];
    for (let k = 0; k < rodadas.length; k++) {
        const r = rodadas[k]; estado.tocas = r.tocas; estado.procura = r.certa; cena.bonecos.tio.ta = 0; pose('ouve'); if (!k) dizer('tocas'); if (!await chamar(vivo, r.certa, TEMPO * 0.8)) return; if (!k) dizer('ondeTio');
        for (let v = 0; ; v++) {
            const t = await escolher(vivo, r.certa, true); if (t === null) return; estado.ponta = estado.conta; if (t === r.certa) break;
            estado.enganos++; cruas(); if (!await viajar(vivo, t, { limite: estado.conta + (t > r.certa ? 3 : 0) })) return; if (!await falas(vivo, t > r.certa ? 'tarde' : 'cedo')) return; if (v) mao(peloTunel);
        }
        estado.certos++; estado.palpite = r.certa; estado.tocas = null; const b = cena.bonecos.tio, p = emTunel(r.certa); b.ta = 1; b.pose = 1; b.pulo = 1; pose('alegre'); cena.luz('tio', { x: p.x, y: p.y, r: 140, alvo: 1.2, cor: COR.tio }); som('tlim', 0.5); const de = estado.ponta; animar(1, u => { estado.ponta = de * (1 - u); }, vivo);
        if (!await falas(vivo, k === 1 ? 'tioAchado' : 'tocaSim')) return; await espera(0.6); if (!vivo()) return; cena.luz('tio').alvo = 0; estado.palpite = null;
    }
    fim(false);
}
async function hans() {
    const vivo = novaCena(); limpar(); estado.fase = 'bater'; estado.certos = 0; tunel(LONGO); const h = cena.bonecos.hans; estado.hans = 11; h.ta = 1; pose('ouve');
    // quem chega primeiro?
    dizer('hansBate'); $('caminhos').hidden = false; let escolha = null; for (const b of document.querySelectorAll('[data-caminho]')) b.onclick = () => { escolha = b.dataset.caminho; }; auto = () => { escolha = 'pedra'; }; if (!await ate(() => escolha, vivo)) return; auto = null; $('caminhos').hidden = true; estado.escolha = escolha;
    if (!await batida(vivo, 11, true)) return; pose('alegre'); if (!await falas(vivo, 'pedraGanha', 'duas')) return;
    const rodadas = sortear(BATER).slice(0, 2);
    for (let k = 0; k < rodadas.length; k++) {
        const r = rodadas[k]; h.ta = 0; estado.conta = 0; cruas(); pose('ouve'); estado.tocas = r.tocas; estado.procura = r.certa; if (!k) { if (!await falas(vivo, 'ondeHans')) return; } else await espera(0.8); if (!vivo()) return; if (!await batida(vivo, r.certa, false)) return;
        for (;;) { const t = await escolher(vivo, r.certa, false); if (t === null) return; if (t === r.certa) break; estado.enganos++; estado.hans = t; dizer('hansNao'); cruas(); if (!await batida(vivo, t, true, false)) return; if (!await calado(vivo)) return; }
        estado.certos++; estado.hans = r.certa; estado.tocas = null; h.ta = 1; h.pulo = 1; pose('alegre'); som('tum', 0.5); if (!await falas(vivo, 'hansAqui')) return; if (!k && !await falas(vivo, 'semDobrar')) return; await espera(0.6); if (!vivo()) return;
    }
    fim(false);
}
/* Hans bate a n pedrinhas daqui: um anel depressa pela pedra e uma luz devagar pelo túnel. mostra: vê-se o caminho; conta: entram pedrinhas */
async function batida(vivo, n, mostra, conta = true) {
    const de = emTunel(n), a = emTunel(0), d = duasBatidas(n), vel = cena.passo(LONGO) / (d.pedra / n * TEMPO); if (conta) { estado.conta = 0; estado.ponta = 0; }
    if (mostra) { cena.bonecos.hans.pulo = 0.5; cena.anel(de.x, de.y, COR.hans, { f: 1.4, vel, alcance: cena.w * 1.2 }); } som('tum', mostra ? 0.6 : 0.01); await espera(d.pedra * TEMPO); if (!vivo()) return false;
    const chegou = (f) => { cena.anel(a.x, a.y, COR.hans, { f, vel: 340, alcance: 180 }); cena.bonecos.axel.pulo = 0.5; som('toc', 0.75, 0.75); }; chegou(1.3); estado.livreCresce = true; const anda = (t) => { if (mostra) { const p = emTunel(Math.max(0, n - t)); voando = { x: p.x, y: p.y, cor: COR.hans }; } };
    const ok = conta ? await contar(vivo, n, TEMPO, anda) : await animar(n * 0.3, u => anda(u * n), vivo, true); voando = null; estado.livreCresce = false; if (!ok) return false; estado.ponta = estado.conta; chegou(1); await espera(0.4); return vivo();
}
async function esconder() {
    const vivo = novaCena(); limpar(); estado.fase = 'esconder'; tunel(LONGO); pose('ouve'); $('ajuda').hidden = true; $('aqui').textContent = 'Esconder!'; const s = await porTio(vivo, 'esconda', 5, true); $('aqui').textContent = 'É aqui!'; if (s === null) return; estado.segredo = s; $('passar').hidden = false; dizer('passe'); let pegou = false; $('peguei').onclick = () => { pegou = true; }; cena.bonecos.tio.ta = 0;
    if (!await ate(() => pegou, vivo)) return; $('passar').hidden = true; $('ajuda').hidden = false; estado.palpite = null; estado.fase = 'achar'; dizer('ache'); if (!await chamar(vivo, s, TEMPO * 0.8)) return;
    for (;;) {
        estado.puxa = true; estado.dobrou = false; const p = await porTio(vivo, null, s, true); if (p === null) return; estado.puxa = false; if (p === s) break; estado.enganos++; estado.ponta = estado.conta; cruas(); if (!await viajar(vivo, p, { limite: estado.conta + (p > s ? 3 : 0) }) || !await falas(vivo, p > s ? 'tarde' : 'cedo')) return;
    }
    estado.ponta = estado.conta; const b = cena.bonecos.tio, p = emTunel(s); b.pose = 1; b.pulo = 1; pose('alegre'); cena.luz('tio', { x: p.x, y: p.y, r: 140, alvo: 1.2, cor: COR.tio }); som('tlim', 0.55); const de = estado.ponta; animar(1, u => { estado.ponta = de * (1 - u); }, vivo); if (await falas(vivo, 'achado')) fim(false);
}
function fim(historia) { novaCena(); estado.fase = 'fim'; $('ajuda').hidden = $('aqui').hidden = true; $('fim').hidden = false; if (historia) avisar('feito'); const o = [...ritmo].sort((a, b) => a - b); if (o.length && q.get('medir') === '1') $('ritmo').textContent = `teste: ${o[o.length >> 1]} quadros por segundo; no pior momento, ${o[Math.floor(o.length * 0.05)]}; nitidez ${palco.nivel}`; }

/* ---------- Toques ---------- */
const avisar = (o) => { if (parent !== window) parent.postMessage({ laboratorio: 'eco', acao: o }, location.origin); };
const sEm = (x, y) => { const m = cena.curva.perto(x, y); return { s: m.u * estado.cabe, d: m.d }; };
const perto = (p, x, y, d) => Math.hypot(p.x - x, p.y - y) < d;
function ligarToques() {
    const tela = $('tela');
    tela.addEventListener('pointerdown', (e) => {
        if (toque || estado.fase === 'fim' || estado.fase === 'abrindo') return; const x = e.clientX, y = e.clientY; if (maoAte) maoAte.desde = performance.now(); try { tela.setPointerCapture(e.pointerId); } catch { /* toque simulado */ }
        const inicio = (que) => { toque = { id: e.pointerId, que }; };
        if (estado.podeBoca.length) { const k = estado.podeBoca.find(b => perto(cena.boca(b), x, y, Math.max(60, cena.boca(b).r * 1.35))); if (k !== undefined) { estado.boca = k; return; } }
        if (estado.chama && perto({ x: cena.bonecos.axel.x, y: cena.bonecos.axel.y - cena.bonecos.axel.alt / 2 }, x, y, Math.max(70, cena.bonecos.axel.alt * 0.65))) { estado.chamou = 1; return; }
        if (estado.puxa && perto(pontaDoCordao(), x, y, 64)) { inicio('ponta'); return; }
        if (estado.tocas && estado.tocaPode) { const t = [...estado.tocas].sort((a, b) => Math.hypot(emTunel(a).x - x, emTunel(a).y - y) - Math.hypot(emTunel(b).x - x, emTunel(b).y - y))[0]; if (perto(naToca(t), x, y, 62) || perto(emTunel(t), x, y, 40)) { estado.toca = t; return; } }
        const m = sEm(x, y), largo = cena.curva.tam * 0.09 + 60;
        if (estado.pondo && m.d < largo + 60) { por(m.s); inicio('tio'); return; }
        if (estado.separa && m.d < largo) { inicio('separa'); toque.g = estado.grupos; if (m.s > estado.grupos * 3 - 1) juntar(); return; }
        bater(x, y, COR.axel, cena.mapa > 0.5 ? 0.6 : 1.1); estado.toques++; if (estado.contando && estado.conta) cena.P[estado.conta - 1].pulo = 1;
    });
    tela.addEventListener('pointermove', (e) => {
        if (!toque || e.pointerId !== toque.id) return; const m = sEm(e.clientX, e.clientY);
        if (toque.que === 'tio' && estado.pondo) por(m.s); else if (toque.que === 'ponta' && estado.puxa) mover(m.s); else if (toque.que === 'separa' && estado.separa) { while (estado.grupos < 4 && m.s >= estado.grupos * 3 + 2.6) juntar(); }
    });
    const solto = (e) => { if (!toque || e.pointerId !== toque.id) return; toque = null; if (maoAte) maoAte.desde = performance.now(); };
    tela.addEventListener('pointerup', solto); tela.addEventListener('pointercancel', solto); addEventListener('contextmenu', (e) => e.preventDefault());
    for (const b of document.querySelectorAll('[data-jogo]')) b.onclick = () => ({ tocas, bater: hans, esconder })[b.dataset.jogo]();
    $('ajuda').onclick = () => { if (auto) auto(); };
    $('repetir').onclick = () => { if (falaAtual && !Voz.falando) { falante = falaAtual[0]; Voz.repetir(falante === 'hans' ? 'tio' : falante, falaAtual[1]); } };
    $('voz').onclick = () => { const l = Voz.alternar(); if (!l) longe.pause(); $('voz').textContent = l ? '🔊' : '🔇'; $('voz').setAttribute('aria-pressed', String(l)); };
    $('sair').onclick = () => { Voz.calar(); if (parent !== window) avisar('sair'); else location.href = '../../parte-2.html'; };
    $('seguir').onclick = () => { Voz.calar(); if (parent !== window) avisar('seguir'); else location.href = '../../parte-2.html'; };
}
const naToca = (s) => { const p = emTunel(s), l = cena.curva.tam * (cena.o === 'p' ? 0.075 : 0.05) + 34; return cena.o === 'p' ? { x: p.x + l, y: p.y } : { x: p.x, y: p.y - l }; };

/* ---------- A cada quadro ---------- */
const ritmo = [];
function quadro(dt, t) {
    const c = cena, P = c.P, a = c.bonecos.axel, tio = c.bonecos.tio, h = c.bonecos.hans, noMapa = estado.modo === 'tunel'; respostas();
    // Axel: grande na caverna, pequeno na ponta do túnel
    if (noMapa) { const p = emTunel(0), alt = altPequeno(); a.alt += (alt - a.alt) * Math.min(1, dt * 5); const x = c.o === 'p' ? p.x - alt * 0.42 : p.x - alt * 0.2, y = c.o === 'p' ? p.y + alt * 0.42 : p.y - raioTunel() * 1.2; a.x += (x - a.x) * Math.min(1, dt * 5); a.y += (y - a.y) * Math.min(1, dt * 5); a.base.set('#e2dcea'); }
    else { const [x, y] = c.px(c.L.axel), alt = c.L.axel[2] * c.lh, k = a.x ? Math.min(1, dt * 5) : 1; a.x += (x - a.x) * k; a.y += (y - a.y) * k; a.alt += (alt - a.alt) * k; a.base.set('#8d8799'); const l = c.luz('axel', { x: a.x, y: a.y - a.alt * 0.55, r: a.alt * 0.62, cor: '#ffcf96' }); l.alvo = 0.5 + Math.sin(t * 1.3) * 0.05; }
    if (noMapa) c.luz('axel').alvo = 0; a.ta = 1;
    if (estado.palpite !== null || tio.ta) { const s = estado.palpite ?? 0, alt = altPequeno(), p = aoLado(s, alt); tio.alt = alt; tio.x += (p.x - tio.x) * (tio.alfa < 0.1 ? 1 : Math.min(1, dt * 12)); tio.y += (p.y - tio.y) * (tio.alfa < 0.1 ? 1 : Math.min(1, dt * 12)); tio.base.set('#e2dcea'); }
    if (h.ta) { const alt = altPequeno(), p = aoLado(estado.hans, alt); h.alt = alt; h.x = p.x; h.y = p.y; h.base.set('#e2dcea'); }
    // as pedrinhas do cordão
    const R = noMapa ? raioTunel() : raioArco(), pts = []; if (estado.livreCresce) estado.ponta = estado.conta;
    for (let i = 0; i < 24; i++) { const p = P[i], ha = i < estado.conta; p.te = ha ? R : 0; if (!ha) continue; const z = noMapa ? noCordao(i) : noArco(i); p.tx = z.x; p.ty = z.y; if (i < estado.conta - 1 || Math.hypot(p.x - z.x, p.y - z.y) < R * 1.5) pts.push(p); }
    if (pts.length) { if (noMapa) { const n = estado.conta, d = cordao(n, estado.ponta); if (estado.ponta < n - 0.2) { const k = Math.min(n - 1, Math.max(0, Math.round(d.dobra))); pts.splice(k, 0, emTunel(d.dobra)); } pts.unshift(emTunel(0)); if (estado.ponta < n) pts.push(emTunel(estado.ponta, raioTunel() * 1.08)); } else pts.unshift(c.o === 'p' ? { x: a.x - a.alt * 0.13, y: a.y - a.alt * 0.4 } : { x: a.x + a.alt * 0.12, y: a.y - a.alt * 0.42 }); }
    c.cordao(pts, R * 0.5);
    // as pedrinhas das duas bocas
    for (const k of [0, 1]) { const b = c.boca(k), n = estado.bocaConta?.[k] || 0; for (let i = 0; i < 8; i++) { const p = P[24 + k * 8 + i], ha = i < n; p.te = ha ? Math.max(10, b.r * 0.15) : 0; if (!ha) { p.x = b.x; p.y = b.y; } p.tx = b.x + (i - (n - 1) / 2) * Math.max(24, b.r * 0.36); p.ty = b.y + b.r * 1.42; } }
    // a voz: uma bolinha de luz que corre, ou que some para o fundo da boca
    let vx = 0, vy = 0, vt = 0, vc = COR.axel, vf = 1; if (voando) { vc = voando.cor; if (voando.boca !== undefined) { const b = c.boca(voando.boca), f = voando.fundo; vx = b.x; vy = b.y - b.r * 0.08 * f; vt = b.r * (2.6 * Math.pow(1 - f, 2) + 0.42); vf = 0.3 + 0.7 * (1 - f); } else { vx = voando.x; vy = voando.y; vt = noMapa ? 120 : 150; } }
    c.halo('voz', vx, vy, vt, vc, voando ? vf : 0); c.halo('voz2', vx, vy, vt * 0.4, '#fff6e0', voando ? vf : 0); c.luz('voz', { x: vx || c.luz('voz').x, y: vy || c.luz('voz').y, r: noMapa ? 130 : 190, cor: vc }).f = voando ? 1.5 * vf : c.luz('voz').f * 0.9; c.luz('voz').alvo = voando ? 1.5 * vf : 0;
    // brilho no que acabou de responder, e bocas que esperam um toque
    for (const n of ['cristal', 'pingos', 'lanterna']) { resto[n] = Math.max(0, (resto[n] || 0) - dt * 0.8); const p = c.coisa(n); c.halo(n, p.x, p.y, 170, RESPOSTA[n][0], noMapa ? 0 : resto[n] * 0.7); }
    for (const k of [0, 1, 2]) { const b = c.boca(k), on = estado.podeBoca.includes(k); c.halo('boca' + k, b.x, b.y, b.r * (2.9 + Math.sin(t * 3 + k) * 0.25), k === 2 ? COR.tio : COR.axel, on ? 0.34 : 0); }
    // a ponta do cordão que se puxa
    const pt = pontaDoCordao(); c.halo('ponta', pt.x, pt.y, R * (7 + Math.sin(t * 5)), COR.acesa, estado.puxa && estado.conta ? 0.8 : 0); c.halo('chama', a.x, a.y - a.alt * 0.5, a.alt * (1.35 + Math.sin(t * 4) * 0.08), COR.axel, estado.chama ? 0.4 : 0);
    for (let k = 0; k < 3; k++) { const e = $('toca' + k), s = estado.tocas?.[k]; e.hidden = s === undefined || cena.mapa < 0.6; if (e.hidden) continue; const p = naToca(s); e.style.transform = `translate(${p.x - 32}px, ${p.y - 32}px)`; }
    // números: o da conta acompanha a última pedrinha; os quilômetros ficam nos marcos
    const mostra = estado.conta && (estado.livreCresce || estado.fase === 'conta' || estado.numero) || estado.puxa; $('conta').hidden = !mostra; if (mostra) { const n = estado.puxa && estado.fase === 'dobra' ? '' : estado.conta, z = noMapa ? noCordao(estado.conta - 1) : noArco(estado.conta - 1); if ($('conta').textContent !== String(n)) $('conta').textContent = n; $('conta').style.transform = noMapa && c.o === 'p' ? `translate(${z.x - R - 62}px, ${z.y - 24}px)` : `translate(${Math.min(c.w - 56, z.x - 26)}px, ${z.y + (noMapa ? c.curva.tam * 0.05 + 12 : -R - 56)}px)`; }
    for (let k = 0; k < 4; k++) { const e = $('marco' + k); e.hidden = !(estado.fase === 'tres' || estado.fase === 'fim' && estado.grupos) || estado.grupos <= k; if (e.hidden) continue; const p = emTunel(k * 3 + 3), l = c.curva.tam * (c.o === 'p' ? 0.075 : 0.05) + 26; e.style.transform = c.o === 'p' ? `translate(${p.x - l - 24}px, ${p.y - 24}px)` : `translate(${p.x - 24}px, ${p.y + l - 24}px)`; }
    const falando = Voz.falando && falante === 'axel' && a.pose !== 2; a.fala = falando; moverMao(t);
}

async function comecar() {
    const passo = (f) => { window.arrumando?.(f); return new Promise(r => requestAnimationFrame(() => setTimeout(r))); }; await passo(0.88); await document.fonts.load('600 40px Fredoka').catch(() => {});
    palco = new Palco($('tela'), { nivel: q.has('q') ? Number(q.get('q')) : null }); await passo(0.92);
    const carrega = new THREE.TextureLoader(), tex = (n, cor = true) => carrega.loadAsync(`./pintura/${n}.webp`).then(t => { if (cor) t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = true; return t; }), tx = {};
    await Promise.all(['caverna-d', 'caverna-p', 'tunel-d', 'tunel-p'].flatMap(n => [tex(n).then(t => { tx[n] = t; }), tex(n + '-relevo', false).then(t => { tx[n + '-relevo'] = t; })])); const b = Object.fromEntries(await Promise.all(['axel-ouve', 'axel-grita', 'axel-alegre', 'tio-ouve', 'tio-alegre', 'hans'].map(async n => [n, await tex(n)])));
    cena = new Cena(palco, tx); cena.boneco('axel', [b['axel-ouve'], b['axel-grita'], b['axel-alegre']]); cena.boneco('tio', [b['tio-ouve'], b['tio-alegre']]); cena.boneco('hans', [b.hans]); cena.bonecos.tio.alfa = cena.bonecos.hans.alfa = 0; palco.pintura = cena; palco.aoMedir = arrumarTela; arrumarTela(); palco.tique.push(quadro);
    let tinha = alcas(); setInterval(() => { if (alcas() !== tinha) { tinha = alcas(); arrumarTela(); } if (palco.qps) { ritmo.push(palco.qps); if (ritmo.length > 900) ritmo.shift(); } if (q.get('medir') === '1') { $('medida').hidden = false; $('medida').textContent = `${palco.qps} q/s · nível ${palco.nivel}`; } }, 1000);
    ligarToques(); window.LAB = { estado, get palco() { return palco; }, get cena() { return cena; }, boca: (k) => cena.boca(k), coisa: (n) => cena.coisa(n), tunel: (s) => emTunel(s), toca: naToca, ponta: pontaDoCordao, get axel() { const a = cena.bonecos.axel; return { x: a.x, y: a.y - a.alt / 2 }; }, ajudar: () => auto && auto(), falando: () => Voz.falando };
    const jogos = { bocas, conta, palpite, dobra: () => { limpar(); estado.palpite = 20; cena.bonecos.tio.ta = 1; dobra(); }, tres: () => { limpar(); tunel(TOTAL); comCordao(); estado.ponta = 0; estado.palpite = META; cena.bonecos.tio.ta = 1; tres(); }, tocas, bater: hans, esconder }; (jogos[q.get('fase')] || pedra)(); if (jogos[q.get('fase')]) cena.mapa = cena.mapaAlvo;
    setTimeout(() => Voz.preparar(), 5000); await passo(0.98); requestAnimationFrame(() => requestAnimationFrame(() => { window.arrumando?.(1); $('abrindo').classList.add('pronto'); setTimeout(() => $('abrindo').remove(), 600); }));
}
comecar().catch((e) => { console.error(e); $('abrindo').innerHTML = '<p>Este aparelho não consegue abrir o laboratório.</p>'; const b = document.createElement('button'); b.textContent = 'Voltar ao livro'; b.onclick = () => parent !== window ? avisar('sair') : history.back(); $('abrindo').append(b); });
