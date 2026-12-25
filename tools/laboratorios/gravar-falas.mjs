// Grava as falas de um laboratório pela API de voz do Gemini (regras: AGENTS.md §2.7; só com autorização do humano na sessão).
//
// Uso: NODE_USE_ENV_PROXY=1 node tools/laboratorios/gravar-falas.mjs areias --seco | --autorizado [--so praia-chegada,achou]
//
// Lê FALAS de tools/laboratorios/<jogo>/dados.js e grava uma fala por arquivo em <jogo>/voz/<id>-<hash>.mp3, com <jogo>/voz/indice.json
// ({ texto: arquivo }). O jogo procura pelo TEXTO: fala mudada e ainda não regravada volta sozinha para a voz do aparelho.
// Só pede o que falta. Vozes escolhidas pelo humano em 2026-12-25 (o tio: "mais velha e mais grave", com humor). Flex (metade do preço); gasto em gastos.csv.
import { readFileSync, writeFileSync, existsSync, mkdirSync, appendFileSync, renameSync, rmSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { setGlobalDispatcher, EnvHttpProxyAgent } from 'undici';
setGlobalDispatcher(new EnvHttpProxyAgent({ headersTimeout: 20 * 60e3, bodyTimeout: 20 * 60e3 }));

const AQUI = dirname(fileURLToPath(import.meta.url)), RAIZ = join(AQUI, '../..');
const ELENCO = {
    axel: { voz: 'pt-br-training-6', estilo: 'curious, good-humored young teenager playing with a friend; natural, warm, playful, clear unhurried pace' },
    tio: { voz: 'pt-br-concierge-3', estilo: 'elderly, deep-voiced, playful uncle with a mischievous sense of humor, a rock scientist always in a hurry, almost laughing at his own jokes; warm, never angry; clear pace for young children' }
};
const [jogo, ...resto] = process.argv.slice(2);
const tem = (x) => resto.includes(x), so = tem('--so') ? resto[resto.indexOf('--so') + 1].split(',') : null;
const { FALAS } = await import(pathToFileURL(join(AQUI, jogo, 'dados.js')).href);
const lista = [];
const andar = (o, id) => Array.isArray(o) ? lista.push({ id: id.join('-'), quem: o[0], texto: o[1] }) : Object.entries(o).forEach(([k, v]) => andar(v, [...id, k]));
andar(FALAS, []);

const espera = (ms) => new Promise(r => setTimeout(r, ms));
const daFala = (arq, id) => !!arq && arq.replace(/-[0-9a-f]{8}\.mp3$/, '') === id;
const pasta = join(AQUI, jogo, 'voz'), arqIndice = join(pasta, 'indice.json');
mkdirSync(pasta, { recursive: true });
const indice = existsSync(arqIndice) ? JSON.parse(readFileSync(arqIndice, 'utf8')) : {};
const pedir = lista.filter(f => so ? so.includes(f.id) : !daFala(indice[f.texto], f.id) || !existsSync(join(pasta, indice[f.texto])));
const segundos = pedir.reduce((s, f) => s + 1 + f.texto.length / 14, 0);
console.log(`${jogo}: ${lista.length} falas, ${pedir.length} a gravar, ~${Math.round(segundos)} s, ≈ US$ ${(segundos * 25 * 4.5 / 1e6).toFixed(3)}`);
if (!tem('--autorizado') || tem('--seco')) process.exit(0);

let pedidos = 0, tokens = 0, usd = 0;
async function gravar(f) {
    const { voz, estilo } = ELENCO[f.quem];
    for (let t = 0, cheio = 0; t < 2; t++) {   // a 2ª tentativa vai no Standard
        const r = await fetch('https://generativelanguage.googleapis.com/v1beta/interactions', {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: 'gemini-3.8-flash-tts', ...(t ? {} : { service_tier: 'flex' }),
                input: [{ type: 'user_input', content: [{ type: 'text', text: f.texto.replace(/ATCHIM/g, 'atchim'), annotations: [{ type: 'speech_metadata', style: estilo }] }] }],
                response_format: { type: 'audio' }, generation_config: { speech_config: [{ voice: voz }] }
            })
        }).catch(e => ({ status: e.message, json: async () => ({}) }));
        const j = await r.json().catch(() => ({})), a = (j.steps || []).flatMap(s => s.content || []).find(c => c.type === 'audio');
        if (r.status === 429 && cheio++ < 5) { await espera(40e3); t--; continue; }   // limite de 10 pedidos por minuto: não é cobrado
        pedidos++;
        if (!a) { console.log(`  ❌ ${f.id}: ${r.status} ${JSON.stringify(j.error || '').slice(0, 160)}`); continue; }
        const b = Buffer.from(a.data, 'base64'), wav = join(pasta, `${f.id}.wav`), tk = (b.length - 44) / 48000 * 25;
        tokens += tk; usd += tk * (t ? 9 : 4.5) / 1e6;
        const cru = join(RAIZ, '.cache-narracao/laboratorios', jogo);   // o áudio pago fica guardado, para refazer o MP3 sem novo pedido
        mkdirSync(cru, { recursive: true }); writeFileSync(join(cru, `${f.id}.wav`), b); writeFileSync(wav, b);
        // corta as pontas e tira o ruído de fim que a voz neural deixa (tools/audio_gate.py), como na narração dos livros
        execFileSync('node', [join(RAIZ, 'tools/otimizar-audio.mjs'), wav], { stdio: ['ignore', 'ignore', 'inherit'] });
        // o nome leva o hash do som: o service worker guarda "cache primeiro", e regravar tem de mudar o nome
        const som = readFileSync(join(pasta, `${f.id}.mp3`)), nome = `${f.id}-${createHash('sha256').update(som).digest('hex').slice(0, 8)}.mp3`;
        for (const [k, v] of Object.entries(indice)) if (daFala(v, f.id)) { delete indice[k]; rmSync(join(pasta, v), { force: true }); }
        renameSync(join(pasta, `${f.id}.mp3`), join(pasta, nome));
        indice[f.texto] = nome;
        writeFileSync(arqIndice, JSON.stringify(indice, null, 1) + '\n');
        console.log(`  ✅ ${f.id} (${f.quem})`);
        return;
    }
}
await Promise.all(pedir.map((f, k) => espera(k * 6500).then(() => gravar(f))));
appendFileSync(join(RAIZ, 'docs/narracao/gastos.csv'), `${new Date().toISOString().slice(0, 16)},"falas do laboratório ${jogo} (Viagem)",${pedidos},${Math.round(tokens)},0,${usd.toFixed(4)}\n`);
console.log(`💰 ${pedidos} pedidos, ${Math.round(tokens)} tokens de áudio, US$ ${usd.toFixed(4)}`);
