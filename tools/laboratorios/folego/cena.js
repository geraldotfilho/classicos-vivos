// O que se vê: monta os valores do mundo (bolhas, cantinhos, dedo) para a placa e põe por cima a jangada, o vapor e os respingos.
import { MAXB, MAXC, MAXD } from './tela.js';
import { R1, oco } from './folego.js';

const NOMES = ['jangada-espera', 'jangada-segura', 'jangada-susto', 'jangada-alegre', 'vapor'], TEXTURAS = ['fundo', 'corte', 'lava'];
/* Sem a pintura (ou antes dela), uma forma simples no lugar */
function provisoria(nome) {
    const k = document.createElement('canvas'), c = k.getContext('2d'), massa = (cores) => { k.width = k.height = 512; c.fillStyle = cores[0]; c.fillRect(0, 0, 512, 512); let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 260; i++) { c.fillStyle = cores[1 + Math.floor(r() * (cores.length - 1))]; c.globalAlpha = 0.35; c.beginPath(); c.ellipse(r() * 512, r() * 512, 20 + r() * 60, 8 + r() * 26, r() * 3, 0, 7); c.fill(); } };
    if (nome === 'fundo') massa(['#4a3a44', '#3a2d38', '#5a4650', '#64505a']); else if (nome === 'corte') massa(['#7a5648', '#8a6452', '#6a4a42', '#94705a']); else if (nome === 'lava') massa(['#d9552a', '#e8702e', '#c23f22', '#f0903c', '#b8361f']);
    else if (nome === 'vapor') { k.width = k.height = 128; const g = c.createRadialGradient(56, 50, 6, 64, 64, 62); g.addColorStop(0, '#fff'); g.addColorStop(0.7, 'rgba(240,225,215,0.9)'); g.addColorStop(1, 'rgba(220,200,190,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); }
    else { k.width = 600; k.height = 450; c.fillStyle = '#8a5a34'; c.fillRect(20, 370, 560, 60); const b = nome.endsWith('segura') ? 60 : 0; [['#a63d2c', 160], ['#1f7f82', 300], ['#8fb7cc', 440]].forEach(([cor, x]) => { c.fillStyle = cor; c.fillRect(x - 42, 200 + b, 84, 175 - b); c.fillStyle = '#c08a62'; c.beginPath(); c.arc(x, 160 + b, 40, 0, 7); c.fill(); if (nome.endsWith('alegre') || nome.endsWith('susto')) c.fillRect(x - 60, 90 + b, 20, 120); }); }
    return k;
}
export function carregar(tela, aviso) {
    const todos = [...TEXTURAS, ...NOMES]; let n = 0;
    return Promise.all(todos.map(nome => new Promise(fim => { const i = new Image(), pronto = (img) => { tela.textura(nome, img, TEXTURAS.includes(nome)); aviso(++n / todos.length); fim(); }; i.onload = () => (i.decode ? i.decode() : Promise.resolve()).then(() => pronto(i), () => pronto(i)); i.onerror = () => { console.warn('sem pintura:', nome); pronto(provisoria(nome)); }; i.src = `./pintura/${nome}.webp`; })));
}

export class Cena {
    constructor(tela) { this.tela = tela; this.vapores = []; this.pose = 'espera'; this.antes = null; this.troca = 1; this.dedos = []; this.B = new Float32Array(MAXB * 4); this.A = new Float32Array(MAXB * 2); this.C = new Float32Array(MAXC * 4); this.D = new Float32Array(MAXD * 4); this.V = new Float32Array(24 * 4); this.piscou = new Map(); this.bojo = 0; }
    fazer(pose) { if (pose === this.pose) return; this.antes = this.pose; this.pose = pose; this.troca = 0; }
    /* Baforada em volta da jangada: n nuvens, saindo de x (U), para os lados e para cima */
    baforada(n, x = 0, forca = 1) { for (let i = 0; i < n; i++) { const s = i % 2 ? 1 : -1; this.vapores.push({ x: x + s * (30 + Math.random() * 170 * forca), y: -8, vx: s * (30 + Math.random() * 130) * forca, vy: (70 + Math.random() * 170) * forca, r: 26 + Math.random() * 34 * forca, t: 0, T: 0.9 + Math.random() * 0.8, g: Math.random() * 6, vg: (Math.random() - 0.5) * 2 }); } if (this.vapores.length > 26) this.vapores.splice(0, this.vapores.length - 26); }
    arrastar(x, y, vx, vy) { this.dedos.push([x, y, vx, vy]); if (this.dedos.length > MAXD) this.dedos.shift(); }
    piscar(c, i) { this.piscou.set(c.id * 100 + i, 1); }

    /* v: o vulcão; o: { anc: linha da jangada (px), U, cam, cortina, pulso, luz, calor, escolhe } */
    pintar(v, o, dt, t) {
        const { tela, B, A, C, D, V } = this, { U, cam } = o; let n = 0, nc = 0, nv = 0, nd = 0;
        const bolha = (x, y, r, cola, e = 1, inteiro = 0) => { if (n >= MAXB) return; B.set([x, y - cam, r, cola], n * 4); A.set([e, inteiro], n * 2); n++; };
        for (const c of v.cantos) {
            if (nc >= MAXC) break; const q = oco(c, v.L), ys = q.y - cam; if (ys > o.anc / U + 160 || ys < -(tela.h - o.anc) / U - 160) continue; C.set([q.x, ys, q.hw, q.hh], nc++ * 4);
            const cheio = c.falta !== null, some = cheio ? Math.max(0, 1 - c.falta / 0.35) : 0, mostra = o.escolhe === c ? c.n : c.cheias;
            for (let i = 0; i < c.forma; i++) {
                const [x, y] = v.covinha(c, i), usa = i < c.n; if (usa && nv < 24) V.set([x, y - cam, R1 * 0.95, 1], nv++ * 4); else if (o.escolhe === c && nv < 24) V.set([x, y - cam, R1 * 0.95, 0.35], nv++ * 4); if (!usa) continue;
                const k = c.id * 100 + i, p = this.piscou.get(k) || 0; if (p) { p - dt * 3.2 > 0 ? this.piscou.set(k, p - dt * 3.2) : this.piscou.delete(k); }
                const treme = cheio ? Math.sin(t * 46 + i * 2) * 1.6 : 0;
                if (i < mostra) bolha(x + treme + (q.x - x) * some * 0.35, y + (q.y - y) * some * 0.35, R1 * (1 + p * 0.26 + some * 0.12), cheio ? 6 + some * 46 : 2.5, 1, 0.2);
                else if (i === c.cheias && c.vivo && !cheio) { const cresce = Math.sqrt(Math.max(0, c.gas - c.cheias)); if (cresce > 0.12) bolha(x, y, R1 * cresce, 2, 1, 0.4); }
            }
        }
        const bs = [...v.bolhas].sort((a, b) => b.n - a.n); let g = [0, 0, 160];
        for (const b of bs) { const r = v.r(b), sobe = Math.min(1, Math.max(0, b.vy) / 260), tr = b.treme ? (b.treme = Math.max(0, b.treme - dt * 2.4)) : 0, q = v.tranco?.b === b, e = (1 + sobe * 0.13 + Math.sin(tr * 16) * tr * 0.16) * (q ? 0.86 : 1); bolha(b.x, b.y, r * (1 + tr * 0.06), Math.min(46, 12 + r * 0.3), e, 0); if (b.n >= 4) { const f = v.f(b), k = Math.max(0, 1 - f / (r * 1.9)); if (k * 26 > g[1]) g = [b.x, k * 26, r * 1.3]; } }
        this.dedos = this.dedos.filter(d => { const k = Math.exp(-dt * 2.6); d[2] *= k; d[3] *= k; return Math.hypot(d[2], d[3]) > 0.6; }); for (const d of this.dedos) D.set([d[0], d[1] - cam, d[2], d[3]], nd++ * 4);
        const sup = v.alt + v.boia - cam, m = { uU: U, uAnc: o.anc, uCam: cam, uSup: sup, uL: v.L, uT: t % 1000, uCortina: o.cortina, uPulso: o.pulso, uLuz: o.luz, uCalor: o.calor, uG: [...g, 0], n, B, A, nc, C, nd, D, nv, V };
        tela.mundo(m);
        if ((this.fervura = (this.fervura || 0) - dt) < 0) { this.fervura = 0.5 + Math.random() * 0.6; const l = v.L * 0.9; this.vapores.push({ x: (Math.random() * 2 - 1) * l, y: -6, vx: 0, vy: 46, r: 20 + Math.random() * 12, t: 0, T: 2.2, g: Math.random() * 6, vg: 0.4, fraco: 0.42 }); }   // a água ferve sempre um pouco
        this.vapor(dt, o, sup, false); this.jangada(v, o, sup + g[1] * 0.8, dt, t); tela.mundo(m, true); this.vapor(0, o, sup, true);
    }
    vapor(dt, { anc, U }, sup, frente) { const X = this.tela.w / 2; this.vapores = this.vapores.filter(p => (p.t += dt) < p.T); this.vapores.forEach((p, i) => { p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 1 - dt * 1.6; p.vy *= 1 - dt * 1.1; p.g += p.vg * dt; if ((i % 2 === 0 && Math.abs(p.x) > 215 - p.y * 0.2) !== frente) return; const u = p.t / p.T, r = p.r * (0.6 + u * 1.5) * U; this.tela.figura('vapor', X + p.x * U, anc - (sup + p.y) * U, r * 2, r * 2 * this.prop('vapor'), { rot: p.g, alfa: Math.min(1, u * 8) * (1 - u) ** 0.8 * (p.fraco || 0.95), cor: [1, 0.93, 0.88] }); }); }
    prop(n) { const T = this.tela.tex[n]; return T ? T.h / T.w : 1; }
    jangada(v, { anc, U, larg = 430, rebolo = 0 }, sup, dt, t) {
        this.troca = Math.min(1, this.troca + dt * 7); const w = larg * U, x = this.tela.w / 2 + Math.sin(t * 0.7) * 5 * U, y = anc - (sup - 40) * U, rot = v.giro * 0.5 + Math.sin(t * 1.1) * 0.012 + rebolo, s = 1 + Math.sin(this.troca * 3.14) * 0.05;
        const nome = `jangada-${this.troca < 0.35 && this.antes ? this.antes : this.pose}`; this.tela.figura(nome, x, y, w * (2 - s), w * this.prop(nome) * s, { pe: [0.5, 0.965], rot, quente: 1 });
    }
}
