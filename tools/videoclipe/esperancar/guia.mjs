// Vídeo-guia para o Flow: junta planos seguidos do rascunho 3D num arquivo só, para enviar uma vez e recortar lá dentro.
// uso: node guia.mjs <saida.mp4> <primeiro> <ultimo>       ex.: node guia.mjs saida/guia-planos-1-a-4.mp4 1 4
// Cada plano ocupa um bloco com movimento de sobra nas duas pontas. A tabela impressa diz que trecho recortar no Flow
// e o número que a montagem (montar.mjs) pede. O Flow aceita até 60 s por arquivo e pede corte acima de 30 s. Precisa do ffmpeg.
import { spawn, spawnSync } from 'child_process'; import fs from 'fs'; import os from 'os'; import path from 'path';
const [,, saida, a, b] = process.argv, D = import.meta.dirname;
if (!b) { console.log('uso: node guia.mjs <saida.mp4> <primeiro> <ultimo>'); process.exit(1); }
const { planos } = JSON.parse(fs.readFileSync(path.join(D, 'planos.json'), 'utf8')), q = s => Math.round(s * 24);
const L = planos.slice(a - 1, b).map(p => { const n = q(p.fim) - q(p.inicio), trecho = Math.max(4, Math.ceil(n / 24 + .25)), bloco = Math.max(6, trecho + 2); return { k: p.plano, n, trecho, bloco, margem: Math.round((bloco * 24 - n) / 2) }; });
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'guia-'));
for (const p of L) { const r = await Promise.all([0, 1, 2, 3].map(i => new Promise(ok => spawn(process.execPath, [path.join(D, 'go.mjs'), 8140 + i, tmp, 'g', p.k, p.bloco, i, 4, '--roupa'], { stdio: 'inherit' }).on('close', ok)))); if (r.some(Boolean)) process.exit(1); }
let j = 0; for (const p of L) for (let i = 0; i < p.bloco * 24; i++) fs.renameSync(path.join(tmp, `p${String(p.k).padStart(2, '0')}_${String(i).padStart(3, '0')}.jpg`), path.join(tmp, `${String(j++).padStart(5, '0')}.jpg`));
fs.mkdirSync(path.dirname(path.resolve(saida)), { recursive: true });
const f = spawnSync('ffmpeg', ['-v', 'error', '-y', '-framerate', '24', '-i', path.join(tmp, '%05d.jpg'), '-an', '-c:v', 'libx264', '-crf', '14', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', saida], { stdio: 'inherit' });
if (f.error) { console.error('Não consegui rodar o ffmpeg: ' + f.error.message); process.exit(1); }
fs.rmSync(tmp, { recursive: true });
let t = 0; console.log(`\n${saida}: ${j / 24} s\n\nplano | recortar no Flow | na montagem`);
for (const p of L) { const s = (p.bloco - p.trecho) / 2; console.log(`${String(p.k).padStart(5)} | de ${t + s} s a ${t + s + p.trecho} s | ${p.k}=${p.margem - s * 24}`); t += p.bloco; }
