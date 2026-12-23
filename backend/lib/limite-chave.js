import { createHash } from 'node:crypto';
import { ehAutorValido } from './http.js';
import { supabaseFetch } from './supabase.js';

/*
 * Limite de tentativas com a chave do autor (AGENTS.md §2.10).
 *
 * Só erro conta, por endereço de rede: 5 erros livres; do quinto em diante, espera de 1, 2, 4, 8 e
 * no máximo 15 minutos. Acerto zera; 1 hora sem erros também. Durante a espera a chave nem é
 * comparada, e insistir não aumenta o prazo. Erros vindos de outra rede não atrapalham o autor.
 *
 * Guarda na tabela cv_rate_limits, com o prefixo "aut:": contagem = erros, janela_inicio = o último.
 */
const MINUTO = 60 * 1000;
export const ERROS_LIVRES = 5;
const ESPERA_MAXIMA = 15 * MINUTO;
const ESQUECE_EM = 60 * MINUTO;
const PRAZO_BANCO = 4000;

/** Espera, em ms, depois de N erros seguidos. */
export function esperaDepoisDe(erros) {
    if (erros < ERROS_LIVRES) return 0;
    return Math.min(MINUTO * 2 ** (erros - ERROS_LIVRES), ESPERA_MAXIMA);
}

/** IPv6 vale pelo bloco /64, que uma conexão só pode percorrer inteiro. IPv4 vale por si. */
export function rede(ip) {
    const limpo = String(ip || '').trim().toLowerCase().split('%')[0];
    const v4 = limpo.match(/(?:^|:)(\d{1,3}(?:\.\d{1,3}){3})$/);
    if (v4) return v4[1];
    if (!limpo.includes(':')) return limpo || 'anon';
    const [inicio, fim] = limpo.split('::');
    const esq = inicio ? inicio.split(':') : [];
    const dir = fim ? fim.split(':') : [];
    const zeros = fim === undefined ? 0 : Math.max(0, 8 - esq.length - dir.length);
    return [...esq, ...Array(zeros).fill('0'), ...dir]
        .slice(0, 4).map(g => (parseInt(g, 16) || 0).toString(16)).join(':') + '::/64';
}

/** Na Vercel, x-forwarded-for é sempre reescrito por ela: quem chama não consegue inventar outro. */
function identificar(req) {
    const fwd = req.headers['x-forwarded-for'] || req.headers['x-real-ip'] || '';
    const ip = String(Array.isArray(fwd) ? fwd[0] : fwd).split(',')[0].trim() || req.socket?.remoteAddress || '';
    const sal = process.env.AUTHOR_KEY || 'classicos-vivos';
    return `aut:${createHash('sha256').update(`${rede(ip)}:${sal}`).digest('hex').slice(0, 24)}`;
}

/** As trocas só valem se a linha ainda está como foi lida: pedidos simultâneos não furam a contagem. */
const banco = {
    async ler(chave) {
        const linhas = await supabaseFetch(`cv_rate_limits?chave=eq.${encodeURIComponent(chave)}&select=contagem,janela_inicio`);
        return linhas?.[0] || null;
    },
    async trocar(chave, antes, depois) {
        if (antes) {
            const filtro = `chave=eq.${encodeURIComponent(chave)}&contagem=eq.${antes.contagem}&janela_inicio=eq.${encodeURIComponent(antes.janela_inicio)}`;
            const mudou = await supabaseFetch(`cv_rate_limits?${filtro}`, { method: 'PATCH', prefer: 'return=representation', body: depois });
            return mudou?.length === 1;
        }
        const criou = await supabaseFetch('cv_rate_limits', {
            method: 'POST',
            prefer: 'resolution=ignore-duplicates,return=representation',
            body: { chave, ...depois }
        });
        return criou?.length === 1;
    },
    async apagar(chave) {
        await supabaseFetch(`cv_rate_limits?chave=eq.${encodeURIComponent(chave)}`, { method: 'DELETE' });
    }
};

/** Reserva para quando o banco não responde: a mesma conta, só na memória desta instância. */
const linhas = new Map();
const memoria = {
    async ler(chave) { return linhas.get(chave) || null; },
    async trocar(chave, antes, depois) {
        if ((linhas.get(chave) || null) !== antes) return false;
        if (linhas.size > 5000) linhas.clear();
        linhas.set(chave, depois);
        return true;
    },
    async apagar(chave) { linhas.delete(chave); }
};

function comPrazo(promessa) {
    let relogio;
    const prazo = new Promise((_, falha) => { relogio = setTimeout(() => falha(new Error('BANCO_LENTO')), PRAZO_BANCO); });
    return Promise.race([promessa, prazo]).finally(() => clearTimeout(relogio));
}

/**
 * Anota a tentativa antes de comparar a chave. Devolve { espera } ou { erros }.
 * Perder a troca é normal com pedidos simultâneos, mas eles param em 5 erros; 8 perdas são defeito da guarda.
 */
async function anotar(guarda, chave) {
    for (let volta = 0; volta < 8; volta++) {
        const linha = await guarda.ler(chave);
        const agora = Date.now();
        const passou = linha ? agora - new Date(linha.janela_inicio).getTime() : Infinity;
        const anteriores = passou > ESQUECE_EM ? 0 : linha.contagem;
        const falta = esperaDepoisDe(anteriores) - passou;
        if (anteriores && falta > 0) return { espera: falta };
        const erros = anteriores + 1;
        if (await guarda.trocar(chave, linha, { contagem: erros, janela_inicio: new Date(agora).toISOString() })) return { erros };
    }
    throw new Error('TROCA_NAO_ACEITA');
}

function emMinutos(ms) {
    const n = Math.max(1, Math.ceil(ms / MINUTO));
    return n === 1 ? '1 minuto' : `${n} minutos`;
}

/**
 * Confere a chave do autor já com o limite de tentativas.
 * Devolve { ok: true } ou { ok: false, status, erro, espera } (espera em segundos, 0 se não houver).
 */
export async function conferirChaveAutor(req, chaveRecebida) {
    if (!chaveRecebida) return { ok: false, status: 401, erro: 'Informe a chave do autor.', espera: 0 };

    const chave = identificar(req);
    let guarda = banco;
    let anotado;
    try {
        anotado = await comPrazo(anotar(banco, chave));
    } catch (err) {
        console.warn('Limite da chave do autor sem banco, usando a memória:', err.message);
        guarda = memoria;
        anotado = await anotar(memoria, chave);
    }

    if (anotado.espera) {
        return {
            ok: false, status: 429, espera: Math.ceil(anotado.espera / 1000),
            erro: `Muitas tentativas com a chave errada. Tente de novo em ${emMinutos(anotado.espera)}.`
        };
    }
    if (ehAutorValido(chaveRecebida)) {
        try { await comPrazo(guarda.apagar(chave)); } catch (err) { console.warn('Limite não zerado:', err.message); }
        return { ok: true };
    }
    const espera = esperaDepoisDe(anotado.erros);
    return {
        ok: false, status: 401, espera: Math.ceil(espera / 1000),
        erro: `Chave do autor inválida.${espera ? ` Espere ${emMinutos(espera)} para tentar de novo.` : ''}`
    };
}

/** Põe o prazo da espera também no cabeçalho Retry-After. */
export function avisarEspera(res, conferencia) {
    if (conferencia.espera) res.setHeader('Retry-After', String(conferencia.espera));
}
