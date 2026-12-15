        /* ---- Pág. 1 (Cap. 72): da colina ao salão em uma viagem só ----
           Reaproveita a panorâmica da Parte 5 (copiada para parte-6/p1-pano.webp e p1-amanhecer.webp). */
        const P1 = (() => {
            let palco = null;
            palco = criarPalcoPano({
                pag: 1,
                inicio: { cx: 1950, cy: 560, z: 1 },
                panos: { pano: 'p1-pano.webp' },
                reserva: 'p1-amanhecer.webp',
                legendaInicial: '🛡️ As Lanças Ficam de Pé Diante do Povo',
                passos: {
                    tum: {
                        som: 'p1-passos-escada',
                        legenda: '🏃 O Xerife Sobe Correndo ao Salão!',
                        ocupado: 4.6,
                        trilha: [
                            { t: 0.8, cx: 1950, cy: 560, z: 1 },
                            { t: 2.4, cx: 3030, cy: 300, z: 1.8 },
                            { t: 3.6, cx: 3780, cy: 560, z: 1.6 }
                        ]
                    }
                },
                // Abertura: a imagem do amanhecer (16:9) com MULTIDÃO e LANÇAS; no fim, a p1-real com os hotspots originais
                hotspotsTela: (st) => {
                    if (st.marcas.tum === undefined) return [{ x: 1, y: 22, w: 30, h: 62 }, { x: 66, y: 36, w: 31, h: 52 }, null];
                    return progresso(st, 'tum', 3.6, 0.8) >= 1 ? 'original' : [null, null, null];
                },
                cena: (ctx, v, st) => {
                    const w = ctx.canvas.width, h = ctx.canvas.height;
                    const a = progresso(st, 'tum', 0, 0.8);
                    const b = progresso(st, 'tum', 3.6, 0.8);
                    if (!st.extra) st.extra = carregarImagens({ amanhecer: 'p1-amanhecer.webp', real: 'p1-real.webp' }, () => palco.desenhar());
                    if (b < 1) {
                        desenharPanoVista(ctx, st.panos.pano, v, 1);
                        // a panorâmica da Parte 5 é de madrugada: um véu dourado de sol da manhã por cima
                        ctx.save();
                        ctx.globalAlpha = 0.16;
                        ctx.fillStyle = '#ffc861';
                        ctx.fillRect(0, 0, w, h);
                        ctx.restore();
                        if (a < 1) desenharCover(ctx, st.extra.amanhecer, w, h, 1 - a);
                    }
                    if (b > 0) desenharCover(ctx, st.extra.real, w, h, b);
                }
            });
            return {
                html: palco.html,
                acao: palco.acao,
                reiniciar: palco.reiniciar,
                conectar: palco.conectar
            };
        })();

