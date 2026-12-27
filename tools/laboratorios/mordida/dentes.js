// A conta da mordida, sem tela: testada no Node (testar.mjs). Uma unidade = 10 centímetros. As bocas são medidas no tamanho
// "de verdade" (escala 1); as de brinquedo são as mesmas, menores: dente, vão e focinho encolhem juntos.
export const BRINQUEDO = 0.29, AXEL = 15, JANGADA = 30, CABECAS = 5;          // Axel deitado: 1,5 m; a jangada: 3 m; quantas cabeças num bicho parecido
export const BARRA = { L: 7.4, P: 1.6, A: 0.62 }, NX = 260, NZ = 48, FILA = 0.22;   // a barra (comprida, funda, alta) e onde passa a fila de dentes
export const xDe = (i) => (i / (NX - 1) - 0.5) * BARRA.L, zDe = (j) => (j / (NZ - 1) - 0.5) * BARRA.P;

const fila = (n, passo, op) => Array.from({ length: n }, (_, i) => ({ x: (i - (n - 1) / 2) * passo, ...op }));
/* r: meia largura do dente; e: meia espessura; h: altura. `corpo`: a altura do focinho atrás e na ponta (só para desenhar) */
export const BOCAS = {
    ponta: { forma: 'ponta', l: 18, dentes: fila(11, 1.5, { r: 0.5, e: 0.5, h: 1.15 }), aperta: 1, cor: '#4f9aa8', corpo: [3.3, 1.15] },
    chato: { forma: 'chato', l: 16.5, dentes: fila(6, 2.45, { r: 1.08, e: 1.0, h: 0.8 }), aperta: 1, cor: '#d99a3d', corpo: [4, 2.6] },
    serra: { forma: 'serra', l: 17, dentes: fila(12, 1.25, { r: 0.625, e: 0.15, h: 1.3 }), aperta: 1, cor: '#c65f49', corpo: [3.9, 1.8] },
    dentao: { forma: 'ponta', l: 17, dentes: [-6.4, -5.2, -4, -2.8, -1.6, 0.4, 2.6, 3.8, 5, 6.2].map(x => x === 0.4 ? { x, r: 0.85, e: 0.85, h: 1.9 } : { x, r: 0.45, e: 0.45, h: 1.35 }), aperta: 1, cor: '#8a6bb0', corpo: [3.8, 1.7] }
};
/* A mesma boca sem alguns dentes */
export const semDentes = (b, faltas) => ({ ...b, dentes: b.dentes.filter((_, i) => !faltas.includes(i)), faltas });
export const maior = (b) => Math.max(...b.dentes.map(d => d.h));

/* A que altura, acima da ponta do dente, fica a superfície dele a (u, v) do centro. Fora do dente: infinito */
export function perfil(forma, d, u, v) {
    if (forma === 'chato') { const a = Math.abs(u) / d.r, b = Math.abs(v) / d.e, m = Math.pow(a ** 6 + b ** 6, 1 / 6); return m > 1 ? Infinity : d.h * Math.max(0.03 * m, (m - 0.86) / 0.14); }
    if (forma === 'serra') { const a = Math.abs(u) / d.r, b = Math.abs(v) / d.e; return a > 1.001 || b > 1 ? Infinity : d.h * Math.min(1, a * 0.9 + 0.09 * Math.abs(Math.sin(a * 9.4)) + 0.25 * b * b); }
    const m = Math.hypot(u / d.r, v / d.e), k = 0.22; return m > 1 ? Infinity : d.h * (Math.sqrt(m * m + k * k) - k) / (Math.sqrt(1 + k * k) - k);
}

/* A barra: a altura de cada pontinho dela */
export class Barra {
    constructor({ janela = null } = {}) {
        this.janela = janela; this.lisa = new Float32Array(NX * NZ);
        for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) {
            const x = xDe(i), z = zDe(j), q = Math.min(BARRA.L / 2 - Math.abs(x), 9), w = BARRA.P / 2 - Math.abs(z), r = 0.2, beira = (d) => d >= r ? 0 : r - Math.sqrt(Math.max(0, r * r - (r - d) * (r - d)));
            this.lisa[j * NX + i] = this.fora(x) ? 0 : BARRA.A - Math.max(beira(q), beira(w)) + 0.012 * Math.sin(x * 2.1 + z * 1.7) + 0.008 * Math.sin(x * 5.3 - z * 4);
        }
        this.h = this.lisa.slice(); this.marcas = [];
    }
    /* Um ferro quebrado só existe dentro da janela */
    fora(x) { return !!this.janela && (x < this.janela[0] + 0.05 * Math.sin(x * 40) || x > this.janela[1]); }
    volume() { let s = 0; for (const v of this.h) s += v; return s * (BARRA.L / (NX - 1)) * (BARRA.P / (NZ - 1)); }
    em(x, z) { const i = Math.round((x / BARRA.L + 0.5) * (NX - 1)), j = Math.round((z / BARRA.P + 0.5) * (NZ - 1)); return i < 0 || j < 0 || i >= NX || j >= NZ ? 0 : this.h[j * NX + i]; }
    /* Percorre os pontinhos a até `raio` de (x, z) */
    perto(x, z, rx, rz, f) {
        const di = BARRA.L / (NX - 1), dj = BARRA.P / (NZ - 1), i0 = Math.max(0, Math.ceil((x - rx + BARRA.L / 2) / di)), i1 = Math.min(NX - 1, Math.floor((x + rx + BARRA.L / 2) / di)), j0 = Math.max(0, Math.ceil((z - rz + BARRA.P / 2) / dj)), j1 = Math.min(NZ - 1, Math.floor((z + rz + BARRA.P / 2) / dj));
        for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) f(j * NX + i, xDe(i) - x, zDe(j) - z);
    }
    /* Morder: a gengiva para a `vao` acima da barra. Cada dente deixa a forma dele, e a massa que sai do buraco sobe em volta */
    morder(boca, { x = 0, s = 1, fundo = 1, sobe = true } = {}) {
        const vao = this.vaoDe(boca, s, fundo), corta = boca.forma === 'serra' && fundo >= 1; let x0 = Infinity, x1 = -Infinity;
        for (const d of boca.dentes) {
            const X = x + d.x * s, R = d.r * s, E = d.e * s; let saiu = 0; x0 = Math.min(x0, X - R); x1 = Math.max(x1, X + R);
            const toca = (k, u, v) => { const y = BARRA.A + vao + (perfil(boca.forma, d, u / s, v / s) - d.h) * s; if (y < this.h[k]) { saiu += this.h[k] - y; this.h[k] = Math.max(0, y); } };
            this.perto(X, FILA, R, E, toca); if (saiu <= 0) continue; const fundoAqui = Math.max(0, d.h * s - vao); if (Math.abs(X) < BARRA.L / 2 && !this.fora(X)) this.marcas.push({ x: X, r: Math.max(0.05, R * (boca.forma === 'ponta' ? fundoAqui / (d.h * s) : 1)), fundo: fundoAqui, forma: boca.forma, quem: boca });
            if (sobe) {   // a beirinha que sobe: metade do que saiu; o resto a massa engole, mais apertada
                const L = Math.min(0.16, 0.09 + R * 0.25), pesos = []; let soma = 0;
                this.perto(X, FILA, R + 3 * L, E + 3 * L, (k, u, v) => { const m = Math.hypot(u / R, v / E), fora = (m - 1) * Math.min(R, E); if (fora < 0 || this.h[k] < BARRA.A * 0.5) return; const p = Math.exp(-((fora / L) ** 2)); pesos.push([k, p]); soma += p; });
                for (const [k, p] of pesos) this.h[k] += Math.min(0.09, saiu * 0.5 * p / soma);
            }
        }
        if (corta) for (let j = 0; j < NZ; j++) if (zDe(j) > FILA - 0.02) for (let i = 0; i < NX; i++) if (xDe(i) > x0 && xDe(i) < x1) this.h[j * NX + i] = 0;   // as serrinhas de cima e de baixo se encontram: o pedaço da frente sai
        return { x0, x1, corta };
    }
    /* A quanto da barra a gengiva chega quando a boca fecha: `fundo` é a parte do dente que entra */
    vaoDe(boca, s, fundo = 1) { return maior(boca) * s * (1 - fundo) + 0.015; }
    /* O dedo passa e a massa volta a ficar lisa */
    alisar(x, r = 0.62) { let mudou = 0; this.perto(x, 0, r, 9, (k, u) => { const f = Math.min(1, 1.4 * (1 - Math.abs(u) / r)), a = this.h[k]; this.h[k] += (this.lisa[k] - a) * f; mudou += Math.abs(this.h[k] - a); }); this.marcas = this.marcas.filter(m => Math.abs(m.x - x) > r * 0.5); return mudou; }
}

/* A boca encosta numa barra dura, com o meio dela em x: até onde a gengiva desce? Para no primeiro dente que bater.
   Devolve o vão que sobra, o quanto desceu (0 = os dentes só encostam) e quantos furos ficaram com um dente dentro */
export function encostar(boca, s, ferro, x) {
    let vao = 0, sobre = 0;
    for (const d of boca.dentes) { const X = x + d.x * s; let em = false; ferro.perto(X, FILA, d.r * s, d.e * s, (k, u, v) => { const p = perfil(boca.forma, d, u / s, v / s); if (p === Infinity || ferro.lisa[k] < 0.3) return; em = true; vao = Math.max(vao, ferro.h[k] - BARRA.A + (d.h - p) * s); }); if (em) sobre++; }
    const desceu = maior(boca) * s - vao, cheios = ferro.marcas.filter(m => boca.dentes.some(d => Math.abs(x + d.x * s - m.x) < Math.max(0.09, m.r * 0.75))).length;
    return { vao, desceu, sobre, cheios };
}
/* O melhor lugar da boca no ferro: experimenta cada dente em cada furo e fica onde ela desce mais (e, no empate, enche mais furos).
   Boca pendurada para fora não vale: quase todos os dentes que cabem em cima do ferro têm de estar em cima dele */
export function melhor(boca, s, ferro) {
    const l = []; for (const d of boca.dentes) for (const m of ferro.marcas) { const x = m.x - d.x * s; l.push({ ...encostar(boca, s, ferro, x), x }); }
    const cabem = Math.max(...l.map(r => r.sobre)); let b = null; for (const r of l) { r.nota = Math.round(r.desceu * 25) * 100 + r.cheios * 10 - Math.abs(r.x); if (r.sobre >= cabem * 0.7 && (!b || r.nota > b.nota)) b = r; } return b;
}
/* Serve? Ela desce tanto quanto desceu quem mordeu. `todos`: e enche todos os furos (quem mordeu foi ela só) */
export function serve(boca, s, ferro, todos = true, fundo = ferro.fundoDe) { const r = melhor(boca, s, ferro); return { ...r, serve: r.desceu >= maior(boca) * s * fundo * 0.8 && (!todos || r.cheios === ferro.marcas.length) }; }

/* O ferro da história: mordido pela boca de ponta no tamanho de verdade. Só cinco dentes pegaram nele, e o do meio caiu no meio */
const ferroCom = (mordidas, janela) => { const f = new Barra({ janela }); f.fundoDe = mordidas[0][3]; for (const [b, x, s, fundo] of mordidas) f.morder(b, { x, s, fundo, sobe: false }); return f; };
export const ferroDaHistoria = () => ferroCom([[BOCAS.ponta, 0, 1, 0.42]]);

/* ---------- Degraus ---------- */
const P = BOCAS.ponta; export const MEIA = 0.4;   // a escala das bocas dos degraus
/* 1. Falta um dente: `bocas` são os dentes que faltam em cada uma; janela: o pedaço de ferro que sobrou */
export const FALTAS = [
    { bocas: [[2], [5], [8]], certa: 0 }, { bocas: [[2], [4], [7]], certa: 2 },
    { bocas: [[3, 5], [3, 6], [4, 7]], certa: 1 }, { bocas: [[2, 7], [2, 4], [6, 7]], certa: 0 },
    { bocas: [[1], [4], [9]], certa: 1, janela: [-2.1, 1.5] }, { bocas: [[2, 4], [2, 5], [2, 7]], certa: 1, janela: [-2.7, 1.5] }
];
export function rodadaFalta(r) { const bocas = r.bocas.map(f => semDentes(P, f)); return { bocas, certa: r.certa, ferro: ferroCom([[bocas[r.certa], 0, MEIA, 0.65]], r.janela) }; }
/* 2. Duas mordidas no mesmo ferro: quatro bocas, e só duas morderam */
export const QUATRO = [{ boca: P, s: 0.28, fundo: 0.75 }, { boca: { ...P, cor: '#5b8f5a' }, s: 0.46, fundo: 0.65 }, { boca: BOCAS.dentao, s: 0.36, fundo: 0.6 }, { boca: BOCAS.chato, s: 0.33, fundo: 0.35 }];
export const DUAS = [[1, 3, -0.4, 0.6], [0, 2, 0.5, -0.3], [1, 2, 0.3, -0.5], [0, 1, -0.7, 0.35], [0, 3, 0.9, -0.5]];
export function rodadaDuas([a, b, xa, xb]) { const de = (k, x) => [QUATRO[k].boca, x, QUATRO[k].s, QUATRO[k].fundo]; return { quais: [a, b], ferro: ferroCom([de(a, xa), de(b, xb)]) }; }
/* 3. O que cada boca consegue: segura, quebra ou corta; ou não consegue, e por quê */
export const COMIDAS = ['peixe', 'concha', 'alga'];
export const COME = { ponta: { peixe: 'segura', concha: 'nada', alga: 'fura' }, chato: { peixe: 'escapa', concha: 'quebra', alga: 'amassa' }, serra: { peixe: 'corta', concha: 'nada', alga: 'corta' } };
export const consegue = (forma, comida) => ['segura', 'quebra', 'amassa', 'corta'].includes(COME[forma][comida]);
/* Quantas cabeças de tamanho l cabem num corpo, e quanto dão em jangadas */
export const corpo = (cabeca, n = CABECAS) => cabeca * n;
