        /* ---- Pág. 14 (Cap. 85): a festa inteira numa panorâmica; quem trabalha anda em camadas por cima ---- */
        const FESTA = {
            corneta: { x: 600, y: 430 },      // boca da corneta de Robin (calibrar no Passo 3.4)
            mesa: { x1: 1150, x2: 1850, y: 640 }, // faixa do vapor do pão sobre a mesa (calibrar)
            testa: { x: 3860, y: 520 }        // meio da testa do Xerife no quadro q1 (calibrar)
        };
        const P14 = (() => {
            const bolhas = [];
            for (let i = 0; i < 14; i++) bolhas.push({ dx: -120 + ((i * 37) % 240), fase: i * 0.37, r: 9 + (i % 5) * 4, vel: 0.22 + (i % 4) * 0.07 });
            // ida e volta no corredor de serviço: x de 2850 a 3300 em 6 s, virando o sprite na volta
            function corredor(t, atraso) {
                const c = (((t + atraso) / 6) % 1 + 1) % 1, ida = c < 0.5, f = ida ? c * 2 : 2 - c * 2;
                return { x: 2850 + 450 * f, espelhar: !ida };
            }
            const palco = criarPalcoPano({
                pag: 14,
                inicio: { cx: 700, cy: 560, z: 1 },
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
                    { x: 700, y: 300, w: 300, h: 420 },   // ALAÚDE (Cauã no canto dos músicos)
                    { x: 3700, y: 440, w: 380, h: 520 },  // ESPUMA (o Xerife esfregando)
                    { x: 2800, y: 430, w: 560, h: 540 }   // BANDEJA (o corredor do rei e do Barão)
                ],
                passos: {
                    tuuu: { som: 'p14-corneta-real', legenda: '🎺 Tuuu, Tuuu, Tuuu: Venham Festejar!', ocupado: 2.4,
                        trilha: [{ t: 2.2, cx: 720, cy: 520, z: 1.6 }] },
                    maravilha: { legenda: '🍞 Convidados de Honra na Mesa Grande', ocupado: 2.6,
                        trilha: [{ t: 2.5, cx: 1480, cy: 560, z: 1.4 }] },
                    esfregava: { som: 'p14-escovao-espuma', legenda: '🧹 Quem Obedeceu Ordem Injusta Varre o Pátio', ocupado: 5.6,
                        trilha: [{ t: 2.5, cx: 3460, cy: 600, z: 1.4 }, { t: 3.5, cx: 3460, cy: 600, z: 1.4 }, { t: 5.5, cx: 3880, cy: 600, z: 1.6 }] },
                    plof: { som: 'p14-escovao-espuma', legenda: '🫧 Plof! Bem no Meio da Testa', ocupado: 2.2,
                        trilha: [{ t: 1.4, cx: 3880, cy: 420, z: 2.4 }] },
                    corriam: { legenda: '🍽️ O Ex-Rei e o Barão Servem a Festa', ocupado: 7.2,
                        trilha: [{ t: 1.8, cx: 3050, cy: 600, z: 1.3 }, { t: 4, cx: 2900, cy: 600, z: 1.3 }, { t: 7, cx: 2064, cy: 512, z: 1 }] }
                },
                cena: (ctx, v, st) => {
                    const t = reduzido() ? 0 : st.relogio;
                    desenharPanoVista(ctx, st.panos.pano, v, 1);
                    desenharSprite(ctx, quadroDoCiclo(st.quadros.guardas, t, 3), v, 3460, 930, 470);
                    desenharSprite(ctx, quadroDoCiclo(st.quadros.xerife, t, 5), v, 3880, 940, 480);
                    const r = corredor(t, 0), b = corredor(t, 3);
                    desenharSprite(ctx, quadroDoCiclo(st.quadros.barao, t, 7), v, b.x, 950, 440, 1, b.espelhar);
                    desenharSprite(ctx, quadroDoCiclo(st.quadros.rei, t, 7), v, r.x, 920, 430, 1, r.espelhar);
                    if (reduzido()) return;
                    const s = v.s, px = (x) => (x - v.sx) * s, py = (y) => (y - v.sy) * s;
                    // bolhas de sabão subindo do balde do Xerife
                    bolhas.forEach((o) => {
                        const k = ((st.relogio * o.vel + o.fase) % 1);
                        const x = FESTA.testa.x + o.dx + Math.sin(st.relogio * 2 + o.fase * 9) * 14, y = 900 - k * 520;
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
                        ctx.beginPath(); ctx.arc(px(FESTA.corneta.x), py(FESTA.corneta.y), (30 + p * 160) * s, -0.9, 0.9); ctx.stroke();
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
                        ctx.beginPath(); ctx.arc(px(FESTA.testa.x), py(FESTA.testa.y), (16 + tp * 120) * s, 0, Math.PI * 2); ctx.stroke();
                        ctx.restore();
                    }
                }
            });
            const todos = ['tuuu', 'maravilha', 'esfregava', 'plof', 'corriam'];
            return {
                html: palco.html,
                extraAbaixo: () => `<div class="rh6-barra-acao"><button type="button" id="rh6-btn-p14" class="rh6-btn-acao" data-rh6-acao="p14-alternar">🎉 Passear pela festa</button></div>`,
                alternar: () => palco.passear(todos),
                acao: palco.acao,
                reiniciar: palco.reiniciar,
                conectar: palco.conectar
            };
        })();

        /* ---- Pág. 15 (Cap. 86): a mesma festa na hora da canção, com a ciranda girando no meio ---- */
        const P15 = (() => {
            const confete = [];
            for (let i = 0; i < 40; i++) confete.push({ x: 1700 + ((i * 97) % 1340), fase: (i * 0.137) % 1, cor: ['#e63946', '#f9c74f', '#90be6d', '#4d96ff', '#f3722c'][i % 5] });
            const palco = criarPalcoPano({
                pag: 15,
                inicio: { cx: 2370, cy: 512, z: 1 },
                panos: { pano: 'p15-pano.webp' },
                quadros: { ciranda: ['camadas/p15-ciranda-q1.webp', 'camadas/p15-ciranda-q2.webp', 'camadas/p15-ciranda-q3.webp', 'camadas/p15-ciranda-q2.webp'] },
                reserva: 'p15-real.webp',
                vivo: true,
                legendaInicial: '🎶 Quando Nenhum Muro Fica Fechado!',
                caixas: [
                    { x: 640, y: 280, w: 300, h: 460 },   // CANÇÃO (Cauã cantando)
                    { x: 1970, y: 500, w: 800, h: 460 },  // CIRANDA
                    { x: 1050, y: 420, w: 880, h: 420 }   // JUSTIÇA (a mesa cheia)
                ],
                passos: {
                    palmas: { som: 'p15-festa-ciranda', legenda: '🎶 O Povo Inteiro Canta Junto', ocupado: 8.2,
                        trilha: [{ t: 2.5, cx: 760, cy: 520, z: 1.6 }, { t: 5, cx: 760, cy: 520, z: 1.6 }, { t: 8, cx: 2370, cy: 560, z: 1.2 }] },
                    pendurou: { legenda: '🎺 A Corneta Fica no Portão Aberto', ocupado: 13.2,
                        trilha: [{ t: 3, cx: 260, cy: 520, z: 1.7 }, { t: 5, cx: 260, cy: 520, z: 1.7 }, { t: 7, cx: 2000, cy: 560, z: 1.6 },
                            { t: 10, cx: 2750, cy: 520, z: 1.6 }, { t: 13, cx: 2370, cy: 600, z: 1.4 }] },
                    misturada: { som: 'p5-aplausos-povo', legenda: '👑 A Rainha Dança Misturada ao Povo', ocupado: 9.2,
                        trilha: [{ t: 3, cx: 1750, cy: 560, z: 1.6 }, { t: 4.5, cx: 1750, cy: 560, z: 1.6 }, { t: 7, cx: 2150, cy: 520, z: 1.9 }, { t: 9, cx: 2150, cy: 520, z: 1.9 }] },
                    subiu: { legenda: '☁️ A Canção Subiu Até as Nuvens!', ocupado: 9,
                        trilha: [{ t: 3, cx: 2370, cy: 512, z: 1 }, { t: 7, cx: 2370, cy: 330, z: 1.5 }] }
                },
                cena: (ctx, v, st) => {
                    const t = reduzido() ? 0 : st.relogio;
                    desenharPanoVista(ctx, st.panos.pano, v, 1);
                    desenharSprite(ctx, quadroDoCiclo(st.quadros.ciranda, t, 4), v, 2370, 930, 430);
                    if (reduzido() || st.marcas.subiu === undefined) return;
                    const s = v.s, ts = st.relogio - st.marcas.subiu;
                    confete.forEach((c) => {
                        const u = ((ts * 0.12 + c.fase) % 1);
                        const x = c.x + Math.sin(ts * 1.7 + c.fase * 20) * 30, y = 80 + u * 700;
                        ctx.save();
                        ctx.globalAlpha = Math.min(1, ts / 1.5) * 0.9;
                        ctx.fillStyle = c.cor;
                        ctx.translate((x - v.sx) * s, (y - v.sy) * s);
                        ctx.rotate(ts * 3 + c.fase * 6);
                        ctx.fillRect(-7 * s, -4 * s, 14 * s, 8 * s);
                        ctx.restore();
                    });
                }
            });
            const todos = ['palmas', 'pendurou', 'misturada', 'subiu'];
            return {
                html: palco.html,
                extraAbaixo: () => `<div class="rh6-barra-acao"><button type="button" id="rh6-btn-p15" class="rh6-btn-acao" data-rh6-acao="p15-alternar">💃 Dançar na Grande Festa do Povo!</button></div>`,
                alternar: () => palco.passear(todos),
                acao: palco.acao,
                reiniciar: palco.reiniciar,
                conectar: palco.conectar
            };
        })();
