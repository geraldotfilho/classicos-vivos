// Grava as falas de um laboratório pela API de voz do Gemini (regras: AGENTS.md §2.7; só com autorização do humano na sessão).
//
// Uso: NODE_USE_ENV_PROXY=1 node tools/laboratorios/gravar-falas.mjs areias --seco | --autorizado [--lote] [--so praia-chegada,achou]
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
    tio: { voz: 'pt-br-concierge-3', estilo: 'elderly, deep-voiced, playful uncle with a mischievous sense of humor, a rock scientist always in a hurry, almost laughing at his own jokes; warm, never angry; clear pace for young children' },
    // Hans quase não fala: voz escolhida pelo Claude no catálogo (grave, "tranquila e segura"); o humano ainda vai ouvir
    hans: { voz: 'pt-br-podcaster-7', estilo: 'big calm Icelandic mountain guide, a man of very few words; low, serene, unhurried, matter-of-fact' },
    // Grauben só fala no laboratório 9: voz escolhida pelo Claude no catálogo (aguda, "luminosa, leve e jovem"); o humano ainda vai ouvir
    grauben: { voz: 'pt-br-concierge-4', estilo: 'bright, clever young girl of about twelve, calm and curious, a good friend solving a mystery together; warm, light, a little amused, clear unhurried pace' }
};
// Só no pedido, para a voz acertar; a legenda não muda
const dito = (t) => t.replace(/ATCHIM/g, 'atchim').replace(/^Zzz\.\.\./, 'Hmmm...').replace(/ *Zzz\.\.\.$/, '').replace('Sem abrir! Grauben pediu.', 'Sem abrir! A Gráuben pediu.');
// Quem fala dormindo ("Zzz...") muda de jeito, não de voz
const estiloDe = (f) => ELENCO[f.quem].estilo + (/Zzz|^Ronc/.test(f.texto) ? '; TALKING IN HIS SLEEP: drowsy, slow, mumbling happily, half asleep, soft' : '');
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
function guardar(f, b, preco) {
    const wav = join(pasta, `${f.id}.wav`), tk = (b.length - 44) / 48000 * 25;
    tokens += tk; usd += tk * preco / 1e6;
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
}
async function gravar(f) {
    const { voz } = ELENCO[f.quem], estilo = estiloDe(f);
    for (let t = 0, cheio = 0; t < 2; t++) {   // a 2ª tentativa vai no Standard
        const r = await fetch('https://generativelanguage.googleapis.com/v1beta/interactions', {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: 'gemini-3.8-flash-tts', ...(t ? {} : { service_tier: 'flex' }),
                input: [{ type: 'user_input', content: [{ type: 'text', text: dito(f.texto), annotations: [{ type: 'speech_metadata', style: estilo }] }] }],
                response_format: { type: 'audio' }, generation_config: { speech_config: [{ voice: voz }] }
            })
        }).catch(e => ({ status: e.message, json: async () => ({}) }));
        const j = await r.json().catch(() => ({})), a = (j.steps || []).flatMap(s => s.content || []).find(c => c.type === 'audio');
        if (r.status === 429 && cheio++ < 5) { await espera(40e3); t--; continue; }   // limite de 10 pedidos por minuto: não é cobrado
        pedidos++;
        if (!a) { console.log(`  ❌ ${f.id}: ${r.status} ${JSON.stringify(j.error || '').slice(0, 160)}`); continue; }
        guardar(f, Buffer.from(a.data, 'base64'), t ? 9 : 4.5);
        return;
    }
}
/* --lote: um pedido só ao Batch, mesmo preço do Flex e fora dos limites de 10 por minuto e 100 por dia (TODO-NARRACAO §8.7) */
async function gravarEmLote(falas) {
    const API = 'https://generativelanguage.googleapis.com/v1beta', arq = join(RAIZ, `.cache-narracao/lote-laboratorio-${jogo}.txt`);
    const json = async (u, o) => { const r = await fetch(u, o), j = await r.json(); if (!r.ok) throw new Error(`${r.status} ${JSON.stringify(j.error || j).slice(0, 300)}`); return j; };
    let nome = existsSync(arq) ? readFileSync(arq, 'utf8') : '';
    if (!nome) {
        const requests = falas.map(f => ({ metadata: { key: f.id }, request: {
            contents: [{ role: 'user', parts: [{ text: dito(f.texto), speechMetadata: { style: estiloDe(f) } }] }],
            generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: ELENCO[f.quem].voz } } } }
        } }));
        nome = (await json(`${API}/models/gemini-3.8-flash-tts:batchGenerateContent`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ batch: { display_name: `classicos-vivos laboratorio ${jogo}`, input_config: { requests: { requests } } } }) })).name;
        mkdirSync(dirname(arq), { recursive: true }); writeFileSync(arq, nome);
    }
    console.log(`📦 ${nome} (se cair, o mesmo comando retoma)`);
    let lote;
    for (;;) { lote = await json(`${API}/${nome}`); if (lote.done || /SUCCEEDED|FAILED|CANCELLED|EXPIRED/.test(lote.metadata?.state || '')) break; await espera(20e3); }
    const achar = (x) => { if (!x || typeof x !== 'object') return null; if (Array.isArray(x.inlinedResponses)) return x.inlinedResponses; for (const v of Object.values(x)) { const r = achar(v); if (r) return r; } return null; };
    for (const r of achar(lote) || []) {
        const f = lista.find(x => x.id === r.metadata?.key), d = (r.response?.candidates?.[0]?.content?.parts || []).map(p => p.inlineData).find(Boolean);
        if (!f) continue;
        pedidos++;
        if (!d) { console.log(`  ❌ ${f.id}: ${r.error?.message || 'sem áudio'}`); continue; }
        let b = Buffer.from(d.data, 'base64');
        if (b.toString('ascii', 0, 4) !== 'RIFF') { const h = Buffer.alloc(44); h.write('RIFF', 0); h.writeUInt32LE(36 + b.length, 4); h.write('WAVEfmt ', 8); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22); h.writeUInt32LE(24000, 24); h.writeUInt32LE(48000, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(b.length, 40); b = Buffer.concat([h, b]); }
        guardar(f, b, 4.5);
    }
    rmSync(arq, { force: true });
}
if (tem('--lote')) await gravarEmLote(pedir);
else await Promise.all(pedir.map((f, k) => espera(k * 6500).then(() => gravar(f))));
appendFileSync(join(RAIZ, 'docs/narracao/gastos.csv'), `${new Date().toISOString().slice(0, 16)},"falas do laboratório ${jogo} (Viagem)",${pedidos},${Math.round(tokens)},0,${usd.toFixed(4)}\n`);
console.log(`💰 ${pedidos} pedidos, ${Math.round(tokens)} tokens de áudio, US$ ${usd.toFixed(4)}`);
