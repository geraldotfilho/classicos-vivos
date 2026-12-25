// Anima uma imagem com o Gemini Omni (`gemini-omni-1.2-flash`), pela API paga. Um clipe por vez, sem repetir sozinho.
// ⚠️ REGRA DO HUMANO (AGENTS.md §2.7): só com autorização dele na sessão, para o que ele autorizou. Sem `--autorizado`, só mostra o custo.
//   node tools/gerar-video.mjs --imagem a.png [--fim b.png] --pedido "..." --segundos 4 --resolucao 720p --saida clipe.mp4 [--autorizado]
// Com --fim igual a --imagem, o clipe começa e termina no mesmo quadro (laço). A chave é injetada pelo proxy do ambiente.
// Preço (2026-12-25, https://aistudio.google.com/docs/pricing): entrada US$ 1,50/M; vídeo US$ 12/M, 5.792 tokens por segundo em 720p. Não há Batch.
import { appendFileSync, readFileSync, writeFileSync } from 'node:fs';
import { setGlobalDispatcher, EnvHttpProxyAgent } from 'undici';
setGlobalDispatcher(new EnvHttpProxyAgent({ headersTimeout: 15 * 60e3, bodyTimeout: 15 * 60e3 }));

const o = {}; const av = process.argv.slice(2);
for (let i = 0; i < av.length; i++) { const k = av[i].replace(/^--/, ''); o[k] = k === 'autorizado' ? true : av[++i]; }
const MODELO = 'gemini-omni-1.2-flash', seg = Number(o.segundos || 3), res = o.resolucao || '720p', TOK = { '360p': 1931, '720p': 5792, '1080p': 8688 }[res];
console.log(`${MODELO}: ${seg} s em ${res}, ≈ US$ ${(TOK * seg * 12 / 1e6).toFixed(3)}`);
if (!o.autorizado) { console.log('Sem --autorizado: nada foi pedido.'); process.exit(0); }
const img = (f) => ({ type: 'image', data: readFileSync(f).toString('base64'), mime_type: /png$/.test(f) ? 'image/png' : 'image/jpeg' });
const corpo = { model: MODELO, input: [img(o.imagem), ...(o.fim ? [img(o.fim)] : []), { type: 'text', text: o.pedido }], response_format: { type: 'video', duration: `${seg}s`, resolution: res, aspect_ratio: o.proporcao || '16:9' } };
const r = await fetch('https://generativelanguage.googleapis.com/v1beta/interactions', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(corpo) });
const j = await r.json().catch(() => ({}));
if (!r.ok) { console.error(r.status, JSON.stringify(j).slice(0, 1200)); process.exit(1); }
const v = (j.steps || []).flatMap(s => s.content || []).find(c => c.type === 'video');
const u = j.usage || j.usage_metadata || {}; console.log('status:', j.status, '| usage:', JSON.stringify(u).slice(0, 600));
const saiu = u.total_output_tokens ?? TOK * seg, entrou = u.total_input_tokens ?? 0, usd = v ? entrou * 1.5 / 1e6 + saiu * 12 / 1e6 : 0;
appendFileSync('docs/arte/gastos.csv', `${new Date().toISOString().slice(0, 16)},${MODELO},standard,"video ${seg}s ${res} ${o.saida.split('/').pop()}",1,${v ? 1 : 0},${entrou},${saiu},0,${usd.toFixed(4)}\n`);
if (!v?.data) { console.error('sem vídeo na resposta:', JSON.stringify(j).slice(0, 1500)); process.exit(1); }
writeFileSync(o.saida, Buffer.from(v.data, 'base64')); console.log(`✅ ${o.saida} · 💰 ≈ US$ ${usd.toFixed(4)}`);
