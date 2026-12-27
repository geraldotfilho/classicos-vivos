// As contas do laboratório 9, sem tela: agulhas que giram no campo da Terra e no da bola de luz, e o caminho que as flechinhas contam.
// Ângulos em radianos, no sentido do relógio, com 0 para cima (o norte). Na tela, x para a direita e y para baixo.
export const PI = Math.PI, GRAU = PI / 180;
export const volta = (a) => { a = (a + PI) % (2 * PI); return (a < 0 ? a + 2 * PI : a) - PI; };   // sempre entre -180 e 180 graus
export const longe = (a, b) => Math.abs(volta(a - b));

/* ---------- Agulhas ---------- */
export const PERTO = 0.5, TERRA = 1, LUZ = 7;   // raio em que a bola fica "bem em cima"; força da Terra; força da luz a essa distância
/* O campo num ponto a (dx, dy) da bola: a Terra puxa para o norte, e a bola faz uma roda em volta dela (como a corrente num fio) */
export function campo(dx, dy, luz = 1) {
    const r = Math.max(PERTO * 0.6, Math.hypot(dx, dy)), f = luz * LUZ * PERTO / r;
    const x = -dy / r * f, y = dx / r * f - TERRA; return { forca: Math.hypot(x, y), rumo: Math.atan2(x, -y) };
}
export class Agulha {
    constructor(x, y) { this.x = x; this.y = y; this.a = 0; this.v = 0; this.virada = false; this.embaixo = false; this.viradas = 0; }
    /* bola: { x, y, de: {x, y}, luz } com a posição de agora e a do passo anterior; null quando não há bola */
    passo(dt, bola) {
        if (bola) {   // distância até o trecho que a bola andou, para um dedo depressa não pular ninguém
            const d = bola.de || bola, ex = bola.x - d.x, ey = bola.y - d.y, l = ex * ex + ey * ey, u = l ? Math.max(0, Math.min(1, ((this.x - d.x) * ex + (this.y - d.y) * ey) / l)) : 0;
            if (Math.hypot(this.x - d.x - ex * u, this.y - d.y - ey * u) < PERTO) this.embaixo = true;
        }
        const fora = !bola || Math.hypot(this.x - bola.x, this.y - bola.y) > PERTO * 1.25;
        if (this.embaixo && fora) { this.embaixo = false; this.virada = !this.virada; this.viradas++; }   // a bola saiu: o que ela gravou fica
        if (this.embaixo) { this.v += ((this.x * 7 + this.y * 3) % 2 < 1 ? 1 : -1) * 90 * dt; this.v = Math.max(-17, Math.min(17, this.v)); }   // bem embaixo, roda feito pião
        else {
            const c = bola ? campo(this.x - bola.x, this.y - bola.y, bola.luz ?? 1) : { forca: TERRA, rumo: 0 }, falta = volta(c.rumo + (this.virada ? PI : 0) - this.a);
            const puxa = Math.abs(falta) > 3 ? Math.sign(falta || 1) * 0.35 : Math.sin(falta);   // de cabeça para baixo, um empurrãozinho desempata
            this.v += (puxa * 46 * Math.min(4, c.forca) - this.v * 5.2 * Math.sqrt(Math.min(4, c.forca))) * dt;
        }
        this.a = volta(this.a + this.v * dt);
    }
    get parada() { return Math.abs(this.v) < 0.05 && longe(this.a, this.virada ? PI : 0) < 0.03; }
}
export function correr(agulhas, dt, bola) { const n = Math.ceil(dt / 0.012); for (let k = 0; k < n; k++) { const de = bola && (k ? bola : bola.de || bola); for (const a of agulhas) a.passo(dt / n, bola && { ...bola, de }); } }

/* ---------- O caderno e o caminho ---------- */
/* Em cada página, para cima é para onde a jangada ia. `rumo` é o rumo de verdade; a flechinha é o norte visto de lá.
   Quem lê a flechinha acha o rumo: se ela mostra para trás, a jangada ia para o sul. */
export const flecha = (p) => p.sem ? null : volta(-p.rumo + (p.mente ? PI : 0) + (p.desvirada ? PI : 0));
export const rumoLido = (p) => volta(-flecha(p));
/* Os pontos do mapa, um a mais que as páginas. A página sem flechinha não anda: naquele dia ninguém sabia para onde ia */
export function caminho(paginas, inicio) { const pts = [{ ...inicio }]; for (const p of paginas) { const u = pts[pts.length - 1]; if (p.sem) { pts.push({ ...u }); continue; } const r = rumoLido(p); pts.push({ x: u.x + Math.sin(r) * p.anda, y: u.y - Math.cos(r) * p.anda }); } return pts; }
export const certo = (paginas) => paginas.every(p => p.sem || !!p.mente === !!p.desvirada);

/* A viagem deles. Mapa de 10 × 8, com o norte em cima; a margem dos cogumelos em y = 2,25 e a outra em y = 6,1 */
export const MARGEM = 2.25, OUTRA = 6.1, PORTO = { x: 7.1, y: MARGEM };
export const VIAGEM = () => [
    { nome: 'porto', rumo: 207 * GRAU, anda: 0.76 }, { nome: 'jangada', rumo: 214 * GRAU, anda: 0.76 }, { nome: 'ilha', rumo: 205 * GRAU, anda: 0.68 },
    { nome: 'tempestade', sem: true, bola: true }, { nome: 'praia', rumo: 189 * GRAU, anda: 1.96, mente: true }, { nome: 'pedra', rumo: 172 * GRAU, anda: 0.55, mente: true }
];
/* Outra viagem, inventada: a bola passa nos `dias` marcados, e a agulha mente entre um e outro */
export function inventar(rumos, dias, anda = 1.15) { let mente = false; return rumos.map((r, i) => { const p = { rumo: r * GRAU, anda, mente, bola: dias.includes(i) }; if (p.bola) mente = !mente; return p; }); }
export const OUTRAS = [
    { rumos: [150, 200, 160, 110, 170], dias: [1], inicio: { x: 3.4, y: 1.5 } }, { rumos: [120, 170, 130, 190, 150], dias: [2], inicio: { x: 2.6, y: 1.5 } },
    { rumos: [100, 160, 200, 120, 170], dias: [0, 3], inicio: { x: 2.8, y: 1.6 } }, { rumos: [170, 110, 100, 170, 215], dias: [1, 3], inicio: { x: 2.6, y: 1.5 } }
];
/* Fora da página onde a bola passa, desvirar qualquer outro conjunto não pode dar na mesma ilha */
export function saidas(paginas, inicio) { const l = []; for (let m = 0; m < 1 << paginas.length; m++) { const ps = paginas.map((p, i) => ({ ...p, desvirada: !!(m >> i & 1) })), pts = caminho(ps, inicio); l.push({ certo: certo(ps), fim: pts[pts.length - 1], pts }); } return l; }

/* ---------- No nevoeiro ---------- */
export const discorda = (rumos) => rumos.findIndex((a, i) => rumos.every((b, j) => i === j || longe(a, b) > 1));

/* ---------- Desenhar com a luz: '#' é para virar. Na cruz, quem passa duas vezes pelo meio desvira o meio ---------- */
export const FIGURAS = [['.....', '.#...', '.#...', '.#...', '.###.'], ['..#..', '..#..', '#####', '..#..', '..#..'], ['.#.#.', '#.#.#', '#...#', '.#.#.', '..#..']];
