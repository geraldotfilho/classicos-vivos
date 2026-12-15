        /* ---- Pág. 14 (Cap. 85): a festa inteira numa panorâmica; quem trabalha anda em camadas por cima ---- */
        const FESTA = {
            corneta: { x: 1065, y: 295 },         // boca da corneta de Robin no palco
            mesa: { x1: 1260, x2: 1860, y: 650 }, // faixa do vapor do pão sobre a mesa
            testa: { x: 3700, y: 590 }            // meio da testa/nariz do Xerife no quadro q1
        };
        const P14 = (() => {
            const bolhas = [];
            for (let i = 0; i < 14; i++) bolhas.push({ dx: -110 + ((i * 37) % 220), fase: i * 0.37, r: 8 + (i % 5) * 3.5, vel: 0.22 + (i % 4) * 0.07 });
            // ida e volta no corredor de serviço (cozinha ↔ mesa): x de 2220 a 2880 em 6,5 s, virando o sprite na volta
            function corredor(t, atraso) {
                const c = (((t + atraso) / 6.5) % 1 + 1) % 1, ida = c < 0.5, f = ida ? c * 2 : 2 - c * 2;
                return { x: 2220 + 660 * f, espelhar: !ida };
            }
            let mus = null, musTocando = false, obsMus = false;
            function atualizarBtnMusica(tocando) {
                if (typeof document === 'undefined') return;
                const btn = document.getElementById('rh6-btn-p14-musica');
                if (!btn) return;
                btn.classList.toggle('tocando', tocando);
                if (btn.setAttribute) btn.setAttribute('aria-pressed', String(tocando));
                btn.textContent = tocando ? '⏸️ Pausar música da festa' : '🎵 Ouvir música da festa';
            }
            function pararMusica(resetar = true) {
                musTocando = false;
                if (mus) {
                    try { mus.pause(); if (resetar) mus.currentTime = 0; } catch (e) {}
                }
                atualizarBtnMusica(false);
            }
            function alternarMusica() {
                if (typeof document === 'undefined' || typeof Audio === 'undefined') return;
                if (musTocando && mus && !mus.paused) {
                    pararMusica(false);
                    return;
                }
                try { if (typeof stopReadingPage === 'function') stopReadingPage(); } catch (e) {}
                pararAudios();
                if (typeof P15 !== 'undefined' && P15 && P15.pararMusica) P15.pararMusica(true);
                if (!mus) {
                    mus = new Audio('./audio/cancoes/quem-divide-p14.mp3');
                    mus.preload = 'auto';
                    mus.onended = () => { musTocando = false; atualizarBtnMusica(false); };
                }
                musTocando = true;
                atualizarBtnMusica(true);
                const p = mus.play();
                if (p && typeof p.catch === 'function') {
                    p.catch(() => { musTocando = false; atualizarBtnMusica(false); });
                }
            }
            const palco = criarPalcoPano({
                pag: 14,
                inicio: { cx: 1024, cy: 520, z: 1 },
                panos: { pano: 'p14-pano.webp' },
                quadros: {
                    guardas: ['camadas/p14-guardas-q1.webp', 'camadas/p14-guardas-q2.webp'],
                    xerife: ['camadas/p14-xerife-q1.webp', 'camadas/p14-xerife-q2.webp', 'camadas/p14-xerife-q3.webp', 'camadas/p14-xerife-q2.webp'],
                    rei: ['camadas/p14-rei-q1.webp', 'camadas/p14-rei-q2.webp', 'camadas/p14-rei-q3.webp', 'camadas/p14-rei-q2.webp'],
                    barao: ['camadas/p14-barao-q1.webp', 'camadas/p14-barao-q2.webp', 'camadas/p14-barao-q3.webp', 'camadas/p14-barao-q2.webp']
                },
                reserva: 'p14-real.webp',
                vivo: true,
                legendaInicial: '🎉 Para a Festa Acontecer, Alguém Tem que Trabalhar!',
                caixas: [
                    { x: 1020, y: 265, w: 230, h: 360 },  // ALAÚDE (Cauã no palco dos músicos)
                    { x: 3510, y: 490, w: 390, h: 430 },  // ESPUMA (o Xerife esfregando os banheiros)
                    { x: 2150, y: 480, w: 780, h: 430 }   // BANDEJA (o corredor do ex-Rei e do Barão)
                ],
                passos: {
                    tuuu: { som: 'p14-corneta-real', legenda: '🎺 Tuuu, Tuuu, Tuuu: Venham Festejar!', ocupado: 2.4,
                        trilha: [{ t: 2.2, cx: 1080, cy: 460, z: 1.55 }] },
                    maravilha: { legenda: '🍞 Convidados de Honra na Mesa Grande', ocupado: 2.6,
                        trilha: [{ t: 2.5, cx: 1560, cy: 610, z: 1.45 }] },
                    esfregava: { som: 'p14-escovao-espuma', legenda: '🧹 Quem Obedeceu Ordem Injusta Varre o Pátio', ocupado: 5.6,
                        trilha: [{ t: 2.5, cx: 3260, cy: 620, z: 1.45 }, { t: 3.5, cx: 3260, cy: 620, z: 1.45 }, { t: 5.5, cx: 3500, cy: 640, z: 1.55 }] },
                    plof: { som: 'p14-escovao-espuma', legenda: '🫧 Plof! Bem no Meio da Testa', ocupado: 2.2,
                        trilha: [{ t: 1.4, cx: 3680, cy: 590, z: 2.3 }] },
                    corriam: { legenda: '🍽️ O Ex-Rei e o Barão Servem a Festa', ocupado: 7.2,
                        trilha: [{ t: 1.8, cx: 2680, cy: 640, z: 1.35 }, { t: 4, cx: 2450, cy: 640, z: 1.35 }, { t: 7, cx: 2048, cy: 512, z: 1 }] }
                },
                cena: (ctx, v, st) => {
                    const t = reduzido() ? 0 : st.relogio;
                    desenharPanoVista(ctx, st.panos.pano, v, 1);
                    desenharSprite(ctx, quadroDoCiclo(st.quadros.guardas, t, 3), v, 3260, 855, 340);
                    desenharSprite(ctx, quadroDoCiclo(st.quadros.xerife, t, 5), v, 3700, 910, 400);
                    const r = corredor(t, 0), b = corredor(t, 3.25);
                    desenharSprite(ctx, quadroDoCiclo(st.quadros.rei, t, 7), v, r.x, 840, 340, 1, r.espelhar);
                    desenharSprite(ctx, quadroDoCiclo(st.quadros.barao, t, 7), v, b.x, 890, 350, 1, b.espelhar);
                    if (reduzido()) return;
                    const s = v.s, px = (x) => (x - v.sx) * s, py = (y) => (y - v.sy) * s;
                    // bolhas de sabão subindo do balde do Xerife
                    bolhas.forEach((o) => {
                        const k = ((st.relogio * o.vel + o.fase) % 1);
                        const x = FESTA.testa.x - 40 + o.dx + Math.sin(st.relogio * 2 + o.fase * 9) * 14, y = 860 - k * 460;
                        ctx.save();
                        ctx.globalAlpha = 0.85 * (1 - k);
                        ctx.beginPath(); ctx.arc(px(x), py(y), o.r * s, 0, Math.PI * 2);
                        ctx.fillStyle = 'rgba(224, 242, 254, 0.38)'; ctx.fill();
                        ctx.lineWidth = Math.max(1, 2 * s); ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.stroke();
                        ctx.restore();
                    });
                    // ondas douradas da corneta (1,5 s depois do tuuu)
                    const tc = st.marcas.tuuu === undefined ? 9 : st.relogio - st.marcas.tuuu - 0.8;
                    if (tc > 0 && tc < 1.5) for (let k = 0; k < 3; k++) {
                        const p = (tc / 1.5 + k * 0.3) % 1;
                        ctx.save();
                        ctx.globalAlpha = (1 - p) * 0.85;
                        ctx.strokeStyle = '#f9c74f'; ctx.lineWidth = Math.max(2, 6 * s);
                        ctx.beginPath(); ctx.arc(px(FESTA.corneta.x), py(FESTA.corneta.y), (26 + p * 140) * s, -0.85, 0.85); ctx.stroke();
                        ctx.restore();
                    }
                    // vapor do pão quentinho sobre a mesa (depois da "maravilha")
                    if (st.marcas.maravilha !== undefined) for (let k = 0; k < 6; k++) {
                        const x = FESTA.mesa.x1 + (FESTA.mesa.x2 - FESTA.mesa.x1) * (k + 0.5) / 6;
                        const u = ((st.relogio * 0.35 + k * 0.17) % 1);
                        ctx.save();
                        ctx.globalAlpha = 0.35 * Math.sin(u * Math.PI);
                        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = Math.max(2, 7 * s); ctx.lineCap = 'round';
                        ctx.beginPath();
                        ctx.moveTo(px(x), py(FESTA.mesa.y - u * 120));
                        ctx.quadraticCurveTo(px(x + 18), py(FESTA.mesa.y - 40 - u * 120), px(x), py(FESTA.mesa.y - 80 - u * 120));
                        ctx.stroke();
                        ctx.restore();
                    }
                    // plof: um anel de espuma estoura no meio da testa
                    const tp = st.marcas.plof === undefined ? 9 : st.relogio - st.marcas.plof - 1.0;
                    if (tp > 0 && tp < 0.6) {
                        ctx.save();
                        ctx.globalAlpha = 1 - tp / 0.6;
                        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = Math.max(2, 5 * s);
                        ctx.beginPath(); ctx.arc(px(FESTA.testa.x), py(FESTA.testa.y), (14 + tp * 100) * s, 0, Math.PI * 2); ctx.stroke();
                        ctx.restore();
                    }
                }
            });
            const todos = ['tuuu', 'maravilha', 'esfregava', 'plof', 'corriam'];
            return {
                html: palco.html,
                extraAbaixo: () => `<div class="rh6-barra-acao"><button type="button" id="rh6-btn-p14" class="rh6-btn-acao" data-rh6-acao="p14-alternar">🎉 Passear pela festa</button><button type="button" id="rh6-btn-p14-musica" class="rh6-btn-acao" data-rh6-acao="p14-musica" aria-pressed="false">🎵 Ouvir música da festa</button></div>`,
                alternar: () => palco.passear(todos),
                alternarMusica,
                pararMusica,
                acao: palco.acao,
                reiniciar: () => { pararMusica(true); palco.reiniciar(); },
                conectar: () => {
                    palco.conectar();
                    if (typeof document === 'undefined' || obsMus) return;
                    const sec = document.getElementById('page-14');
                    if (!sec || typeof MutationObserver === 'undefined') return;
                    obsMus = true;
                    new MutationObserver(() => {
                        if (!paginaVisivel(14) && musTocando) pararMusica(true);
                    }).observe(sec, { attributes: true, attributeFilter: ['class'] });
                }
            };
        })();

        /* ---- Pág. 15 (Cap. 86): a mesma festa na hora da canção, com ciranda, sing-along e slides da saga ---- */
        const P15 = (() => {
            const confete = [];
            for (let i = 0; i < 40; i++) confete.push({ x: 1800 + ((i * 97) % 1300), fase: (i * 0.137) % 1, cor: ['#e63946', '#f9c74f', '#90be6d', '#4d96ff', '#f3722c'][i % 5] });
            const VERSOS = [
                [7.3, 11.8, 'Quem divide, multiplica!'],
                [11.8, 16.0, 'Quem escuta, faz a paz!'],
                [16.0, 19.4, 'Bate o pé, que a mesa é grande,'],
                [19.4, 23.0, 'e ninguém fica pra trás!'],
                [23.0, 27.5, 'Lá no alto, o rei comia'],
                [27.5, 31.5, 'sem dar nada à multidão;'],
                [31.5, 35.0, 'o Xerife foi cobrar,'],
                [35.0, 39.5, 'e Tomé foi pra prisão.'],
                [39.5, 43.5, 'Robin corre pra floresta'],
                [43.5, 47.0, 'com o Grilo pela mão.'],
                [47.0, 51.5, 'Sob a sombra do Carvalho'],
                [51.5, 55.5, 'cada galho é um abrigo;'],
                [55.5, 59.8, 'quem chegava sem riqueza'],
                [59.8, 63.5, 'ganha a força de um amigo.'],
                [63.5, 67.8, 'Devolver não é roubar,'],
                [67.8, 72.2, 'e Tomé volta pro trigo.'],
                [72.2, 76.5, 'Quem divide, multiplica!'],
                [76.5, 80.6, 'Quem escuta, faz a paz!'],
                [80.6, 84.4, 'Bate o pé, que a mesa é grande,'],
                [84.4, 88.5, 'e ninguém fica pra trás!'],
                [88.5, 103.0, '♪ (Baião da festa!) ♪'],
                [103.0, 107.8, 'Um cantor chegou na feira,'],
                [107.8, 112.0, 'pôs o reino pra cantar;'],
                [112.0, 116.2, 'proibiram a canção,'],
                [116.2, 120.5, 'mas quem pode prender o ar?'],
                [120.5, 124.5, 'Mil lanternas na subida:'],
                [124.5, 128.5, 'vila inteira a caminhar.'],
                [128.5, 132.8, 'Quem divide, multiplica!'],
                [132.8, 136.6, 'Quem escuta, faz a paz!'],
                [136.6, 140.4, 'Bate o pé, que a mesa é grande,'],
                [140.4, 144.5, 'e ninguém fica pra trás!'],
                [144.5, 152.0, 'Quem divide, multiplica! Quem escuta, faz a paz!']
            ];
            const SLIDES = [
                { ini: 23.0, fim: 31.5, src: './imagens/parte-1/p1-real.webp', pan: [0.025, -0.01] },
                { ini: 31.5, fim: 39.5, src: './imagens/parte-1/p3-real.webp', pan: [-0.025, 0.01] },
                { ini: 39.5, fim: 47.0, src: './imagens/parte-1/p4-real.webp', pan: [0.025, 0.01] },
                { ini: 47.0, fim: 55.5, src: './imagens/parte-1/p8-real.webp', pan: [-0.02, -0.01] },
                { ini: 55.5, fim: 63.5, src: './imagens/parte-3/p15-real.webp', pan: [0.025, 0] },
                { ini: 63.5, fim: 72.0, src: './imagens/parte-1/p10-real.webp', pan: [-0.025, 0.01] },
                { ini: 103.0, fim: 112.0, src: './imagens/parte-4/p3-real.webp', pan: [0.025, -0.01] },
                { ini: 112.0, fim: 120.5, src: './imagens/parte-4/p12-real.webp', pan: [-0.025, 0.01] },
                { ini: 120.5, fim: 128.0, src: './imagens/parte-5/p11-real.webp', pan: [0, -0.02] }
            ];
            const CAIXAS = [
                { x: 1000, y: 260, w: 260, h: 370 },  // CANÇÃO (Cauã cantando no palco)
                { x: 2150, y: 550, w: 580, h: 420 },  // CIRANDA (roda no centro do pátio)
                { x: 1150, y: 440, w: 860, h: 480 }   // JUSTIÇA (mesa cheia e Rainha Leonor)
            ];
            const TRILHA_MUSICA = [
                { t: 0, cx: 1120, cy: 460, z: 1.55 },
                { t: 7, cx: 1120, cy: 460, z: 1.55 },
                { t: 14, cx: 520, cy: 560, z: 1.55 },
                { t: 23, cx: 2350, cy: 540, z: 1.15 },
                { t: 72, cx: 2780, cy: 500, z: 1.5 },
                { t: 82, cx: 2660, cy: 620, z: 1.3 },
                { t: 93, cx: 1780, cy: 560, z: 1.6 },
                { t: 103, cx: 2350, cy: 512, z: 1.05 },
                { t: 128, cx: 2660, cy: 580, z: 1.25 },
                { t: 137, cx: 1800, cy: 550, z: 1.45 },
                { t: 145, cx: 2350, cy: 512, z: 1 },
                { t: 155, cx: 2350, cy: 310, z: 1.45 }
            ];
            let mus = null, musAtiva = false, tempoForcado = null, slideImgs = null, obsMus = false;
            function tempoMusica() {
                if (tempoForcado !== null) return tempoForcado;
                return mus ? (mus.currentTime || 0) : 0;
            }
            function garantirSlides() {
                if (slideImgs || typeof Image === 'undefined') return;
                slideImgs = SLIDES.map((s) => {
                    const im = new Image();
                    im.decoding = 'async';
                    im.onload = () => { if (palco) palco.desenhar(); };
                    im.src = s.src;
                    return im;
                });
            }
            function desenharSlideKB(ctx, im, cw, ch, alfa, frac, pan) {
                if (!im || !im.complete || !im.naturalWidth || alfa <= 0.002) return;
                const iw = im.naturalWidth, ih = im.naturalHeight;
                const red = reduzido();
                const zoom = red ? 1 : (1 + 0.08 * limitar(frac, 0, 1));
                const esc = Math.max(cw / iw, ch / ih) * zoom;
                const dw = iw * esc, dh = ih * esc;
                const ox = red ? 0 : (pan[0] * (frac - 0.5) * cw);
                const oy = red ? 0 : (pan[1] * (frac - 0.5) * ch);
                ctx.save();
                ctx.globalAlpha = alfa;
                ctx.drawImage(im, (cw - dw) * 0.5 + ox, (ch - dh) * 0.5 + oy, dw, dh);
                ctx.restore();
            }
            function atualizarVerso(t) {
                if (typeof document === 'undefined') return;
                const pill = document.getElementById('rh6-verso-15');
                if (!pill) return;
                if (!musAtiva) {
                    pill.classList.remove('visivel');
                    pill.textContent = '';
                    return;
                }
                const v = VERSOS.find((x) => t >= x[0] && t < x[1]);
                if (v) {
                    if (pill.textContent !== v[2]) pill.textContent = v[2];
                    pill.classList.add('visivel');
                } else {
                    pill.classList.remove('visivel');
                }
            }
            function atualizarBtnMusica(tocando) {
                if (typeof document === 'undefined') return;
                const btn = document.getElementById('rh6-btn-p15-musica');
                if (!btn) return;
                btn.classList.toggle('tocando', tocando);
                if (btn.setAttribute) btn.setAttribute('aria-pressed', String(tocando));
                btn.textContent = tocando ? '⏸️ Pausar: Quem Divide, Multiplica' : '🎵 Ouvir e dançar: Quem Divide, Multiplica';
            }
            function pararMusica(resetar = true) {
                musAtiva = false;
                tempoForcado = null;
                if (mus) {
                    try { mus.pause(); if (resetar) mus.currentTime = 0; } catch (e) {}
                }
                atualizarBtnMusica(false);
                atualizarVerso(0);
                if (palco) palco.desenhar();
            }
            function alternarMusica() {
                if (typeof document === 'undefined' || typeof Audio === 'undefined') return;
                if (musAtiva && mus && !mus.paused) {
                    pararMusica(false);
                    return;
                }
                try { if (typeof stopReadingPage === 'function') stopReadingPage(); } catch (e) {}
                pararAudios();
                if (typeof P14 !== 'undefined' && P14 && P14.pararMusica) P14.pararMusica(true);
                garantirSlides();
                if (!mus) {
                    mus = new Audio('./audio/cancoes/quem-divide-p15.mp3');
                    mus.preload = 'auto';
                    mus.onended = () => { pararMusica(true); };
                }
                tempoForcado = null;
                musAtiva = true;
                atualizarBtnMusica(true);
                definirLegenda(15, '🎶 Quem Divide, Multiplica! A Canção da Grande Festa');
                const p = mus.play();
                if (palco) palco.desenhar();
                if (p && typeof p.catch === 'function') {
                    p.catch(() => { pararMusica(false); });
                }
            }
            function definirTempoMusica(t) {
                garantirSlides();
                musAtiva = true;
                tempoForcado = t;
                atualizarBtnMusica(true);
                atualizarVerso(t);
                if (palco) palco.desenhar();
            }
            const palco = criarPalcoPano({
                pag: 15,
                inicio: { cx: 2350, cy: 520, z: 1 },
                panos: { pano: 'p15-pano.webp' },
                quadros: { ciranda: ['camadas/p15-ciranda-q1.webp', 'camadas/p15-ciranda-q2.webp', 'camadas/p15-ciranda-q3.webp', 'camadas/p15-ciranda-q2.webp'] },
                reserva: 'p15-real.webp',
                vivo: true,
                legendaInicial: '🎶 Quando Nenhum Muro Fica Fechado!',
                caixas: () => {
                    if (musAtiva) {
                        const tm = tempoMusica();
                        if (SLIDES.some((s) => tm >= s.ini && tm < s.fim)) return [null, null, null];
                    }
                    return CAIXAS;
                },
                passos: {
                    palmas: { som: 'p15-festa-ciranda', legenda: '🎶 O Povo Inteiro Canta Junto', ocupado: 8.2,
                        trilha: [{ t: 2.5, cx: 1120, cy: 460, z: 1.55 }, { t: 4.8, cx: 1120, cy: 460, z: 1.55 }, { t: 7.8, cx: 2350, cy: 540, z: 1.15 }] },
                    pendurou: { legenda: '🎺 A Corneta Fica no Portão Aberto', ocupado: 10.8,
                        trilha: [{ t: 2.8, cx: 520, cy: 560, z: 1.55 }, { t: 4.8, cx: 520, cy: 560, z: 1.55 }, { t: 7.5, cx: 2780, cy: 500, z: 1.55 }, { t: 10.5, cx: 2660, cy: 700, z: 1.35 }] },
                    misturada: { som: 'p5-aplausos-povo', legenda: '👑 A Rainha Dança Misturada ao Povo', ocupado: 8.2,
                        trilha: [{ t: 2.8, cx: 1740, cy: 580, z: 1.6 }, { t: 4.8, cx: 1820, cy: 540, z: 1.85 }, { t: 7.8, cx: 2350, cy: 560, z: 1.25 }] },
                    subiu: { legenda: '☁️ A Canção Subiu Até as Nuvens!', ocupado: 7.2,
                        trilha: [{ t: 2.8, cx: 2350, cy: 512, z: 1 }, { t: 6.8, cx: 2350, cy: 320, z: 1.45 }] }
                },
                cena: (ctx, v, st) => {
                    const t = reduzido() ? 0 : st.relogio;
                    const cw = ctx.canvas.width, ch = ctx.canvas.height;
                    const tm = musAtiva ? tempoMusica() : 0;
                    if (musAtiva) atualizarVerso(tm);
                    const vUso = musAtiva ? vistaDaCamera(cameraNoTempo(TRILHA_MUSICA, tm), cw, ch) : v;
                    desenharPanoVista(ctx, st.panos.pano, vUso, 1);
                    desenharSprite(ctx, quadroDoCiclo(st.quadros.ciranda, t, 4), vUso, 2440, 955, 400);
                    const mostrarConfete = !reduzido() && (musAtiva ? tm >= 128.0 : st.marcas.subiu !== undefined);
                    if (mostrarConfete) {
                        const s = vUso.s, ts = musAtiva ? (tm - 128.0) : (st.relogio - st.marcas.subiu);
                        confete.forEach((c) => {
                            const u = ((ts * 0.12 + c.fase) % 1);
                            const x = c.x + Math.sin(ts * 1.7 + c.fase * 20) * 30, y = 80 + u * 700;
                            ctx.save();
                            ctx.globalAlpha = Math.min(1, Math.max(0, ts) / 1.5) * 0.9;
                            ctx.fillStyle = c.cor;
                            ctx.translate((x - vUso.sx) * s, (y - vUso.sy) * s);
                            ctx.rotate(ts * 3 + c.fase * 6);
                            ctx.fillRect(-7 * s, -4 * s, 14 * s, 8 * s);
                            ctx.restore();
                        });
                    }
                    if (musAtiva && slideImgs) {
                        const XF = 0.6;
                        const idx = SLIDES.findIndex((s) => tm >= s.ini && tm < s.fim);
                        if (idx >= 0) {
                            const cur = SLIDES[idx];
                            const prev = idx > 0 ? SLIDES[idx - 1] : null;
                            const next = idx < SLIDES.length - 1 ? SLIDES[idx + 1] : null;
                            const consecPrev = !!(prev && Math.abs(prev.fim - cur.ini) < 0.05);
                            const consecNext = !!(next && Math.abs(next.ini - cur.fim) < 0.05);
                            const alfaIn = limitar((tm - cur.ini) / XF, 0, 1);
                            const alfaOut = consecNext ? 1 : limitar((cur.fim - tm) / XF, 0, 1);
                            const frac = limitar((tm - cur.ini) / Math.max(0.1, cur.fim - cur.ini), 0, 1);
                            if (consecPrev && alfaIn < 1) {
                                desenharSlideKB(ctx, slideImgs[idx - 1], cw, ch, 1, 1, prev.pan);
                                desenharSlideKB(ctx, slideImgs[idx], cw, ch, alfaIn, frac, cur.pan);
                            } else {
                                desenharSlideKB(ctx, slideImgs[idx], cw, ch, Math.min(alfaIn, alfaOut), frac, cur.pan);
                            }
                        }
                    }
                }
            });
            const todos = ['palmas', 'pendurou', 'misturada', 'subiu'];
            return {
                html: palco.html,
                extraAbaixo: () => `<div class="rh6-barra-acao"><button type="button" id="rh6-btn-p15-musica" class="rh6-btn-acao" data-rh6-acao="p15-musica" aria-pressed="false">🎵 Ouvir e dançar: Quem Divide, Multiplica</button><button type="button" id="rh6-btn-p15" class="rh6-btn-acao" data-rh6-acao="p15-alternar">💃 Passear pela festa</button><div id="rh6-verso-15" class="rh6-verso-pill" aria-live="polite"></div></div>`,
                alternar: () => { if (musAtiva) pararMusica(true); palco.passear(todos); },
                alternarMusica,
                pararMusica,
                definirTempoMusica,
                acao: (api, ctx) => { if (musAtiva) pararMusica(true); palco.acao(api, ctx); },
                reiniciar: () => { pararMusica(true); palco.reiniciar(); },
                conectar: () => {
                    palco.conectar();
                    if (typeof document === 'undefined' || obsMus) return;
                    const sec = document.getElementById('page-15');
                    if (!sec || typeof MutationObserver === 'undefined') return;
                    obsMus = true;
                    new MutationObserver(() => {
                        if (!paginaVisivel(15) && musAtiva) pararMusica(true);
                    }).observe(sec, { attributes: true, attributeFilter: ['class'] });
                }
            };
        })();
