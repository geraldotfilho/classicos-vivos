// Confere, sem navegador, o código das panorâmicas da Parte 6 de Robin Hood já aplicado no parte-6.html:
// roda cada passo de cada palco com DOM, imagens e canvas falsos (também com movimento reduzido), procura erros
// e números inválidos no desenho, e confere que cada narracaoAcoes tem a palavra no parágrafo certo.
// Uso: node tools/arte/rh6-panoramicas/simular.mjs      (sai com código 1 se algo falhar)
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('../../../robin-hood/parte-6.html', import.meta.url), 'utf8');
const script = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].pop()[1];
const falhas = [];
let desenhos = 0;
const ctxFalso = () => new Proxy({ canvas: { width: 1200, height: 750 } }, {
    get(o, k) {
        if (k in o) return o[k];
        if (k === 'createRadialGradient') return () => ({ addColorStop() {} });
        return (...a) => {
            if (k === 'drawImage') {
                desenhos++;
                if (a.slice(1).some((n) => typeof n === 'number' && !Number.isFinite(n))) falhas.push('número inválido no drawImage');
            }
        };
    },
    set(o, k, v) { o[k] = v; return true; }
});
const els = {};
const el = (id) => els[id] || (els[id] = (() => {
    const ctx = ctxFalso(), e = { id, style: {}, dataset: {}, width: 0, height: 0,
        classList: { contains: () => false, add() {}, remove() {}, toggle() {} },
        querySelector: () => null,
        querySelectorAll: () => [0, 1, 2].map((k) => ({ dataset: { hotspot: String(k) }, style: {} })),
        getBoundingClientRect: () => ({ width: 1200, height: 750 }) };
    e.getContext = () => { ctx.canvas = e; return ctx; };
    return e;
})());
let agora = 0, reduzido = false;
const contexto = {
    console, Math, Number, Promise, Object, Array, String, Date, JSON, Set, Map, RegExp, Error, Proxy,
    setTimeout, clearTimeout,
    performance: { now: () => agora },
    requestAnimationFrame: (f) => setTimeout(() => { agora += 16.7; f(agora); }, 0),
    cancelAnimationFrame: (h) => clearTimeout(h),
    ResizeObserver: class { observe() {} },
    MutationObserver: class { observe() {} },
    Audio: class { play() { return Promise.resolve(); } pause() {} },
    Image: class {
        set src(v) {
            this._s = v;
            setTimeout(() => {
                const pano = /pano/.test(v);
                Object.assign(this, { complete: true, naturalWidth: pano ? 4128 : 800, naturalHeight: pano ? 1024 : 600 });
                if (this.onload) this.onload();
            }, 1);
        }
        get src() { return this._s; }
    },
    document: {
        getElementById: el, addEventListener() {}, visibilityState: 'visible',
        createElement: () => { const c = { width: 0, height: 0, style: {} }, x = ctxFalso(); c.getContext = () => { x.canvas = c; return x; }; return c; }
    }
};
contexto.window = { devicePixelRatio: 2, addEventListener() {}, matchMedia: () => ({ matches: reduzido }) };
vm.createContext(contexto);
vm.runInContext(script + '\n;globalThis.RH6 = RH6;', contexto);
const { RH6, window } = contexto;
const espera = (ms) => new Promise((r) => setTimeout(r, ms));

const paginas = window.LIVRO.paginas;
const palcos = { 1: 'P1', 4: 'P4', 5: 'P5', 12: 'P12', 14: 'P14', 15: 'P15' };
for (const modo of [false, true]) {
    reduzido = modo;
    for (const [n, nome] of Object.entries(palcos)) {
        const P = RH6[nome];
        if (!P || !P.conectar) continue;
        const pg = paginas[Number(n)];
        const acoes = (pg.cena.narracaoAcoes || []).filter((d) => d.passo);
        if (!acoes.length) continue; // palco antigo, ainda não trocado
        try {
            P.conectar();
            await espera(15);
            for (const d of acoes) { window.LIVRO.acoes[d.acao]({}, { ponto: d, narracao: true }); await espera(20); }
            window.LIVRO.acoes[acoes[0].acao]({}, { ponto: acoes[0], instantaneo: true });
            RH6.aoReiniciar(Number(n));
            for (const b of ['passear', 'alternar']) if (P[b]) P[b]();
            if (P.avancar) { P.avancar(); P.avancar(); P.avancar(); }
            await espera(40);
            RH6.aoReiniciar(Number(n));
            console.log(`pág. ${n} (${nome})${modo ? ' com movimento reduzido' : ''}: ${acoes.length} passos rodaram`);
        } catch (e) {
            falhas.push(`pág. ${n}: ${e.message}`);
        }
    }
}
paginas.forEach((pg, i) => (pg.cena && pg.cena.narracaoAcoes || []).filter((d) => d.passo).forEach((d) => {
    const par = pg.texto.split(/\n\s*\n/)[d.em.paragrafo - 1] || '';
    const palavra = new RegExp(`(^|[^\\p{L}])${d.em.palavra}($|[^\\p{L}])`, 'u');
    if (!par.includes(d.tocavel) || !palavra.test(par)) falhas.push(`pág. ${i}: "${d.tocavel}" não está no parágrafo ${d.em.paragrafo}`);
}));
console.log(`desenhos: ${desenhos}`);
if (falhas.length) { console.log('FALHOU:\n- ' + falhas.join('\n- ')); process.exit(1); }
console.log('OK: nenhum erro');
process.exit(0);
