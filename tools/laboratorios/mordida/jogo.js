// Laboratório 7: A mordida. Fechar e comparar: cada dente deixa a marca dele na massa; no ferro, a boca só entra se cada dente achar um furo.
// A boca certa não encaixa, até crescer; quando encaixa, é maior que Axel. Ficha: ./FICHA.md
// Testes: ?fase=ferro|crescer|deitar|golfinho|mar|peixe|falta|duas|come|fim, ?q=0..4, ?rapido=1, ?medir=1
import * as THREE from 'three';
import { Palco } from '../nucleo/palco.js';
import { Voz, RAPIDO } from '../nucleo/voz.js';
import { BRINQUEDO, AXEL, JANGADA, CABECAS, BARRA, FILA, BOCAS, Barra, encostar, serve, maior, ferroDaHistoria, FALTAS, MEIA, rodadaFalta, QUATRO, DUAS, rodadaDuas, COMIDAS, COME, consegue } from './dentes.js';
import { criarCena, Boca, V, FILEIRA } from './cena.js';
import { FALAS } from './dados.js';
import GRAVADAS from './voz/indice.json';

const $ = (id) => document.getElementById(id), q = new URLSearchParams(location.search), P = BOCAS.ponta, NOMES = ['ponta', 'chato', 'serra'], PINTURAS = ['tabua', 'jangada', 'agua', 'tio', 'tio-alegre', 'axel', 'axel-espanto', 'hans', 'axel-deitado', 'golfinho', 'peixe', 'concha', 'concha-aberta', 'alga'];
const espera = (s) => new Promise(r => setTimeout(r, RAPIDO ? Math.min(50, s * 100) : s * 1000)), sortear = (l) => l.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(v => v[1]);
/* pode: as bocas se pegam; pedido: { k, onde, x } da última boca largada; s: o tamanho da boca que cresce; cabecas: quantas já estão em fila */
const estado = { fase: 'abrindo', vista: 'mesa', pode: false, pedido: null, usadas: [], alisou: false, provas: 0, s: BRINQUEDO, cresce: false, cheios: 0, encaixou: false, deita: false, deitou: false, mede: null, cabecas: 0, tira: false, puxao: 0, tirou: null, come: false, comida: null, certos: 0, enganos: 0, certa: null, quais: null, achadas: [] };
let palco, cena, bocas = [], vez = 0, auto = null, toque = null, falaAtual = null, falante = 'axel', maoAte = null, relogio = 0, sujo = false, folga = 0, peixe = null, cacheBocas = new Map(), soltas = [];

const sons = {}; for (const s of ['toc', 'tof', 'tum', 'tlim', 'pof', 'puf', 'tchibum', 'abre']) sons[s] = [0, 1, 2].map(() => { const a = new Audio(`./som/${s}.mp3`); a.preload = 'auto'; a.preservesPitch = false; return a; });
const som = (s, v = 0.6, tom = 1) => { if (!Voz.ligada) return; const a = sons[s].find(x => x.paused) || sons[s][0]; a.volume = Math.min(1, v); a.playbackRate = tom; try { a.currentTime = 0; } catch { /* ainda carregando */ } a.play().catch(() => {}); };
const vibrar = (ms = 30) => { if (navigator.vibrate) try { navigator.vibrate(ms); } catch { /* sem vibração */ } };

/* ---------- Falas e cenas ---------- */
Voz.gravadas = GRAVADAS;
Voz.aoFalar = (_, texto) => { $('fala').hidden = false; $('texto').textContent = texto; const i = $('quem'); i.src = `./img/${falante}.webp`; i.alt = { tio: 'Meu tio', hans: 'Hans', axel: 'Axel' }[falante]; i.classList.remove('fala'); void i.offsetWidth; i.classList.add('fala'); };
async function dizer(n) { const f = FALAS[n]; falaAtual = f; falante = f[0]; return Voz.falar(f[0] === 'hans' ? 'tio' : f[0], f[1]); }   // sem gravação, Hans usa a voz grave do aparelho
const novaCena = () => { const c = ++vez; auto = null; mao(null); return () => c === vez; };
const falas = async (vivo, ...nomes) => { for (const n of nomes) { if (!vivo()) return false; await dizer(n); } return vivo(); };
const ate = async (f, vivo) => { while (!f()) { await espera(0.05); if (!vivo()) return false; } return vivo(); };
const calma = (vivo) => ate(() => RAPIDO || !Voz.falando, vivo);
const animar = (seg, f, vivo = () => true, reto = false) => new Promise(fim => { const t0 = performance.now(), ms = RAPIDO ? Math.max(40, seg * 90) : seg * 1000, passo = () => { if (!vivo()) return fim(false); const u = Math.min(1, (performance.now() - t0) / ms); f(reto ? u : u * u * (3 - 2 * u)); u < 1 ? requestAnimationFrame(passo) : fim(true); }; passo(); });
async function veu(f) { $('veu').classList.add('sim'); await espera(0.4); f(); ver(true); await espera(0.15); $('veu').classList.remove('sim'); }
const cara = (n, k = 0) => { const f = cena.gente[n]; f.fig.material.map = cena.tx[f.poses[k]]; f.pulo = 1; };

/* ---------- Onde fica cada coisa ---------- */
const FILAS = { p: { 3: [[0, 1.15], [0, 3.85], [0, 6.5]], 4: [[0, -2.1], [0.25, 0.6], [0, 3.55], [0, 6.2]], falta: [[0.1, -0.5], [0.1, 2.6], [0.1, 5.7]] }, d: { 3: [[4.9, -2.9], [4.9, 0.1], [4.7, 3]], 4: [[-4, 2.5], [4.9, -2.7], [4.8, 0.6], [4.7, 3.3]] } };
const lugar = () => palco.emPe ? { ferro: [0, -4.7], barra: [0, -1.75], casa: (k, n) => FILAS.p[estado.fase === 'falta' ? 'falta' : n][k], tabua: [0, 0.9, 15, 17.5], unico: [0, estado.fase === 'duas' ? -4.9 : -3.4] } : { ferro: [-3.9, -2.5], barra: [-3.9, 1.15], casa: (k, n) => FILAS.d[n][k], tabua: [0.4, -0.3, 19, 11.5], unico: estado.fase === 'duas' ? [-3.4, -1.9] : [-3.9, -0.8] };
const GENTE = () => palco.emPe ? { tio: [1.9, -6.9], axel: [-2.2, -6.9], hans: [8.2, -8.2] } : { tio: [-0.6, -5.3], axel: [-5.6, -5.3], hans: [-13, ['deitar', 'golfinho', 'mar'].includes(estado.vista) ? 2.2 : -3.6] };
const ABERTA = 0.27, casaDe = (b) => { const [x, z] = lugar().casa(b.k, b.n); return { x: x + (b.def.l - 18) * -0.02, y: 0.75, z, rx: -0.72, s: b.s0, ab: b.n === 4 ? 0.17 : ABERTA, gc: 0.12, gb: 0.12 }; };
const VISTAS = {
    mesa: () => palco.emPe ? { alvo: [0, 0.4, 0.2], dir: [0, 1.05, 1], largura: 9.1, altura: 11.4, cy: 0.49, rh: 0.83 } : { alvo: [0.55, 0.4, -0.65], dir: [0, 1, 1], largura: 18.4, altura: 8, cy: 0.49, rh: 0.8 },
    cresce: () => { const [x, z] = [cena.ferro.position.x, cena.ferro.position.z], s = estado.s, y = alturaDoFerro(s); return { alvo: [x, y * 0.9, z], dir: [0, 0.52, 1], largura: Math.max(palco.emPe ? 9 : 13, 18 * s * 1.28), altura: Math.max(6, 9 * s), cy: palco.emPe ? 0.46 : 0.48 }; },
    deitar: () => ({ alvo: [0, 0, palco.emPe ? 0.2 : 2], dir: [0, 2.1, 1], largura: palco.emPe ? 23.5 : 29, altura: palco.emPe ? 27 : 19.5, cy: palco.emPe ? 0.48 : 0.45, rh: 0.8 }),
    golfinho: () => ({ alvo: [0, 0, 7.4], dir: [0, 2.1, 1], largura: palco.emPe ? 11 : 15, altura: 6.5, cy: palco.emPe ? 0.45 : 0.46 }),
    mar: () => { const n = estado.cabecas >= 5 ? 5 : Math.max(2, Math.min(5, estado.cabecas + 1)), a = -19, b = -15 + n * 18 + 4, m = (a + b) / 2, l = b - a; return palco.emPe ? { alvo: [m, 0, 5], dir: [1, 2.6, 0], largura: 40, altura: l * 0.97, cy: 0.47, rh: 0.8 } : { alvo: [m, 0, 6], dir: [0, 2.6, 1], largura: l * 1.03, altura: 36, cy: 0.46, rh: 0.84 }; },
    peixe: () => { const [x, z] = [0, 0]; return { alvo: [x + 1, 0.6, z], dir: [0, 0.9, 1], largura: palco.emPe ? 13.4 : 21, altura: palco.emPe ? 11 : 9.4, cy: palco.emPe ? 0.5 : 0.46 }; }
};
const alturaDoFerro = (s) => Math.max(0.9, 3.55 * s);
function ver(ja = false) { const v = VISTAS[estado.vista](); palco.enquadrar({ ...v, rh: (v.rh ?? 1) * (1 - 1.7 * folga / palco.h) }, ja); }
const alcas = () => { try { return parent !== window && parent.document.body.classList.contains('barras-auto'); } catch { return false; } };
function arrumarTela() {
    folga = alcas() ? 40 : 0; document.body.classList.toggle('alcas', !!folga); const l = lugar(), [tx, tz, tw, th] = l.tabua; cena.tabua.scale.set(tw, 1, th); cena.tabua.position.set(tx, 0, tz);
    if (!estado.preso) porFerro(...(estado.fase === 'falta' || estado.fase === 'duas' ? l.unico : l.ferro)); cena.barra.position.set(l.barra[0], 0.9, l.barra[1]); cena.barra.pes.forEach((p, k) => { p.position.set(l.barra[0] + (k ? 3 : -3), 0, l.barra[1]); p.scale.y = 0.92; });
    for (const [n, [x, z]] of Object.entries(GENTE())) cena.gente[n].position.set(x, 0, z);
    for (const b of bocas) if (b.emCasa) b.por(casaDe(b)); ver(true);
}
function porFerro(x, z, y = 0.9) { const f = cena.ferro; f.position.set(x, y, z); f.pes.forEach((p, k) => { p.position.set(x + (k ? 3 : -3), 0, z); p.scale.y = y + 0.02; const j = f.barra.janela; if (j) p.position.x = x + (k ? j[1] - 0.6 : j[0] + 0.6); }); }
function mostrar(o) { for (const n of ['barra', 'ferro']) if (n in o) { cena[n].visible = o[n]; cena[n].pes.forEach(p => { p.visible = o[n]; }); } if ('bocas' in o) bocas.forEach(b => { b.visible = o.bocas; }); }

/* ---------- As bocas em cima da tábua ---------- */
function bocaDe(def, chave) { if (!cacheBocas.has(chave)) { const b = new Boca(def, 1, 7 + cacheBocas.size * 13); cena.g.add(b); cacheBocas.set(chave, b); } return cacheBocas.get(chave); }
/* Põe na tábua as bocas da rodada: [{ def, chave, s }] */
function porBocas(l) { for (const b of cacheBocas.values()) { b.visible = false; b.emCasa = false; } bocas = l.map((o, k) => { const b = bocaDe(o.def, o.chave); Object.assign(b, { k, n: l.length, s0: o.s, emCasa: true, visible: true, nome: o.chave }); b.argola.visible = false; b.por(casaDe(b)); return b; }); }
const DA_HISTORIA = () => porBocas(NOMES.map(n => ({ def: BOCAS[n], chave: n, s: BRINQUEDO })));
const ir = (b, alvo, seg, vivo, salto = 0) => { const de = { ...b.pose }, para = { ...de, ...alvo }; return animar(seg, u => { const p = {}; for (const k in para) p[k] = de[k] + (para[k] - de[k]) * u; p.y += Math.sin(u * Math.PI) * salto; b.por(p); }, vivo); };
async function voltar(b, vivo) { const ok = await ir(b, casaDe(b), 0.42, vivo, 0.7); b.emCasa = ok; return ok; }
/* A boca vai até a barra, aberta, e fecha até os dentes encostarem */
async function chegar(b, alvo, x, vivo) {
    b.emCasa = false; const s = b.s0, y = alvo.position.y, z = alvo.position.z + FILA - FILEIRA * s, h = maior(b.def) * s, X = alvo.position.x + x;
    return await ir(b, { x: X, y, z: z + 2.1, rx: 0, s, ab: 0.55, gc: BARRA.A + h + 0.3, gb: h + 0.3 }, 0.4, vivo, 0.5) && await ir(b, { z }, 0.2, vivo) && await ir(b, { ab: 0, gc: BARRA.A + h, gb: h }, 0.17, vivo);
}
async function largar(b, vivo) { const s = b.s0, h = maior(b.def) * s; return await ir(b, { ab: 0.55, gc: BARRA.A + h + 0.35, gb: h + 0.35 }, 0.24, vivo) && await ir(b, { z: b.pose.z + 2.2, y: b.pose.y + 0.5 }, 0.2, vivo) && await voltar(b, vivo); }
/* Morder a massa: a marca é calculada dente a dente */
async function morder(b, x, vivo) {
    const B = cena.barra.barra; estado.mordendo = true; if (estado.cortada) await alisarTudo(vivo); if (!vivo() || !await chegar(b, cena.barra, x, vivo)) return false; const v = 0.015;
    if (!await ir(b, { gc: BARRA.A + v, gb: v }, 0.13, vivo)) return false; const r = B.morder(b.def, { x, s: b.s0 }); cena.barra.atualizar(); som({ ponta: 'tof', chato: 'pof', serra: 'toc' }[b.def.forma], 0.7); palco.tremor = 0.12; vibrar(18); estado.cortada ||= r.corta;
    if (r.corta) cair(r, x); await espera(0.3); if (!vivo()) return false; const ok = await largar(b, vivo); estado.mordendo = false; return ok;
}
function cair(r) { const p = cena.pedaco, b = cena.barra.position, a = Math.max(-3.6, r.x0), c = Math.min(3.6, r.x1); p.visible = true; p.scale.set((c - a) / 5, 1, 1); const x = b.x + (a + c) / 2; animar(0.55, u => { p.position.set(x, 1.15 - 0.95 * u * u, b.z + 0.55 + 1.05 * u); p.rotation.x = u * 1.4; }).then(() => som('tof', 0.4, 0.8)); }
async function alisarTudo(vivo) { const B = cena.barra.barra; estado.cortada = false; som('puf', 0.4); const p = cena.pedaco, e = p.scale.x; animar(0.4, u => { p.scale.x = e * (1 - u); if (u === 1) p.visible = false; }); return animar(0.55, u => { const x = -3.9 + 7.8 * u; for (let d = 0; d < 3; d++) { B.alisar(x - d * 0.3, 0.9); B.alisar(x, 0.9); } if (u === 1) { B.h.set(B.lisa); B.marcas.length = 0; } sujo = true; }, vivo, true); }
function dedoAlisa(x) { const m = cena.barra.barra.alisar(x - cena.barra.position.x); if (m > 1) { sujo = true; estado.alisou = true; estado.passou = (estado.passou || 0) + 1; if (estado.passou % 9 === 1) som('puf', 0.16, 1.3); if (estado.cortada && cena.barra.barra.h.every((v, i) => cena.barra.barra.lisa[i] < 0.3 || v > 0.3)) { estado.cortada = false; cena.pedaco.visible = false; } } }
/* Encostar no ferro, que não cede: a gengiva para onde o primeiro dente bater */
async function provar(b, x, r, vivo) {
    estado.mordendo = true; if (!await chegar(b, cena.ferro, x, vivo)) return false; const h = maior(b.def) * b.s0;
    if (r.serve) { await ir(b, { gc: BARRA.A + r.vao, gb: h * 0.9 }, 0.22, vivo); som('tum', 0.7); vibrar(40); palco.tremor = 0.2; } else { await ir(b, { gc: BARRA.A + r.vao, gb: h }, 0.12, vivo); som('toc', 0.8, 0.8); vibrar(15); for (let k = 0; k < 2 && vivo(); k++) { await ir(b, { gc: BARRA.A + r.vao + 0.14, gb: h + 0.1 }, 0.09, vivo); await ir(b, { gc: BARRA.A + r.vao, gb: h }, 0.09, vivo); som('toc', 0.5, 0.9); } }
    estado.mordendo = false; return vivo();
}
/* Acende os furos: cor de cada um, ou nada */
function furos(f) { cena.furos.forEach((h, k) => { const m = cena.ferro.barra.marcas[k]; h.meta = m && f ? f(m, k) : null; if (h.meta) h.material.color.set(h.meta); h.marca = m; }); }
const pedir = async (vivo) => { estado.pedido = null; estado.pode = true; const ok = await ate(() => estado.pedido, vivo); estado.pode = false; mao(null); const p = estado.pedido; estado.pedido = null; return ok ? p : null; };

function limpar(f, vista) { if (estado.preso) soltarFerro(); Object.assign(estado, { fase: f, vista, pode: false, pedido: null, cresce: false, deita: false, mede: null, tira: false, come: false, mordendo: false, cabecas: 0, certos: 0, enganos: 0, achadas: [], quais: null, certa: null, puxao: 0, tirou: null }); toque = null; furos(null); for (const i of ['fim']) $(i).hidden = true; $('ajuda').hidden = false; cena.golfinho.visible = cena.deitado.visible = cena.pedaco.visible = false; cena.gente.axel.visible = true; cena.gente.tio.visible = cena.gente.hans.visible = true; cena.cabecas.forEach(c => { c.visible = false; }); cena.vulto.material.uniforms.uAlfa.value = 0; cena.fantasmas.forEach(m => { m.material.opacity = 0; m.visible = false; }); for (const o of Object.values(cena.comidas)) { o.visible = false; cena.g.add(o); o.inteira(); } peixe = null; cara('tio'); cara('axel'); cena.puxa.alvo = 0; }
function mesa(comFerro) { DA_HISTORIA(); cena.ferro.trocar(FERRO); mostrar({ barra: true, ferro: comFerro }); estado.s = BRINQUEDO; arrumarTela(); }
const FERRO = ferroDaHistoria();

/* ---------- 1. Morder à vontade ---------- */
const CONTA = { ponta: 'fura', chato: 'amassa', serra: 'corta' };
const naTela = (v) => palco.naTela(v), bateu = (f) => (t) => { const [x, y] = f(); return [x, y + Math.abs(Math.sin(t * 3)) * 12]; };
const leva = (a, b) => (t) => { const u = Math.min(1, (t * 0.42 % 1) / 0.75), p = a(), r = b(); return [p[0] + (r[0] - p[0]) * u, p[1] + (r[1] - p[1]) * u]; };
const pontoDaBoca = (b) => naTela(V(b.pose.x, b.pose.y + 0.3, b.pose.z)), pontoDaBarra = (o, x = 0) => naTela(V(o.position.x + x, o.position.y + 0.5, o.position.z));
async function inicio() {
    const vivo = novaCena(); limpar('morder', 'mesa'); mesa(true); estado.usadas = []; estado.alisou = false; await espera(0.6); if (!vivo()) return;
    estado.pode = true; furos(() => '#ffcf7a'); if (!await Promise.race([falas(vivo, 'chega'), ate(() => estado.pedido, vivo)])) return; furos(null); if (!estado.pedido) dizer('bocas');
    const prox = () => bocas.find(b => !estado.usadas.includes(b.nome)); auto = () => { if (estado.pode) estado.pedido = { k: (prox() || bocas[0]).k, onde: 'barra', x: 0.2 }; };
    while (estado.usadas.length < 3) {
        mao(leva(() => pontoDaBoca(prox()), () => pontoDaBarra(cena.barra))); if (!await ate(() => estado.pedido, vivo)) return; const p = estado.pedido; estado.pedido = null; estado.pode = false; mao(null); const b = bocas[p.k], nova = !estado.usadas.includes(b.nome); if (p.onde !== 'barra') p.x = 0;
        const m = morder(b, p.x, vivo); if (nova) { await espera(0.95); if (!vivo()) return; dizer(CONTA[b.nome]); } if (!await m) return; if (nova) { estado.usadas.push(b.nome); if (!await calma(vivo)) return; } estado.pode = true;
    }
    if (!estado.alisou) { dizer('alisa'); mao(leva(() => pontoDaBarra(cena.barra, -3), () => pontoDaBarra(cena.barra, 3))); auto = () => { alisarTudo(vivo); estado.alisou = true; }; estado.pode = true; const t0 = performance.now(); if (!await ate(() => estado.alisou || estado.pedido || performance.now() - t0 > (RAPIDO ? 900 : 7000), vivo)) return; mao(null); }
    if (estado.pedido?.onde === 'barra') { const p = estado.pedido; estado.pedido = null; estado.pode = false; if (!await morder(bocas[p.k], p.x, vivo)) return; } await espera(0.8); if (vivo()) ferro();
}

/* ---------- 2 e 3. O palpite, e a prova no ferro ---------- */
async function ferro() {
    const vivo = novaCena(); estado.fase = 'ferro'; estado.provas = 0; estado.provadas = []; estado.pedido = null; estado.pode = true; furos(() => '#ffcf7a'); dizer('ferro'); mao(bateu(() => pontoDaBarra(cena.ferro)));
    for (;;) {
        auto = () => { if (estado.pode) estado.pedido = { k: 0, onde: 'ferro' }; }; const p = await pedir(vivo); if (!p) return; const b = bocas[p.k];
        if (p.onde === 'barra') { if (!await morder(b, p.x, vivo)) return; continue; }
        furos(null); estado.provas++; estado.provadas.push(b.nome); const r = { ...encostar(b.def, b.s0, FERRO, 0), serve: false }; if (!await provar(b, 0, r, vivo)) return; cara('axel', 1);
        if (!await falas(vivo, { ponta: 'quase', chato: 'naoChato', serra: 'naoSerra' }[b.nome])) return; cara('axel');
        if (b.nome === 'ponta') break; if (!await largar(b, vivo)) return; furos(() => '#ffcf7a'); mao(leva(() => pontoDaBoca(bocas[0]), () => pontoDaBarra(cena.ferro)));
    }
    furos(() => '#ffcf7a'); if (await falas(vivo, 'longe')) crescer();
}

/* ---------- 4. A boca cresce, e a vista abre ---------- */
const focinho = () => { const b = bocas[0], s = b.pose.s; return V(b.pose.x + s * (P.l / 2 + 0.9), b.pose.y + b.pose.gc + s * 0.5, b.pose.z + s * 0.3); };
function porCrescendo() { const b = bocas[0], s = estado.s, y = alturaDoFerro(s), r = encostar(P, s, FERRO, 0), f = cena.ferro.position; porFerro(f.x, f.z, y); estado.r = r; if (estado.cheios !== r.cheios) { if (r.cheios > estado.cheios) som('toc', 0.4, 0.8 + r.cheios * 0.12); estado.cheios = r.cheios; } b.por({ x: f.x, y, z: f.z + FILA - FILEIRA * s, rx: 0, s, ab: 0, gc: BARRA.A + r.vao, gb: maior(P) * s }); furos((m) => P.dentes.some(d => Math.abs(d.x * s - m.x) < Math.max(0.09, m.r * 0.75)) ? '#fff3b0' : '#c9793a'); }
function crescerPara(s) { const antes = estado.s; estado.s = Math.max(BRINQUEDO, Math.min(1, s)); if (Math.floor(antes * 14) !== Math.floor(estado.s * 14)) som('tof', 0.22, 1.7 - estado.s); if (estado.s > 0.975) { estado.s = 1; estado.encaixou = true; } porCrescendo(); }
async function crescer() {
    const vivo = novaCena(); estado.fase = 'crescer'; estado.vista = 'cresce'; estado.encaixou = false; estado.cheios = 0; const b = bocas[0]; b.emCasa = false; estado.s = BRINQUEDO; porCrescendo(); b.argola.visible = true; estado.preso = true; palco.respirar(); cena.puxa.alvo = 1;
    for (const o of bocas.slice(1)) { o.emCasa = false; ir(o, { x: 12.4 - (o.k - 1) * 0.3, y: 0.3, z: -4.6 + o.k * 2.4, rx: -1.35, ab: 0.1 }, 0.9, vivo); }
    const de = () => naTela(focinho()); mao((t) => { const u = Math.min(1, (t * 0.45 % 1) / 0.7), [x, y] = de(); return [x + u * Math.min(150, palco.w - x - 30), y]; }); dizer('puxe'); await espera(1); if (!vivo()) return; estado.cresce = true;
    auto = () => { auto = null; const s0 = estado.s; animar(3.2, u => { if (!estado.encaixou) crescerPara(s0 + (1 - s0) * u); }, vivo); };
    let disse = 0; if (!await ate(() => { if (disse === 0 && estado.s > 0.46) { disse = 1; dizer('sobra'); } if (disse === 1 && estado.s > 0.7) { disse = 2; dizer('mais'); cara('tio', 1); } return estado.encaixou; }, vivo)) return;
    estado.cresce = false; auto = null; toque = null; mao(null); cena.puxa.alvo = 0; const r = estado.r, gc = BARRA.A + r.vao; await ir(b, { gc: gc + 0.5 }, 0.12, vivo); await ir(b, { gc }, 0.12, vivo); if (!vivo()) return; som('tum', 1, 0.8); som('tlim', 0.5); vibrar(70); palco.tremor = 0.5; furos(() => '#fff3b0'); cara('axel', 1);
    if (!await falas(vivo, 'encaixou')) return; await espera(0.4); if (vivo()) deitar();
}

/* ---------- 5. Axel deitado ao lado ---------- */
const ONDE_BOCA = { x: 0, y: 1.9, z: -0.9, rx: -Math.PI / 2 }, ONDE_AXEL = [-1.5, 5.4];
function soltarFerro() { estado.preso = false; cena.g.attach(cena.ferro); cena.ferro.scale.setScalar(1); cena.ferro.rotation.set(0, 0, 0); }
function prenderFerro() { const b = bocas[0]; estado.preso = true; b.updateMatrixWorld(true); b.attach(cena.ferro); cena.ferro.pes.forEach(p => { p.visible = false; }); }
async function deitar() {
    const vivo = novaCena(); estado.fase = 'deitar'; const b = bocas[0]; b.argola.visible = false; furos(null); prenderFerro(); estado.vista = 'deitar'; palco.respirar(); cena.barra.visible = false; cena.barra.pes.forEach(p => { p.visible = false; }); som('puf', 0.5, 0.7); if (!await ir(b, ONDE_BOCA, 1.2, vivo, 2)) return;
    const d = cena.deitado; cena.gente.axel.visible = false; d.visible = true; const x0 = palco.emPe ? 3 : 7, z0 = palco.emPe ? 13 : 8.6; await animar(0.5, u => { d.position.set(x0 + 5 * (1 - u), 0.25, z0); }, vivo); dizer('deita'); estado.deita = true; estado.deitou = false; mao(leva(() => naTela(d.position), () => naTela(V(ONDE_AXEL[0], 0, ONDE_AXEL[1])))); auto = () => { estado.deitou = true; };
    if (!await ate(() => estado.deitou, vivo)) return; estado.deita = false; toque = null; auto = null; mao(null); const p = d.position.clone(); await animar(0.35, u => { d.position.set(p.x + (ONDE_AXEL[0] - p.x) * u, 0.25, p.z + (ONDE_AXEL[1] - p.z) * u); }, vivo); if (!vivo()) return; som('tof', 0.6); som('tlim', 0.4, 0.8); estado.sobra = true;
    if (!await falas(vivo, 'maior')) return; cara('tio', 1); if (!await falas(vivo, 'beleza')) return; await espera(0.5); if (vivo()) golfinho();
}

/* ---------- 6. Quantas cabeças? Primeiro no golfinho, depois na água ---------- */
const LG = () => palco.emPe ? 9 : 10, BICHO = -JANGADA / 2, FUNDO = 17.5;
/* O dedo percorre o corpo, e a cada cabeça que cabe nasce um contorno */
function medir(x) { const m = estado.mede; if (!m || estado.cabecas >= CABECAS) return; if (x > m.x0 + estado.cabecas * m.l + m.l * 0.25) por1(); }
function por1() { const m = estado.mede, k = estado.cabecas++, c = cena.cabecas[k]; c.visible = true; c.scale.setScalar(m.l); c.rotation.y = Math.PI; c.largo = m.largo || 1; c.position.set(m.x0 + (k + 0.5) * m.l, m.y, m.z); c.material.opacity = 0; c.nasce = 0; som('toc', 0.55, 0.8 + k * 0.1); if (m.l > 5) som('tchibum', 0.18, 0.8); vibrar(12); }
const segue = () => { const m = estado.mede; return (t) => { const a = m.x0 + (estado.cabecas + 0.1) * m.l, u = Math.min(1, (t * 0.4 % 1) / 0.75); return naTela(V(a + m.l * u * 0.9, m.y, m.z)); }; };
async function contar(vivo, n) { auto = async () => { auto = null; while (vivo() && estado.cabecas < CABECAS && estado.mede) { por1(); await espera(estado.mede.l > 5 ? 0.9 : 0.5); } }; mao(segue()); return ate(() => estado.cabecas >= n, vivo); }
async function golfinho() {
    const vivo = novaCena(); estado.fase = 'golfinho'; const g = cena.golfinho, l = LG(); cena.deitado.visible = false; cena.gente.axel.visible = true; cara('axel'); g.visible = true; g.scale.setScalar(l); g.position.set(0, 0.2, 7.6); estado.vista = 'golfinho'; cara('hans'); animar(0.4, u => g.scale.setScalar(l * (0.6 + 0.4 * u)), vivo); som('pof', 0.5); if (!await falas(vivo, 'golfinho')) return;
    estado.cabecas = 0; estado.mede = { x0: -l / 2, l: l / CABECAS, y: 0.35, z: 7.6 + l * 0.045, largo: 1.5 }; dizer('cabecas'); if (!await contar(vivo, CABECAS)) return; mao(null); som('tlim', 0.5); if (!await falas(vivo, 'cinco')) return; await espera(0.3); if (vivo()) mar();
}
async function mar() {
    const vivo = novaCena(); estado.fase = 'mar'; estado.mede = null; cena.cabecas.forEach(c => { c.visible = false; }); estado.cabecas = 0; estado.vista = 'mar'; palco.respirar(); const l = P.l; await espera(0.7); if (!vivo()) return; dizer('mar');
    estado.mede = { x0: BICHO, l, y: -1.1, z: FUNDO }; por1(); const c = cena.cabecas[0], b = bocas[0].position, x = c.position.x; await animar(1.1, u => { c.rotation.y = Math.PI * u; c.position.set(b.x + (x - b.x) * u, 4 * (1 - u) - 1.1 * u, b.z + (FUNDO - b.z) * u); }, vivo); if (!vivo()) return;
    if (!await contar(vivo, 2)) return; cara('tio', 1); if (Voz.falando && !RAPIDO) Voz.calar(); dizer('passou'); if (!await ate(() => estado.cabecas >= CABECAS, vivo)) return; mao(null); auto = null; await espera(0.6); if (!await calma(vivo)) return;
    cena.fantasmas.forEach((m, k) => { m.visible = true; m.position.set(BICHO + (k + 0.5) * JANGADA, -1.2, FUNDO); m.scale.z = 0.5; m.position.y = -1.3; animar(0.5 + k * 0.5, u => { m.material.opacity = k * 0.001 + 0.62 * Math.max(0, u * (1 + k) - k); }, vivo); }); som('tof', 0.4); if (!await falas(vivo, 'tres')) return;
    const v = cena.vulto, a = v.material.uniforms.uAlfa; v.scale.set(l * 5, 1, l * 5 * 0.9); v.position.set(BICHO + l * 2.5, -1.55, FUNDO); cara('axel', 1); dizer('embaixo');
    await animar(1.1, u => { a.value = 0.85 * u; cena.cabecas.forEach(c => { c.material.opacity = 1 - u; }); cena.fantasmas.forEach(m => { m.material.opacity = 0.62 * (1 - u); }); }, vivo); if (!vivo()) return; cena.cabecas.forEach(c => { c.visible = false; }); som('tchibum', 0.35, 0.55);
    await animar(4.2, u => { v.position.z = FUNDO - 26 * u; v.position.x = BICHO + l * 2.5 - 34 * u; a.value = 0.85 * (1 - Math.max(0, u - 0.62) / 0.38); }, vivo); if (!vivo()) return; if (!await calma(vivo)) return; await veu(() => peixes(true)); }

/* ---------- 7. O peixe de massa ---------- */
const NA_BOCA = 4.4;   // onde o peixe fica preso, contado na boca
function comBoca(nome, s, x, z = 0.4) { porBocas(NOMES.map(n => ({ def: BOCAS[n], chave: n, s: BRINQUEDO }))); bocas.forEach(b => { b.emCasa = false; b.visible = b.nome === nome; }); const b = bocas.find(o => o.visible); b.por({ x, y: 1.3, z, rx: -0.62, s, ab: 0.03, gc: 0.8 * s * 1.35, gb: 0.8 * s * 1.35 }); return b; }
function porNaBoca(b, qual) { const c = cena.comidas[qual]; c.inteira(); c.visible = true; b.add(c); c.scale.setScalar(2.05); c.position.set(NA_BOCA + 2.4, 0, FILEIRA); c.rotation.set(0, 0, 0); return c; }
async function peixes(jaEscuro) {
    const vivo = novaCena(); limpar('peixe', 'peixe'); mostrar({ barra: false, ferro: false }); arrumarTela(); const s = palco.emPe ? 0.5 : 0.62, X = palco.emPe ? -0.9 : -1.5;
    for (const nome of ['chato', 'ponta']) {
        const b = comBoca(nome, s, X); peixe = porNaBoca(b, 'peixe'); estado.tirou = null; estado.puxao = 0; ver(jaEscuro); dizer(nome === 'chato' ? 'come' : 'agora'); if (nome === 'ponta') { b.por({ ...b.pose, ab: 0.4 }); await ir(b, { ab: 0.03 }, 0.3, vivo); som('tof', 0.6); } estado.tira = true; estado.segura = nome === 'ponta';
        const rabo = () => naTela(peixe.localToWorld(V(1.4, 0, 0))); mao((t) => { const u = Math.min(1, (t * 0.6 % 1) / 0.6), [x, y] = rabo(); return [x + u * 80, y]; }); auto = async () => { auto = null; for (let k = 0; k < 30 && vivo() && !estado.tirou; k++) { puxar(14); await espera(0.05); } };
        if (!await ate(() => estado.tirou, vivo)) return; estado.tira = false; toque = null; mao(null); auto = null;
        if (nome === 'chato') { som('puf', 0.6, 1.4); const p = peixe.position.clone(); ir(b, { gc: 0.55 * s, gb: 0.55 * s, ab: 0 }, 0.12, vivo).then(() => som('pof', 0.5)); animar(0.9, u => { peixe.position.set(p.x + 9 * u, p.y + Math.sin(u * Math.PI) * 5 - 2 * u, p.z); peixe.rotation.z = -u * 5; }, vivo, true); cara('tio', 1); if (!await falas(vivo, 'escapou')) return; }
        else { const p = peixe.position.x; som('tum', 0.5); await animar(0.5, u => { peixe.position.x = p + (NA_BOCA + 2.4 - p) * u; b.position.x = b.pose.x * u + b.position.x * (1 - u); }, vivo); if (!await falas(vivo, 'segurou')) return; }
        await espera(0.3); if (!vivo()) return; peixe.rotation.set(0, 0, 0); cena.g.add(peixe); peixe.visible = false;
    }
    cena.g.add(peixe); peixe.visible = false; mostrar({ barra: true, ferro: true }); mesa(true); estado.vista = 'mesa'; if (!await falas(vivo, 'cheiro')) return; cara('hans'); if (!await falas(vivo, 'muito')) return; cara('tio', 1); await espera(0.4); if (vivo()) fim(true);
}
/* A força do dedo: no dente chato o peixe escorrega; no de ponta, a boca vem junto e nada sai */
function puxar(px) { if (!estado.tira || estado.tirou) return; const b = bocas.find(o => o.visible), antes = estado.puxao; estado.puxao = Math.max(0, estado.puxao + px); const f = estado.puxao; if (estado.segura) { const e = 1 - Math.exp(-f / 120); peixe.position.x = NA_BOCA + 2.4 + 0.35 * e; b.position.x = b.pose.x + 0.8 * e + Math.sin(f * 0.2) * 0.05; if (Math.floor(f / 60) !== Math.floor(antes / 60)) som('toc', 0.3, 0.8); if (f > 260) estado.tirou = 'segurou'; } else { peixe.position.x = NA_BOCA + 2.4 + f * 0.022; if (Math.floor(f / 30) !== Math.floor(antes / 30)) som('puf', 0.15, 1.7); if (f > 130) estado.tirou = 'escapou'; } }

/* ---------- Jogar de novo ---------- */
/* 1. Falta um dente */
async function falta() {
    const vivo = novaCena(); limpar('falta', 'mesa'); mostrar({ barra: false, ferro: true }); const um = (a, b) => FALTAS[a + Math.floor(Math.random() * (b - a))], rodadas = q.has('rodada') ? [FALTAS[+q.get('rodada')]] : [um(0, 2), um(2, 4), um(4, 6)];
    for (let k = 0; k < rodadas.length; k++) {
        const R = rodadaFalta(rodadas[k]); estado.certa = R.certa; const monta = () => { porBocas(R.bocas.map(b => ({ def: b, chave: 'p' + b.faltas.join('-'), s: MEIA }))); cena.ferro.trocar(R.ferro); arrumarTela(); }; if (k) await veu(monta); else monta(); if (!vivo()) return; furos(() => '#ffcf7a'); dizer(R.ferro.janela ? 'pedaco' : 'falta'); mao(k ? null : leva(() => pontoDaBoca(bocas[1]), () => pontoDaBarra(cena.ferro)));
        for (;;) {
            auto = () => { if (estado.pode) estado.pedido = { k: R.certa, onde: 'ferro' }; }; const p = await pedir(vivo); if (!p) return; const b = bocas[p.k], r = serve(b.def, MEIA, R.ferro); furos(null); if (!await provar(b, r.x, { ...r, serve: r.desceu > 0.2 }, vivo)) return; if (!r.serve) estado.enganos++;
            furos((m) => b.def.dentes.some(d => Math.abs(r.x + d.x * MEIA - m.x) < 0.09) ? '#fff3b0' : '#ff5a2a'); if (!r.serve) { cara('axel', 1); if (!await falas(vivo, r.desceu > 0.2 ? 'vazio' : 'bateu')) return; cara('axel'); if (!await largar(b, vivo)) return; furos(() => '#ffcf7a'); continue; }
            som('tlim', 0.6); cara('tio', 1); if (!await falas(vivo, 'foiEla')) return; estado.certos++; await espera(0.4); if (!vivo()) return; break;
        }
    }
    fim(false);
}
/* 2. Duas mordidas, uma por cima da outra */
async function duas() {
    const vivo = novaCena(); limpar('duas', 'mesa'); mostrar({ barra: false, ferro: true }); const rodadas = q.has('rodada') ? [DUAS[+q.get('rodada')]] : sortear(DUAS).slice(0, 2);
    for (let k = 0; k < rodadas.length; k++) {
        const R = rodadaDuas(rodadas[k]), monta = () => { porBocas(QUATRO.map((o, i) => ({ def: o.boca, chave: 'q' + i, s: o.s }))); cena.ferro.trocar(R.ferro); arrumarTela(); }; if (k) await veu(monta); else monta(); if (!vivo()) return; estado.quais = R.quais; estado.achadas = []; furos(() => '#ffcf7a'); dizer('duas'); mao(k ? null : leva(() => pontoDaBoca(bocas[1]), () => pontoDaBarra(cena.ferro)));
        const pinta = () => furos((m) => { const a = estado.achadas.find(i => QUATRO[i].boca === m.quem); return a === undefined ? '#8a6a3a' : { 0: '#7fe0ee', 1: '#8df08a', 2: '#c9a4ff', 3: '#ffc861' }[a]; });
        while (estado.achadas.length < 2) {
            auto = () => { if (estado.pode) estado.pedido = { k: R.quais.find(i => !estado.achadas.includes(i)), onde: 'ferro' }; }; const p = await pedir(vivo); if (!p) return; const b = bocas[p.k], o = QUATRO[p.k], r = serve(o.boca, o.s, R.ferro, false, o.fundo); if (!await provar(b, r.x, r, vivo)) return;
            if (!r.serve) { estado.enganos++; cara('axel', 1); if (!await falas(vivo, 'bateu')) return; cara('axel'); if (!await largar(b, vivo)) return; continue; }
            if (!estado.achadas.includes(p.k)) estado.achadas.push(p.k); pinta(); som('tlim', 0.6); cara('tio', 1); if (!await falas(vivo, estado.achadas.length < 2 ? 'umaJa' : 'asDuas')) return; if (!await largar(b, vivo)) return;
        }
        estado.certos++; await espera(0.5); if (!vivo()) return;
    }
    fim(false);
}
/* 3. O que esta boca consegue comer? */
const PRATO = () => COMIDAS.map((_, k) => palco.emPe ? [-2.4 + k * 3.65, 4.4] : [-5.4 + k * 6.2, 4.5]);
function porPrato(c, k) { const [x, z] = PRATO()[k]; cena.g.add(c); c.inteira(); c.visible = true; c.scale.setScalar(k === 1 ? palco.emPe ? 0.9 : 1.05 : palco.emPe ? 0.78 : 1.1); c.position.set(x, 0.5, z); c.rotation.set(-0.8, 0, 0); c.k = k; }
async function come() {
    const vivo = novaCena(); limpar('come', 'peixe'); mostrar({ barra: false, ferro: false }); const cs = COMIDAS.map(n => cena.comidas[n]), ordem = q.has('boca') ? [q.get('boca')] : sortear(NOMES), s = palco.emPe ? 0.5 : 0.55, X = palco.emPe ? -0.4 : -1.2;
    for (let i = 0; i < ordem.length; i++) {
        const nome = ordem[i], b = comBoca(nome, s, X, palco.emPe ? -2.2 : -1.2); estado.certa = nome; estado.achadas = []; const aberta = { gc: 0.5, gb: 0.5, ab: 0.42 }; b.por({ ...b.pose, ...aberta }); cs.forEach(porPrato); arrumarTela(); if (i === 0) dizer('comida'); else som('pof', 0.5); const serve = COMIDAS.filter(c => consegue(nome, c));
        while (estado.achadas.length < serve.length) {
            estado.comida = null; estado.come = true; auto = () => { estado.comida = serve.find(c => !estado.achadas.includes(c)); }; mao(i ? null : leva(() => naTela(cs[0].position), () => naTela(V(X + 2, 1.3, b.pose.z)))); if (!await ate(() => estado.comida, vivo)) return; estado.come = false; auto = null; mao(null); toque = null; const n = estado.comida, c = cena.comidas[n], que = COME[nome][n], de = c.position.clone(), e0 = c.scale.x, alvo = V(X + (NA_BOCA + 1) * s, 1.3 + FILEIRA * s * 0.6, b.pose.z + FILEIRA * s * 0.9);
            await animar(0.4, u => { c.position.lerpVectors(de, alvo, u); c.position.y += Math.sin(u * Math.PI); c.scale.setScalar(e0 + (1.15 - e0) * u); }, vivo); if (!vivo()) return; const meia = n === 'concha' ? 0.62 : 0.5, fecha = que === 'nada' ? meia + maior(b.def) * s : que === 'segura' || que === 'fura' ? meia : que === 'corta' ? maior(b.def) * s * 0.55 : meia * 0.7; const g0 = Math.min(fecha, maior(b.def) * s), trava = (extra = 0) => ({ gc: g0, gb: g0, ab: 0.02 + (fecha - g0 + extra) / (13 * s * 0.5) }); await ir(b, trava(), 0.18, vivo); if (!vivo()) return;
            som({ nada: 'toc', quebra: 'tum', corta: 'toc', escapa: 'puf' }[que] || 'tof', 0.7); vibrar(20); palco.tremor = 0.12; const [m0, m1] = c.metades;
            if (que === 'nada') for (let k = 0; k < 2 && vivo(); k++) { await ir(b, trava(0.25), 0.09, vivo); await ir(b, trava(), 0.09, vivo); som('toc', 0.5, 1.1); }
            else if (que === 'quebra') { m0.visible = m1.visible = false; c.aberta.visible = true; som('tof', 0.5, 0.7); } else if (que === 'corta') animar(0.6, u => { m0.position.x = -c.w / 4 - 0.7 * u; m1.position.x = c.w / 4 + 0.9 * u; m0.position.y = -1.1 * u * u; m1.position.y = -1.4 * u * u; m0.rotation.z = 0.3 * u; m1.rotation.z = -0.4 * u; }, vivo);
            else if (que === 'amassa') { m0.scale.y = m1.scale.y = 0.62; } else if (que === 'escapa') { const p = c.position.clone(); animar(0.7, u => { c.position.set(p.x + 7 * u, p.y + Math.sin(u * Math.PI) * 3, p.z + 2 * u); c.rotation.z = -5 * u; }, vivo, true); } else { const p = c.position.x; animar(0.8, u => { c.position.x = p + Math.sin(u * 19) * 0.16 * (1 - u); b.position.x = b.pose.x + Math.sin(u * 19) * 0.1 * (1 - u); }, vivo, true); }
            const deu = consegue(nome, n); if (deu) { estado.achadas.push(n); cara('tio', 1); } else { estado.enganos++; cara('axel', 1); } await espera(0.3); if (!vivo()) return; if ((que === 'quebra' || que === 'amassa') && !await ir(b, aberta, 0.3, vivo)) return; if (!await falas(vivo, { nada: 'nada', quebra: 'quebra', corta: 'serrinha', escapa: 'escapou', segura: 'segurou', fura: 'soFura', amassa: 'mastiga' }[que])) return;
            await ir(b, aberta, 0.2, vivo); if (!vivo()) return; cara('axel'); cara('tio'); if (deu) { const p = c.position.clone(); await animar(0.3, u => { c.position.lerpVectors(p, V(p.x, p.y, p.z), u); c.scale.setScalar(1.15 * (1 - u) + 0.001); }, vivo); c.visible = false; } else { porPrato(c, COMIDAS.indexOf(n)); som('tof', 0.3); }
        }
        estado.certos++; await espera(0.4); if (!vivo()) return;
    }
    await veu(() => { limpar('fim', 'mesa'); mesa(true); }); if (vivo()) fim(false);
}
const ritmo = [];
function fim(historia) { novaCena(); if (!historia && estado.fase !== 'fim') { limpar('fim', 'mesa'); mesa(true); } estado.fase = 'fim'; estado.pode = false; $('ajuda').hidden = true; $('fim').hidden = false; mostrar({ bocas: false }); if (historia) avisar('feito'); const o = [...ritmo].sort((a, b) => a - b); if (o.length && q.get('medir') === '1') $('ritmo').textContent = `teste: ${o[o.length >> 1]} quadros por segundo; no pior momento, ${o[Math.floor(o.length * 0.05)]}; nitidez ${palco.nivel}`; }

/* ---------- Toques ---------- */
const avisar = (o) => { if (parent !== window) parent.postMessage({ laboratorio: 'mordida', acao: o }, location.origin); };
const raio = new THREE.Raycaster(), plano = new THREE.Plane(), chao = (x, y, h) => { raio.setFromCamera(new THREE.Vector2(x / palco.w * 2 - 1, 1 - y / palco.h * 2), palco.camera); return raio.ray.intersectPlane(plano.set(V(0, 1, 0), -h), V(0, 0, 0)); };
/* A que distância, em pixels, o dedo está da boca (uma linha do pino à ponta) */
function daBoca(b, x, y) { const l = b.def.l * b.pose.s / 2, p = naTela(V(b.pose.x - l, b.pose.y, b.pose.z)), r = naTela(V(b.pose.x + l, b.pose.y, b.pose.z)), dx = r[0] - p[0], dy = r[1] - p[1], u = Math.max(0, Math.min(1, ((x - p[0]) * dx + (y - p[1]) * dy) / (dx * dx + dy * dy))); return Math.hypot(p[0] + dx * u - x, p[1] + dy * u - y); }
const px = (v) => { const a = naTela(V(0, 0.9, 0)), b = naTela(V(1, 0.9, 0)); return Math.hypot(a[0] - b[0], a[1] - b[1]) * v; };   // quantos pixels vale um pedaço de mundo
const naBarra = (o, p, fx = 4.4, fz = 1.35) => o.visible && p && Math.abs(p.x - o.position.x) < fx && Math.abs(p.z - o.position.z) < fz;
function ligarToques() {
    const tela = $('tela');
    tela.addEventListener('pointerdown', (e) => {
        if (toque || estado.fase === 'fim' || estado.fase === 'abrindo') return; const x = e.clientX, y = e.clientY; if (maoAte) maoAte.desde = performance.now(); try { tela.setPointerCapture(e.pointerId); } catch { /* toque simulado */ }
        const pega = (que, o = {}) => { toque = { id: e.pointerId, que, x, y, x0: x, y0: y, ...o }; };
        if (estado.cresce) return pega('cresce'); if (estado.tira) return pega('peixe'); if (estado.mede) { pega('mede'); medir(chao(x, y, estado.mede.y).x); return; }
        if (estado.deita) { const d = cena.deitado, p = chao(x, y, 0.3); if (Math.abs(p.x - d.position.x) < 8.5 && Math.abs(p.z - d.position.z) < 4) pega('deita', { dx: d.position.x - p.x, dz: d.position.z - p.z }); return; }
        if (estado.come) { const c = Object.values(cena.comidas).filter(o => o.visible).map(o => ({ o, d: Math.hypot(naTela(o.position)[0] - x, naTela(o.position)[1] - y) })).sort((a, b) => a.d - b.d)[0]; if (c && c.d < Math.max(70, px(2.2))) pega('comida', { o: c.o, casa: c.o.position.clone() }); return; }
        const p = chao(x, y, 1.4);
        if (estado.pode) { const l = bocas.filter(b => b.emCasa).map(b => ({ b, d: daBoca(b, x, y) })).sort((a, c) => a.d - c.d)[0]; if (l && l.d < Math.max(44, px(1.25))) { pega('boca', { b: l.b, dx: l.b.pose.x - p.x, dz: l.b.pose.z - p.z }); l.b.emCasa = false; som('toc', 0.3, 1.2); return; } }
        if (!estado.mordendo && naBarra(cena.barra, p)) { pega('alisa'); dedoAlisa(p.x); }
    });
    tela.addEventListener('pointermove', (e) => {
        if (!toque || e.pointerId !== toque.id) return; const x = e.clientX, y = e.clientY, dx = x - toque.x, t = toque; t.x = x; t.y = y;
        if (t.que === 'cresce') { if (estado.cresce) crescerPara(estado.s * Math.exp(dx / (palco.w * (palco.emPe ? 0.42 : 0.3)))); } else if (t.que === 'peixe') puxar(Math.abs(dx) > 0 ? dx : 0); else if (t.que === 'mede') { if (estado.mede) medir(chao(x, y, estado.mede.y).x); }
        else if (t.que === 'deita') { if (!estado.deita) return; const p = chao(x, y, 0.3), d = cena.deitado; d.position.x = Math.max(-9, Math.min(12, p.x + t.dx)); d.position.z = Math.max(ONDE_AXEL[1] - 0.6, Math.min(14, p.z + t.dz)); if (Math.hypot(d.position.x - ONDE_AXEL[0], d.position.z - ONDE_AXEL[1]) < 2.4) estado.deitou = true; }
        else if (t.que === 'boca') { if (!estado.pode) return; const p = chao(x, y, 1.4); t.andou = t.andou || Math.hypot(x - t.x0, y - t.y0) > 14; if (t.andou) t.b.por({ ...t.b.pose, x: p.x + t.dx, z: p.z + t.dz, y: 1.3, ab: 0.55 }); }
        else if (t.que === 'comida') { const p = chao(x, y, 1.2); t.andou = t.andou || Math.hypot(x - t.x0, y - t.y0) > 14; if (t.andou && estado.come) t.o.position.set(p.x, 1.2, p.z); }
        else if (t.que === 'alisa') { const p = chao(x, y, 1.4); if (!estado.mordendo) dedoAlisa(p.x); }
    });
    const solto = (e) => {
        if (!toque || e.pointerId !== toque.id) return; const t = toque; toque = null; if (maoAte) maoAte.desde = performance.now();
        if (t.que === 'cresce' && Math.hypot(t.x - t.x0, t.y - t.y0) < 10 && estado.cresce) { const s = estado.s; animar(0.3, u => { if (estado.cresce) crescerPara(s * (1 + 0.16 * u)); }); }
        if (t.que === 'peixe' && !estado.tirou && Math.hypot(t.x - t.x0, t.y - t.y0) < 10) puxar(60);
        if (t.que === 'deita' && estado.deita && Math.hypot(t.x - t.x0, t.y - t.y0) < 10) estado.deitou = true;
        if (t.que === 'comida' && estado.come) { const [bx, by] = naTela(V(bocas.find(b => b.visible).pose.x + 1.5, 1.3, bocas.find(b => b.visible).pose.z)); if (!t.andou || Math.hypot(t.x - bx, t.y - by) < px(6)) estado.comida = COMIDAS[t.o.k]; else { t.o.position.copy(t.casa); } }
        if (t.que === 'boca') {
            const p = chao(t.x, t.y, 1.4), b = t.b; let onde = null, x = 0; if (!t.andou) onde = estado.fase === 'morder' ? 'barra' : 'ferro'; else if (estado.fase !== 'morder' && naBarra(cena.ferro, V(p.x + t.dx * 0.5, 0, p.z), 5, 1.9)) onde = 'ferro'; else if (naBarra(cena.barra, V(p.x + t.dx * 0.5, 0, p.z), 5, 1.9)) { onde = 'barra'; x = Math.max(-1.3, Math.min(1.3, b.pose.x - cena.barra.position.x)); } else if (estado.fase === 'morder' && naBarra(cena.ferro, V(p.x + t.dx * 0.5, 0, p.z), 5, 1.9)) onde = 'barra';
            if (onde && estado.pode) { if (!t.andou) x = (Math.random() - 0.5) * 1.6; estado.pedido = { k: b.k, onde, x }; } else voltar(b, () => !estado.pedido || estado.pedido.k !== b.k);
        }
    };
    tela.addEventListener('pointerup', solto); tela.addEventListener('pointercancel', solto); addEventListener('contextmenu', (e) => e.preventDefault());
    for (const b of document.querySelectorAll('[data-jogo]')) b.onclick = () => ({ falta, duas, come })[b.dataset.jogo]();
    $('ajuda').onclick = () => { if (auto) auto(); };
    $('repetir').onclick = () => { if (falaAtual && !Voz.falando) { falante = falaAtual[0]; Voz.repetir(falante === 'hans' ? 'tio' : falante, falaAtual[1]); } };
    $('voz').onclick = () => { const l = Voz.alternar(); $('voz').textContent = l ? '🔊' : '🔇'; $('voz').setAttribute('aria-pressed', String(l)); };
    $('sair').onclick = () => { Voz.calar(); if (parent !== window) avisar('sair'); else location.href = '../../parte-3.html'; };
    $('seguir').onclick = () => { Voz.calar(); if (parent !== window) avisar('seguir'); else location.href = '../../parte-3.html'; };
}
function mao(gesto) { maoAte = gesto ? { gesto, desde: performance.now() } : null; $('mao').style.opacity = 0; }
function moverMao(t) { const p = maoAte && !toque && performance.now() - maoAte.desde > 1800 && maoAte.gesto(t); if (!p) { $('mao').style.opacity = 0; return; } $('mao').style.opacity = 1; $('mao').style.transform = `translate(${p[0] - 20}px, ${p[1] - 4}px)`; }

/* ---------- A cada quadro ---------- */
function quadro(dt, t) {
    relogio = t; const C = cena; ver(); if (sujo) { sujo = false; C.barra.atualizar(); }
    // a sombra acompanha a vista: perto, fina; longe, larga
    const larga = Math.max(8, palco.agora.d * 0.34), k = palco.sol; if (Math.abs(larga - (k.larga || 0)) > 0.6) { k.larga = larga; Object.assign(k.shadow.camera, { left: -larga, right: larga, top: larga, bottom: -larga, near: 1, far: 26 + larga * 5 }); k.shadow.camera.updateProjectionMatrix(); } const a = palco.agora.alvo; k.target.position.set(a.x, 0, a.z); k.position.set(a.x - larga * 0.62, larga * 1.5, a.z + larga * 0.5);
    C.uA.uT.value = t; C.vulto.material.uniforms.uT.value = t;
    const onde = GENTE(); for (const [n, f] of Object.entries(C.gente)) { f.position.z += (onde[n][1] - f.position.z) * Math.min(1, dt * 4); f.pulo = Math.max(0, (f.pulo || 0) - dt * 2.4); f.fig.position.y = Math.abs(Math.sin(f.pulo * 6)) * f.pulo * 0.7; f.quaternion.copy(palco.camera.quaternion); f.rotation.x *= 0.72; if (estado.vista === 'mar' && palco.emPe) f.quaternion.copy(palco.camera.quaternion); }
    C.furos.forEach((h, i) => { const m = h.marca, on = h.meta ? 0.75 + 0.2 * Math.sin(t * 4 + i) : 0; h.material.opacity += (on - h.material.opacity) * Math.min(1, dt * 7); h.visible = h.material.opacity > 0.02 && C.ferro.visible; if (h.visible && m) { h.position.set(C.ferro.position.x + m.x, C.ferro.position.y + BARRA.A - 0.1, C.ferro.position.z + FILA + 0.05); h.scale.setScalar(Math.max(0.55, m.r * 4.4)); } });
    for (const c of C.cabecas) if (c.visible && c.nasce < 1) { c.nasce = Math.min(1, c.nasce + dt * 4); c.material.opacity = c.nasce; if (estado.mede) { const e = estado.mede.l * (0.8 + 0.2 * c.nasce); c.scale.set(e, 1, e * c.largo); } }
    C.golfinho.renderOrder = 5; const p = C.puxa; p.material.opacity += ((p.alvo || 0) * (0.55 + 0.25 * Math.sin(t * 5)) - p.material.opacity) * Math.min(1, dt * 6); p.visible = p.material.opacity > 0.02; if (p.visible && bocas[0]) { p.position.copy(focinho()); p.scale.setScalar(bocas[0].pose.s * 6); }
    for (let i = 0; i < 5; i++) { const e = $('marco' + i), c = C.cabecas[i]; e.hidden = !c.visible || c.material.opacity < 0.5; if (e.hidden) continue; const [x, y] = naTela(c.position); e.style.transform = `translate(${x - 24}px, ${y - 24}px)`; }
    for (const b of bocas) if (b.emCasa && estado.pode && !toque) b.pose.ab = casaDe(b).ab + 0.05 * Math.sin(t * 1.8 + b.k * 2), b.por();
    moverMao(t);
}

async function comecar() {
    const passo = (f) => { window.arrumando?.(f); return new Promise(r => requestAnimationFrame(() => setTimeout(r))); }; await passo(0.88); await document.fonts.load('600 40px Fredoka').catch(() => {});
    palco = new Palco($('tela'), { nivel: q.has('q') ? Number(q.get('q')) : null }); palco.camera.near = 1; palco.camera.far = 700; palco.camera.updateProjectionMatrix(); palco.r.setClearColor('#5f8f96'); await passo(0.91);
    const carrega = new THREE.TextureLoader(), tx = {}; await Promise.all(PINTURAS.map(n => carrega.loadAsync(`./pintura/${n}.webp`).then(t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; tx[n] = t; }))); await passo(0.94);
    cena = criarCena(tx); palco.cena.add(cena.g); for (const n of NOMES) { bocaDe(BOCAS[n], n); await passo(0.95); } DA_HISTORIA(); palco.aoMedir = () => { arrumarTela(); if (estado.cresce) porCrescendo(); if (estado.fase === 'come') Object.values(cena.comidas).forEach(c => { if (c.visible && estado.come) porPrato(c, c.k); }); }; arrumarTela(); palco.tique.push(quadro);
    let tinha = alcas(); setInterval(() => { if (alcas() !== tinha) { tinha = alcas(); arrumarTela(); } if (palco.qps) { ritmo.push(palco.qps); if (ritmo.length > 900) ritmo.shift(); } if (q.get('medir') === '1') { $('medida').hidden = false; $('medida').textContent = `${palco.qps} q/s · nível ${palco.nivel} · ${palco.r.info.render.calls} desenhos`; } }, 1000);
    ligarToques();
    const base = (f) => () => { limpar('morder', 'mesa'); mesa(true); f(); }, grande = (f) => base(() => { estado.preso = true; estado.s = 1; bocas[0].emCasa = false; porCrescendo(); bocas.slice(1).forEach((o, i) => { o.emCasa = false; o.por({ ...o.pose, x: 12.4 - i * 0.3, y: 0.3, z: -2.2 + i * 2.4, rx: -1.35, ab: 0.1 }); }); f(); }), noChao = (f) => grande(() => { prenderFerro(); furos(null); mostrar({ barra: false }); bocas[0].por({ ...bocas[0].pose, ...ONDE_BOCA }); f(); });
    const jogos = { ferro: base(ferro), crescer: base(crescer), deitar: grande(deitar), golfinho: noChao(golfinho), mar: noChao(mar), peixe: () => peixes(true), falta, duas, come, fim: base(() => fim(true)) };
    window.LAB = { estado, get palco() { return palco; }, get cena() { return cena; }, get bocas() { return bocas; }, naTela, V, pontoDaBoca, pontoDaBarra, focinho, get peixe() { return peixe; }, ajudar: () => auto && auto(), falando: () => Voz.falando };
    (jogos[q.get('fase')] || inicio)(); setTimeout(() => Voz.preparar(), 5000); await passo(0.98); requestAnimationFrame(() => requestAnimationFrame(() => { window.arrumando?.(1); $('abrindo').classList.add('pronto'); setTimeout(() => $('abrindo').remove(), 600); }));
}
comecar().catch((e) => { console.error(e); $('abrindo').innerHTML = '<p>Este aparelho não consegue abrir o laboratório.</p>'; const b = document.createElement('button'); b.textContent = 'Voltar ao livro'; b.onclick = () => parent !== window ? avisar('sair') : history.back(); $('abrindo').append(b); });
