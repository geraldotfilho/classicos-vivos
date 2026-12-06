// Gera uma página HTML auto-contida de audição com MP3 embutido em base64.
// Uso: node tools/lyria/gerar-audicao.mjs --dir <pasta> --titulo "..." [--transcricoes arquivo.json]

import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';

function parseArgs(argv) {
    const args = { dir: '', titulo: 'Audição Lyria', transcricoes: '', ordem: 'asc', apenas: '' };
    for (let i = 0; i < argv.length; i++) {
        if (argv[i] === '--dir') args.dir = argv[++i];
        else if (argv[i] === '--titulo') args.titulo = argv[++i];
        else if (argv[i] === '--transcricoes') args.transcricoes = argv[++i];
        else if (argv[i] === '--ordem') args.ordem = argv[++i];
        else if (argv[i] === '--apenas') args.apenas = argv[++i];
    }
    return args;
}

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const args = parseArgs(process.argv.slice(2));
if (!args.dir) throw new Error('Informe --dir <pasta>');
const dir = resolve(process.cwd(), args.dir);

const infoExtra = args.transcricoes && existsSync(resolve(process.cwd(), args.transcricoes))
    ? JSON.parse(readFileSync(resolve(process.cwd(), args.transcricoes), 'utf8'))
    : {};

const filtro = args.apenas ? new Set(args.apenas.split(',').map((s) => s.trim())) : null;
const arquivosJson = readdirSync(dir)
    .filter((f) => f.endsWith('.json') && !f.startsWith('transcricoes') && (!filtro || filtro.has(f.replace(/\.json$/, ''))))
    .sort((a, b) => (args.ordem === 'desc' ? -1 : 1) * a.localeCompare(b, 'pt-BR', { numeric: true }));

const cards = arquivosJson.map((jf) => {
    const meta = JSON.parse(readFileSync(join(dir, jf), 'utf8'));
    const base = jf.replace(/\.json$/, '');
    const mp3Name = `${base}.mp3`;
    const mp3Path = join(dir, mp3Name);
    const b64 = existsSync(mp3Path) ? readFileSync(mp3Path).toString('base64') : '';
    const extra = infoExtra[base] || {};
    const duracao = extra.duracao || '—';
    const whisper = extra.whisper || '—';
    const variacao = meta.nota || extra.variacao || '—';

    return `<article class="card">
  <div class="topo">
    <h2>Tomada ${esc(meta.tomada ?? base)}</h2>
    <span class="badge">${esc(duracao)} · MP3 44,1 kHz estéreo 192 kbps</span>
  </div>
  <p class="var"><strong>Variação:</strong> ${esc(variacao)}</p>
  ${b64 ? `<audio controls preload="metadata" src="data:audio/mpeg;base64,${b64}"></audio>` : '<p>Áudio ausente.</p>'}
  <div class="grid">
    <div>
      <h3>Transcrição Whisper (local)</h3>
      <p class="transc">${esc(whisper)}</p>
    </div>
    <div>
      <h3>Tempos retornados pelo Lyria</h3>
      <pre>${esc(meta.outputText || '')}</pre>
    </div>
  </div>
  <details>
    <summary>Prompt completo usado nesta tomada</summary>
    <pre>${esc(meta.prompt || '')}</pre>
  </details>
</article>`;
}).join('\n');

const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${esc(args.titulo)}</title>
  <style>
    body{font-family:system-ui,-apple-system,sans-serif;background:#f5f2eb;color:#1f2937;margin:0;padding:24px;line-height:1.5}
    .wrap{max-width:980px;margin:0 auto}
    h1{margin:0 0 6px;color:#14532d}
    .sub{margin:0 0 20px;color:#4b5563}
    .card{background:#fff;border:1px solid #d1d5db;border-radius:14px;padding:18px 20px;margin-bottom:18px;box-shadow:0 2px 8px rgba(0,0,0,.05)}
    .topo{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px}
    h2{margin:0;color:#166534}
    .badge{background:#dcfce7;color:#14532d;padding:4px 10px;border-radius:999px;font-size:.85rem;font-weight:600}
    .var{margin:6px 0 12px;color:#374151}
    audio{width:100%;margin-bottom:12px}
    .grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}
    @media(max-width:760px){.grid{grid-template-columns:1fr}}
    h3{margin:0 0 6px;font-size:.95rem;color:#111827}
    .transc{margin:0;background:#f9fafb;padding:10px;border-radius:8px;border:1px solid #e5e7eb;font-size:.92rem}
    pre{margin:0;background:#f9fafb;padding:10px;border-radius:8px;border:1px solid #e5e7eb;white-space:pre-wrap;font-size:.82rem;max-height:240px;overflow:auto}
    details{margin-top:10px}
    summary{cursor:pointer;font-weight:600;color:#166534}
  </style>
</head>
<body>
  <div class="wrap">
    <h1>${esc(args.titulo)}</h1>
    <p class="sub">Modelo: <strong>lyria-3.5</strong> (Interactions API) · ${arquivosJson.length} tomadas em MP3 embutido (offline, sem servidor) · Conferência: Whisper local (<code>large-v3-turbo</code>).</p>
    ${cards}
  </div>
</body>
</html>`;

const outPath = join(dir, 'index.html');
writeFileSync(outPath, html, 'utf8');
console.log(`Gerado: ${outPath} (${(html.length / 1024 / 1024).toFixed(2)} MB)`);
