// Monta os laboratórios de Viagem ao Centro da Terra: tools/laboratorios/<nome>/ → viagem-ao-centro-da-terra/laboratorios/<nome>/
// O nome do arquivo leva o hash do conteúdo: o service worker guarda "cache primeiro", e um nome novo é o que faz o tablet
// buscar a versão nova. Quem lê o livro não precisa de build: o resultado fica versionado. Uso: npm run build:laboratorios [-- <nome>]
import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';

for (const nome of readdirSync('tools/laboratorios').filter(n => existsSync(`tools/laboratorios/${n}/jogo.js`) && (!process.argv[2] || n === process.argv[2]))) {
    const de = `tools/laboratorios/${nome}`, para = `viagem-ao-centro-da-terra/laboratorios/${nome}`;
    const r = await build({ entryPoints: [`${de}/jogo.js`], bundle: true, minify: true, format: 'esm', target: ['chrome90', 'safari15'], write: false, legalComments: 'none' });
    const js = r.outputFiles[0].contents, css = readFileSync(`${de}/${nome}.css`);
    const h = (b) => createHash('sha256').update(b).digest('hex').slice(0, 8);
    rmSync(para, { recursive: true, force: true }); mkdirSync(para, { recursive: true });
    const nJs = `jogo-${h(js)}.js`, nCss = `jogo-${h(css)}.css`;
    writeFileSync(`${para}/${nJs}`, js); writeFileSync(`${para}/${nCss}`, css);
    for (const p of ['img', 'som', 'voz', 'pintura']) if (existsSync(`${de}/${p}`)) cpSync(`${de}/${p}`, `${para}/${p}`, { recursive: true, filter: f => !f.endsWith('indice.json') });
    // O que precisa chegar antes da primeira tela (abertura.json: lista de arquivos), com o tamanho, para a barra de progresso
    const abertura = existsSync(`${de}/abertura.json`) ? JSON.parse(readFileSync(`${de}/abertura.json`, 'utf8')) : [];
    const arquivos = [nJs, ...abertura].map(f => [`./${f}`, statSync(`${para}/${f}`).size]);
    writeFileSync(`${para}/index.html`, readFileSync(`${de}/index.html`, 'utf8').replaceAll('__JS__', nJs).replace('__CSS__', nCss).replace('__ARQUIVOS__', JSON.stringify(arquivos)));
    console.log(`${para}: ${(js.length / 1e6).toFixed(2)} MB de código, ${(gzipSync(js).length / 1e6).toFixed(2)} MB na rede`);
}
