// O vulcão conta a ciência certa? node --no-warnings tools/laboratorios/folego/testar.mjs
import { Vulcao, raio, pressa, subida, demora, covinhas, PEDRAS, CADA, FUNDO, EMPURRA, FOLGA, R1, PASSO, inchada, aHora, desenho } from './folego.js';
import { FALAS } from './dados.js';
let falhas = 0; const ok = (c, t) => { console.log(`${c ? '✓' : '✗'} ${t}`); if (!c) falhas++; }, perto = (a, b, e = 0.02) => Math.abs(a - b) <= e;
const novo = (o) => new Vulcao({ L: 290, F: 560, sorte: () => 0.4, ...o }), H = 1 / 60;
const rodar = (v, seg, f = () => {}, dedo = null) => { const e = []; for (let k = 0; k < seg / H; k++) for (const x of v.passo(H, dedo?.(k * H))) { e.push({ ...x, t: v.relogio }); f(x); } return e; };
ok(perto(Math.PI * raio(6) ** 2, 6 * Math.PI * raio(1) ** 2, 1e-6), 'juntar não cria nem some com gás: a área de uma de seis é a de seis de uma');
ok(perto(pressa(2) / pressa(1), 2, 1e-9) && pressa(8) > pressa(4), 'o dobro do gás sobe com o dobro da pressa');
ok(inchada(FUNDO) === 1 && inchada(100) > inchada(300) && raio(5, 50) > raio(5, 500), 'a bolha incha enquanto sobe');
ok(subida(1) === 0 && subida(EMPURRA - 1) === 0 && subida(EMPURRA) > 0 && subida(10) > subida(5), 'bolhinha não empurra; quanto maior a bolha, maior o tranco');
{ const v = novo(); for (let i = 0; i < 6; i++) v.nascer(-250 + i * 100, -500); rodar(v, 5); ok(v.alt === 0 && v.bolhas.length === 6 && v.bolhas.every(b => v.f(b) > 400), 'seis bolhinhas separadas: cinco segundos depois, quase não saíram do lugar, e a jangada também não'); }
{ const v = novo(); const e = (v.nascer(0, -500, 6), rodar(v, 9)); ok(e.some(x => x.tipo === 'tranco') && perto(v.alt, subida(6), 1e-6), 'as mesmas seis juntas: sobem, e a jangada vai atrás'); ok(e.some(x => x.tipo === 'escapou') && v.bolhas.length === 0, 'a bolha escapa no fim do empurrão'); const a = v.alt; rodar(v, 10); ok(v.alt === a, 'sem bolha, a jangada fica parada, o tempo que for'); }
{ const v = novo(); for (let i = 0; i < 9; i++) v.nascer(-200 + (i % 3) * 200, -480 + Math.floor(i / 3) * 90); const e = rodar(v, 14, undefined, t => t < 8 ? { x: 200 * Math.sin(t * 2.1), y: v.alt - 400 + 110 * Math.cos(t * 1.3) } : null); ok(e.filter(x => x.tipo === 'juntou').length >= 4, `passeando o dedo, elas se juntam (${e.filter(x => x.tipo === 'juntou').length} vezes)`); ok(perto(v.nasceu, v.saiu + v.bolhas.reduce((s, b) => s + b.n, 0), 1e-9), 'o gás que nasceu é o que saiu mais o que ainda está lá'); }
{ const v = novo(); v.nascer(0, -300, 12); rodar(v, 6, undefined, () => ({ x: 0, y: -400 })); ok(v.alt > 0, 'bolha grande o dedo não segura'); }
/* O ritmo */
const ritmo = (n, pele, seg = 60) => { const v = novo(); v.cantos.length = 0; const c = v.abrirCanto({ y: -200, n, pele }); v.passoFixo = () => 640; const e = []; for (let k = 0; k < seg / H; k++) for (const x of v.passo(H)) { if (x.tipo === 'parou') c.y += 640; if (x.tipo === 'tranco') e.push(v.relogio); } return e.slice(1).map((t, i) => t - e[i]); };
const m = ritmo(PEDRAS.media.casa, PEDRAS.media.pele), r = ritmo(PEDRAS.rala.casa, PEDRAS.rala.pele), g = ritmo(PEDRAS.grossa.casa, PEDRAS.grossa.pele);
ok(m.length >= 4 && m.every(x => perto(x, m[0], 0.05)), `gás sempre no mesmo passo, trancos sempre no mesmo ritmo: a cada ${m[0].toFixed(1)} s`);
ok(r[0] < m[0] && m[0] < g[0] && subida(PEDRAS.grossa.casa) > subida(PEDRAS.rala.casa), `pedra rala, pausa curta (${r[0].toFixed(1)} s) e tranco pequeno; grossa, pausa comprida (${g[0].toFixed(1)} s) e tranco grande`);
{ const v = novo(), c = v.abrirCanto({ y: -200, n: 5 }); let bem = true, prev = [], real = null; for (let k = 0; k < 20 / H && real === null; k++) { prev.push([v.relogio, v.quantoFalta()]); for (const x of v.passo(H)) if (x.tipo === 'tranco') real = v.relogio; } for (const [t, f] of prev) if (Math.abs(t + f - real) > 0.35) bem = false; ok(real && bem, 'contando as covinhas, dá para saber a hora do tranco desde o começo'); }
{ const v = novo(), c = v.abrirCanto({ y: -200, n: 5 }); let cedo = null; while (cedo === null) { v.passo(H); if (aHora(v.quantoFalta())) cedo = c.cheias; } ok(cedo >= 1 && cedo <= 3 && FOLGA > 4.5, `o "segura!" vale desde a ${cedo + 1}ª bolha das cinco: mais de cinco segundos de folga, nunca reflexo`); }
ok(desenho([2, 6]).join() === '2,2,8,2,2,8', 'cantinhos de 2 e de 6: soluço, soluço, trancão');
{ const v = novo(), a = v.abrirCanto({ lado: -1, y: -200, n: 2 }), b = v.abrirCanto({ lado: 1, y: -200, n: 6 }); v.passoFixo = () => 640; const ns = []; for (let k = 0; k < 60 / H; k++) for (const x of v.passo(H)) { if (x.tipo === 'soluco' || x.tipo === 'tranco') ns.push(x.n); if (x.tipo === 'parou' && x.n > 4) { a.y += 640; b.y += 640; } } ok(v.alt > 0 && v.alt % 640 === 0 && ns.slice(0, 6).join() === '2,2,8,2,2,8', 'e o desenho sai sozinho da física: ' + ns.join(' ')); }
ok([2, 4, 5, 6, 8, 10].every(n => { const c = covinhas(n); return c.length === n && c.every(([x, y], i) => c.every(([a, b], j) => i === j || Math.hypot(x - a, y - b) > 1.9 * R1)) && c.every(([x]) => x < 4.4 * PASSO); }), 'as covinhas não se atropelam');
ok(demora(5) < 2 && CADA > 0.8, 'dá tempo de contar');
/* As falas */
const T = Object.entries(FALAS); ok(T.length <= 45, `${T.length} falas (até 45)`);
for (const [k, [q, t]] of T) { const n = t.split(/\s+/).length; if (!['axel', 'tio', 'hans'].includes(q) || n > 15 || (q === 'hans' && n > 1) || /\bo tio\b|fresc|stromboli|it[aá]lia|\buva|\bsol\b|\bmar\b|\bc[ée]u\b|norte/i.test(t)) ok(false, `fala ${k}: ${t}`); }
if (falhas) { console.error(`${falhas} falha(s)`); process.exit(1); }
