// Fotografa cada página e cada gravura de uma parte de Viagem e lista erros de JavaScript, do console e arquivos que faltam (404).
// Uso: node tools/noite/fotografar-livro.cjs <parte> <largura> <altura> <páginas: 0,1,2> <pasta das fotos>
// Antes, na raiz do projeto: python3 -m http.server 8123 (outra porta: PORTA=8130). ESPERA=ms muda a espera de cada gravura (7000).
const { chromium } = require('playwright');
const [, , parte, W, H, paginas, pasta] = process.argv;
if (!pasta) { console.error('Uso: node tools/noite/fotografar-livro.cjs <parte> <largura> <altura> <páginas> <pasta>'); process.exit(1); }
(async () => {
    require('fs').mkdirSync(pasta, { recursive: true });
    const b = await chromium.launch(), erros = new Set();
    const p = await (await b.newContext({ viewport: { width: +W, height: +H }, hasTouch: true, serviceWorkers: 'block' })).newPage();
    p.on('pageerror', e => erros.add(e.message));
    p.on('console', m => { if (m.type() === 'error') erros.add(m.text()); });
    p.on('response', r => { if (r.status() >= 400) erros.add(`${r.status()} ${r.url()}`); });
    for (const i of paginas.split(',')) {
        await p.goto(`http://localhost:${process.env.PORTA || 8123}/viagem-ao-centro-da-terra/parte-${parte}.html?page=${i}`);
        await p.waitForTimeout(900);
        const n = Math.max(1, await p.locator(`#page-${i} [data-vg-ir]`).count());
        for (let m = 0; m < n; m++) {
            if (m) { await p.locator(`#page-${i} [data-vg-ir="${m}"]`).tap(); await p.waitForTimeout(+(process.env.ESPERA || 7000)); }
            await p.screenshot({ path: `${pasta}/${W}-${i}-${m}.jpg`, type: 'jpeg', quality: 70 });
        }
        console.log(`página ${i}: ${n} foto(s)`);
    }
    console.log('erros:', [...erros].join('\n') || 'nenhum');
    await b.close(); process.exitCode = erros.size ? 1 : 0;
})();
