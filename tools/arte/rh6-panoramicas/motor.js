        /* ---- Palcos panorâmicos com câmera (Caps. 72, 75, 76, 83, 85 e 86) ----
           Mundo = a panorâmica inteira em pixels (4128 × 1024). Câmera = { cx, cy, z }: o centro da vista no mundo
           e o zoom (z = 1: a altura toda da panorâmica cabe na cena). Tudo num <canvas> só (AGENTS.md §2.1):
           panorâmica em 2 pedaços (limite de textura 4096 dos tablets), laço único parado com a página escondida,
           prefers-reduced-motion corta para o enquadramento final em vez de viajar. */
        const PANO = { W: 4128, H: 1024 };
        function carregarPano(src, aoPronto) {
            const alvo = { pedacos: null, w: PANO.W, h: PANO.H };
            if (typeof Image === 'undefined' || typeof document === 'undefined') return alvo;
            const im = new Image();
            im.decoding = 'async';
            im.onload = () => {
                const w = im.naturalWidth, h = im.naturalHeight, meio = Math.ceil(w / 2);
                alvo.pedacos = [0, meio].map((x) => {
                    const lw = Math.min(meio, w - x);
                    const c = document.createElement('canvas');
                    c.width = lw; c.height = h;
                    c.getContext('2d').drawImage(im, x, 0, lw, h, 0, 0, lw, h);
                    return { c, x };
                });
                alvo.w = w; alvo.h = h;
                if (aoPronto) aoPronto();
            };
            im.src = `./imagens/parte-6/${src}`;
            return alvo;
        }
        function carregarQuadros(lista, aoPronto) {
            if (typeof Image === 'undefined') return [];
            return lista.map((src) => {
                const im = new Image();
                im.decoding = 'async';
                im.onload = aoPronto;
                im.src = `./imagens/parte-6/${src}`;
                return im;
            });
        }
        function vistaDaCamera(cam, cw, ch) {
            const s = Math.max((ch / PANO.H) * Math.max(1, cam.z), cw / PANO.W);
            const vw = Math.min(PANO.W, cw / s), vh = Math.min(PANO.H, ch / s);
            return { s, vw, vh, sx: limitar(cam.cx - vw / 2, 0, PANO.W - vw), sy: limitar(cam.cy - vh / 2, 0, PANO.H - vh) };
        }
        function desenharPanoVista(ctx, pano, v, alfa = 1) {
            if (!pano || !pano.pedacos || alfa <= 0.002) return false;
            ctx.save();
            ctx.globalAlpha = alfa;
            pano.pedacos.forEach((p) => {
                const x0 = Math.max(v.sx, p.x), x1 = Math.min(v.sx + v.vw, p.x + p.c.width);
                if (x1 <= x0) return;
                const dx = (x0 - v.sx) * v.s, dw = (x1 - x0) * v.s;
                // clipa ao pedaço para que source-in (revelarPano) não apague a máscara do outro pedaço
                ctx.save();
                ctx.beginPath();
                ctx.rect(Math.floor(dx), 0, Math.ceil(dw) + 1, v.vh * v.s);
                ctx.clip();
                // 1 px de sobra na emenda dos pedaços para não abrir uma linha fina
                ctx.drawImage(p.c, x0 - p.x, v.sy, x1 - x0, v.vh, Math.floor(dx), 0, Math.ceil(dw) + 1, v.vh * v.s);
                ctx.restore();
            });
            ctx.restore();
            return true;
        }
        // Sprite recortado (camadas/*.webp): x = centro e yBase = pés, no mundo; hMundo = altura no mundo
        function desenharSprite(ctx, im, v, x, yBase, hMundo, alfa = 1, espelhar = false) {
            if (!im || !im.complete || !im.naturalWidth || alfa <= 0.002) return;
            const h = hMundo * v.s, w = h * im.naturalWidth / im.naturalHeight;
            const dx = (x - v.sx) * v.s - w / 2, dy = (yBase - v.sy) * v.s - h;
            if (dx > ctx.canvas.width || dx + w < 0 || dy > ctx.canvas.height || dy + h < 0) return;
            ctx.save();
            ctx.globalAlpha = alfa;
            if (espelhar) { ctx.translate(dx + w, dy); ctx.scale(-1, 1); ctx.drawImage(im, 0, 0, w, h); }
            else ctx.drawImage(im, dx, dy, w, h);
            ctx.restore();
        }
        // Stop-motion de papel: troca seca de quadro (a lista já vem na ordem de exibição, ex.: q1, q2, q3, q2)
        function quadroDoCiclo(quadros, t, porSegundo = 6) {
            const prontos = (quadros || []).filter((im) => im && im.complete && im.naturalWidth);
            if (!prontos.length) return null;
            if (reduzido()) return prontos[0];
            return prontos[Math.floor(Math.max(0, t) * porSegundo) % prontos.length];
        }
        // Câmera ao longo de uma trilha [{ t, cx, cy, z }] (t em segundos desde o início do passo)
        function cameraNoTempo(trilha, t) {
            if (t <= trilha[0].t) return { cx: trilha[0].cx, cy: trilha[0].cy, z: trilha[0].z };
            for (let i = 1; i < trilha.length; i++) {
                const a = trilha[i - 1], b = trilha[i];
                if (t < b.t) {
                    const u = suave((t - a.t) / Math.max(0.001, b.t - a.t));
                    return { cx: a.cx + (b.cx - a.cx) * u, cy: a.cy + (b.cy - a.cy) * u, z: a.z + (b.z - a.z) * u };
                }
            }
            const f = trilha[trilha.length - 1];
            return { cx: f.cx, cy: f.cy, z: f.z };
        }
        // Ponto num caminho de pés [{ x, y, h }] com u ∈ [0, 1] (a altura h encolhe colina acima)
        function pontoNoCaminho(cam, u) {
            const n = cam.length - 1, k = limitar(u, 0, 1) * n, i = Math.min(n - 1, Math.floor(k)), f = k - i;
            const a = cam[i], b = cam[i + 1];
            return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f, h: a.h + (b.h - a.h) * f };
        }
        // Revela a panorâmica "depois" só dentro de círculos suaves que crescem (técnica do antigo RH6.P12):
        // circulos = [{ x, y, r, u }] no mundo, u ∈ [0, 1]
        function revelarPano(ctx, b, panoNovo, v, circulos) {
            const ativos = circulos.filter((c) => c.u > 0.01);
            if (!b || !ativos.length || !panoNovo || !panoNovo.pedacos) return;
            const w = ctx.canvas.width, h = ctx.canvas.height;
            if (b.canvas.width !== w || b.canvas.height !== h) { b.canvas.width = w; b.canvas.height = h; }
            b.clearRect(0, 0, w, h);
            b.globalCompositeOperation = 'source-over';
            ativos.forEach((c) => {
                const px = (c.x - v.sx) * v.s, py = (c.y - v.sy) * v.s, rr = Math.max(1, c.r * v.s * c.u);
                const gr = b.createRadialGradient(px, py, rr * 0.55, px, py, rr);
                gr.addColorStop(0, 'rgba(0,0,0,1)');
                gr.addColorStop(1, 'rgba(0,0,0,0)');
                b.fillStyle = gr;
                b.beginPath(); b.arc(px, py, rr, 0, Math.PI * 2); b.fill();
            });
            b.globalCompositeOperation = 'source-in';
            desenharPanoVista(b, panoNovo, v, 1);
            b.globalCompositeOperation = 'source-over';
            ctx.drawImage(b.canvas, 0, 0);
        }
        // Quanto um passo já andou: 0 antes de começar, 1 depois de dur segundos (marca -1e9 = já feito)
        function progresso(st, passo, atraso = 0, dur = 1.2) {
            const m = st.marcas[passo];
            if (m === undefined) return 0;
            return suave((st.relogio - m - atraso) / Math.max(0.001, dur));
        }

        /* Fábrica de palco panorâmico. cfg:
           - pag: número da página; inicio: { cx, cy, z } (enquadramento de abertura)
           - panos: { nome: 'arquivo.webp' } (o primeiro é a referência); quadros: { nome: ['camadas/x-q1.webp', ...] }
           - reserva: imagem 16:9 desenhada enquanto a panorâmica não carregou (ex.: 'p14-real.webp')
           - caixas: [{ x, y, w, h }] dos hotspots no mundo, na ordem de cena.hotspots (null: escondido),
             ou uma função (st) => lista; hotspotsTela(st) (opcional) devolve 'original' (posições do LIVRO),
             uma lista em % da tela, ou undefined (usa as caixas no mundo)
           - passos: { id: { trilha: [{ t, cx, cy, z }], som?, legenda?, ocupado? } }
           - cena(ctx, v, st): desenha panorâmicas, sprites e efeitos com a vista v
           - vivo: true → o laço roda sempre que a página está visível (sprites que não param, como na festa)
           - legendaInicial, fundo */
        function criarPalcoPano(cfg) {
            const st = { cam: { ...cfg.inicio }, relogio: 0, tPasso: 0, ultimo: 0, raf: 0, trilha: null, fila: [],
                ocupadoAte: 0, panos: null, quadros: null, reserva: null, buf: null, obs: false, ativo: false, marcas: {} };
            function carregar() {
                if (st.panos) return;
                st.panos = {};
                Object.entries(cfg.panos).forEach(([k, src]) => { st.panos[k] = carregarPano(src, desenhar); });
                st.quadros = {};
                Object.entries(cfg.quadros || {}).forEach(([k, lista]) => { st.quadros[k] = carregarQuadros(lista, desenhar); });
                if (cfg.reserva) st.reserva = carregarImagens({ r: cfg.reserva }, desenhar).r;
            }
            st.buffer = () => {
                if (!st.buf && typeof document !== 'undefined') st.buf = document.createElement('canvas').getContext('2d');
                return st.buf;
            };
            function atualizarHotspots(v, w, h) {
                const sec = document.getElementById(`page-${cfg.pag}`);
                if (!sec) return;
                const tela = cfg.hotspotsTela ? cfg.hotspotsTela(st) : undefined;
                const caixas = typeof cfg.caixas === 'function' ? cfg.caixas(st) : cfg.caixas;
                sec.querySelectorAll('.scene-hotspot[data-hotspot]').forEach((el) => {
                    const k = Number(el.dataset.hotspot);
                    if (tela === 'original') { el.style.display = ''; return; }
                    if (tela) {
                        const p = tela[k];
                        if (!p) { el.style.display = 'none'; return; }
                        el.style.display = '';
                        el.style.left = p.x + '%'; el.style.top = p.y + '%'; el.style.width = p.w + '%'; el.style.height = p.h + '%';
                        return;
                    }
                    const c = caixas && caixas[k];
                    if (!c) { el.style.display = 'none'; return; }
                    const x0 = Math.max(0, (c.x - v.sx) * v.s), y0 = Math.max(0, (c.y - v.sy) * v.s);
                    const x1 = Math.min(w, (c.x + c.w - v.sx) * v.s), y1 = Math.min(h, (c.y + c.h - v.sy) * v.s);
                    if ((x1 - x0) / w < 0.04 || (y1 - y0) / h < 0.04) { el.style.display = 'none'; return; }
                    el.style.display = '';
                    el.style.left = ((x0 / w) * 100).toFixed(2) + '%';
                    el.style.top = ((y0 / h) * 100).toFixed(2) + '%';
                    el.style.width = (((x1 - x0) / w) * 100).toFixed(2) + '%';
                    el.style.height = (((y1 - y0) / h) * 100).toFixed(2) + '%';
                });
            }
            function desenhar() {
                if (typeof document === 'undefined') return;
                const palco = document.getElementById(`rh6-palco-${cfg.pag}`);
                const cv = document.getElementById(`rh6-canvas-${cfg.pag}`);
                const m = medirCanvas(palco, cv);
                if (!m) return;
                carregar();
                const { ctx, w, h } = m;
                ctx.fillStyle = cfg.fundo || '#e5cf9d';
                ctx.fillRect(0, 0, w, h);
                const ref = st.panos[Object.keys(cfg.panos)[0]];
                if (!ref || !ref.pedacos) { if (st.reserva) desenharCover(ctx, st.reserva, w, h, 1); return; }
                const v = vistaDaCamera(st.cam, w, h);
                cfg.cena(ctx, v, st);
                atualizarHotspots(v, w, h);
            }
            function precisaDeLaco() {
                return !reduzido() && paginaVisivel(cfg.pag) && (st.trilha || st.relogio < st.ocupadoAte || cfg.vivo);
            }
            function laco(agora) {
                if (!paginaVisivel(cfg.pag)) { st.raf = 0; return; }
                const dt = Math.min(0.05, Math.max(0, (agora - st.ultimo) / 1000));
                st.ultimo = agora;
                st.relogio += dt;
                if (st.trilha) {
                    st.tPasso += dt;
                    st.cam = cameraNoTempo(st.trilha, st.tPasso);
                    if (st.tPasso >= st.trilha[st.trilha.length - 1].t) {
                        st.trilha = null;
                        if (st.fila.length) tocarPasso(st.fila.shift(), {});
                    }
                }
                desenhar();
                st.raf = precisaDeLaco() ? requestAnimationFrame(laco) : 0;
            }
            function ligarLaco() {
                if (st.raf || !precisaDeLaco()) return;
                st.ultimo = performance.now();
                st.raf = requestAnimationFrame(laco);
            }
            function tocarPasso(id, ctx) {
                const p = cfg.passos[id];
                if (!p) return;
                carregar();
                st.ativo = true;
                const corta = !!(ctx && ctx.instantaneo) || reduzido();
                st.marcas[id] = corta ? -1e9 : st.relogio;
                st.ocupadoAte = corta ? 0 : st.relogio + (p.ocupado || 0);
                if (p.legenda) definirLegenda(cfg.pag, p.legenda);
                if (p.som && !(ctx && ctx.instantaneo)) tocarEfeito(p.som);
                if (corta) {
                    const f = p.trilha[p.trilha.length - 1];
                    st.cam = { cx: f.cx, cy: f.cy, z: f.z };
                    st.trilha = null;
                    desenhar();
                    return;
                }
                st.trilha = [{ t: 0, cx: st.cam.cx, cy: st.cam.cy, z: st.cam.z }, ...p.trilha];
                st.tPasso = 0;
                ligarLaco();
            }
            function passear(ids) {
                if (reduzido()) {
                    ids.forEach((id, i) => tocarPasso(id, { instantaneo: i < ids.length - 1 }));
                    return;
                }
                st.fila = ids.slice(1);
                tocarPasso(ids[0], {});
            }
            function reiniciar() {
                if (st.raf && typeof cancelAnimationFrame !== 'undefined') cancelAnimationFrame(st.raf);
                st.raf = 0;
                st.fila = []; st.trilha = null; st.ativo = false; st.marcas = {}; st.relogio = 0; st.ocupadoAte = 0;
                st.cam = { ...cfg.inicio };
                if (cfg.legendaInicial) definirLegenda(cfg.pag, cfg.legendaInicial);
                desenhar();
            }
            function conectar() {
                if (typeof document === 'undefined' || st.obs) return;
                const palco = document.getElementById(`rh6-palco-${cfg.pag}`);
                const sec = document.getElementById(`page-${cfg.pag}`);
                if (!palco || !sec) return;
                st.obs = true;
                if (typeof ResizeObserver !== 'undefined') new ResizeObserver(() => { if (paginaVisivel(cfg.pag)) desenhar(); }).observe(palco);
                if (typeof MutationObserver !== 'undefined') new MutationObserver(() => {
                    if (paginaVisivel(cfg.pag)) { desenhar(); ligarLaco(); }
                    else if (st.raf) { cancelAnimationFrame(st.raf); st.raf = 0; }
                }).observe(sec, { attributes: true, attributeFilter: ['class'] });
                if (typeof document !== 'undefined') document.addEventListener('visibilitychange', () => {
                    if (paginaVisivel(cfg.pag)) ligarLaco();
                });
                if (paginaVisivel(cfg.pag)) { desenhar(); ligarLaco(); }
            }
            return {
                st,
                html: () => `<div id="rh6-palco-${cfg.pag}" class="rh6-canvas-palco" aria-hidden="true"><canvas id="rh6-canvas-${cfg.pag}" class="rh6-canvas"></canvas></div>`,
                tocarPasso, passear, reiniciar, conectar, desenhar,
                acao: (api, ctx) => tocarPasso(ctx && ctx.ponto ? ctx.ponto.passo : null, ctx || {})
            };
        }
