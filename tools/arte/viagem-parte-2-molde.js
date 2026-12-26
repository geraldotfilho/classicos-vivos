    /* Gravuras em momentos: a página guarda em qual momento está (VG.momento[i]); a cena sai daí (realCena),
       e o motor troca a imagem. Letras, véus e o que se mexe entram por cima, conforme data-vg. O mesmo desenho da Parte 1. */
    const VG = {
        momento: {},
        quadros: {},
        pagina(i, quadros) {
            VG.quadros[i] = quadros;
            return () => quadros[VG.momento[i] || 0];
        },
        zona: (i) => document.getElementById(`drop-zone-${i}`),
        ir(api, n) {
            const i = api.pagina, z = VG.zona(i);
            if (!z) return;
            const mudou = (VG.momento[i] || 0) !== n;
            VG.momento[i] = n;
            z.dataset.vg = n;
            document.querySelectorAll(`#page-${i} [data-vg-ir]`).forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.vgIr) === n)));
            if (mudou) api.renderizar();
        },
        reiniciar(api) {
            VG.pararAnimacao(api.pagina);
            VG.ir(api, 0);
        },
        quadroDaVez: {},
        pararAnimacao(i) { cancelAnimationFrame(VG.quadroDaVez[i]); },
        /* passo(t) de 0 a 1 em `seg` segundos; sem movimento (ou entrada instantânea), vai direto ao fim */
        animar(i, seg, passo, instantaneo) {
            VG.pararAnimacao(i);
            if (instantaneo || matchMedia('(prefers-reduced-motion: reduce)').matches) return passo(1);
            const inicio = performance.now();
            const quadro = (agora) => {
                const t = Math.min(1, Math.max(0, (agora - inicio) / (seg * 1000)));
                passo(t);
                if (t < 1) VG.quadroDaVez[i] = requestAnimationFrame(quadro);
            };
            passo(0);
            VG.quadroDaVez[i] = requestAnimationFrame(quadro);
        },
        suave: (t) => t * t * (3 - 2 * t),
        q: (s) => document.querySelector(s),
        /* Pág. 1: a lanterna de Hans sobe e as paredes acendem */
        acender(seg = 3.2, instantaneo) {
            const v = VG.q('#page-1 .vg-escuro'), b = VG.q('#page-1 .vg-brilhos');
            VG.animar(1, seg, (t) => { const e = VG.suave(t); v.style.opacity = (0.9 * (1 - e)).toFixed(3); b.style.opacity = Math.max(0, e * 1.6 - 0.6).toFixed(3); }, instantaneo);
        },
        /* Pág. 6: o vapor das canecas vai sumindo, até a água ficar boa de beber */
        esfriar(seg = 9, instantaneo) {
            const v = VG.q('#page-6 .vg-vapor[data-q="3"]');
            VG.animar(6, seg, (t) => { v.style.setProperty('--forca', (1 - 0.92 * t).toFixed(3)); }, instantaneo);
        },
        /* Pág. 7: a câmera sobe da gruta, atravessa a pedra e chega ao mar que está em cima */
        subir(seg = 6, instantaneo) {
            const m = VG.q('#page-7 .vg-corte img'), Z = 2.4;
            VG.animar(7, seg, (t) => {
                const sobe = VG.suave(Math.min(1, t / 0.62)), abre = VG.suave(Math.max(0, (t - 0.66) / 0.34));
                const z = Z + (1 - Z) * abre, y = 100 * (1 - sobe);
                m.style.transformOrigin = `50% ${y.toFixed(2)}%`;
                m.style.transform = `scale(${z.toFixed(4)})`;
            }, instantaneo);
        },
        /* Pág. 8: a luz da lanterna encolhe em volta do caderno */
        encolherLuz(ate, seg = 5, instantaneo) {
            const v = VG.q('#page-8 .vg-luz'), de = VG.luzAgora;
            VG.animar(8, seg, (t) => { VG.luzAgora = de + (ate - de) * VG.suave(t); v.style.setProperty('--luz', VG.luzAgora.toFixed(3)); }, instantaneo);
        },
        luzAgora: 1,
        /* Pág. 10: a voz corre pelos túneis, de Axel a meu tio e de volta; o caminho é o mesmo na ida e na volta */
        voz(vezes = 1, seg = 8, instantaneo) {
            const c = VG.q('#page-10 .vg-caminho'), p = VG.q('#page-10 .vg-bola');
            const L = c.getTotalLength();
            VG.animar(10, seg * vezes, (t) => {
                const u = (t * vezes) % 1, k = t >= 1 ? 0 : (u < 0.5 ? u * 2 : 2 - u * 2), a = c.getPointAtLength(L * k);
                p.setAttribute('transform', `translate(${a.x.toFixed(1)} ${a.y.toFixed(1)})`);
                p.style.opacity = t >= 1 ? 0 : 1;
            }, instantaneo);
        },
        /* Pág. 10: a luz lá embaixo cresce (moeda, prato, lagoa), o contrário da boca do poço da Parte 1: quatro cópias da
           mesma arte, cada uma com a metade do tamanho da de trás */
        luzinha: 0.27,
        crescer(alvo, seg, instantaneo) {
            const copias = document.querySelectorAll('#page-10 .vg-boca img'), de = VG.luzinha;
            VG.animar(10, seg, (t) => {
                const e = VG.luzinha = de * Math.pow(alvo / de, VG.suave(t));
                copias.forEach((c, k) => { c.style.transform = `scale(${(e * 2 ** (copias.length - 1 - k)).toFixed(4)})`; });
            }, instantaneo);
        },
        /* Pág. 11: Axel abre um olho, depois o outro */
        olhos(seg = 5, instantaneo) {
            const v = VG.q('#page-11 .vg-olhos');
            VG.animar(11, seg, (t) => {
                const abre = t < 0.28 ? 0.34 * VG.suave(t / 0.28) : t < 0.44 ? 0.34 - 0.16 * VG.suave((t - 0.28) / 0.16) : 0.18 + 1.82 * VG.suave((t - 0.44) / 0.56);
                v.style.setProperty('--abre', abre.toFixed(3)); v.style.opacity = t >= 1 ? 0 : 1;
            }, instantaneo);
        },
        /* Botões das gravuras que fazem mais do que trocar a cena */
        aoIr: {
            1: { 1: () => VG.acender() },
            6: { 3: () => VG.esfriar() },
            7: { 1: () => VG.subir() },
            8: { 1: () => { VG.luzAgora = 1; VG.encolherLuz(0.42); } },
            10: { 0: () => VG.voz(2), 1: () => { VG.luzinha = 0.27; VG.crescer(3, 6); } },
            11: { 3: () => VG.olhos() }
        }
    };
    if (typeof document !== 'undefined') document.addEventListener('click', (ev) => {
        const b = ev.target.closest('[data-vg-ir]');
        if (!b) return;
        const i = Number(b.closest('[data-vg-pagina]').dataset.vgPagina), api = apiDaPagina(i);
        if (api.ocupada()) return;
        api.som('wordPop');
        const n = Number(b.dataset.vgIr);
        VG.ir(api, n);
        if (VG.aoIr[i] && VG.aoIr[i][n]) VG.aoIr[i][n]();
    });
