// O bolo conta a ciência certa? npm run testar:laboratorios
import { Bolo, assar, iguaisAte, BASE, NX, NZ, LX, LZ, FUNDO, xDe, MATERIAIS, COISAS, RODADAS, GROSSA, naDobra, dobra, inclina, PAREDE, ACHADOS, topos, combina, PEDACO } from './camadas.js';
let falhas = 0; const ok = (c, t) => { console.log(`${c ? '✓' : '✗'} ${t}`); if (!c) falhas++; }, perto = (a, b, e = 1e-3) => Math.abs(a - b) < e;
let s = 5; const sorte = () => (s = (s * 16807) % 2147483647) / 2147483647, area = 4 * LX * LZ / ((NX - 1) * (NZ - 1)), soma = (v) => v.reduce((a, b) => a + b, 0) * area;
const b = new Bolo(); for (let k = 0; k < 300; k++) { b.pousar('amarela', 0.8, 0.2, 0.01); b.assentar(0, 4); }
ok(perto(soma(b.camadas[0].t), 3, 1e-2), 'nenhum grão some nem aparece: o que caiu é o que está lá');
ok(b.topo(0.8) > b.topo(-1.2) + 0.15, 'a areia faz montinho onde cai');
let ing = 0; for (let j = 2; j < NZ - 2; j++) for (let i = 12; i < NX - 12; i++) { const k = j * NX + i; if (b.camadas[0].t[k] > 0.02 && b.camadas[0].t[k + 1] > 0.02) ing = Math.max(ing, Math.abs(b.alt[k] - b.alt[k + 1]) / (2 * LX / (NX - 1))); }
ok(ing < 1.1, `e o montinho escorrega antes de ficar em pé demais (${ing.toFixed(2)})`);
b.assentar(1, 40); ok(Math.abs(b.topo(0.8) - b.topo(-1.2)) < 0.06 && perto(soma(b.camadas[0].t), 3, 1e-2), 'com calma, a água deixa a camada deitada, sem perder areia');
ok(MATERIAIS.lama.afunda < MATERIAIS.amarela.afunda && MATERIAIS.lama.repouso < MATERIAIS.amarela.repouso, 'a lama afunda mais devagar e se espalha mais que a areia');
const c = assar(['amarela', 'tatuzinho', 'lama', 'peixe', 'vermelha', 'folha', 'branca'], 0.4, sorte), l = c.corte();
ok(c.camadas.length === 4 && c.camadas.every(k => k.t.every(v => v >= 0)), 'quatro areias, quatro camadas, nenhuma espessura negativa');
ok(l.slice(1).every((v, k) => v.every((y, i) => y >= l[k][i])), 'em todo ponto do corte, quem chegou depois está em cima: a de baixo é a mais velha');
ok(c.camadas.every((_, k) => c.camadaEm(0, (l[k][28] + l[k + 1][28]) / 2) === k), 'tocar no corte acha a camada certa');
ok(c.coisas.every(v => c.alturaDe(v) + COISAS[v.tipo].a * 0.6 < c.topo(v.x)), 'cada coisa ficou coberta pelas areias que vieram depois');
ok(c.coisas.every(v => perto(c.alturaDe(v), l[v.depois][Math.round((v.x + LX) / (2 * LX) * (NX - 1))], 0.02)), 'e pousada em cima das que vieram antes');
ok(l[4][28] < -0.1 && l[4][28] > -0.9, `quatro areias enchem o buraco sem transbordar (${l[4][28].toFixed(2)}; vão de altura ${(Math.max(...l[4].slice(8, -8)) - Math.min(...l[4].slice(8, -8))).toFixed(3)})`);
ok(c.corte(1)[4].every((y, i) => y === c.corte(1)[1][i]) && c.em(1).coisas.every(v => v === 0), 'voltando o tempo até o começo, sobra só a camada de baixo');
ok(c.corte(0)[4].every((y, i) => perto(y, BASE[(NZ - 1) / 2 * NX + i])) && c.corte(c.fim)[4].every((y, i) => y === l[4][i]), 'antes de tudo não há nada; e o tempo de agora é o bolo inteiro');
const ordem = c.receita.join(), grossura = c.topo(0); c.apertar(0.86); ok(c.receita.join() === ordem && c.topo(0) < grossura - 0.1, 'apertado, o bolo abaixa, e a ordem continua a mesma');
const antes = c.alturas(3); c.cortarTempo(3); ok(c.receita.join() === 'amarela,tatuzinho,lama' && c.alt.every((y, k) => perto(y, antes[k])), 'dá para voltar no tempo e continuar dali');
ok(iguaisAte(['lama', 'peixe', 'branca'], ['lama', 'peixe', 'amarela']) === 2, 'comparar duas fatias de baixo para cima mostra onde ficam diferentes');
for (let n = 0; n < 40; n++) { const r = ['amarela', 'lama', 'vermelha', 'branca', 'amarela'], m = 3 + n % 3, q = assar(r.slice(0, m), 1.72 / m, sorte); if (q.topo(0) > -0.02) ok(false, `transbordou com ${q.camadas.length}: ${q.topo(0).toFixed(2)}`); }
const alto = RODADAS.map(r => naDobra(r.d, r.velho, 1) - naDobra(r.d, r.novo, 1));
ok(RODADAS.every(r => r.velho.i < r.novo.i && naDobra(r.d, r.velho, 0) < naDobra(r.d, r.novo, 0)), 'desdobrado, o mais velho está sempre embaixo');
ok(alto[0] > 0.25 && alto[1] > 0.25 && alto[2] < -0.25, `dobrado, a altura engana em duas rodadas e não engana na outra (${alto.map(v => v.toFixed(2))})`);
ok(RODADAS.every(r => [-2, -1, 0, 1, 2].every(x => perto(inclina(r.d, x), (dobra(r.d, x + 1e-4) - dobra(r.d, x - 1e-4)) / 2e-4, 1e-2))), 'a inclinação da dobra bate com a curva');
ok(ACHADOS.map(a => a.tipo).join() === 'tatuzinho,peixe,folha' && ACHADOS[0].y < ACHADOS[1].y && ACHADOS[1].y < ACHADOS[2].y, 'na parede: tatuzinho embaixo, peixe no meio, folha no carvão, lá em cima. Quem os acha nessa ordem está subindo');
ok(PAREDE[ACHADOS[2].i].mat === 'carvao', 'a folha está no carvão');
for (const n of [1, 2]) { let pior = 0, em = 0; for (let d = -1.6; d <= 1.2; d += 0.02) if (Math.abs(d) > 0.14) { const v = combina(n, d); if (v > pior) { pior = v; em = d; } } ok(combina(n, 0) > 0.98 && pior < 0.8, `emenda ${n}: as listras combinam num lugar só (certo ${combina(n, 0).toFixed(2)}; o melhor engano, ${pior.toFixed(2)} em ${em.toFixed(2)})`); ok(ACHADOS[n - 1].y + PEDACO - (ACHADOS[n].y - PEDACO) > 0.7, `emenda ${n}: os pedaços se tocam em ${(2 * PEDACO - ACHADOS[n].y + ACHADOS[n - 1].y).toFixed(2)}`); }
if (falhas) { console.error(`${falhas} falha(s)`); process.exit(1); }
