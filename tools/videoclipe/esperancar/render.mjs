// O rascunho 3D inteiro: 4 processos desenham os quadros e o ffmpeg monta o vídeo com a canção, mais um guia limpo por plano.
// uso: node render.mjs <saida>        (leva uns 20 minutos sem placa de vídeo)
import { spawn, spawnSync } from 'child_process'; import fs from 'fs'; import path from 'path';
const O = process.argv[2], D = import.meta.dirname; if (!O) { console.log('uso: node render.mjs <saida>'); process.exit(1); }
const musica = path.join(D, '../../../robin-hood/audio/cancoes/esperancar-master.mp3'), ff = (...a) => { const r = spawnSync('ffmpeg', ['-v', 'error', '-y', ...a], { stdio: 'inherit' }); if (r.error || r.status) { console.error('O ffmpeg falhou.', r.error?.message ?? ''); process.exit(1); } };
const x264 = crf => ['-c:v', 'libx264', '-crf', crf, '-pix_fmt', 'yuv420p', '-movflags', '+faststart'];
const r = await Promise.all([0, 1, 2, 3].map(i => new Promise(ok => spawn(process.execPath, [path.join(D, 'go.mjs'), 8110 + i, path.join(O, 'quadros'), 'r', i, 4], { stdio: 'inherit' }).on('close', ok)))); if (r.some(Boolean)) process.exit(1);
ff('-framerate', '24', '-start_number', '0', '-i', path.join(O, 'quadros/v/%04d.jpg'), '-i', musica, '-t', '88', '-c:a', 'copy', ...x264('18'), path.join(O, 'rascunho-3d.mp4'));
fs.mkdirSync(path.join(O, 'guias'), { recursive: true });
for (let k = 1; k <= 31; k++) { const n = String(k).padStart(2, '0'); ff('-framerate', '24', '-start_number', '0', '-i', path.join(O, `quadros/l/p${n}_%03d.jpg`), '-an', ...x264('14'), path.join(O, `guias/esp_p${n}_guia.mp4`)); }
console.log('Pronto:', path.join(O, 'rascunho-3d.mp4'));
