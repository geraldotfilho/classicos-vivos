// Fala do laboratório: legenda sempre; a voz gravada (./voz/<id>.mp3, tools/laboratorios/gravar-falas.mjs) quando existe para
// aquele TEXTO; senão, ou se o arquivo não tocar, a voz do aparelho. O jogo entrega o índice em Voz.gravadas ({ texto: arquivo }).
const q = new URLSearchParams(location.search);
export const RAPIDO = q.get('rapido') === '1';
let ligada = true, vez = 0, vozPt = null;
const escolher = () => {
    if (!('speechSynthesis' in window)) return;
    const v = speechSynthesis.getVoices().filter(x => /^pt[-_]BR/i.test(x.lang));
    vozPt = v.find(x => /natural|google|luciana|francisca/i.test(x.name)) || v[0] || null;
};
escolher();
if ('speechSynthesis' in window) speechSynthesis.addEventListener?.('voiceschanged', escolher);

const tocador = new Audio(), eco = new Audio(); tocador.preload = 'auto';
let soltar = null;   // solta quem esperava a fala interrompida
const parar = () => { tocador.onended = tocador.onerror = null; tocador.pause(); };
const prontos = new Map();   // próximas falas já baixadas, para a voz não atrasar

export const Voz = {
    gravadas: {},
    aoFalar: () => {},
    get ligada() { return ligada; },
    alternar() { ligada = !ligada; if (!ligada) this.calar(); return ligada; },
    calar() { vez++; parar(); eco.pause(); if ('speechSynthesis' in window) speechSynthesis.cancel(); soltar?.(); soltar = null; },
    get falando() { return (!tocador.paused && !tocador.ended) || (!eco.paused && !eco.ended) || ('speechSynthesis' in window && speechSynthesis.speaking); },
    /* Baixa todas aos poucos, sem disputar rede com a abertura; o service worker guarda para jogar sem internet */
    async preparar() {
        for (const arq of Object.values(this.gravadas)) if (!prontos.has(arq)) try { const r = await fetch(`./voz/${arq}`); if (r.ok) prontos.set(arq, URL.createObjectURL(await r.blob())); } catch { return; }
    },
    /* Resolve quando a fala termina (ou no tempo de ler a legenda, se não houver voz) */
    falar(quem, texto) {
        this.calar();
        const minha = vez;
        this.aoFalar(quem, texto);
        const leitura = RAPIDO ? 60 : 900 + texto.split(/\s+/).length * 330;
        return new Promise((fim) => {
            let feito = false;
            const acabar = () => { if (!feito) { feito = true; fim(minha === vez); } };
            if (!ligada || RAPIDO) return setTimeout(acabar, leitura);
            const aparelho = () => {
                if (minha !== vez || feito) return acabar();
                if (!vozPt) return setTimeout(acabar, leitura);
                const u = new SpeechSynthesisUtterance(texto);
                u.voice = vozPt; u.lang = 'pt-BR'; u.rate = 0.96; u.pitch = quem === 'tio' ? 0.75 : 1.25;
                u.onend = u.onerror = acabar;
                speechSynthesis.speak(u);
                setTimeout(acabar, leitura * 2.2);   // alguns tablets nunca avisam que a voz terminou
            };
            const arq = this.gravadas[texto];
            if (!arq) return aparelho();
            let trocou = false; const reserva = () => { if (!trocou) { trocou = true; parar(); aparelho(); } };
            soltar = acabar;
            tocador.src = prontos.get(arq) || `./voz/${arq}`;
            tocador.onended = () => { parar(); acabar(); };
            tocador.onerror = reserva;
            tocador.play().catch(() => { if (minha === vez) reserva(); });
            setTimeout(() => { if (!feito && minha === vez && !trocou) { parar(); acabar(); } }, leitura * 2.2 + 4000);
        });
    },
    /* O 🔁: diz de novo sem mexer em quem está contando a história */
    repetir(quem, texto) {
        if (this.falando) return;
        const arq = this.gravadas[texto];
        const aparelho = () => {
            if (!vozPt) return;
            const u = new SpeechSynthesisUtterance(texto); u.voice = vozPt; u.lang = 'pt-BR'; u.pitch = quem === 'tio' ? 0.75 : 1.25; speechSynthesis.speak(u);
        };
        if (!arq) return aparelho();
        eco.src = prontos.get(arq) || `./voz/${arq}`; eco.play().catch(aparelho);
    }
};
