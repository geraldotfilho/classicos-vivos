// Testa a porta entre o livro e um laboratório: abre pela página, sai pelo ✕, abre de novo e segue para a página seguinte.
// Uso: node tools/noite/testar-porta.cjs <parte> <página> <laboratório>     Servidor e PORTA: como em fotografar-livro.cjs.
const { chromium } = require('playwright');
const [, , parte, pagina, lab] = process.argv;
if (!lab) { console.error('Uso: node tools/noite/testar-porta.cjs <parte> <página> <laboratório>'); process.exit(1); }
(async () => {
    const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
    const p = await (await b.newContext({ viewport: { width: 800, height: 1280 }, hasTouch: true, serviceWorkers: 'block' })).newPage(), erros = new Set();
    p.on('pageerror', e => erros.add(e.message)); p.on('response', r => { if (r.status() >= 400) erros.add(`${r.status()} ${r.url()}`); });
    await p.goto(`http://localhost:${process.env.PORTA || 8123}/viagem-ao-centro-da-terra/parte-${parte}.html?page=${pagina}`); await p.waitForTimeout(800);
    const botao = p.locator(`[data-laboratorio="${lab}"]`), sair = p.frameLocator('.vg-laboratorio').locator('#sair');
    await botao.tap(); await sair.waitFor({ timeout: 20000 }); await p.waitForTimeout(5000); await sair.tap({ timeout: 15000 }); await p.waitForTimeout(600);
    const saiu = await p.locator('.vg-laboratorio').count() === 0;
    await botao.tap(); await p.waitForTimeout(3000);
    await p.frames().find(f => f.url().includes('/laboratorios/')).evaluate(() => parent.postMessage({ acao: 'seguir' }, location.origin)); await p.waitForTimeout(900);
    const foi = await p.evaluate(() => currentPage), certo = saiu && foi === +pagina + 1 && !erros.size;
    console.log(`${certo ? '✅' : '❌'} ${lab}: ✕ ${saiu ? 'fechou' : 'NÃO fechou'}; "Continuar" levou à página ${foi}; erros: ${[...erros].join(' | ') || 'nenhum'}`);
    await b.close(); process.exitCode = certo ? 0 : 1;
})();
