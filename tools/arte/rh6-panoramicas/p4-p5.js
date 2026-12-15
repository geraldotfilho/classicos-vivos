        /* ---- Pág. 4 (Cap. 75): o rei encapuzado sobe a colina no meio do povo ---- */
        const P4 = (() => {
            // Caminho dos pés do rei no mundo (x, y dos pés, altura h do sprite: aumenta no primeiro plano e encolhe colina acima)
            const CAMINHO = [
                { x: 710, y: 865, h: 580 },
                { x: 1320, y: 950, h: 650 },
                { x: 2070, y: 850, h: 610 },
                { x: 2440, y: 790, h: 510 },
                { x: 2860, y: 655, h: 395 },
                { x: 3240, y: 530, h: 280 },
                { x: 3560, y: 425, h: 195 }
            ];
            const ANDAR = { ai: [0, 1 / 3, 6], escutou: [1 / 3, 2 / 3, 7], chegou: [2 / 3, 1, 6] }; // [de, até, segundos]
            const palco = criarPalcoPano({
                pag: 4,
                inicio: { cx: 720, cy: 560, z: 1.3 },
                panos: { pano: 'p4-pano.webp' },
                quadros: {
                    andar: ['camadas/p4-rei-q1.webp', 'camadas/p4-rei-q2.webp', 'camadas/p4-rei-q3.webp', 'camadas/p4-rei-q4.webp'],
                    recebe: ['camadas/p4-rei-recebe.webp'],
                    pao: ['camadas/p4-rei-pao-q1.webp', 'camadas/p4-rei-pao-q2.webp', 'camadas/p4-rei-pao-q3.webp', 'camadas/p4-rei-pao-q4.webp']
                },
                reserva: 'p4-real.webp',
                legendaInicial: '🥾 Pão Quentinho e Pano Verde na Subida da Colina',
                caixas: [
                    { x: 2900, y: 0, w: 1228, h: 520 },   // COLINA (o alto, com o portão)
                    { x: 250, y: 700, w: 1300, h: 324 },  // ESTRADA (o começo da subida)
                    { x: 1650, y: 240, w: 390, h: 560 }   // PANO (Dona Nina com o cesto)
                ],
                passos: {
                    ai: { som: 'p1-passos-escada', legenda: '🥾 Ai, Ai! Pedrinhas na Bota', ocupado: 6.2,
                        trilha: [{ t: 3, cx: 1320, cy: 600, z: 1.25 }, { t: 6, cx: 1950, cy: 540, z: 1.3 }] },
                    quentinho: { legenda: '🍞 Pão Quentinho e Pano Verde', ocupado: 2.6,
                        trilha: [{ t: 2, cx: 1960, cy: 530, z: 1.32 }] },
                    escutou: { som: 'p9-murmurio-salao', legenda: '👂 O Rei Escuta o Povo', ocupado: 7.2,
                        trilha: [{ t: 3.5, cx: 2420, cy: 520, z: 1.35 }, { t: 7, cx: 2860, cy: 480, z: 1.45 }] },
                    chegou: { legenda: '🚪 Diante do Portão Fechado', ocupado: 6.2,
                        trilha: [{ t: 3, cx: 3260, cy: 430, z: 1.55 }, { t: 6, cx: 3550, cy: 380, z: 1.6 }] }
                },
                cena: (ctx, v, st) => {
                    desenharPanoVista(ctx, st.panos.pano, v, 1);
                    // onde o rei está: o último passo de caminhada marcado manda
                    let u = st.marcas.quentinho !== undefined ? 1 / 3 : 0, andando = false;
                    ['ai', 'escutou', 'chegou'].forEach((id) => {
                        if (st.marcas[id] === undefined) return;
                        const [de, ate, dur] = ANDAR[id];
                        const f = limitar((st.relogio - st.marcas[id]) / dur, 0, 1);
                        u = de + (ate - de) * f;
                        andando = f > 0 && f < 1;
                    });
                    const p = pontoNoCaminho(CAMINHO, u);
                    const temPao = st.marcas.quentinho !== undefined;
                    const recebendo = temPao && st.relogio - st.marcas.quentinho < 2.5;
                    const lista = recebendo ? st.quadros.recebe : (temPao ? st.quadros.pao : st.quadros.andar);
                    const im = andando ? quadroDoCiclo(lista, st.relogio, 6) : quadroDoCiclo(lista, 0);
                    desenharSprite(ctx, im, v, p.x, p.y, p.h, 1, recebendo);
                }
            });
            return {
                html: palco.html,
                extraAbaixo: () => `<div class="rh6-barra-acao"><button type="button" id="rh6-btn-p4" class="rh6-btn-acao" data-rh6-acao="p4-passear">🥾 Subir a colina com o povo</button></div>`,
                passear: () => palco.passear(['ai', 'quentinho', 'escutou', 'chegou']),
                acao: palco.acao,
                reiniciar: palco.reiniciar,
                conectar: palco.conectar
            };
        })();

        /* ---- Pág. 5 (Cap. 76): três panorâmicas travadas; cada uma aparece por círculos que crescem ---- */
        const P5 = (() => {
            const palco = criarPalcoPano({
                pag: 5,
                inicio: { cx: 650, cy: 420, z: 1.6 },
                panos: { antes: 'p5-pano-antes.webp', capuz: 'p5-pano-capuz.webp', fim: 'p5-pano.webp' },
                reserva: 'p5-real.webp',
                legendaInicial: '🧱 Portão Fechado: O Encapuzado Sobe no Caixote',
                caixas: [
                    { x: 380, y: 80, w: 440, h: 420 },    // MURO (o Xerife no muro)
                    { x: 1480, y: 270, w: 340, h: 680 },  // SILÊNCIO (o rei no caixote)
                    { x: 2260, y: 380, w: 780, h: 560 }   // ABRAÇO
                ],
                passos: {
                    puxou: { som: 'p5-susto-multidao', legenda: '👑 O Capuz Cai: É o Rei Ricardo!', ocupado: 6.2,
                        trilha: [{ t: 2.5, cx: 1620, cy: 560, z: 1.6 }, { t: 4, cx: 1620, cy: 560, z: 1.6 }, { t: 6, cx: 800, cy: 360, z: 1.3 }] },
                    rreeec: { som: 'p5-portao-ferro', legenda: '🚪 O Portão Se Abre por Dentro!', ocupado: 3.5,
                        trilha: [{ t: 2, cx: 2340, cy: 480, z: 1.4 }] },
                    tlim: { som: 'p3-chave-grade', legenda: '🫂 O Bando Verde Está Livre!', ocupado: 7.2,
                        trilha: [{ t: 3, cx: 3600, cy: 560, z: 1.5 }, { t: 4, cx: 3600, cy: 560, z: 1.5 }, { t: 7, cx: 2660, cy: 520, z: 1.35 }] }
                },
                cena: (ctx, v, st) => {
                    desenharPanoVista(ctx, st.panos.antes, v, 1);
                    revelarPano(ctx, st.buffer(), st.panos.capuz, v, [
                        { x: 1580, y: 560, r: 520, u: progresso(st, 'puxou', 2.0, 1.4) },
                        { x: 560, y: 220, r: 420, u: progresso(st, 'puxou', 4.5, 1.2) }
                    ]);
                    revelarPano(ctx, st.buffer(), st.panos.fim, v, [
                        { x: 2560, y: 520, r: 800, u: progresso(st, 'rreeec', 1.5, 1.8) },
                        { x: 3580, y: 540, r: 960, u: progresso(st, 'tlim', 3.0, 1.4) },
                        { x: 2640, y: 600, r: 820, u: progresso(st, 'tlim', 5.0, 1.4) }
                    ]);
                }
            });
            const ordem = [['puxou'], ['rreeec', 'tlim']];
            let proximo = 0;
            return {
                html: palco.html,
                extraAbaixo: () => `<div class="rh6-barra-acao"><button type="button" id="rh6-btn-p5" class="rh6-btn-acao" data-rh6-acao="p5-avancar">👑 Tirar o capuz e abrir o portão</button></div>`,
                avancar: () => {
                    if (proximo >= ordem.length) { palco.reiniciar(); proximo = 0; return; }
                    palco.passear(ordem[proximo]);
                    proximo += 1;
                },
                acao: palco.acao,
                reiniciar: () => { proximo = 0; palco.reiniciar(); },
                conectar: palco.conectar
            };
        })();

