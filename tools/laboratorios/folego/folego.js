// A conta do fôlego do vulcão, sem tela. Medidas em U; `y` é altura no mundo (para cima); a pedra derretida acaba em `alt`, onde boia a jangada.
// 1) Juntas, as bolhas somam o gás: na tela, que é um corte, o que se soma é a área. 2) Bolha com o dobro do gás sobe com o dobro da pressa
// (Stokes: a velocidade cresce com o quadrado do raio). 3) Subindo, ela incha, porque tem menos peso em cima. 4) O gás chega sempre no mesmo passo;
// quem faz o ritmo é o cantinho, que só solta quando enche. Ver FICHA.md, "Ciência".
export const R1 = 25, V1 = 9, VMAX = 430, FUNDO = 620, INCHA = 0.85, EMPURRA = 4, CADA = 1.05, FOLGA = 5.6, CANSA = 2.1, DENTRO = 90;
export const inchada = (f) => 1 + INCHA * Math.max(0, Math.min(1, 1 - f / FUNDO));           // f: quanta pedra há em cima dela
export const raio = (n, f = FUNDO) => R1 * Math.sqrt(n) * inchada(f);
export const pressa = (n, f = FUNDO) => Math.min(VMAX, V1 * (raio(n, f) / R1) ** 2);
/* Quanto a jangada sobe com uma bolha de n bolhinhas: pequena, é só um soluço */
export const subida = (n) => n < EMPURRA ? 0 : 58 * n;
export const demora = (n) => 0.95 + 0.045 * n;                                               // duração do tranco, em segundos

/* A pedra derretida: `casa` diz quantas bolhas cabem no cantinho, e `pele`, quanto a casquinha entre elas aguenta */
export const PEDRAS = { rala: { casa: 4, pele: 0.4 }, media: { casa: 5, pele: 0.7 }, grossa: { casa: 8, pele: 1.2 } };

/* As covinhas: da primeira fila, encostada no teto, para baixo. Devolve o centro de cada uma, a partir do canto de cima, junto da parede */
export const PASSO = 58;
const largura = (n) => n > 6 ? 4 : n === 2 || n === 4 ? 2 : 3;
export function covinhas(n) { const larg = largura(n); return Array.from({ length: n }, (_, i) => { const f = Math.floor(i / larg), c = i % larg; return [PASSO * (c + 0.5 + (f % 2) * 0.32), -PASSO * (0.5 + f * 0.9)]; }); }

/* O oco do cantinho: centro e meias medidas, no mundo */
export function oco(c, L) { const l = largura(c.forma), filas = Math.ceil(c.forma / l), hw = (PASSO * (l + (filas > 1 ? 0.32 : 0)) + 14) / 2, hh = (PASSO * (0.9 * (filas - 1) + 1) + 22) / 2; return { x: c.lado * (L + c.dentro + 7 - hw), y: c.y + 6 - hh, hw, hh }; }
const SAI = 300;   // com que pressa a bolhona sai de lado, de baixo do telhado
let serie = 0;
export class Vulcao {
    /* L: meia largura da chaminé; F: fundura que se vê */
    constructor({ L = 290, F = 560, sorte = Math.random } = {}) { Object.assign(this, { L, F, sorte, alt: 0, bolhas: [], cantos: [], tranco: null, eventos: [], relogio: 0, saiu: 0, nasceu: 0, boia: 0, vBoia: 0, giro: 0, vGiro: 0, puxao: null }); }
    dizer(tipo, dados = {}) { this.eventos.push({ tipo, ...dados }); }
    nascer(x, y, n = 1, mais = {}) { const b = { id: ++serie, x, y, n, vx: 0, vy: 0, idade: 0, ginga: this.sorte() * 6, cola: 14, ...mais }; this.bolhas.push(b); this.nasceu += n; return b; }
    /* Fundura, na escala da conta: o fundo que se vê é sempre FUNDO */
    e(f) { return f * FUNDO / this.F; }
    f(b) { return this.alt - b.y; }
    r(b) { return raio(b.n, this.e(this.f(b))) * (b.solta ? Math.min(1, 0.72 + (b.idade - 0.36) * 0.9) : Math.min(1, 0.25 + b.idade * 2.2)); }

    /* ---------- O cantinho ---------- */
    /* lado: -1 esquerda, 1 direita; y: altura do teto; n: quantas cabem */
    abrirCanto({ lado = -1, y, n, forma = n, dentro = DENTRO, pele = PEDRAS.media.pele, cada = CADA, vivo = true }) { const c = { id: ++serie, lado, y, n, forma, dentro, pele, cada, gas: 0, cheias: 0, falta: null, vivo }; this.cantos.push(c); return c; }
    covinha(c, i) { const [dx, dy] = covinhas(c.forma)[i]; return [c.lado * (this.L + c.dentro - dx), c.y + dy]; }
    /* Tudo o que incha espera enquanto uma bolha grande está a caminho ou empurrando */
    get quieto() { return !this.tranco && !this.bolhas.some(b => b.solta) && !this.cantos.some(c => c.falta !== null); }
    /* Segundos até o próximo tranco, pela conta: é o que a criança adivinha contando */
    quantoFalta(c = this.cantos.find(c => c.vivo)) {
        if (this.tranco) return 0; const s = this.bolhas.find(b => b.solta); if (s) return this.viagem(s.n, this.f(s)) + (s.lado ? this.saida(Math.abs(s.x), s.livre, s.n) : 0);
        if (!c) return Infinity; const n = this.cantos.filter(o => o.vivo && this.jaCheio(o, this.sobra(c))).reduce((t, o) => t + o.n, 0) || c.n; return this.sobra(c) + (c.falta ?? c.pele) + this.sair(c, n) + this.viagem(n, this.alt - c.y + 50);
    }
    saida(x, livre, n) { return Math.max(0, x - livre + R1 * Math.sqrt(n) * 0.6) / SAI; }
    sair(c, n) { const o = oco(c, this.L), x = Math.abs(o.x); return this.saida(x, x - o.hw - 26, n); }
    sobra(c) { return Math.max(0, c.n - c.gas) * c.cada; }
    jaCheio(o, s) { return o.gas + s / o.cada >= o.n - 0.01; }
    viagem(n, f) { let t = 0; while (f > raio(n, this.e(f)) * 0.8 && t < 60) { f -= pressa(n, this.e(f)) / 60; t += 1 / 60; } return t; }

    /* ---------- O tempo ---------- */
    passo(dt, dedo = null) {
        this.relogio += dt; const { L, F } = this;
        if (this.tranco) this.empurrar(dt);
        const incham = this.quieto ? this.cantos.filter(c => c.vivo && c.gas < c.n) : [], enche = incham.some(c => c.n - c.gas <= dt / c.cada);   // quem ia encher no mesmo tique enche junto
        for (const c of incham) { const antes = Math.floor(c.gas + 1e-6); c.gas = Math.min(c.n, c.gas + dt / c.cada); if (enche && c.n - c.gas < 0.1) c.gas = c.n; const agora = Math.floor(c.gas + 1e-6); if (agora > antes) { c.cheias = agora; this.nasceu++; this.dizer('covinha', { canto: c, i: agora - 1 }); if (agora >= c.n) { c.gas = c.n; c.falta = c.pele; this.dizer('cheio', { canto: c }); } } }
        // cheio: a casquinha entre elas se rompe, e o cantinho inteiro sai de uma vez. Dois cheios ao mesmo tempo viram uma bolha só
        const prontos = this.cantos.filter(c => c.falta !== null); let sai = false;
        for (const c of prontos) { c.falta -= dt; if (c.falta <= 0) sai = true; }
        if (sai) for (const c of prontos) { const o = oco(c, L); this.dizer('soltou', { n: c.n, canto: c, junto: prontos.length }); this.nasceu -= c.n; this.nascer(o.x, c.y - 40 - o.hh * 0.3, c.n, { solta: true, idade: 0.36, cola: 40, lado: c.lado, livre: Math.abs(o.x) - o.hw - 26, par: prontos.length > 1 }); c.falta = null; c.gas = 0; c.cheias = 0; }
        for (const b of this.bolhas) {
            b.idade += dt; if (this.tranco?.b === b) continue; const f = this.f(b), r = this.r(b); let vx = Math.sin(this.relogio * 0.9 + b.ginga) * (b.n < EMPURRA ? 5 : 2), vy = pressa(b.n, this.e(f)) * (b.solta ? 1 : Math.min(1, b.idade)) * (b.ligeira ? 7 : 1);
            if (b.solta) { const preso = b.lado && Math.abs(b.x) > b.livre - r * 0.6; if (preso || b.par) { vx = -Math.sign(b.x) * SAI; vy = 12; } else vx -= b.x * 1.7; }
            if (dedo && !b.solta) { const dx = dedo.x - b.x, dy = dedo.y - b.y, d = Math.hypot(dx, dy), pega = r + 92; if (d < pega) { const k = Math.min(1, 1.35 - d / pega) * 620 / (1 + (b.n / 3.2) ** 2), q = Math.min(1, d / 30); vx += dx / (d || 1) * k * q; vy += dy / (d || 1) * k * q; } }   // o dedo puxa sempre com a mesma força: as grandes escapam
            b.vx += (vx - b.vx) * Math.min(1, dt * 12); b.vy += (vy - b.vy) * Math.min(1, dt * 12); b.x += b.vx * dt; b.y += b.vy * dt;
            const l = L - r * 0.9 - 6; if (!b.solta) b.x = Math.max(-l, Math.min(l, b.x)); if (!b.solta) b.y = Math.max(this.alt - F + r * 0.6, b.y);
        }
        this.encostar(); this.chegar();
        this.vBoia += (-this.boia * 60 - this.vBoia * 5) * dt; this.boia += this.vBoia * dt; this.vGiro += (-this.giro * 46 - this.vGiro * 3.6) * dt; this.giro += this.vGiro * dt;
        const e = this.eventos; this.eventos = []; return e;
    }
    /* Encostou, juntou: o gás das duas numa só */
    encostar() {
        const v = this.bolhas;
        for (let i = 0; i < v.length; i++) for (let j = i + 1; j < v.length; j++) {
            const a = v[i], b = v[j]; if (this.tranco && (this.tranco.b === a || this.tranco.b === b)) continue; if (a.idade < 0.35 || b.idade < 0.35) continue;
            if (Math.hypot(a.x - b.x, a.y - b.y) > (this.r(a) + this.r(b)) * 0.86) continue;
            const [g, p] = a.n >= b.n ? [a, b] : [b, a], n = a.n + b.n, k = p.n / n; g.x += (p.x - g.x) * k; g.y += (p.y - g.y) * k; g.vx += (p.vx - g.vx) * k; g.vy += (p.vy - g.vy) * k; g.n = n; g.solta ||= p.solta; g.par = false; g.lado = 0; g.treme = 1; v.splice(v.indexOf(p), 1); this.dizer('juntou', { b: g, n }); i = -1; break;
        }
    }
    /* Chegou embaixo da jangada */
    chegar() {
        for (const b of [...this.bolhas]) {
            if (this.tranco || this.f(b) > this.r(b) * 0.8) continue;
            if (b.n < EMPURRA) { this.tirar(b); this.vBoia += 60 * b.n; this.vGiro += (b.x > 0 ? 1 : -1) * 0.22 * b.n; this.dizer('soluco', { n: b.n, x: b.x, r: this.r(b) }); }
            else { this.tranco = { b, n: b.n, t: 0, T: demora(b.n), de: this.alt, D: this.passoFixo?.(b.n) ?? subida(b.n), solta: false }; this.dizer('tranco', { n: b.n, b }); }
        }
    }
    tirar(b) { this.bolhas.splice(this.bolhas.indexOf(b), 1); this.saiu += b.n; }
    /* A bolha empurra a coluna inteira; perto do fim ela escapa em volta da jangada, e o empurrão acaba junto com ela */
    empurrar(dt) {
        const q = this.tranco; q.t += dt; const u = Math.min(1, q.t / q.T), s = 1 - (1 - u) ** 2.2, antes = this.alt; this.alt = q.de + q.D * s; const sobe = this.alt - antes;
        for (const b of this.bolhas) if (b !== q.b) b.y += sobe;
        q.b.x += (0 - q.b.x) * Math.min(1, dt * 5); q.b.y = this.alt - this.r(q.b) * 0.72;
        if (!q.escapou) { this.giro += Math.sin(q.t * 31) * 0.012; if (u > 0.72) { q.escapou = true; this.tirar(q.b); this.vBoia += 120; this.vGiro += (this.sorte() - 0.5) * 2; this.dizer('escapou', { n: q.n, r: this.r(q.b), x: q.b.x }); } }
        if (u >= 1) { this.tranco = null; this.dizer('parou', { n: q.n }); }
    }
}
/* "Segura!": vale quando o que falta cabe no fôlego de quem se segura. Antes disso, cansam e soltam */
export const aHora = (falta) => falta <= FOLGA;
/* Qual o tamanho do próximo tranco, com vários cantinhos no mesmo passo: 2 e 6 dão curto, curto, comprido */
export function desenho(casas, voltas = 6) { const v = []; for (let k = 1; v.length < voltas; k++) { const n = casas.filter(c => k % c === 0).reduce((a, b) => a + b, 0); if (n) v.push(n); } return v; }
