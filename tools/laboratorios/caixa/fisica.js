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
const ORDEM = Object.keys(COISAS);
/* O que vai na caixa escreve-se assim: null ou 'nada', 'chaves', 'madeira+chaves' */
export const lista = (k) => !k || k === 'nada' ? [] : k.split('+');
export const peso = (k) => lista(k).reduce((s, n) => s + COISAS[n].peso, 0);
const iguais = (a, b) => { const x = COISAS[a], y = COISAS[b]; return !!x.rola === !!y.rola && Math.abs(x.mi - y.mi) < 0.02 && Math.abs(x.meia - y.meia) < 0.08 && x.bate === y.bate && x.peso === y.peso; };
/* As duas batem, correm e pesam igual? A ordem não importa */
export const combinam = (a, b) => {
    const x = lista(a), y = lista(b); if (x.length !== y.length) return false;
    for (const n of x) { const k = y.findIndex(m => iguais(n, m)); if (k < 0) return false; y.splice(k, 1); }
    return true;
};

/* Medidas de fora da caixa e da balança. Girando, um canto desce: a caixa sobe o que ele desceu e nunca encosta no prato */
export const FORA = { meia: MEIA + 0.12, alto: 0.62, tampa: 0.75 }, LADO = 2.0, ALT = 1.5, PRATO = 0.77, DESCE = 0.34;
const QX = FORA.meia + 0.07, QY = FORA.alto + 0.06;
export const levantar = (ang) => QX * Math.sin(Math.abs(ang)) + QY * Math.cos(ang) - QY;
/* Os quatro cantos (com a tampa) de uma caixa no lugar `s` (-1 ou 1), para o teste provar que nada se atravessa */
export const cantos = (s, ang, y, dx = 0) => [[-QX, -QY], [QX, -QY], [QX, FORA.tampa], [-QX, FORA.tampa]].map(([a, b]) => [s * LADO + dx + a * Math.cos(ang) + b * Math.sin(ang), y - a * Math.sin(ang) + b * Math.cos(ang)]);

/* Um objeto solto no trilho */
class Solto {
    constructor(nome) { this.nome = nome; this.c = COISAS[nome]; this.x = this.v = this.giro = 0; }
    /* um passo; ang: inclinação; ax: tranco lateral da caixa. Devolve a força da batida (0 a 1) ou 0 */
    passo(dt, ang, ax) {
        const c = this.c, puxa = G * Math.sin(ang) - lim(ax, -34, 34), prende = c.mi * G * Math.cos(ang);
        if (Math.abs(this.v) < 0.02 && Math.abs(puxa) <= prende) { this.v = 0; return 0; }
        const s = Math.abs(this.v) < 0.02 ? Math.sign(puxa) : Math.sign(this.v), v = this.v + (c.rola ? puxa * 5 / 7 - this.v * 0.25 : puxa - s * prende) * dt;
        this.v = !c.rola && s * v < 0 ? 0 : v;
        const dx = this.v * dt, fim = MEIA - c.meia; this.x += dx; this.giro -= dx / c.meia;
        if (Math.abs(this.x) <= fim) return 0;
        const f = Math.abs(this.v), minimo = c.bate === 'puf' ? 0.3 : 0.9; this.x = Math.sign(this.x) * fim; this.v = f > minimo ? -this.v * c.quique : 0;
        return f > minimo ? lim(f / 8, 0.15, 1) : 0;
    }
}
/* A caixa e a mão que a segura: a caixa segue o dedo por uma mola, passa do ponto e volta. Duas coisas dentro correm em
   trilhos lado a lado (uma na frente, outra atrás) e não se esbarram */
export class Caixa {
    constructor() { this.por(null); this.nivelar(); }
    /* sempre na mesma ordem, para dois papéis iguais ficarem iguais no desenho também */
    por(k) { this.nome = k; this.itens = lista(k).sort((a, b) => ORDEM.indexOf(a) - ORDEM.indexOf(b)).map(n => new Solto(n)); this.arrumar(); }
    /* duas coisas partem separadas, para o dedo e o olho não as confundirem; as duas caixas partem iguais */
    arrumar() { this.itens.forEach((o, i) => { o.v = 0; o.x = this.itens.length > 1 ? (i ? 0.45 : -0.45) : 0; }); }
    nivelar() { this.alvo = this.ang = this.vel = this.desl = this.vd = 0; this.arrumar(); }
    passar(h, bateu) {
        this.vel += ((lim(this.alvo, -ANGULO, ANGULO) - this.ang) * 90 - this.vel * 11) * h; this.ang = lim(this.ang + this.vel * h, -ANGULO * 1.12, ANGULO * 1.12);
        const ax = (Math.sin(this.alvo) * 1.3 - this.desl) * 48 - this.vd * 9; this.vd += ax * h; this.desl += this.vd * h;
        for (const o of this.itens) { const f = o.passo(h, this.ang, ax * 0.9); if (f) bateu(Math.sign(o.x), f * o.c.forca, o.c.bate, this.itens.indexOf(o)); }
    }
}

/* As duas caixas e a balança. Juntas, `inclinar` move as duas; separadas, só a que está na mão */
export class Gangorra {
    constructor() { this.a = new Caixa(); this.b = new Caixa(); this.juntas = true; this.sobra = 0; this.prato = 0; this.balanca = false; }
    inclinar(ang, qual = null) { for (const k of ['a', 'b']) this[k].alvo = this.juntas || !qual || qual === k ? ang : 0; }
    nivelar(qual = null) { for (const k of ['a', 'b']) if (!qual || qual === k) this[k].nivelar(); }
    /* `bateu(qual, lado, forca, som, item)` a cada choque */
    passar(dt, bateu = () => {}) {
        this.sobra = Math.min(this.sobra + dt, 0.1);
        const h = 1 / 240;
        while (this.sobra >= h) { this.sobra -= h; for (const k of ['a', 'b']) this[k].passar(h, (...b) => bateu(k, ...b)); }
        const d = this.balanca ? lim((peso(this.a.nome) - peso(this.b.nome)) / 5, -1, 1) : 0, alvo = d && Math.abs(d) < 0.45 ? Math.sign(d) * 0.45 : d;
        this.prato += (alvo - this.prato) * (1 - Math.exp(-dt * 4));   // positivo: a caixa fechada desce
    }
}
