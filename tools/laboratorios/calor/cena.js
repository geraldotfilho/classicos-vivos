// O que se vê: túnel, coisas, bonecos, termômetro, faíscas de calor, escuro e caderno. Tudo em 2D; as medidas usam U, a unidade da tela.
import { mancha, corAos, redondo } from './tela.js';
import { risco, RISCOS } from './calor.js';

export const IMG = {};
const NOMES = ['tunel-d', 'tunel-p', 'cha', 'cantil', 'manta', 'martelo', 'meia', 'pedra', 'panela', 'lanterna', 'termometro', 'axel-ouve', 'axel-fala', 'axel-espanto', 'axel-sorri', 'tio-espera', 'tio-mede', 'tio-contente', 'tio-dorme', 'hans', 'axel-deita', 'mao', 'pagina'];
export const carregar = (aviso) => { let n = 0; return Promise.all(NOMES.map(nome => new Promise(fim => { const i = new Image(), ok = () => { aviso(++n / NOMES.length); fim(); }; i.onload = () => { IMG[nome] = i; (i.decode ? i.decode() : Promise.resolve()).then(ok, ok); }; i.onerror = ok; i.src = `./pintura/${nome}.webp`; }))); };

/* prop: largura ÷ altura; alt: altura na tela (em U); boca: onde a pontinha encosta, do pé para cima e do centro para o lado (fração da altura); borda: a beirada
   da frente, que cobre a pontinha mergulhada (de, até, altura dos lados e puxada do meio, em frações da pintura); incl: quanto o termômetro se deita para não
   tapar o rosto; cor: a forma provisória */
export const COISAS = {
    cha: { alt: 150, boca: [0.14, 0.74], borda: [0.3, 1, 0.13, 0.42], cor: '#b0633a' },
    pedra: { alt: 104, boca: [0, 0.86], cor: '#4b4654' },
    cantil: { alt: 150, boca: [0, 0.5], cor: '#7a5a34' },
    manta: { alt: 116, boca: [0, 0.6], cor: '#b08a7a' },
    martelo: { alt: 96, boca: [0, 0.5], cor: '#8a8f98' },
    meia: { alt: 112, boca: [0, 0.5], cor: '#d3b98a' },
    panela: { alt: 172, boca: [0, 0.68], borda: [0.12, 0.87, 0.2, 0.58], cor: '#51545c' },
    lanterna: { alt: 170, boca: [0, 0.5], cor: '#8a6a3a' },
    tio: { img: 'tio-dorme', alt: 176, boca: [-0.52, 0.34], incl: 0.75, cor: '#1f7f82', gente: true },
    hans: { img: 'hans', alt: 310, boca: [-0.19, 0.27], incl: -0.62, cor: '#8fb7cc', gente: true },
    axel: { img: 'axel-deita', alt: 164, boca: [0.26, 0.52], incl: -0.7, cor: '#a63d2c', gente: true }
};
const prop = (n, reserva = 1) => { const i = IMG[n]; return i ? i.naturalWidth / i.naturalHeight : reserva; };
export const medidasDe = (nome, U) => { const o = COISAS[nome], h = o.alt * U; return { h, w: h * prop(o.img || nome, o.gente && nome !== 'hans' ? 1.9 : 1) }; };
export const pontaDe = (nome, x, y, U) => { const o = COISAS[nome], h = o.alt * U; return [x + o.boca[0] * h, y - o.boca[1] * h]; };

/* Uma coisa com os pés em (x, y) */
export function coisa(c, nome, x, y, U, sombra = true) {
    const o = COISAS[nome], { w, h } = medidasDe(nome, U), i = IMG[o.img || nome];
    if (sombra) { c.globalAlpha = 0.5; c.drawImage(mancha('8,6,14', 0.1), x - w * 0.62, y - h * 0.13 - 6 * U, w * 1.24, Math.max(22 * U, h * 0.24)); c.globalAlpha = 1; }
    if (i) c.drawImage(i, x - w / 2, y - h, w, h);
    else { c.fillStyle = o.cor; redondo(c, x - w / 2, y - h, w, h, Math.min(w, h) * 0.3); c.fill(); }
}
/* A frente da caneca, por cima da pontinha mergulhada: tudo abaixo da curva da beirada */
export function frente(c, nome, x, y, U) {
    const o = COISAS[nome]; if (!o.borda) return; const { w, h } = medidasDe(nome, U), i = IMG[nome];
    const [x0, x1, yb, yc] = o.borda, a = x - w / 2, e = y - h; c.save(); c.beginPath(); c.moveTo(a, y); c.lineTo(a, e + h * yb); c.lineTo(a + w * x0, e + h * yb); c.quadraticCurveTo(a + w * (x0 + x1) / 2, e + h * yc, a + w * x1, e + h * yb); c.lineTo(a + w, y); c.closePath(); c.clip();
    if (i) c.drawImage(i, x - w / 2, y - h, w, h); else { c.fillStyle = o.cor; c.fillRect(x - w / 2, y - h, w, h); } c.restore();
}
/* O que está na panela: cor de chá ou de água, conforme as canecas */
export function caldo(c, x, y, U, chas, n) { const { w, h } = medidasDe('panela', U), cor = [[96, 140, 168], [158, 84, 30]], m = cor[0].map((v, k) => Math.round(v + (cor[1][k] - v) * chas)), e = 0.72 + 0.035 * Math.min(8, n); c.fillStyle = `rgb(${m})`; c.beginPath(); c.ellipse(x, y - h * (0.6 + 0.018 * Math.min(8, n)), w * 0.33 * e, h * 0.15 * e, 0, 0, 7); c.fill(); c.fillStyle = 'rgba(255,240,215,0.28)'; c.beginPath(); c.ellipse(x - w * 0.09, y - h * (0.625 + 0.018 * Math.min(8, n)), w * 0.12 * e, h * 0.04 * e, 0, 0, 7); c.fill(); }
export function tunel(c, w, h, zoom = 1, tinta = null) {
    const i = IMG[h > w ? 'tunel-p' : 'tunel-d'];
    if (i) {
        const e = Math.max(w / i.naturalWidth, h / i.naturalHeight) * zoom, a = i.naturalWidth * e, b = i.naturalHeight * e, x = (w - a) / 2, y = h - b + (b - h) * 0.42;
        if (h > w) c.drawImage(i, x, y, a, b);
        else { const W = i.naturalWidth, H = i.naturalHeight; c.drawImage(i, 0, 0, W, H * 0.68, x, y, a, b * 0.575 + 1); c.drawImage(i, 0, H * 0.68, W, H * 0.32, x, y + b * 0.575, a, b * 0.425); }   // deitado: estica o chão, para caber gente e coisas em cima dele
    }
    else { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#5c4a66'); g.addColorStop(0.45, '#8a5f4a'); g.addColorStop(1, '#4b3a3c'); c.fillStyle = g; c.fillRect(0, 0, w, h); }
    if (tinta) { c.globalCompositeOperation = 'soft-light'; c.fillStyle = tinta; c.fillRect(0, 0, w, h); c.globalCompositeOperation = 'source-over'; }
}
/* Boneco em pé: caixa de 512 × 832. As caras do Axel saem iguais nas poses: a de falar entra por cima da outra, como em stop-motion */
export function boneco(c, pose, x, y, alt, cara = null, balanco = 0, espelho = false) {
    const i = IMG[pose], w = alt * 512 / 832; c.save(); c.translate(x, y); c.rotate(balanco); if (espelho) c.scale(-1, 1);
    c.globalAlpha = 0.5; c.drawImage(mancha('8,6,14', 0.1), -w * 0.46, -alt * 0.075, w * 0.84, alt * 0.09); c.globalAlpha = 1;
    if (i && Math.abs(i.naturalWidth / i.naturalHeight - 512 / 832) > 0.004) { const a = alt * 0.95, l = a * i.naturalWidth / i.naturalHeight; c.drawImage(i, -l / 2, -a - alt * 0.025, l, a); }   // recorte justo: pés no meio
    else if (i) { c.drawImage(i, -w / 2, -alt, w, alt); const k = cara && cara !== pose && IMG[cara]; if (k) c.drawImage(k, 0, 0, k.naturalWidth, k.naturalHeight * 0.262, -w / 2, -alt, w, alt * 0.262); }
    else { c.fillStyle = pose.startsWith('axel') ? '#a63d2c' : '#1f7f82'; redondo(c, -w * 0.24, -alt * 0.7, w * 0.48, alt * 0.7, w * 0.12); c.fill(); c.fillStyle = '#a9714b'; c.beginPath(); c.arc(0, -alt * 0.8, alt * 0.11, 0, 7); c.fill(); }
    c.restore();
}

/* O termômetro, com a origem no centro da pontinha. Y(r): a altura do risco r, em U */
export const T = { Y: (r) => -(66 + r * 29), caixa: [-45, -362, 90, 334] };
export function termometro(c, x, y, t, U, { esc = 1, medidas = [], azul = null, pulso = 0, faltou = null, giro = 0 } = {}) {
    const u = U * esc; c.save(); c.translate(x, y); c.rotate(giro); c.scale(u, u);
    const i = IMG.termometro;
    if (i) c.drawImage(i, T.caixa[0], T.caixa[1], T.caixa[2], T.caixa[3]);
    else { c.fillStyle = '#6e4a34'; redondo(c, -39, -356, 78, 322, 14); c.fill(); }
    // o vidro, o risquinho e a pontinha
    c.fillStyle = 'rgba(238,246,248,0.92)'; redondo(c, -9, -336, 18, 330, 9); c.fill(); c.beginPath(); c.arc(0, 0, 19, 0, 7); c.fill();
    const topo = T.Y(Math.max(-0.6, Math.min(8.6, risco(t))));
    c.fillStyle = '#e02d25'; c.beginPath(); c.arc(0, 0, 14.5, 0, 7); c.fill(); redondo(c, -5, topo, 10, -topo, 5); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.75)'; c.beginPath(); c.arc(-5, -5, 4, 0, 7); c.fill(); redondo(c, -7, -330, 2.6, 312, 1.3); c.fill();
    c.strokeStyle = '#fff1d2'; c.lineCap = 'round'; c.lineWidth = 3.4; for (let r = 1; r <= RISCOS; r++) { const g = T.Y(r); c.beginPath(); c.moveTo(14, g); c.lineTo(28, g); c.moveTo(-14, g); c.lineTo(-28, g); c.stroke(); }
    if (pulso > 0) { c.globalAlpha = pulso; c.drawImage(mancha('255,226,140'), -46, topo - 46, 92, 92); c.globalAlpha = 1; }
    if (faltou !== null) { const g = T.Y(risco(faltou)); c.setLineDash([4, 6]); c.strokeStyle = '#e02d25'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, topo); c.lineTo(0, g); c.stroke(); c.setLineDash([]); }
    // as figurinhas das medidas, presas à direita, na altura em que o risquinho parou
    const vez = {}; for (const m of medidas) { const g = T.Y(m.r), n = Math.round(m.r * 2), k = vez[n] = (vez[n] ?? -1) + 1, px = 64 + k * 50, e = m.e ?? 1; c.strokeStyle = '#e02d25'; c.lineWidth = 3; if (!k) { c.beginPath(); c.moveTo(6, g); c.lineTo(px - 20, g); c.stroke(); } c.save(); c.translate(px, g); c.scale(e, e); c.fillStyle = '#fff6df'; c.beginPath(); c.arc(0, 0, 24, 0, 7); c.fill(); c.strokeStyle = '#c98f3a'; c.lineWidth = 3; c.stroke(); icone(c, m.nome, 0, 0, 36); c.restore(); }
    if (azul !== null) { const g = T.Y(azul); c.fillStyle = '#2f8fd8'; c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.moveTo(-12, g); c.lineTo(-40, g - 19); c.lineTo(-78, g - 19); c.lineTo(-78, g + 19); c.lineTo(-40, g + 19); c.closePath(); c.fill(); c.stroke(); c.lineWidth = 5; c.strokeStyle = '#2f8fd8'; c.beginPath(); c.moveTo(-12, g); c.lineTo(12, g); c.stroke(); }
    c.restore();
}
export function icone(c, nome, x, y, lado) {
    if (nome === 'mao') { const i = IMG['axel-fala']; if (i) { c.save(); c.beginPath(); c.arc(x, y, lado * 0.6, 0, 7); c.clip(); c.drawImage(i, 332, 356, 150, 150, x - lado * 0.6, y - lado * 0.6, lado * 1.2, lado * 1.2); c.restore(); return; } }
    const i = IMG[COISAS[nome]?.img || nome], p = i ? i.naturalWidth / i.naturalHeight : 1, w = p > 1 ? lado : lado * p, h = p > 1 ? lado / p : lado;
    if (i) c.drawImage(i, x - w / 2, y - h / 2, w, h); else { c.fillStyle = COISAS[nome]?.cor || '#a9714b'; c.beginPath(); c.arc(x, y, lado * 0.42, 0, 7); c.fill(); }
}

/* Faíscas de calor: vão sempre do mais quente para o mais frio, em número proporcional ao que passa */
export class Faiscas {
    constructor() { this.v = []; this.conta = 0; }
    soltar(dt, quanto, de, para, raio) { this.conta += Math.min(46, Math.abs(quanto) * 0.9 + (Math.abs(quanto) > 1.2 ? 2.5 : 0)) * dt; while (this.conta > 1 && this.v.length < 70) { this.conta--; const a = Math.random() * 7, r = raio * (0.4 + Math.random() * 0.6); this.v.push({ de: [de[0] + Math.cos(a) * r, de[1] + Math.sin(a) * r * 0.7], para, t: 0, vai: 0.45 + Math.random() * 0.3, s: 0.7 + Math.random() * 0.6 }); } }
    pintar(c, dt, U) {
        const m = mancha('255,170,60', 0.12); c.globalCompositeOperation = 'lighter';
        for (const f of this.v) { f.t += dt / f.vai; const u = Math.min(1, f.t), e = u * u * (3 - 2 * u), x = f.de[0] + (f.para[0] - f.de[0]) * e, y = f.de[1] + (f.para[1] - f.de[1]) * e - Math.sin(u * 3.14) * 14 * U, r = 15 * U * f.s; c.globalAlpha = Math.sin(Math.min(1, u * 1.15 + 0.08) * 3.05); if (c.globalAlpha > 0) c.drawImage(m, x - r, y - r, r * 2, r * 2); }
        c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; this.v = this.v.filter(f => f.t < 1);
    }
}
/* Fumacinha do chá: três fiapos que sobem */
export function fumaca(c, x, y, U, t, forca = 1) { const m = mancha('255,250,240'); for (let k = 0; k < 6; k++) { const u = (t * 0.28 + k / 6) % 1, r = (12 + u * 26) * U; c.globalAlpha = Math.sin(u * 3.14) * 0.5 * forca; c.drawImage(m, x + Math.sin(u * 5 + k * 2.1 + t * 0.7) * 13 * U - r, y - u * 120 * U - r, r * 2, r * 2); } c.globalAlpha = 1; }

/* O mapa do calor: por onde a pontinha passa, fica a cor do que ela sentiu. Uma tela pequena, esticada de uma vez */
export class Mapa {
    constructor() { this.k = document.createElement('canvas'); this.c = this.k.getContext('2d'); }
    limpar(w, h) { this.e = 1 / 6; this.k.width = Math.ceil(w * this.e); this.k.height = Math.ceil(h * this.e); this.ux = null; }
    marcar(x, y, u, U) { if (this.ux !== null && Math.hypot(x - this.ux, y - this.uy) < 14 * U && Math.abs(u - this.uu) < 0.05) return; this.ux = x; this.uy = y; this.uu = u; const r = 62 * U * this.e; this.c.globalAlpha = 0.5; this.c.drawImage(mancha(corAos(u), 0.2), x * this.e - r, y * this.e - r, r * 2, r * 2); }
    pintar(c, w, h) { c.globalAlpha = 0.95; c.imageSmoothingEnabled = true; c.drawImage(this.k, 0, 0, w, h); c.globalAlpha = 1; }
}

/* O caderno de Axel: quatro paradas; bolinhas azuis (palpite) e vermelhas (medida). q: { x, y, w, h } */
export const MAX = 5;
export const colunas = (q) => Array.from({ length: 4 }, (_, k) => { const passo = q.w * 0.215, x = q.x + q.w * 0.18 + k * passo; return { azul: x - passo * 0.19, verm: x + passo * 0.21, x, passo }; });
export const raioBola = (q) => Math.min(q.w * 0.041, q.h * 0.06);
export const alturaBola = (q, n) => q.y + q.h * 0.73 - (n - 0.5) * raioBola(q) * 2.18;
export function caderno(c, q, { azuis, vermelhas, vez, pede, linhas = 0, t = 0 }) {
    const R = raioBola(q); c.fillStyle = 'rgba(10,6,4,0.45)'; redondo(c, q.x - 6, q.y + 6, q.w + 16, q.h + 12, 24); c.fill(); c.fillStyle = '#9c4034'; redondo(c, q.x - 12, q.y - 12, q.w + 24, q.h + 24, 24); c.fill();
    c.save(); redondo(c, q.x, q.y, q.w, q.h, 14); c.clip(); if (IMG.pagina) c.drawImage(IMG.pagina, q.x, q.y, q.w, q.h); else { c.fillStyle = '#f0e2c4'; c.fillRect(q.x, q.y, q.w, q.h); } c.restore();
    const cs = colunas(q), base = q.y + q.h * 0.73; c.strokeStyle = '#6b4a30'; c.lineCap = 'round'; c.lineWidth = 4; c.beginPath(); c.moveTo(q.x + q.w * 0.05, base + 4); c.lineTo(q.x + q.w * 0.95, base + 4); c.stroke();
    // embaixo, o túnel que desce, com uma lanterninha em cada parada
    const fy = (k) => q.y + q.h * (0.81 + 0.038 * k); c.lineWidth = R * 0.95; c.strokeStyle = '#7d5a48'; c.beginPath(); c.moveTo(q.x + q.w * 0.05, fy(-0.55)); cs.forEach((o, k) => c.lineTo(o.x, fy(k))); c.lineTo(q.x + q.w * 0.95, fy(3.55)); c.stroke();
    cs.forEach((o, k) => { const aqui = k === vez; if (aqui) { c.globalAlpha = 0.65 + Math.sin(t * 4) * 0.2; c.drawImage(mancha('255,190,60'), o.x - R * 2.2, fy(k) - R * 2.2, R * 4.4, R * 4.4); c.globalAlpha = 1; } c.fillStyle = k <= vez ? '#ffc247' : '#b99a78'; c.beginPath(); c.arc(o.x, fy(k), R * 0.42, 0, 7); c.fill(); });
    const bola = (x, y, cor, luz) => { c.fillStyle = cor; c.beginPath(); c.arc(x, y, R * 0.94, 0, 7); c.fill(); c.fillStyle = luz; c.beginPath(); c.arc(x - R * 0.3, y - R * 0.32, R * 0.3, 0, 7); c.fill(); };
    cs.forEach((o, k) => {
        if (pede === k) { c.fillStyle = `rgba(47,143,216,${0.13 + Math.sin(t * 4) * 0.05})`; redondo(c, o.azul - R * 1.5, alturaBola(q, MAX) - R * 1.5, R * 3, base - alturaBola(q, MAX) + R * 1.5, R); c.fill(); c.strokeStyle = 'rgba(47,143,216,0.75)'; c.lineWidth = 2.5; c.setLineDash([5, 6]); for (let n = 1; n <= MAX; n++) if (n > (azuis[k] || 0)) { c.beginPath(); c.arc(o.azul, alturaBola(q, n), R * 0.86, 0, 7); c.stroke(); } c.setLineDash([]); }
        for (let n = 1; n <= (azuis[k] || 0); n++) bola(o.azul, alturaBola(q, n), '#2f8fd8', 'rgba(255,255,255,0.6)');
        for (let n = 1; n <= (vermelhas[k] || 0); n++) bola(o.verm, alturaBola(q, n), '#e02d25', 'rgba(255,255,255,0.6)');
    });
    if (linhas > 0) for (const [cor, v, lado] of [['#2f8fd8', azuis, 'azul'], ['#e02d25', vermelhas, 'verm']]) {
        c.save(); c.beginPath(); c.rect(q.x, q.y, q.w * linhas, q.h); c.clip(); c.strokeStyle = cor; c.lineWidth = R * 0.42; c.lineJoin = 'round'; c.beginPath();
        cs.forEach((o, k) => { const y = alturaBola(q, v[k]) - R * 1.5; if (lado === 'azul') { c.lineTo(o.azul - R * 1.1, y); c.lineTo(o.azul + R * 1.3, y); } else c.lineTo(o.verm, y); }); c.stroke(); c.restore();
    }
}
