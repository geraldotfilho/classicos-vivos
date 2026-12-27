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
        limpar: (t) => Math.min(1, Math.max(0, t)),
        /* Pág. 1: a câmera começa nos três, lá no chão, sobe pelo cabo dos cogumelos e se abre */
        subir(seg = 8, instantaneo) {
            const m = VG.q('#page-1 .vg-corte img'), Z = 2.6;
            VG.animar(1, seg, (t) => {
                const sobe = VG.suave(Math.min(1, t / 0.62)), abre = VG.suave(Math.max(0, (t - 0.66) / 0.34));
                m.style.transformOrigin = `50% ${(100 * (1 - sobe)).toFixed(2)}%`;
                m.style.transform = `scale(${(Z + (1 - Z) * abre).toFixed(4)})`;
            }, instantaneo);
        },
        /* As bússolas do livro. Para onde a ponta vermelha vai (graus, 0 é para cima); depois da bola de fogo, a de Axel mostra o contrário */
        rumos: { 2: [180], 7: [0], 13: [0, 180] },
        agulha(i, seg = 4.5, instantaneo) {
            const p = document.querySelectorAll(`#page-${i} .vg-ponteiro`), rumo = VG.rumos[i];
            VG.animar(i, seg, (t) => p.forEach((g, k) => {
                const treme = t >= 1 ? 0 : 150 * Math.exp(-4.2 * t) * Math.cos(t * (19 + k * 3));
                g.setAttribute('transform', `rotate(${(rumo[k] + treme).toFixed(2)})`);
            }), instantaneo);
        },
        /* Pág. 4: um número em cada pedaço que sai da água; depois, os seis viram dois */
        contar(seg = 7, instantaneo) {
            const c = [...document.querySelectorAll('#page-4 .vg-conta')];
            VG.q('#page-4 .vg-contas').classList.remove('vg-juntos');
            VG.animar(4, seg, (t) => c.forEach((g, k) => { g.style.opacity = t * c.length >= k + 0.5 || t >= 1 ? 1 : 0; }), instantaneo);
        },
        dois() {
            VG.pararAnimacao(4);
            document.querySelectorAll('#page-4 .vg-conta').forEach(g => { g.style.opacity = 1; });
            VG.q('#page-4 .vg-contas').classList.add('vg-juntos');
        },
        /* Pág. 6: a bola de luz visita um por um e para em cima da bússola, que roda feito um pião */
        bola(seg = 13, instantaneo) {
            const c = VG.q('#page-6 .vg-caminho'), b = VG.q('#page-6 .vg-bola'), a = VG.q('#page-6 .vg-piao'), L = c.getTotalLength();
            VG.animar(6, seg, (t) => {
                const anda = VG.suave(Math.min(1, t / 0.72)), roda = VG.limpar((t - 0.7) / 0.3), p = c.getPointAtLength(L * anda);
                b.setAttribute('transform', `translate(${p.x.toFixed(1)} ${(p.y + 7 * Math.sin(t * 40)).toFixed(1)}) scale(${(1 + 0.05 * Math.sin(t * 70)).toFixed(3)})`);
                b.style.opacity = Math.min(1, t * 12);
                a.setAttribute('transform', `rotate(${(1260 * roda * (2 - roda)).toFixed(1)})`);
            }, instantaneo);
        },
        /* Pág. 8: aparece, espera um pouco e some na névoa */
        vulto(seg = 7, instantaneo) {
            const g = VG.q('#page-8 .vg-vulto g');
            VG.animar(8, seg, (t) => {
                g.style.opacity = t >= 1 ? 0 : (0.62 * VG.suave(Math.min(1, t / 0.3)) * (1 - VG.suave(VG.limpar((t - 0.6) / 0.4)))).toFixed(3);
                g.setAttribute('transform', `translate(${(46 * t).toFixed(1)} 0)`);
            }, instantaneo);
        },
        /* Pág. 9: cinco, quatro, três, dois, um, e o clarão */
        contagem(seg = 6, instantaneo) {
            const n = VG.q('#page-9 .vg-numero'), c = VG.q('#page-9 .vg-clarao'), fim = seg / (seg + 1.6);
            VG.animar(9, seg + 1.6, (t) => {
                const k = 5 - Math.floor(t / fim * 5);
                n.textContent = t < fim ? k : '';
                c.style.setProperty('--claro', t < fim ? 0 : (1 - (t - fim) / (1 - fim)).toFixed(3));
            }, instantaneo);
        },
        /* Pág. 10: o azul do frio vai embora, e o vermelho toma conta */
        esquentar(seg = 8, instantaneo) {
            const v = VG.q('#page-10 .vg-frio');
            VG.animar(10, seg, (t) => { v.style.setProperty('--frio', (1 - VG.suave(t)).toFixed(3)); }, instantaneo);
        },
        /* Pág. 12: o clarão; depois Axel abre um olho, só um, e o outro */
        olhos(seg = 5, instantaneo) {
            const v = VG.q('#page-12 .vg-olhos'), c = VG.q('#page-12 .vg-clarao');
            VG.animar(12, seg, (t) => {
                const u = VG.limpar((t - 0.16) / 0.84);
                const abre = u < 0.28 ? 0.34 * VG.suave(u / 0.28) : u < 0.44 ? 0.34 - 0.16 * VG.suave((u - 0.28) / 0.16) : 0.18 + 1.82 * VG.suave((u - 0.44) / 0.56);
                c.style.setProperty('--claro', t < 0.08 ? 1 : VG.limpar(1 - (t - 0.08) / 0.08).toFixed(3));
                v.style.setProperty('--abre', abre.toFixed(3)); v.style.opacity = t >= 1 ? 0 : 1;
            }, instantaneo);
        },
        /* Pág. 15: `v` vai de 0 a 1 e diz quanto do traço aparece; no fim, com `doFim`, o traço some pela ponta */
        traco(nome, v) {
            const p = VG.q(`#page-15 .vg-${nome}`), L = p.getTotalLength();
            p.style.strokeDasharray = `${(L * v).toFixed(1)} ${L.toFixed(1)}`;
            p.style.opacity = v > 0.001 ? 1 : 0;
        },
        caminho(seg = 5, instantaneo) {
            VG.animar(15, seg, (t) => {
                VG.traco('ida', VG.limpar(t * 2)); VG.traco('volta', VG.limpar(t * 2 - 1)); VG.traco('segue', 0);
                VG.q('#page-15 .vg-falsa').style.opacity = t >= 1 ? 1 : 0;
                VG.q('#page-15 .vg-verdadeira').style.opacity = 0;
            }, instantaneo);
        },
        /* Grauben apaga a volta e segue em frente, até a outra praia */
        desdobrar(seg = 6, instantaneo) {
            VG.animar(15, seg, (t) => {
                VG.traco('ida', 1); VG.traco('volta', VG.limpar(1 - t / 0.4)); VG.traco('segue', VG.suave(VG.limpar((t - 0.45) / 0.5)));
                VG.q('#page-15 .vg-falsa').style.opacity = 0;
                VG.q('#page-15 .vg-verdadeira').style.opacity = t > 0.95 ? 1 : 0;
            }, instantaneo);
        },
        /* Botões das gravuras que fazem mais do que trocar a cena */
        aoIr: {
            1: { 1: () => VG.subir() },
            2: { 1: () => VG.agulha(2) },
            4: { 0: () => VG.contar() },
            6: { 1: () => VG.bola() },
            7: { 1: () => VG.agulha(7) },
            8: { 3: () => VG.vulto() },
            9: { 2: () => VG.contagem() },
            10: { 2: () => VG.esquentar() },
            12: { 1: () => VG.olhos() },
            13: { 2: () => VG.agulha(13) },
            15: { 1: () => VG.caminho() }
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
