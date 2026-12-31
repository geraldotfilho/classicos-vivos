// Monta em sequência os clipes do Flow com a gravação original, e uma versão lado a lado com o rascunho 3D.
// uso: node montar.mjs <pasta-dos-clipes> <saida> <primeiro> <ultimo> [plano=quadro ...]
//   ex.: node montar.mjs clipes saida 1 4 1=12 2=4 3=4 4=19
// A pasta tem esp_p01_ok.mp4, esp_p02_ok.mp4... "plano=quadro" diz em que quadro (24 por segundo) do clipe o plano começa;
// sem dizer, 12. A música é um trecho contínuo da gravação, nunca emendado (decisão do humano, 2026-12-29). Precisa do ffmpeg.
import { spawnSync } from 'child_process'; import fs from 'fs'; import path from 'path';
const [,, clipes, saida, a, b, ...resto] = process.argv, D = import.meta.dirname;
if (!b) { console.log('uso: node montar.mjs <pasta-dos-clipes> <saida> <primeiro> <ultimo> [plano=quadro ...]'); process.exit(1); }
const desvio = Object.fromEntries(resto.map(x => x.split('=').map(Number))), q = s => Math.round(s * 24);
const planos = JSON.parse(fs.readFileSync(path.join(D, 'planos.json'), 'utf8')).planos.slice(a - 1, b), musica = path.join(D, '../../../robin-hood/audio/cancoes/esperancar-master.mp3'), rascunho = path.join(D, 'kit/rascunho-3d.mp4');
const arq = p => path.join(clipes, `esp_p${String(p.plano).padStart(2, '0')}_ok.mp4`), faltam = planos.filter(p => !fs.existsSync(arq(p)));
if (faltam.length) { console.error('Faltam clipes: ' + faltam.map(arq).join(', ')); process.exit(1); }
const ff = (...x) => { const r = spawnSync('ffmpeg', ['-v', 'error', '-y', ...x], { stdio: 'inherit' }); if (r.error || r.status) { console.error('O ffmpeg falhou.', r.error?.message ?? ''); process.exit(1); } };
let soma = 0; const filtros = planos.map((p, i) => { const n = q(p.fim) - q(p.inicio), d = desvio[p.plano] ?? 12; soma += n; return `[${i}:v]fps=24,scale=1920:1080:flags=lanczos,setsar=1,tpad=stop_mode=clone:stop=24,trim=start_frame=${d}:end_frame=${d + n},setpts=PTS-STARTPTS[v${i}]`; });
const seg = soma / 24, ini = q(planos[0].inicio) / 24, x264 = ['-c:v', 'libx264', '-crf', '17', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart'];
fs.mkdirSync(saida, { recursive: true }); const corte = path.join(saida, `planos-${a}-a-${b}.mp4`), lado = path.join(saida, `planos-${a}-a-${b}-lado-a-lado.mp4`);
ff(...planos.flatMap(p => ['-i', arq(p)]), '-ss', String(ini), '-t', String(seg), '-i', musica, '-filter_complex', `${filtros.join(';')};${planos.map((_, i) => `[v${i}]`).join('')}concat=n=${planos.length}:v=1:a=0[v]`, '-map', '[v]', '-map', `${planos.length}:a`, ...x264, corte);
ff('-ss', String(ini), '-i', rascunho, '-i', corte, '-filter_complex', '[0:v]fps=24,scale=960:540,setsar=1[e];[1:v]scale=960:540,setsar=1[d];[e][d]hstack=shortest=1[v]', '-map', '[v]', '-map', '1:a', '-frames:v', String(soma), ...x264, lado);
console.log(`${soma} quadros, ${seg.toFixed(2)} s, canção a partir de ${ini.toFixed(2)} s:\n${corte}\n${lado}  (à esquerda, o rascunho)`);
