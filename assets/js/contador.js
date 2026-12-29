/* Contador anônimo (GoatCounter: sem cookies, sem dados pessoais, sem identificador de leitor; pedidos do humano,
   2026-10-27 e 2026-12-22). Painel: https://classicosvivos.goatcounter.com. O que cada número quer dizer: AGENTS.md §2.12.
   Conta quatro coisas:
   1. Visitas às páginas, como sempre: a mesma página, no mesmo aparelho, uma vez a cada 8 horas (regra do GoatCounter).
   2. Aberturas SEM INTERNET: ficam numa fila curta no aparelho e seguem quando a conexão volta, na mesma linha da página,
      com a origem "Lido sem internet". O GoatCounter não aceita a data de quando foi lido: valem no dia do envio.
   3. Avanço em cada parte (eventos "Robin Hood, Parte 1: começou", "metade" e "fim"), uma vez por leitura.
   4. Aparelhos com o site instalado (evento "Instalou o site"), uma vez por aparelho.
   Só conta no site oficial: localhost, file:// e cópias do projeto não entram, e o motor (livro.js) não carrega este
   arquivo nos rascunhos. Bloqueador de anúncios: respeitado. Se o contador for bloqueado, nada é enviado nem guardado,
   e nunca por outro caminho. Se algo falhar aqui, o livro segue normal. */
(function () {
    if (location.hostname !== 'geraldotfilho.github.io' || window.top !== window.self) return;

    const CHAVE = 'cv-contador';
    const PAINEL = 'https://classicosvivos.goatcounter.com/count';
    const SCRIPT = 'https://gc.zgo.at/count.js';
    const HORA = 60 * 60 * 1000;
    const JANELA = 8 * HORA;            // a mesma do GoatCounter (goatcounter.com/help/sessions)
    const VALIDADE = 60 * 24 * HORA;    // o que não conseguiu sair em 60 dias é apagado
    const LIMITE = 80;                  // itens guardados; passando disso, saem os mais antigos
    const TENTATIVAS = 3;
    const INTERVALO = 400;              // o GoatCounter aceita até 4 envios por segundo
    const TEMPO_NA_PAGINA = 5000;       // passar correndo pelas páginas não conta como avanço
    const ORIGEM_OFFLINE = 'Lido sem internet';

    /* ---------- O que fica no aparelho (só nele): a fila, as contagens das últimas 8 h, o avanço e a instalação ---------- */
    let memoria = null;   // aparelho cheio ou sem armazenamento: vale só nesta visita
    function ler() {
        let d = memoria;
        if (!d) try { d = JSON.parse(localStorage.getItem(CHAVE)); } catch (e) {}
        d = d && typeof d === 'object' ? d : {};
        const agora = Date.now();
        d.fila = (Array.isArray(d.fila) ? d.fila : []).filter(i => i && i.p && agora - i.m < VALIDADE);
        d.vistos = d.vistos || {};
        for (const p of Object.keys(d.vistos)) if (agora - d.vistos[p].m >= JANELA) delete d.vistos[p];
        d.leituras = d.leituras || {};
        return d;
    }
    function mudar(fn) {
        const d = ler();
        const r = fn(d);
        d.fila = d.fila.slice(-LIMITE);
        // Se não gravou, o que está guardado ficou velho: daqui em diante vale a memória (senão o mesmo item sairia sempre)
        if (memoria) memoria = d;
        else try { localStorage.setItem(CHAVE, JSON.stringify(d)); } catch (e) { memoria = d; }
        return r;
    }

    /* Aparelho desligado da contagem pelo próprio GoatCounter (abrir o site com #toggle-goatcounter) */
    function desligado() {
        try { return localStorage.getItem('skipgc') === 't'; } catch (e) { return false; }
    }

    /* ---------- Fila: tudo entra nela antes de sair, para não se perder se a página fechar ou a rede cair ----------
       Item: p caminho ou nome do evento, t título, e evento, r origem, m quando, o lido sem internet, n tentativas */
    const destaPagina = new Set();
    let bloqueado = false;

    function contar(item) {
        if (bloqueado || desligado()) return;
        item.m = Date.now();
        item.id = Math.random().toString(36).slice(2);   // só para achar o item na fila; nunca é enviado
        destaPagina.add(item.id);
        mudar(d => { d.fila.push(item); });
        if (navigator.onLine === false) marcarSemInternet();
        else esvaziar();
    }

    /* Sem internet, a regra das 8 horas é aplicada aqui: o GoatCounter não teria como, porque tudo chega junto */
    function marcarSemInternet() {
        mudar(d => {
            d.fila = d.fila.filter(i => {
                if (!destaPagina.has(i.id) || i.o) return true;
                if (!i.e) {
                    if (d.vistos[i.p]) return false;
                    d.vistos[i.p] = { m: i.m, o: 1 };
                }
                i.o = 1;
                return true;
            });
        });
    }

    /* Tira o próximo da fila ANTES de enviar: se a página fechar no meio, perde-se um, mas nenhum conta duas vezes */
    function tirar() {
        return mudar(d => {
            let k = d.fila.findIndex(i => destaPagina.has(i.id));   // o desta página primeiro
            if (k < 0) k = 0;
            const item = d.fila.splice(k, 1)[0];
            if (!item || item.e || item.o) return item;
            const visto = d.vistos[item.p];
            if (visto && visto.o) return { pular: true };           // esta leitura já entrou como "sem internet"
            return item;
        });
    }

    async function enviar(item) {
        const gc = window.goatcounter;
        const url = new URL(gc.url({
            path: item.p, title: item.t, referrer: item.o ? ORIGEM_OFFLINE : (item.r || ''),
            event: !!item.e, no_session: !!(item.e || item.o)
        }));
        // Do endereço, só segue a campanha de divulgação (?utm_source=...), nunca a página em que a criança está (?page=N)
        const q = new URLSearchParams(url.searchParams.get('q') || '');
        for (const k of [...q.keys()]) if (!/^(utm_source|utm_campaign|campaign|ref|src|source)$/.test(k)) q.delete(k);
        if (item.e || !destaPagina.has(item.id) || !q.size) url.searchParams.delete('q');
        else url.searchParams.set('q', '?' + q);
        const res = await fetch(url.href, { mode: 'cors', credentials: 'omit', keepalive: true, cache: 'no-store' });
        if (res.status === 429 || res.status >= 500) throw new Error('GoatCounter ocupado');
        if (res.ok && !item.e && !item.o) mudar(d => {
            d.vistos[item.p] = { m: Date.now() };
            d.fila = d.fila.filter(i => i.e || i.p !== item.p || Date.now() - i.m >= JANELA);
        });
    }

    /* O site responde? HEAD não passa pelo service worker, então a resposta vem mesmo da rede */
    async function temInternet() {
        if (navigator.onLine === false) return false;
        const corte = new AbortController();
        const relogio = setTimeout(() => corte.abort(), 8000);
        try { await fetch(location.pathname, { method: 'HEAD', cache: 'no-store', signal: corte.signal }); return true; }
        catch (e) { return false; }
        finally { clearTimeout(relogio); }
    }

    let carregando = null;
    function carregarGoatCounter() {
        if (window.goatcounter && window.goatcounter.url) return Promise.resolve();
        if (!carregando) carregando = new Promise((ok, falha) => {
            window.goatcounter = Object.assign(window.goatcounter || {}, { no_onload: true, no_events: true });
            const s = document.createElement('script');
            s.async = true;
            s.src = SCRIPT;
            s.setAttribute('data-goatcounter', PAINEL);
            s.onload = () => ok();
            s.onerror = () => { s.remove(); carregando = null; falha(new Error('count.js')); };
            document.head.appendChild(s);
        });
        return carregando;
    }

    /* Há internet e o contador não passou: foi bloqueado. Esquece o que esta página ia contar e não tenta mais nela */
    function respeitarBloqueio() {
        bloqueado = true;
        mudar(d => { d.fila = d.fila.filter(i => i.o || !destaPagina.has(i.id)); });
    }

    let enviando = false;
    async function esvaziar() {
        if (enviando || bloqueado || navigator.onLine === false) return;
        enviando = true;
        try {
            try { await carregarGoatCounter(); } catch (e) {
                if (await temInternet()) {
                    respeitarBloqueio();
                } else marcarSemInternet();
                return;
            }
            const motivo = window.goatcounter.filter();
            if (motivo) { mudar(d => { d.fila = []; }); return; }
            const laco = async () => {
                for (let item = tirar(); item; item = tirar()) {
                    if (item.pular) continue;
                    try { await enviar(item); } catch (e) {
                        const rede = await temInternet();
                        if (rede) item.n = (item.n || 0) + 1;
                        if (!(item.n >= TENTATIVAS)) mudar(d => { d.fila.unshift(item); });
                        if (!rede) marcarSemInternet();
                        else if (e.message !== 'GoatCounter ocupado') respeitarBloqueio();
                        return;
                    }
                    await new Promise(r => setTimeout(r, INTERVALO));
                }
            };
            // Duas abas abertas: uma de cada vez
            if (navigator.locks) await navigator.locks.request(CHAVE, laco);
            else await laco();
        } catch (e) { /* o contador nunca atrapalha a leitura */ }
        finally { enviando = false; }
    }

    let ultimaTentativa = Date.now();
    function tentarDeNovo(espera) {
        if (Date.now() - ultimaTentativa < espera || !ler().fila.length) return;
        ultimaTentativa = Date.now();
        esvaziar();
    }
    if (location.hash === '#toggle-goatcounter') carregarGoatCounter().catch(() => {});   // liga e desliga este aparelho
    window.addEventListener('online', () => setTimeout(() => tentarDeNovo(0), 1500));   // a rede ainda está assentando
    document.addEventListener('visibilitychange', () => { if (!document.hidden) tentarDeNovo(30000); });

    /* ---------- 1 e 2. A página aberta ---------- */
    /* O caminho é o do endereço canônico, como o GoatCounter faz sozinho. Sem internet, parte-N.en.html chega com o HTML
       em português (sw.template.js), e aí vale o endereço pedido. */
    function caminhoDaPagina() {
        const canonico = document.querySelector('link[rel="canonical"][href]');
        const url = canonico ? new URL(canonico.href) : location;
        const idiomaPedido = /\.[a-z]{2}\.html$/;
        if (url.hostname !== location.hostname) return location.pathname;
        return idiomaPedido.test(location.pathname) && !idiomaPedido.test(url.pathname) ? location.pathname : url.pathname;
    }
    const pagina = { p: caminhoDaPagina(), t: document.title, r: document.referrer };
    function contarPagina() {
        if (document.visibilityState !== 'visible') return;
        document.removeEventListener('visibilitychange', contarPagina);
        contar(pagina);
    }
    document.addEventListener('visibilitychange', contarPagina);
    contarPagina();

    /* ---------- 3. Avanço na parte ---------- */
    /* Guarda a última marca contada de cada parte (1 começou, 2 metade, 3 fim). Chegar a uma marca conta também as
       anteriores que faltarem (quem abre pelo "Continuar"). Depois do fim, sair da capa de novo começa outra leitura. */
    const MARCAS = ['começou', 'metade', 'fim'];
    const NOME_IDIOMA = { en: ' (inglês)', fr: ' (francês)', es: ' (espanhol)' };
    let relogioPagina = null;
    let paginaAnterior = null;
    let saiuDaCapa = false;

    function contarAvanco() {
        const c = window.CVContexto && window.CVContexto();
        if (!c || c.rascunho || c.pagina < 1 || bloqueado || desligado()) return;
        const ultima = c.paginaTotal - 1;
        const marca = c.pagina >= ultima ? 3 : (c.pagina >= ultima / 2 ? 2 : 1);
        const parte = `${c.obra}, ${c.posfacio ? 'Posfácio' : `Parte ${c.parte}`}${NOME_IDIOMA[c.idioma] || ''}`;
        const feita = mudar(d => {
            let f = d.leituras[parte] || 0;
            if (f === 3 && saiuDaCapa) f = 0;
            if (marca > f) d.leituras[parte] = marca;
            return f;
        });
        saiuDaCapa = false;
        for (let m = feita; m < marca; m++) contar({ p: `${parte}: ${MARCAS[m]}`, t: `${parte}: ${MARCAS[m]}`, e: 1 });
    }

    function aoIrParaPagina() {
        const c = window.CVContexto && window.CVContexto();
        if (!c) return;
        if (paginaAnterior === 0 && c.pagina > 0) saiuDaCapa = true;
        if (c.pagina === 0) saiuDaCapa = false;
        paginaAnterior = c.pagina;
        clearTimeout(relogioPagina);
        relogioPagina = setTimeout(function conferir() {
            // Tela apagada ou aviso do adulto na frente: ainda não está lendo
            if (document.hidden || document.getElementById('portao-adulto')) relogioPagina = setTimeout(conferir, TEMPO_NA_PAGINA);
            else contarAvanco();
        }, TEMPO_NA_PAGINA);
        tentarDeNovo(60000);
    }
    window.CVContador = { aoIrParaPagina };
    aoIrParaPagina();

    /* ---------- 4. Instalação ---------- */
    /* Chrome, Edge e Samsung Internet avisam (appinstalled). Safari e Firefox não: conta na primeira vez que o site abre
       como aplicativo. Tela cheia só vale no Android, porque no computador pode ser só a tecla F11. */
    function contarInstalacao() {
        if (bloqueado || desligado()) return;
        if (mudar(d => { const ja = d.instalado; d.instalado = 1; return ja; })) return;
        contar({ p: 'Instalou o site', t: 'Instalou o site', e: 1 });
    }
    window.addEventListener('appinstalled', contarInstalacao);
    const modo = (m) => window.matchMedia(`(display-mode: ${m})`).matches;
    if (navigator.standalone === true || modo('standalone') || (modo('fullscreen') && /Android/.test(navigator.userAgent))) contarInstalacao();
})();
