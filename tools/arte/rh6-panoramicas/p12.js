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
                    { x: 1160, y: 470, w: 410, h: 310 },  // CUIDADO (casa de cura e poço)
                    { x: 510, y: 395, w: 560, h: 400 },   // ESCOLA
                    { x: 1690, y: 115, w: 520, h: 270 }   // CELEIRO
                ],
                passos: {
                    moedinha: { som: 'p12-mutirao-vila', legenda: '🪙 Cada Moedinha Volta Como Cuidado', ocupado: 3.2,
                        trilha: [{ t: 3, cx: 2048, cy: 512, z: 1 }] },
                    bandeirinhas: { legenda: '🏫 Escola de Portas Largas e Casa de Cura', ocupado: 4.8,
                        trilha: [{ t: 2, cx: 805, cy: 600, z: 1.5 }, { t: 4.5, cx: 1380, cy: 630, z: 1.5 }] },
                    sequinho: { legenda: '🌾 O Celeiro no Alto do Morro Seco', ocupado: 3.5,
                        trilha: [{ t: 2.5, cx: 1990, cy: 340, z: 1.5 }] },
                    pulos: { legenda: '🌉 Três Pulos na Ponte Nova!', ocupado: 7.2,
                        trilha: [{ t: 2.5, cx: 2980, cy: 620, z: 1.4 }, { t: 5.2, cx: 2980, cy: 620, z: 1.4 }, { t: 7, cx: 2600, cy: 512, z: 1 }] }
                },
                cena: (ctx, v, st) => {
                    desenharPanoVista(ctx, st.panos.antes, v, 1);
                    revelarPano(ctx, st.buffer(), st.panos.depois, v, [
                        { x: 805, y: 685, r: 490, u: progresso(st, 'bandeirinhas', 1.6, 1.4) },
                        { x: 1380, y: 665, r: 410, u: progresso(st, 'bandeirinhas', 3.2, 1.4) },
                        { x: 1990, y: 280, r: 630, u: progresso(st, 'sequinho', 2.0, 1.4) },
                        { x: 3090, y: 700, r: 420, u: progresso(st, 'pulos', 2.0, 1.2) },
                        { x: 2715, y: 455, r: 280, u: progresso(st, 'pulos', 2.5, 1.2) }
                    ]);
                    // mutirão: começa a andar na "moedinha" e segue pelo caminho de terra vazio da frente até a entrada da ponte
                    if (st.marcas.moedinha !== undefined) {
                        const tAndar = reduzido() ? 1e9 : st.relogio - st.marcas.moedinha;
                        const u = limitar(Math.max(0, tAndar) / 15, 0, 1);
                        const p = pontoNoCaminho([
                            { x: 950, y: 920, h: 225 },
                            { x: 1480, y: 860, h: 215 },
                            { x: 2020, y: 865, h: 210 },
                            { x: 2520, y: 895, h: 215 }
                        ], u);
                        const parado = u >= 1 || reduzido();
                        desenharSprite(ctx, quadroDoCiclo(st.quadros.mutirao, parado ? 0 : tAndar, 6), v, p.x, p.y, p.h);
                    }
                    // João: três pulos na ponte nova (q1 agachado, q2 no ar), 3 quadros por segundo por 2 segundos
                    if (st.marcas.pulos !== undefined) {
                        const tp = st.relogio - st.marcas.pulos - 3.0;
                        const alfaJoao = reduzido() ? 1 : progresso(st, 'pulos', 2.5, 0.45);
                        const pulando = tp > 0 && tp < 2 && !reduzido();
                        desenharSprite(ctx, quadroDoCiclo(st.quadros.joao, pulando ? tp : 0, 3), v, 3100, 755, 260, alfaJoao);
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

