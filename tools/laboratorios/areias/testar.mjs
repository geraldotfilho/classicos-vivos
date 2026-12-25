// Testa no Node, sem tela, se a física conta a ciência certa: npm run testar:laboratorios
import RAPIER from '@dimforge/rapier3d-compat';
import { Mundo, VIAGENS, RAIO } from './graos.js';
import { ORDEM } from './dados.js';

await RAPIER.init();
const m = new Mundo(RAPIER);
let falhas = 0;
const ok = (c, t) => { console.log(`${c ? '✓' : '✗'} ${t}`); if (!c) falhas++; };
const rodar = (s, f) => { for (let k = 0; k < s * 60; k++) { f && f(k); m.umPasso(); } };

for (const t of ORDEM) {
    m.novo(); m.despejar(t); rodar(4);
    ok(m.graos.every(g => { const p = g.b.worldCom(); return p.y > -0.1 && Math.hypot(p.x, p.z) < RAIO + 0.3; }), `${t}: nenhum grão escapa da lupa`);
    const v = m.graos.reduce((s, g) => { const l = g.b.linvel(); return s + Math.hypot(l.x, l.y, l.z); }, 0) / m.graos.length;
    ok(v < 0.35, `${t}: a areia assenta (${v.toFixed(2)})`);
}
/* Ímã: varre a lupa toda e conta quantos vêm */
const varrer = (t) => {
    m.novo(); m.despejar(t); rodar(3);
    rodar(6, (k) => { const a = k / 60; m.porIma(Math.sin(a * 2.1) * 1.7, Math.cos(a * 0.9) * 1.7); });
    return m.presos() / m.graos.length;
};
const pega = Object.fromEntries(ORDEM.map(t => [t, varrer(t)]));
console.log('  ímã:', Object.entries(pega).map(([t, v]) => `${t} ${(v * 100).toFixed(0)}%`).join(', '));
ok(pega.praia + pega.duna + pega.deserto === 0, 'praia, duna e deserto não ligam para o ímã');
ok(pega.vulcao > 0.2 && pega.rio < 0.09 && pega.vulcao > pega.rio * 3, 'o vulcão pula no ímã, e o rio quase nada');

/* Mineral certo no lugar certo: olivina e vidro cor de mel não pulam; a duna é parelha, e o rio é misturado */
m.novo(); m.despejar('vulcao'); ok(m.graos.filter(g => g.extra).every(g => !g.ferro), 'vulcão: olivina e vidro não vão ao ímã');
const faixa = (t) => { m.novo(); m.despejar(t); const r = m.graos.filter(g => !g.peca).map(g => g.r); return Math.max(...r) / Math.min(...r); };
ok(faixa('duna') < 1.15 && faixa('rio') > 2.5, 'duna parelha, rio de todo tamanho');
for (const [t, p] of [['praia', 'concha'], ['praia', 'espinho'], ['rio', 'mica']]) ok(ORDEM.every(o => { m.novo(); m.despejar(o); return m.graos.some(g => g.peca === p) === (o === t); }), `${p}: só na areia da ${t}`);

/* Duna: com vento de sobra, os miúdos passam e nenhum grandão passa */
m.novo(); VIAGENS.duna.iniciar(m); rodar(2);
for (let s = 0; s < 14; s++) rodar(0.9, (k) => { if (k < 18) VIAGENS.duna.gesto(m, 0.22, 0); });
ok(VIAGENS.duna.progresso(m) === 1, 'duna: o vento leva os miudinhos');
ok(m.graos.filter(g => g.grande && g.b.translation().x > 0).length === 0, 'duna: os grandões ficam');

for (const t of ['praia', 'deserto', 'rio']) {
    m.novo(); const v = VIAGENS[t]; v.iniciar(m); rodar(1.5);
    let golpes = 0;
    while (v.progresso(m) < 1 && golpes < 60) { golpes++; rodar(0.4, (k) => { if (k < 12) v.gesto(m, (golpes % 2 || t === 'rio' ? 1 : -1) * 0.25, 0); }); }
    ok(golpes >= 5 && golpes <= 14, `${t}: termina em ${golpes} arrastos (de 5 a 14)`);
}
m.novo(); const v = VIAGENS.vulcao; v.iniciar(m);
for (let k = 0; k < 3; k++) { v.toque(m); for (let j = 0; j < 100; j++) { v.passar(m, 1 / 60); m.umPasso(); } }
ok(m.graos.length === 45, 'vulcão: três gotas viram 45 cacos');
rodar(6, (k) => { const a = k / 60; m.porIma(Math.sin(a * 2.1) * 1.7, Math.cos(a * 0.9) * 1.7); v.progresso(m); });
ok(v.progresso(m) === 1, 'vulcão: o ímã completa a viagem');
if (falhas) { console.error(`${falhas} falha(s)`); process.exit(1); }
