// Fala do laboratório: legenda sempre, e a voz do aparelho quando houver. A voz gravada entra depois, com autorização.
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

export const Voz = {
    aoFalar: () => {},
    get ligada() { return ligada; },
    alternar() { ligada = !ligada; if (!ligada) this.calar(); return ligada; },
    calar() { vez++; if ('speechSynthesis' in window) speechSynthesis.cancel(); },
    /* Resolve quando a fala termina (ou no tempo de ler a legenda, se não houver voz) */
    falar(quem, texto) {
        this.calar();
        const minha = vez;
        this.aoFalar(quem, texto);
        const leitura = RAPIDO ? 60 : 900 + texto.split(/\s+/).length * 330;
        return new Promise((fim) => {
            let feito = false;
            const acabar = () => { if (!feito) { feito = true; fim(minha === vez); } };
            if (!ligada || !vozPt || RAPIDO) return setTimeout(acabar, leitura);
            const u = new SpeechSynthesisUtterance(texto);
            u.voice = vozPt; u.lang = 'pt-BR'; u.rate = 0.96; u.pitch = quem === 'tio' ? 0.75 : 1.25;
            u.onend = u.onerror = acabar;
            speechSynthesis.speak(u);
            setTimeout(acabar, leitura * 2.2);   // alguns tablets nunca avisam que a voz terminou
        });
    }
};
