// Laboratório 3 — O relógio de sombra. Um verbo só, levar a luz: a lanterna corre pelo cordão, e a ponta da sombra passeia pelo chão.
// A roda de cordão mostra que toda sombra da manhã tem um par à tarde; só a mais curta não tem, e por isso dispensa a hora.
// Ficha: docs/cadernos/viagem-classico-parte-1.md §7. Testes: ?fase=marcas|palpite|roda|epoca|gemea|trocadas|recado, ?q=0..3, ?rapido=1
import * as THREE from 'three';
import { Palco } from '../nucleo/palco.js';
import { Voz, RAPIDO } from '../nucleo/voz.js';
import { criarCena, H0 } from './cena.js';
import { pontaJogo, solJogo, EPOCAS } from './sol.js';
import { FALAS, PARADAS, DO_TIO } from './dados.js';
import GRAVADAS from './voz/indice.json';

const $ = (id) => document.getElementById(id), q = new URLSearchParams(location.search), V = (x, y, z) => new THREE.Vector3(x, y, z);
const espera = (s) => new Promise(r => setTimeout(r, RAPIDO ? Math.min(50, s * 100) : s * 1000));
/* h: a hora da lanterna; alvo: para onde ela vai; anda: o trecho do cordão liberado (null = presa); r: a hora da roda */
const estado = { fase: 'abrindo', h: -H0, alvo: -H0, anda: null, livre: false, andou: 0, dec: EPOCAS.junho, epoca: 'junho', r: null, aperta: false, pondo: false, palpite: null, soltou: 0, certos: 0, enganos: 0 };
let palco, cena, vez = 0, auto = null, toque = null, falaAtual = null, maoAte = null, relogio = 0, pedras = [], azul = null, acesa = null, varre = 1, ultimo = 0, vista = 'pano', teatro = 1, noSol = 0, pulo = 0, clarao = 0, pousos = [];
const L = V(0, 1.2, 0), alvoL = V(0, 1.2, 0);   // a lanterna solta, no teatro de sombras

const sons = {}; for (const s of ['toc', 'tof', 'tlim']) { const a = new Audio(`./som/${s}.mp3`); a.preload = 'auto'; sons[s] = [a, a.cloneNode()]; }
const som = (s, v = 0.6) => { if (!Voz.ligada) return; const par = sons[s], a = par[0].paused ? par[0] : par[1]; a.volume = v; try { a.currentTime = 0; } catch { /* ainda carregando */ } a.play().catch(() => {}); };

/* ---------- Falas e cenas ---------- */
let falante = 'axel';
Voz.gravadas = GRAVADAS;
Voz.aoFalar = (_, texto) => { $('fala').hidden = false; $('texto').textContent = texto; const i = $('quem'); i.src = `./img/${falante}.webp`; i.alt = { tio: 'Meu tio', hans: 'Hans', axel: 'Axel' }[falante]; i.classList.remove('fala'); void i.offsetWidth; i.classList.add('fala'); };
async function dizer(f) { falaAtual = f; falante = f[0]; return Voz.falar(f[0] === 'hans' ? 'tio' : f[0], f[1]); }   // sem gravação, Hans usa a voz grave do aparelho
const novaCena = () => { const c = ++vez; auto = null; mao(null); return () => c === vez; };
/* Diz várias falas em ordem; para se a cena mudou */
const falas = async (vivo, ...nomes) => { for (const n of nomes) { if (!vivo()) return false; await dizer(FALAS[n]); } return vivo(); };
const ate = async (f, vivo) => { while (!f()) { await espera(0.06); if (!vivo()) return false; } return vivo(); };
const animar = (seg, f, vivo = () => true) => new Promise(fim => { const t0 = performance.now(), ms = RAPIDO ? 60 : seg * 1000, passo = () => { if (!vivo()) return fim(false); const u = Math.min(1, (performance.now() - t0) / ms); f(u * u * (3 - 2 * u)); u < 1 ? requestAnimationFrame(passo) : fim(true); }; passo(); });

/* ---------- Tela ---------- */
const alcas = () => { try { return parent !== window && parent.document.body.classList.contains('barras-auto'); } catch { return false; } };
const VISTAS = {
    pano: { p: { alvo: [0, 1.75, -3.4], dir: [0, 0.2, 1], largura: 5.4, altura: 5, cy: 0.45 }, d: { alvo: [0, 1.7, -3.4], dir: [0, 0.2, 1], largura: 7, altura: 4.3, cy: 0.46 } },
    marcas: { p: { alvo: [0, 0.6, 0.2], dir: [0, 1.88, 1], largura: 5.6, altura: 6, cy: 0.47 }, d: { alvo: [0, 0.6, 0.1], dir: [0, 1.88, 1], largura: 5.6, altura: 4.9, cy: 0.54, rh: 0.86 } },
    roda: { p: { alvo: [0, 0.3, 0], dir: [0, 3.4, 1], largura: 5.0, altura: 5.4, cy: 0.47 }, d: { alvo: [0, 0.3, -0.1], dir: [0, 3.4, 1], largura: 5, altura: 4.7, cy: 0.53, rh: 0.86 } },
    epoca: { p: { alvo: [0.2, 0.5, 0.75], dir: [0, 1.7, 1], largura: 5.6, altura: 6.2, cy: 0.47 }, d: { alvo: [0, 0.5, 0.7], dir: [0, 1.7, 1], largura: 6, altura: 5.3, cy: 0.54, rh: 0.86 } }
};
function ver(nome) { vista = nome; arrumarTela(); palco.respirar(); }
function arrumarTela() {
    const folga = alcas() ? 40 : 0; document.body.classList.toggle('alcas', !!folga);
    const v = VISTAS[vista][palco.emPe ? 'p' : 'd'], raio = palco.emPe ? 2.2 : 1.8; palco.enquadrar({ ...v, cy: v.cy - folga / 2 / palco.h });
    if (cena.raio !== raio) cena.esticar(raio, cena.dec);
    $('aqui').style.left = `${palco.w - 96}px`; $('aqui').style.top = `${palco.h - folga - 176}px`;
}
const naTela = (v) => palco.naTela(v);
function mao(gesto) { maoAte = gesto ? { gesto, desde: performance.now() } : null; $('mao').style.opacity = 0; }
function moverMao(t) {
    const p = maoAte && !toque && performance.now() - maoAte.desde > 1800 && maoAte.gesto(t); if (!p) { $('mao').style.opacity = 0; return; }
    $('mao').style.opacity = 1; $('mao').style.transform = `translate(${p[0] - 22}px, ${p[1] - 6}px)`;
}
/* A mão percorre o cordão de onde a lanterna está até a hora pedida */
const gestoArco = (h) => (t) => { const u = Math.min(1, (t * 0.4 % 1) / 0.75); return naTela(cena.noArco(estado.h + (h() - estado.h) * u)); };

/* ---------- Coisas no chão ---------- */
const CORES = { marca: '#f0dcb4', azul: '#4a9bd6', unica: '#fff6e0' };
function por(cor, p, cai = true) { const m = cena.pedrinha(CORES[cor], pedras.length + 1); m.position.set(p.x, cai ? 1.1 : 0, p.z); if (cai) pousos.push({ m, v: 0, fim: 0 }); pedras.push(m); return m; }
function limpar() {
    for (const m of pedras) { cena.grupo.remove(m); m.geometry.dispose(); } pedras = []; pousos = []; hans = null; azul = null; acesa = null;
    for (const o of [...cena.paradas, ...cena.fantasmas, ...cena.cruzes, cena.caminho.malha, cena.dentro.malha, cena.roda.malha, cena.regua.malha, cena.no, cena.pe]) o.visible = false; for (const f of cena.fios) f.malha.visible = false;
    Object.assign(estado, { r: null, aperta: false, pondo: false, palpite: null, enganos: 0, unica: false, fio: false }); for (const i of ['aqui', 'epocas', 'fim', 'passar']) $(i).hidden = true; $('ajuda').hidden = false;
}
/* A mão de Hans traz a pedrinha e a solta; resolve quando ela pousa */
let hans = null;
const marcar = (cor, p) => new Promise(fim => { hans = { t: 0, p: V(p.x, 0.1, p.z), solta: () => { por(cor, p, false); som('toc', 0.65); fim(); } }; });
function moverHans(dt) {
    const m = cena.mao; if (!hans) { m.visible = false; return; } const h = hans; h.t += dt * (RAPIDO ? 8 : 1); const vem = 0.55, vai = 0.75, fora = h.t < vem ? 1 - h.t / vem : Math.max(0, (h.t - vem - 0.12) / vai);
    if (h.t >= vem && h.solta) { const f = h.solta; h.solta = null; m.material.map = cena.maos[1]; f(); } else if (h.solta) m.material.map = cena.maos[0];
    if (fora >= 1 && !h.solta) { hans = null; m.visible = false; return; } const e = fora * fora * (3 - 2 * fora); m.visible = true; m.quaternion.copy(palco.camera.quaternion); m.position.copy(h.p).addScaledVector(V(0.25, -1, 0).applyQuaternion(m.quaternion), e * 5.5);
}
const ponta = (h) => pontaJogo(h, estado.dec);
/* Leva a lanterna sozinha até uma hora */
const levar = (h, seg, vivo) => { const de = estado.alvo; estado.anda = null; return animar(seg, u => { estado.alvo = de + (h - de) * u; }, vivo).then(async ok => ok && await ate(() => Math.abs(estado.h - h) < 0.03, vivo)); };
function medir(h) { const p = ponta(h); cena.regua.malha.visible = true; return animar(0.8, u => cena.regua.por(k => ({ x: p.x * k * Math.max(0.02, u), z: p.z * k * Math.max(0.02, u) }))); }
function mudarEpoca(nome, seg = 1.2) {
    const de = estado.dec, para = EPOCAS[nome]; estado.epoca = nome; for (const b of document.querySelectorAll('[data-epoca]')) b.setAttribute('aria-pressed', String(b.dataset.epoca === nome));
    const n = estado.muda = (estado.muda || 0) + 1; return animar(seg, u => { estado.dec = de + (para - de) * u; cena.esticar(cena.raio, estado.dec); }, () => estado.muda === n);
}
function noChao(dec = 'junho') { estado.dec = EPOCAS[dec]; estado.epoca = dec; cena.esticar(cena.raio, estado.dec); estado.livre = false; cena.bico.visible = true; cena.arcoVisivel(true); }

/* ---------- 1. As sombras no pano ---------- */
async function pano() {
    const vivo = novaCena(); limpar(); estado.fase = 'pano'; estado.livre = true; estado.andou = 0; teatro = 1; cena.bico.visible = false; cena.arcoVisivel(false); ver('pano');
    mao((t) => { const u = t * 1.3; return [palco.w * (0.5 + 0.16 * Math.sin(u)), palco.h * (0.5 + 0.14 * Math.cos(u * 0.8))]; });
    auto = async () => { auto = null; await animar(4, u => { alvoL.set(Math.sin(u * 9) * 0.8, 1.5 - 1.1 * Math.sin(u * 6), 0); estado.andou += 0.1; }, vivo); if (vivo()) estado.andou = 99; };
    await falas(vivo, 'convite'); if (!vivo()) return; if (estado.andou < 2) await falas(vivo, 'luz'); if (!await ate(() => estado.andou > 2.5, vivo)) return;
    await falas(vivo, 'nariz'); if (!await ate(() => estado.andou > 6, vivo)) return; await falas(vivo, 'tralha'); if (!vivo()) return; await espera(1.5); if (vivo()) marcas();
}

/* ---------- 2 e 3. A montanha de bolso e o caminho da sombra ---------- */
async function marcas() {
    const vivo = novaCena(); limpar(); estado.fase = 'marcas'; noChao(); estado.h = estado.alvo = -H0; estado.anda = null; pulo = 1; som('toc', 0.7); ver('marcas');
    if (!await falas(vivo, 'montanha', 'recado')) return; estado.anda = [-H0, -1.2];
    for (let k = 0; k < PARADAS.length; k++) {
        const h = PARADAS[k], s = cena.paradas[0]; s.visible = true; s.position.copy(cena.noArco(h)); mao(gestoArco(() => h));
        auto = async () => { auto = null; await levar(h, 1.2, vivo); }; if (k === 0) dizer(FALAS.arco);
        if (!await ate(() => Math.abs(estado.h - h) < 0.2, vivo)) return; s.visible = false; toque = null; mao(null); if (!await levar(h, 0.25, vivo)) return;
        await marcar('marca', ponta(h)); await espera(0.4); if (!vivo()) return; if (k === 0 && !await falas(vivo, 'pronto', 'mais')) return; estado.anda = [-H0, -1.2];
    }
    auto = null; mao(null); estado.anda = null; cena.caminho.malha.visible = true; await animar(1.4, u => cena.caminho.trecho(0, 0.38 * u), vivo); if (!vivo()) return; await falas(vivo, 'caminho'); if (vivo()) palpite();
}

/* ---------- 4. O palpite da tarde ---------- */
/* A criança põe a pedrinha azul no chão e confirma */
async function palpitar(vivo, h, fala) {
    estado.pondo = true; estado.palpite = null; let ok = false; const p = ponta(-h);
    $('aqui').onclick = () => { if (estado.palpite) ok = true; }; auto = () => { auto = null; porAzul({ x: p.x * 0.93, z: p.z + 0.14 }); ok = true; };
    mao((t) => { const u = t * 0.35 % 1, a = -0.5 + u * 1.6; return naTela(V(-Math.sin(a) * p.tam, 0, Math.cos(a) * p.tam)); }); if (fala) dizer(FALAS[fala]);
    if (!await ate(() => ok, vivo)) return null; estado.pondo = false; $('aqui').hidden = true; mao(null); som('toc', 0.5); return estado.palpite;
}
function porAzul(p) { const d = Math.hypot(p.x, p.z), k = d > 2.7 ? 2.7 / d : d < 0.3 ? 0.3 / (d || 1) : 1; estado.palpite = { x: p.x * k, z: p.z * k }; if (!azul) { azul = por('azul', estado.palpite, false); som('toc', 0.4); } azul.position.set(estado.palpite.x, 0, estado.palpite.z); $('aqui').hidden = false; mao(null); }
const perto = (a, b, d) => Math.hypot(a.x - b.x, a.z - b.z) < d;
async function palpite() {
    const vivo = novaCena(), h = -DO_TIO; estado.fase = 'palpite'; await levar(DO_TIO, 1, vivo); if (!await falas(vivo, 'tioEscolhe')) return; medir(DO_TIO); if (!await falas(vivo, 'medir', 'pergunta')) return;
    const p = await palpitar(vivo, DO_TIO, 'palpite'); if (!p) return; estado.anda = [DO_TIO, H0]; const s = cena.paradas[0]; s.position.copy(cena.noArco(h)); s.visible = true; dizer(FALAS.confira); mao(gestoArco(() => h));
    auto = () => { auto = null; levar(h, 2.2, vivo); }; if (!await ate(() => estado.h > h - 0.2, vivo)) return; auto = null; mao(null); toque = null; s.visible = false; if (!await levar(h, 0.3, vivo)) return;
    await marcar('marca', ponta(h)); if (!vivo()) return; medir(h); await espera(0.6); if (!vivo()) return; if (!await falas(vivo, perto(p, ponta(h), 0.45) ? 'acertou' : 'longe')) return; await animar(1.4, u => cena.caminho.trecho(0, 0.38 + 0.62 * u), vivo); if (vivo()) roda();
}

/* ---------- 5 e 6. A roda de cordão e a sombra sem par ---------- */
async function roda() {
    const vivo = novaCena(); estado.fase = 'roda'; estado.anda = null; cena.regua.malha.visible = false; ver('roda'); estado.r = -DO_TIO; varre = 0; dizer(FALAS.roda); if (azul) azul.visible = false;
    await animar(2, u => { varre = u; }, vivo); if (!vivo()) return; if (!await ate(() => RAPIDO || !Voz.falando, vivo)) return; som('toc', 0.5); estado.cruza = true; if (!await falas(vivo, 'dois', 'tioDois')) return;
    estado.aperta = true; cena.dentro.malha.visible = true; const r0 = estado.r; dizer(FALAS.aperte); mao((t) => { const u = Math.min(1, (t * 0.45 % 1) / 0.75), d = ponta(estado.r).tam * (1 - 0.5 * u); return naTela(V(0.5 * d, 0, 0.87 * d)); });
    auto = () => { auto = null; toque = null; animar(3, u => { estado.r = r0 * (1 - u); }, vivo); };
    if (!await ate(() => estado.r < 1.5, vivo)) return; mao(null); const p = dizer(FALAS.perto); if (!await ate(() => estado.r <= 0.36, vivo)) return;
    auto = null; estado.aperta = false; toque = null; Voz.calar(); await p; const r1 = estado.r; await animar(0.4, u => { estado.r = r1 * (1 - u); }, vivo); if (!vivo()) return;
    estado.r = 0; som('tlim', 0.55); clarao = 1; palco.tremor = 0.25; if (navigator.vibrate) try { navigator.vibrate(30); } catch { /* sem vibração */ } await espera(1.7); if (!vivo()) return;
    estado.cruza = false; estado.unica = true; estado.anda = [-H0, H0]; dizer(FALAS.uma); mao(gestoArco(() => 0)); auto = () => { auto = null; levar(0, 1.6, vivo); };
    if (!await ate(() => Math.abs(estado.h) < 0.3, vivo)) return; auto = null; mao(null); toque = null; await levar(0, 0.3, vivo); if (!vivo()) return; await marcar('unica', ponta(0)); if (!vivo()) return; clarao = 0.7; await espera(0.5); if (!await falas(vivo, 'alto', 'semPar')) return; epoca();
}

/* ---------- 7. Por que junho ---------- */
async function epoca() {
    const vivo = novaCena(); estado.fase = 'epoca'; estado.anda = null; estado.unica = false; cena.dentro.malha.visible = false; cena.pe.visible = true; ver('epoca'); $('epocas').hidden = false; const viu = new Set(); let fala = null;
    const troca = async (n) => { if (estado.epoca === n && viu.size) return; mao(null); viu.add(n); const m = mudarEpoca(n); if (n !== 'junho') { fala = dizer(FALAS[n]); fala.then(ok => { if (ok) fala = null; }); } await m; };
    aoTrocar = troca; const aponta = (n) => () => { const b = document.querySelector(`[data-epoca="${n}"]`).getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; };
    auto = async () => { auto = null; for (const n of ['agosto', 'dezembro', 'junho']) { if (viu.has(n)) continue; await troca(n); await ate(() => RAPIDO || !Voz.falando, vivo); await espera(1); if (!vivo()) return; } };
    dizer(FALAS.junho); mao(aponta('agosto')); for (const n of ['agosto', 'dezembro']) { if (!await ate(() => viu.has(n) || viu.size > (n === 'agosto' ? 0 : 1), vivo)) return; if (n === 'agosto') mao(aponta(viu.has('agosto') ? 'dezembro' : 'agosto')); }
    if (!await ate(() => viu.has('agosto') && viu.has('dezembro') && !fala, vivo)) return; await espera(1); if (!vivo()) return; if (estado.epoca !== 'junho') { dizer(FALAS.volta); mao(aponta('junho')); auto ||= () => { auto = null; troca('junho'); }; if (!await ate(() => estado.epoca === 'junho', vivo)) return; }
    mao(null); auto = null; som('tlim', 0.4); $('epocas').hidden = true; $('ajuda').hidden = true; await espera(1.4); if (!await falas(vivo, 'tioPoco', 'naoSabe', 'nuvens')) return; fim(true);
}
let aoTrocar = () => {};

/* ---------- Jogar de novo ---------- */
const sortear = (l) => l.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(v => v[1]);
async function gemea() {
    const vivo = novaCena(); estado.fase = 'gemea'; estado.certos = 0; const horas = sortear([-4, -3, -2]);
    for (let k = 0; k < 3; k++) {
        const h = horas[k]; limpar(); noChao(); if (!k) ver('roda'); await levar(h, 0.8, vivo); if (!vivo()) return; por('marca', ponta(h)); medir(h); const p = await palpitar(vivo, h, k ? null : 'gemea'); if (!p) return;
        await levar(-h, 1.8, vivo); if (!vivo()) return; por('marca', ponta(-h)); medir(-h); const certo = perto(p, ponta(-h), 0.35); if (certo) { estado.certos++; clarao = 0.7; } await espera(0.5); if (!await falas(vivo, certo ? 'gemeaSim' : k < 2 ? 'gemeaNao' : 'longe')) return; await espera(0.6); if (!vivo()) return;
    }
    fim(false);
}
async function trocadas() {
    const vivo = novaCena(); limpar(); estado.fase = 'trocadas'; estado.certos = 0; noChao(); ver('marcas'); const horas = [-4, -2, 0, 2, 4], p = horas.map(h => por('marca', ponta(h))); let primeira = dizer(FALAS.trocadas);
    let ordem = sortear(horas); if (ordem[0] === 0) ordem.reverse();
    for (const h of ordem) {
        acesa = p[horas.indexOf(h)]; estado.enganos = 0; estado.fio = false; estado.anda = [-H0, H0]; auto = () => { auto = null; levar(h, 1.4, vivo); };
        for (;;) {
            const n = estado.soltou; estado.procura = h; if (!await ate(() => estado.soltou > n || !estado.anda && Math.abs(estado.h - h) < 0.05, vivo)) return; const d = Math.abs(estado.alvo - h); if (d < (h ? 0.35 : 0.5)) break;
            estado.enganos++; if (estado.enganos > 1) estado.fio = true; dizer(FALAS[h && estado.alvo * h < 0 ? 'lado' : Math.abs(estado.alvo) > Math.abs(h) ? 'comprida' : 'curta']);
        }
        auto = null; await levar(h, 0.3, vivo); if (!vivo()) return; som('tlim', 0.4); clarao = 0.6; estado.certos++; if (estado.certos === 1) { await primeira; await falas(vivo, 'trocadasSim'); } else await espera(0.7); if (!vivo()) return;
    }
    acesa = null; estado.fio = false; if (await falas(vivo, 'trocadasFim')) fim(false);
}
async function recado() {
    const vivo = novaCena(); limpar(); estado.fase = 'esconder'; noChao(); ver('epoca'); estado.anda = [-4.4, 4.4]; estado.alvo = -2; $('epocas').hidden = false; $('ajuda').hidden = true; aoTrocar = (n) => mudarEpoca(n, 0.8);
    let ok = false; $('aqui').hidden = false; $('aqui').textContent = 'Esconder!'; $('aqui').onclick = () => { ok = true; }; dizer(FALAS.esconda); if (!await ate(() => ok, vivo)) return;
    const segredo = { h: estado.alvo, epoca: estado.epoca }, onde = pontaJogo(segredo.h, EPOCAS[segredo.epoca]); $('aqui').hidden = true; $('aqui').textContent = 'É aqui!'; $('passar').hidden = false; dizer(FALAS.passe); let pegou = false; $('peguei').onclick = () => { pegou = true; };
    estado.alvo = estado.h = segredo.h > 0 ? -4 : 4; if (!await ate(() => pegou, vivo)) return; $('passar').hidden = true; $('ajuda').hidden = false; estado.fase = 'recado'; estado.segredo = segredo; acesa = por('marca', onde); dizer(FALAS.ache); await mudarEpoca(segredo.epoca === 'junho' ? 'agosto' : 'junho', 0.3);
    auto = async () => { auto = null; await mudarEpoca(segredo.epoca, 0.8); levar(segredo.h, 1.4, vivo); };
    if (!await ate(() => { const p = ponta(estado.h); return !toque && p && perto(p, onde, 0.2) && Math.abs(estado.dec - EPOCAS[segredo.epoca]) < 0.5; }, vivo)) return; estado.anda = null; auto = null; som('tlim', 0.4); clarao = 0.8; $('epocas').hidden = true; if (await falas(vivo, 'achou')) fim(false);
}
function fim(historia) { novaCena(); estado.fase = 'fim'; estado.anda = null; $('ajuda').hidden = $('epocas').hidden = $('aqui').hidden = true; $('fim').hidden = false; if (historia) avisar('feito'); const o = [...ritmo].sort((a, b) => a - b); if (o.length) $('ritmo').textContent = `teste: ${o[o.length >> 1]} quadros por segundo; no pior momento, ${o[Math.floor(o.length * 0.05)]}; nitidez ${palco.nivel}`; }

/* ---------- Toques ---------- */
const avisar = (o) => { if (parent !== window) parent.postMessage({ laboratorio: 'sombra', acao: o }, location.origin); };
const raioDe = new THREE.Raycaster(), plano = new THREE.Plane();
const tocar = (x, y, n, d) => { raioDe.setFromCamera(new THREE.Vector2(x / palco.w * 2 - 1, 1 - y / palco.h * 2), palco.camera); return raioDe.ray.intersectPlane(plano.set(n, d), V(0, 0, 0)); };
const chaoEm = (x, y) => tocar(x, y, V(0, 1, 0), 0);
/* A hora do cordão mais perto do dedo, dentro do trecho liberado */
function horaEm(x, y) { let m = null; const [a, b] = estado.anda; for (let h = a; h <= b + 0.001; h += 0.05) { const [i, j] = naTela(cena.noArco(h, estado.dec)), d = Math.hypot(i - x, j - y); if (!m || d < m.d) m = { h, d }; } return m; }
function soltaLuz(x, y) { const p = tocar(x, y - 40, V(0, 0, 1), 0.2); if (!p) return; const de = alvoL.clone(); alvoL.set(Math.max(-2, Math.min(2, p.x)), Math.max(0.35, Math.min(3, p.y)), 0); estado.andou += de.distanceTo(alvoL); }
function ligarToques() {
    const tela = $('tela');
    tela.addEventListener('pointerdown', (e) => {
        if (toque) return; const x = e.clientX, y = e.clientY; let que = null; if (maoAte) maoAte.desde = performance.now(); try { tela.setPointerCapture(e.pointerId); } catch { /* toque simulado */ }
        if (estado.livre) { que = 'luz'; soltaLuz(x, y); }
        else if (estado.pondo) { que = 'azul'; const p = chaoEm(x, y); if (p) porAzul(p); }
        else if (estado.anda) { const m = horaEm(x, y), [a, b] = naTela(cena.lanterna.position); if (m.d < 56 || Math.hypot(a - x, b - y) < 64) { que = 'sol'; estado.alvo = m.h; } }
        if (!que && (estado.aperta || estado.unica)) { const [a, b] = naTela(V(0, 0, 0)); que = 'roda'; toque = { id: e.pointerId, que, d: Math.hypot(a - x, b - y), r: estado.r }; return; }
        if (!que && estado.anda) noSol = 1;   // tocou fora: a lanterna balança, para mostrar onde está
        if (que) toque = { id: e.pointerId, que };
    });
    tela.addEventListener('pointermove', (e) => {
        if (!toque || e.pointerId !== toque.id) return; const x = e.clientX, y = e.clientY;
        if (toque.que === 'luz') soltaLuz(x, y); else if (toque.que === 'azul' && estado.pondo) { const p = chaoEm(x, y); if (p) porAzul(p); }
        else if (toque.que === 'sol' && estado.anda) estado.alvo = horaEm(x, y).h;
        else if (toque.que === 'roda') { const [a, b] = naTela(V(0, 0, 0)), puxou = (toque.d - Math.hypot(a - x, b - y)) / Math.min(170, palco.w * 0.2); if (estado.aperta) estado.r = Math.max(0, Math.min(4, toque.r - puxou * 3.4)); else if (estado.unica && puxou > 0.3 && !estado.disse) { estado.disse = true; dizer(FALAS.demais); } }
    });
    const solto = (e) => { if (!toque || e.pointerId !== toque.id) return; const t = toque; toque = null; if (maoAte) maoAte.desde = performance.now(); if (t.que === 'sol') estado.soltou++; };
    tela.addEventListener('pointerup', solto); tela.addEventListener('pointercancel', solto); addEventListener('contextmenu', (e) => e.preventDefault());
    for (const b of document.querySelectorAll('[data-epoca]')) b.onclick = () => aoTrocar(b.dataset.epoca);
    for (const b of document.querySelectorAll('[data-jogo]')) b.onclick = () => ({ gemea, trocadas, recado })[b.dataset.jogo]();
    $('ajuda').onclick = () => { if (auto) auto(); };
    $('repetir').onclick = () => { if (falaAtual && !Voz.falando) { falante = falaAtual[0]; Voz.repetir(falante === 'hans' ? 'tio' : falante, falaAtual[1]); } };
    $('voz').onclick = () => { const l = Voz.alternar(); $('voz').textContent = l ? '🔊' : '🔇'; $('voz').setAttribute('aria-pressed', String(l)); };
    $('sair').onclick = () => { Voz.calar(); if (parent !== window) avisar('sair'); else location.href = '../../parte-1.html?page=14'; };
    $('seguir').onclick = () => { Voz.calar(); if (parent !== window) avisar('seguir'); else location.href = '../../parte-1.html?page=15'; };
}

/* ---------- A cada quadro ---------- */
const ritmo = [], cor = new THREE.Color();
function quadro(dt, t) {
    relogio = t; const k = 1 - Math.exp(-dt * 9), c = cena; estado.h += (estado.alvo - estado.h) * k; teatro += ((estado.livre ? 1 : 0) - teatro) * (1 - Math.exp(-dt * 5)); c.uForca.value = teatro; for (const p of Object.values(c.perfis)) p.visible = teatro > 0.02; moverHans(dt);
    // a sombra do meu tio fala junto com a voz
    if (teatro > 0.02) { const fala = falante === 'tio' && Voz.falando && Math.sin(t * 21) + Math.sin(t * 13.3) > -0.25; c.perfis.tio.material.uniforms.uMapa.value = c.falas[fala ? 1 : 0]; c.perfis.tio.rotation.z = falante === 'tio' && Voz.falando ? Math.sin(t * 5) * 0.03 : 0; }
    // a lanterna: solta no teatro (embaixo, chega perto de quem faz sombra), ou presa ao cordão
    alvoL.z = -0.95 + Math.min(1, Math.max(0, (alvoL.y - 0.35) / 2.4)) * 1.7; const onde = estado.livre ? alvoL : c.noArco(estado.h, estado.dec); L.lerp(onde, estado.livre || L.distanceTo(onde) > 0.6 ? 1 - Math.exp(-dt * 7) : 1);
    const vai = (L.x - ultimo) / Math.max(dt, 0.001); ultimo = L.x; noSol = Math.max(0, noSol - dt * 1.4); c.lanterna.position.copy(L); c.lanterna.rotation.z += (Math.max(-0.35, Math.min(0.35, -vai * 0.07)) + Math.sin(t * 14) * noSol * 0.3 + Math.sin(t * 1.7) * 0.03 - c.lanterna.rotation.z) * Math.min(1, dt * 8);
    c.lanterna.scale.setScalar(estado.livre ? 1 : 0.9); c.luz.position.copy(L); c.uLuz.value.copy(L); c.luz.intensity = (estado.livre ? 10 : 7) + Math.sin(t * 9) * 0.15 + clarao * 6; clarao = Math.max(0, clarao - dt * 2.2);
    // a luz que faz as sombras das pedrinhas segue o sol do jogo; a do bico sai da conta, sempre exata
    const s = solJogo(estado.h, estado.dec), y = Math.max(0.16, s.y); palco.sol.position.set(s.x * 12, y * 12, s.z * 12); palco.sol.intensity = estado.livre ? 0 : 1.15 * Math.min(1, 0.25 + s.y);
    const p = ponta(estado.h); c.sombrear(p || { x: 0, z: 0.1 }, estado.livre || !p ? 0 : 1 - teatro); pulo = Math.max(0, pulo - dt * 2.4); c.bico.position.y = pulo * pulo * 1.6;
    for (const o of pousos) { if (o.fim > 1) continue; o.v -= 11 * dt; o.m.position.y += o.v * dt; if (o.m.position.y < 0) { o.m.position.y = 0; if (!o.fim) som('toc', 0.6); o.v *= -0.28; o.fim++; } }
    if (pousos.some(o => o.fim > 1)) { for (const o of pousos) if (o.fim > 1) o.m.position.y = 0; pousos = pousos.filter(o => o.fim <= 1); }
    for (const o of c.paradas) if (o.visible) o.scale.setScalar(0.62 + Math.sin(t * 5) * 0.16);
    c.halAceso ||= (() => { const h = c.halo(0.9, '#ffd257'); c.grupo.add(h); return h; })(); c.halAceso.visible = !!acesa; if (acesa) { c.halAceso.position.set(acesa.position.x, 0.12, acesa.position.z); c.halAceso.scale.setScalar(0.85 + Math.sin(t * 5) * 0.2); }
    // a roda: sai da marca da manhã, dá a volta e corta o caminho em dois lugares, cada um com o seu sol
    const r = estado.r, tem = r !== null && estado.fase !== 'epoca' || r !== null && estado.fase === 'epoca'; c.roda.malha.visible = tem; c.no.visible = tem && (estado.aperta || estado.cruza);
    if (tem) {
        const m = pontaJogo(-r), a0 = Math.atan2(m.z, m.x), treme = estado.aperta && toque ? 0.006 : 0; c.roda.por(u => { const a = a0 + u * Math.PI * 2, d = m.tam + Math.sin(a * 9 + t * 30) * treme; return { x: Math.cos(a) * d, z: Math.sin(a) * d }; }); c.roda.trecho(0, varre); c.roda.malha.material.color.set(cor.set('#e4572e').lerp(new THREE.Color('#fff0c0'), Math.min(1, clarao)));
        c.no.position.set(Math.cos(1.05) * m.tam, 0.06, Math.sin(1.05) * m.tam); if (c.dentro.malha.visible) c.dentro.trecho(0.5 - r / (2 * H0), 0.5 + r / (2 * H0));
    }
    const duas = !!estado.cruza; [-1, 1].forEach((lado, i) => {
        const o = c.cruzes[i], f = c.fantasmas[i], fio = c.fios[i + 1]; o.visible = duas || estado.unica && i === 0; f.visible = fio.malha.visible = duas; if (!o.visible) return; const h = lado * r, q = pontaJogo(h); o.position.set(q.x, 0.05, q.z); o.scale.setScalar(1 + Math.sin(t * 5) * 0.1 + clarao * 1.2);
        if (duas) { const a = c.noArco(h, EPOCAS.junho); f.position.copy(a); fio.entre(a, V(q.x, 0.03, q.z)); }
    });
    const fio = c.fios[0]; fio.malha.visible = !!estado.fio || estado.fase === 'epoca' && !!p && p.tam < 6; if (fio.malha.visible) { const q = estado.fio ? ponta(estado.procura) : p; fio.entre(estado.fio ? V(0, 1, 0).add(V(-q.x, 1, -q.z).normalize().multiplyScalar(c.raio)) : L, V(q.x, 0.03, q.z)); }
    moverMao(t);
}

async function comecar() {
    const passo = (f) => { window.arrumando?.(f); return new Promise(r => requestAnimationFrame(() => setTimeout(r))); }; await passo(0.88); await document.fonts.load('600 40px Fredoka').catch(() => {});
    palco = new Palco($('tela'), { nivel: q.has('q') ? Number(q.get('q')) : null }); palco.cena.background = new THREE.Color('#1d110a'); palco.ceu.intensity = 0.42; palco.cena.environmentIntensity = 0.14; Object.assign(palco.sol.shadow.camera, { left: -3.6, right: 3.6, top: 3.6, bottom: -3.6 }); palco.sol.shadow.camera.updateProjectionMatrix(); await passo(0.93);
    const tex = (n) => new THREE.TextureLoader().loadAsync(`./pintura/${n}.webp`).then(t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }), nomes = { pano: 'pano', chao: 'chao', tio: 'perfil-tio', tioFala: 'perfil-tio-fala', hans: 'perfil-hans', mao: 'mao-hans', vazia: 'mao-vazia' };
    cena = criarCena(Object.fromEntries(await Promise.all(Object.entries(nomes).map(async ([k, n]) => [k, await tex(n)])))); palco.cena.add(cena.grupo); cena.esticar(2, EPOCAS.junho); palco.aoMedir = arrumarTela; arrumarTela(); palco.enquadrar(palco.meta, true); palco.tique.push(quadro);
    let tinha = alcas(); setInterval(() => { if (alcas() !== tinha) { tinha = alcas(); arrumarTela(); } if (palco.qps) { ritmo.push(palco.qps); if (ritmo.length > 900) ritmo.shift(); } if (q.get('medir') === '1') { $('medida').hidden = false; $('medida').textContent = `${palco.qps} q/s · nível ${palco.nivel}`; } }, 1000);
    ligarToques(); window.LAB = { estado, get palco() { return palco; }, get cena() { return cena; }, naTela: (x, y, z) => naTela(V(x, y, z)), arco: (h) => naTela(cena.noArco(h, estado.dec)), ponta, ajudar: () => auto && auto() };
    const f = q.get('fase'), pular = () => { limpar(); noChao(); teatro = 0; cena.caminho.malha.visible = true; for (const h of [...PARADAS, -DO_TIO]) por('marca', ponta(h), false); };
    if (f === 'marcas') marcas(); else if (f === 'palpite') { pular(); cena.grupo.remove(pedras.pop()); cena.caminho.trecho(0, 0.38); ver('marcas'); palpite(); } else if (f === 'roda') { pular(); estado.h = estado.alvo = -DO_TIO; roda(); } else if (f === 'epoca') { pular(); estado.h = estado.alvo = 0; estado.r = 0; epoca(); }
    else if (['gemea', 'trocadas', 'recado'].includes(f)) ({ gemea, trocadas, recado })[f](); else pano();
    setTimeout(() => Voz.preparar(), 5000); await passo(0.98); requestAnimationFrame(() => requestAnimationFrame(() => { window.arrumando?.(1); $('abrindo').classList.add('pronto'); setTimeout(() => $('abrindo').remove(), 600); }));
}
comecar().catch((e) => { console.error(e); $('abrindo').innerHTML = '<p>Este aparelho não consegue abrir o laboratório.</p>'; const b = document.createElement('button'); b.textContent = 'Voltar ao livro'; b.onclick = () => parent !== window ? avisar('sair') : history.back(); $('abrindo').append(b); });
