// A mordida conta a ciência certa? node tools/laboratorios/mordida/testar.mjs
import { BRINQUEDO, AXEL, JANGADA, CABECAS, BARRA, FILA, BOCAS, Barra, semDentes, encostar, melhor, serve, ferroDaHistoria, FALTAS, rodadaFalta, QUATRO, DUAS, rodadaDuas, COME, COMIDAS, consegue, corpo, maior } from './dentes.js';
import { FALAS } from './dados.js';
let falhas = 0; const ok = (c, t) => { console.log(`${c ? '✓' : '✗'} ${t}`); if (!c) falhas++; }, S = BRINQUEDO;
const morde = (n) => { const b = new Barra(), v = b.volume(), r = b.morder(BOCAS[n], { s: S }); return { b, r, sobra: b.volume() / v }; }, p = morde('ponta'), c = morde('chato'), s = morde('serra');
const alto = (b, x) => b.em(x, FILA), passo = 1.5 * S;
ok(alto(p.b, 0) < BARRA.A - 0.3 && alto(p.b, passo / 2) > BARRA.A - 0.05 && p.b.marcas.length === 11, 'dente de ponta: um furo fundo em cada dente, e massa inteira entre eles');
ok(alto(c.b, passo) < BARRA.A - 0.15 && alto(c.b, passo) > BARRA.A - 0.3 && Math.abs(alto(c.b, 0.25) - alto(c.b, 0.5)) < 0.03, 'dente chato: raso, largo e plano');
ok(s.r.corta && alto(s.b, 0.5) < 0.05 && s.b.em(0, 0.6) === 0 && s.b.em(0, -0.5) > 0.5, 'dente de serrinha: o pedaço da frente sai, e o resto fica inteiro');
ok(maior(BOCAS.serra) * S * 2 > BARRA.A && maior(BOCAS.ponta) * S < BARRA.A, 'as serrinhas de cima e de baixo se encontram; a ponta não atravessa');
ok([p, c].every(m => m.sobra > 0.88 && m.sobra < 1) && s.sobra < 0.8, `a massa vai para os lados, não some (${p.sobra.toFixed(3)} e ${c.sobra.toFixed(3)}); só a serrinha tira pedaço (${s.sobra.toFixed(2)})`);
{ const b = new Barra(); b.morder(BOCAS.serra, { s: S }); for (let x = -3.8; x < 3.9; x += 0.2) for (let k = 0; k < 6; k++) b.alisar(x); ok(b.h.every((v, i) => Math.abs(v - b.lisa[i]) < 0.02), 'o dedo alisa a barra inteira'); }
const F = ferroDaHistoria(); ok(F.marcas.length === 5 && F.marcas.every(m => Math.abs(m.x) < 3.2), `cinco furos no ferro (${F.marcas.map(m => m.x.toFixed(2)).join(' ')})`);
ok(F.marcas.every((m, i) => !i || Math.abs(m.x - F.marcas[i - 1].x - 1.5) < 1e-6), 'os furos têm a distância dos dentes de quem mordeu');
for (const n of ['ponta', 'chato', 'serra']) { const r = serve(BOCAS[n], S, F); ok(!r.serve && r.desceu < 0.12, `no tamanho de brinquedo, a boca ${n} não entra no ferro (desceu ${r.desceu.toFixed(3)})`); }
const desce = (e) => encostar(BOCAS.ponta, e, F, 0); { const cheio = desce(1).desceu; let certo = []; for (let e = S; e <= 1.25; e += 0.005) if (desce(e).desceu > cheio * 0.8) certo.push(e);
    ok(cheio > 0.4 && certo.length && Math.min(...certo) > 0.97 && Math.max(...certo) < 1.04, `crescendo, a boca só cai nos furos num tamanho: ${Math.min(...certo).toFixed(2)} a ${Math.max(...certo).toFixed(2)}`); }
ok(desce(0.5).cheios === 5 && desce(0.5).desceu < 0.05, 'com metade do tamanho, há um dente em cada furo e outro sobrando no meio: não entra');
ok(BOCAS.ponta.l > AXEL * 1.1 && BOCAS.ponta.l < 19.5, `a boca é mais comprida que Axel deitado (${BOCAS.ponta.l * 10} cm e ${AXEL * 10} cm)`);
ok(corpo(BOCAS.ponta.l) === 3 * JANGADA && 2 * BOCAS.ponta.l > JANGADA && BOCAS.ponta.l < JANGADA, `${CABECAS} cabeças são ${corpo(BOCAS.ponta.l) / 10} metros, três jangadas; a segunda já passa da primeira`);
FALTAS.forEach((r, k) => { const R = rodadaFalta(r), v = R.bocas.map(b => serve(b, 0.4, R.ferro)); ok(v.every((x, i) => x.serve === (i === R.certa)), `falta um dente, rodada ${k + 1}: só a certa enche todos os furos (${R.ferro.marcas.length} furos; ${v.map(x => x.desceu.toFixed(2) + '/' + x.cheios).join(', ')})`); });
DUAS.forEach((r, k) => { const R = rodadaDuas(r), v = QUATRO.map(q => serve(q.boca, q.s, R.ferro, false, q.fundo)); ok(v.every((x, i) => x.serve === R.quais.includes(i)), `duas mordidas, rodada ${k + 1}: ${v.map(x => (x.serve ? 'sim ' : 'não ') + x.desceu.toFixed(2)).join(', ')}`); });
ok(Object.values(COME).every(m => COMIDAS.every(q => m[q])) && ['ponta', 'chato', 'serra'].map(n => COMIDAS.filter(q => consegue(n, q)).length).join('') === '122', 'cada boca tem o que come e o que não consegue; a de ponta só segura peixe');
const l = Object.entries(FALAS); ok(l.length <= 46 && l.every(([, [q, t]]) => ['axel', 'tio', 'hans'].includes(q) && t.split(/\s+/).length <= 15), `${l.length} falas, todas curtas`);
ok(l.every(([, [q, t]]) => !/\b[Oo] tio\b|fresco|r[ée]ptil|sauro|monstro|\bdois\b|gente/i.test(t) && (q !== 'hans' || t.split(' ').length === 1)), 'nada proibido nas falas, e Hans diz uma palavra');
if (falhas) { console.error(`${falhas} falha(s)`); process.exit(1); }
