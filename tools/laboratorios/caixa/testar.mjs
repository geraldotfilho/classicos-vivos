// A física da caixa conta a ciência certa? npm run testar:laboratorios
import { COISAS, combinam, peso, lista, Gangorra, Caixa, ANGULO, ALT, PRATO, DESCE, levantar, cantos } from './fisica.js';
import { RODADAS, DEGRAUS } from './dados.js';
import { Nivel } from '../nucleo/inclinar.js';
let falhas = 0; const ok = (c, t) => { console.log(`${c ? '✓' : '✗'} ${t}`); if (!c) falhas++; };
const grau = Math.PI / 180, sai = (n) => { for (let a = 0.5; a <= 60; a += 0.5) { const c = new Caixa(); c.por(n); for (let k = 0; k < 120; k++) c.itens[0].passo(1 / 240, a * grau, 0); if (Math.abs(c.itens[0].x) > 0.02) return a; } return 90; };
const s = Object.fromEntries(Object.keys(COISAS).map(n => [n, sai(n)])); console.log('  sai com (graus):', JSON.stringify(s));
ok(s.madeira === s.metal && s.madeira < 5, 'as duas bolas saem juntas, quase sem inclinar');
ok(s.madeira < s.chaves && s.chaves < s.regua && s.regua < s.livro && s.livro < s.almofada, 'ordem do atrito: bola, chaves, régua, livro, almofada');
ok(s.almofada > ANGULO / grau, 'a almofada fica parada só com a inclinação');
const balancar = (a, b, seg = 8, ritmo = 2.1) => { const g = new Gangorra(), h = { a: [], b: [] }; let t = 0; g.balanca = true; g.a.por(a); g.b.por(b); for (; t < seg; t += 1 / 60) { g.inclinar(ANGULO * Math.sign(Math.sin(t * ritmo))); g.passar(1 / 60, (q, l, f, som) => h[q].push([t, som, f])); } return { ...h, prato: g.prato }; };
for (const n of ['madeira', 'metal', 'chaves', 'livro', 'almofada']) { const r = balancar(n, n); ok(r.a.length === r.b.length && r.a.every((x, i) => Math.abs(x[0] - r.b[i][0]) < 0.02) && Math.abs(r.prato) < 0.01, `${n} com ${n}: batem juntas (${r.a.length} batidas) e empatam`); }
for (const n of ['madeira', 'metal', 'chaves', 'livro', 'segredo']) ok(balancar(n, n).a.length >= 4, `${n}: dá para ouvir`);
ok(balancar('almofada', null, 6, 5).a.length > 0, 'almofada: sacudindo, faz puf');
ok(balancar(null, null).a.length === 0, 'vazia: nada bate');
const difere = (a, b) => { const r = balancar(a, b); return Math.abs(r.prato) > 0.3 || r.a[0]?.[1] !== r.b[0]?.[1] || Math.abs((r.a[0]?.[0] ?? 99) - (r.b[0]?.[0] ?? 99)) > 0.1; };
for (const [a, b] of [['madeira', 'metal'], ['madeira', 'chaves'], ['metal', 'chaves'], ['almofada', null], ['livro', 'chaves'], ['segredo', 'pedra'], ['segredo', 'madeira'], ['segredo', 'chaves']]) ok(!combinam(a, b) && difere(a, b), `${a} e ${b || 'nada'}: dá para ver ou ouvir a diferença`);
for (const n of ['regua', 'pente', 'colher']) ok(combinam('segredo', n) && !difere('segredo', n), `${n}: combina com a caixa de Grauben`);

// Nada se atravessa: em qualquer ângulo, a caixa fica acima do prato, e as duas não se tocam
const TODOS = Array.from({ length: 69 }, (_, k) => (k - 34) * grau), chao = (s, a) => Math.min(...cantos(s, a, ALT + levantar(a)).map(p => p[1]));
ok(TODOS.every(a => chao(-1, a) >= PRATO && chao(1, a) >= PRATO), `girando até ${(ANGULO * 1.12 / grau).toFixed(0)} graus, o canto mais baixo não encosta no prato`);
const direita = (a) => Math.max(...cantos(-1, a, ALT, Math.sin(a) * 0.3).map(p => p[0])) + 0.16, esquerda = (a) => Math.min(...cantos(1, a, ALT, Math.sin(a) * 0.3).map(p => p[0])) - 0.16;
ok(TODOS.every(a => direita(a) < esquerda(a) + 0.001), 'juntas: as caixas não se esbarram, nem com o tranco da batida');
ok(TODOS.every(a => direita(a) < esquerda(0) + 0.001 && direita(0) < esquerda(a) + 0.001), 'uma de cada vez: a que gira não esbarra na parada');

// Uma de cada vez
{ const g = new Gangorra(); g.juntas = false; g.a.por('madeira'); g.b.por('madeira'); g.inclinar(ANGULO, 'b'); for (let k = 0; k < 60; k++) g.passar(1 / 60); ok(g.a.ang === 0 && g.a.itens[0].x === 0 && g.b.itens[0].x > 1, 'separadas: só a caixa que está na mão se mexe'); }
// Cada caixa dos degraus tem uma resposta só, e toda escolha errada dá para perceber (peso, movimento ou som)
const escolhas = (r) => { const l = r.suspeitos.filter(n => n !== 'nada'), t = r.suspeitos.includes('nada') ? ['nada'] : []; t.push(...l); if (r.cabem === 2) l.forEach((a, i) => l.slice(i + 1).forEach(b => t.push(`${a}+${b}`))); return t; };
for (const [i, d] of [RODADAS, ...DEGRAUS].entries()) for (const r of d) { const c = escolhas(r).filter(e => combinam(e, r.dentro)); ok(c.length === 1 && (!r.cabem || lista(r.dentro).length <= 2), `${i ? `degrau ${i}` : 'história'}, ${r.dentro}: uma resposta só entre ${escolhas(r).length}`); }
ok(DEGRAUS.at(-1).every(r => escolhas(r).some(e => !combinam(e, r.dentro) && peso(e) === peso(r.dentro))), 'último degrau: a balança sozinha não resolve');
ok(combinam('chaves+madeira', 'madeira+chaves') && !combinam('madeira', 'madeira+chaves'), 'duas coisas: a ordem não importa, a quantidade sim');

// O tablet na mão: a parte da gravidade que puxa para o lado da tela, em qualquer posição de segurar
const segura = (f, seg = 1, n = new Nivel()) => { let r = 0; for (let t = 0; t <= seg; t += 1 / 60) r = n.ler(...f(t), t); return { r: r / grau, n }; };
for (const [nome, a, b] of [['deitado no colo', [20, 0, 0], [20, 20, 0]], ['em pé, tela alta', [90, 0, 0], [70, 90, 0]], ['paisagem, virado à esquerda', [0, -40, 90], [20, -40, 90]], ['paisagem, virado à direita', [0, 40, 270], [-20, 40, 270]]]) { const { n } = segura(() => a), r = segura(() => b, 0.1, n).r; ok(r > 20, `${nome}: lado direito para baixo inclina para a direita (${r.toFixed(0)} graus)`); }
{ const { n } = segura(() => [30, 6, 0]); ok(segura((t) => [30, 6 + 2 * Math.sin(t * 8), 0], 1, n).r === 0, 'segurar torto e tremer um pouco não mexe a caixa'); }
{ const { n } = segura(() => [30, 0, 0]); segura(() => [30, 6, 0], 6, n); ok(segura(() => [30, 6, 0], 0.1, n).r === 0, 'mudou o jeito de segurar: o zero acompanha'); }
if (falhas) { console.error(`${falhas} falha(s)`); process.exit(1); }
