// Grava a narração dos verbetes da Mini Enciclopédia (<livro>/enciclopedia.js) pela API de voz do Gemini (Flex).
// Uso: node --no-warnings tools/gravar-enciclopedia.mjs --livro viagem-ao-centro-da-terra --autorizado [--seco] [--paralelo 6] [--lote]
// --lote: tudo num lote só (Batch: mesmo preço do Flex, fora do limite de 100 pedidos por dia, volta em minutos)
import { readFileSync, writeFileSync, appendFileSync, existsSync, mkdirSync, unlinkSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { setGlobalDispatcher, EnvHttpProxyAgent } from 'undici';

if (process.env.HTTPS_PROXY || process.env.https_proxy || process.env.HTTP_PROXY || process.env.http_proxy) {
    setGlobalDispatcher(new EnvHttpProxyAgent({ headersTimeout: 900_000, bodyTimeout: 900_000 }));
}

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = {};
for (let i = 2; i < process.argv.length; i++) {
    const a = process.argv[i];
    if (a.startsWith('--')) {
        const k = a.slice(2);
        if (['seco', 'autorizado', 'forcar', 'lote'].includes(k)) args[k] = true;
        else args[k] = process.argv[++i];
    }
}

const LIVRO = args.livro || 'viagem-ao-centro-da-terra';
const PARALELO = Number(args.paralelo || 6);
const MODELO_TTS = 'gemini-3.8-flash-tts';
const VOZ = args.voz || 'pt-br-concierge-6';
const ESTILO = args.estilo || 'bright, clever, warm young teenage girl who loves science and rocks, enthusiastically explaining a fascinating curiosity to her best friend; natural, clear, friendly, unhurried pace for young children';

if (!args.seco && !args.autorizado) {
    console.error('Recusado: passe --autorizado (só com autorização expressa do humano na sessão).');
    process.exit(2);
}

const arqEnc = join(RAIZ, LIVRO, 'enciclopedia.js');
const win = {};
new Function('window', readFileSync(arqEnc, 'utf8'))(win);
const enc = win.ENCICLOPEDIA || {};

const pastaOut = join(RAIZ, LIVRO, 'audio', 'enciclopedia');
mkdirSync(pastaOut, { recursive: true });
const arqIndice = join(pastaOut, 'indice.json');
const indice = existsSync(arqIndice) ? JSON.parse(readFileSync(arqIndice, 'utf8')) : { modelo: MODELO_TTS, voz: VOZ, estilo: ESTILO, verbetes: {} };

const itens = [];
for (const [slug, v] of Object.entries(enc)) {
    if (!v || typeof v === 'string' || v.alias) continue;
    const fala = `${v.titulo}. ${v.texto}${v.exemplo ? ' ' + v.exemplo : ''}`.replace(/\s+/g, ' ').trim();
    const hash = createHash('sha1').update(`${MODELO_TTS}|${VOZ}|${fala}`).digest('hex').slice(0, 10);
    const mp3 = join(pastaOut, `${slug}.mp3`);
    if (!args.forcar && indice.verbetes[slug] === hash && existsSync(mp3)) continue;
    itens.push({ slug, fala, hash, mp3 });
}

console.log(`Enciclopédia (${LIVRO}, ${VOZ}): ${itens.length} verbete(s) a gravar${args.seco ? ' [seco]' : ''}`);
if (args.seco || !itens.length) process.exit(0);

const API = (process.env.GEMINI_API_BASE || 'https://generativelanguage.googleapis.com/v1beta').replace(/\/$/, '');
const CHAVE_PRINCIPAL = process.env.GEMINI_API_KEY || '';
const CHAVE_RESERVA = process.env.GEMINI_API_KEY_RESERVA || process.env.GEMINI_API_KEY_ANTIGRAVITY || '';
let usandoReserva = false;
const cabecalhos = () => ({
    'Content-Type': 'application/json',
    ...(usandoReserva && CHAVE_RESERVA ? { 'x-goog-api-key': CHAVE_RESERVA } : CHAVE_PRINCIPAL ? { 'x-goog-api-key': CHAVE_PRINCIPAL } : {})
});
const espera = (ms) => new Promise(r => setTimeout(r, ms));

const gasto = { pedidos: 0, tokens: 0 };

function comCabecalhoWav(pcm) {
    const h = Buffer.alloc(44);
    h.write('RIFF', 0); h.writeUInt32LE(36 + pcm.length, 4); h.write('WAVEfmt ', 8);
    h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22);
    h.writeUInt32LE(24000, 24); h.writeUInt32LE(48000, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34);
    h.write('data', 36); h.writeUInt32LE(pcm.length, 40);
    return Buffer.concat([h, pcm]);
}

async function sintetizar(texto) {
    const corpo = {
        model: MODELO_TTS,
        service_tier: 'flex',
        input: [{ type: 'user_input', content: [{ type: 'text', text: texto, annotations: [{ type: 'speech_metadata', style: ESTILO }] }] }],
        response_format: { type: 'audio' },
        generation_config: { speech_config: [{ voice: VOZ }] }
    };
    for (let t = 0; ; t++) {
        const r = await fetch(`${API}/interactions`, { method: 'POST', headers: cabecalhos(), body: JSON.stringify(corpo) });
        const j = await r.json().catch(() => ({}));
        if (r.ok) {
            const out = (j.outputs || j.steps?.flatMap(s => s.content || []) || []).find(c => c.type === 'audio' && c.data);
            if (!out) throw new Error('resposta sem áudio');
            const buf = Buffer.from(out.data, 'base64');
            const wav = buf.toString('ascii', 0, 4) === 'RIFF' ? buf : comCabecalhoWav(buf);
            const seg = (wav.length - 44) / 48000;
            gasto.pedidos++;
            gasto.tokens += Math.ceil(seg * 25);
            return { wav, seg };
        }
        const msg = j.error?.message || `HTTP ${r.status}`;
        if (r.status === 429 && /per.?day|daily/i.test(msg + JSON.stringify(j.error?.details || ''))) {
            if (CHAVE_RESERVA && !usandoReserva) { usandoReserva = true; console.log('  🔑 trocando para chave reserva'); continue; }
            throw new Error(`cota esgotada: ${msg}`);
        }
        if (t >= 4 || (r.status < 500 && r.status !== 429)) throw new Error(`HTTP ${r.status}: ${msg}`);
        await espera(5000 * 2 ** t);
    }
}

const PY = process.env.CV_PYTHON || 'python3';
function wavParaMp3Limpo(wavBuf, mp3Path) {
    const wavPath = mp3Path.replace(/\.mp3$/, '.tmp.wav');
    writeFileSync(wavPath, wavBuf);
    try {
        // Converte para MP3 (48k mono) com 120 ms de silêncio seguro no fim para evitar cortes no player
        const pyCode = `
import imageio_ffmpeg, subprocess, sys
ff = imageio_ffmpeg.get_ffmpeg_exe()
subprocess.run([ff, '-y', '-i', sys.argv[1], '-af', 'apad=pad_dur=0.12', '-c:a', 'libmp3lame', '-b:a', '64k', '-ar', '24000', '-ac', '1', sys.argv[2]], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
`;
        execFileSync(PY, ['-c', pyCode, wavPath, mp3Path], { stdio: 'pipe' });
        // Passa pelo audio_gate.py para limpar eventuais rajadas sem cortar fala
        execFileSync(PY, [join(RAIZ, 'tools', 'audio_gate.py'), mp3Path], { stdio: 'pipe' });
    } finally {
        if (existsSync(wavPath)) unlinkSync(wavPath);
    }
}

/* Modo lote: um pedido generateContent por verbete (formato em tools/gravar-narracao.mjs). Se o processo cair com o lote
   no ar, `--retomar batches/...` lê o que já foi pago, sem pedir de novo. */
async function sintetizarLote() {
    let nome = args.retomar;
    if (!nome) {
        const requests = itens.map(it => ({
            request: {
                contents: [{ role: 'user', parts: [{ text: it.fala, speechMetadata: { style: ESTILO } }] }],
                generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: VOZ } } } }
            },
            metadata: { key: it.slug }
        }));
        const r = await fetch(`${API}/models/${MODELO_TTS}:batchGenerateContent`, {
            method: 'POST', headers: cabecalhos(),
            body: JSON.stringify({ batch: { display_name: `classicos-vivos enciclopedia ${LIVRO}`, input_config: { requests: { requests } } } })
        });
        const j = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(`HTTP ${r.status}: ${j.error?.message || ''}`);
        nome = j.name;
    }
    console.log(`📦 lote ${nome} (se cair: --lote --retomar ${nome})`);
    for (;;) {
        const r = await fetch(`${API}/${nome}`, { headers: cabecalhos() });
        const j = await r.json().catch(() => ({}));
        if (!r.ok && r.status < 500 && r.status !== 429) throw new Error(`HTTP ${r.status}: ${j.error?.message || ''}`);
        const st = j.metadata?.state || j.state || '';
        if (j.done || /SUCCEEDED|FAILED|CANCELLED|EXPIRED/.test(st)) {
            const achar = (x) => { if (!x || typeof x !== 'object') return null; if (Array.isArray(x.inlinedResponses)) return x.inlinedResponses; for (const v of Object.values(x)) { const a = achar(v); if (a) return a; } return null; };
            const audios = new Map();
            for (const x of achar(j) || []) {
                const dados = (x.response?.candidates?.[0]?.content?.parts || []).map(q => q.inlineData).find(Boolean);
                if (!dados) continue;
                const buf = Buffer.from(dados.data, 'base64');
                const wav = buf.toString('ascii', 0, 4) === 'RIFF' ? buf : comCabecalhoWav(buf);
                gasto.pedidos++;
                gasto.tokens += x.response.usageMetadata?.candidatesTokenCount || Math.ceil((wav.length - 44) / 1920);
                audios.set(x.metadata?.key, { wav, seg: (wav.length - 44) / 48000 });
            }
            return audios;
        }
        await espera(20000);
    }
}
const doLote = args.lote ? await sintetizarLote() : null;

let prox = 0;
let falhas = 0;
const worker = async () => {
    while (prox < itens.length) {
        const it = itens[prox++];
        try {
            const audio = doLote ? doLote.get(it.slug) : await sintetizar(it.fala);
            if (!audio) throw new Error('o lote voltou sem este áudio');
            const { wav, seg } = audio;
            wavParaMp3Limpo(wav, it.mp3);
            indice.verbetes[it.slug] = it.hash;
            writeFileSync(arqIndice, JSON.stringify(indice, null, 2) + '\n', 'utf8');
            console.log(`  ✓ ${it.slug} (${seg.toFixed(1)} s)`);
        } catch (e) {
            falhas++;
            console.error(`  ✗ ${it.slug}: ${e.message}`);
        }
    }
};

await Promise.all(Array.from({ length: Math.min(PARALELO, itens.length) }, worker));

const usd = gasto.tokens * 4.5 / 1e6;
if (gasto.pedidos) {
    const linha = `${new Date().toISOString().slice(0, 16)},"enciclopedia ${LIVRO} (${VOZ})",${gasto.pedidos},${gasto.tokens},0,${usd.toFixed(4)}\n`;
    appendFileSync(join(RAIZ, 'docs', 'narracao', 'gastos.csv'), linha, 'utf8');
}
console.log(`\n💰 ${gasto.pedidos} pedido(s), ${gasto.tokens} tokens de áudio: ~US$ ${usd.toFixed(4)} (${args.lote ? 'Batch' : 'Flex'})`);
if (falhas) process.exit(1);
