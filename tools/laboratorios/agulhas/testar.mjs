// As agulhas contam a ciência certa? npm run testar:laboratorios
import { Agulha, correr, campo, longe, PI, GRAU, PERTO, flecha, caminho, certo, VIAGEM, PORTO, MARGEM, OUTRA, OUTRAS, inventar, saidas, discorda, FIGURAS } from './agulha.js';
import { FALAS } from './dados.js';
let falhas = 0; const ok = (c, t) => { console.log(`${c ? '✓' : '✗'} ${t}`); if (!c) falhas++; }, perto = (a, b, e = 0.05) => Math.abs(a - b) <= e;
const rodar = (l, s, bola = null) => { for (let t = 0; t < s; t += 0.016) correr(l, 0.016, bola); };
const solta = (a0) => { const a = new Agulha(0, 0); a.a = a0; rodar([a], 5); return a; };
ok([0.3, 1.5, 3.1, PI, -2].every(a => solta(a).parada && longe(solta(a).a, 0) < 0.03), 'solta de qualquer jeito, a agulha balança e para no norte');
{ const l = [[2, 0], [0, 2], [-2, 0], [0, -2]].map(([x, y]) => new Agulha(x, y)); rodar(l, 3, { x: 0, y: 0, luz: 20 }); ok([PI, -PI / 2, 0, PI / 2].every((q, i) => longe(l[i].a, q) < 0.15), 'em volta da luz, as agulhas fazem uma roda, como em volta de um fio com corrente'); }
ok(campo(1, 0).forca > campo(3, 0).forca && longe(campo(30, 0).rumo, 0) < 0.15, 'perto, manda a luz; longe, manda a Terra');
const passear = (l, de, ate, s) => { let q = de; const n = Math.max(1, Math.round(s / 0.016)); for (let k = 1; k <= n; k++) { const p = { x: de.x + (ate.x - de.x) * k / n, y: de.y + (ate.y - de.y) * k / n }; correr(l, 0.016, { ...p, de: q }); q = p; } };
for (const [s, como] of [[0.02, 'num risco só'], [0.4, 'depressa'], [6, 'bem devagar']]) {
    const l = []; for (let x = 0; x < 7; x++) for (let y = 0; y < 5; y++) l.push(new Agulha(x, y)); passear(l, { x: -1, y: 2 }, { x: 8, y: 2 }, s); rodar(l, 6);
    ok(l.every(a => a.virada === (a.y === 2) && longe(a.a, a.virada ? PI : 0) < 0.04), `passeio ${como}: as sete de baixo ficam viradas, e as outras vinte e oito voltam`);
}
{ const a = new Agulha(0, 0); passear([a], { x: -2, y: 0 }, { x: 2, y: 0 }, 1); rodar([a], 5); const uma = a.virada; passear([a], { x: 2, y: 0 }, { x: -2, y: 0 }, 1); rodar([a], 5); ok(uma && !a.virada && longe(a.a, 0) < 0.04, 'passar de novo desvira'); }
{ const a = new Agulha(0, 0); let voltas = 0, antes = 0; for (let t = 0; t < 2; t += 0.016) { correr([a], 0.016, { x: 0.1, y: 0 }); voltas += longe(a.a, antes); antes = a.a; } const cedo = a.virada; rodar([a], 6); ok(voltas > 4 * PI && !cedo && a.virada && a.parada, 'parada bem embaixo da bola, roda feito pião; quando a bola some, para virada (cap. 26)'); }

const v = VIAGEM(), fim = (p) => { const c = caminho(p, PORTO); return c[c.length - 1]; }, com = (...d) => VIAGEM().map((p, i) => ({ ...p, desvirada: d.includes(i) })), praia = (p) => caminho(p, PORTO)[5];
ok(v.slice(0, 3).every(p => longe(flecha(p), PI) < 36 * GRAU) && flecha(v[3]) === null && v.slice(4).every(p => longe(flecha(p), 0) < 25 * GRAU), 'caderno: para trás, para trás, para trás, nada, para a frente, para a frente');
ok(perto(praia(v).y, MARGEM, 0.12) && Math.abs(praia(v).x - PORTO.x) < 1.1, `como a bússola contou, a jangada para na praia de onde saiu (${praia(v).x.toFixed(2)}, ${praia(v).y.toFixed(2)})`);
ok(perto(praia(com(4, 5)).y, OUTRA, 0.12) && certo(com(4, 5)), `desvirando as de depois da bola, ela para na outra praia (${praia(com(4, 5)).x.toFixed(2)}, ${praia(com(4, 5)).y.toFixed(2)})`);
ok(caminho(com(4, 5), PORTO).every((p, i, l) => !i || p.y >= l[i - 1].y) && Math.min(...caminho(v, PORTO).map(p => p.y)) < MARGEM, 'e o caminho vai sempre em frente, sem meia-volta');
ok([0, 1, 2].every(i => caminho(com(i), PORTO)[i + 1].y < caminho(com(i), PORTO)[i].y) && caminho(com(0), PORTO)[1].y < MARGEM - 0.5, 'desvirar uma de antes da bola faz a jangada andar para trás, por cima da terra');
for (const [i, o] of OUTRAS.entries()) {
    const p = inventar(o.rumos, o.dias), s = saidas(p, o.inicio), c = s.filter(x => x.certo)[0], outras = s.filter(x => !x.certo).map(x => Math.hypot(x.fim.x - c.fim.x, x.fim.y - c.fim.y));
    ok(Math.min(...outras) > 0.5 && c.pts.every(q => q.x > 0.6 && q.x < 9.4 && q.y > 0.6 && q.y < 7.4), `outra viagem ${i + 1}: só o conjunto certo chega à ilha (o mais perto fica a ${Math.min(...outras).toFixed(2)}), e o caminho cabe no mapa`);
    ok(p.filter(x => x.mente).length > 0 && p.every((x, k) => x.mente === (o.dias.filter(d => d < k).length % 2 === 1)), `outra viagem ${i + 1}: mente depois da bola, até ela passar de novo`);
}
ok(discorda([0.2, 0.2, 0.2 + PI]) === 2 && discorda([1, 1 + PI, 1]) === 1, 'no nevoeiro, a que discorda das duas é achada');
ok(FIGURAS.every(f => f.length === 5 && f.every(l => l.length === 5)) && PERTO <= 0.5, 'figuras de cinco por cinco, e a luz vira uma agulha de cada vez');
const l = Object.entries(FALAS), t = l.map(([, f]) => f[1]).join(' ');
ok(l.length <= 47 && l.every(([, [q, x]]) => ['axel', 'tio', 'grauben'].includes(q) && x.split(/\s+/).length <= 16), `${l.length} falas, todas curtas`);
ok(!/\b[Oo] tio\b|\bímãs?\b|\bHans\b|\bfresc|\bporto\b/i.test(t) && l.findIndex(([k]) => k === 'atravessamos') > l.findIndex(([k]) => k === 'onde'), 'nada proibido nas falas, e ninguém conta antes da hora');
if (falhas) { console.error(`${falhas} falha(s)`); process.exit(1); }
