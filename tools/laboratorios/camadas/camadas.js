// O bolo de camadas, sem tela: grãos que caem, espalham e ficam por cima do que já estava; o tempo que volta; a dobra; a parede do túnel.
// Testado no Node (testar.mjs). O buraco: x de -LX a LX, z de -LZ (fundo) a LZ (frente), y de -FUNDO a 0. O corte passa em z = 0.
export const NX = 57, NZ = 29, LX = 2.15, LZ = 1.25, FUNDO = 1.95, CHEIO = -0.2, MAXIMO = 11;
const passoX = 2 * LX / (NX - 1), passoZ = 2 * LZ / (NZ - 1);
export const xDe = (i) => -LX + i * passoX, zDe = (j) => -LZ + j * passoZ;
/* repouso: a inclinação que cada um aguenta antes de escorregar; afunda: velocidade na água (a lama é mais fina, e desce mais devagar) */
export const MATERIAIS = {
    amarela: { repouso: 0.5, afunda: 1.7, espalha: 0.26 }, vermelha: { repouso: 0.5, afunda: 1.6, espalha: 0.26 },
    lama: { repouso: 0.2, afunda: 1.05, espalha: 0.42 }, branca: { repouso: 0.4, afunda: 1.35, espalha: 0.3 },
    carvao: { repouso: 0.3, afunda: 1.2, espalha: 0.3 }, verde: { repouso: 0.3, afunda: 1.2, espalha: 0.3 }
};
export const COISAS = { concha: { l: 0.56, a: 0.42 }, tatuzinho: { l: 0.7, a: 0.4 }, peixe: { l: 0.98, a: 0.44 }, folha: { l: 0.95, a: 0.42 } };

/* O buraco na pedra: fundo chato, paredes em curva */
export const pedra = (x, z) => { const r = Math.min(1, Math.pow(Math.abs(x / LX), 12) + Math.pow(Math.abs(z / LZ), 10)); return -FUNDO * (1 - r) + Math.sin(x * 3.1) * 0.025 * (1 - r); };
export const BASE = new Float32Array(NX * NZ); for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) BASE[j * NX + i] = pedra(xDe(i), zDe(j));
/* Quanto cabe no buraco, por altura: serve para dizer a grossura média de uma camada */
export const AREA = -BASE.reduce((a, b) => a + b, 0) * passoX * passoZ / FUNDO;

export class Bolo {
    constructor() { this.limpar(); }
    limpar() { this.camadas = []; this.coisas = []; this.eventos = []; this.alt = Float32Array.from(BASE); this.mexeu = 1; }
    /* A camada de cima, ou uma nova se a areia é outra ou se caiu alguma coisa no meio */
    camadaDe(mat) {
        const u = this.eventos[this.eventos.length - 1]; if (u && u.que === 'camada' && this.camadas[u.i].mat === mat) return this.camadas[u.i];
        if (this.camadas.length >= MAXIMO) return null; const c = { mat, t: new Float32Array(NX * NZ), volume: 0 };
        this.camadas.push(c); this.eventos.push({ que: 'camada', i: this.camadas.length - 1 }); return c;
    }
    /* Um punhado de grãos pousa em (x, z). Nunca some nem aparece areia: o que entra é o que fica */
    pousar(mat, x, z, volume, c = this.camadaDe(mat)) {
        if (!c) return false; const s = MATERIAIS[mat].espalha, r = Math.ceil(s * 2 / passoX), ci = Math.round((x + LX) / passoX), cj = Math.round((z + LZ) / passoZ); let soma = 0; const onde = [];
        for (let j = Math.max(1, cj - r); j <= Math.min(NZ - 2, cj + r); j++) for (let i = Math.max(1, ci - r); i <= Math.min(NX - 2, ci + r); i++) { const p = Math.exp(-((xDe(i) - x) ** 2 + (zDe(j) - z) ** 2) / (s * s)); soma += p; onde.push(j * NX + i, p); }
        if (!soma) return false; const k = volume / (soma * passoX * passoZ); for (let n = 0; n < onde.length; n += 2) { c.t[onde[n]] += onde[n + 1] * k; this.alt[onde[n]] += onde[n + 1] * k; } c.volume += volume; this.mexeu = 1; return true;
    }
    /* Escorrega: do mais alto para o vizinho mais baixo, só a camada de cima. `calma` 0 a 1: a água alisa tudo quando a areia para de cair */
    assentar(calma = 0, voltas = 1) {
        const c = this.camadas[this.camadas.length - 1]; if (!c) return 0; const rep = MATERIAIS[c.mat].repouso * (1 - calma) + 0.015, a = this.alt, t = c.t; let maior = 0;
        const troca = (p, q, lim) => { let d = a[p] - a[q]; if (d < 0) { const s = p; p = q; q = s; d = -d; } if (d <= lim) return; const v = Math.min(t[p], (d - lim) * 0.24); if (v <= 0) return; t[p] -= v; t[q] += v; a[p] -= v; a[q] += v; if (v > maior) maior = v; };
        // calma: a onda leva a areia de longe para longe, por isso os passos largos; sem calma, só o vizinho
        for (let n = 0; n < voltas; n++) for (const p of calma > 0.5 ? [9, 4, 2, 1] : [1]) for (let j = 1; j < NZ - 1; j++) for (let i = 1; i < NX - 1; i++) { const k = j * NX + i; if (i + p < NX - 1) troca(k, k + p, rep * passoX * p); if (j + p < NZ - 1) troca(k, k + p * NX, rep * passoZ * p); }
        if (maior > 1e-5) this.mexeu = 1; return maior;
    }
    /* Altura do que está lá agora em (x, z) */
    topo(x, z = 0) { const i = Math.min(NX - 1, Math.max(0, Math.round((x + LX) / passoX))), j = Math.min(NZ - 1, Math.max(0, Math.round((z + LZ) / passoZ))); return this.alt[j * NX + i]; }
    media(c) { return c.volume / AREA; }
    get grossas() { return this.camadas.filter(c => this.media(c) > 0.12).length; }
    get cheio() { return this.topo(0) > CHEIO - 0.12 || this.camadas.length >= MAXIMO; }
    /* Uma casca, um ossinho ou uma folha: pousa por cima de tudo o que já caiu. O lugar é o do corte (z = 0); se já houver outra ali, vai para o lado */
    livre(tipo, x) {
        const lim = 1.42, l = COISAS[tipo].l, livre = (v) => this.coisas.every(c => Math.abs(c.x - v) > (l + COISAS[c.tipo].l) / 2 + 0.03 || Math.abs(this.topo(v) - this.alturaDe(c)) > 0.5); x = Math.max(-lim, Math.min(lim, x));
        for (let d = 0; d < 3; d += 0.1) for (const s of [1, -1]) { const v = x + d * s; if (Math.abs(v) <= lim && livre(v)) return v; } return x;
    }
    soltar(tipo, x) { x = this.livre(tipo, x); const c = { tipo, x, depois: this.camadas.length }; this.coisas.push(c); this.eventos.push({ que: 'coisa', i: this.coisas.length - 1 }); return c; }
    /* A altura em que a coisa repousa: o topo do que havia antes dela */
    alturaDe(c, f = null) { const i = Math.round((c.x + LX) / passoX), k = (NZ - 1) / 2 * NX + i; let y = BASE[k]; for (let n = 0; n < c.depois; n++) y += this.camadas[n].t[k] * (f ? f[n] : 1); return y; }
    /* O peso de cima aperta tudo: cada camada fica mais fina, na mesma ordem */
    apertar(f) { for (const c of this.camadas) { c.volume *= f; for (let k = 0; k < c.t.length; k++) c.t[k] *= f; } this.alt = this.alturas(this.fim); this.mexeu = 1; }
    get fim() { return this.eventos.length; }
    /* Quanto de cada camada e coisa já existe no tempo T (0: antes de tudo; fim: agora) */
    em(T) { const f = { camadas: this.camadas.map(() => 0), coisas: this.coisas.map(() => 0) }; this.eventos.forEach((e, k) => { f[e.que === 'camada' ? 'camadas' : 'coisas'][e.i] = Math.max(0, Math.min(1, T - k)); }); return f; }
    /* O corte em z = 0: a linha da pedra e o topo de cada camada, no tempo T */
    corte(T = this.fim) {
        const f = this.em(T).camadas, j = (NZ - 1) / 2 * NX, linhas = [BASE.slice(j, j + NX)]; for (let c = 0; c < this.camadas.length; c++) { const a = linhas[c], b = new Float32Array(NX), t = this.camadas[c].t; for (let i = 0; i < NX; i++) b[i] = a[i] + t[j + i] * f[c]; linhas.push(b); } return linhas;
    }
    alturas(T) { const f = this.em(T).camadas, a = Float32Array.from(BASE); this.camadas.forEach((c, n) => { if (f[n]) for (let k = 0; k < a.length; k++) a[k] += c.t[k] * f[n]; }); return a; }
    /* Que camada está em (x, y) do corte; -1 na pedra, null no ar */
    camadaEm(x, y, T) { const l = this.corte(T), i = Math.max(0, Math.min(NX - 1, Math.round((x + LX) / passoX))); if (y <= l[0][i]) return -1; for (let c = 0; c < l.length - 1; c++) if (y <= l[c + 1][i]) return c; return null; }
    /* Volta ao estado depois de `n` acontecimentos, para continuar dali */
    cortarTempo(n) { this.eventos.length = Math.min(n, this.eventos.length); const c = this.eventos.filter(e => e.que === 'camada').length; this.camadas.length = c; this.coisas.length = this.eventos.length - c; this.alt = this.alturas(this.fim); this.mexeu = 1; }
    /* A receita do bolo: o que chegou, na ordem. Camadas finas demais não contam */
    get valem() { return this.eventos.map((e, k) => k).filter(k => { const e = this.eventos[k]; return e.que === 'coisa' || this.media(this.camadas[e.i]) > 0.06; }); }
    get receita() { return this.valem.map(k => { const e = this.eventos[k]; return e.que === 'camada' ? this.camadas[e.i].mat : this.coisas[e.i].tipo; }); }
}
/* Um bolo pronto, a partir da receita (areias e coisas, na ordem). `alt`: a grossura de cada areia */
export function assar(receita, alt = 0.4, sorte = Math.random) {
    const b = new Bolo(), n = 90; let lado = sorte() < 0.5 ? -1 : 1;
    for (const r of receita) { if (COISAS[r]) { b.soltar(r, lado * (0.35 + sorte() * 0.8)); lado = -lado; continue; } for (let k = 0; k < n; k++) b.pousar(r, (sorte() * 2 - 1) * (LX - 0.45), (sorte() * 2 - 1) * (LZ - 0.4), alt * AREA / n); b.assentar(1, 14); }
    return b;
}
/* Até onde duas receitas são iguais, contando de baixo para cima */
export const iguaisAte = (a, b) => { let n = 0; while (n < a.length && n < b.length && a[n] === b[n]) n++; return n; };

/* ---------- O bolo dobrado: camadas deitadas, de lado a lado, empurradas pelos lados ---------- */
export const GROSSA = 0.36;
export const dobra = (d, x, f = 1) => f * (d.a * Math.cos(d.k * x + d.fi) + d.b * x);
export const inclina = (d, x, f = 1) => f * (-d.a * d.k * Math.sin(d.k * x + d.fi) + d.b);
/* Três rodadas: inclinado, dobrado com o mais velho no alto, dobrado com o mais velho embaixo (para "o mais alto" não virar regra). lado: 1 ou -1 espelha */
export const RODADAS = [
    { d: { a: 0, k: 1, fi: 0, b: 0.5 }, velho: { i: 1, x: 1.25 }, novo: { i: 3, x: -1.2 } },
    { d: { a: 0.62, k: 1.75, fi: 0.95, b: 0 }, velho: { i: 1, x: -0.54 }, novo: { i: 3, x: 1.2 } },
    { d: { a: 0.42, k: 2.3, fi: 0.4, b: -0.12 }, velho: { i: 0, x: 1.15 }, novo: { i: 2, x: -0.25 } }
];
/* Onde fica a coisa que está sobre a camada i, com a dobra em f */
export const naDobra = (d, c, f) => c.i * GROSSA + GROSSA * 0.52 + dobra(d, c.x, f);

/* ---------- A parede do túnel: uma só, vista em três pedaços ---------- */
/* De baixo para cima. O achado de cada dia está numa camada; meu pessoal anda sempre no chão do pedaço */
export const PAREDE = [
    { mat: 'lama', t: 0.62 }, { mat: 'amarela', t: 0.3 }, { mat: 'verde', t: 0.5, achado: 'tatuzinho' }, { mat: 'branca', t: 0.24 }, { mat: 'vermelha', t: 0.36 }, { mat: 'lama', t: 0.2 },
    { mat: 'amarela', t: 0.52, achado: 'peixe' }, { mat: 'vermelha', t: 0.26 }, { mat: 'branca', t: 0.34 }, { mat: 'lama', t: 0.24 }, { mat: 'carvao', t: 0.5, achado: 'folha' }, { mat: 'amarela', t: 0.3 }, { mat: 'vermelha', t: 0.6 }, { mat: 'lama', t: 0.6 }
];
export const topos = PAREDE.reduce((l, c) => [...l, l[l.length - 1] + c.t], [0]);
export const ACHADOS = ['tatuzinho', 'peixe', 'folha'].map(n => { const i = PAREDE.findIndex(c => c.achado === n); return { tipo: n, i, y: (topos[i] + topos[i + 1]) / 2 }; });
export const PEDACO = 1.05;   // meia altura de cada pedaço
/* O pedaço está no lugar quando o deslocamento é zero; aqui, quanto da emenda combina (0 a 1) com o vizinho deslocado de `d` */
export function combina(n, d) {
    const a = ACHADOS[n - 1].y, b = ACHADOS[n].y, em = (y) => { let i = 0; while (i < PAREDE.length - 1 && topos[i + 1] < y) i++; return PAREDE[i].mat; }; let bem = 0, tudo = 0;
    for (let y = Math.max(a, b + d) - PEDACO; y < Math.min(a, b + d) + PEDACO; y += 0.02) { tudo++; if (em(y) === em(y - d)) bem++; } return tudo ? bem / tudo : 0;
}
