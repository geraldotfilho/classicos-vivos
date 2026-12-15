// Capturas de QA das panorâmicas da Parte 6 (AGENTS.md §5): retrato 800 × 1280 e paisagem 1280 × 800.
// Antes: sirva a pasta do repositório (python3 -m http.server 8765, ou "python -m http.server 8765" no Windows).
// Uso: node tools/arte/rh6-panoramicas/capturas.mjs 14        (uma ou mais páginas: 1 4 5 12 14 15)
// Se faltar o Playwright: npm i --no-save playwright  e  npx playwright install chromium
// As capturas vão para .cache-arte/qa-rh6/ (fora do Git). Para cada página e tamanho: a abertura, o meio de cada
// passo (tocando a palavra de ação no texto) e o fim; e os erros do console, que precisam ser zero.
import { mkdirSync } from 'node:fs';
import { chromium } from 'playwright';

const pags = process.argv.slice(2).map(Number).filter(Boolean);
if (!pags.length) { console.log('diga as páginas: node tools/arte/rh6-panoramicas/capturas.mjs 1 14 15'); process.exit(1); }
const pasta = '.cache-arte/qa-rh6';
mkdirSync(pasta, { recursive: true });
const navegador = await chromium.launch();
let erros = 0;
for (const [nome, w, h] of [['retrato', 800, 1280], ['paisagem', 1280, 800]]) {
    for (const p of pags) {
        const pg = await navegador.newPage({ viewport: { width: w, height: h } });
        pg.on('pageerror', (e) => { erros++; console.log(`ERRO pág. ${p} ${nome}: ${e.message}`); });
        pg.on('console', (m) => { if (m.type() === 'error') { erros++; console.log(`ERRO console pág. ${p} ${nome}: ${m.text()}`); } });
        await pg.goto(`http://localhost:8765/robin-hood/parte-6.html?page=${p}&adulto=1`, { waitUntil: 'networkidle' });
        await pg.waitForTimeout(1500);
        const palco = pg.locator(`#drop-zone-${p}`);
        await palco.screenshot({ path: `${pasta}/p${p}-${nome}-0-abertura.png` });
        const acoes = pg.locator(`#page-${p} .palavra-acao`);
        const n = await acoes.count();
        for (let k = 0; k < n; k++) {
            await acoes.nth(k).scrollIntoViewIfNeeded();
            await acoes.nth(k).click();
            await pg.waitForTimeout(1800);
            await palco.screenshot({ path: `${pasta}/p${p}-${nome}-${k + 1}a-meio.png` });
            await pg.waitForTimeout(6000);
            await palco.screenshot({ path: `${pasta}/p${p}-${nome}-${k + 1}b-fim.png` });
        }
        console.log(`pág. ${p} ${nome}: ${n} palavras de ação tocadas`);
        await pg.close();
    }
}
// movimento reduzido: só a abertura e o fim, sem viagem
const red = await navegador.newPage({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
for (const p of pags) {
    await red.goto(`http://localhost:8765/robin-hood/parte-6.html?page=${p}&adulto=1`, { waitUntil: 'networkidle' });
    await red.waitForTimeout(1200);
    const acoes = red.locator(`#page-${p} .palavra-acao`);
    const n = await acoes.count();
    if (n) { await acoes.nth(n - 1).click(); await red.waitForTimeout(800); }
    await red.locator(`#drop-zone-${p}`).screenshot({ path: `${pasta}/p${p}-reduzido-fim.png` });
}
await navegador.close();
console.log(`capturas em ${pasta}/ — erros: ${erros}`);
process.exit(erros ? 1 : 0);
