// Laboratório 1 — A mesa das areias. Três tempos: as viagens (o tio colhe as amostras e a criança é a força da
// natureza), as etiquetas que voaram (investigar com lupa e ímã) e a areia do livro (comparar os dois lados).
// Ficha: docs/cadernos/viagem-classico-parte-1.md §7. Testes: ?fase=mesa|viagem|etiquetas|grao&lugar=praia, ?q=0..4, ?rapido=1
import RAPIER from '@dimforge/rapier3d-compat';
import * as THREE from 'three';
import { Palco } from '../nucleo/palco.js';
import { Voz, RAPIDO } from '../nucleo/voz.js';
import { Mundo, VIAGENS } from './graos.js';
import { Lupa } from './lupa.js';
import { criarTio, carregarTio } from './tio.js';
import { lerPixels } from '../nucleo/pintura.js';
import { LUGARES } from './lugares.js';
import { criarMesa, desenharEtiqueta } from './mesa.js';
import { ORDEM, FALAS, NOMES, AREIAS } from './dados.js';
import { Escultura as Escultura_ } from '../nucleo/massinha.js';

const $ = (id) => document.getElementById(id), q = new URLSearchParams(location.search);
const espera = (s) => new Promise(r => setTimeout(r, RAPIDO ? Math.min(60, s * 100) : s * 1000));
const estado = { fase: 'abrindo', lugar: null, vistos: [], aberto: null, certas: [], feito: false };
let palco, mundo, lupa, mesa, tio, tioMesa, tx, lugar = null, cena = 0, toque = null, auto = null, maoAte = null, falaAtual = null, imaLigado = false, luzLigada = false;

/* Sons reais (CC0) que a coleção já tem; ondas e vento ainda não existem */
const sons = {};
for (const s of ['correnteza', 'tchibum', 'pof', 'rolha']) { const a = new Audio(`./som/${s}.mp3`); a.preload = 'auto'; sons[s] = a; }
const som = (s, v = 0.7) => { if (!Voz.ligada) return; const a = sons[s]; a.volume = v; try { a.currentTime = 0; } catch { /* ainda carregando */ } a.play().catch(() => {}); };
const calarSons = () => Object.values(sons).forEach(a => a.pause());

Voz.aoFalar = (quem, texto) => {
    $('fala').hidden = false; $('texto').textContent = texto;
    const i = $('quem'); i.src = `./img/${quem}.webp`; i.alt = quem === 'tio' ? 'Meu tio' : 'Axel';
    i.classList.remove('fala'); void i.offsetWidth; i.classList.add('fala');
    for (const q of [tio, tioMesa]) if (q) q.falar(quem === 'tio');
};
/* Toda espera confere se a cena ainda é a mesma: sair no meio não deixa nada correndo por trás */
const novaCena = () => { const c = ++cena; auto = null; mao(null); return () => c === cena; };
async function dizer(f, vivo) { falaAtual = f; const ok = await Voz.falar(...f); for (const q of [tio, tioMesa]) if (q) q.falar(false); return ok && (!vivo || vivo()); }

/* ---------- Enquadramento: retrato e paisagem ---------- */
const alcas = () => { try { return parent !== window && parent.document.body.classList.contains('barras-auto'); } catch { return false; } };
function arrumarTela() {
    const folga = alcas() ? 40 : 0; document.body.classList.toggle('alcas', !!folga);
    const { w, emPe } = palco, h = palco.h - folga, base = h - 100;
    const comBandeja = estado.fase === 'etiquetas' || estado.fase === 'grao';
    if (emPe) lupa.posicao(w / 2, comBandeja ? h * 0.565 : h * 0.63, Math.min(w * 0.4, h * (comBandeja ? 0.19 : 0.215)));
    else lupa.posicao(w * 0.765, base * 0.53 + 8, Math.min(w * 0.2, base * 0.37));
    if (palco.pintura) {
        const px = emPe ? Math.max(w * 0.82, h * 0.55) : Math.max(w * 0.76, h * 1.02);
        palco.pintura.enquadrar(w, palco.h, px, emPe ? w * 0.5 + px * 0.10 : w / 2, emPe ? px * 0.475 : px * 0.5 - (px - palco.h) * 0.5);
    }
    const poe = (el, x, y) => { el.style.left = `${x}px`; el.style.top = `${y}px`; };
    if (emPe) { poe($('ima'), w * 0.085 + 6, lupa.cy + lupa.raio * 0.98); poe($('lanterna'), w * 0.085 + 6, lupa.cy + lupa.raio * 0.98 - 78); poe($('bandeja'), w / 2, h - 172); poe($('confirma'), w / 2, h - 172); }
    else { poe($('ima'), w - 42, lupa.cy + lupa.raio * 0.42); poe($('lanterna'), w - 42, lupa.cy + lupa.raio * 0.42 - 78); poe($('bandeja'), w * 0.29, base - 34); poe($('confirma'), w * 0.62, base - 34); }
    document.documentElement.style.setProperty('--et', `${Math.min(108, (emPe ? w * 0.94 : w * 0.55) / 5 - 12)}px`);
}
const QUADROS = {
    mesa: (p) => ({ alvo: [0, 0.35, -0.1], dir: [0, 0.52, 1], largura: p.emPe ? 7.6 : 8.6, altura: 4.4, cx: 0.5, cy: p.emPe ? 0.46 : 0.5, rh: 0.86 }),
    lugar: (p) => p.emPe ? { alvo: [0, 0.8, 0], dir: [0.12, 0.42, 1], largura: 8.3, altura: 5.4, cx: 0.5, cy: 0.24, rh: 0.4 }
        : { alvo: [0, 0.75, 0], dir: [0.12, 0.42, 1], largura: 7.2, altura: 5, cx: 0.29, cy: 0.45, rw: 0.62, rh: 0.86 },
    investigar: (p) => p.emPe ? { alvo: [0, 0.75, -0.2], dir: [0, 0.4, 1], largura: 6.9, altura: 3, cx: 0.5, cy: 0.23, rh: 0.36 }
        : { alvo: [0, 0.7, -0.2], dir: [0, 0.42, 1], largura: 6.8, altura: 3, cx: 0.285, cy: 0.4, rw: 0.56, rh: 0.6 }
};
const enquadrar = (n, ja) => palco.enquadrar(QUADROS[n], ja);

/* Mãozinha que mostra o gesto quando ninguém mexe por um tempo */
function mao(gesto) { maoAte = gesto ? { gesto, desde: performance.now() } : null; $('mao').style.opacity = 0; }
function moverMao(t) {
    if (!maoAte || toque || performance.now() - maoAte.desde < 2200) { $('mao').style.opacity = 0; return; }
    const p = maoAte.gesto(t); if (!p) return;
    $('mao').style.opacity = p[2] ?? 1; $('mao').style.transform = `translate(${p[0] - 22}px, ${p[1] - 6}px)`;
}
const gestoVaivem = (t) => [lupa.cx + Math.sin(t * 2.4) * lupa.raio * 0.6, lupa.cy + 10];
const gestoSopro = (t) => { const u = (t * 0.7) % 1; return [lupa.cx + (u * 1.5 - 0.8) * lupa.raio, lupa.cy + 10, u < 0.1 || u > 0.85 ? 0 : 1]; };
const noMundo = (v) => palco.naTela(new THREE.Vector3(...v));

async function veu(cor, troca) {
    $('veu').style.background = cor; $('veu').classList.add('sim'); await espera(0.4);
    troca(); palco.respirar(); await espera(0.12); $('veu').classList.remove('sim');
}

/* ---------- 1. A mesa e as viagens ---------- */
function irParaMesa(ja) {
    if (lugar) { if (lugar.grupo) palco.cena.remove(lugar.grupo); soltar(lugar.grupo || lugar.pintura.cena); lugar = null; tio = null; palco.pintura = null; }
    calarSons();
    mesa.grupo.visible = true; palco.cena.background.set('#2a1a10'); palco.sol.intensity = 2.2;
    lupa.fechar(); mundo.tirarIma(); $('ajuda').hidden = false; $('ima').hidden = $('lanterna').hidden = true; ligarLuz(false);
    enquadrar('mesa', ja);
}
const soltar = (g) => g.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.isInstancedMesh) o.dispose(); if (o.material && o.material !== Escultura_.padrao()) o.material.dispose(); });

async function faseMesa(ja = false) {
    const vivo = novaCena(); estado.fase = 'mesa'; estado.lugar = null; estado.feito = false; arrumarTela(); irParaMesa(ja);
    const faltam = ORDEM.filter(t => !estado.vistos.includes(t));
    if (!faltam.length) return faseEtiquetas();
    auto = () => faseViagem(faltam[0]);
    mao((t) => { const p = mesa.potes[faltam[0]]; const [x, y] = noMundo([p.grupo.position.x, 0.6, p.grupo.position.z]); return [x, y + Math.abs(Math.sin(t * 3)) * 14]; });
    await dizer(!estado.vistos.length ? FALAS.abertura : faltam.length === 1 ? FALAS.ultimoPote : FALAS.outroPote, vivo);
}

async function faseViagem(t) {
    const vivo = novaCena(); estado.fase = 'viagem'; estado.lugar = t; estado.feito = false;
    som('rolha', 0.6); mesa.potes[t].pulo = 1; Voz.calar(); $('ajuda').hidden = true;
    await espera(0.35); if (!vivo()) return;
    const f = FALAS[t], v = VIAGENS[t];
    await veu(AREIAS[t].cores[0], () => {
        if (!vivo()) return;
        mesa.grupo.visible = false;
        lugar = LUGARES[t](tx); tio = criarTio();
        tio.cor(AREIAS[t].pote[0]);
        if (lugar.pintura) { palco.pintura = lugar.pintura; lugar.pintura.pisar(tio.boneco, 0.415, 0.745, 0.55); }
        else {
            const [x, y, z] = lugar.tio; tio.grupo.position.set(x, (lugar.altura ? lugar.altura(x, z) : y) - 0.02, z); tio.grupo.scale.setScalar(2.85); tio.boneco.chao(new THREE.Vector3(0.2, 0, -1), new THREE.Vector3(1, 0, 0));
            lugar.grupo.add(tio.grupo); palco.cena.add(lugar.grupo);
        }
        palco.cena.background.set({ praia: '#8fc4dc', duna: '#a9cfdf', deserto: '#f0c68c', rio: '#b5d3d6', vulcao: '#8e9aa8' }[t]);
        palco.sol.intensity = t === 'vulcao' ? 2.2 : 2.6;
        mundo.novo(); lupa.arrumar({ morro: t === 'duna', agua: t === 'praia' || t === 'rio' ? 1 : t === 'vulcao' ? 0.6 : 0 }); v.iniciar(mundo);
        arrumarTela(); enquadrar('lugar', true); lupa.abrir();
    });
    if (!vivo()) return;
    if (t === 'rio') { sons.correnteza.loop = true; som('correnteza', 0.35); }
    $('ajuda').hidden = false;
    let meio = false;
    const dizendo = dizer(f.chegada, vivo);
    if (t === 'vulcao') {
        mao((k) => { const [x, y] = noMundo([0.9, 1.6, -0.6]); return [x, y + Math.abs(Math.sin(k * 3)) * 16]; });
        auto = () => { auto = null; (async () => { while (vivo() && v.gotas < 3) { tocarVulcao(); await espera(0.7); } })(); };
        while (v.gotas < 3 || v.caindo.length) { await espera(0.1); if (!vivo()) return; }
        mao(null); await dizendo; await dizer(f.meio, vivo); if (!vivo()) return;
        lupa.agua = 0; ligarIma(true); mundo.porIma(0, 1.9); mao(gestoVaivem);
        auto = () => { auto = null; const ini = performance.now(); const anda = () => { if (!vivo() || estado.feito) return; const a = (performance.now() - ini) / 1000; mundo.porIma(Math.sin(a * 2) * 1.6, Math.cos(a * 1.1) * 1.5); requestAnimationFrame(anda); }; anda(); };
        dizer(f.ima, vivo);
    } else {
        mao(t === 'duna' || t === 'rio' ? gestoSopro : gestoVaivem);
        auto = () => { auto = null; (async () => { for (let k = 0; vivo() && !estado.feito && k < 60; k++) { for (let j = 0; j < 12 && vivo() && !estado.feito; j++) { gestoDaViagem((k % 2 && t !== 'duna' && t !== 'rio' ? -1 : 1) * 0.24, 0); await new Promise(requestAnimationFrame); } await espera(0.4); } })(); };
    }
    while (v.progresso(mundo) < 1) {
        await espera(0.1); if (!vivo()) return;
        if (t !== 'vulcao' && !meio && v.progresso(mundo) > 0.45) { meio = true; dizer(f.meio, vivo); }
    }
    estado.feito = true; auto = null; mao(null); $('ajuda').hidden = true;
    if (t === 'duna') lupa.zoom = 1; else if (t !== 'vulcao') { lupa.agua = 0; lupa.lanterna.on = true; passeio = performance.now(); }
    await espera(0.7); if (!vivo()) return;
    if (!await dizer(f.fim, vivo)) return;
    tio.cavar(); await espera(0.9); if (!vivo()) return; som('pof', 0.5);
    if (!await dizer(f.guardar, vivo)) return;
    await espera(0.5); if (!vivo()) return;
    estado.vistos.push(t); mesa.potes[t].visto = true;
    await veu(AREIAS[t].cores[0], () => { if (vivo()) { ligarIma(false); irParaMesa(true); mesa.potes[t].pulo = 1; } });
    if (vivo()) faseMesa();
}
function gestoDaViagem(dx, dz) {
    if (estado.feito || !lugar || estado.lugar === 'vulcao') return;
    VIAGENS[estado.lugar].gesto(mundo, dx, dz); lugar.gesto(dx);
}
function tocarVulcao() { if (estado.lugar === 'vulcao' && VIAGENS.vulcao.toque(mundo)) { lugar.toque(); palco.tremor = 0.5; } }

/* ---------- 2. As etiquetas que voaram ---------- */
const TROCA = ['deserto', 'vulcao', 'praia', 'rio', 'duna'];
async function faseEtiquetas(direto = false) {
    const vivo = novaCena(); estado.fase = 'mesa'; estado.lugar = null; estado.feito = false; estado.certas = []; estado.aberto = null; irParaMesa(direto);
    if (!direto) { $('ajuda').hidden = true; await espera(0.5); if (!vivo()) return; tioMesa.fazer('espirro'); espirrou = relogio + 5; if (!vivo() || !await dizer(FALAS.espirro, vivo)) return; }
    palco.tremor = 1; som('pof', 0.8);
    for (const t of ORDEM) { mesa.potes[t].etiquetado = false; mesa.potes[t].pulo = 1; }
    mesa.embaralhar(TROCA);
    estado.fase = 'etiquetas'; arrumarTela(); enquadrar(palco.emPe ? 'mesa' : 'investigar', direto); $('ajuda').hidden = false;
    setTimeout(() => { if (tioMesa) tioMesa.fazer(null); }, 1500);
    montarBandeja();
    mao((t) => { if (estado.aberto) return null; const p = mesa.potes[TROCA[0]].grupo.position, [x, y] = noMundo([p.x, 0.6, p.z]); return [x, y + Math.abs(Math.sin(t * 3)) * 14]; });
    auto = () => {   // Axel resolve um pote por vez
        const t = estado.aberto && !estado.certas.includes(estado.aberto) ? estado.aberto : TROCA.find(k => !estado.certas.includes(k));
        if (estado.aberto !== t) abrirPote(t); setTimeout(() => { if (vivo()) porEtiqueta(t, t); }, RAPIDO ? 30 : 1400);
    };
    await dizer(FALAS.etiquetas, vivo);
}
function montarBandeja() {
    const b = $('bandeja'); b.replaceChildren(); b.hidden = false;
    for (const t of ORDEM) {
        const e = document.createElement('button'); e.type = 'button'; e.className = 'etiqueta'; e.dataset.tipo = t; e.setAttribute('aria-label', NOMES[t]);
        const i = new Image(); i.src = desenharEtiqueta(t).toDataURL(); i.alt = ''; e.append(i); b.append(e);
        let de = null;
        e.addEventListener('pointerdown', (ev) => { e.setPointerCapture(ev.pointerId); de = [ev.clientX, ev.clientY]; e.classList.add('pega'); e.classList.remove('volta'); });
        e.addEventListener('pointermove', (ev) => { if (de) e.style.transform = `translate(${ev.clientX - de[0]}px, ${ev.clientY - de[1]}px)`; });
        const larga = (ev) => {
            if (!de) return; const andou = Math.hypot(ev.clientX - de[0], ev.clientY - de[1]); de = null; e.classList.remove('pega'); e.classList.add('volta'); e.style.transform = '';
            if (ev.type === 'pointercancel') return;
            // Tocar vale para o pote aberto; arrastar vale para o pote embaixo do dedo, ou para a lupa
            const alvo = andou < 12 || lupa.dentro(ev.clientX, ev.clientY) ? estado.aberto : poteEm(ev.clientX, ev.clientY, 95);
            if (alvo) porEtiqueta(alvo, t);
        };
        e.addEventListener('pointerup', larga); e.addEventListener('pointercancel', larga);
        e.addEventListener('keydown', (ev) => { if ((ev.key === 'Enter' || ev.key === ' ') && estado.aberto) porEtiqueta(estado.aberto, t); });
    }
}
function poteEm(x, y, folga) {
    let m = null;
    for (const t of ORDEM) { const p = mesa.potes[t].grupo.position, [a, b] = noMundo([p.x, 0.65, p.z]), d = Math.hypot(a - x, (b - y) * 0.7); if (d < folga && (!m || d < m.d)) m = { t, d }; }
    return m && m.t;
}
let explicou = false, passeio = 0, espirrou = 0, relogio = 0;
function abrirPote(t) {
    if (estado.aberto === t) return;
    estado.aberto = t; som('rolha', 0.5); mao(null); enquadrar('investigar');
    ligarIma(false); ligarLuz(false); mundo.novo(); $('ima').hidden = $('lanterna').hidden = false;
    if (estado.fase === 'grao') {
        mundo.muro(); lupa.arrumar({ divisa: true });
        mundo.despejar('vulcao', { semente: 9, lado: -1, n: 24 }); mundo.despejar(t, { semente: 3, lado: 1, n: t === 'duna' ? 40 : 22 });
        $('confirma').hidden = false;
        dizer(FALAS.comparar);
    } else {
        lupa.arrumar(); mundo.despejar(t, { semente: 2 });
        if (!explicou) { explicou = true; dizer(FALAS.etiquetaComo); }
    }
    lupa.abrir();
}
async function porEtiqueta(pote, etiqueta) {
    if (estado.fase !== 'etiquetas' || estado.certas.includes(pote)) return;
    if (estado.aberto !== pote) abrirPote(pote);
    if (pote !== etiqueta) { palco.tremor = 0.25; dizer(FALAS.pista[etiqueta]); return; }
    const c = cena;
    estado.certas.push(pote); mesa.potes[pote].etiquetado = true; mesa.potes[pote].pulo = 1; som('rolha', 0.8);
    $('bandeja').querySelector(`[data-tipo="${pote}"]`).style.visibility = 'hidden';
    const ok = await dizer(FALAS.certo[pote]);
    if (c === cena && ok && estado.certas.length === 5) { await espera(0.4); if (c === cena) faseGrao(); }
    else if (c === cena && estado.certas.length === 5 && !ok) setTimeout(() => { if (c === cena && estado.fase === 'etiquetas') faseGrao(); }, 1500);
}

/* ---------- 3. A areia do livro ---------- */
async function faseGrao(direto = false) {
    const vivo = novaCena(); estado.fase = 'grao'; estado.aberto = null; estado.feito = false; $('bandeja').hidden = true; $('ima').hidden = $('lanterna').hidden = true; ligarLuz(false);
    if (direto) { irParaMesa(true); mesa.embaralhar(TROCA); }
    ligarIma(false); lupa.fechar(); arrumarTela(); enquadrar('investigar', direto); $('ajuda').hidden = false;
    mao((t) => { if (estado.aberto) return null; const u = (Math.sin(t * 1.2) + 1) / 2, [x, y] = noMundo([(u - 0.5) * 5, 0.5, -0.2]); return [x, y]; });
    auto = () => { if (estado.aberto !== 'vulcao') abrirPote('vulcao'); setTimeout(() => { if (vivo()) confirmar(); }, RAPIDO ? 30 : 1800); };
    await dizer(FALAS.grao, vivo);
}
async function confirmar() {
    if (estado.fase !== 'grao' || estado.feito || !estado.aberto) return;
    const t = estado.aberto, c = cena;
    if (t !== 'vulcao') { $('confirma').hidden = true; await dizer(FALAS.naoE[t]); return; }
    estado.feito = true; auto = null; $('confirma').hidden = true; $('ajuda').hidden = true; mesa.potes.vulcao.pulo = 1; som('rolha', 0.8);
    if (!await dizer(FALAS.achou) || c !== cena) { if (c !== cena) return; }
    dizer(FALAS.volta); lupa.fechar(); ligarIma(false); ligarLuz(false); $('ima').hidden = $('lanterna').hidden = true; enquadrar('mesa'); $('fim').hidden = false; estado.fase = 'fim';
    avisar('feito');
}

/* ---------- Ímã, toques e botões ---------- */
function ligarLuz(v) { if (v && imaLigado) ligarIma(false); luzLigada = v; $('lanterna').setAttribute('aria-pressed', String(v)); lupa.lanterna.on = v; if (v) Object.assign(lupa.lanterna, { x: -1.4, z: 1 }); }
const apontar = (x, y) => { const [a, b] = lupa.noChao(x, y, 1.2); lupa.lanterna.x = a; lupa.lanterna.z = b; };
function ligarIma(v) { if (v && luzLigada) ligarLuz(false); imaLigado = v; $('ima').setAttribute('aria-pressed', String(v)); if (v) mundo.porIma(0, 1.2); else mundo.tirarIma(); }
const avisar = (o) => { if (parent !== window) parent.postMessage({ laboratorio: 'areias', acao: o }, location.origin); };

function ligarToques() {
    const tela = $('tela');
    tela.addEventListener('pointerdown', (e) => {
        if (toque) return;
        tela.setPointerCapture(e.pointerId); const x = e.clientX, y = e.clientY;
        toque = { id: e.pointerId, x, y, x0: x, y0: y, lupa: lupa.dentro(x, y) };
        if (maoAte) maoAte.desde = performance.now();
        if (imaLigado && toque.lupa) mundo.porIma(...lupa.noChao(x, y - 34, 1));
        if (luzLigada && toque.lupa) apontar(x, y);
        if (estado.fase === 'viagem' && estado.lugar === 'vulcao' && !imaLigado) tocarVulcao();
    });
    tela.addEventListener('pointermove', (e) => {
        if (!toque || e.pointerId !== toque.id) return;
        const x = e.clientX, y = e.clientY, dx = x - toque.x, dy = y - toque.y; toque.x = x; toque.y = y;
        const esc = 2.6 / lupa.raio;
        if (imaLigado) { if (toque.lupa) mundo.porIma(...lupa.noChao(x, y - 34, 1)); return; }
        if (luzLigada) { if (toque.lupa) apontar(x, y); return; }
        if (estado.fase === 'viagem') return gestoDaViagem(dx * esc * 0.9, dy * esc * 0.9);
        if (toque.lupa && lupa.aberta) { const [a, b] = lupa.noChao(x, y); mundo.empurrar(dx * esc * 3.2, dy * esc * 3.2, { x: a, z: b, alcance: 0.75, sobe: 0.12 }); }
    });
    const solta = (e) => {
        if (!toque || e.pointerId !== toque.id) return;
        const t = toque; toque = null; if (maoAte) maoAte.desde = performance.now();
        if (e.type === 'pointercancel' || Math.hypot(e.clientX - t.x0, e.clientY - t.y0) > 14 || t.lupa) return;
        const p = poteEm(e.clientX, e.clientY, 90); if (!p) return;
        if (estado.fase === 'mesa' && !estado.vistos.includes(p)) faseViagem(p);
        else if (estado.fase === 'mesa') mesa.potes[p].pulo = 1;
        else if (estado.fase === 'etiquetas' || estado.fase === 'grao') { if (!estado.feito) abrirPote(p); }
    };
    tela.addEventListener('pointerup', solta); tela.addEventListener('pointercancel', solta);
    // Inclinar o tablet (ou passar o dedo) deixa espiar para dentro da pintura
    let zero = null;
    addEventListener('deviceorientation', (e) => {
        if (e.gamma === null || !palco.pintura) return; const g = (screen.orientation?.angle || 0) % 180 ? e.beta : e.gamma; zero = zero === null ? g : zero + (g - zero) * 0.01;
        palco.pintura.olhar.ax = Math.max(-1, Math.min(1, (g - zero) / 14));
    });
    addEventListener('contextmenu', (e) => e.preventDefault());

    $('lanterna').onclick = () => ligarLuz(!luzLigada);
    $('ima').onclick = () => ligarIma(!imaLigado);
    $('ajuda').onclick = () => { if (auto) auto(); };
    $('confirma').onclick = confirmar;
    $('repetir').onclick = () => { if (falaAtual) { const f = falaAtual; Voz.aoFalar(...f); if (!Voz.ligada) return; repetir(f); } };
    $('voz').onclick = () => { const l = Voz.alternar(); $('voz').textContent = l ? '🔊' : '🔇'; $('voz').setAttribute('aria-pressed', String(l)); if (!l) calarSons(); };
    $('sair').onclick = () => { Voz.calar(); calarSons(); if (parent !== window) avisar('sair'); else location.href = '../../parte-1.html?page=3'; };
    $('seguir').onclick = () => { Voz.calar(); if (parent !== window) avisar('seguir'); else location.href = '../../parte-1.html?page=4'; };
    $('denovo').onclick = () => location.reload();
    $('medida').onclick = null;
}
/* Repetir fala de novo sem mexer na espera de quem está contando a história */
function repetir([quem, texto]) {
    if (!('speechSynthesis' in window) || speechSynthesis.speaking) return;
    const u = new SpeechSynthesisUtterance(texto); u.lang = 'pt-BR'; u.pitch = quem === 'tio' ? 0.75 : 1.25; speechSynthesis.speak(u);
}

/* ---------- Começo ---------- */
async function comecar() {
    const carregar = (u) => new THREE.TextureLoader().loadAsync(u).then(t => { t.colorSpace = THREE.SRGBColorSpace; return t; });
    const [ceu, estante] = await Promise.all([carregar('./img/ceu.webp'), carregar('./img/estante.webp'), RAPIER.init(), document.fonts.load('600 40px Fredoka').catch(() => {})]);
    ceu.wrapS = THREE.MirroredRepeatWrapping; tx = { ceu, estante };
    const pintado = (n, cor = true) => new THREE.TextureLoader().loadAsync(`./pintura/${n}`).then(t => { if (cor) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; });
    const [fundo, mar, coqueiros, nuvem0, nuvem1, fundura] = await Promise.all([pintado('praia-fundo.webp'), pintado('praia-mar.png', false), pintado('praia-coqueiros.webp'), pintado('praia-nuvem0.webp'), pintado('praia-nuvem1.webp'), lerPixels('./pintura/praia-relevo.png'), carregarTio(pintado)]);
    tx.praia = { fundo, mar, coqueiros, nuvem0, nuvem1, fundura };
    palco = new Palco($('tela'), { nivel: q.has('q') ? Number(q.get('q')) : null });
    palco.cena.background = new THREE.Color('#2a1a10');
    mundo = new Mundo(RAPIER); lupa = new Lupa(palco, mundo); mesa = criarMesa(tx); palco.cena.add(mesa.grupo);
    tioMesa = criarTio(); tioMesa.grupo.scale.setScalar(5.1); tioMesa.grupo.position.set(-0.15, -2.62, -3.35); tioMesa.boneco.sombra.visible = false; tioMesa.boneco.u.uLuz.value.set('#f3dcc0'); mesa.grupo.add(tioMesa.grupo);
    palco.aoMedir = arrumarTela; arrumarTela();
    palco.tique.push((dt, t) => {
        if (mesa.grupo.visible) mesa.passar(dt, t, { chamar: estado.fase === 'mesa' ? ORDEM.filter(k => !estado.vistos.includes(k)) : estado.fase === 'etiquetas' && !estado.aberto ? ORDEM : [], aberto: estado.fase === 'mesa' ? null : estado.aberto });
        if (lugar) { lugar.passar(dt, t); tio.passar(dt, t); if (!lugar.pintura) tio.grupo.rotation.y = Math.atan2(palco.camera.position.x - tio.grupo.position.x, palco.camera.position.z - tio.grupo.position.z); }
        else {   // na mesa, o tio espia por trás dela; some quando a lupa abre
            const alvo = estado.fase === 'mesa' || estado.fase === 'fim' ? -2.62 : espirrou > t ? -2.62 : -6.6, g = tioMesa.grupo;
            g.position.y += (alvo - g.position.y) * (1 - Math.exp(-dt * 5)); g.visible = g.position.y > -6.4; tioMesa.passar(dt, t); relogio = t;
        }
        if (estado.lugar === 'vulcao' && lugar) {
            const caiu = VIAGENS.vulcao.passar(mundo, dt);
            if (caiu.length) { som('tchibum', 0.5); palco.tremor = 0.7; }
            lupa.lavas.forEach((l, k) => { const g = VIAGENS.vulcao.caindo[k]; l.visible = !!g; if (g) { l.position.set(g.x, g.y, g.z); l.rotation.x += dt * 5; } });
        } else lupa.lavas.forEach(l => { l.visible = false; });
        if (estado.fase === 'viagem' && estado.feito && lupa.lanterna.on) { const a = (performance.now() - passeio) / 1000; lupa.lanterna.x = Math.sin(a * 1.1) * 2; lupa.lanterna.z = 0.4 + Math.cos(a * 0.7) * 1.4; }
        moverMao(t);
    });
    let tinha = alcas(); setInterval(() => { if (alcas() !== tinha) { tinha = alcas(); arrumarTela(); } }, 700);
    if (q.get('medir') !== '0') setInterval(() => { $('medida').hidden = !palco.qps; $('medida').textContent = `${palco.qps} q/s · nível ${palco.nivel}`; }, 1000);
    ligarToques();
    window.LAB = { estado, get palco() { return palco; }, get mundo() { return mundo; }, get lupa() { return lupa; }, mesa, VIAGENS, faseViagem, abrirPote, porEtiqueta, confirmar, ligarIma, ligarLuz, tio: () => tio, lugarAtual: () => lugar, espirrar: () => faseMesa(), noMundo, ajudar: () => auto && auto() };
    const f = q.get('fase');
    if (f === 'viagem') { faseMesa(true); faseViagem(q.get('lugar') || 'praia'); }
    else if (f === 'etiquetas') { estado.vistos = [...ORDEM]; faseEtiquetas(true); }
    else if (f === 'grao') { estado.vistos = [...ORDEM]; faseGrao(true); }
    else faseMesa(true);
    requestAnimationFrame(() => requestAnimationFrame(() => { $('abrindo').classList.add('pronto'); setTimeout(() => $('abrindo').remove(), 600); }));
}
comecar().catch((e) => {   // tablet sem WebGL 2: o livro continua
    console.error(e); $('abrindo').innerHTML = '<p>Este aparelho não consegue abrir o laboratório.</p>';
    const b = document.createElement('button'); b.textContent = 'Voltar ao livro'; b.onclick = () => parent !== window ? avisar('sair') : history.back(); $('abrindo').append(b);
});
