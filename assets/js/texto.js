/* =========================================================================
   Clássicos Vivos — texto dos livros: frases, HTML e texto falado.

   Segmentação CANÔNICA usada em dois lugares, para que o ID de cada frase
   (ex.: "p3-s4" = página 3, frase 4) seja idêntico em ambos:
   - no navegador, pelo motor (assets/js/livro.js), para destacar e narrar;
   - no Node, por tools/exportar-frases.mjs, que gera a lista de frases que o
     Gemini grava (docs/narracao/frases-parte-N.json).
   Se mudar a regra de corte das frases, rode `npm run exportar:frases` e
   regrave as frases cujo `hash` mudou.
   ========================================================================= */
(function (raiz) {
    // Palavra-chave no texto: {{PALAVRA|SÍ • LA • BAS|emoji}}
    const PALAVRA = /\{\{([^|}]+)\|([^|}]+)\|([^}]+)\}\}/g;
    // Fim de frase: pontuação + espaço, exceto antes de minúscula
    // ("bravura! — pensou o fidalgo" continua sendo uma frase só).
    // O "»" pode vir depois de um espaço, como no francês: « Bonjour ! »
    const FIM_DE_FRASE = /([.!?…]+(?:[\s\u00A0\u202F]?»|[”"])?)(\s+)(?!(?:[—–]\s*)?[a-zà-ÿ]|»)/g;

    function escapeHtml(texto) {
        return String(texto ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    }

    function slug(palavra) {
        return palavra.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
            .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    }

    /* Texto da página → parágrafos → frases → partes (texto ou palavra-chave) */
    function segmentarTexto(texto) {
        return texto.trim().split(/\n\s*\n/).map(paragrafo => {
            const par = paragrafo.trim().replace(/\s*\n\s*/g, ' ');
            const frases = [];
            let atual = null;
            const abrir = () => {
                if (!atual) {
                    atual = { partes: [] };
                    frases.push(atual);
                }
                return atual;
            };
            const addTexto = (t) => {
                if (!atual) t = t.replace(/^\s+/, '');
                if (t) abrir().partes.push({ tipo: 'texto', texto: t });
            };

            const pedacos = [];
            let ultimo = 0;
            let m;
            PALAVRA.lastIndex = 0;
            while ((m = PALAVRA.exec(par)) !== null) {
                pedacos.push({ tipo: 'texto', texto: par.slice(ultimo, m.index) });
                pedacos.push({ tipo: 'palavra', palavra: m[1], silabas: m[2], emoji: m[3], slug: slug(m[1]) });
                ultimo = m.index + m[0].length;
            }
            pedacos.push({ tipo: 'texto', texto: par.slice(ultimo) });

            pedacos.forEach(p => {
                if (p.tipo === 'palavra') {
                    abrir().partes.push(p);
                    return;
                }
                let inicio = 0;
                let b;
                FIM_DE_FRASE.lastIndex = 0;
                while ((b = FIM_DE_FRASE.exec(p.texto)) !== null) {
                    addTexto(p.texto.slice(inicio, b.index + b[1].length));
                    atual = null;
                    inicio = b.index + b[0].length;
                }
                addTexto(p.texto.slice(inicio));
            });
            return frases;
        });
    }

    /* Texto que a voz deve falar: natural, sem soletrar siglas nem ler travessões */
    function prepararFala(texto) {
        return texto
            .replace(/[“”"«»]/g, '')
            .replace(/^\s*[—–]\s*/, '')                       // travessão que abre a fala
            .replace(/\s*[—–]\s*/g, ', ')                     // travessão no meio vira pausa curta
            .replace(/\b([a-zà-ÿ]+)-\1\b/gi, (_, s) => `${s.toLowerCase()}, ${s.toLowerCase()}`)   // onomatopeia: "TAC-TAC" → "tac, tac"
            .replace(/([.!?…:;])\s*,/g, '$1')                 // "bravura!, pensou" → "bravura! pensou"; "cabeça:, Valha" → "cabeça: Valha"
            .replace(/,\s*,/g, ',')
            .replace(/,\s*([.!?…])/g, '$1')              // "—dijo Sancho—. Luego" (espanhol) → "dijo Sancho. Luego"
            .replace(/\s+/g, ' ')
            .trim();
    }

    function falaDaFrase(frase) {
        return prepararFala(frase.partes.map(p => p.tipo === 'palavra' ? p.palavra.toLowerCase() : p.texto).join(''));
    }

    function textoDaFrase(frase) {
        return frase.partes.map(p => p.tipo === 'palavra' ? p.palavra : p.texto).join('').replace(/\s+/g, ' ').trim();
    }

    /* Pronúncia pausada de uma palavra-chave: sílabas devagar e depois a palavra inteira */
    function falaSilabica(palavra, silabas) {
        const partes = silabas.split('•').map(s => s.trim().toLowerCase());
        return `${partes.join('... ')}... ${palavra.toLowerCase()}!`;
    }

    /* Lista de frases de uma página com IDs estáveis (p{página}-s{n}) */
    function frasesDaPagina(texto, pagina) {
        let n = 0;
        return segmentarTexto(texto).map(frases => frases.map(frase => ({
            id: `p${pagina}-s${++n}`,
            frase
        })));
    }

    /* HTML do texto da página: cada frase num <span class="sentence" data-frase="pX-sY">.
       `botaoParagrafo(idDaPrimeiraFrase)` (opcional) devolve o HTML que abre cada parágrafo (o autofalante). */
    function paginaParaHtml(texto, pagina, botaoParagrafo) {
        return frasesDaPagina(texto, pagina).map(frases => (botaoParagrafo && frases.length ? botaoParagrafo(frases[0].id) : '') + frases.map(({ id, frase }) => {
            const html = frase.partes.map(p => p.tipo === 'palavra'
                ? `<span class="literacy-word" data-palavra="${escapeHtml(p.palavra)}" data-silabas="${escapeHtml(p.silabas)}" data-emoji="${escapeHtml(p.emoji)}" data-slug="${escapeHtml(p.slug)}">${escapeHtml(p.palavra)}</span>`
                : p.texto).join('');
            return `<span class="sentence" data-frase="${id}">${html}</span>`;
        }).join(' ')).join('\n<br><br>\n');
    }

    /* Título lido no começo da página: a "frase 0" (p{página}-s0).
       Capa: obra + título da parte. Demais: "Capítulo 1. O Fidalgo Leitor." + título. Sem emojis. */
    function tituloDaPagina(pagina, indice, obra) {
        const limpar = (t) => String(t || '').replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, '').replace(/\s*•\s*/g, '. ').replace(/\s+/g, ' ').trim();
        const ponto = (t) => (t && !/[.!?…:]$/.test(t) ? `${t}.` : t);
        const partes = pagina.capa ? [obra, pagina.titulo] : [pagina.capitulo, pagina.titulo];
        const texto = partes.map(limpar).filter(Boolean).map((t, k, todas) => (k < todas.length - 1 ? ponto(t) : t)).join(' ');
        return texto ? { id: `p${indice}-s0`, texto, fala: prepararFala(texto) } : null;
    }

    /* Mapa id → texto falado (o motor usa para a voz do aparelho) */
    function falasDaPagina(texto, pagina, titulo) {
        const falas = {};
        if (titulo) falas[titulo.id] = titulo.fala;
        frasesDaPagina(texto, pagina).flat().forEach(({ id, frase }) => { falas[id] = falaDaFrase(frase); });
        return falas;
    }

    /* ---- Falas das atividades (o que o motor passa para falar(): AGENTS.md §2.6) ----
       Uma lista só, usada nos dois lugares: o motor pré-carrega as gravações da página e o
       tools/exportar-frases.mjs lista o que gravar. `texto` é EXATAMENTE o que o motor fala;
       `chave` é como o motor procura a gravação (letra isolada: "letra:h", para não se confundir com a
       palavra "a"/"o"). Tipos: comando (🔊 do quadro 🎮), cartao, silaba, letra (ordem/pedido),
       pegadinha, contagem, dica (letra errada do 'completar', opção errada da 'escolha', cartão fora da hora no 'ordem'),
       pista (pergunta/versinho da 'escolha') e acerto (fala do acerto da 'escolha'). `t` traduz (a do motor); `lang` é o código das minúsculas (pt-BR, en-GB...). */
    // Assinatura soletrada: todos os cartões da atividade 'ordem' são uma letra só
    function cartoesSaoLetras(cartoes, t) {
        return !!cartoes && cartoes.tipo === 'ordem' && (cartoes.itens || []).every(x => Array.from(t(x.palavra) || '').length === 1);
    }

    function falasDaAtividade(pagina, cartoes, t, lang) {
        const falas = [];
        const add = (tipo, texto) => {
            if (!texto) return;
            const chave = tipo === 'letra' ? `letra:${texto}` : texto;
            if (!falas.some(f => f.chave === chave)) falas.push({ tipo, texto, chave });
        };
        const comando = pagina.comandoAtividade || (pagina.cena && pagina.cena.cartoes && pagina.cena.cartoes.comando);
        if (comando) add('comando', t(comando));
        const c = cartoes;
        if (!c) return falas;
        const item = (id) => (c.itens || []).find(x => x.id === id) || {};
        const palavra = (x) => String(t(x.palavra) || '').toLocaleLowerCase(lang);
        if (c.tipo === 'ordem') {
            const letras = cartoesSaoLetras(c, t);
            const silabas = !letras && /s[íi]lab|syllab|pedacinho|pieces|morceaux|trocito/i.test(String(t(comando) || ''));
            (c.ordem || []).forEach(id => add(letras ? 'letra' : silabas ? 'silaba' : 'cartao', palavra(item(id))));
            // Dica falada do cartão tocado fora da hora (ou da distratora, que não está na história)
            (c.itens || []).filter(x => x.dica).forEach(x => add('dica', t(x.dica)));
        } else if (c.tipo === 'escolha') {
            // Escolha guiada: a pergunta/versinho da rodada (🔊 da faixa), a fala do acerto e a dica de cada opção errada
            ordemDaEscolha(c).forEach(id => {
                const x = item(id);
                if (!x.frase) return;
                add('pista', pistaDaEscolha(x, t, lang));
                add('acerto', acertoDaEscolha(x, t, lang));
                opcoesDaEscolha(x).filter(o => !o.certa).forEach(o => add('dica', dicaDaEscolha(x, o, t, lang)));
            });
        } else if (c.tipo === 'pedido') {
            (c.pedidos || []).forEach(id => add('cartao', palavra(item(id))));
            (c.itens || []).filter(x => x.pegadinha).forEach(x => add('pegadinha', t(x.pegadinha)));
        } else if (c.tipo === 'contagem') {
            (c.falas || []).forEach(f => add('contagem', t(f)));
        } else if (c.tipo === 'completar') {
            // A palavra completa com sílabas vai para palavras/<slug>.mp3 (palavrasDoCompletar, como as palavras-chave);
            // sem sílabas, é um cartão falado. Cada letra errada tem a sua dica.
            ordemDoCompletar(c).forEach(id => {
                const x = item(id);
                if (!x.palavra) return;
                if (!silabasDoCompletar(x, t, pagina.texto)) add('cartao', palavra(x));
                opcoesDoCompletar(x).filter(o => !letraCerta(x, o, t)).forEach(o => add('dica', dicaDoCompletar(x, o, t, lang, pagina.texto)));
            });
        } else if (c.tipo === 'silabas') {
            // Montar palavra com sílabas: pista falada da palavra-alvo, fala do acerto, dica de cada distratora e dica de ordem
            ordemDasSilabas(c).forEach(id => {
                const x = item(id);
                if (!x.palavra) return;
                add('pista', pistaDasSilabas(x, t, lang));
                add('acerto', acertoDasSilabas(x, t, lang));
                distratorasDasSilabas(x, t).forEach(d => add('dica', d.dica ? t(d.dica) : dicaDistratoraSilabas(x, d.texto, t, lang)));
                if (x.dicaOrdem) add('dica', t(x.dicaOrdem));
            });
        } else if (c.tipo === 'separar') {
            // Separar palavras grudadas: pista da rodada, acerto e cada dica (própria ou padrão)
            ordemDoSeparar(c).forEach(id => {
                const x = item(id);
                if (!x.frase) return;
                add('pista', pistaDoSeparar(x, t, lang));
                add('acerto', acertoDoSeparar(x, t, lang));
                const { letras, posicoes } = posicoesDoSeparar(x, t);
                const certas = new Set(posicoes);
                for (let k = 1; k < letras.length; k++) {
                    if (!certas.has(k)) add('dica', dicaDoSeparar(x, k, t, lang));
                }
            });
        }
        return falas;
    }

    /* ---- Completar a letra que falta (tipo 'completar', AGENTS.md §2.5) ----
       Item: { id, palavra: 'TÚNICA', falta: 'N', posicao?: 2, silabas?: 'TÚ • NI • CA', opcoes: ['N', 'M', 'L'], dicas?: { M: '...' } }.
       `falta` pode ser uma letra ou uma sílaba ('RU'); `posicao` é o índice (em letras) onde ela começa na palavra
       (sem ele, ou se não bater, a primeira ocorrência). Sem `silabas`, valem as da palavra-chave igual no texto da página. */
    const letrasDe = (s) => Array.from(String(s ?? '').normalize('NFC'));
    const ordemDoCompletar = (c) => c.ordem || (c.itens || []).map(x => x.id);

    function lacunaDoCompletar(item, t) {
        const letras = letrasDe(t(item.palavra));
        const falta = letrasDe(t(item.falta));
        const confere = (k) => k >= 0 && falta.length > 0 && k + falta.length <= letras.length && falta.every((l, j) => letras[k + j].toLocaleUpperCase() === l.toLocaleUpperCase());
        let ini = Number.isInteger(item.posicao) ? item.posicao : -1;
        if (!confere(ini)) ini = letras.findIndex((_, k) => confere(k));
        if (ini < 0) ini = 0;   // configuração errada: a lacuna fica no começo (e a conferência das traduções avisa)
        return { letras, ini, fim: ini + Math.max(1, falta.length), falta: falta.join('') };
    }

    /* Opções oferecidas (a certa sempre entra), sem repetir */
    function opcoesDoCompletar(item) {
        const ops = [...(item.opcoes || [])];
        if (!ops.some(o => String(o).normalize('NFC') === String(item.falta).normalize('NFC'))) ops.push(item.falta);
        return [...new Set(ops.map(o => String(o).normalize('NFC')))];
    }

    function letraCerta(item, opcao, t) {
        return String(opcao).normalize('NFC').toLocaleUpperCase() === String(t(item.falta)).normalize('NFC').toLocaleUpperCase();
    }

    function silabasDoCompletar(item, t, textoDaPagina) {
        if (item.silabas) return t(item.silabas);
        const alvo = String(t(item.palavra)).normalize('NFC');
        for (const m of String(textoDaPagina || '').matchAll(PALAVRA)) if (m[1].normalize('NFC') === alvo) return m[2];
        return null;
    }

    /* O que a voz fala no acerto: sílabas pausadas e a palavra inteira (como a palavra-chave) ou, sem sílabas, a palavra */
    function falaDaPalavraCompleta(item, t, lang, textoDaPagina) {
        const palavra = String(t(item.palavra));
        const silabas = silabasDoCompletar(item, t, textoDaPagina);
        return silabas ? falaSilabica(palavra, silabas) : palavra.toLocaleLowerCase(lang);
    }

    /* Palavras completas com sílabas: gravadas em palavras<-idioma>/<slug>.mp3, junto das palavras-chave */
    function palavrasDoCompletar(pagina, cartoes, t) {
        if (!cartoes || cartoes.tipo !== 'completar') return [];
        return ordemDoCompletar(cartoes).map(id => (cartoes.itens || []).find(x => x.id === id)).filter(x => x && x.palavra).map(x => {
            const palavra = String(t(x.palavra));
            const silabas = silabasDoCompletar(x, t, pagina.texto);
            return silabas ? { palavra, silabas, slug: slug(palavra) } : null;
        }).filter(Boolean);
    }

    /* Dica falada da letra errada: a do item (`dicas[opcao]`) ou uma padrão, que monta a palavra com a letra errada
       ("Com L, fica túlica! Escute de novo: tú... ni... ca... túnica!"). As palavras vão em minúsculas (a voz não soletra
       como sigla); a letra isolada fica maiúscula, e a voz diz o nome dela. */
    const DICA_PADRAO = {
        pt: (l, errada, certa) => `Com ${l}, fica ${errada}! Escute de novo: ${certa}`,
        en: (l, errada, certa) => `With ${l}, it says ${errada}! Listen again: ${certa}`,
        fr: (l, errada, certa) => `Avec ${l}, ça fait ${errada} ! Écoute encore : ${certa}`,
        es: (l, errada, certa) => `¡Con ${l}, queda ${errada}! Escucha otra vez: ${certa}`
    };
    function dicaDoCompletar(item, opcao, t, lang, textoDaPagina) {
        const propria = item.dicas && (item.dicas[opcao] || item.dicas[String(opcao).normalize('NFC')]);
        if (propria) return t(propria);
        const { letras, ini, fim } = lacunaDoCompletar(item, t);
        const errada = [...letras.slice(0, ini), ...letrasDe(opcao), ...letras.slice(fim)].join('').toLocaleLowerCase(lang);
        const l = letrasDe(opcao).length === 1 ? String(opcao).toLocaleUpperCase(lang) : String(opcao).toLocaleLowerCase(lang);
        const molde = DICA_PADRAO[String(lang || 'pt').slice(0, 2)] || DICA_PADRAO.pt;
        return molde(l, errada, falaDaPalavraCompleta(item, t, lang, textoDaPagina));
    }

    /* ---- Escolha guiada (tipo 'escolha', AGENTS.md §2.5) ----
       Cada item é uma rodada: { id, frase: 'Olha a COSTELA, macia e ___!', opcoes: [{ texto: 'BELA', certa: true },
       { texto: 'BOA', dica: '...' }], rima?: 'ELA', pista?: '...', fala?: '...' }. A pista (a frase ou pergunta da faixa) é
       escrita e falada pelo 🔊; as opções (palavras ou frases curtas) a criança LÊ: a voz só as diz depois do acerto.
       `___` marca a lacuna da frase. `rima`: o finalzinho que a palavra-alvo e a certa têm em comum (destacado no acerto). */
    const ordemDaEscolha = (c) => c.ordem || (c.itens || []).map(x => x.id);

    function opcoesDaEscolha(item) {
        return (item.opcoes || []).map(o => (typeof o === 'string' ? { texto: o } : { ...o }))
            .map(o => ({ ...o, texto: String(o.texto ?? '').normalize('NFC'), certa: !!o.certa }));
    }

    // Palavras em MAIÚSCULAS viram minúsculas na fala (a voz não lê "COSTELA" como sigla); a frase ganha a 1ª maiúscula
    function falaNatural(texto, lang) {
        const s = prepararFala(String(texto ?? '')
            .replace(/[\p{Extended_Pictographic}️‍]/gu, '')
            .replace(/(?<!\p{L})\p{Lu}{2,}(?!\p{L})/gu, (p) => p.toLocaleLowerCase(lang || 'pt-BR')));
        return s ? s[0].toLocaleUpperCase(lang || 'pt-BR') + s.slice(1) : s;
    }

    /* O que o 🔊 da faixa fala: a pergunta, ou a frase com a lacuna em suspense ("Olha a costela, macia e…") */
    function pistaDaEscolha(item, t, lang) {
        if (item.pista) return t(item.pista);
        const frase = String(t(item.frase) || '');
        const k = frase.indexOf('___');
        return falaNatural(k >= 0 ? `${frase.slice(0, k).trimEnd()}…` : frase, lang);
    }

    function opcaoCerta(item) {
        return opcoesDaEscolha(item).find(o => o.certa) || null;
    }

    /* Frase da faixa já com a resposta no lugar da lacuna (ou a pergunta, se não houver lacuna) */
    function fraseCompleta(item, t) {
        const certa = opcaoCerta(item);
        return String(t(item.frase) || '').replace('___', certa ? t(certa.texto) : '___');
    }

    /* A fala do acerto: a do item, ou a frase completa (com lacuna) ou a opção certa lida (frase escolhida) */
    function acertoDaEscolha(item, t, lang) {
        if (item.fala) return t(item.fala);
        const certa = opcaoCerta(item);
        if (String(t(item.frase) || '').includes('___')) return falaNatural(fraseCompleta(item, t), lang);
        return falaNatural(certa ? t(certa.texto) : '', lang);
    }

    const DICA_ESCOLHA = { pt: 'Ainda não! Leia de novo, devagarinho.', en: 'Not yet! Read it again, slowly.', fr: 'Pas encore ! Relis doucement.', es: '¡Todavía no! Lee otra vez, despacito.' };
    function dicaDaEscolha(item, opcao, t, lang) {
        return opcao.dica ? t(opcao.dica) : DICA_ESCOLHA[String(lang || 'pt').slice(0, 2)] || DICA_ESCOLHA.pt;
    }

    /* ---- Montar palavra com sílabas (tipo 'silabas', docs/ALFABETIZACAO-RECOMENDACOES.md §8) ----
       Cada item é uma rodada: { id, palavra: 'CONTA', silabas: ['CON', 'TA'], pista: '...', fala: '...',
       opcoes?: ['TA', 'CON', 'DA'], distratoras?: [{ texto: 'DA', dica: '...' }], dicaOrdem?: '...' }. */
    const ordemDasSilabas = (c) => c.ordem || (c.itens || []).map(x => x.id);
    const partesDasSilabas = (item, t) => (item.silabas || []).map(s => String(t(s)).normalize('NFC'));
    function distratorasDasSilabas(item, t) {
        return (item.distratoras || []).map(d => (typeof d === 'string' ? { texto: d } : { ...d }))
            .map(d => ({ ...d, texto: String(t(d.texto ?? '')).normalize('NFC') }));
    }
    function opcoesDasSilabas(item, t) {
        if (Array.isArray(item.opcoes) && item.opcoes.length) return item.opcoes.map(s => String(t(s)).normalize('NFC'));
        return [...partesDasSilabas(item, t), ...distratorasDasSilabas(item, t).map(d => d.texto)];
    }
    function pistaDasSilabas(item, t, lang) {
        return item.pista ? t(item.pista) : falaNatural(String(t(item.palavra) || ''), lang);
    }
    function acertoDasSilabas(item, t, lang) {
        if (item.fala) return t(item.fala);
        const sil = partesDasSilabas(item, t);
        return sil.length ? falaSilabica(String(t(item.palavra) || ''), sil.join(' • ')) : falaNatural(String(t(item.palavra) || ''), lang);
    }
    const DICA_ORDEM_SILABAS = { pt: 'Esse pedacinho vem depois! Escute o começo da palavra.', en: 'That piece comes later! Listen to the start of the word.', fr: 'Ce morceau vient après ! Écoute le début du mot.', es: '¡Ese trocito viene después! Escucha el principio de la palabra.' };
    function dicaOrdemDasSilabas(item, t, lang) {
        return item.dicaOrdem ? t(item.dicaOrdem) : DICA_ORDEM_SILABAS[String(lang || 'pt').slice(0, 2)] || DICA_ORDEM_SILABAS.pt;
    }
    const DICA_DIST_SILABAS = { pt: 'Esse pedacinho não entra nessa palavra! Escute de novo, devagarinho.', en: 'That piece is not in this word! Listen again slowly.', fr: 'Ce morceau ne va pas dans ce mot ! Écoute encore.', es: '¡Ese trocito no va en esta palabra! Escucha otra vez.' };
    function dicaDistratoraSilabas(item, texto, t, lang) {
        const d = distratorasDasSilabas(item, t).find(x => x.texto.toLocaleUpperCase(lang) === String(texto).normalize('NFC').toLocaleUpperCase(lang));
        return (d && d.dica) ? t(d.dica) : DICA_DIST_SILABAS[String(lang || 'pt').slice(0, 2)] || DICA_DIST_SILABAS.pt;
    }

    /* ---- Separar palavras grudadas (tipo 'separar', EF01LP12) ----
       Cada item é uma rodada: { id, frase: 'É DAR A MÃO', pista?, fala?, dicas?: { [letrasAntes]: '...' }, emoji? }.
       A frase vem pronta, com espaços; o motor tira os espaços para mostrar a tira grudada e calcula as posições certas. */
    const ordemDoSeparar = (c) => c.ordem || (c.itens || []).map(x => x.id);

    function posicoesDoSeparar(item, t) {
        const frase = String(t(item.frase) || '').normalize('NFC').trim();
        const palavras = frase ? frase.split(/\s+/) : [];
        const letras = [];
        const posicoes = [];
        const limites = [];
        palavras.forEach((p, idx) => {
            const l = letrasDe(p);
            const ini = letras.length;
            letras.push(...l);
            const fim = letras.length;
            limites.push({ ini, fim, texto: p });
            if (idx < palavras.length - 1) posicoes.push(fim);
        });
        return { frase, palavras, letras, posicoes, limites };
    }

    function pistaDoSeparar(item, t, lang) {
        if (item.pista) return t(item.pista);
        const { palavras } = posicoesDoSeparar(item, t);
        return falaNatural(palavras.join('... '), lang);
    }

    function acertoDoSeparar(item, t, lang) {
        if (item.fala) return t(item.fala);
        return falaNatural(String(t(item.frase) || ''), lang);
    }

    const DICA_SEPARAR = {
        pt: (pedaco, pausada) => `Assim a palavra fica cortada: ${pedaco}... Escute de novo, devagarinho: ${pausada}.`,
        en: (pedaco, pausada) => `That cuts the word in half: ${pedaco}... Listen again, slowly: ${pausada}.`,
        fr: (pedaco, pausada) => `Comme ça le mot est coupé : ${pedaco}... Écoute encore, doucement : ${pausada}.`,
        es: (pedaco, pausada) => `Así la palabra queda cortada: ${pedaco}... Escucha otra vez, despacito: ${pausada}.`
    };
    function dicaDoSeparar(item, letrasAntes, t, lang) {
        const k = Number(letrasAntes);
        const propria = item.dicas && (item.dicas[k] || item.dicas[String(k)]);
        if (propria) return t(propria);
        const { letras, palavras, limites } = posicoesDoSeparar(item, t);
        const alvo = limites.find(w => k > w.ini && k < w.fim);
        const pedaco = alvo
            ? letras.slice(alvo.ini, k).join('').toLocaleLowerCase(lang || 'pt-BR')
            : letras.slice(Math.max(0, k - 2), k).join('').toLocaleLowerCase(lang || 'pt-BR');
        const pausada = palavras.map(p => p.toLocaleLowerCase(lang || 'pt-BR')).join('... ');
        const molde = DICA_SEPARAR[String(lang || 'pt').slice(0, 2)] || DICA_SEPARAR.pt;
        return molde(pedaco, pausada);
    }

    /* Nome da letra isolada (a voz do aparelho lê "h" sozinho de qualquer jeito, e o "a" do inglês como artigo) */
    const NOMES_LETRAS = {
        pt: 'á bê cê dê é efe gê agá i jota cá ele eme ene ó pê quê erre esse tê u vê dáblio xis ípsilon zê',
        en: 'A bee see dee ee ef gee aitch eye jay kay el em en oh pee cue ar ess tee you vee double-you ex why zed',
        fr: 'a bé cé dé e effe gé ache i ji ka elle emme enne o pé qu erre esse té u vé double-vé ixe i-grec zède',
        es: 'a be ce de e efe ge hache i jota ka ele eme ene o pe cu erre ese te u uve uve-doble equis ye zeta'
    };
    function nomeDaLetra(letra, idioma) {
        const nomes = NOMES_LETRAS[String(idioma || 'pt').slice(0, 2)];
        const base = String(letra).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
        if (base === 'ñ' || letra.toLowerCase() === 'ñ') return 'eñe';
        const n = base.charCodeAt(0) - 97;
        return nomes && base.length === 1 && n >= 0 && n < 26 ? nomes.split(' ')[n].replace(/-/g, ' ') : letra;
    }

    const api = { segmentarTexto, frasesDaPagina, paginaParaHtml, falasDaPagina, tituloDaPagina, falaDaFrase, textoDaFrase, falaSilabica, prepararFala, slug, escapeHtml, falasDaAtividade, cartoesSaoLetras, nomeDaLetra,
        ordemDoCompletar, lacunaDoCompletar, opcoesDoCompletar, letraCerta, silabasDoCompletar, falaDaPalavraCompleta, palavrasDoCompletar, dicaDoCompletar,
        ordemDaEscolha, opcoesDaEscolha, opcaoCerta, fraseCompleta, pistaDaEscolha, acertoDaEscolha, dicaDaEscolha,
        ordemDasSilabas, partesDasSilabas, distratorasDasSilabas, opcoesDasSilabas, pistaDasSilabas, acertoDasSilabas, dicaOrdemDasSilabas, dicaDistratoraSilabas,
        ordemDoSeparar, posicoesDoSeparar, pistaDoSeparar, acertoDoSeparar, dicaDoSeparar };
    if (typeof module === 'object' && module.exports) module.exports = api;
    else raiz.Texto = api;
})(typeof window !== 'undefined' ? window : globalThis);
