// Gera canções pela API do Google Lyria (Gemini API - Interactions API) com registro de gastos.
// Regras do projeto (AGENTS.md §2.7):
// - NUNCA chama a API sem `--autorizado` (`--seco` mostra prompt e custo estimado de graça).
// - A chave vem de GEMINI_API_KEY (ou GEMINI_API_KEY_RESERVA / GEMINI_API_KEY_ANTIGRAVITY com --chave-reserva)
//   e é enviada apenas no cabeçalho x-goog-api-key (nunca impressa nem gravada em logs).
// - Todo gasto é registrado em docs/narracao/gastos.csv.
//
// Uso:
//   node tools/lyria/gerar-cancao.mjs --prompt arquivo.txt --saida dir/ --prefixo bonus-1 --seco
//   node tools/lyria/gerar-cancao.mjs --prompt arquivo.txt --saida dir/ --prefixo bonus-1 --tomadas 2 --inicio 1 --autorizado

import { readFileSync, writeFileSync, appendFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// undici só existe depois de `npm install`; sem ele, rode com NODE_USE_ENV_PROXY=1 (o fetch do Node basta).
try {
    const { setGlobalDispatcher, EnvHttpProxyAgent } = await import('undici');
    setGlobalDispatcher(new EnvHttpProxyAgent({ headersTimeout: 10 * 60e3, bodyTimeout: 10 * 60e3 }));
} catch { /* segue com o fetch padrão */ }

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
// Opcionais, como em tools/gravar-narracao.mjs: GEMINI_API_BASE (proxy no Supabase, função lyria-proxy-classicos),
// GEMINI_PROXY_TOKEN (cabeçalho x-proxy-token) e GEMINI_PROXY_AUTH (JWT). Com o proxy, a chave não passa por aqui.
const API_BASE = (process.env.GEMINI_API_BASE || 'https://generativelanguage.googleapis.com').replace(/\/+$/, '');
const VIA_PROXY = Boolean(process.env.GEMINI_API_BASE);
const API_INTERACTIONS = `${API_BASE}/v1beta/interactions`;
const GASTOS_CSV = join(RAIZ, 'docs', 'narracao', 'gastos.csv');

const PRECO_POR_FAIXA = {
    'lyria-3.5': 0.08,
    'lyria-3-pro-preview': 0.08,
    'lyria-3-clip-preview': 0.04
};

function parseArgs(argv) {
    const args = {
        modelo: 'lyria-3.5',
        tomadas: 1,
        inicio: 1,
        prefixo: 'cancao',
        seco: false,
        autorizado: false,
        chaveReserva: false,
        prompt: '',
        saida: '',
        nota: ''
    };
    for (let i = 0; i < argv.length; i++) {
        const a = argv[i];
        if (a === '--modelo') args.modelo = argv[++i];
        else if (a === '--tomadas') args.tomadas = Number(argv[++i]);
        else if (a === '--inicio') args.inicio = Number(argv[++i]);
        else if (a === '--prefixo') args.prefixo = argv[++i];
        else if (a === '--prompt') args.prompt = argv[++i];
        else if (a === '--saida') args.saida = argv[++i];
        else if (a === '--nota') args.nota = argv[++i];
        else if (a === '--seco') args.seco = true;
        else if (a === '--autorizado') args.autorizado = true;
        else if (a === '--chave-reserva') args.chaveReserva = true;
        else throw new Error(`Argumento desconhecido: ${a}`);
    }
    return args;
}

function obterChave(usarReserva) {
    if (usarReserva) {
        return process.env.GEMINI_API_KEY_RESERVA || process.env.GEMINI_API_KEY_ANTIGRAVITY || '';
    }
    return process.env.GEMINI_API_KEY || '';
}

function extrairAudioETexto(json) {
    let audioBase64 = null;
    let mimeType = 'audio/mpeg';
    const textos = [];

    function visitar(no) {
        if (!no || typeof no !== 'object') return;
        if (Array.isArray(no)) {
            for (const item of no) visitar(item);
            return;
        }
        if (no.type === 'audio' && typeof no.data === 'string' && no.data.length > 100) {
            if (!audioBase64) {
                audioBase64 = no.data;
                if (no.mime_type || no.mimeType) mimeType = no.mime_type || no.mimeType;
            }
        } else if (typeof no.data === 'string' && no.data.length > 100 && String(no.mime_type || no.mimeType || '').startsWith('audio/')) {
            if (!audioBase64) {
                audioBase64 = no.data;
                mimeType = no.mime_type || no.mimeType;
            }
        } else if (no.inline_data?.data && (!no.inline_data.mime_type || String(no.inline_data.mime_type).startsWith('audio/'))) {
            if (!audioBase64) {
                audioBase64 = no.inline_data.data;
                if (no.inline_data.mime_type) mimeType = no.inline_data.mime_type;
            }
        } else if (no.inlineData?.data && (!no.inlineData.mimeType || String(no.inlineData.mimeType).startsWith('audio/'))) {
            if (!audioBase64) {
                audioBase64 = no.inlineData.data;
                if (no.inlineData.mimeType) mimeType = no.inlineData.mimeType;
            }
        } else if (no.type === 'text' && typeof no.text === 'string' && no.text.trim()) {
            textos.push(no.text.trim());
        } else if (typeof no.text === 'string' && no.text.trim() && !no.input) {
            textos.push(no.text.trim());
        }

        for (const [k, v] of Object.entries(no)) {
            if (k === 'data' || k === 'input') continue;
            if (v && typeof v === 'object') visitar(v);
        }
    }

    // Formato direto (`output_audio` / `output_text`)
    if (json.output_audio?.data) {
        audioBase64 = json.output_audio.data;
        if (json.output_audio.mime_type) mimeType = json.output_audio.mime_type;
    }
    if (typeof json.output_text === 'string' && json.output_text.trim()) {
        textos.push(json.output_text.trim());
    }

    // Varre `outputs`, `steps`, `candidates` e estruturas aninhadas da Interactions API
    if (!audioBase64 || textos.length === 0) {
        visitar(json.outputs);
        visitar(json.steps);
        visitar(json.candidates);
    }

    return { audioBase64, mimeType, texto: [...new Set(textos)].join('\n\n').trim() };
}

function registrarGasto(comandoResumo, pedidos, usdTotal) {
    const agora = new Date();
    // Formato YYYY-MM-DDTHH:MM usado em docs/narracao/gastos.csv
    const iso = agora.toISOString().slice(0, 16);
    const linha = `${iso},"${comandoResumo.replace(/"/g, '""')}",${pedidos},0,0,${usdTotal.toFixed(4)}\n`;
    appendFileSync(GASTOS_CSV, linha, 'utf8');
}

async function chamarLyria(modelo, prompt, chave) {
    const cabecalhos = { 'Content-Type': 'application/json' };
    if (VIA_PROXY) {
        cabecalhos['x-proxy-token'] = process.env.GEMINI_PROXY_TOKEN || '';
        cabecalhos.Authorization = `Bearer ${process.env.GEMINI_PROXY_AUTH || ''}`;
    } else if (chave) cabecalhos['x-goog-api-key'] = chave;

    const corpo = {
        model: modelo,
        input: prompt,
        store: false
    };

    const t0 = Date.now();
    const res = await fetch(API_INTERACTIONS, {
        method: 'POST',
        headers: cabecalhos,
        body: JSON.stringify(corpo)
    });
    const duracaoApiMs = Date.now() - t0;

    const textoBruto = await res.text();
    let json;
    try {
        json = JSON.parse(textoBruto);
    } catch {
        throw new Error(`Resposta não-JSON (${res.status}): ${textoBruto.slice(0, 500)}`);
    }

    if (!res.ok || json?.error) {
        const msg = json?.error?.message || textoBruto.slice(0, 500);
        throw new Error(`Erro HTTP ${json?.error?.status || res.status}: ${msg}`);
    }

    const extraido = extrairAudioETexto(json);
    if (!extraido.audioBase64) {
        throw new Error(`Resposta sem áudio. Chaves recebidas: ${Object.keys(json).join(', ')}`);
    }

    return { ...extraido, duracaoApiMs, interactionId: json.id || null };
}

async function main() {
    const args = parseArgs(process.argv.slice(2));
    if (!args.prompt) throw new Error('Informe --prompt <arquivo.txt>');
    if (!args.saida) throw new Error('Informe --saida <diretorio>');

    const promptPath = resolve(process.cwd(), args.prompt);
    const promptTexto = readFileSync(promptPath, 'utf8').trim();
    const saidaDir = resolve(process.cwd(), args.saida);
    const precoUnitario = PRECO_POR_FAIXA[args.modelo] ?? 0.08;
    const custoTotalEstimado = precoUnitario * args.tomadas;

    if (args.seco) {
        console.log('=== MODO SECO (nenhuma chamada à API será feita) ===');
        console.log(`Endpoint: ${API_INTERACTIONS}`);
        console.log(`Modelo:   ${args.modelo}`);
        console.log(`Tomadas:  ${args.tomadas} (a partir de #${args.inicio})`);
        console.log(`Saída:    ${saidaDir}`);
        console.log(`Custo estimado: US$ ${custoTotalEstimado.toFixed(2)} (${args.tomadas} × US$ ${precoUnitario.toFixed(2)})`);
        console.log('--- PROMPT ---');
        console.log(promptTexto);
        console.log('--------------');
        return;
    }

    if (!args.autorizado) {
        console.error('BLOQUEADO: passe --autorizado para chamar a API paga do Lyria (ou --seco para simular).');
        process.exit(1);
    }

    const chave = VIA_PROXY ? '' : obterChave(args.chaveReserva);
    if (!chave && !VIA_PROXY) {
        console.error('ERRO: GEMINI_API_KEY não encontrada no ambiente.');
        process.exit(1);
    }

    mkdirSync(saidaDir, { recursive: true });

    let geradas = 0;
    for (let idx = 0; idx < args.tomadas; idx++) {
        const num = args.inicio + idx;
        const baseNome = `${args.prefixo}-tomada-${num}`;
        console.log(`Gerando ${baseNome} com ${args.modelo}...`);

        const resultado = await chamarLyria(args.modelo, promptTexto, chave);
        geradas++;

        const ext = resultado.mimeType.includes('wav') ? 'wav' : 'mp3';
        const arquivoAudio = join(saidaDir, `${baseNome}.${ext}`);
        const arquivoMeta = join(saidaDir, `${baseNome}.json`);

        writeFileSync(arquivoAudio, Buffer.from(resultado.audioBase64, 'base64'));
        writeFileSync(arquivoMeta, JSON.stringify({
            tomada: num,
            modelo: args.modelo,
            data: new Date().toISOString(),
            nota: args.nota || undefined,
            mimeType: resultado.mimeType,
            duracaoApiMs: resultado.duracaoApiMs,
            interactionId: resultado.interactionId,
            custoUsdEstimado: precoUnitario,
            prompt: promptTexto,
            outputText: resultado.texto
        }, null, 2), 'utf8');

        console.log(`  Salvo: ${arquivoAudio} (${resultado.duracaoApiMs} ms)`);
    }

    const cmdResumo = `lyria ${args.modelo} --prefixo ${args.prefixo} --tomadas ${geradas} --inicio ${args.inicio}${args.nota ? ` (${args.nota})` : ''} --autorizado`;
    registrarGasto(cmdResumo, geradas, geradas * precoUnitario);
    console.log(`Concluído: ${geradas} tomada(s). Gasto registrado em docs/narracao/gastos.csv: US$ ${(geradas * precoUnitario).toFixed(4)}`);
}

main().catch((err) => {
    console.error('Falha:', err.message);
    process.exit(1);
});
