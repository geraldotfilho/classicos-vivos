// A tela deste laboratório: 2D simples (só pinturas e brilhos), com camadas prontas guardadas e a nitidez que desce sozinha no tablet fraco.
const NIVEIS = [1.5, 1.2, 1, 0.8, 0.65];
export class Tela {
    constructor(canvas, { nivel = null } = {}) {
        this.canvas = canvas; this.c = canvas.getContext('2d', { alpha: false });
        this.fixo = nivel !== null; this.nivel = nivel ?? 0; this.qps = 0; this.tempos = []; this.tregua = performance.now() + 3000; this.guardadas = new Map(); this.aoMedir = null; this.desenhar = null;
        this.medir(); addEventListener('resize', () => this.medir());
        let antes = performance.now();
        const laco = (t) => { requestAnimationFrame(laco); if (document.hidden) { antes = t; return; } const ms = t - antes; antes = t; this.vigiar(ms); if (!this.desenhar) return; this.c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0); this.desenhar(this.c, Math.min(0.05, ms / 1000), t / 1000); };
        requestAnimationFrame(laco);
    }
    medir() {
        this.w = this.canvas.clientWidth || innerWidth; this.h = this.canvas.clientHeight || innerHeight; this.emPe = this.h > this.w;
        this.dpr = Math.min(devicePixelRatio || 1, NIVEIS[this.nivel]); this.canvas.width = Math.round(this.w * this.dpr); this.canvas.height = Math.round(this.h * this.dpr);
        this.U = this.emPe ? Math.min(this.w / 800, this.h / 1130) : Math.min(this.w / 1230, this.h / 700);
        this.guardadas.clear(); this.aoMedir?.();
    }
    respirar(ms = 1200) { this.tregua = performance.now() + ms; this.tempos.length = 0; }
    /* Média de 45 quadros acima de 27 ms: desce um degrau. Com folga por uns segundos, tenta subir; se engasgar, não insiste */
    vigiar(ms) {
        if (ms > 250) return; this.tempos.push(ms); if (this.tempos.length < 45) return;
        const media = this.tempos.reduce((a, b) => a + b) / 45; this.tempos.length = 0; this.qps = Math.round(1000 / media); this.aoContar?.(this.qps);
        if (this.fixo || performance.now() < this.tregua) return;
        if (media > 27 && this.nivel < NIVEIS.length - 1) { this.folga = 0; if (this.subiu) this.teto = this.nivel + 1; this.subiu = false; this.nivel++; this.medir(); this.respirar(600); return; }
        this.folga = media < 19 ? (this.folga || 0) + 1 : 0;
        if (this.folga >= 5 && this.nivel > (this.teto || 0)) { this.folga = 0; this.subiu = true; this.nivel--; this.medir(); this.respirar(600); }
    }
    /* Uma camada do tamanho da tela, pintada só quando a `chave` muda: o que está parado custa um desenho só */
    camada(nome, chave, pintar) {
        let g = this.guardadas.get(nome);
        if (!g) { const k = document.createElement('canvas'); k.width = this.canvas.width; k.height = this.canvas.height; g = { k, c: k.getContext('2d') }; this.guardadas.set(nome, g); }
        if (g.chave !== chave) { g.chave = chave; g.c.setTransform(1, 0, 0, 1, 0, 0); g.c.globalCompositeOperation = 'source-over'; g.c.globalAlpha = 1; g.c.clearRect(0, 0, g.k.width, g.k.height); g.c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0); pintar(g.c); }
        return g.k;
    }
    por(k, alfa = 1) { if (alfa <= 0) return; this.c.globalAlpha = alfa; this.c.drawImage(k, 0, 0, this.w, this.h); this.c.globalAlpha = 1; }
}
/* Mancha redonda de luz, pintada uma vez por cor */
const manchas = new Map();
export function mancha(cor, miolo = 0) {
    const n = cor + miolo; if (manchas.has(n)) return manchas.get(n);
    const k = document.createElement('canvas'); k.width = k.height = 128; const c = k.getContext('2d'), g = c.createRadialGradient(64, 64, 64 * miolo, 64, 64, 64);
    g.addColorStop(0, `rgba(${cor},1)`); g.addColorStop(0.35, `rgba(${cor},0.55)`); g.addColorStop(0.7, `rgba(${cor},0.14)`); g.addColorStop(1, `rgba(${cor},0)`); c.fillStyle = g; c.fillRect(0, 0, 128, 128); manchas.set(n, k); return k;
}
/* Frio → quente: azul escuro, lilás, laranja, amarelo. O brilho sobe junto, para quem não distingue as cores */
const PALETA = [[46, 92, 168], [92, 100, 190], [168, 92, 170], [232, 104, 74], [255, 150, 50], [255, 206, 92]];
export function corDe(u) { const x = Math.max(0, Math.min(0.999, u)) * (PALETA.length - 1), i = Math.floor(x), f = x - i; return PALETA[i].map((v, k) => Math.round(v + (PALETA[i + 1][k] - v) * f)).join(','); }
export const corAos = (u) => corDe(Math.round(u * 12) / 12);   // poucas cores, para guardar as manchas prontas
export function redondo(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
