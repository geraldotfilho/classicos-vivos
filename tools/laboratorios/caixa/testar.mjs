// A física da caixa conta a ciência certa? npm run testar:laboratorios
import { COISAS, combinam, Gangorra, Caixa, ANGULO } from './fisica.js';
let falhas = 0; const ok = (c, t) => { console.log(`${c ? '✓' : '✗'} ${t}`); if (!c) falhas++; };
const grau = Math.PI / 180, sai = (n) => { for (let a = 0.5; a <= 60; a += 0.5) { const c = new Caixa(); c.por(n); for (let k = 0; k < 120; k++) c.passo(1 / 240, a * grau, 0); if (Math.abs(c.x) > 0.02) return a; } return 90; };
const s = Object.fromEntries(Object.keys(COISAS).map(n => [n, sai(n)])); console.log('  sai com (graus):', JSON.stringify(s));
ok(s.madeira === s.metal && s.madeira < 5, 'as duas bolas saem juntas, quase sem inclinar');
ok(s.madeira < s.chaves && s.chaves < s.regua && s.regua < s.livro && s.livro < s.almofada, 'ordem do atrito: bola, chaves, régua, livro, almofada');
ok(s.almofada > ANGULO / grau, 'a almofada fica parada só com a inclinação');
const balancar = (a, b, seg = 8, ritmo = 2.1) => { const g = new Gangorra(), h = { a: [], b: [] }; let t = 0; g.balanca = true; g.a.por(a); g.b.por(b); for (; t < seg; t += 1 / 60) { g.alvo = ANGULO * Math.sign(Math.sin(t * ritmo)); g.passar(1 / 60, (q, l, f, som) => h[q].push([t, som, f])); } return { ...h, prato: g.prato }; };
for (const n of ['madeira', 'metal', 'chaves', 'livro', 'almofada']) { const r = balancar(n, n); ok(r.a.length === r.b.length && r.a.every((x, i) => Math.abs(x[0] - r.b[i][0]) < 0.02) && Math.abs(r.prato) < 0.01, `${n} com ${n}: batem juntas (${r.a.length} batidas) e empatam`); }
for (const n of ['madeira', 'metal', 'chaves', 'livro', 'segredo']) ok(balancar(n, n).a.length >= 4, `${n}: dá para ouvir`);
ok(balancar('almofada', null, 6, 5).a.length > 0, 'almofada: sacudindo, faz puf');
ok(balancar(null, null).a.length === 0, 'vazia: nada bate');
const difere = (a, b) => { const r = balancar(a, b); return Math.abs(r.prato) > 0.3 || r.a[0]?.[1] !== r.b[0]?.[1] || Math.abs((r.a[0]?.[0] ?? 99) - (r.b[0]?.[0] ?? 99)) > 0.1; };
for (const [a, b] of [['madeira', 'metal'], ['madeira', 'chaves'], ['metal', 'chaves'], ['almofada', null], ['livro', 'chaves'], ['segredo', 'pedra'], ['segredo', 'madeira'], ['segredo', 'chaves']]) ok(!combinam(a, b) && difere(a, b), `${a} e ${b || 'nada'}: dá para ver ou ouvir a diferença`);
for (const n of ['regua', 'pente', 'colher']) ok(combinam('segredo', n) && !difere('segredo', n), `${n}: combina com a caixa de Grauben`);
if (falhas) { console.error(`${falhas} falha(s)`); process.exit(1); }
