        /* ---- Pág. 12 (Cap. 83): as aldeias antes e depois do mutirão, com o povo carregando tábuas ---- */
        const P12 = (() => {
            const palco = criarPalcoPano({
                pag: 12,
                inicio: { cx: 1000, cy: 512, z: 1 },
                panos: { antes: 'p12-pano-antes.webp', depois: 'p12-pano.webp' },
                quadros: {
                    mutirao: ['camadas/p12-mutirao-q1.webp', 'camadas/p12-mutirao-q2.webp', 'camadas/p12-mutirao-q3.webp', 'camadas/p12-mutirao-q2.webp'],
                    joao: ['camadas/p12-joao-q1.webp', 'camadas/p12-joao-q2.webp']
                },
                reserva: 'p12-real.webp',
                legendaInicial: '🌾 As Aldeias Antes do Mutirão',
                caixas: [
                    { x: 1050, y: 380, w: 500, h: 420 },  // CUIDADO (casa de cura e poço)
                    { x: 320, y: 380, w: 380, h: 400 },   // ESCOLA
                    { x: 1900, y: 120, w: 500, h: 380 }   // CELEIRO
                ],
                passos: {
                    moedinha: { som: 'p12-mutirao-vila', legenda: '🪙 Cada Moedinha Volta Como Cuidado', ocupado: 3.2,
                        trilha: [{ t: 3, cx: 2064, cy: 512, z: 1 }] },
                    bandeirinhas: { legenda: '🏫 Escola de Portas Largas e Casa de Cura', ocupado: 4.8,
                        trilha: [{ t: 2, cx: 500, cy: 560, z: 1.6 }, { t: 4.5, cx: 1300, cy: 580, z: 1.5 }] },
                    sequinho: { legenda: '🌾 O Celeiro no Alto do Morro Seco', ocupado: 3.5,
                        trilha: [{ t: 2.5, cx: 2150, cy: 360, z: 1.6 }] },
                    pulos: { legenda: '🌉 Três Pulos na Ponte Nova!', ocupado: 7.2,
                        trilha: [{ t: 2.5, cx: 3100, cy: 700, z: 1.5 }, { t: 5.2, cx: 3100, cy: 700, z: 1.5 }, { t: 7, cx: 2064, cy: 512, z: 1 }] }
                },
                cena: (ctx, v, st) => {
                    desenharPanoVista(ctx, st.panos.antes, v, 1);
                    revelarPano(ctx, st.buffer(), st.panos.depois, v, [
                        { x: 500, y: 560, r: 380, u: progresso(st, 'bandeirinhas', 1.6, 1.4) },
                        { x: 1300, y: 600, r: 400, u: progresso(st, 'bandeirinhas', 3.2, 1.4) },
                        { x: 2150, y: 330, r: 450, u: progresso(st, 'sequinho', 2.0, 1.4) },
                        { x: 2970, y: 760, r: 320, u: progresso(st, 'pulos', 2.0, 1.2) },
                        { x: 3300, y: 720, r: 320, u: progresso(st, 'pulos', 2.6, 1.2) }
                    ]);
                    // mutirão: começa a andar na "moedinha" e segue pela trilha da frente até a ponte
                    if (st.marcas.moedinha !== undefined) {
                        const tAndar = reduzido() ? 1e9 : st.relogio - st.marcas.moedinha;
                        const x = Math.min(3000, 300 + 110 * Math.max(0, tAndar));
                        const parado = x >= 3000 || reduzido();
                        desenharSprite(ctx, quadroDoCiclo(st.quadros.mutirao, parado ? 0 : tAndar, 6), v, x, 990, 360);
                    }
                    // João: três pulos na ponte nova (q1 agachado, q2 no ar), 3 quadros por segundo por 2 segundos
                    if (st.marcas.pulos !== undefined) {
                        const tp = st.relogio - st.marcas.pulos - 3.0;
                        const pulando = tp > 0 && tp < 2 && !reduzido();
                        desenharSprite(ctx, quadroDoCiclo(st.quadros.joao, pulando ? tp : 0, 3), v, 2970, 780, 330);
                    }
                }
            });
            return {
                html: palco.html,
                extraAbaixo: () => `<div class="rh6-barra-acao"><button type="button" id="rh6-btn-p12" class="rh6-btn-acao" data-rh6-acao="p12-alternar">🏗️ Ver o mutirão das aldeias</button></div>`,
                alternar: () => palco.passear(['moedinha', 'bandeirinhas', 'sequinho', 'pulos']),
                acao: palco.acao,
                reiniciar: palco.reiniciar,
                conectar: palco.conectar
            };
        })();

