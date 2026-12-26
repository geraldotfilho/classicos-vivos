// A voz conta a ciência certa? npm run testar:laboratorios
import { AR, PEDRA, POR_KM, TOTAL, META, quilometros, voz, cordao, prova, duasBatidas, CHAMAR, BATER } from './onda.js';
import { FALAS } from './dados.js';
let falhas = 0; const ok = (c, t) => { console.log(`${c ? '✓' : '✗'} ${t}`); if (!c) falhas++; }, perto = (a, b, e = 0.05) => Math.abs(a - b) <= e;
ok(perto(quilometros(POR_KM), 1), `três segundos de som no ar são um quilômetro (${quilometros(3).toFixed(2)})`);
ok(META === 12 && META / POR_KM === 4 && perto(quilometros(META), 4, 0.1), `24 de ida e volta, 12 só de ida: ${quilometros(12).toFixed(2)} km, que a história diz "quatro"`);
ok(voz(12, 5).p === 5 && !voz(12, 5).volta && voz(12, 12).p === 12 && voz(12, 17).p === 7 && voz(12, 17).volta, 'a voz vai e volta sempre no mesmo passo');
ok(!voz(12, 23.9).chegou && voz(12, 24).chegou, 'a resposta chega na vigésima quarta pedrinha, nem antes nem depois');
ok([1, 3, 7, 12].every(n => perto(voz(n, n * 0.5).p, n * 0.5) && voz(n, 2 * n).chegou && !voz(n, 2 * n - 0.1).chegou), 'mais longe demora mais, na mesma proporção');
const c = cordao(24, 0); ok(c.dobra === 12 && [...Array(13).keys()].every(k => c.em(k) === k && c.em(24 - k) === k), 'dobrado, o cordão põe cada pedrinha da volta em cima da pedrinha da ida, e a dobra cai no 12');
ok(cordao(24, 24).dobra === 24 && cordao(24, 24).em(24) === 24 && cordao(24, 10).em(24) === 10, 'antes de dobrar, a ponta fica na 24; puxada até a 10, fica na 10');
ok([0, 5, 11, 24].every(p => { const k = cordao(24, p); let s = 0; for (let i = 1; i <= 24; i++) s += k.em(i) >= 0 && Math.abs(k.em(i) - k.em(i - 1)) <= 1 ? 1 : 0; return s === 24; }), 'o cordão nunca estica nem se rasga enquanto dobra');
ok(prova(24) === 'tarde' && prova(4) === 'cedo' && prova(12) === 'bem' && prova(13) === 'bem' && prova(14) === 'tarde', 'o palpite na ponta do cordão chega tarde; perto demais, chega cedo');
ok([2, 6, 10].every(n => { const d = duasBatidas(n); return d.pedra < d.ar / 10 && d.pedra < 1; }) && PEDRA / AR > 10, 'pela pedra, a batida chega antes de cair a primeira pedrinha; pelo ar, bem depois');
ok([2, 6, 10].every(n => Math.round(duasBatidas(n).espera) === n || duasBatidas(n).espera > n * 0.9), 'entre as duas batidas passa quase o tempo inteiro do ar: aqui não se dobra');
ok(CHAMAR.every(r => r.tocas.filter(t => 2 * t === 2 * r.certa).length === 1 && r.tocas.includes(2 * r.certa) && Math.max(...r.tocas) <= 16), 'tocas: uma só responde na hora certa, e há sempre a de quem esqueceu a volta');
ok(BATER.every(r => r.tocas.filter(t => t === r.certa).length === 1 && r.tocas.includes(r.certa / 2) && Math.max(...r.tocas) <= 16), 'batidas: uma só está certa, e há sempre a de quem dobrou sem precisar');
const l = Object.entries(FALAS); ok(l.length <= 48 && l.every(([, [q, t]]) => ['axel', 'tio', 'hans'].includes(q) && t.split(/\s+/).length <= 16), `${l.length} falas, todas curtas`);
ok(l.every(([, [q, t]]) => !/\b[Oo] tio\b|\bmar\b|\bonda|vento|\bquente|\bcentro\b|riacho/.test(t)) && l.filter(([, f]) => f[0] === 'hans').every(([, f]) => f[1].split(' ').length === 1), 'nada proibido nas falas, e Hans diz uma palavra');
if (falhas) { console.error(`${falhas} falha(s)`); process.exit(1); }
