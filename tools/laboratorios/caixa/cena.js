// A mesa do laboratório 2: duas caixas gêmeas numa balança, o papel que anota as batidas e os suspeitos, em massinha 3D.
import * as THREE from 'three';
import { Escultura, F, massa, sorteio, ruido } from '../nucleo/massinha.js';
import { MEIA, COISAS, FORA, LADO, ALT, PRATO } from './fisica.js';

const L = FORA.meia, H = FORA.alto, P = 0.75;     // meias medidas de fora
const PAPELAO = '#c08a55', PAPELAO2 = '#a87443';

function veios() {
    const W = 512, Hh = 128, c = document.createElement('canvas'); c.width = W; c.height = Hh; const x = c.getContext('2d'), im = x.createImageData(W, Hh);
    for (let j = 0; j < Hh; j++) for (let i = 0; i < W; i++) { const u = i / W, v = j / Hh, n = v * 9 + ruido(u * 4, v * 3, 5, 4) * 1.1, k = 178 + (0.5 + 0.5 * Math.sin(n * 6.283)) * 46 + ruido(u * 10, v * 60, 2, 10) * 26; im.data.set([k, k * 0.97, k * 0.93, 255], (j * W + i) * 4); }
    x.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
/* Os objetos, com o centro no chão da caixa e o comprimento no eixo x */
const FORMAS = {
    madeira: (e) => e.por(F.bola(0.25, 24), '#c98d4c', { p: [0, 0.25, 0] }).por(F.anel(0.246, 0.012), '#8a5a2b', { p: [0, 0.25, 0], amassa: 0 }).por(F.anel(0.2, 0.012), '#8a5a2b', { p: [0, 0.25, 0.15], amassa: 0 }),
    metal: (e) => e.por(F.bola(0.25, 26), '#aeb6bd', { p: [0, 0.25, 0], amassa: 0.008 }).por(F.bola(0.05, 10), '#f4f7fa', { p: [-0.08, 0.38, 0.17], amassa: 0 }).por(F.bola(0.04, 10), '#6f7880', { p: [0.1, 0.16, 0.2], amassa: 0 }),
    chaves: (e) => { e.por(F.anel(0.17, 0.035), '#c9a23a', { p: [-0.32, 0.06, 0], r: [Math.PI / 2, 0, 0], amassa: 0.01 }); for (const [a, c] of [[0.28, '#d8b04a'], [-0.3, '#b9bfc4']]) { const x = Math.cos(a), z = -Math.sin(a); e.por(F.capsula(0.042, 0.42), c, { p: [-0.17 + 0.32 * x, 0.08, 0.32 * z], r: [0, a, Math.PI / 2], amassa: 0.008 }); for (const d of [0.42, 0.52]) e.por(F.caixa(0.05, 0.05, 0.13, 0.015), c, { p: [-0.17 + d * x - 0.07 * z, 0.08, d * z + 0.07 * x], r: [0, a, 0], amassa: 0.004 }); } },
    livro: (e) => e.por(F.caixa(1, 0.09, 0.72, 0.03), '#a63d33', { p: [0, 0.05, 0] }).por(F.caixa(0.94, 0.16, 0.66, 0.02), '#f3e6c6', { p: [0.02, 0.16, 0], amassa: 0.008 }).por(F.caixa(1, 0.07, 0.72, 0.03), '#b5463a', { p: [0, 0.27, 0] }).por(F.caixa(0.4, 0.03, 0.24, 0.01), '#e8c66a', { p: [0, 0.31, 0], amassa: 0.004 }),
    almofada: (e) => { e.por(F.bola(1, 30), '#d9617a', { p: [0, 0.3, 0], s: [0.98, 0.3, 0.6], amassa: 0.05 }); for (const x of [-1, 1]) for (const z of [-1, 1]) e.por(F.bola(0.1, 10), '#f0c257', { p: [x * 0.78, 0.26, z * 0.42] }); e.por(F.bola(0.07, 10), '#f0c257', { p: [0, 0.59, 0] }); },
    pedra: (e) => e.por(new THREE.IcosahedronGeometry(0.42, 3), '#7d7a78', { p: [0, 0.34, 0], s: [1.15, 0.82, 0.95], amassa: 0.16, freq: 2.2 }),
    regua: (e) => { e.por(F.caixa(2.3, 0.07, 0.34, 0.02), '#e7bf62', { p: [0, 0.05, 0], amassa: 0.008 }); for (let k = 0; k < 15; k++) e.por(F.caixa(0.025, 0.02, k % 5 ? 0.1 : 0.18, 0.005), '#5a3a1c', { p: [-1.05 + k * 0.15, 0.092, 0.12 - (k % 5 ? 0 : 0.04)], amassa: 0 }); },
    pente: (e) => { e.por(F.caixa(2.2, 0.09, 0.17, 0.04), '#8d5a2e', { p: [0, 0.06, -0.14], amassa: 0.012 }); for (let k = 0; k < 17; k++) e.por(F.caixa(0.06, 0.07, 0.36, 0.02), '#a56c39', { p: [-1.02 + k * 0.1275, 0.06, 0.08], amassa: 0.004 }); },
    colher: (e) => e.por(F.capsula(0.055, 1.6), '#b07a45', { p: [0.25, 0.08, 0], r: [0, 0, Math.PI / 2], amassa: 0.015 }).por(F.bola(0.27, 18), '#b98350', { p: [-0.86, 0.09, 0], s: [1.2, 0.3, 0.85], amassa: 0.02 }).por(F.bola(0.17, 14), '#8f5f33', { p: [-0.86, 0.15, 0], s: [1.25, 0.16, 0.85], amassa: 0 })
};
export function coisa(nome) {
    const g = new THREE.Group();
    if (nome === 'nada') {   // o vazio também é um suspeito: um cartão com o contorno tracejado
        const c = document.createElement('canvas'); c.width = 256; c.height = 176; const x = c.getContext('2d'); x.fillStyle = '#fff6df'; x.beginPath(); x.roundRect(4, 4, 248, 168, 22); x.fill(); x.lineWidth = 9; x.strokeStyle = '#a87443'; x.setLineDash([22, 15]); x.beginPath(); x.roundRect(38, 34, 180, 108, 14); x.stroke();
        const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.PlaneGeometry(1.05, 0.72), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.9, side: THREE.DoubleSide })); m.position.y = 0.36; m.rotation.x = -0.35; m.castShadow = true; g.add(m); g.corpo = m; return g;
    }
    const e = new Escultura(nome.length * 13 + 5); FORMAS[nome](e); const m = e.malha(nome === 'metal' ? massa({ roughness: 0.25, metalness: 0.55, envMapIntensity: 1.3 }) : undefined);
    const giro = new THREE.Group(), alt = COISAS[nome].rola ? 0.25 : 0; m.position.y = -alt; giro.position.y = alt; giro.add(m); g.add(giro); g.corpo = giro; return g;
}

/* Desenho de cada batida: a forma diz o som, e o tamanho, a força */
export function batida(x, som, px, py, r) {
    x.save(); x.translate(px, py); x.lineWidth = Math.max(3, r * 0.16); x.beginPath();
    if (som === 'tlim') { for (let k = 0; k < 20; k++) { const a = k / 20 * 6.283, q = k % 2 ? r * 0.5 : r * 1.1; x[k ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); } x.closePath(); x.fillStyle = '#e3a51f'; x.fill(); }
    else if (som === 'puf') { for (const [a, b, q] of [[-0.5, 0.1, 0.5], [0.05, -0.25, 0.62], [0.55, 0.12, 0.48]]) { x.moveTo(a * r + q * r, b * r); x.arc(a * r, b * r, q * r, 0, 7); } x.fillStyle = '#c9a0ad'; x.fill(); }
    else if (som === 'tof') { x.roundRect(-r * 0.9, -r * 0.55, r * 1.8, r * 1.1, r * 0.2); x.fillStyle = '#a63d33'; x.fill(); }
    else if (som === 'tum') { x.arc(0, 0, r * 1.15, 0, 7); x.fillStyle = '#3b3f45'; x.fill(); x.beginPath(); x.arc(0, 0, r * 1.5, 0, 7); x.strokeStyle = '#3b3f45'; x.stroke(); }
    else { x.arc(0, 0, r * 0.8, 0, 7); x.fillStyle = '#a5662c'; x.fill(); }
    x.restore();
}
/* O papel debaixo de cada caixa anda sozinho e anota: a linha é o caminho do objeto; os desenhos são as batidas */
export class Papel {
    constructor(x) {
        const c = this.c = document.createElement('canvas'); c.width = 512; c.height = 256; this.x = c.getContext('2d'); this.t = new THREE.CanvasTexture(c); this.t.colorSpace = THREE.SRGBColorSpace; this.limpar();
        this.malha = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 1.3), new THREE.MeshStandardMaterial({ map: this.t, roughness: 0.95 })); this.malha.position.set(x, 0.42, 1.62); this.malha.rotation.x = -0.95; this.malha.receiveShadow = true;
    }
    limpar() { this.lista = []; this.u = []; this.anda = 0; this.pintar(); }
    /* itens: os objetos soltos na caixa; cada um risca a sua linha, contínua se rola, em tracinhos se escorrega */
    passar(dt, itens, mexe) {
        if (!mexe) return;
        this.anda += dt * 46; for (const q of this.lista) q.y += dt * 46;
        itens.forEach((o, i) => { const u = this.u[i]; if (u && Math.abs(o.x - u.x) <= 0.02 && this.anda - u.a <= 5) return; const n = (u?.n || 0) + 1; this.lista.push({ x: o.x, y: 26, linha: 1, i, rola: !!o.c.rola, parado: u && Math.abs(o.x - u.x) < 0.004, n }); this.u[i] = { x: o.x, a: this.anda, n }; });
        this.lista = this.lista.filter(q => q.y < 290); this.pintar();
    }
    /* a batida do segundo objeto fica um pouco para dentro, ao lado da do primeiro */
    bater(lado, som, forca, item = 0) { this.lista.push({ x: lado * MEIA * (item ? 0.66 : 0.93), y: 26, som, r: 15 + forca * 20 }); this.pintar(); }
    pintar() {
        const x = this.x; x.fillStyle = '#fbf3dc'; x.fillRect(0, 0, 512, 256); x.strokeStyle = '#e4d3a8'; x.lineWidth = 2; for (let k = 0; k < 6; k++) { const y = (this.anda + k * 48) % 288; x.beginPath(); x.moveTo(0, y); x.lineTo(512, y); x.stroke(); }
        const X = (v) => 256 + v / MEIA * 226, ultimo = []; x.strokeStyle = '#4a2c14'; x.lineCap = 'round'; x.lineWidth = 8;
        for (const q of this.lista) if (q.linha) { const u = ultimo[q.i]; if (u && q.n === u.n + 1 && (q.rola || Math.floor(q.n / 2) % 2 === 0 || q.parado)) { x.beginPath(); x.moveTo(X(u.x), u.y); x.lineTo(X(q.x), q.y); x.stroke(); } ultimo[q.i] = q; }
        for (const q of this.lista) if (q.som) batida(x, q.som, X(q.x), q.y, q.r);
        x.fillStyle = '#d9c79a'; x.fillRect(0, 0, 512, 10); this.t.needsUpdate = true;
    }
}

/* Uma caixa de papelão. aberta: sem tampa e com a frente baixa, para se ver dentro. fita: cor do laço */
export function criarCaixa({ aberta = false, fita = null }) {
    const g = new THREE.Group(), e = new Escultura(aberta ? 410 : 430), a = { amassa: 0.02, freq: 1.4 };
    e.por(F.caixa(2 * L, 0.08, 2 * P, 0.03), PAPELAO2, { p: [0, -H, 0], ...a }).por(F.caixa(2 * L, 2 * H, 0.08, 0.03), PAPELAO, { p: [0, 0, -P], ...a });
    for (const s of [-1, 1]) e.por(F.caixa(0.1, 2 * H, 2 * P, 0.03), PAPELAO2, { p: [s * L, 0, 0], ...a });
    e.por(F.caixa(2 * L, 0.24, 0.08, 0.03), PAPELAO, { p: [0, -H + 0.12, P], ...a }); g.add(e.malha());
    const frente = new THREE.Group(), tampa = new THREE.Group(); frente.position.set(0, -H + 0.22, P + 0.01); tampa.position.y = H + 0.04;
    if (!aberta) {
        const f = new Escultura(440).por(F.caixa(2 * L, 2 * H - 0.2, 0.08, 0.03), PAPELAO, { p: [0, H - 0.1, 0], ...a }), t = new Escultura(450).por(F.caixa(2 * L + 0.12, 0.13, 2 * P + 0.14, 0.05), '#cd9862', a);
        if (fita) { f.por(F.caixa(0.34, 2 * H - 0.18, 0.05, 0.02), fita, { p: [0, H - 0.1, 0.05], amassa: 0.01 }); t.por(F.caixa(0.34, 0.06, 2 * P + 0.18, 0.02), fita, { p: [0, 0.08, 0], amassa: 0.01 }); for (const s of [-1, 1]) t.por(F.anel(0.2, 0.065), fita, { p: [s * 0.24, 0.24, 0.1], r: [0.3, 0, s * 0.5], s: [1.25, 0.8, 1], amassa: 0.02 }).por(F.caixa(0.13, 0.05, 0.5, 0.02), fita, { p: [s * 0.16, 0.14, 0.42], r: [0.1, s * 0.4, 0], amassa: 0.02 }); t.por(F.bola(0.12, 12), fita, { p: [0, 0.22, 0.12] }); }
        frente.add(f.malha()); tampa.add(t.malha());
    }
    g.add(frente, tampa); return { g, frente, tampa, abre: 0, alvo: 0, coisas: [], tranco: 0, solta: 0, cai: 0 };
}

export function criarCena(tx) {
    const g = new THREE.Group();
    tx.estante.wrapS = THREE.MirroredRepeatWrapping; tx.estante.repeat.x = 1.65; tx.estante.offset.x = -0.325; tx.estante.needsUpdate = true;
    const parede = new THREE.Mesh(new THREE.PlaneGeometry(46, 13), new THREE.MeshBasicMaterial({ map: tx.estante, toneMapped: false, color: '#c9bdb0' })); parede.position.set(0, 4.6, -7.5); g.add(parede);
    const t = new Escultura(290); for (let k = 0; k < 8; k++) t.por(F.caixa(17, 0.36, 1.32, 0.1), ['#8c5630', '#824e2a', '#915b34', '#7d4a27'][k % 4], { p: [0, -0.2, -1.5 + k * 1.33], amassa: 0.045, freq: 1.1 }); g.add(t.malha(massa({ map: veios(), roughness: 0.7 })));
    // a balança: pé, travessão que se inclina e dois pratos que ficam sempre nivelados
    const pe = new Escultura(300).por(F.cilindro(0.5, 0.62, 0.16, 24), '#7a4a26', { p: [0, 0.08, -0.2] }).por(F.capsula(0.1, 0.72), '#b98a3c', { p: [0, 0.5, -0.2] }).por(F.bola(0.17, 16), '#d9b04e', { p: [0, 0.98, -0.2] }).malha(); g.add(pe);
    const trave = new THREE.Group(); trave.position.set(0, 0.62, -0.2); trave.add(new Escultura(301).por(F.capsula(0.075, 2 * LADO), '#b98a3c', { r: [0, 0, Math.PI / 2] }).malha()); g.add(trave);
    const pratos = [-1, 1].map(s => { const p = new Escultura(302 + s).por(F.cilindro(1.05, 0.8, 0.1, 30), '#d3a94c', { s: [1.35, 1, 0.78], amassa: 0.02 }).por(F.capsula(0.07, 0.12), '#b98a3c', { p: [0, -0.12, 0] }).malha(); p.position.set(s * LADO, PRATO - 0.05, -0.05); g.add(p); return p; });
    const fechada = criarCaixa({ fita: '#c8402f' }), gemea = criarCaixa({ aberta: true }), dela = criarCaixa({ fita: '#4f9a3f' });
    fechada.g.position.set(-LADO, ALT, 0); gemea.g.position.set(LADO, ALT, 0); g.add(fechada.g, gemea.g, dela.g);
    const papeis = [new Papel(-LADO), new Papel(LADO)]; for (const p of papeis) g.add(p.malha);
    // a vara que prende uma caixa na outra: com ela, as duas giram juntas; sem ela, fica deitada na mesa
    const vara = new Escultura(306).por(F.capsula(0.07, 2 * LADO - 0.5), '#3f7f8c', { r: [0, 0, Math.PI / 2] }).por(F.bola(0.15, 14), '#e3a51f', {}).malha(); vara.position.set(0, ALT, -P - 0.17); g.add(vara);
    return { grupo: g, trave, pratos, fechada, gemea, dela, papeis, vara };
}
