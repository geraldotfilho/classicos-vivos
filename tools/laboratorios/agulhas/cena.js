// Os desenhos do laboratório 9, em 2D: pinturas prontas, com as agulhas, as flechas e o caminho desenhados por cima, pela conta de agulha.js.
import { mancha, redondo } from '../calor/tela.js';
import { PI } from './agulha.js';

export const IMG = {}, COR = { ponta: '#dc3a2a', rabo: '#e9dfcb', tinta: '#2f5fa8', luz: '150,205,255', ouro: '255,206,92' };
export const carregar = (nomes) => Promise.all(nomes.map(n => new Promise((ok) => { const i = new Image(); i.onload = () => { IMG[n] = i; ok(); }; i.onerror = () => ok(); i.src = `./pintura/${n}.webp`; })));

/* O quarto, em frações da pintura: janela, torre e beira da mesa */
export const QUARTO = {
    d: { img: 'quarto-d', janela: [0.35, 0.08, 0.65, 0.47], torre: [0.5, 0.33], mesa: 0.55 },
    p: { img: 'quarto-p', janela: [0.27, 0.09, 0.73, 0.37], torre: [0.5, 0.27], mesa: 0.47 }
};
/* Cobre a tela inteira com a pintura, sem esticar; devolve a conta de fração da pintura para ponto da tela */
export function cobrir(nome, w, h, cy = 0.5) { const i = IMG[nome], iw = i?.naturalWidth || 16, ih = i?.naturalHeight || 9, k = Math.max(w / iw, h / ih), W = iw * k, H = ih * k, x = (w - W) / 2, y = (h - H) * cy; return { i, x, y, W, H, em: (u, v) => [x + u * W, y + v * H] }; }

/* ---------- Agulha: uma escultura pintada uma vez por tamanho ---------- */
const prontas = new Map();
export function agulha(c, x, y, l, a, { alfa = 1, sombra = true } = {}) {
    const n = Math.max(8, Math.round(l / 4) * 4); let g = prontas.get(n);
    if (!g) {
        const W = Math.ceil(n * 0.36) + 6, H = n + 6, pintar = (so) => {
            const k = document.createElement('canvas'), e = 2; k.width = W * e; k.height = H * e; const d = k.getContext('2d'); d.scale(e, e); d.translate(W / 2, H / 2); const r = n * 0.145, m = n / 2;
            const meia = (s, cor, claro) => { d.beginPath(); d.moveTo(-r, 0); d.quadraticCurveTo(-r * 0.75, s * m * 0.55, 0, s * m); d.quadraticCurveTo(r * 0.75, s * m * 0.55, r, 0); d.closePath(); d.fillStyle = cor; d.fill(); if (so) return; d.beginPath(); d.moveTo(-r * 0.62, 0); d.quadraticCurveTo(-r * 0.45, s * m * 0.5, 0, s * m * 0.86); d.lineTo(0, 0); d.closePath(); d.fillStyle = claro; d.fill(); };
            if (so) { meia(-1, 'rgba(40,22,8,0.4)'); meia(1, 'rgba(40,22,8,0.4)'); return k; }
            meia(1, '#cfc2a6', 'rgba(255,255,255,0.6)'); meia(-1, COR.ponta, 'rgba(255,150,120,0.7)');
            const b = d.createRadialGradient(-r * 0.2, -r * 0.25, 0, 0, 0, r * 0.62); b.addColorStop(0, '#fff0b8'); b.addColorStop(1, '#b57f22'); d.fillStyle = b; d.beginPath(); d.arc(0, 0, r * 0.58, 0, 7); d.fill(); return k;
        }; g = { k: pintar(false), s: pintar(true), W, H }; prontas.set(n, g);
    }
    const e = l / n, desenha = (k, dx, dy) => { c.save(); c.translate(x + dx, y + dy); c.rotate(a); c.drawImage(k, -g.W / 2 * e, -g.H / 2 * e, g.W * e, g.H * e); c.restore(); };
    if (alfa !== 1) c.globalAlpha = alfa; if (sombra) desenha(g.s, l * 0.035, l * 0.055); desenha(g.k, 0, 0); if (alfa !== 1) c.globalAlpha = 1;
}

/* A bússola: a caixinha roda com o dedo; a agulha, não. (x, y) é o meio do mostrador, r o raio da caixa */
export const MOSTRADOR = { axel: [0.5, 0.5, 0.5], grauben: [0.5, 0.5, 0.5], tio: [0.5, 0.5, 0.5] };
export function bussola(c, de, x, y, r, caixa, a, { alfa = 1 } = {}) {
    const i = IMG['bussola-' + de], [mx, my, mr] = MOSTRADOR[de], w = r / mr, h = i ? w * i.naturalHeight / i.naturalWidth : w; if (alfa !== 1) c.globalAlpha = alfa;
    c.fillStyle = 'rgba(35,18,8,0.35)'; c.beginPath(); c.ellipse(x + r * 0.06, y + r * 0.12, r * 1.02, r, 0, 0, 7); c.fill();
    c.save(); c.translate(x, y); c.rotate(caixa); if (i) c.drawImage(i, -mx * w, -my * h, w, h);
    c.fillStyle = '#7a5a34'; for (let k = 0; k < 8; k++) { c.save(); c.rotate(k * PI / 4); const g = k % 2 ? 0.02 : 0.034; redondo(c, -r * g, -r * 0.7, r * g * 2, r * (k % 2 ? 0.08 : 0.15), r * g); c.fill(); c.restore(); } c.restore();
    agulha(c, x, y, r * 1.18, a); if (alfa !== 1) c.globalAlpha = 1;
}

/* ---------- Folhas do caderno ---------- */
/* (x, y) é o meio, l o lado. Embaixo está o que ficou para trás; a flechinha fica à direita, no seu círculo de papel */
export const CIRCULO = [0.245, 0.0, 0.2];
export function pagina(c, k, x, y, l, { a = null, alfa = 1, dia = null, acesa = 0, bola = false, interroga = false, neutra = false, t = 0, tomba = 0 } = {}) {
    if (l < 4) return; c.save(); c.translate(x, y); c.rotate(tomba); if (alfa !== 1) c.globalAlpha = alfa; const m = l / 2, b = l * 0.035;
    c.fillStyle = 'rgba(30,15,6,0.35)'; redondo(c, -m + l * 0.012, -m + l * 0.025, l, l, l * 0.05); c.fill();
    if (acesa > 0) { c.fillStyle = `rgba(255,190,60,${0.9 * acesa})`; redondo(c, -m - b, -m - b, l + 2 * b, l + 2 * b, l * 0.08); c.fill(); }
    c.fillStyle = '#fbf3df'; redondo(c, -m, -m, l, l, l * 0.05); c.fill();
    c.save(); redondo(c, -m + b, -m + b, l - 2 * b, l - 2 * b, l * 0.035); c.clip(); const i = IMG[neutra ? 'mapa' : 'pag-' + k];
    if (i && neutra) c.drawImage(i, i.naturalWidth * 0.28, i.naturalHeight * 0.33, i.naturalHeight * 0.38, i.naturalHeight * 0.38, -m, -m, l, l); else if (i) c.drawImage(i, -m, -m, l, l); c.restore();
    if (neutra) { c.save(); c.translate(-l * 0.17, l * 0.02); esteira(c, l); jangada(c, 0, 0, l * 0.24); c.restore(); }
    if (interroga) { c.fillStyle = 'rgba(47,95,168,0.92)'; c.font = `700 ${l * 0.62}px Fredoka, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', -l * 0.2, l * 0.02); }
    if (bola) bolaDeLuz(c, neutra ? l * 0.3 : -l * 0.2, neutra ? -l * 0.32 : -l * 0.02, l * (neutra ? 0.09 : 0.12), t);
    if (a !== null) { const [cx, cy, r] = CIRCULO; c.fillStyle = 'rgba(30,15,6,0.25)'; c.beginPath(); c.arc(cx * l + l * 0.008, cy * l + l * 0.014, r * l, 0, 7); c.fill(); c.fillStyle = '#fffaf0'; c.beginPath(); c.arc(cx * l, cy * l, r * l, 0, 7); c.fill(); c.lineWidth = l * 0.012; c.strokeStyle = '#c98f3a'; c.stroke(); agulha(c, cx * l, cy * l, l * r * 1.75, a); }
    if (dia !== null) for (let n = 0; n <= dia; n++) { c.fillStyle = COR.tinta; c.beginPath(); c.arc((n - dia / 2) * l * 0.055, -m + l * 0.075, l * 0.019, 0, 7); c.fill(); }
    c.restore();
}
function esteira(c, l) { c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineCap = 'round'; for (let n = 0; n < 3; n++) { const y = l * (0.17 + n * 0.09), r = l * (0.05 + n * 0.02); c.lineWidth = l * 0.014; c.beginPath(); c.moveTo(-r, y + r * 0.5); c.quadraticCurveTo(0, y - r * 0.4, r, y + r * 0.5); c.stroke(); } }
export function jangada(c, x, y, l) {
    c.save(); c.translate(x, y); c.lineCap = 'round'; for (let n = -2; n <= 2; n++) { c.strokeStyle = n % 2 ? '#a9753f' : '#8f5f31'; c.lineWidth = l * 0.17; c.beginPath(); c.moveTo(n * l * 0.18, -l * 0.42); c.lineTo(n * l * 0.18, l * 0.42); c.stroke(); }
    c.strokeStyle = '#e6cf9b'; c.lineWidth = l * 0.07; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(-l * 0.44, s * l * 0.22); c.lineTo(l * 0.44, s * l * 0.22); c.stroke(); } c.fillStyle = '#efe6d0'; redondo(c, -l * 0.34, -l * 0.16, l * 0.68, l * 0.2, l * 0.08); c.fill(); c.restore();
}

/* ---------- A bola de luz ---------- */
export function bolaDeLuz(c, x, y, r, t, f = 1) {
    if (f <= 0) return; const a = c.globalAlpha; c.globalCompositeOperation = 'lighter'; c.globalAlpha = a * 0.6 * f; let R = r * (3.4 + Math.sin(t * 7) * 0.2); c.drawImage(mancha(COR.luz), x - R, y - R, R * 2, R * 2);
    c.globalAlpha = a * f; R = r * 1.5; c.drawImage(mancha('225,240,255', 0.3), x - R, y - R, R * 2, R * 2); c.strokeStyle = 'rgba(210,235,255,0.9)'; c.lineWidth = Math.max(1.5, r * 0.07); c.lineJoin = 'round';
    for (let k = 0; k < 4; k++) { const g = Math.floor(t * 11 + k * 3.7), al = (g * 2.399 + k * 1.571) % (2 * PI); c.beginPath(); for (let n = 0; n < 4; n++) { const q = r * (0.75 + n * 0.32), z = al + Math.sin(g * 7.3 + n * 5.1 + k) * 0.28; c[n ? 'lineTo' : 'moveTo'](x + Math.cos(z) * q, y + Math.sin(z) * q); } c.stroke(); }
    c.globalCompositeOperation = 'source-over'; c.globalAlpha = a;
}
export function brilho(c, x, y, r, cor = COR.ouro, f = 0.6) { if (f <= 0) return; const a = c.globalAlpha; c.globalAlpha = a * f; c.globalCompositeOperation = 'lighter'; c.drawImage(mancha(cor), x - r, y - r, r * 2, r * 2); c.globalCompositeOperation = 'source-over'; c.globalAlpha = a; }
/* Fio de pontinhos entre dois pontos: liga a ponta vermelha ao que ela mostra */
export function fio(c, x0, y0, x1, y1, t, cor, l = 5, f = 1) { const d = Math.hypot(x1 - x0, y1 - y0), n = Math.floor(d / (l * 3.4)); c.fillStyle = cor; for (let k = 0; k < n; k++) { const u = (k + (t * 1.6) % 1) / n; if (u > f) break; c.beginPath(); c.arc(x0 + (x1 - x0) * u, y0 + (y1 - y0) * u, l * (0.7 + 0.3 * Math.sin(u * PI)), 0, 7); c.fill(); } }

/* ---------- O mapa: 10 × 8, com o norte em cima ---------- */
export const noMapa = (Q, p) => [Q.x + p.x / 10 * Q.w, Q.y + p.y / 8 * Q.h];
export function mapa(c, Q, mar = false) {
    const b = Q.w * 0.014; c.fillStyle = 'rgba(30,15,6,0.35)'; redondo(c, Q.x - b + 4, Q.y - b + 8, Q.w + 2 * b, Q.h + 2 * b, b * 1.6); c.fill(); c.fillStyle = '#fbf3df'; redondo(c, Q.x - b, Q.y - b, Q.w + 2 * b, Q.h + 2 * b, b * 1.6); c.fill();
    c.save(); redondo(c, Q.x, Q.y, Q.w, Q.h, b); c.clip(); const i = IMG.mapa; if (i && mar) c.drawImage(i, i.naturalWidth * 0.22, i.naturalHeight * 0.33, i.naturalWidth * 0.36, i.naturalHeight * 0.36, Q.x, Q.y, Q.w, Q.h); else if (i) c.drawImage(i, Q.x, Q.y, Q.w, Q.h); c.restore();
}
/* A linha do caminho até o ponto `ate` (0 a pts.length - 1); devolve onde ela está */
export function trilha(c, Q, pts, ate, { acesa = 0, pe = 99, l = 1 } = {}) {
    let q = noMapa(Q, pts[0]); const e = Q.w * 0.013 * l; c.lineCap = c.lineJoin = 'round';
    for (const [cor, larg] of [['rgba(35,20,10,0.4)', e * 1.9], [acesa ? `rgb(255,${200 + 30 * acesa | 0},${120 + 60 * acesa | 0})` : '#fff3cf', e * 1.15]]) for (let k = 0; k < pts.length - 1 && k < ate; k++) { const a = noMapa(Q, pts[k]), b = noMapa(Q, pts[k + 1]), u = Math.min(1, ate - k); q = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; c.strokeStyle = cor; c.lineWidth = larg; c.setLineDash(k >= pe ? [0.1, larg * 1.9] : []); c.beginPath(); c.moveTo(...a); c.lineTo(...q); c.stroke(); }
    c.setLineDash([]); return q;
}
export function ilha(c, x, y, r, t = 0) {   // a ilhota da viagem inventada
    c.fillStyle = 'rgba(255,255,255,0.4)'; c.beginPath(); c.ellipse(x, y, r * (1.2 + Math.sin(t * 2) * 0.03), r * 0.9, 0, 0, 7); c.fill(); c.fillStyle = '#d9b977'; c.beginPath(); c.ellipse(x, y, r, r * 0.72, 0, 0, 7); c.fill(); c.fillStyle = '#ecd59c'; c.beginPath(); c.ellipse(x - r * 0.1, y - r * 0.12, r * 0.74, r * 0.48, 0, 0, 7); c.fill();
    c.strokeStyle = '#8a5c30'; c.lineWidth = r * 0.15; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + r * 0.12, y - r * 0.6, x + r * 0.3, y - r * 1.05); c.stroke(); for (let k = 0; k < 6; k++) { const a = k * PI / 3 + Math.sin(t * 1.3 + k) * 0.05; c.fillStyle = k % 2 ? '#4f9a4a' : '#3b7f3d'; c.save(); c.translate(x + r * 0.3, y - r * 1.05); c.rotate(a); c.beginPath(); c.ellipse(r * 0.36, 0, r * 0.4, r * 0.13, 0.15, 0, 7); c.fill(); c.restore(); }
}
/* Boneco com os pés em (x, y); `cara` troca só o rosto, quando as duas poses têm a mesma caixa */
export function boneco(c, pose, x, y, alt, { cara = null, balanco = 0, sombra = true } = {}) {
    const i = IMG[pose]; if (!i) return; c.save(); c.translate(x, y); c.rotate(balanco); const caixa = Math.abs(i.naturalWidth / i.naturalHeight - 512 / 832) < 0.004, h = caixa ? alt : alt * 0.95, w = h * i.naturalWidth / i.naturalHeight; if (sombra) { c.globalAlpha = 0.45; c.drawImage(mancha('8,6,14', 0.1), -w * 0.46, -alt * 0.06, w * 0.92, alt * 0.09); c.globalAlpha = 1; }
    c.drawImage(i, -w / 2, -h - (caixa ? 0 : alt * 0.025), w, h); const k = caixa && cara && cara !== pose && IMG[cara]; if (k) c.drawImage(k, 0, 0, k.naturalWidth, k.naturalHeight * 0.262, -w / 2, -h, w, h * 0.262); c.restore();
}
