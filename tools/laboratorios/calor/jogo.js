// Laboratório 4 — Está quente, está frio. Um verbo só: encostar e esperar. O calor passa da coisa mais quente para a mais fria, e o
// risquinho anda até empatar. No escuro, só com o termômetro, a criança acha a coisa mais quente do túnel: eles três.
// Ficha: FICHA.md. Testes: ?fase=encostar|pressa|palpite|escuro|descida|mao|mistura|esconder, ?q=0..4, ?rapido=1, ?medir=1
import { Tela, mancha, corAos } from './tela.js';
import { Voz, RAPIDO } from '../nucleo/voz.js';
import { FALAS } from './dados.js';
import { TUNEL, PELE, CHA, K, risco, graus, passo, fluxo, empatou, FOLGA, depois, NOITE, ar, mistura, tato, palpiteDeAxel, medida } from './calor.js';
import * as C from './cena.js';
import GRAVADAS from './voz/indice.json';

const $ = (id) => document.getElementById(id), q = new URLSearchParams(location.search);
const espera = (s) => new Promise(r => setTimeout(r, RAPIDO ? Math.min(50, s * 100) : s * 1000));
/* t: graus do termômetro; p: onde está a pontinha (px); vai: para onde voa; contato: o que ela toca; parados: o que já empatou; preso: a criança não mexe */
const estado = { fase: 'abrindo', t: TUNEL, p: [0, 0], vai: null, contato: null, faz: 0, parados: new Set(), medidas: [], preso: true, ferramenta: 'termo', azul: null, pondo: false, escuro: 0, achados: [], cedos: 0, coisas: [], pede: null, escolhe: false, esconde: false };
let tela, vez = 0, auto = null, toque = null, falaAtual = null, maoAte = null, falante = 'axel', relogio = 0;
let pulso = 0, faltou = null, faltouAte = 0, esc = 1, escAlvo = 1, giro = 0, quieto = 0, arrepio = 0, zoom = 1, tinta = null, veu = 0, tioPose = 'tio-espera', tioX = 0, axelPose = 'axel-fala', animado = false, folego = 0, tCaneca = null, livro = null;
const faiscas = new C.Faiscas(), mapa = new C.Mapa();

const sons = {}; for (const s of ['toc', 'tof', 'tlim', 'puf', 'tchibum']) { const a = new Audio(`./som/${s}.mp3`); a.preload = 'auto'; sons[s] = [a, a.cloneNode()]; }
const som = (s, v = 0.6) => { if (!Voz.ligada) return; const par = sons[s], a = par[0].paused ? par[0] : par[1]; a.volume = v; try { a.currentTime = 0; } catch { /* ainda carregando */ } a.play().catch(() => {}); };

/* ---------- Falas e cenas ---------- */
Voz.gravadas = GRAVADAS;
Voz.aoFalar = (_, texto) => { $('fala').hidden = false; $('texto').textContent = texto; const i = $('quem'); i.src = `./img/${falante}.webp`; i.alt = { tio: 'Meu tio', hans: 'Hans', axel: 'Axel' }[falante]; i.classList.remove('fala'); void i.offsetWidth; i.classList.add('fala'); };
async function dizer(f) { falaAtual = f; falante = f[0]; return Voz.falar(f[0] === 'hans' ? 'tio' : f[0], f[1]); }
const novaCena = () => { const c = ++vez; auto = null; mao(null); return () => c === vez; };
const falas = async (vivo, ...nomes) => { for (const n of nomes) { if (!vivo()) return false; await dizer(FALAS[n]); } return vivo(); };
const ate = async (f, vivo) => { while (!f()) { await espera(0.05); if (!vivo()) return false; } return vivo(); };
const calada = (vivo) => ate(() => RAPIDO || !Voz.falando, vivo);
const animar = (seg, f, vivo = () => true) => new Promise(fim => { const t0 = performance.now(), ms = RAPIDO ? 60 : seg * 1000, passo = () => { if (!vivo()) return fim(false); const u = Math.min(1, (performance.now() - t0) / ms); f(u * u * (3 - 2 * u)); u < 1 ? requestAnimationFrame(passo) : fim(true); }; passo(); });

/* ---------- Lugares ---------- */
const alcas = () => { try { return parent !== window && parent.document.body.classList.contains('barras-auto'); } catch { return false; } };
const U = () => tela.U, folga = () => alcas() ? 40 : 0;
const base = () => tela.h - folga() - 108 - 10 * U();          // a linha da frente do chão, acima da fala
const fundoChao = () => tela.h * (tela.emPe ? 0.56 : 0.5);     // onde o chão começa, lá atrás
const py = (fy) => fundoChao() + (base() - fundoChao()) * fy, fyDe = (y) => (y - fundoChao()) / (base() - fundoChao());
const lugar = (o) => [o.x * tela.w, py(o.y)];
const R = (p, d) => tela.emPe ? p : d;
const ALT = () => R(540, 450) * U();                            // altura dos bonecos em pé
const AXEL = () => [tela.w * R(0.19, 0.17), py(R(0.42, 0.76))], TIO = () => [tela.w * (tioPose === 'tio-mede' ? R(0.75, 0.82) : R(0.83, 0.84)), py(R(0.42, 0.76))];
/* O punho do meu tio, na pose de medir: segura a tábua do termômetro pelo meio */
const punho = () => { const [x, y] = TIO(), a = ALT() * 0.969, i = C.IMG['tio-mede'], l = a * (i ? i.naturalWidth / i.naturalHeight : 0.73); return [x - l * 0.43, y - a * 0.545 + 178 * U()]; };
const palma = () => { const [x, y] = AXEL(), a = ALT(); return [x + a * 0.6154 * 0.29, y - a * 0.505]; };
const achar = (nome) => estado.coisas.find(o => o.nome === nome);
/* longe: quem está no fundo do túnel aparece menor */
const UO = (o) => U() * (o.longe ? 0.72 + 0.28 * o.y : 1);
let refazer = null;   // a mesma cena para a outra posição do tablet
const por = (lista, longe = false) => { refazer = lista; estado.coisas = lista().map(([nome, x, y, t = TUNEL]) => ({ nome, x, y, t, luz: 0, longe })); };
const DIA = () => por(() => R([['cha', 0.22, 0.95, CHA], ['pedra', 0.5, 1], ['cantil', 0.78, 0.96]], [['cha', 0.33, 0.97, CHA], ['pedra', 0.5, 1], ['cantil', 0.67, 0.97]]));
const NOITE_EM = () => R([['tio', 0.27, 0.24], ['hans', 0.81, 0.3], ['axel', 0.5, 1], ['cha', 0.52, 0.44], ['manta', 0.83, 0.74], ['cantil', 0.12, 0.66], ['martelo', 0.33, 0.64]], [['tio', 0.17, 0.5], ['hans', 0.81, 0.5], ['axel', 0.52, 1], ['cha', 0.39, 0.36], ['manta', 0.64, 0.34], ['cantil', 0.77, 0.97], ['martelo', 0.2, 0.98]]).map(([n, x, y]) => [n, x, y, n === 'cha' ? depois(CHA, NOITE) : C.COISAS[n].gente ? depois(PELE, NOITE, true) : TUNEL]);
const COMECO = () => [tela.w * R(0.6, 0.51), py(0.02)];      // de onde a busca no escuro parte: longe de todo mundo
const quadroLivro = () => tela.emPe ? { x: tela.w * 0.5 - 330 * U(), y: 88 + folga() * 0.4, w: 660 * U(), h: Math.min(tela.h * 0.42, 560 * U()) } : { x: tela.w * 0.035, y: 86 + folga() * 0.4, w: tela.w * 0.5, h: base() - 104 };

/* O que a pontinha toca em (x, y): a coisa de cima; senão, nada */
function sob(x, y, folgaPx = 14) {
    let m = null; const u = U();
    for (const o of estado.coisas) { if (o.fora) continue; const [ox, oy] = lugar(o), { w, h } = C.medidasDe(o.nome, UO(o)), f = folgaPx * u; if (x > ox - w / 2 - f && x < ox + w / 2 + f && y > oy - h - f && y < oy + f) { const d = Math.hypot((x - ox) / w, (y - oy + h / 2) / h) - (o.nome === estado.pede ? 0.3 : 0); if (!m || d < m.d) m = { o, d }; } }
    if (estado.maoAberta) { const [a, b] = palma(), d = Math.hypot(x - a, y - b); if (d < 62 * u) return { nome: 'mao', t: PELE }; }
    return m && m.o;
}
const ponta = (nome) => nome === 'mao' ? (([a, b]) => [a, b - 6 * U()])(palma()) : (() => { const o = achar(nome); return C.pontaDe(nome, ...lugar(o), UO(o)); })();
const dentroDaTela = ([x, y]) => [Math.max(30, Math.min(tela.w - 30, x)), Math.max(tela.h * 0.2, Math.min(base() + 14 * U(), y))];
/* Leva o termômetro até uma coisa, ou a um ponto */
const voar = (onde) => { estado.vai = typeof onde === 'string' ? { nome: onde } : { p: dentroDaTela(onde) }; };
const descanso = () => { const o = achar('pedra'); return o ? C.pontaDe('pedra', ...lugar(o), U()) : [tela.w * 0.5, base() - 90 * U()]; };
function mao(gesto) { maoAte = gesto ? { gesto, desde: performance.now() } : null; $('mao').style.opacity = 0; }
function moverMao(t) {
    const p = maoAte && !toque && performance.now() - maoAte.desde > 2400 && maoAte.gesto(t); if (!p) { $('mao').style.opacity = 0; return; }
    $('mao').style.opacity = 1; $('mao').style.transform = `translate(${p[0] - 22}px, ${p[1] - 6}px) scale(${1 + Math.sin(t * 5) * 0.08})`;
}
function limpar() {
    Object.assign(estado, { vai: null, contato: null, faz: 0, medidas: [], preso: true, ferramenta: 'termo', azul: null, pondo: false, escuro: 0, achados: [], pede: null, escolhe: false, escolhido: null, esconde: false, maoAberta: false, busca: false, naMao: false, canecas: null, alvo: null }); estado.parados.clear();
    escAlvo = 1; faltou = null; zoom = 1; tinta = null; veu = 0; tioPose = 'tio-espera'; axelPose = 'axel-fala'; tioX = 0; livro = null; animado = false; faiscas.v.length = 0; tCaneca = null; for (const i of ['aqui', 'fim', 'passar']) $(i).hidden = true; $('ajuda').hidden = false;
}
const anotar = (nome) => { const r = Math.round(risco(estado.t) * 2) / 2; estado.medidas = estado.medidas.filter(m => m.nome !== nome); const m = { nome, r, e: 0 }; estado.medidas.push(m); animar(0.35, u => { m.e = u * (1.25 - 0.25 * u); }); };

/* Espera a criança encostar numa coisa até empatar. Tirou cedo? Axel pede mais um pouquinho */
async function pedir(vivo, nome, { fala = null, ajuda = true, anota = true } = {}) {
    estado.parados.delete(nome); estado.pede = nome; estado.preso = false; estado.faz = Math.min(estado.faz, 0.3); const c0 = estado.cedos; let avisos = 0; if (fala) dizer(FALAS[fala]);
    mao(() => estado.contato === nome ? null : ponta(nome)); if (ajuda) auto = () => { voar(nome); };
    while (!estado.parados.has(nome)) { await espera(0.05); if (!vivo()) return false; if (estado.cedos > c0 + avisos) { avisos = estado.cedos - c0; if (avisos === 1 || avisos % 3 === 0) dizer(FALAS.cedo); } }
    estado.pede = null; auto = null; mao(null); if (anota) anotar(nome); return vivo();
}

/* ---------- 1. Encostar e esperar ---------- */
async function encostar() {
    const vivo = novaCena(); limpar(); estado.fase = 'encostar'; DIA(); estado.t = TUNEL; estado.p = descanso(); tela.respirar();
    if (!await falas(vivo, 'convite')) return; if (!await pedir(vivo, 'cha', { fala: 'cha' }) || !await falas(vivo, 'parou')) return; animado = true;
    if (!await pedir(vivo, 'pedra', { fala: 'pedra' }) || !await falas(vivo, 'desceu')) return;
    if (!await pedir(vivo, 'cantil', { fala: 'agua' }) || !await falas(vivo, 'empate')) return; await espera(0.4); if (vivo()) pressa();
}
/* ---------- 2. A pressa do meu tio ---------- */
async function pressa() {
    const vivo = novaCena(); if (estado.fase !== 'encostar') { limpar(); DIA(); estado.t = TUNEL; estado.p = descanso(); } estado.fase = 'pressa'; estado.preso = true; toque = null; estado.medidas = estado.medidas.filter(m => m.nome !== 'cha');
    tioPose = 'tio-mede'; animado = false; if (!await falas(vivo, 'tioPressa')) return; voar('cha'); if (!await ate(() => estado.contato === 'cha', vivo)) return; estado.t = TUNEL; await espera(0.55); if (!vivo()) return;
    estado.vai = { p: punho() }; som('tof', 0.4); await espera(0.7); if (!vivo()) return; estado.naMao = true; faltou = CHA; faltouAte = Infinity;
    if (!await falas(vivo, 'tioErro', 'tioSegundo', 'tioInteiro')) return; faltou = null; estado.naMao = false; tioPose = 'tio-espera';
    if (!await pedir(vivo, 'cha', { fala: 'mostre' })) return; animado = true; tioPose = 'tio-contente'; if (!await falas(vivo, 'tioViu')) return; tioPose = 'tio-espera'; palpite();
}
/* ---------- 3. O palpite ---------- */
/* A criança prende a marca azul no vidro, onde acha que o risquinho vai parar */
async function palpitar(vivo, r, fala) {
    estado.preso = true; toque = null; estado.azul = null; voar([tela.w * 0.5, tela.h * R(0.68, 0.6)]); escAlvo = R(1.55, 1.1); estado.t = Math.min(estado.t, graus(2)); if (fala) dizer(FALAS[fala]); await espera(0.5); if (!vivo()) return null;
    estado.pondo = true; let ok = false; $('aqui').onclick = () => { if (estado.azul !== null) ok = true; }; auto = () => { auto = null; estado.azul = r; ok = true; };
    mao((t) => { const u = 0.5 + 0.5 * Math.sin(t * 1.4); return [estado.p[0] - 50 * U() * esc, estado.p[1] + C.T.Y(1 + u * 6) * U() * esc]; });
    if (!await ate(() => ok, vivo)) return null; estado.pondo = false; $('aqui').hidden = true; mao(null); auto = null; som('toc', 0.5); escAlvo = 1; return estado.azul;
}
async function palpite() {
    const vivo = novaCena(); if (estado.fase !== 'pressa') { limpar(); DIA(); estado.p = descanso(); for (const [n, r] of [['cha', 8], ['pedra', 1], ['cantil', 1]]) estado.medidas.push({ nome: n, r }); } estado.fase = 'palpite'; estado.t = TUNEL;
    const p = await palpitar(vivo, risco(PELE), 'pergunta'); if (p === null) return; estado.maoAberta = true; voar([tela.w * 0.5, py(0.6)]); if (!await pedir(vivo, 'mao', { fala: 'confira' })) return;
    if (!await falas(vivo, Math.abs(p - risco(PELE)) < 0.6 ? 'acertou' : 'longe')) return; axelPose = 'axel-espanto'; estado.maoAberta = false; estado.preso = true; voar(descanso()); if (!await falas(vivo, 'bom')) return; escuro();
}

/* ---------- 4. Está quente, está frio ---------- */
const GENTE = ['tio', 'hans', 'axel'];
/* No escuro: anda por aí até achar os três. `reage` diz o que Axel comenta de cada coisa */
async function buscar(vivo, reage) {
    estado.busca = true; estado.preso = false; estado.achados = []; estado.parados.clear(); mapa.limpar(tela.w, tela.h); folego = 0; const ditos = new Set(); let quentes = 0, ocupado = false;
    auto = () => { const n = GENTE.find(g => !estado.achados.includes(g)); if (n) voar(n); };
    mao((t) => { const u = t * 0.8; return estado.achados.length ? null : [tela.w * (0.5 + 0.25 * Math.sin(u)), py(0.5 + 0.25 * Math.cos(u * 1.3)) - 190 * U()]; });
    while (estado.achados.length < 3) {
        await espera(0.05); if (!vivo()) return false;
        for (const n of [...estado.parados]) {
            if (ditos.has(n)) continue; ditos.add(n);
            if (GENTE.includes(n)) { estado.achados.push(n); folego = 0; quentes = 0; mao(null); som('tlim', 0.55); if (navigator.vibrate) try { navigator.vibrate(30); } catch { /* sem vibração */ } if (reage) { ocupado = true; await falas(vivo, { tio: 'oTio', hans: 'oHans', axel: 'souEu' }[n]); if (vivo() && estado.achados.length === 2) await falas(vivo, 'falta'); ocupado = false; if (!vivo()) return false; } }
            else if (reage?.[n]) dizer(FALAS[reage[n]]);
        }
        if (reage && !ocupado && !quentes && !estado.contato && estado.t > 19 && !Voz.falando) { quentes = 1; dizer(FALAS.quente); }
    }
    auto = null; estado.preso = true; toque = null; return vivo();
}
async function escuro() {
    const vivo = novaCena(), direto = estado.fase !== 'palpite'; if (direto) { limpar(); DIA(); estado.p = descanso(); } estado.fase = 'escuro'; estado.preso = true; estado.medidas = []; estado.azul = null; tioPose = 'tio-contente'; estado.t = TUNEL;
    if (!await falas(vivo, 'dormir', 'pronto')) return; som('toc', 0.5); await animar(1.1, u => { veu = u; }, vivo); if (!vivo()) return; por(NOITE_EM, true); estado.escuro = 1; estado.p = COMECO(); estado.vai = null; await animar(1, u => { veu = 1 - u; }, vivo);
    if (!await falas(vivo, 'jogo')) return; dizer(FALAS.regra); if (!await buscar(vivo, { cha: 'chaFrio', manta: 'manta' })) return;
    estado.ferramenta = null; som('tlim', 0.5); await animar(1.6, u => { estado.escuro = 1 - u; }, vivo); if (!vivo()) return; if (!await falas(vivo, 'tres')) return; await espera(0.8); if (!vivo()) return; await animar(0.6, u => { veu = u; }, vivo); if (vivo()) descida();
}

/* ---------- 5. A descida ---------- */
const TINTAS = [null, 'rgba(60,150,120,0.55)', 'rgba(50,120,190,0.6)', 'rgba(130,80,210,0.55)'];
async function descida() {
    const vivo = novaCena(); limpar(); estado.fase = 'descida'; por(() => R([['pedra', 0.5, 1]], [['pedra', 0.77, 1]])); livro = { azuis: [], vermelhas: [], vez: 0, pede: null, linhas: 0 }; veu = 1; const bolso = () => { estado.t = graus(3.4); const [x, y] = descanso(); estado.p = [x, y - 150 * U()]; }; bolso();
    await animar(0.6, u => { veu = 1 - u; }, vivo); if (!await falas(vivo, 'descer')) return; const fala = dizer(FALAS.acho); await animar(0.5, () => {}, vivo);
    for (let k = 0; k < 4; k++) {
        livro.vez = k; const certo = palpiteDeAxel(k + 1);
        if (k < 2) { for (let n = 1; n <= certo; n++) { livro.azuis[k] = n; som('toc', 0.4); await espera(0.3); if (!vivo()) return; } if (!k) await fala; }
        else {
            livro.pede = k; livro.azuis[k] = 0; let ok = false; $('aqui').onclick = () => { if (livro.azuis[k]) ok = true; }; auto = () => { auto = null; livro.azuis[k] = certo; ok = true; }; if (k === 2) dizer(FALAS.quantas);
            mao(() => { const L = quadroLivro(); return [C.colunas(L)[k].azul, C.alturaBola(L, 2)]; }); if (!await ate(() => ok, vivo)) return; auto = null; mao(null); $('aqui').hidden = true; livro.pede = null;
            if (livro.azuis[k] !== certo) { const f = dizer(FALAS.umaMais); await espera(0.7); while (livro.azuis[k] !== certo) { livro.azuis[k] += Math.sign(certo - livro.azuis[k]); som('toc', 0.4); await espera(0.35); if (!vivo()) return; } await f; }
        }
        if (!vivo() || !await pedir(vivo, 'pedra', { anota: false })) return; for (let n = 1; n <= medida(); n++) { livro.vermelhas[k] = n; som('tlim', 0.35); } if (k === 1) { if (!await falas(vivo, 'nada')) return; } else await espera(0.6); if (!vivo()) return;
        if (k < 3) { estado.preso = true; toque = null; som('tof', 0.5); await animar(0.7, u => { zoom = 1 + u * 0.6; veu = u; }, vivo); if (!vivo()) return; tinta = TINTAS[k + 1]; bolso(); estado.contato = null; await animar(0.6, u => { zoom = 1.12 - 0.12 * u; veu = 1 - u; }, vivo); if (!vivo()) return; }
    }
    estado.preso = true; $('ajuda').hidden = true; dizer(FALAS.escada); await animar(2.2, u => { livro.linhas = u; }, vivo); if (!await calada(vivo)) return; if (!await falas(vivo, 'estranho')) return; tioPose = 'tio-contente'; som('tof', 0.5); animar(0.6, u => { tioX = u; }, vivo); if (!await falas(vivo, 'tioPonto', 'porque')) return; fim(true);
}

/* ---------- Jogar de novo ---------- */
async function maoEngana() {
    const vivo = novaCena(); limpar(); estado.fase = 'mao'; animado = true; por(() => R([['pedra', 0.2, 0.96], ['martelo', 0.5, 1], ['meia', 0.8, 0.96]], [['pedra', 0.34, 1], ['martelo', 0.52, 1], ['meia', 0.7, 1]])); estado.ferramenta = 'mao'; axelPose = 'axel-ouve'; estado.p = [tela.w * 0.5, py(0.35)]; estado.preso = false;
    dizer(FALAS.maoToque); const tres = ['martelo', 'meia', 'pedra'], falta = () => tres.find(n => !estado.parados.has(n)); mao(() => falta() ? ponta(falta()) : null); auto = () => { const n = falta(); if (n) voar(n); }; if (!await ate(() => !falta(), vivo)) return; await espera(0.8);
    if (!vivo()) return; mao(null); estado.escolhe = true; dizer(FALAS.maoQual); auto = () => { estado.escolhido = 'martelo'; }; if (!await ate(() => estado.escolhido, vivo)) return; estado.escolhe = false; auto = null; som('toc', 0.5); await espera(0.5);
    estado.ferramenta = 'termo'; estado.t = PELE; estado.p = [tela.w * 0.5, py(0.2)]; estado.contato = null; dizer(FALAS.maoAgora); for (const n of [estado.escolhido, ...tres.filter(n => n !== estado.escolhido)]) if (!await pedir(vivo, n)) return;
    estado.preso = true; axelPose = 'axel-espanto'; if (!await falas(vivo, 'maoEmpate')) return; axelPose = 'axel-ouve'; estado.ferramenta = 'mao'; voar('martelo'); const f = dizer(FALAS.maoFerro); await espera(2.6); if (!vivo()) return; voar('meia'); await f; await espera(1.2); if (vivo()) fim(false);
}
/* Uma caneca de `nome` vai até a panela e vira */
async function despejar(vivo, nome) {
    const o = achar(nome), [x0, y0] = lugar(o), P = achar('panela'), [px, pyy] = lugar(P), h = C.medidasDe('panela', U()).h, lado = nome === 'cha' ? -1 : 1, alvo = [px + lado * h * 0.62, pyy - h * 0.72]; o.fora = true;
    tCaneca = { nome, x: x0, y: y0, g: 0 }; await animar(0.45, u => { Object.assign(tCaneca, { x: x0 + (alvo[0] - x0) * u, y: y0 + (alvo[1] - y0) * u - Math.sin(u * 3.14) * 60 * U() }); }, vivo); await animar(0.35, u => { tCaneca.g = -lado * u * 1.5; }, vivo); som('tchibum', 0.35);
    estado.canecas.push(nome); P.t = mistura(estado.canecas.filter(n => n === 'cha').length, estado.canecas.filter(n => n === 'cantil').length); await espera(0.25); await animar(0.35, u => { Object.assign(tCaneca, { x: alvo[0] + (x0 - alvo[0]) * u, y: alvo[1] + (y0 - alvo[1]) * u, g: -lado * 1.5 * (1 - u) }); }, vivo); tCaneca = null; o.fora = false; return vivo();
}
async function chaApressado() {
    const vivo = novaCena(); limpar(); estado.fase = 'mistura'; animado = true; por(() => R([['cha', 0.17, 0.96, CHA], ['panela', 0.5, 1], ['cantil', 0.83, 0.96]], [['cha', 0.33, 1, CHA], ['panela', 0.5, 1], ['cantil', 0.67, 1]])); axelPose = 'axel-ouve'; tioPose = 'tio-contente'; estado.p = [tela.w * 0.5, py(0.1)]; estado.t = TUNEL; estado.canecas = []; const P = achar('panela');
    if (!await falas(vivo, 'chaPressa')) return; tioPose = 'tio-espera';
    for (const [canecas, onde, fala] of [[['cha', 'cantil'], 'chaOnde', 'chaMeio'], [['cha', 'cantil', 'cantil'], 'chaDuas', 'chaPerto']]) {
        estado.canecas = []; P.t = TUNEL; estado.medidas = []; estado.azul = null; estado.contato = null; estado.preso = true; voar([tela.w * 0.5, py(0.1)]); const f = dizer(FALAS[onde]); for (const n of canecas) if (!await despejar(vivo, n)) return; await f; if (!vivo()) return;
        estado.t = TUNEL; const p = await palpitar(vivo, risco(P.t), null); if (p === null) return; if (!await pedir(vivo, 'panela', { anota: false }) || !await falas(vivo, fala)) return; await espera(0.7); if (!vivo()) return;
    }
    const receitas = [[2, 1], [1, 3], [3, 1]], [a, b] = estado.receita = receitas[Math.floor(Math.random() * 3)]; estado.canecas = []; P.t = TUNEL; estado.alvo = mistura(a, b); estado.azul = risco(estado.alvo); voar('panela'); estado.preso = true; tioPose = 'tio-mede'; dizer(FALAS.chaAlvo); estado.serve = true; let ocupado = false;
    estado.servir = async (n) => { if (ocupado || !estado.serve) return; ocupado = true; if (estado.canecas.length >= 8) { tioPose = 'tio-contente'; som('puf', 0.5); estado.canecas = []; P.t = TUNEL; await espera(0.6); } await despejar(vivo, n); ocupado = false; };
    const chas = () => estado.canecas.filter(n => n === 'cha').length, aguas = () => estado.canecas.length - chas(); mao(() => estado.canecas.length ? null : ponta('cha')); auto = async () => { if (ocupado) return; if (chas() * b > a * aguas() || (!aguas() && chas() >= a)) await estado.servir('cantil'); else await estado.servir('cha'); };
    if (!await ate(() => !ocupado && estado.canecas.length && Math.abs(P.t - estado.alvo) < 0.5 && empatou(estado.t, P.t), vivo)) return; estado.serve = false; auto = null; mao(null); pulso = 1; som('tlim', 0.5); tioPose = 'tio-contente'; if (!await falas(vivo, 'chaSim')) return; fim(false);
}
async function esconder() {
    const vivo = novaCena(); limpar(); estado.fase = 'esconder'; por(NOITE_EM, true); estado.ferramenta = null; estado.esconde = true; estado.preso = false; $('ajuda').hidden = true; let ok = false; $('aqui').hidden = false; $('aqui').textContent = 'Esconder!'; $('aqui').onclick = () => { ok = true; }; dizer(FALAS.esconda);
    mao((t) => { const [x, y] = ponta('tio'), u = 0.5 + 0.5 * Math.sin(t * 1.6); return [x + u * 160 * U(), y + u * 90 * U()]; }); if (!await ate(() => ok, vivo)) return; $('aqui').hidden = true; $('aqui').textContent = 'É aqui!'; estado.esconde = false; mao(null); $('passar').hidden = false; dizer(FALAS.passe); let pegou = false; $('peguei').onclick = () => { pegou = true; };
    estado.escuro = 1; estado.ferramenta = 'termo'; estado.t = TUNEL; estado.p = COMECO(); if (!await ate(() => pegou, vivo)) return; $('passar').hidden = true; $('ajuda').hidden = false; dizer(FALAS.regra); if (!await buscar(vivo, null)) return; estado.ferramenta = null; await animar(1.4, u => { estado.escuro = 1 - u; }, vivo); if (await falas(vivo, 'tres')) fim(false);
}
const ritmo = [];
function fim(historia) { novaCena(); estado.fase = 'fim'; estado.preso = true; $('ajuda').hidden = $('aqui').hidden = true; $('fim').hidden = false; $('fim').style.left = livro && !tela.emPe ? '78%' : '50%'; $('fim').style.top = livro ? (tela.emPe ? '72%' : '47%') : '45%'; estado.ferramenta = null; tioX = 0; if (historia) avisar('feito'); const o = [...ritmo].sort((a, b) => a - b); if (o.length) $('ritmo').textContent = `teste: ${o[o.length >> 1]} quadros por segundo; no pior momento, ${o[Math.floor(o.length * 0.05)]}; nitidez ${tela.nivel}`; }

/* ---------- Toques ---------- */
const avisar = (o) => { if (parent !== window) parent.postMessage({ laboratorio: 'calor', acao: o }, location.origin); };
/* O dedo segura o termômetro pelo meio: a pontinha fica livre, abaixo dele */
const PEGA = () => estado.ferramenta === 'mao' ? 30 * U() : 170 * U();
const noTermo = (x, y) => { const [a, b] = estado.p, u = U() * esc; return estado.ferramenta === 'mao' ? Math.hypot(x - a, y - b) < 90 * u : ((X, Y) => Math.abs(X) < 62 * u && Y > -372 * u && Y < 40 * u)((x - a) * Math.cos(giro) + (y - b) * Math.sin(giro), (y - b) * Math.cos(giro) - (x - a) * Math.sin(giro)); };
function marcaAzul(y) { estado.azul = Math.max(0.6, Math.min(8.4, ((estado.p[1] - y) / (U() * esc) - 66) / 29)); $('aqui').hidden = false; mao(null); }
function bolinhas(x, y) { const L = quadroLivro(), k = livro.pede, r = C.raioBola(L); if (x < L.x - 20 || x > L.x + L.w + 20 || y < L.y || y > L.y + L.h) return false; let n = 1; for (let i = 1; i <= C.MAX; i++) if (y < C.alturaBola(L, i) + r * 1.09) n = i; if (livro.azuis[k] !== n) som('toc', 0.4); livro.azuis[k] = n; $('aqui').hidden = false; mao(null); return true; }
function ligarToques() {
    const c = $('tela');
    c.addEventListener('pointerdown', (e) => {
        if (toque) return; const x = e.clientX, y = e.clientY; if (maoAte) maoAte.desde = performance.now(); try { c.setPointerCapture(e.pointerId); } catch { /* toque simulado */ } const T = { id: e.pointerId, x, y, andou: false };
        if (estado.pondo) { toque = { ...T, que: 'azul' }; marcaAzul(y); return; }
        if (livro && livro.pede !== null && bolinhas(x, y)) { toque = { ...T, que: 'bolas' }; return; }
        if (estado.serve) { const o = sob(x, y, 24); if (o && (o.nome === 'cha' || o.nome === 'cantil')) estado.servir(o.nome); return; }
        if (estado.esconde) { const o = sob(x, y, 8); if (o) toque = { ...T, que: 'gente', o, dx: o.x * tela.w - x, dy: lugar(o)[1] - y }; return; }
        if (estado.escolhe) { const o = sob(x, y, 24); if (o) estado.escolhido = o.nome; return; }
        if (estado.preso) return; const perto = noTermo(x, y); toque = { ...T, que: 'termo', perto, dx: perto ? estado.p[0] - x : 0, dy: perto ? estado.p[1] - y : PEGA() };
    });
    c.addEventListener('pointermove', (e) => {
        if (!toque || e.pointerId !== toque.id) return; const x = e.clientX, y = e.clientY; if (Math.hypot(x - toque.x, y - toque.y) > 12) toque.andou = true;
        if (toque.que === 'azul' && estado.pondo) marcaAzul(y); else if (toque.que === 'bolas' && livro?.pede != null) bolinhas(x, y);
        else if (toque.que === 'gente') { toque.o.x = Math.max(0.12, Math.min(0.88, (x + toque.dx) / tela.w)); toque.o.y = Math.max(0.05, Math.min(1, fyDe(y + toque.dy))); }
        else if (toque.que === 'termo' && toque.andou && !estado.preso) { let p = dentroDaTela([x + toque.dx, y + toque.dy]); const o = estado.busca ? null : sob(...p, 6); if (o) { const b = ponta(o.nome); if (Math.hypot(p[0] - b[0], p[1] - b[1]) < 52 * U()) p = b; } estado.vai = { p, dedo: true }; }
    });
    const solto = (e) => {
        if (!toque || e.pointerId !== toque.id) return; const t = toque; toque = null; if (maoAte) maoAte.desde = performance.now(); if (t.que !== 'termo' || estado.preso) return;
        if (!t.andou) { const o = sob(t.x, t.y, 24); if (o && o.nome !== estado.contato) voar(o.nome); else if (!o && !t.perto) voar([t.x, t.y]); }
        else { const o = sob(...(estado.vai?.p || estado.p), 10); if (o && !estado.busca) voar(o.nome); }
    };
    c.addEventListener('pointerup', solto); c.addEventListener('pointercancel', solto); addEventListener('contextmenu', (e) => e.preventDefault());
    for (const b of document.querySelectorAll('[data-jogo]')) b.onclick = () => ({ mao: maoEngana, mistura: chaApressado, esconder })[b.dataset.jogo]();
    $('ajuda').onclick = () => { if (auto) auto(); };
    $('repetir').onclick = () => { if (falaAtual && !Voz.falando) { falante = falaAtual[0]; Voz.repetir(falante === 'hans' ? 'tio' : falante, falaAtual[1]); } };
    $('voz').onclick = () => { const l = Voz.alternar(); $('voz').textContent = l ? '🔊' : '🔇'; $('voz').setAttribute('aria-pressed', String(l)); };
    $('sair').onclick = () => { Voz.calar(); if (parent !== window) avisar('sair'); else location.href = '../../parte-2.html'; };
    $('seguir').onclick = () => { Voz.calar(); if (parent !== window) avisar('seguir'); else location.href = '../../parte-2.html'; };
}

/* ---------- O calor, a cada quadro ---------- */
/* Distância da pontinha até a beira de cada pessoa ainda escondida, em corpos */
const longeDe = (o) => { const [x, y] = lugar(o), { w, h } = C.medidasDe(o.nome, UO(o)), dx = Math.max(0, Math.abs(estado.p[0] - x) - w * 0.42), dy = Math.max(0, Math.abs(estado.p[1] - (y - h * 0.45)) - h * 0.45); return Math.hypot(dx, dy) / (150 * U()); };
function calor(dt, t) {
    const antes = estado.p.slice(), v = estado.vai;
    if (v) { const a = v.nome ? (v.nome === 'mao' || achar(v.nome) ? ponta(v.nome) : estado.p) : v.p, k = 1 - Math.exp(-dt * (v.dedo ? 26 : 9)); estado.p = [estado.p[0] + (a[0] - estado.p[0]) * k, estado.p[1] + (a[1] - estado.p[1]) * k]; if (Math.hypot(a[0] - estado.p[0], a[1] - estado.p[1]) < 1 && !v.nome && !v.dedo) estado.vai = null; }
    const anda = Math.hypot(estado.p[0] - antes[0], estado.p[1] - antes[1]) / Math.max(dt, 0.001); quieto = anda < 60 * U() ? quieto + dt : 0; const deita = estado.contato === 'mao' ? R(0.35, 0.95) : estado.busca && estado.contato && C.COISAS[estado.contato]?.incl; giro += ((deita || Math.max(-0.22, Math.min(0.22, (estado.p[0] - antes[0]) / Math.max(dt, 0.001) * 0.00016))) - giro) * Math.min(1, dt * (deita ? 5 : 9));
    if (estado.ferramenta === null || estado.pondo || estado.naMao || escAlvo !== 1) { estado.contato = null; return; }
    // o que ela toca: uma coisa, ou o chão de pedra, quando fica parada nele. No escuro, só vale como encostar se ela parar ali
    const voando = v && v.nome && Math.hypot(ponta(v.nome)[0] - estado.p[0], ponta(v.nome)[1] - estado.p[1]) > 16 * U(); let o = voando ? null : sob(...estado.p, estado.busca ? 0 : 6);
    if (estado.busca && quieto < 0.12 && !estado.achados.includes(o?.nome)) o = null; if (!o && estado.fase !== 'mistura' && !livro && quieto > 0.25 && !toque && estado.p[1] > fundoChao()) o = estado.busca ? null : { nome: 'chao', t: TUNEL };
    const nome = o && estado.fase === 'mistura' && o.nome !== 'panela' ? null : o?.nome === 'chao' && achar('pedra') && estado.fase !== 'mao' ? 'pedra' : o?.nome || null;
    if (nome !== estado.contato) { if (estado.contato && estado.faz > 0.25 && estado.alvoT !== undefined && Math.abs(estado.alvoT - estado.t) > FOLGA && !estado.preso && estado.contato === estado.pede) { estado.cedos++; faltou = estado.alvoT; faltouAte = t + 2.6; } estado.contato = nome; estado.faz = 0; if (nome && !estado.parados.has(nome) && estado.ferramenta === 'termo') som(nome === 'cha' || nome === 'cantil' || nome === 'panela' ? 'puf' : 'toc', 0.25); }
    const ddt = dt * (RAPIDO ? 9 : 1); estado.faz += ddt; const T0 = estado.t;
    if (estado.ferramenta === 'mao') {   // a mão sente a pressa com que o calor vai embora
        const f = nome && nome !== 'chao' ? PELE - tato(nome) : 0; estado.frio = f / 24; if (f) { faiscas.soltar(dt, -f * 1.3, [estado.p[0], estado.p[1] - 46 * U()], [estado.p[0] + (Math.random() - 0.5) * 210 * U(), estado.p[1] + (10 + Math.random() * 45) * U()], 22 * U()); if (nome === 'martelo') arrepio = 1; if (estado.faz > 0.8 && !estado.parados.has(nome)) { estado.parados.add(nome); som('toc', 0.4); } } return;
    }
    if (nome) {
        estado.alvoT = o.t; estado.t = passo(estado.t, o.t, ddt); const q = fluxo(T0, o.t), dentro = [estado.p[0], estado.p[1] + 26 * U()];
        if (q > FOLGA) faiscas.soltar(dt, q, [estado.p[0], estado.p[1] + 34 * U()], [estado.p[0], estado.p[1] - 96 * U()], 62 * U()); else if (q < -FOLGA) faiscas.soltar(dt, q, [estado.p[0], estado.p[1] - 70 * U()], [dentro[0] + (Math.random() - 0.5) * 150 * U(), dentro[1] + 30 * U()], 10 * U());
        if (empatou(estado.t, o.t) && estado.faz > 0.7 && !estado.parados.has(nome)) { estado.parados.add(nome); pulso = 1; som('toc', 0.7); }
    } else if (estado.busca) estado.t = passo(estado.t, ar(estado.coisas.filter(p => C.COISAS[p.nome].gente).map(longeDe)), ddt, K.escuro); else if (!estado.preso || estado.fase !== 'pressa') estado.t = passo(estado.t, TUNEL, ddt, quieto > 1.5 ? K.ar : 0.02);
    if (estado.busca && estado.escuro > 0.5) { mapa.marcar(...estado.p, (risco(estado.t) - 1) / 3, U()); folego += dt; }
}

/* ---------- O desenho ---------- */
const falando = (quem) => falante === quem && Voz.falando && Math.sin(relogio * 21) + Math.sin(relogio * 13.3) > -0.25;
function coisasEm(c, so = null) { for (const o of [...estado.coisas].sort((a, b) => a.y - b.y)) if (!o.fora && (!so || so(o))) C.coisa(c, o.nome, ...lugar(o), UO(o)); }
function pinturaDoTermo(c) {
    const [x, y] = estado.p, u = U();
    if (estado.ferramenta === 'mao') { const i = C.IMG.mao, tr = arrepio * Math.sin(relogio * 60) * 3 * u, h = 380 * u, w = h * (i ? i.naturalWidth / i.naturalHeight : 0.6); if (i) { c.drawImage(i, x - w / 2 + tr, y - h + 40 * u, w, h); } else { c.fillStyle = '#a9714b'; c.beginPath(); c.arc(x + tr, y, 34 * u, 0, 7); c.fill(); } if (estado.frio > 0.3 && estado.contato) { c.globalAlpha = Math.min(0.5, estado.frio * 0.55); const r = 88 * u; c.drawImage(mancha('90,170,255'), x - r + tr, y - r - 40 * u, r * 2, r * 2); c.globalAlpha = 1; } return; }
    C.termometro(c, x, y + (estado.contato || toque || estado.preso ? 0 : Math.sin(relogio * 2.2) * 3 * u), estado.t, u, { esc, medidas: estado.medidas, azul: estado.azul, pulso, faltou: relogio < faltouAte ? faltou : null, giro });
}
function desenhar(c, dt, t) {
    relogio = t; if (estado.fase === 'abrindo') { c.fillStyle = '#2a1c16'; c.fillRect(0, 0, tela.w, tela.h); return; }
    calor(dt, t); esc += (escAlvo - esc) * (1 - Math.exp(-dt * 7)); pulso = Math.max(0, pulso - dt * 1.3); arrepio = Math.max(0, arrepio - dt * 3); const u = U(), { w, h } = tela, dorme = estado.fase === 'escuro' && achar('tio') || estado.fase === 'esconder' || estado.fase === 'fim' && achar('tio');
    // o túnel aceso
    if (estado.escuro < 1) {
        if (zoom !== 1) C.tunel(c, w, h, zoom, tinta); else tela.por(tela.camada('tunel', `${tinta}`, k => C.tunel(k, w, h, 1, tinta)));
        if (dorme) coisasEm(c);
        else {
            const alt = ALT(); if (!livro) {
                if (estado.fase !== 'mistura' && estado.fase !== 'mao') C.coisa(c, 'hans', w * R(0.5, 0.595), py(R(0, 0.36)), u * R(0.72, 0.74));
                C.boneco(c, axelPose, ...AXEL(), alt, falando('axel') ? 'axel-fala' : axelPose === 'axel-espanto' ? 'axel-espanto' : animado ? 'axel-sorri' : 'axel-ouve', falante === 'axel' && Voz.falando ? Math.sin(t * 4) * 0.008 : 0);
                if (estado.naMao) pinturaDoTermo(c);
                C.boneco(c, tioPose, ...TIO(), alt * 1.02, null, falante === 'tio' && Voz.falando ? Math.sin(t * 6) * 0.018 : 0);
            } else if (tioX > 0) C.boneco(c, tioPose, w * (1.25 - 0.4 * tioX), py(R(1, 0.85)), alt * R(0.76, 0.86), null, (1 - tioX) * 0.5 + (Voz.falando ? Math.sin(t * 6) * 0.018 : 0));
            coisasEm(c);
        }
        if (estado.canecas?.length) { const n = estado.canecas.length; C.caldo(c, ...lugar(achar('panela')), u, estado.canecas.filter(k => k === 'cha').length / n, n); }
        const cha = achar('cha'); if (cha && !cha.fora && cha.t > 40) { const [x, y] = lugar(cha); C.fumaca(c, x, y - 140 * u, u, t); } const P = achar('panela'); if (P && P.t > 20) { const [x, y] = lugar(P); C.fumaca(c, x, y - 150 * u, u, t, (P.t - TUNEL) / 56); }
        if (estado.escolhe || estado.escolhido) for (const o of estado.coisas) { if (!estado.escolhido || estado.escolhido === o.nome) { const [x, y] = lugar(o), r = (estado.escolhido ? 92 : 84 + Math.sin(t * 5) * 6) * u; c.strokeStyle = '#2f8fd8'; c.lineWidth = 6 * u; c.beginPath(); c.ellipse(x, y - 4 * u, r, r * 0.34, 0, 0, 7); c.stroke(); } }
        if (estado.esconde) for (const o of estado.coisas) if (C.COISAS[o.nome].gente) { const [x, y] = lugar(o), r = C.medidasDe(o.nome, UO(o)).w * 0.56 + Math.sin(t * 4) * 5 * u; c.strokeStyle = 'rgba(255,220,120,0.85)'; c.lineWidth = 5 * u; c.setLineDash([14 * u, 12 * u]); c.beginPath(); c.ellipse(x, y - 14 * u, r, r * 0.24, 0, 0, 7); c.stroke(); c.setLineDash([]); }
    }
    // o túnel no escuro: a mesma pintura quase apagada, o mapa do calor e quem já foi achado
    if (estado.escuro > 0) {
        c.globalAlpha = estado.escuro; c.drawImage(tela.camada('noite', 'n', k => { C.tunel(k, w, h); k.globalCompositeOperation = 'multiply'; k.fillStyle = '#2b335c'; k.fillRect(0, 0, w, h); k.globalCompositeOperation = 'source-over'; }), 0, 0, w, h); c.globalAlpha = 1;
        c.globalCompositeOperation = 'lighter'; c.globalAlpha = estado.escuro; if (estado.busca) mapa.pintar(c, w, h); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1;
        if (estado.ferramenta === 'termo') { const f = (risco(estado.t) - 1) / 3, r = (120 + 90 * f + Math.sin(t * (3 + 6 * f)) * 8 * f) * u, [x, y] = estado.p; c.globalCompositeOperation = 'lighter'; c.globalAlpha = (0.55 + 0.35 * f) * estado.escuro; c.drawImage(mancha(corAos(f)), x - r, y - r, r * 2, r * 2); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; }
        for (const o of [...estado.coisas].sort((a, b) => a.y - b.y)) {
            o.luz += ((estado.parados.has(o.nome) ? 1 : 0) - o.luz) * Math.min(1, dt * 2.5); if (o.luz < 0.02) continue; const [x, y] = lugar(o), g = C.COISAS[o.nome].gente, { w: a, h: b } = C.medidasDe(o.nome, UO(o));
            if (g) { const r = Math.max(a, b) * (0.85 + Math.sin(t * 2) * 0.03); c.globalAlpha = 0.75 * o.luz * estado.escuro; c.globalCompositeOperation = 'lighter'; c.drawImage(mancha('255,150,50'), x - r, y - b / 2 - r, r * 2, r * 2); c.globalCompositeOperation = 'source-over'; }
            c.globalAlpha = o.luz * estado.escuro * (g ? 1 : 0.62); const i = C.IMG[C.COISAS[o.nome].img || o.nome]; if (i) c.drawImage(i, x - a / 2, y - b, a, b); else C.coisa(c, o.nome, x, y, UO(o), false); c.globalAlpha = 1;
        }
        if (estado.busca && folego > 12) { const o = estado.coisas.filter(p => C.COISAS[p.nome].gente && !estado.achados.includes(p.nome)).sort((a, b) => longeDe(a) - longeDe(b))[0]; if (o) { const [x, y] = lugar(o); C.fumaca(c, x, y - C.medidasDe(o.nome, UO(o)).h * 0.7, u, t, 0.5 + 0.5 * Math.sin(t * 1.5)); } }
    }
    if (livro) C.caderno(c, quadroLivro(), { ...livro, t });
    if (estado.ferramenta && !estado.naMao) pinturaDoTermo(c);
    // a frente da caneca, por cima da pontinha mergulhada
    const f = estado.contato && achar(estado.contato); if (f && !f.fora && C.COISAS[f.nome].borda && !estado.escuro && estado.ferramenta === 'termo') C.frente(c, f.nome, ...lugar(f), u);
    if (estado.canecas?.length) { const [x, y] = lugar(achar('panela')), n = estado.canecas.length, l = Math.min(44, 190 / n) * u; estado.canecas.forEach((k, i) => C.icone(c, k, x + (i - (n - 1) / 2) * l * 0.9, y - 52 * u, l)); }
    if (tCaneca) { c.save(); c.translate(tCaneca.x, tCaneca.y - 70 * u); c.rotate(tCaneca.g); C.coisa(c, tCaneca.nome, 0, 70 * u, u, false); c.restore(); }
    faiscas.pintar(c, dt, u);
    if (veu > 0) { c.globalAlpha = veu; c.fillStyle = '#0d0f1c'; c.fillRect(0, 0, w, h); c.globalAlpha = 1; }
    moverMao(t);
}
function arrumar() {
    document.body.classList.toggle('alcas', !!folga()); $('aqui').style.top = `${tela.h - folga() - 176}px`; if (estado.fase === 'abrindo') return;
    const d = arrumar.antes; if (d && (d[0] !== tela.w || d[1] !== tela.h)) { if (d[0] > d[1] !== tela.w > tela.h && refazer && estado.fase !== 'esconder') for (const [nome, x, y] of refazer()) { const o = achar(nome); if (o) Object.assign(o, { x, y }); } if (escAlvo !== 1) escAlvo = R(1.55, 1.1); estado.p = [estado.p[0] * tela.w / d[0], estado.p[1] * tela.h / d[1]]; estado.vai = estado.naMao ? { p: punho() } : estado.contato && (estado.contato === 'mao' || achar(estado.contato)) ? { nome: estado.contato } : livro ? { nome: 'pedra' } : null; mapa.limpar(tela.w, tela.h); if (estado.pondo) voar([tela.w * 0.5, tela.h * R(0.68, 0.6)]); } arrumar.antes = [tela.w, tela.h];
}

/* ---------- Abrir ---------- */
(async () => {
    tela = new Tela($('tela'), { nivel: q.has('q') ? Number(q.get('q')) : null }); tela.aoContar = (n) => { ritmo.push(n); if (q.get('medir') === '1') { $('medida').hidden = false; $('medida').textContent = `${n} q/s · nitidez ${tela.nivel}`; } }; tela.desenhar = desenhar; ligarToques();
    await C.carregar(f => window.arrumando?.(0.85 + f * 0.14)); window.arrumando?.(1); arrumar.antes = [tela.w, tela.h]; tela.aoMedir = arrumar; arrumar();
    window.LAB = { estado, tela, ponta, alturaRisco: (r) => estado.p[1] + C.T.Y(r) * U() * esc, bolinha: (n) => { const L = quadroLivro(); return [C.colunas(L)[livro.pede].azul, C.alturaBola(L, n)]; }, palma, quadroLivro, C, py, ajudar: () => auto?.(), get livro() { return livro; }, get auto() { return !!auto; } };
    $('abrindo').classList.add('pronto'); setTimeout(() => $('abrindo').remove(), 600);
    ({ pressa, palpite, escuro, descida, mao: maoEngana, mistura: chaApressado, esconder }[q.get('fase')] || encostar)(); setTimeout(() => Voz.preparar(), 3000);
})();
