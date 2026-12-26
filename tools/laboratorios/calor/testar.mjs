// O calor conta a ciência certa? npm run testar:laboratorios
import { TUNEL, PELE, CHA, RISCOS, K, risco, graus, passo, fluxo, empatou, quantoFalta, trocar, depois, NOITE, ar, mistura, tato, PUXA, palpiteDeAxel, medida } from './calor.js';
let falhas = 0; const ok = (c, t) => { console.log(`${c ? '✓' : '✗'} ${t}`); if (!c) falhas++; }, perto = (a, b, e = 0.02) => Math.abs(a - b) < e;
const anda = (t, alvo, seg) => { const v = [t]; for (let k = 0; k < seg * 30; k++) v.push(t = passo(t, alvo, 1 / 30)); return v; };
ok(risco(TUNEL) === 1 && risco(PELE) === 4 && risco(CHA) === RISCOS && perto(graus(risco(27)), 27), 'no vidro: pedra no risco 1, mão no 4, chá no 8, e a escala é reta');
const sobe = anda(TUNEL, CHA, 6), desce = anda(CHA, TUNEL, 6);
ok(sobe.every((t, k) => !k || t > sobe[k - 1]) && Math.max(...sobe) < CHA, 'no chá o risquinho só sobe e nunca passa do chá');
ok(desce.every((t, k) => !k || t < desce[k - 1]) && Math.min(...desce) > TUNEL, 'na pedra ele só desce e nunca passa da pedra');
ok(sobe[15] - sobe[0] > sobe[60] - sobe[45], 'quanto maior a diferença, mais depressa o calor passa');
ok(fluxo(TUNEL, CHA) > 0 && fluxo(CHA, TUNEL) < 0 && fluxo(TUNEL, TUNEL) === 0, 'o calor vai do quente para o frio; no empate, não vai para lado nenhum');
ok(risco(sobe[24]) < 6 && !empatou(sobe[24], CHA), 'quem tira antes de um segundo lê errado');
ok(quantoFalta(TUNEL, CHA) < 4 && empatou(sobe[120], CHA), `quem espera acerta: empate no chá em ${quantoFalta(TUNEL, CHA).toFixed(1)} s; na mão, em ${quantoFalta(TUNEL, PELE).toFixed(1)} s`);
ok(perto(anda(CHA, PELE, 9).at(-1), anda(TUNEL, PELE, 9).at(-1), 0.01), 'a mão dá a mesma medida, venha ele do chá ou da pedra: é assim que se confere um termômetro');
{ let a = { t: CHA, c: 2 }, b = { t: TUNEL, c: 1 }; const soma = a.t * a.c + b.t * b.c; let bem = true; for (let k = 0; k < 300; k++) { [a, b] = trocar(a, b, 1 / 30); bem &&= perto(a.t * a.c + b.t * b.c, soma, 1e-6) && a.t >= b.t - 1e-9; } ok(bem && perto(a.t, b.t, 0.05) && perto(a.t, mistura(2, 1), 0.05), 'duas coisas juntas: uma esfria, a outra esquenta, empatam, e nenhum calor some'); }
ok(risco(depois(CHA, NOITE)) - 1 < 0.02 && depois(PELE, NOITE, true) === PELE, 'depois da noite, o chá está igual à pedra; gente continua quente');
ok(depois(PELE, NOITE) - TUNEL < 0.1, 'a manta que esquentou no corpo, sem ninguém dentro, também iguala a pedra');
ok(depois(CHA, 0.5) > PELE, 'o chá recém-feito ainda é mais quente que a gente: só a noite muda isso');
const ds = Array.from({ length: 40 }, (_, k) => k / 10);
ok(ds.every((d, k) => !k || ar([d]) < ar([ds[k - 1]])) && ar([0]) < PELE && ar([9]) - TUNEL < 0.1, 'no escuro: sobe perto, desce longe, e só encostando chega ao risco da pele');
ok(ar([2, 0.3]) === ar([0.3]) && ar([]) === TUNEL, 'com vários escondidos, manda o mais perto; sem ninguém, é tudo pedra');
ok(perto(risco(mistura(1, 1)), 4.5) && risco(mistura(1, 2)) < 4.5 && risco(mistura(1, 2)) > 1 && perto(mistura(2, 2), mistura(1, 1)), 'chá e água, um para um, param no meio; com mais água, param mais perto da água');
{ const v = []; for (let a = 0; a <= 3; a++) for (let b = 0; b <= 3; b++) if (a + b) v.push(mistura(a, b)); ok(v.every(t => t >= TUNEL && t <= CHA), 'nenhuma mistura é mais quente que o chá nem mais fria que a água'); }
ok(tato('martelo') < tato('pedra') && tato('pedra') < tato('meia') && tato('meia') > 30 && tato('martelo') < 13, `a mão se engana: ferro ${tato('martelo').toFixed(0)}, pedra ${tato('pedra').toFixed(0)}, lã ${tato('meia').toFixed(0)}`);
ok(Object.keys(PUXA).every(() => perto(depois(PELE, NOITE), TUNEL, 0.1)), 'o termômetro não: os três estão na temperatura do túnel');
ok([1, 2, 3, 4].every(p => palpiteDeAxel(p) === p) && medida() === 1 && K.ar < K.encosta, 'o palpite cresce um risco em cada parada; a medida fica no risco 1');
if (falhas) { console.error(`${falhas} falha(s)`); process.exit(1); }
