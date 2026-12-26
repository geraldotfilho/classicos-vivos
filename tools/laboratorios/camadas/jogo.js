// Laboratório 5: O bolo de pedra. Despejar, apertar e cortar: a areia cobre tudo, vira pedra, e o fio mostra a história em listras.
// O tempo anda com o dedo, para trás e para a frente; o que sobra por último é o que chegou primeiro. Ficha: ./FICHA.md
// Testes: ?fase=corte|palpite|parede|igual|dobra|secreto|fim, ?q=0..4, ?rapido=1, ?medir=1
import * as THREE from 'three';
import { Palco } from '../nucleo/palco.js';
import { Voz, RAPIDO } from '../nucleo/voz.js';
import { sorteio } from '../nucleo/massinha.js';
import { Bolo, assar, iguaisAte, AREA, BASE, NX, NZ, LX, LZ, FUNDO, MATERIAIS, COISAS, RODADAS, GROSSA, naDobra, dobra as curva, inclina, PAREDE, ACHADOS, topos } from './camadas.js';
import { criarCena, tecidos, porAreia, linhasRetas, coisa, Corte, CORES, V, ALTO, META, LARGO } from './cena.js';
import { FALAS } from './dados.js';
import GRAVADAS from './voz/indice.json';

const $ = (id) => document.getElementById(id), q = new URLSearchParams(location.search), PUNHADO = 0.42, GRAOS = 300;
const espera = (s) => new Promise(r => setTimeout(r, RAPIDO ? Math.min(50, s * 100) : s * 1000)), sorte = q.has('semente') ? sorteio(Number(q.get('semente'))) : Math.random, um = (l) => l[Math.floor(sorte() * l.length)];
/* pega: dá para pegar cuias e coisas; aperta: quantas apertadas faltam; modo: o que o dedo faz no bloco (fio, tocar, tempo, dobrar, qual) */
const estado = { fase: 'abrindo', pega: false, aperta: 0, modo: null, fio: 0, T: 0, alvoT: 0, tempoLivre: false, escolha: null, certos: 0, enganos: 0, desloc: [0, 0, 0], movel: 0, dobra: 0, agiu: false };
const bolo = new Bolo(); let palco, cena, vez = 0, auto = null, toque = null, falaAtual = null, falante = 'axel', maoAte = null, relogio = 0, vista = 'rio', graos = [], caindo = null, alvo = null, cobre = null, onda = 0, fossil = {}, nivel = 0, meiaAreia = false, alisa = 0, queda = null, clarao = 0, pedrisco = [], seca = 0;

const sons = {}; for (const s of ['toc', 'tof', 'tum', 'tlim', 'pof', 'tchibum', 'abre', 'correnteza']) { const a = new Audio(`./som/${s}.mp3`); a.preload = 'auto'; sons[s] = [a, a.cloneNode()]; } sons.correnteza[0].loop = true;
const som = (s, v = 0.6) => { if (!Voz.ligada) return; const par = sons[s], a = par[0].paused ? par[0] : par[1]; a.volume = v; try { a.currentTime = 0; } catch { /* ainda carregando */ } a.play().catch(() => {}); };
/* A água corre enquanto o rio traz areia */
let volume = 0; function rumor(dt, sim) { const a = sons.correnteza[0], v = Voz.ligada && sim && !document.hidden ? 0.28 : 0; volume += (v - volume) * Math.min(1, dt * 4); if (volume > 0.01) { a.volume = volume; if (a.paused) a.play().catch(() => {}); } else if (!a.paused) a.pause(); }

/* ---------- Falas e cenas ---------- */
Voz.gravadas = GRAVADAS;
Voz.aoFalar = (_, texto) => { $('fala').hidden = false; $('texto').textContent = texto; const i = $('quem'); i.src = `./img/${falante}.webp`; i.alt = { tio: 'Meu tio, dormindo', hans: 'Hans', axel: 'Axel' }[falante]; i.classList.remove('fala'); void i.offsetWidth; i.classList.add('fala'); };
async function dizer(n) { const f = FALAS[n]; falaAtual = f; falante = f[0]; return Voz.falar(f[0] === 'hans' ? 'tio' : f[0], f[1]); }
const novaCena = () => { const c = ++vez; auto = null; mao(null); return () => c === vez; };
const falas = async (vivo, ...nomes) => { for (const n of nomes) { if (!vivo()) return false; await dizer(n); } return vivo(); };
const ate = async (f, vivo) => { while (!f()) { await espera(0.06); if (!vivo()) return false; } return vivo(); };
/* Diz as falas, mas não segura a criança: se ela já fez, segue */
const falasOu = async (vivo, feito, ...nomes) => { for (const n of nomes) { if (feito() || !vivo()) return vivo(); await Promise.race([dizer(n), ate(feito, vivo)]); } return vivo(); };
const calma = (vivo) => ate(() => RAPIDO || !Voz.falando, vivo);
const animar = (seg, f, vivo = () => true) => new Promise(fim => { const t0 = performance.now(), ms = RAPIDO ? 60 : seg * 1000, passo = () => { if (!vivo()) return fim(false); const u = Math.min(1, (performance.now() - t0) / ms); f(u * u * (3 - 2 * u)); u < 1 ? requestAnimationFrame(passo) : fim(true); }; passo(); });
/* Escurece, troca a cena e clareia: é o "muito tempo depois" */
async function veu(f) { $('veu').classList.add('sim'); await espera(0.4); f(); await espera(0.12); $('veu').classList.remove('sim'); }

/* ---------- Tela ---------- */
const alcas = () => { try { return parent !== window && parent.document.body.classList.contains('barras-auto'); } catch { return false; } };
const VISTAS = {
    rio: { p: { alvo: [0, -0.3, 0.05], dir: [0, 1.8, 1], largura: 4.95, altura: 4.2, cy: 0.375 }, d: { alvo: [0, -0.3, 0.05], dir: [0, 1.8, 1], largura: 8.2, altura: 3.75, cy: 0.47, rh: 0.74 } },
    pedra: { p: { alvo: [0, -1.1, 0], dir: [0, 0.03, 1], largura: 7.1, altura: 4, cy: 0.5 }, d: { alvo: [0, -1.15, 0], dir: [0, 0.03, 1], largura: 8.6, altura: 3.4, cy: 0.5, rh: 0.72 } },
    corte: { p: { alvo: [0, -1.1, 0], dir: [0, 0.17, 1], largura: 6.3, altura: 4, cy: 0.5 }, d: { alvo: [0, -1.15, 0], dir: [0, 0.17, 1], largura: 8.6, altura: 3.3, cy: 0.5, rh: 0.72 } },
    dobra: { p: { alvo: [0, -0.7, 0], dir: [0, 0.05, 1], largura: 6, altura: 4, cy: 0.47 }, d: { alvo: [0, -0.8, 0], dir: [0, 0.05, 1], largura: 7.7, altura: 4.2, cy: 0.49, rh: 0.8 } },
    tunel: { p: { alvo: [0, 0, 0], dir: [0, 0.02, 1], largura: 5.35, altura: 5.3, cy: 0.47 }, d: { alvo: [0, 0, 0], dir: [0, 0.02, 1], largura: 6, altura: 5, cy: 0.475, rh: 0.8 } }
};
function ver(nome, ja = false) { vista = nome; arrumarTela(ja); palco.respirar(); }
const cam = new THREE.PerspectiveCamera(30, 1, 0.5, 90);   // onde a câmera vai parar: é por ela que as coisas se arrumam na tela
const raioDe = new THREE.Raycaster(), plano = new THREE.Plane();
const tocar = (x, y, n, d, c = palco.camera) => { raioDe.setFromCamera(new THREE.Vector2(x / palco.w * 2 - 1, 1 - y / palco.h * 2), c); return raioDe.ray.intersectPlane(plano.set(n, d), V(0, 0, 0)); };
const naTela = (v) => palco.naTela(v);
function arrumarTela(ja) {
    const folga = alcas() ? 40 : 0, v = VISTAS[vista][palco.emPe ? 'p' : 'd']; document.body.classList.toggle('alcas', !!folga); palco.enquadrar({ ...v, rh: (v.rh ?? 1) * (1 - 1.7 * folga / palco.h), cy: v.cy + (palco.emPe ? 0 : folga / 8 / palco.h) }, ja === true);
    const d = palco.destino; cam.aspect = palco.w / palco.h; cam.position.copy(d.alvo).addScaledVector(d.dir, d.d); cam.lookAt(d.alvo); cam.setViewOffset(palco.w, palco.h, (0.5 - d.cx) * palco.w, (0.5 - d.cy) * palco.h, palco.w, palco.h); cam.updateMatrixWorld(true);
    // o fundo cobre a tela, esteja ela em pé ou deitada
    const W = palco.w, H = palco.h, z = -6.6, a = tocar(0, 0, V(0, 0, 1), -z, cam), b = tocar(W, H, V(0, 0, 1), -z, cam); if (a && b) { const l = Math.abs(b.x - a.x), h = Math.abs(a.y - b.y), k = Math.max(l, h * cena.aspecto) * 1.12; cena.fundo.scale.set(k, k / cena.aspecto, 1); cena.fundo.position.set((a.x + b.x) / 2, (a.y + b.y) / 2, z); }
    // meu tio e Hans: [centro x, pé y, altura], em pedaços da tela; z: a que distância do bloco eles sentam
    const lugar = { rio: palco.emPe ? [[0.2, 0.215, 0.115], [0.86, 0.215, 0.125]] : null, tunel: palco.emPe ? [[0.24, 0.895, 0.15], [0.85, 0.895, 0.16]] : [[0.12, 0.86, 0.25], [0.9, 0.86, 0.31]], bloco: palco.emPe ? [[0.27, 0.88, 0.17], [0.83, 0.88, 0.19]] : [[0.115, 0.85, 0.235], [0.925, 0.85, 0.31]] }[vista === 'rio' || vista === 'tunel' ? vista : 'bloco'];
    cena.gente.forEach((o, k) => { o.lugar = !!lugar; if (!lugar) return; const [x, y, h] = lugar[k], py = y * H + (vista === 'rio' ? folga * 0.4 : -folga), chao = vista === 'rio', p = chao ? tocar(x * W, py, V(0, 1, 0), 0, cam) : tocar(x * W, py, V(0, 0, 1), palco.emPe ? -3.1 : -0.6, cam), d = cam.position.distanceTo(p), alt = h * H * 2 * d * Math.tan(Math.PI / 12) / H; o.meta.copy(p); o.alt = alt; if (ja || !o.posto) { o.position.copy(p); o.scale.setScalar(alt); o.posto = true; } o.quaternion.copy(cam.quaternion); });
    if (vista === 'rio') {
        const topo = 78 + folga, pe = H - 112 - folga, casa = (o, x, y, px, h, l) => { const p = tocar(x, y, V(0, 1, 0), -h, cam), p2 = tocar(x + 100, y, V(0, 1, 0), -h, cam), s = px / (100 / Math.abs(p2.x - p.x)) / l; o.casa = p; o.tam = s; if (!o.solto) { o.position.copy(p); o.scale.setScalar(s); } };
        if (palco.emPe) { const y1 = H * 0.675, y2 = H * 0.815, px = Math.min(168, W * 0.21); cena.cuias.forEach((c, k) => casa(c, W * (0.125 + k * 0.25), y1, px, 0, 1.04)); cena.coisas.forEach((c, k) => casa(c, W * (0.125 + k * 0.25), Math.min(y2, pe - 40), px, 0.34, c.l)); }
        else { const px = Math.min(150, (pe - topo) / 4.5, W * 0.12), y = (k) => topo + (pe - topo) * (k + 0.5) / 4 + 8; cena.cuias.forEach((c, k) => casa(c, W * 0.085 + (k % 2) * px * 0.75, y(k), px, 0, 1.04)); cena.coisas.forEach((c, k) => casa(c, W * 0.92 - (k % 2) * px * 0.75, y(k), px * 1.05, 0.34, c.l)); }
        const p = tocar(W / 2, palco.emPe ? H * 0.128 + folga / 2 : 76 + folga, V(0, 1, 0), -1.2, cam); cena.modelo.position.copy(p); cena.modelo.quaternion.copy(cam.quaternion); cena.modelo.scale.setScalar(palco.emPe ? 0.44 : 0.38);
    }
}
function mao(gesto) { maoAte = gesto ? { gesto, desde: performance.now() } : null; $('mao').style.opacity = 0; }
function moverMao(t) {
    const p = maoAte && !toque && performance.now() - maoAte.desde > 1800 && maoAte.gesto(t); if (!p) { $('mao').style.opacity = 0; return; }
    $('mao').style.opacity = 1; $('mao').style.transform = `translate(${p[0] - 22}px, ${p[1] - 6}px)`;
}
const vaiAte = (a, b, ritmo = 0.4) => (t) => { const u = Math.min(1, (t * ritmo % 1) / 0.72), p = naTela(a()), r = naTela(b()); return [p[0] + (r[0] - p[0]) * u, p[1] + (r[1] - p[1]) * u]; };
const aperta = (p) => (t) => { const [x, y] = naTela(p()); return [x, y + Math.max(0, Math.sin(t * 4)) * 14]; };

/* ---------- Grãos que caem ---------- */
const matriz = new THREE.Matrix4(), corG = Object.fromEntries(Object.entries(CORES).map(([k, c]) => [k, new THREE.Color(c)])), corT = new THREE.Color();
const NIVEL = () => cena.matAreia.uniforms.uNivel.value;
function soltarGrao(d) { if (graos.length > 400) return; const a = Math.random() * 6.3, r = Math.sqrt(Math.random()) * 0.3; graos.push({ x: d.x + Math.cos(a) * r * 0.4, y: 0.82, z: d.z + Math.sin(a) * r * 0.4, vx: Math.cos(a) * r, vz: Math.sin(a) * r, vy: -0.6, d, mat: d.mat, s: 0.75 + Math.random() * 0.6, molhou: false }); }
/* No bloco, quando o tempo anda, os grãos sobem de volta ou caem outra vez */
function graoDoTempo(mat, y, sobe) { if (graos.length > 300) return; graos.push({ x: (Math.random() * 2 - 1) * 1.9, y: sobe ? y : y + 1.2, z: 0.05 - Math.random() * 0.8, vx: (Math.random() - 0.5) * 0.4, vz: 0, vy: sobe ? 0.8 + Math.random() * 1.4 : -1.6, mat, s: 0.7 + Math.random() * 0.6, vida: 0.75, yy: y }); }
function moverGraos(dt) {
    const n0 = graos.length; let k = 0; const agua = NIVEL();
    for (const g of graos) {
        if (g.vida !== undefined) { g.vida -= dt; g.x += g.vx * dt; g.y += g.vy * dt; if (g.vida <= 0 || g.vy < 0 && g.y < g.yy) continue; }
        else {
            if (!g.molhou) { g.vy -= 9 * dt; if (g.y < agua) { g.molhou = true; g.vy *= 0.5; if (relogio - onda > 0.16) { anel(g.x, g.z, 0.35); onda = relogio; } } } else { const v = MATERIAIS[g.mat].afunda; g.vy += (-v - g.vy) * Math.min(1, dt * 6); g.vx *= 1 - dt * 0.8; g.vz *= 1 - dt * 0.8; }
            g.x = Math.max(-1.98, Math.min(1.98, g.x + g.vx * dt * (g.molhou ? 1.5 : 0.8) + (g.molhou ? Math.sin(relogio * 7 + g.s * 40) * 0.12 * dt : 0))); g.z = Math.max(-1.08, Math.min(1.08, g.z + g.vz * dt * (g.molhou ? 1.5 : 0.8))); g.y += g.vy * dt;
            if (g.y <= bolo.topo(g.x, g.z) + 0.03) { g.d.camada ||= bolo.camadaDe(g.mat); bolo.pousar(g.mat, g.x, g.z, PUNHADO * AREA / GRAOS, g.d.camada); g.d.pousou = relogio; estado.agiu = true; continue; }
        }
        graos[k++] = g;
    }
    graos.length = k; const m = cena.graos; m.count = Math.min(420, k); m.visible = k > 0;
    for (let i = 0; i < m.count; i++) { const g = graos[i], f = g.vida === undefined ? Math.max(0, agua - g.y) : 0; matriz.makeScale(g.s, g.s, g.s).setPosition(g.x, g.y, g.z); m.setMatrixAt(i, matriz); m.setColorAt(i, corT.copy(corG[g.mat]).multiplyScalar(1.25 * Math.exp(-f * 0.3)).lerp(AZUL, 1 - Math.exp(-f * 0.28))); }
    if (k || n0) { m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; }
}
const AZUL = new THREE.Color('#1f5a60');
let qualAnel = 0; function anel(x, z, forca) { cena.uAgua.uAneis.value[qualAnel++ % 6].set(x, z, relogio, forca); }

/* ---------- As cuias e as coisas ---------- */
const naAgua = (p) => p && Math.abs(p.x) < LX + 0.45 && Math.abs(p.z) < LZ + 0.5;
const maximoX = (v, m) => Math.max(-m, Math.min(m, v));
/* A cuia enche de novo quando outra coisa chega: a mesma areia seguida ainda é a mesma camada */
function pegarCuia(o) { const u = bolo.eventos[bolo.eventos.length - 1]; if (!(o.d && o.d.camada && u && u.que === 'camada' && bolo.camadas[u.i] === o.d.camada)) { if (!o.d || o.d.camada || o.d.resta <= 0) o.d = { mat: o.mat, x: 0, z: 0, resta: GRAOS, camada: null, conta: 0 }; } o.solto = true; som('toc', 0.35); mao(null); }
const encheu = () => bolo.camadas.reduce((s, c) => s + bolo.media(c), 0) > 1.63 || bolo.camadas.length >= 10;
function moverCuias(dt) {
    let correndo = false;
    for (const o of cena.cuias) {
        let tx = o.casa.x, ty = 0, tz = o.casa.z, gira = 0, s = o.tam; const d = o.d;
        if (o.auto) { o.auto += dt * (RAPIDO ? 4 : 1); o.dedo = { x: Math.sin(o.auto * 1.5) * 1.1, z: Math.cos(o.auto * 2.1) * 0.4 }; if (d.resta <= 0 || encheu() || !estado.pega) { o.auto = 0; o.solto = false; o.dedo = null; } }
        if (o.solto && o.dedo) {
            const p = o.dedo, na = naAgua(p) && estado.pega; tx = p.x; tz = p.z; ty = 0.95; s = Math.min(o.tam, 0.8);
            if (na) { d.x = maximoX(p.x, 1.62); d.z = maximoX(p.z, 0.78); tx = d.x + 0.42 * s; tz = d.z - 0.1; ty = 0.92; gira = 1.75; }
            if (na && d.resta > 0 && !encheu() && o.position.y > 0.55 && Math.abs(o.position.x - tx) < 0.5) { correndo = true; d.conta += dt * (RAPIDO ? 700 : 100); while (d.conta > 1 && d.resta > 0) { d.conta--; d.resta--; soltarGrao(d); } }
            else if (na && (d.resta <= 0 || encheu())) gira = 0.2;
        }
        const k = 1 - Math.exp(-dt * (RAPIDO ? 40 : 13)); o.position.x += (tx - o.position.x) * k; o.position.y += (ty - o.position.y) * k; o.position.z += (tz - o.position.z) * k; o.scale.setScalar(o.scale.x + (s - o.scale.x) * k); o.vira.rotation.z += (gira - o.vira.rotation.z) * k * 0.7;
        o.sombra.visible = o.position.y < 0.3; const cheia = d && (o.solto || !podeEncher(o)) ? d.resta / GRAOS : 1; o.monte.scale.setScalar(o.monte.scale.x + (Math.max(0.001, cheia) ** 0.6 - o.monte.scale.x) * k * 0.6); o.monte.position.y = (1 - o.monte.scale.x) * 0.2; o.vira.rotation.x = !toque && maoAte && o === maoAte.o ? Math.sin(relogio * 9) * 0.07 : 0;
    }
    return correndo;
}
const podeEncher = (o) => { const u = bolo.eventos[bolo.eventos.length - 1]; return !(o.d.camada && u && u.que === 'camada' && bolo.camadas[u.i] === o.d.camada); };
function soltarCoisa(o, x) { if (o.usada) return; o.usada = true; o.solto = true; o.queda = { x: bolo.livre(o.tipo, x), v: 0, y: 0.75, t: 0 }; o.dedo = null; mao(null); }
function moverCoisas(dt) {
    for (const o of cena.coisas) {
        const c = o.queda, k = 1 - Math.exp(-dt * 13); if (c && c.fim) continue;
        if (c) {
            c.t += dt * (RAPIDO ? 5 : 1); const na = c.y < NIVEL(), vai = RAPIDO ? 5 : 1; c.v += ((na ? -(o.tipo === 'folha' ? 0.6 : 0.95) : -4) - c.v) * Math.min(1, dt * (na ? 5 : 2)); if (na && !c.molhou) { c.molhou = true; som('tchibum', 0.35); anel(c.x, -0.1, 1); } c.y += c.v * dt * vai; const topo = bolo.topo(c.x), balanca = Math.sin(c.t * 2.6) * (o.tipo === 'folha' ? 0.32 : 0.14) * Math.min(1, Math.max(0, c.y - topo));
            o.position.set(c.x + balanca, Math.max(c.y, topo + 0.06), -0.12); o.rotation.set(-1.05 + (c.y > topo + 0.1 ? 0.4 * Math.sin(c.t * 1.9) : 0), 0, balanca * 1.3); o.scale.setScalar(o.scale.x + (1 - o.scale.x) * k); o.u.uFundo.value = Math.max(0, NIVEL() - o.position.y) * 0.8; o.sombra.visible = false;
            if (c.y <= topo + 0.05) { c.fim = true; const r = bolo.soltar(o.tipo, c.x); o.dono = r; o.rotation.set(-1.25, 0, 0.1); som('pof', 0.3); estado.agiu = true; } continue;
        }
        const p = o.solto && o.dedo ? o.dedo : null; o.position.lerp(p ? V(p.x, 0.8, p.z) : o.casa, k); o.quaternion.slerp(cam.quaternion, k); o.scale.setScalar(o.scale.x + (o.tam - o.scale.x) * k); o.u.uFundo.value = 0; o.sombra.visible = !p; o.visible = !o.usada;
    }
}
/* Um toque basta: a cuia ou a coisa vai sozinha */
function sozinha(o) { if (o.monte) { pegarCuia(o); o.auto = 0.01; } else soltarCoisa(o, (sorte() * 2 - 1) * 1.1); }
const ocupado = () => graos.some(g => g.d) || cena.cuias.some(o => o.solto) || cena.coisas.some(o => o.queda && !o.queda.fim);

/* ---------- As três cenas ---------- */
function limpar() {
    graos = []; pedrisco = []; toque = null; queda = null; alisa = 0; Object.assign(estado, { pega: false, aperta: 0, modo: null, fio: 0, escolha: null, tempoLivre: false, enganos: 0, movel: 0, dobra: 0, agiu: false }); for (const i of ['fim', 'passar']) $(i).hidden = true; $('ajuda').hidden = false;
    cena.corte.u.uAcesa.value = -1; cena.corte.u.uViva.value.fill(1); cena.dobrado.malha.visible = false; cena.modelo.visible = false; for (const c of [...cena.dobradas]) c.visible = false;
}
function montarRio(novo = true) {
    limpar(); if (novo) bolo.limpar(); cena.rio.visible = cena.areia.visible = true; cena.bloco.visible = cena.tunel.visible = cena.fundo.visible = false; seca = 0; meiaAreia = false; cobre = null;
    cena.areia.geometry.setDrawRange(0, Infinity); for (const m of [cena.matAreia, cena.matPedra]) { m.uniforms.uNivel.value = -0.12; m.uniforms.uPedra.value = 0; } for (const o of cena.cuias) Object.assign(o, { solto: false, dedo: null, auto: 0, d: null }); ver('rio', true);
    for (const o of cena.coisas) { const tem = bolo.coisas.find(c => c.tipo === o.tipo); Object.assign(o, { usada: !!tem, solto: !!tem, queda: tem ? { fim: true } : null, dedo: null, dono: tem }); cena.rio.add(o); o.visible = true; o.u.uPedra.value = 0; o.u.uAlfa.value = 1; o.u.uAceso.value = 0; o.renderOrder = 4; o.scale.setScalar(tem ? 1 : o.tam); if (tem) { o.position.set(tem.x, bolo.alturaDe(tem) + 0.06, -0.12); o.rotation.set(-1.25, 0, 0.1); } else { o.position.copy(o.casa); o.quaternion.copy(cam.quaternion); } }
    bolo.mexeu = 1;
}
/* O bloco de frente. aberto: já cortado */
function montarBloco(aberto = false) {
    limpar(); cena.rio.visible = cena.tunel.visible = false; cena.bloco.visible = cena.fundo.visible = true; meiaAreia = true; for (const m of [cena.matAreia, cena.matPedra]) { m.uniforms.uNivel.value = -9; m.uniforms.uPedra.value = 1; } cena.areia.geometry.setDrawRange(0, (NZ - 1) / 2 * (NX - 1) * 6);
    for (const o of cena.coisas) { o.visible = false; if (o.dono) { cena.bloco.add(o); o.rotation.set(0, 0, 0); o.scale.setScalar(1); o.u.uPedra.value = 1; o.u.uFundo.value = 0; o.sombra.visible = false; const c = bolo.camadas[o.dono.depois] || bolo.camadas[o.dono.depois - 1]; if (c) o.u.uTinta.value.set(CORES[c.mat]); } }
    estado.T = estado.alvoT = bolo.fim; cena.eixo.rotation.x = 0; cena.eixo.position.set(0, -ALTO, 0.02); cena.eixo.visible = !aberto; cena.fio.visible = !aberto; cena.fio.position.y = 0.16; ver(aberto ? 'corte' : 'pedra', true); mostrarTempo(); abrir(aberto);
}
function abrir(sim) { cena.corte.malha.visible = cena.nas.visible = cena.areia.visible = cena.lados.visible = sim; for (const o of cena.coisas) if (o.dono) o.visible = sim; cena.verso.por(bolo.corte(), bolo.camadas.map(c => c.mat)); }
/* Põe o corte, a areia e as coisas no momento T */
function mostrarTempo() {
    const T = estado.T, f = bolo.em(T); cena.corte.por(bolo.corte(T), bolo.camadas.map(c => c.mat)); let u = 0; f.camadas.forEach((v, k) => { if (v > 0.02) u = k; }); cena.matAreia.uniforms.uA.value = cena.matAreia.uniforms.uB.value = bolo.camadas[u] ? cena.indice(bolo.camadas[u].mat) : 6; porAreia(cena, bolo.alturas(T), null);
    for (const o of cena.coisas) if (o.dono && meiaAreia) { const v = f.coisas[bolo.coisas.indexOf(o.dono)]; o.position.set(o.dono.x, bolo.alturaDe(o.dono, f.camadas) + o.a * 0.47 + (1 - v) * 1.1, 0.02); o.u.uAlfa.value = v; }
}

/* ---------- 1 a 3. O rio, as coisas e o tempo que aperta ---------- */
const centro = () => V(0, 0, 0.1), casaDe = (o) => () => o.casa;
const chama = (o) => { mao(vaiAte(casaDe(o), centro)); maoAte.o = o; };
/* Quem ajuda escolhe uma areia diferente da última; de vez em quando, uma coisa */
function proximo(receita = null) {
    if (ocupado() || !estado.pega) return; const c = bolo.camadas[bolo.camadas.length - 1], ultima = c ? c.mat : null; let o;
    if (receita) { const n = receita[bolo.receita.length]; o = cena.cuias.find(c => c.mat === n) || cena.coisas.find(c => c.tipo === n); if (!o) return; }
    else o = ultima && bolo.coisas.length < bolo.camadas.length && cena.coisas.find(c => !c.usada) || um(cena.cuias.filter(c => c.mat !== ultima)); sozinha(o);
}
/* A criança aperta o bolo `n` vezes; a água sai, e tudo endurece */
async function apertar(vivo, n, nomes = []) {
    estado.aperta = n; estado.apertou = 0; mao(aperta(centro)); auto = () => apertao();
    for (let k = 0; k < n; k++) { if (!await ate(() => estado.apertou > k && !ocupado(), vivo)) return false; estado.pega = false; if (nomes[k]) { await dizer(nomes[k]); if (!vivo()) return false; } else await espera(0.5); if (k < n - 1) mao(aperta(centro)); }
    estado.aperta = 0; auto = null; mao(null); return vivo();
}
function apertao() {
    if (!estado.aperta || ocupado() || estado.apertando) return; const total = estado.aperta; if (estado.apertou >= total) return; estado.apertando = true; estado.pega = false; const de = seca, para = (estado.apertou + 1) / total, f0 = Math.pow(0.86, 1 / total); som('tum', 0.6); palco.tremor = 0.5; if (navigator.vibrate) try { navigator.vibrate(40); } catch { /* sem vibração */ } anel(0, 0, 1.4); let u0 = 0;
    animar(0.7, u => { bolo.apertar(Math.pow(f0, u - u0)); u0 = u; seca = de + (para - de) * u; }).then(() => { estado.apertando = false; estado.apertou++; });
}
async function rio() {
    montarRio(); const vivo = novaCena(), [c0, , c2] = cena.cuias; estado.fase = 'rio'; estado.pega = true; estado.agiu = false; auto = () => proximo(); chama(c0);
    if (!await falasOu(vivo, () => estado.agiu, 'convite', 'faz', 'areia')) return; if (!await ate(() => bolo.grossas >= 1 && !ocupado(), vivo)) return;
    if (!bolo.coisas.length) { chama(cena.coisas[1]); await falasOu(vivo, () => bolo.coisas.length, 'bicho'); } if (!await ate(() => bolo.coisas.length, vivo)) return;
    const c = bolo.coisas[0], coberta = () => bolo.topo(c.x) > bolo.alturaDe(c) + 0.2; if (!coberta()) { chama(bolo.camadas[0].mat === 'lama' ? c0 : c2); dizer('cobre'); } if (!await ate(() => coberta() && !ocupado(), vivo)) return;
    mao(null); if (!await falasOu(vivo, () => false, 'sumiu')) return; const basta = () => encheu() || bolo.grossas >= 4 && bolo.coisas.length >= 2;
    if (!basta()) { chama(cena.coisas.find(o => !o.usada) || c0); dizer('mais'); if (!await ate(() => basta() && !ocupado(), vivo)) return; }
    estado.aperta = 3; dizer('cheio'); if (!await apertar(vivo, 3, ['tempo1', 'tempo2', 'tempo3'])) return; await falas(vivo, 'pedra'); if (vivo()) corte();
}

/* ---------- 4. O corte ---------- */
/* A criança puxa o fio até embaixo; a fatia tomba e mostra o que tem dentro */
async function cortar(vivo, fala) {
    estado.fio = 0; estado.modo = 'fio'; if (fala) dizer(fala); mao(vaiAte(() => V(META - 0.4, 0.1, 1), () => V(META - 0.4, -ALTO + 0.4, 1))); auto = () => { auto = null; const de = estado.fio; animar(1.6, u => { estado.fio = Math.max(estado.fio, de + (1 - de) * u); }, vivo); };
    if (!await ate(() => estado.fio >= 0.985, vivo)) return false; estado.modo = null; auto = null; mao(null); toque = null; estado.fio = 1; cena.fio.visible = false; Voz.calar(); som('abre', 0.5); await espera(0.35); if (!vivo()) return false;
    abrir(true); ver('corte'); queda = { a: 0, v: 0.25 }; if (!await ate(() => !queda, vivo)) return false; clarao = 0.5; await espera(0.35); return vivo();
}
async function corte() {
    const vivo = novaCena(); await veu(() => { montarBloco(); estado.fase = 'corte'; }); if (!vivo()) return; if (!await cortar(vivo, 'corta')) return;
    if (!await falas(vivo, 'uau', 'tioBolo')) return; palpite();
}

/* ---------- 5. Qual chegou primeiro? O tempo volta ---------- */
const camadas = () => bolo.camadas.map((c, k) => k).filter(k => bolo.media(bolo.camadas[k]) > 0.05);
const meio = (k) => { const l = bolo.corte(), i = (NX - 1) / 2; return V(0, (l[k][i] + l[k + 1][i]) / 2, 0.05); };
/* Leva o tempo até T, sozinho */
const levarTempo = (T, seg, vivo) => { const de = estado.alvoT; return animar(seg, u => { estado.alvoT = de + (T - de) * u; }, vivo).then(ok => ok && ate(() => Math.abs(estado.T - T) < 0.02, vivo)); };
async function palpite() {
    const vivo = novaCena(), l = camadas(); estado.fase = 'palpite'; estado.modo = 'tocar'; estado.escolha = null; dizer('pergunta'); let k = 0; mao((t) => { k = l[l.length - 1 - Math.floor(t * 0.7) % l.length]; return naTela(meio(k)); });
    auto = () => { auto = null; estado.escolha = l[0]; }; if (!await ate(() => estado.escolha !== null, vivo)) return;
    estado.modo = null; mao(null); som('toc', 0.5); cena.corte.u.uAcesa.value = estado.escolha; await espera(0.6); if (!vivo()) return; estado.modo = 'tempo'; estado.piso = 1; dizer('volte'); const puxa = () => vaiAte(() => V(0.6, -1.8, 0.1), () => V(0.6, -0.2, 0.1)); mao(puxa());
    auto = () => { auto = null; levarTempo(1, 0.5 * bolo.fim, vivo); }; const t0 = relogio; let disse = false; if (!await ate(() => { if (!disse && estado.T < bolo.fim - 1.2 && estado.T > 1.5 && relogio - t0 > 9 && !toque) { disse = true; dizer('volteMais'); mao(puxa()); } return estado.T < 1.04; }, vivo)) return;
    estado.modo = null; auto = null; mao(null); toque = null; await levarTempo(1, 0.2, vivo); if (!vivo()) return; const certo = estado.escolha === 0; cena.corte.u.uAcesa.value = 0; clarao = 0.7; som('tlim', 0.5); await falas(vivo, certo ? 'certo' : 'surpresa'); if (!vivo()) return;
    estado.palpite = certo; estado.modo = 'tempo'; await levarTempo(bolo.fim, 0.45 * bolo.fim, vivo); if (!vivo()) return; if (!await falas(vivo, 'livro')) return; await espera(0.5); if (vivo()) parede();
}

/* ---------- 6. A parede do túnel ---------- */
const FINAL = ACHADOS.map(a => a.y - ACHADOS[0].y);
function montarTunel() {
    limpar(); cena.rio.visible = cena.bloco.visible = cena.areia.visible = false; cena.tunel.visible = cena.fundo.visible = true; for (const o of cena.coisas) o.visible = false; cena.tunel.position.y = -FINAL[2] / 2; estado.desloc = [0, 0, 0]; cena.inteira.u.uAlfa.value = 0; cena.inteira.malha.visible = false; cena.inteira.u.uAcesa.value = -1;
    cena.pedacos.forEach((o, n) => { o.corte.u.uAcesa.value = o.corte.u.uAcesa2.value = -1; o.corte.u.uLuz.value = n === 2 ? 0.45 : 1; o.trio.visible = o.atras.visible = true; o.trio.position.set(0.35, -0.6, 0.24); o.trio.material.opacity = 1; o.achado.u.uAceso.value = 0; }); for (const p of cena.pontos) p.visible = false; ver('tunel', true);
}
async function juntar(vivo, n) {
    estado.movel = n; const o = cena.pedacos[n]; mao(vaiAte(() => V(o.x0, cena.tunel.position.y + estado.desloc[n], 0.1), () => V(o.x0, cena.tunel.position.y + FINAL[n], 0.1), 0.35)); auto = () => { auto = null; const de = estado.desloc[n]; animar(1.4, u => { estado.desloc[n] = de + (FINAL[n] - de) * u; }, vivo); };
    if (!await ate(() => { const c = Math.abs(estado.desloc[n] - FINAL[n]) < (toque ? 0.05 : 0.13); if (estado.enganos >= 2) { const i = PAREDE.findIndex((c, k) => k > ACHADOS[n - 1].i && c.mat === 'branca'); cena.pedacos[n - 1].corte.u.uAcesa.value = o.corte.u.uAcesa.value = i; } return c; }, vivo)) return false;
    estado.movel = 0; auto = null; mao(null); toque = null; estado.enganos = 0; const de = estado.desloc[n]; await animar(0.15, u => { estado.desloc[n] = de + (FINAL[n] - de) * u; }, vivo); estado.desloc[n] = FINAL[n]; som('toc', 0.7); som('tlim', 0.35); clarao = 0.6; palco.tremor = 0.2; for (const p of cena.pedacos) p.corte.u.uAcesa.value = -1; return vivo();
}
async function parede() {
    const vivo = novaCena(); await veu(() => { montarTunel(); estado.fase = 'parede'; }); if (!vivo()) return; const p = cena.pedacos; dizer('achados'); for (let n = 0; n < 3; n++) { p[n].achado.u.uAceso.value = 1; som('toc', 0.3); await espera(1.5); if (!vivo()) return; } if (!await calma(vivo)) return; for (const o of p) o.achado.u.uAceso.value = 0;
    dizer('emenda'); if (!await juntar(vivo, 1)) return; animar(0.6, u => { p[2].corte.u.uLuz.value = 0.45 + 0.55 * u; }, vivo); dizer('combinou'); if (!await juntar(vivo, 2)) return; $('ajuda').hidden = true;
    cena.inteira.malha.visible = true; animar(1.6, u => { cena.inteira.u.uAlfa.value = u; if (u > 0.9) for (const o of p) o.atras.visible = false; }, vivo); if (!await falas(vivo, 'tioDesce', 'olhe')) return;
    // os bonequinhos sobem pelo caminho, de achado em achado
    const y0 = cena.tunel.position.y, em = (u) => { const a = Math.min(1.999, u * 2), k = Math.floor(a), f = a - k; return V((k - 1 + f) * LARGO + 0.35, FINAL[k] + (FINAL[k + 1] - FINAL[k]) * f - 0.6, 0.26); }; for (const n of [1, 2]) p[n].trio.visible = false; const t = p[0].trio; cena.tunel.attach(t);
    await animar(4.2, u => { t.position.copy(em(u)); t.position.y += Math.abs(Math.sin(u * 34)) * 0.06; cena.pontos.forEach((o, k) => { const v = k / (cena.pontos.length - 1); o.visible = u >= v; o.position.copy(em(v)).add(V(0, -0.05, -0.03)); }); p.forEach((o, n) => { o.achado.u.uAceso.value = u >= n / 2 - 0.02 ? 1 : 0; }); }, vivo); if (!vivo()) { p[0].add(t); return; }
    som('tlim', 0.5); clarao = 0.5; dizer('velho'); for (let n = 0; n < 3; n++) { for (const o of [...p.map(k => k.corte), cena.inteira]) o.u.uAcesa.value = ACHADOS[n].i; som('toc', 0.4); await espera(1.25); if (!vivo()) { p[0].add(t); return; } } await calma(vivo); for (const o of [...p.map(k => k.corte), cena.inteira]) o.u.uAcesa.value = -1;
    const ok = await falas(vivo, 'subindo', 'hansSobe', 'contar'); p[0].add(t); if (!ok) return; t.position.set(0.35 + 2 * LARGO, FINAL[2] - 0.6, 0.26); fim(true);
}

/* ---------- Jogar de novo ---------- */
const MATS = ['amarela', 'vermelha', 'lama', 'branca'], embaralha = (l) => l.map(v => [sorte(), v]).sort((a, b) => a[0] - b[0]).map(v => v[1]);
/* Degrau 1: a fatia pronta. Ler de baixo para cima e despejar na ordem */
function sortearReceita() { const m = embaralha(MATS), c = embaralha(Object.keys(COISAS)); nivel++; if (nivel === 1) return [m[0], c[0], m[1], m[2]]; const r = [m[0], c[0], m[1], c[1], m[2], m[sorte() < 0.5 ? 0 : 3]]; return r; }
async function igual() {
    const vivo = novaCena(), receita = estado.receita = sortearReceita(), mats = receita.filter(r => MATS.includes(r)).length, pronto = assar(receita, 1.6 / mats, sorte); let disse = false; estado.certos = 0; montarModelo(pronto);
    await veu(() => { montarRio(); cena.modelo.visible = true; estado.fase = 'igual'; estado.pega = true; }); if (!vivo()) return; dizer('igual');
    for (;;) {
        auto = () => { if (bolo.receita.length < receita.length) proximo(receita); else apertao(); }; estado.apertou = 0; estado.aperta = 0;
        if (!await ate(() => { const n = bolo.grossas; if (n >= Math.min(2, mats)) estado.aperta = 1; if ((n >= mats || encheu()) && !ocupado() && !disse && !Voz.falando) { disse = true; dizer('pronto'); mao(aperta(centro)); } return estado.apertou > 0; }, vivo)) return;
        estado.pega = false; estado.aperta = 0; mao(null); auto = null; await espera(0.3); const n = iguaisAte(bolo.receita, receita), certo = n === receita.length && n === bolo.receita.length;
        await veu(() => { montarBloco(); estado.fase = 'igual-corte'; cena.modelo.visible = true; porModeloNoBloco(); }); if (!vivo()) return; if (!await cortar(vivo)) return;
        if (certo) { estado.certos++; som('tlim', 0.5); clarao = 0.8; if (await falas(vivo, 'igualSim')) fim(false); return; }
        estado.enganos++; const k = bolo.valem[n] ?? bolo.fim, e = bolo.eventos[k]; if (e && e.que === 'camada') cena.corte.u.uAcesa.value = e.i; dizer('igualNao'); await espera(1.6); if (!vivo()) return; if (k < bolo.fim) await levarTempo(k, 0.9 * (bolo.fim - k) + 0.6, vivo); if (!await calma(vivo)) return; await espera(0.5); if (!vivo()) return;
        await veu(() => { for (const o of cena.coisas) if (o.dono && bolo.coisas.indexOf(o.dono) >= bolo.eventos.slice(0, k).filter(e => e.que === 'coisa').length) o.dono = null; bolo.cortarTempo(k); montarRio(false); cena.modelo.visible = true; estado.fase = 'igual'; estado.pega = true; }); if (!vivo()) return; disse = false;
    }
}
function montarModelo(b) { const m = cena.modelo; for (const c of m.coisas) { m.remove(c); c.geometry.dispose(); c.material.dispose(); } m.corte.por(b.corte(), b.camadas.map(c => c.mat)); m.coisas = b.coisas.map(c => { const o = coisa(cena.tx[c.tipo], c.tipo); o.position.set(c.x, b.alturaDe(c) + o.a * 0.47 + 1, 0.02); o.u.uPedra.value = 1; o.u.uTinta.value.set(CORES[(b.camadas[c.depois] || b.camadas[0]).mat]); m.add(o); return o; }); }
function porModeloNoBloco() { const p = tocar(palco.w / 2, palco.emPe ? palco.h * 0.17 : 84, V(0, 0, 1), -1, cam); cena.modelo.position.copy(p); cena.modelo.quaternion.identity(); cena.modelo.scale.setScalar(palco.emPe ? 0.5 : 0.3); }

/* Degrau 2: o bolo dobrado. A altura engana; a listra, não */
async function dobra() {
    const vivo = novaCena(); estado.certos = 0; const ordem = nivel % 2 ? [0, 2, 1] : [0, 1, 2]; nivel++;
    for (let k = 0; k < 3; k++) {
        const r = RODADAS[ordem[k]], tipos = embaralha(Object.keys(COISAS)), lado = sorte() < 0.5 ? 1 : -1, d = { a: r.d.a, k: r.d.k, fi: r.d.fi * lado, b: r.d.b * lado }, cs = [{ ...r.velho, x: r.velho.x * lado }, { ...r.novo, x: r.novo.x * lado }];
        await veu(() => { montarBloco(true); estado.fase = 'dobra'; cena.corte.malha.visible = cena.nas.visible = cena.areia.visible = cena.lados.visible = cena.eixo.visible = cena.fio.visible = false; for (const o of cena.coisas) o.visible = false; ver('dobra', true); cena.dobrado.malha.visible = true; cena.dobrado.por(linhasRetas(5), embaralha(MATS).concat('carvao')); cena.dobrado.u.uDobra.value.set(d.a, d.k, d.fi, d.b); estado.dois = cs.map((c, i) => { const o = cena.dobradas[Object.keys(COISAS).indexOf(tipos[i])]; o.visible = true; o.lugar = c; o.curva = d; o.u.uAceso.value = 0; o.u.uTinta.value.set('#a08a70'); return o; }); estado.dobra = 0; }); if (!vivo()) return;
        estado.modo = 'dobrar'; if (!k) dizer('empurre'); const lados = lado; mao(vaiAte(() => V(lados * 2.6, -0.7, 0.1), () => V(lados * 0.9, -0.7, 0.1))); auto = () => { auto = null; animar(1.5, u => { estado.dobra = Math.max(estado.dobra, u); }, vivo); }; if (!await ate(() => estado.dobra >= 0.99, vivo)) return;
        estado.dobra = 1; estado.modo = 'qual'; som('tum', 0.5); palco.tremor = 0.4; auto = () => { auto = null; estado.escolha = 0; }; estado.escolha = null; for (const o of estado.dois) o.u.uAceso.value = 0.6; if (!k) dizer('qual'); mao((t) => { const o = estado.dois[Math.floor(t * 0.8) % 2]; return naTela(o.getWorldPosition(V(0, 0, 0))); });
        if (!await ate(() => estado.escolha !== null, vivo)) return; estado.modo = null; auto = null; mao(null); som('toc', 0.5); const certo = estado.escolha === 0; estado.dois.forEach((o, i) => { o.u.uAceso.value = i === estado.escolha ? 1 : 0; }); await espera(0.7); if (!vivo()) return;
        await animar(1.8, u => { estado.dobra = 1 - u; }, vivo); if (!vivo()) return; estado.dois.forEach((o, i) => { o.u.uAceso.value = i ? 0 : 1; }); cena.dobrado.u.uAcesa.value = cs[0].i; som('tlim', 0.4); clarao = 0.5; if (certo) estado.certos++; await falas(vivo, certo ? 'dobraSim' : 'dobraNao'); if (!vivo()) return; await espera(0.7); if (!vivo()) return; cena.dobrado.u.uAcesa.value = -1;
    }
    fim(false);
}

/* Degrau 3: o bolo secreto. Quem recebe corta e diz a ordem */
async function secreto() {
    const vivo = novaCena(); await veu(() => { montarRio(); estado.fase = 'secreto'; estado.pega = true; }); if (!vivo()) return; dizer('secreto'); let disse = false; auto = () => bolo.grossas < 4 && !encheu() ? proximo() : apertao(); estado.apertou = 0;
    if (!await ate(() => { if (bolo.grossas >= 2) estado.aperta = 1; if ((bolo.grossas >= 4 || encheu()) && !disse && !ocupado() && !Voz.falando) { disse = true; dizer('pronto'); mao(aperta(centro)); } return estado.apertou > 0; }, vivo)) return;
    estado.pega = false; estado.aperta = 0; auto = null; mao(null); $('passar').hidden = false; dizer('passe'); let pegou = false; $('peguei').onclick = () => { pegou = true; }; montarBloco(); $('passar').hidden = false; estado.fase = 'passar'; if (!await ate(() => pegou, vivo)) return; $('passar').hidden = true; estado.fase = 'ordem-corte'; if (!await cortar(vivo, 'corta')) return;
    const l = camadas(), viva = cena.corte.u.uViva.value; estado.fase = 'ordem'; estado.modo = 'tocar'; estado.faltam = [...l]; estado.escolha = null; viva.fill(0); clarao = 0.4; dizer('ordem'); auto = () => { estado.escolha = estado.faltam[0]; }; mao(null);
    while (estado.faltam.length) {
        if (!await ate(() => estado.escolha !== null, vivo)) return; const e = estado.escolha, certo = estado.faltam[0]; estado.escolha = null;   // um toque rápido, durante a animação, fica guardado
        if (!estado.faltam.includes(e)) continue; if (e === certo) { estado.faltam.shift(); som('toc', 0.6); clarao = 0.25; const v = e; await animar(0.35, u => { viva[v] = u; }, vivo); if (!vivo()) return; continue; }
        estado.enganos++; cena.corte.u.uAcesa.value = estado.faltam[Math.max(0, estado.faltam.indexOf(e) - 1)]; dizer('embaixo'); const t0 = relogio; if (!await ate(() => estado.escolha !== null || relogio - t0 > (RAPIDO ? 0.1 : 1.6), vivo)) return; cena.corte.u.uAcesa.value = -1;
    }
    estado.modo = null; auto = null; await levarTempo(0, 1, vivo); if (!vivo()) return; await levarTempo(bolo.fim, 0.45 * bolo.fim, vivo); if (!vivo()) return; som('tlim', 0.5); clarao = 0.7; if (await falas(vivo, 'ordemFim')) fim(false);
}
function fim(historia) { novaCena(); estado.fase = 'fim'; estado.modo = null; estado.pega = false; $('ajuda').hidden = true; $('fim').hidden = false; if (historia) avisar('feito'); const o = [...ritmo].sort((a, b) => a - b); if (o.length) $('ritmo').textContent = `teste: ${o[o.length >> 1]} quadros por segundo; no pior momento, ${o[Math.floor(o.length * 0.05)]}; nitidez ${palco.nivel}`; }

/* ---------- Toques ---------- */
const avisar = (o) => { if (parent !== window) parent.postMessage({ laboratorio: 'camadas', acao: o }, location.origin); };
const noChao = (x, y, h = 0) => tocar(x, y, V(0, 1, 0), -h), noCorte = (x, y) => tocar(x, y, V(0, 0, 1), 0);
function perto(x, y) { let m = null; for (const o of [...cena.cuias, ...cena.coisas]) { if (o.usada || o.auto) continue; const [a, b] = naTela(o.position), d = Math.hypot(a - x, (b - y) * 0.9); if (d < 92 && (!m || d < m.d)) m = { o, d }; } return m && m.o; }
function ligarToques() {
    const tela = $('tela');
    tela.addEventListener('pointerdown', (e) => {
        if (toque) return; const x = e.clientX, y = e.clientY, novo = (que, mais = {}) => { toque = { id: e.pointerId, que, x, y, x0: x, y0: y, ...mais }; }; if (maoAte) maoAte.desde = performance.now(); try { tela.setPointerCapture(e.pointerId); } catch { /* toque simulado */ }
        if (estado.pega) { const o = perto(x, y); if (o) { if (o.monte) pegarCuia(o); else { o.solto = true; mao(null); som('toc', 0.3); } o.dedo = noChao(x, y - 36, 0.8); return novo('leva', { o }); } }
        if (estado.aperta && naAgua(noChao(x, y))) { novo('aperta'); return apertao(); }
        if (estado.pega && naAgua(noChao(x, y))) { const p = noChao(x, y, -0.1); anel(p.x, p.z, 0.9); return novo('agua'); }
        if (estado.modo === 'fio') return novo('fio', { v: estado.fio }); if (estado.modo === 'tempo') return novo('tempo', { v: estado.alvoT }); if (estado.modo === 'dobrar') return novo('dobrar', { v: estado.dobra });
        if (estado.modo === 'tocar') { const p = noCorte(x, y); if (p) { const k = bolo.camadaEm(p.x, Math.min(p.y, bolo.topo(p.x) - 0.01)); if (k !== null && k >= 0 && Math.abs(p.x) < LX && p.y < 0.3) estado.escolha = k; } return novo('tocou'); }
        if (estado.modo === 'qual') { estado.dois.forEach((o, i) => { const [a, b] = naTela(o.getWorldPosition(V(0, 0, 0))); if (Math.hypot(a - x, b - y) < 80) estado.escolha = i; }); return novo('tocou'); }
        if (estado.movel) { const p = noCorte(x, y); if (p && Math.abs(p.x - cena.pedacos[estado.movel].x0) < LARGO * 0.75) return novo('pedaco', { v: estado.desloc[estado.movel], py: p.y }); }
    });
    tela.addEventListener('pointermove', (e) => {
        if (!toque || e.pointerId !== toque.id) return; const x = toque.x = e.clientX, y = toque.y = e.clientY, t = toque, dy = y - t.y0, dx = x - t.x0; if (Math.hypot(dx, dy) > 14) t.andou = true;
        if (t.que === 'leva') t.o.dedo = noChao(x, y - 36, 0.8);
        else if (t.que === 'agua') { if (relogio - onda > 0.12) { const p = noChao(x, y, -0.1); if (naAgua(p)) anel(p.x, p.z, 0.6); onda = relogio; } }
        else if (t.que === 'fio' && estado.modo === 'fio') { const p = Math.max(0, t.v + dy / (palco.h * 0.26)); if (p > estado.fio) estado.fio = Math.min(1, p); }
        else if (t.que === 'tempo' && estado.modo === 'tempo') estado.alvoT = Math.max(1, Math.min(bolo.fim, t.v + dy / (palco.h * 0.07)));
        else if (t.que === 'dobrar' && estado.modo === 'dobrar') estado.dobra = Math.max(estado.dobra, Math.min(1, t.v + Math.abs(dx) / Math.min(340, palco.w * 0.32)));
        else if (t.que === 'pedaco' && estado.movel) { const p = noCorte(x, y); estado.desloc[estado.movel] = Math.max(-0.4, Math.min(3.1, t.v + p.y - t.py)); }
    });
    const solto = (e) => {
        if (!toque || e.pointerId !== toque.id) return; const t = toque; toque = null; if (maoAte) maoAte.desde = performance.now(); if (t.que === 'pedaco' && estado.movel && Math.abs(estado.desloc[estado.movel] - FINAL[estado.movel]) >= 0.13) { estado.enganos++; som('tof', 0.3); }
        if (t.que !== 'leva') return; const o = t.o; if (!t.andou && e.type === 'pointerup') return sozinha(o); if (o.monte) { o.solto = false; o.dedo = null; } else { const p = o.dedo; o.dedo = null; if (naAgua(p) && estado.pega) soltarCoisa(o, p.x); else o.solto = false; }
    };
    tela.addEventListener('pointerup', solto); tela.addEventListener('pointercancel', solto); addEventListener('contextmenu', (e) => e.preventDefault());
    for (const b of document.querySelectorAll('[data-jogo]')) b.onclick = () => ({ igual, dobra, secreto })[b.dataset.jogo]();
    $('ajuda').onclick = () => { if (auto) auto(); };
    $('repetir').onclick = () => { if (falaAtual && !Voz.falando) { falante = falaAtual[0]; Voz.repetir(falante === 'hans' ? 'tio' : falante, falaAtual[1]); } };
    $('voz').onclick = () => { const l = Voz.alternar(); $('voz').textContent = l ? '🔊' : '🔇'; $('voz').setAttribute('aria-pressed', String(l)); };
    $('sair').onclick = () => { Voz.calar(); rumor(9, false); if (parent !== window) avisar('sair'); else location.href = '../../parte-2.html'; };
    $('seguir').onclick = () => { Voz.calar(); if (parent !== window) avisar('seguir'); else location.href = '../../parte-2.html'; };
}

/* ---------- A cada quadro ---------- */
const ritmo = [];
function quadro(dt, t) {
    relogio = t; const c = cena, pulso = Math.sin(t * 5); clarao = Math.max(0, clarao - dt * 1.3);
    if (c.rio.visible) {
        const corre = moverCuias(dt); rumor(dt, corre || graos.length > 20); moverCoisas(dt); moverGraos(dt); alisa = corre ? 0 : Math.min(1, alisa + dt * 1.4); if (graos.length || alisa < 1 || bolo.mexeu) bolo.assentar(graos.length > 6 ? 0.1 : alisa, graos.length > 6 ? Math.max(2, Math.min(10, Math.ceil(dt * 160))) : 1);
        if (bolo.mexeu) { bolo.mexeu = 0; const l = bolo.camadas, u = l[l.length - 1]; if (u) { c.matAreia.uniforms.uB.value = c.indice(u.mat); c.matAreia.uniforms.uA.value = l.length > 1 ? c.indice(l[l.length - 2].mat) : 6; } porAreia(c, bolo.alt, u ? u.t : null); for (const o of c.coisas) if (o.dono && o.queda && o.queda.fim) { const y = bolo.alturaDe(o.dono), s = bolo.topo(o.dono.x) - y; o.position.y = y + 0.06; o.visible = s < 0.24; } }
        const nv = -0.12 - seca * 1.9; c.agua.position.y = nv; c.uAgua.uAlfa.value = 1 - seca; for (const m of [c.matAreia, c.matPedra]) { m.uniforms.uNivel.value = nv; m.uniforms.uPedra.value = seca; m.uniforms.uT.value = t; } c.uAgua.uT.value = t;
    } else {
        rumor(dt, false);
        if (graos.length || c.graos.visible) moverGraos(dt);
        const antes = estado.T; estado.T += (estado.alvoT - estado.T) * (1 - Math.exp(-dt * (RAPIDO ? 30 : 9))); if (Math.abs(estado.T - antes) > 0.0008 && c.corte.malha.visible) { mostrarTempo(); const e = bolo.eventos[Math.min(bolo.fim - 1, Math.floor(estado.T))]; if (e && e.que === 'camada') { const y = bolo.corte(estado.T)[e.i + 1][(NX - 1) / 2]; for (let k = 0; k < Math.min(5, Math.abs(estado.T - antes) * 60); k++) graoDoTempo(bolo.camadas[e.i].mat, y, estado.T < antes); } }
        c.fio.position.y = 0.16 - estado.fio * (ALTO + 0.1); c.fio.rotation.z = estado.modo === 'fio' && toque ? Math.sin(t * 40) * 0.004 : 0; c.eixo.position.z = 0.02 + estado.fio * 0.05;
        if (toque && toque.que === 'fio' && estado.fio > 0.02 && pedrisco.length < 34 && Math.random() < 0.5) pedrisco.push({ x: (Math.random() < 0.5 ? -1 : 1) * (META - Math.random() * 0.2), y: c.fio.position.y, z: 0.5 * Math.random(), v: 0.4, vx: (Math.random() - 0.5) });
        if (queda) { queda.v += dt * (RAPIDO ? 60 : 3.1) * (0.35 + Math.sin(queda.a)); queda.a += queda.v * dt; if (queda.a > 1.5) { queda.a = 1.5; if (!queda.bateu) { queda.bateu = true; som('tum', 0.8); som('tof', 0.6); palco.tremor = 1; clarao = 0.4; if (navigator.vibrate) try { navigator.vibrate(60); } catch { /* sem vibração */ } for (let k = 0; k < 30; k++) pedrisco.push({ x: (Math.random() * 2 - 1) * 2.8, y: -ALTO + 0.1, z: 0.6 + Math.random() * 1.8, v: 1 + Math.random() * 1.6, vx: (Math.random() - 0.5) * 2 }); queda.t = 0; } queda.t += dt * (RAPIDO ? 8 : 1); } c.eixo.rotation.x = Math.min(1.5, queda.a); if (queda.bateu) c.eixo.position.y = -ALTO - Math.max(0, queda.t - 0.35) * 2.2; if (queda.bateu && queda.t > 0.95) { c.eixo.visible = false; queda = null; } }
        for (const m of pedrisco) { m.v -= 9 * dt; m.y += m.v * dt; m.x += m.vx * dt; } pedrisco = pedrisco.filter(m => m.y > -ALTO - 0.05); c.migalhas.count = pedrisco.length; pedrisco.forEach((m, i) => { matriz.makeScale(1, 0.8, 1).setPosition(m.x, m.y, m.z); c.migalhas.setMatrixAt(i, matriz); }); c.migalhas.instanceMatrix.needsUpdate = true;
        if (c.tunel.visible) c.pedacos.forEach((o, n) => { o.position.y = estado.desloc[n]; if (estado.movel === n && !toque) o.position.y += Math.sin(t * 3) * 0.02; o.corte.u.uPulso.value = pulso; o.corte.u.uClarao.value = clarao; }); c.inteira.u.uPulso.value = pulso; c.inteira.u.uClarao.value = clarao;
        if (c.dobrado.malha.visible) { const f = estado.dobra; c.dobrado.u.uF.value = f; c.dobrado.u.uPulso.value = pulso; c.dobrado.u.uClarao.value = clarao; c.dobrado.malha.scale.x = 1 - 0.08 * f; for (const o of estado.dois || []) { o.position.set(o.lugar.x * (1 - 0.08 * f), naDobra(o.curva, o.lugar, f) - 1.7, 0.03); o.rotation.z = Math.atan(inclina(o.curva, o.lugar.x, f)); } }
        c.corte.u.uPulso.value = pulso; c.corte.u.uClarao.value = clarao; c.verso.u.uClarao.value = clarao;
    }
    const [tio] = c.gente; for (const o of c.gente) if (o.visible = o.lugar && !(c.rio.visible && c.modelo.visible)) { const k = 1 - Math.exp(-dt * 5); o.position.lerp(o.meta, k); o.scale.setScalar(o.scale.x + (o.alt - o.scale.x) * k); }
    // ele respira fundo, e fala com o corpo todo quando sonha alto
    const sonha = falante === 'tio' && Voz.falando; tio.figura.scale.set(1, 1 + Math.sin(t * 1.7) * 0.014 + (sonha ? Math.sin(t * 11) * 0.012 : 0), 1); tio.figura.rotation.z = sonha ? Math.sin(t * 4) * 0.02 : 0;
    c.zes.forEach((o, k) => { const u = (t * 0.28 + k / 3) % 1; o.position.set(c.boca[0] * tio.prop + u * 0.22 + Math.sin(u * 9) * 0.03, c.boca[1] + u * 0.5, 0.02); o.scale.setScalar(0.1 + u * 0.13); o.material.opacity = Math.sin(u * Math.PI); });
    moverMao(t);
}

async function comecar() {
    const passo = (f) => { window.arrumando?.(f); return new Promise(r => requestAnimationFrame(() => setTimeout(r))); }; await passo(0.88); await document.fonts.load('600 40px Fredoka').catch(() => {});
    palco = new Palco($('tela'), { nivel: q.has('q') ? Number(q.get('q')) : null }); palco.cena.background = new THREE.Color('#1d140e'); palco.cena.environmentIntensity = 0.3; palco.ceu.intensity = 0.9; palco.sol.intensity = 2.1; palco.sol.position.set(-4, 9, 6); palco.sol.castShadow = false; palco.r.shadowMap.enabled = false; await passo(0.92);
    const imagem = (n) => new Promise((ok, erro) => { const i = new Image(); i.onload = () => ok(i); i.onerror = erro; i.src = `./pintura/${n}.webp`; }), img = {}, tx = {};
    await Promise.all(['chao', 'areias', 'fundo', 'trio', 'tio-dorme', 'hans', ...Object.keys(COISAS)].map(async n => { img[n] = await imagem(n); if (n === 'areias') return; const t = tx[n] = new THREE.Texture(img[n]); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.needsUpdate = true; }));
    const tec = tecidos(img); cena = criarCena(tx, tec); cena.boca = [-0.12, 0.8]; cena.aspecto = img.fundo.width / img.fundo.height; palco.cena.add(cena.g); await passo(0.96);
    palco.aoMedir = () => arrumarTela(true); arrumarTela(true); palco.tique.push(quadro);
    let tinha = alcas(); setInterval(() => { if (alcas() !== tinha) { tinha = alcas(); arrumarTela(true); } if (palco.qps) { ritmo.push(palco.qps); if (ritmo.length > 900) ritmo.shift(); } if (q.get('medir') === '1') { $('medida').hidden = false; $('medida').textContent = `${palco.qps} qps · nível ${palco.nivel} · ${palco.r.info.render.calls} desenhos`; } }, 1000);
    ligarToques(); window.LAB = { estado, palco, cena, bolo, naTela, FINAL, ocupado, cam, V, ajudar: () => auto && auto() };
    const f = q.get('fase'), exemplo = () => { const b = assar(['amarela', 'tatuzinho', 'lama', 'peixe', 'vermelha', 'folha', 'branca'], 0.36, sorteio(3)); Object.assign(bolo, { camadas: b.camadas, coisas: b.coisas, eventos: b.eventos, alt: b.alt }); for (const o of cena.coisas) o.dono = bolo.coisas.find(c => c.tipo === o.tipo); };
    if (f === 'corte') { exemplo(); corte(); } else if (f === 'palpite') { exemplo(); montarBloco(true); palpite(); } else if (f === 'fim') { montarTunel(); fim(false); } else if ({ parede, igual, dobra, secreto }[f]) ({ parede, igual, dobra, secreto })[f](); else rio();
    setTimeout(() => Voz.preparar(), 5000); await passo(0.98); requestAnimationFrame(() => requestAnimationFrame(() => { window.arrumando?.(1); $('abrindo').classList.add('pronto'); setTimeout(() => $('abrindo').remove(), 600); }));
}
comecar().catch((e) => { console.error(e); $('abrindo').innerHTML = '<p>Este aparelho não consegue abrir o laboratório.</p>'; const b = document.createElement('button'); b.textContent = 'Voltar ao livro'; b.onclick = () => parent !== window ? avisar('sair') : history.back(); $('abrindo').append(b); });
