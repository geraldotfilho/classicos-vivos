// Fotografa a cena de cada momento de uma parte, com tudo o que entra por cima, para a página de anotações (gerar-texto.mjs, `gravuras`).
// Uso, com `python3 -m http.server 8123` na raiz: node tools/anotacoes/fotografar-cenas.cjs <livro>/parte-N.html <pasta> [segundos de espera, 10]
// Grava <página>-<momento>.jpg e cenas.json ({ "<página>": [{ arquivo, legenda }] }).
const { chromium } = require('playwright'), fs = require('fs');
const [, , parte, pasta, seg = 10] = process.argv;
if (!pasta) { console.error('Uso: node tools/anotacoes/fotografar-cenas.cjs <livro>/parte-N.html <pasta> [segundos]'); process.exit(1); }
(async () => {
    fs.mkdirSync(pasta, { recursive: true });
    const b = await chromium.launch(), c = await b.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2, serviceWorkers: 'block' });
    const abrir = async (i) => { const p = await c.newPage(); await p.goto(`http://localhost:${process.env.PORTA || 8123}/${parte}?page=${i}`); await p.waitForTimeout(1500); return p; };
    const p0 = await abrir(0), total = await p0.evaluate(() => window.LIVRO.paginas.length), cenas = {};
    const uma = async (i) => {
        const p = await abrir(i), n = Math.max(1, await p.locator(`#page-${i} [data-vg-ir]`).count());
        cenas[i] = [];
        for (let m = 0; m < n; m++) {
            if (m) await p.locator(`#page-${i} [data-vg-ir="${m}"]`).click();
            if (m || !i) await p.waitForTimeout(seg * 1000);
            await p.locator(`#drop-zone-${i}`).screenshot({ path: `${pasta}/${i}-${m}.jpg`, type: 'jpeg', quality: 72 });
            cenas[i].push({ arquivo: `${i}-${m}.jpg`, legenda: await p.locator(`#lens-badge-${i}`).innerText() });
        }
        await p.close();
    };
    for (let i = 0; i < total; i += 5) await Promise.all([...Array(Math.min(5, total - i))].map((_, k) => uma(i + k)));
    fs.writeFileSync(`${pasta}/cenas.json`, JSON.stringify(cenas, null, 1));
    console.log(`${Object.values(cenas).flat().length} cenas de ${total} páginas`);
    await b.close();
})();
