// O que acontece dentro da caixa, sem tela: um objeto solto num trilho, com gravidade, atrito, rolamento e batida.
// As duas caixas recebem o mesmo balanço. Objetos iguais, partindo do mesmo ponto, se movem iguais: é o que torna o teste justo.
// Unidade: 1 = 10 cm. Valores do parecer de física (caderno da Parte 1 §7); a gravidade é mais lenta que a real, para dar tempo de ver.
export const MEIA = 1.5, ANGULO = 30 * Math.PI / 180, G = 34;
const lim = (v, a, b) => Math.min(b, Math.max(a, v));

/* peso em pedrinhas; mi: atrito (0 = rola); meia: meio comprimento; quique; bate: desenho e som da batida; forca: volume relativo */
export const COISAS = {
    madeira: { peso: 2, rola: true, mi: 0, meia: 0.25, quique: 0.4, bate: 'toc', forca: 0.6 },
    metal: { peso: 6, rola: true, mi: 0, meia: 0.25, quique: 0.3, bate: 'tum', forca: 1 },
    chaves: { peso: 2, mi: 0.29, meia: 0.5, quique: 0.15, bate: 'tlim', forca: 0.8 },
    livro: { peso: 4, mi: 0.45, meia: 0.5, quique: 0.05, bate: 'tof', forca: 0.7 },
    almofada: { peso: 1, mi: 0.67, meia: 1.0, quique: 0, bate: 'puf', forca: 0.35 },
    pedra: { peso: 14, mi: 0.5, meia: 0.5, quique: 0.1, bate: 'tum', forca: 1 },
    regua: { peso: 1, mi: 0.36, meia: 1.15, quique: 0.1, bate: 'toc', forca: 0.4 },
    pente: { peso: 1, mi: 0.36, meia: 1.1, quique: 0.1, bate: 'toc', forca: 0.4 },
    colher: { peso: 1, mi: 0.36, meia: 1.18, quique: 0.1, bate: 'toc', forca: 0.4 },
    segredo: { peso: 1, mi: 0.36, meia: 1.15, quique: 0.1, bate: 'toc', forca: 0.4 }   // o que Grauben guardou: o jogo nunca diz
};
/* As duas batem, correm e pesam igual? */
export const combinam = (a, b) => {
    if (!a || !b) return a === b;
    const x = COISAS[a], y = COISAS[b];
    return !!x.rola === !!y.rola && Math.abs(x.mi - y.mi) < 0.02 && Math.abs(x.meia - y.meia) < 0.08 && x.bate === y.bate && x.peso === y.peso;
};

export class Caixa {
    constructor() { this.por(null); }
    por(nome) { this.nome = nome; this.c = nome ? COISAS[nome] : null; this.x = 0; this.v = 0; this.giro = 0; }
    /* um passo; ang: inclinação; ax: tranco lateral da caixa. Devolve a força da batida (0 a 1) ou 0 */
    passo(dt, ang, ax) {
        const c = this.c; if (!c) return 0;
        const puxa = G * Math.sin(ang) - lim(ax, -34, 34), prende = c.mi * G * Math.cos(ang);
        if (Math.abs(this.v) < 0.02 && Math.abs(puxa) <= prende) { this.v = 0; return 0; }
        const s = Math.abs(this.v) < 0.02 ? Math.sign(puxa) : Math.sign(this.v), v = this.v + (c.rola ? puxa * 5 / 7 - this.v * 0.25 : puxa - s * prende) * dt;
        this.v = !c.rola && s * v < 0 ? 0 : v;
        const dx = this.v * dt, fim = MEIA - c.meia; this.x += dx; this.giro -= dx / c.meia;
        if (Math.abs(this.x) <= fim) return 0;
        const f = Math.abs(this.v), minimo = c.bate === 'puf' ? 0.3 : 0.9; this.x = Math.sign(this.x) * fim; this.v = f > minimo ? -this.v * c.quique : 0;
        return f > minimo ? lim(f / 8, 0.15, 1) : 0;
    }
}

/* A mão: a caixa segue o dedo por uma mola, passa do ponto e volta */
export class Gangorra {
    constructor() { this.a = new Caixa(); this.b = new Caixa(); this.alvo = 0; this.ang = 0; this.vel = 0; this.desl = 0; this.vd = 0; this.sobra = 0; this.prato = 0; this.balanca = false; }
    nivelar() { this.alvo = this.ang = this.vel = this.desl = this.vd = 0; for (const c of [this.a, this.b]) { c.x = c.v = 0; } }
    /* `bateu(qual, lado, forca)` a cada choque */
    passar(dt, bateu = () => {}) {
        this.sobra = Math.min(this.sobra + dt, 0.1);
        const h = 1 / 240;
        while (this.sobra >= h) {
            this.sobra -= h;
            this.vel += ((lim(this.alvo, -ANGULO, ANGULO) - this.ang) * 90 - this.vel * 11) * h; this.ang = lim(this.ang + this.vel * h, -ANGULO * 1.12, ANGULO * 1.12);
            const ax = ((Math.sin(this.alvo) * 1.3 - this.desl) * 48 - this.vd * 9); this.vd += ax * h; this.desl += this.vd * h;
            for (const [k, c] of [['a', this.a], ['b', this.b]]) { const f = c.passo(h, this.ang, ax * 0.9); if (f) bateu(k, Math.sign(c.x), f * c.c.forca, c.c.bate); }
        }
        const d = this.balanca ? lim(((this.a.c?.peso || 0) - (this.b.c?.peso || 0)) / 5, -1, 1) : 0, alvo = d && Math.abs(d) < 0.45 ? Math.sign(d) * 0.45 : d;
        this.prato += (alvo - this.prato) * (1 - Math.exp(-dt * 4));   // positivo: a caixa fechada desce
    }
}
