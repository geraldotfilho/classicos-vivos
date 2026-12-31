// Desenha o rascunho 3D num navegador invisível e grava os quadros. Vale no Linux e no Windows (com Chrome ou Edge instalado).
// uso: node go.mjs <porta> <saida> <modo> [argumentos] [opções]
//   q 13:0.5 21:0.9     amostras com letreiro: plano 13 no meio, plano 21 perto do fim
//   p                   PNG do começo, do meio e do fim de cada plano, sem letreiro
//   g 1 6 [i n]         guia limpo do plano 1 num bloco de 6 s, com o plano no meio (parte i de n)
//   r i n               o filme inteiro, parte i de n: l/ = quadros limpos por plano, v/ = com letreiro
// opções: --so=7,8       só esses planos (modo p)
//         --limpo        tira quem aparece cortado na borda do quadro
//         --sem-crianca  o mesmo, e tira o Grilo; no modo p, o nome ganha _sem-grilo
//         --roupa        veste os bonecos com as cores da ilustração, para o vídeo-guia
// Navegador: no Linux, o do pacote @sparticuz/chromium; no Windows e no Mac, o Chrome (ou o Edge). A variável NAVEGADOR aponta outro executável.
import { chromium as pw } from 'playwright-core'; import http from 'http'; import fs from 'fs'; import path from 'path';
const op = Object.fromEntries(process.argv.filter(a => a.startsWith('--')).map(a => { const [k, v = '1'] = a.slice(2).split('='); return [k, v]; }));
const [,, port, out, mode, ...A] = process.argv.filter(a => !a.startsWith('--')), D = import.meta.dirname;
if (!mode) { console.log('uso: node go.mjs <porta> <saida> <q|p|g|r> ...  (veja o começo do arquivo)'); process.exit(1); }
const ler = f => JSON.stringify(JSON.parse(fs.readFileSync(path.join(D, f), 'utf8'))), limpo = op['sem-crianca'] ? 'sem-crianca' : op.limpo || mode === 'g' ? '1' : '';
const html = `<meta charset=utf8><script>RES=${mode == 'p' ? 1 : 2 / 3};FLOW='${limpo}';ROUPA=${op.roupa ? 1 : 0};BEATS=${ler('beats.json')};VERSOS=${ler('versos.json')}</script><script type=importmap>{"imports":{"three":"/node_modules/three/build/three.module.js"}}</script><script type=module src=/scene.js></script>`;
http.createServer((q, r) => { if (q.url == '/') { r.setHeader('content-type', 'text/html'); return r.end(html); } try { const d = fs.readFileSync(path.join(D, path.normalize(q.url))); r.setHeader('content-type', 'text/javascript;charset=utf8'); r.end(d); } catch { r.statusCode = 404; r.end(); } }).listen(+port, '127.0.0.1');

async function abrir() {
    if (process.env.NAVEGADOR) return pw.launch({ executablePath: process.env.NAVEGADOR, headless: true });
    if (process.platform === 'linux') { const { default: c } = await import('@sparticuz/chromium'); return pw.launch({ executablePath: await c.executablePath(), args: [...c.args, '--use-angle=swiftshader', '--enable-unsafe-swiftshader'], headless: true }); }
    for (const channel of ['chrome', 'msedge']) try { return await pw.launch({ channel, headless: true }); } catch { /* tenta o próximo */ }
    throw new Error('Não achei o Chrome nem o Edge. Ponha o caminho do executável na variável NAVEGADOR.');
}
const b = await abrir(), p = await b.newPage();
p.on('pageerror', e => { console.log('ERRO ' + e.stack); process.exit(1); }); p.on('console', m => /error|warn/.test(m.type()) && !/GPU stall|GL Driver|favicon|404/.test(m.text()) && console.log(m.text().slice(0, 300)));
await p.goto(`http://127.0.0.1:${port}/`); await p.waitForFunction('window.ready', null, { timeout: 60000 });
const SH = await p.evaluate(() => SHOTS), n2 = k => String(k).padStart(2, '0'), n3 = k => String(k).padStart(3, '0'), t0 = Date.now(); let c = 0;
fs.mkdirSync(out, { recursive: true });
const sv = (f, d) => { fs.writeFileSync(path.join(out, f), Buffer.from(d.split(',')[1], 'base64')); c++; };
const limpa = (k, f) => p.evaluate(([k, f]) => CL(k, f), [k, f]), letreiro = (k, f) => p.evaluate(([k, f]) => LB(k, f), [k, f]);
if (mode == 'q') for (const a of A) { const [k, u] = a.split(':').map(Number), s = SH[k - 1], f = Math.round(s.fa + (s.fb - 1 - s.fa) * u); await limpa(k, f); sv(`${n2(k)}_${u}.jpg`, await letreiro(k, f)); }
if (mode == 'g') { const [k, seg, i = 0, n = 1] = A.map(Number), s = SH[k - 1], N = seg * 24, m = Math.round((N - (s.fb - s.fa)) / 2); for (let j = i; j < N; j += n) sv(`p${n2(k)}_${n3(j)}.jpg`, await limpa(k, s.fa - m + j)); }
if (mode == 'r') { const L = [], [i, n] = A.map(Number); for (const s of SH) for (let f = s.fa - 12; f < s.fb + 12; f++) L.push([s, f]); for (const d of ['l', 'v']) fs.mkdirSync(path.join(out, d), { recursive: true });
    for (let j = i; j < L.length; j += n) { const [s, f] = L[j]; sv(`l/p${n2(s.n)}_${n3(f - s.fa + 12)}.jpg`, await limpa(s.n, f)); if (f >= s.fa && f < s.fb) sv(`v/${String(f).padStart(4, '0')}.jpg`, await letreiro(s.n, f)); } }
if (mode == 'p') for (const s of SH.filter(s => !op.so || op.so.split(',').includes('' + s.n))) for (const [n, f] of [['ini', s.fa - 12], ['meio', Math.round((s.fa + s.fb) / 2)], ['fim', s.fb + 11]]) sv(`esp_p${n2(s.n)}_${n}${op['sem-crianca'] ? '_sem-grilo' : ''}.png`, await p.evaluate(([k, f]) => PN(k, f), [s.n, f]));
if (c) console.log(`${c} quadros, ${Math.round((Date.now() - t0) / c)} ms cada`); await b.close(); process.exit();
