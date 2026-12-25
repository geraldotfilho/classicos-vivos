// A sombra conta a ciência certa? npm run testar:laboratorios
import { sol, ponta, menor, horas, EPOCAS, LIMITE, pontaJogo, solJogo } from './sol.js';
let falhas = 0; const ok = (c, t) => { console.log(`${c ? '✓' : '✗'} ${t}`); if (!c) falhas++; }, perto = (a, b, e = 0.02) => Math.abs(a - b) < e;
const H = Array.from({ length: 121 }, (_, k) => k / 10);
ok(H.every(h => perto(Math.hypot(...Object.values(sol(h))), 1, 1e-9)), 'a direção do sol tem tamanho 1');
ok(perto(Math.asin(sol(0).y) * 180 / Math.PI, 48.6, 0.1), 'em junho, o sol do meio-dia fica a 48,6 graus');
ok(perto(menor(), 0.88) && perto(ponta(2).tam, 1.03) && perto(ponta(4).tam, 1.5) && perto(ponta(6).tam, 2.59), 'tamanhos de junho: 0,9 · 1,0 · 1,5 · 2,6');
ok(ponta(-3).x < 0 && ponta(3).x > 0 && ponta(0).z < 0 && perto(ponta(0).x, 0, 1e-9), 'de manhã a sombra vai para o oeste; ao meio-dia, para o norte; de tarde, para o leste');
for (const [n, d] of Object.entries(EPOCAS)) {
    const v = H.filter(h => ponta(h, d)); ok(v.every((h, k) => !k || ponta(h, d).tam > ponta(v[k - 1], d).tam), `${n}: a sombra só cresce depois do meio-dia, então o tamanho mínimo é único`);
    ok(v.every(h => perto(ponta(h, d).tam, ponta(-h, d).tam, 1e-9)), `${n}: a manhã é o espelho da tarde`);
}
ok(H.filter(h => h >= 0.5 && h <= LIMITE).every(h => { const r = horas(ponta(h).tam); return r.length === 2 && perto(r[1], h, 1e-6) && perto(r[0], -h, 1e-6); }), 'todo tamanho maior que o mínimo aparece duas vezes: a roda de cordão cruza em dois lugares');
ok(horas(menor()).length === 1 && horas(menor() * 0.95).length === 0, 'a mais curta aparece uma vez; menor que ela, nunca');
ok(menor(EPOCAS.agosto) > menor() * 1.4 && menor(EPOCAS.dezembro) > 25, `depois de junho ela cresce: agosto ${menor(EPOCAS.agosto).toFixed(2)}, dezembro ${menor(EPOCAS.dezembro).toFixed(0)}`);
ok(solJogo(-3).x < 0 && pontaJogo(-3).x > 0 && pontaJogo(0).z > 0, 'na tela: o sol nasce à esquerda, e a sombra do meio-dia vem para a criança');
ok(H.filter(h => h <= 5).every(h => pontaJogo(h, EPOCAS.agosto)?.tam > pontaJogo(h).tam), 'na mesma hora, a sombra de agosto é sempre maior: cada marca do recado tem uma época só');
if (falhas) { console.error(`${falhas} falha(s)`); process.exit(1); }
