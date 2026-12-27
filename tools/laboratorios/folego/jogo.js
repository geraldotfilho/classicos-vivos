// Laboratório 8 — O fôlego do vulcão. Juntar e esperar: bolhinha sozinha quase não anda; juntas, empurram a jangada e escapam, e tudo para.
// Depois elas se juntam sem ninguém mexer, sempre no mesmo ritmo, e a criança avisa ANTES do tranco.
// Ficha: FICHA.md. Testes: ?fase=juntar|fundo|sozinhas|segura|grande|pedras|dois|vulcao, ?q=0..4, ?rapido=1, ?medir=1
import { Tela } from './tela.js';
import { Voz, RAPIDO } from '../nucleo/voz.js';
import { FALAS } from './dados.js';
import { Vulcao, PEDRAS, CANSA, aHora, oco, R1 } from './folego.js';
import { Cena, carregar } from './cena.js';
import GRAVADAS from './voz/indice.json';

const $ = (id) => document.getElementById(id), q = new URLSearchParams(location.search);
const espera = (s) => new Promise(r => setTimeout(r, RAPIDO ? Math.min(50, s * 100) : s * 1000));
const estado = { fase: 'abrindo', palpite: null, mexe: false, cortina: 0, luz: 0, calor: 0, avisa: false, seguro: null, cedos: 0, avisos: 0, sustos: 0, trancos: [], pede: null, escolhe: null, casa: 5 };
let tela, cena, v, vez = 0, auto = null, toque = null, falaAtual = null, falante = 'axel', maoAte = null, cam = 0, camPreso = null, pulso = 0, ouvintes = [];

/* ---------- Sons: gravações reais, com o tom mudado ---------- */
const AC = window.AudioContext || window.webkitAudioContext, sons = {}; let ac = null;
const acordar = () => { if (!ac && AC) { ac = new AC(); for (const s of ['toc', 'tof', 'tlim', 'puf', 'tum', 'pof']) fetch(`./som/${s}.mp3`).then(r => r.arrayBuffer()).then(b => ac.decodeAudioData(b)).then(b => { sons[s] = b; }).catch(() => {}); } ac?.resume?.(); };
const som = (nome, vol = 0.6, tom = 1) => { if (!Voz.ligada || !ac || !sons[nome]) return; const f = ac.createBufferSource(), g = ac.createGain(); f.buffer = sons[nome]; f.playbackRate.value = tom; g.gain.value = vol * (Voz.falando ? 0.55 : 1); f.connect(g).connect(ac.destination); f.start(); };
const ESCALA = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21], nota = (i, grave = 0) => som('tlim', 0.5, 0.62 * 2 ** ((ESCALA[Math.min(9, i)] - grave) / 12));
const vibrar = (ms) => { try { navigator.vibrate?.(ms); } catch { /* sem vibração */ } };

/* ---------- Falas e cenas ---------- */
Voz.gravadas = GRAVADAS;
Voz.aoFalar = (_, texto) => { $('fala').hidden = false; $('texto').textContent = texto; const i = $('quem'); i.src = `./img/${falante}.webp`; i.alt = { tio: 'Meu tio', hans: 'Hans', axel: 'Axel' }[falante]; i.classList.remove('fala'); void i.offsetWidth; i.classList.add('fala'); };
async function dizer(f) { falaAtual = f; falante = f[0]; return Voz.falar(f[0] === 'hans' ? 'tio' : f[0], f[1]); }
const novaCena = () => { const c = ++vez; auto = null; mao(null); ouvintes = []; return () => c === vez; };
const falas = async (vivo, ...nomes) => { for (const n of nomes) { if (!vivo()) return false; await dizer(FALAS[n]); } return vivo(); };
const ate = async (f, vivo) => { while (!f()) { await espera(0.05); if (!vivo()) return false; } return vivo(); };
const calada = (vivo) => ate(() => RAPIDO || !Voz.falando, vivo);
const animar = (seg, f, vivo = () => true) => new Promise(fim => { const t0 = performance.now(), ms = RAPIDO ? 60 : seg * 1000, passo = () => { if (!vivo()) return fim(false); const u = Math.min(1, (performance.now() - t0) / ms); f(u * u * (3 - 2 * u)); u < 1 ? requestAnimationFrame(passo) : fim(true); }; passo(); });
/* Espera um acontecimento do vulcão (juntou, soluco, tranco, escapou, parou, covinha, cheio, soltou) */
const quando = (tipos, vivo, se = () => true) => new Promise(fim => { const o = (e) => { if (!vivo()) { fim(null); return true; } if (tipos.includes(e.tipo) && se(e)) { fim(e); return true; } return false; }; o.morre = () => !vivo() && (fim(null), true); ouvintes.push(o); });

/* ---------- Medidas da tela ---------- */
const alcas = () => { try { return parent !== window && parent.document.body.classList.contains('barras-auto'); } catch { return false; } };
const folga = () => alcas() ? 40 : 0, R = (p, d) => tela.emPe ? p : d;
let U = 1, anc = 400;
const TETO = () => R(250, 165), chao = () => tela.h - folga() - 100;   // a que fundura fica o telhado do cantinho; onde a pedra derretida some atrás da fala
const naTela = (x, y) => [tela.w / 2 + x * U, anc - (y - cam) * U], noMundo = (x, y) => [(x - tela.w / 2) / U, cam + (anc - y) / U];
const LONGE = () => anc / U + TETO() + 150;                              // o tranco do cantinho: o próximo entra pelo alto da tela
function medir() {
    document.body.classList.toggle('alcas', !!folga()); U = tela.emPe ? Math.min(tela.w / 800, tela.h / 1090) : Math.min(tela.h / 830, tela.w / 1080); anc = tela.h * R(0.37, 0.45);
    if (v) { v.L = Math.min(430, tela.w / U / 2 - 105); v.F = (chao() - anc) / U; for (const c of v.cantos) if (!c.velho) c.y = v.alt - TETO() + (c.vem || 0); }
}

/* ---------- O dedo que mostra ---------- */
function mao(gesto) { maoAte = gesto ? { gesto, desde: performance.now() } : null; $('mao').style.opacity = 0; }
function moverMao(t) {
    const p = maoAte && !toque && performance.now() - maoAte.desde > 2200 && maoAte.gesto(t); if (!p) { $('mao').style.opacity = 0; return; }
    $('mao').style.opacity = 1; $('mao').style.transform = `translate(${p[0] - 22}px, ${p[1] - 6}px) scale(${1 + Math.sin(t * 5) * 0.06})`;
}
/* Da bolhinha mais só para a vizinha: vai e volta */
const mostraJuntar = (t) => { const b = v.bolhas.filter(b => b.n < 4 && !b.solta); if (b.length < 2) return null; const a = b[0], c = b.slice(1).sort((p, q) => Math.hypot(p.x - a.x, p.y - a.y) - Math.hypot(q.x - a.x, q.y - a.y))[0], u = (Math.sin(t * 1.7) + 1) / 2; return naTela(a.x + (c.x - a.x) * u, a.y + (c.y - a.y) * u); };

function limpar(mantem = false) {
    Object.assign(estado, { mexe: false, avisa: false, seguro: null, pede: null, escolhe: null, calor: 0 }); toque = null; camPreso = null;
    for (const i of ['fim', 'palpites', 'segura', 'passar', 'lousa', 'pronto', 'qual']) $(i).hidden = true; cena.fazer('espera');
    if (!mantem) { v = new Vulcao({ L: 290, F: 500 }); cam = 0; cena.vapores.length = 0; medir(); }
}
/* Espalha bolhinhas soltas, longe umas das outras */
function espalhar(n) { const cols = R(4, 6), lin = Math.ceil(n / cols); for (let i = 0; i < n; i++) { const c = i % cols, l = Math.floor(i / cols); v.nascer((c + 0.5 + (l % 2 ? 0.22 : -0.14) + (Math.random() - 0.5) * 0.24) / cols * 2 * (v.L - 30) - v.L + 30, v.alt - v.F * R(0.4, 0.42) - (l + 0.4 + Math.random() * 0.3) * v.F * R(0.52, 0.48) / lin); } }

/* ---------- 1. O palpite ---------- */
async function palpite() {
    const vivo = novaCena(); limpar(); estado.fase = 'palpite'; estado.cortina = 0; tela.respirar(); if (!await falas(vivo, 'parou', 'tioFogo')) return;
    $('palpites').hidden = false; estado.palpite = null; dizer(FALAS.escolha); auto = () => { estado.palpite = 'bolhas'; }; if (!await ate(() => estado.palpite, vivo)) return; auto = null; $('palpites').hidden = true; som('toc', 0.5); juntar();
}
/* ---------- 2. Espiar e juntar ---------- */
/* Junta sozinho, um pouco de cada vez: é o "Axel, faz você!" */
function juntarPorAxel() { estado.guia = estado.guia ? null : { x: 0, y: v.alt - v.F * 0.7 }; }
async function abrir(vivo) { if (estado.cortina === 1) return vivo(); som('pof', 0.5, 0.7); return animar(1.5, u => { estado.cortina = Math.max(0.0001, u); }, vivo); }
async function juntar() {
    const vivo = novaCena(); limpar(estado.fase === 'palpite'); estado.fase = 'juntar'; espalhar(12); const f = dizer(FALAS.espia); await abrir(vivo); await f; if (!vivo()) return;
    estado.mexe = true; dizer(FALAS.junte); mao(mostraJuntar); auto = juntarPorAxel; let grandes = 0, solucos = 0, fugiu = false;
    while (vivo() && v.bolhas.length) {
        const e = await quando(['juntou', 'soluco', 'tranco', 'parou'], vivo); if (!e) return;
        if (e.tipo === 'juntou') { if (maoAte) maoAte.desde = performance.now(); if (e.n >= 5 && !fugiu && toque) { fugiu = true; dizer(FALAS.foge); } }
        else if (e.tipo === 'soluco') { if (!solucos++) dizer(FALAS.soluco); }
        else if (e.tipo === 'tranco') { grandes++; mao(null); estado.guia = null; if (grandes === 1) dizer(FALAS.subimos); }
        else if (grandes === 1 && v.bolhas.length) { await calada(vivo); if (vivo()) dizer(FALAS.saiu); mao(mostraJuntar); }
        const resta = v.bolhas.reduce((s, b) => s + b.n, 0); if (resta < 4 && (!grandes || grandes === 1 && e.tipo === 'parou')) espalhar(6);   // ninguém sai daqui sem um tranco de verdade
        else if (grandes > 1 && resta < 4) for (const b of v.bolhas) b.ligeira = true;
    }
    if (vivo()) fundo();
}
/* ---------- 3. Sem bolha ---------- */
async function fundo() {
    const vivo = novaCena(); if (estado.fase !== 'juntar') { limpar(); estado.cortina = 1; } estado.guia = null; cena.fazer('espera'); estado.fase = 'fundo'; estado.mexe = true; $('lousa').hidden = !estado.palpite; if (estado.palpite) { $('lousa-img').src = `./pintura/${estado.palpite}.webp`; $('lousa').className = ''; }
    await espera(0.7); animar(1.2, u => { estado.calor = u; }, vivo); if (!await falas(vivo, 'acabou')) return; animar(1.2, u => { estado.calor = 1 - u; }, vivo);
    estado.pede = 'fundo'; dizer(FALAS.fundo); let nasceu = 0; mao((t) => estado.pede === 'fundo' && v.bolhas.length < 5 ? naTela(Math.sin(t * 0.8) * v.L * 0.6, v.alt - v.F * 0.82) : mostraJuntar(t));
    auto = () => { if (v.bolhas.reduce((s, b) => s + b.n, 0) < 6) for (let i = 0; i < 6; i++) brotar(-0.6 * v.L + i * 0.24 * v.L, v.alt - v.F * (0.72 + 0.1 * (i % 2))); juntarPorAxel(); }; estado.brota = () => { nasceu++; };
    if (!await quando(['tranco'], vivo)) return; estado.pede = null; auto = null; mao(null); estado.guia = null; cena.fazer('alegre'); if (!await quando(['parou'], vivo)) return; const p = estado.palpite; estado.mexe = false;
    if (p) $('lousa').className = p === 'bolhas' ? 'sim' : 'nao'; if (!await falas(vivo, 'eram')) return; if (p && !await falas(vivo, { bolhas: 'sabia', fogo: 'naoFogo', agua: 'naoAgua' }[p])) return; if (!await falas(vivo, 'tioBolhas')) return; $('lousa').hidden = true;
    // o resto do gás sobe e some, e o último empurrão leva até o primeiro cantinho
    cena.fazer('espera'); sozinhas(true);
}
function brotar(x, y) { if (v.bolhas.length > 13) return; v.nascer(Math.max(-v.L + 40, Math.min(v.L - 40, x)), Math.max(v.alt - v.F * 0.9, Math.min(v.alt - v.F * 0.45, y))); som('toc', 0.4, 1.1 + Math.random() * 0.4); estado.brota?.(); }

/* ---------- O cantinho ---------- */
/* O próximo cantinho já fica pronto, lá em cima; o tranco leva a jangada até ele */
function canto(o, longe = 0) { const c = v.abrirCanto({ lado: -1, vivo: false, ...PEDRAS.media, n: PEDRAS.media.casa, ...o, y: v.alt - TETO() + longe }); c.vem = longe; return c; }
const largar = () => { for (const c of v.cantos) if (!c.vivo && c.velho) c.some = true; };
/* Um tranco sem cantinho, para chegar ao primeiro: uma bolha que sobe do fundo */
async function subirAte(vivo, novos) { v.passoFixo = LONGE; const cs = novos.map(o => canto(o, LONGE())); v.nascer(0, v.alt - v.F * 0.95, 7, { solta: true, idade: 0.36 }); if (!await quando(['parou'], vivo)) return null; for (const c of cs) c.vem = 0; return cs; }
const pose = () => estado.seguro ? 'segura' : 'espera';
/* Uma volta: os cantinhos enchem, soltam, tranco. `prox`: o que vem depois. Devolve true se a criança (ou Axel) avisou a tempo */
async function volta(vivo, cs, prox, { ouvir = false } = {}) {
    v.passoFixo = LONGE; for (const c of cs) c.vivo = true; estado.firme = false; if (ouvir) { estado.avisa = true; $('segura').hidden = false; }
    const t = await quando(['tranco'], vivo); if (!t) return null; const novos = (prox || []).map(o => canto(o, LONGE())); for (const c of cs) { c.vivo = false; c.velho = true; }
    estado.firme = !!estado.seguro; estado.avisa = false; $('segura').hidden = true; cena.fazer(estado.seguro ? 'segura' : 'susto'); if (!estado.seguro) estado.sustos++;
    if (!await quando(['parou'], vivo)) return null; for (const c of novos) c.vem = 0; v.cantos = v.cantos.filter(c => !c.velho); estado.seguro = null; cena.fazer(estado.firme ? 'alegre' : 'susto'); return { firme: estado.firme, novos };
}
function segurar(por = 'crianca') {
    if (!estado.avisa && por === 'crianca' || estado.seguro) return; estado.avisos++; const f = estado.quantoFalta ? estado.quantoFalta() : v.quantoFalta(); estado.seguro = { por, ate: aHora(f) ? Infinity : v.relogio + CANSA }; cena.fazer('segura'); som('tof', 0.6); vibrar(25); $('segura').classList.add('firme');
    if (por === 'crianca' && aHora(f)) { estado.certos = (estado.certos || 0) + 1; }
}
function cansar() { if (estado.seguro && v.relogio > estado.seguro.ate && !v.tranco) { const crianca = estado.seguro.por === 'crianca'; estado.seguro = null; if (crianca) estado.cedos++; cena.fazer('espera'); $('segura').classList.remove('firme'); som('puf', 0.35); if (crianca) estado.aoCansar?.(); } if (!estado.seguro) $('segura').classList.remove('firme'); }

/* ---------- 4. Sozinhas: olhar o ritmo ---------- */
async function sozinhas(segue = false) {
    const vivo = novaCena(); if (!segue) { limpar(); estado.cortina = 1; } estado.fase = 'sozinhas'; estado.mexe = false; const m = {}; const [a] = await subirAte(vivo, [m]) || []; if (!a) return; if (!await falas(vivo, 'sozinhas')) return;
    quando(['cheio'], vivo).then(e => e && dizer(FALAS.cheio)); let r = await volta(vivo, [a], [m]); if (!r) return; await espera(0.8); if (!vivo()) return; cena.fazer('espera');
    // meu tio, o apressado
    const vai = volta(vivo, r.novos, [m]); if (!await quando(['covinha'], vivo, e => e.i === 1)) return; dizer(FALAS.tioAgora); segurar('tio'); estado.seguro.ate = v.relogio + 2.4; if (!await ate(() => !estado.seguro || v.tranco, vivo)) return; dizer(FALAS.tioUe);
    r = await vai; if (!r) return; if (!await calada(vivo) || !await falas(vivo, 'faltava')) return; cena.fazer('espera'); segura(r.novos);
}
/* ---------- 5. Segura! ---------- */
async function segura(cs) {
    const vivo = novaCena(); if (!cs) { limpar(); estado.cortina = 1; estado.fase = 'segura'; cs = await subirAte(vivo, [{}]); if (!cs) return; } estado.fase = 'segura'; auto = null; let bons = 0; estado.aoCansar = () => { if (estado.cedos % 2 === 1) dizer(FALAS.cedo); };
    if (!await falas(vivo, 'suaVez')) return;
    for (let k = 0; ; k++) {
        const fecha = bons === 1 || k === 3, prox = fecha ? [{ n: 10 }] : [{}]; auto = avisarPorAxel; if (!k) mao(mostraBotao); const r = await volta(vivo, cs, prox, { ouvir: true }); mao(null); if (!r) return; auto = null; cs = r.novos;
        if (r.firme) { bons++; if (!await falas(vivo, bons === 1 ? 'deuTempo' : 'leu')) return; } else if (!await falas(vivo, 'surpresa')) return; cena.fazer('espera'); if (fecha) break;
    }
    grande(cs);
}
const mostraBotao = () => { if (!estado.avisa || estado.seguro || !aHora(v.quantoFalta())) return null; const b = $('segura').getBoundingClientRect(); return [b.left + b.width * 0.6, b.top + b.height * 0.55]; };
const avisarPorAxel = () => { estado.axelAvisa = true; };
/* ---------- 6. O fôlego grande ---------- */
async function grande(cs) {
    const vivo = novaCena(); if (!cs) { limpar(); estado.cortina = 1; estado.fase = 'grande'; cs = await subirAte(vivo, [{ n: 10 }]); if (!cs) return; } estado.fase = 'grande'; estado.aoCansar = null; if (!await falas(vivo, 'dez', 'trancao')) return;
    auto = avisarPorAxel; mao(mostraBotao); v.passoFixo = () => LONGE() * 3.4; for (const c of cs) c.vivo = true; estado.avisa = true; $('segura').hidden = false; let avisou = false;
    quando(['cheio'], vivo).then(e => { if (e && !estado.seguro) dizer(FALAS.segura).then(() => { if (vivo() && !estado.seguro && !v.tranco) segurar('hans'); }); });
    const t = await quando(['tranco'], vivo); if (!t) return; for (const c of cs) c.vivo = false; mao(null); auto = null; avisou = !!estado.seguro; estado.avisa = false; $('segura').hidden = true; if (!avisou) segurar('hans'); estado.seguro.ate = Infinity; cena.fazer('segura'); v.tranco.T = 4.6; estado.vento = true;
    animar(4.2, u => { estado.luz = u; }, vivo); await espera(2); if (!vivo()) return; dizer(FALAS.luz); if (v.tranco && !await quando(['parou'], vivo)) return; estado.vento = false; estado.seguro = null; cena.fazer('alegre'); if (!await calada(vivo) || !await falas(vivo, 'nunca')) return; fim(true);
}

/* ---------- Jogar de novo ---------- */
/* Pergunta com duas figuras: devolve a escolhida */
async function perguntar(vivo, opcoes, certo) { let r = null; const d = $('qual'); d.replaceChildren(...opcoes.map(([v, html, rotulo]) => { const b = document.createElement('button'); b.type = 'button'; b.dataset.v = v; b.setAttribute('aria-label', rotulo); b.innerHTML = html; b.onclick = () => { r = v; }; return b; })); d.hidden = false; auto = () => { r = certo; }; const ok = await ate(() => r, vivo); auto = null; d.hidden = true; return ok ? r : null; }
const fila = (n) => `<span class="fila">${'<i></i>'.repeat(n)}<b>!</b></span>`;
async function pedras() {
    const vivo = novaCena(); limpar(); estado.luz = 0; estado.cortina = 1; estado.fase = 'pedras'; const rala = { ...PEDRAS.rala, n: PEDRAS.rala.casa }, grossa = { ...PEDRAS.grossa, n: PEDRAS.grossa.casa }; let cs = await subirAte(vivo, [rala]); if (!cs) return;
    $('lousa').className = 'par'; $('lousa-img').src = './pintura/mel.webp'; $('lousa').hidden = false; estado.calor = 0.4; if (!await falas(vivo, 'pedras')) return; let r = null; estado.aoCansar = () => { if (estado.cedos % 2 === 1) dizer(FALAS.cedo); };
    auto = avisarPorAxel; r = await volta(vivo, cs, [grossa], { ouvir: true }); if (!r) return; auto = null; cs = r.novos; await espera(0.9); if (!vivo()) return; cena.fazer('espera'); $('lousa-img').src = './pintura/massa.webp'; tela.respirar(); estado.calor = 0; dizer(FALAS.pausa);
    if (!await perguntar(vivo, [['curta', fila(2), 'Mais curta'], ['comprida', fila(8), 'Mais comprida']], 'comprida')) return; auto = avisarPorAxel; r = await volta(vivo, cs, [rala], { ouvir: true }); if (!r) return; auto = null; if (!await falas(vivo, 'grossa')) return; cena.fazer('espera');
    // e agora as duas, uma depois da outra: quem lê a pedra sabe quanto esperar
    cs = r.novos; for (const [f, prox] of [['mel', grossa], ['massa', null]]) { $('lousa-img').src = `./pintura/${f}.webp`; estado.calor = f === 'mel' ? 0.4 : 0; auto = avisarPorAxel; r = await volta(vivo, cs, prox && [prox], { ouvir: true }); if (!r) return; auto = null; if (!await falas(vivo, r.firme ? (prox ? 'deuTempo' : 'leu') : 'surpresa')) return; cena.fazer('espera'); cs = r.novos; } $('lousa').hidden = true; fim(false);
}
async function dois() {
    const vivo = novaCena(); limpar(); estado.luz = 0; estado.cortina = 1; estado.fase = 'dois'; const par = () => [{ lado: -1, n: 2 }, { lado: 1, n: 6 }]; let cs = await subirAte(vivo, par()); if (!cs) return; if (!await falas(vivo, 'dois')) return; let bons = 0;
    // o aviso vale depois do segundo soluço: daí em diante, o próximo é o trancão
    for (let k = 0; ; k++) {
        const g = cs[1]; estado.quantoFalta = () => g.gas >= 3.99 || g.falta !== null || v.bolhas.some(b => b.n > 3) ? 0 : 99; estado.aoCansar = null; let disse = false; const o = (e) => { if (!vivo()) return true; if (e.tipo === 'soluco' && estado.seguro && !disse) { disse = true; dizer(FALAS.doisNao); } return e.tipo === 'parou'; }; o.morre = () => !vivo(); ouvintes.push(o);
        auto = avisarPorAxel; const ultimo = bons === 1 || k === 2, r = await volta(vivo, cs, ultimo ? null : par(), { ouvir: true }); estado.quantoFalta = null; if (!r) return; auto = null; cs = r.novos; if (r.firme) bons++; if (!await falas(vivo, r.firme ? (bons === 1 ? 'doisSim' : 'leu') : 'surpresa')) return; cena.fazer('espera'); if (ultimo) break;
    }
    fim(false);
}
async function vulcao() {
    const vivo = novaCena(); limpar(); estado.luz = 0; estado.cortina = 1; estado.fase = 'vulcao'; const o = () => ({ n: estado.casa, forma: 8 }); let cs = await subirAte(vivo, [o()]); if (!cs) return; estado.escolhe = cs[0]; let ok = false; $('pronto').hidden = false; $('pronto').onclick = () => { ok = true; }; dizer(FALAS.vulcao);
    mao((t) => { const [x, y] = v.covinha(cs[0], 4 + Math.round((Math.sin(t * 1.2) + 1) * 1.5)); return naTela(x, y); }); if (!await ate(() => ok, vivo)) return; mao(null); $('pronto').hidden = true; estado.casa = cs[0].n; estado.escolhe = null; som('pof', 0.5, 0.7); await animar(0.9, u => { estado.cortina = 1 - u; }, vivo); if (!vivo()) return; estado.cortina = 0;
    dizer(FALAS.passe); $('passar').hidden = false; let pegou = false; $('peguei').onclick = () => { pegou = true; }; if (!await ate(() => pegou, vivo)) return; $('passar').hidden = true; dizer(FALAS.conte); await calada(vivo); let r = await volta(vivo, cs, [o()]); if (!r) return; await espera(0.8); cena.fazer('espera'); let bons = 0;
    for (let k = 0; k < 4 && !bons; k++) { auto = avisarPorAxel; r = await volta(vivo, r.novos, [o()], { ouvir: true }); if (!r) return; auto = null; if (r.firme) bons++; else { if (!await falas(vivo, 'surpresa')) return; cena.fazer('espera'); } }
    som('pof', 0.5, 0.7); await animar(1.2, u => { estado.cortina = Math.max(0.0001, u); }, vivo); if (!await falas(vivo, bons ? 'semVer' : 'cheio')) return; fim(false);
}
const ritmo = [];
function fim(historia) { novaCena(); estado.fase = 'fim'; estado.mexe = false; estado.aoCansar = null; $('segura').hidden = $('lousa').hidden = true; $('fim').hidden = false; cena.fazer('alegre'); if (historia) avisar('feito'); const o = [...ritmo].sort((a, b) => a - b); if (o.length) $('ritmo').textContent = `teste: ${o[o.length >> 1]} quadros por segundo; no pior momento, ${o[Math.floor(o.length * 0.05)]}; nitidez ${tela.nivel}`; }

/* ---------- Toques ---------- */
const avisar = (o) => { if (parent !== window) parent.postMessage({ laboratorio: 'folego', acao: o }, location.origin); };
function ligarToques() {
    const c = $('tela');
    c.addEventListener('pointerdown', (e) => {
        acordar(); if (toque) return; try { c.setPointerCapture(e.pointerId); } catch { /* toque simulado */ } const [x, y] = noMundo(e.clientX, e.clientY); if (maoAte) maoAte.desde = performance.now();
        if (estado.escolhe) { const a = estado.escolhe; let m = null; for (let i = 0; i < a.forma; i++) { const [cx, cy] = v.covinha(a, i), d = Math.hypot(cx - x, cy - y); if (d < 48 && (!m || d < m.d)) m = { d, i }; } if (m) { a.n = Math.max(4, m.i + 1); nota(m.i); cena.piscar(a, m.i); } return; }
        if (estado.avisa && y > v.alt - 30 && Math.abs(x) < 230) return segurar();
        if (!estado.mexe) return; toque = { id: e.pointerId, x, y, y0: y - v.alt }; estado.guia = null;
        if (estado.pede === 'fundo' && y < v.alt - 40 && !v.bolhas.some(b => Math.hypot(b.x - x, b.y - y) < v.r(b) + 26)) brotar(x, y);
    });
    c.addEventListener('pointermove', (e) => { if (!toque || e.pointerId !== toque.id) return; const [x, y] = noMundo(e.clientX, e.clientY); if (y < v.alt) cena.arrastar(x, y, Math.max(-46, Math.min(46, (x - toque.x) * 1.5)), Math.max(-46, Math.min(46, (y - toque.y) * 1.5))); toque.x = x; toque.y = y; if (maoAte) maoAte.desde = performance.now(); });
    const solto = (e) => { if (toque && e.pointerId === toque.id) toque = null; }; c.addEventListener('pointerup', solto); c.addEventListener('pointercancel', solto); addEventListener('contextmenu', (e) => e.preventDefault());
    for (const b of document.querySelectorAll('#palpites button')) b.onclick = () => { acordar(); estado.palpite = b.dataset.v; };
    for (const b of document.querySelectorAll('[data-jogo]')) b.onclick = () => { acordar(); ({ pedras, dois, vulcao })[b.dataset.jogo](); };
    $('segura').addEventListener('pointerdown', (e) => { e.preventDefault(); acordar(); segurar(); }); $('segura').onclick = () => segurar();
    $('ajuda').onclick = () => { acordar(); auto?.(); };
    $('repetir').onclick = () => { if (falaAtual && !Voz.falando) { falante = falaAtual[0]; Voz.repetir(falante === 'hans' ? 'tio' : falante, falaAtual[1]); } };
    $('voz').onclick = () => { const l = Voz.alternar(); $('voz').textContent = l ? '🔊' : '🔇'; $('voz').setAttribute('aria-pressed', String(l)); };
    $('sair').onclick = () => { Voz.calar(); if (parent !== window) avisar('sair'); else location.href = '../../parte-3.html'; };
    $('seguir').onclick = () => { Voz.calar(); if (parent !== window) avisar('seguir'); else location.href = '../../parte-3.html'; };
}

/* ---------- A cada quadro ---------- */
function acontecer(e) {
    if (e.tipo === 'juntou') { som('tof', 0.45, Math.max(0.55, 1.7 - e.n * 0.11)); vibrar(12); }
    else if (e.tipo === 'soluco') { som('puf', 0.4, 1.5); cena.baforada(2 + e.n, e.x, 0.45); if (e.n > 1) som('toc', 0.4, 0.8); }
    else if (e.tipo === 'tranco') { som('tum', 0.9, 0.62 - Math.min(0.2, e.n * 0.015)); som('pof', 0.6, 0.6); vibrar([40, 30, 90]); estado.trancos.push(e.n); if (!estado.avisa && !estado.seguro && ['juntar', 'fundo'].includes(estado.fase)) cena.fazer(estado.trancos.length === 1 ? 'susto' : 'alegre'); }
    else if (e.tipo === 'escapou') { som('puf', 0.8, 0.7); cena.baforada(8 + Math.min(10, e.n), 0, 1); }
    else if (e.tipo === 'parou') { som('tof', 0.4, 0.7); if (estado.fase === 'juntar') setTimeout(() => estado.fase === 'juntar' && !v.tranco && cena.fazer('espera'), 1100); }
    else if (e.tipo === 'covinha') { const g = e.canto.lado > 0; nota(e.i, g && v.cantos.filter(c => c.vivo).length > 1 ? 12 : 0); cena.piscar(e.canto, e.i); pulso = 1; }
    else if (e.tipo === 'soltou') { som('tof', 0.6, 0.6); som('pof', 0.35, 1.2); }
    ouvintes = ouvintes.filter(o => !o(e));
}
let resto = 0;
function desenhar(dt, t) {
    if (estado.fase === 'abrindo') return; const H = 1 / 60; resto = Math.min(0.1, resto + dt * (RAPIDO ? 3 : 1)); let dedo = null;
    if (toque && estado.mexe) { toque.y += 0; dedo = toque; } else if (estado.guia && estado.mexe) { const g = estado.guia, b = v.bolhas.filter(b => b.n < 5 && !b.solta); if (b.length < 1 || v.tranco) estado.guia = null; else { const a = b.sort((p, q) => Math.hypot(p.x - g.x, p.y - g.y) - Math.hypot(q.x - g.x, q.y - g.y)), junto = a.find(p => Math.hypot(p.x - g.x, p.y - g.y) > 26) || a[0], k = Math.min(1, dt * 260 / (Math.hypot(junto.x - g.x, junto.y - g.y) || 1)); g.x += (junto.x - g.x) * k; g.y += (junto.y - g.y) * k; dedo = g; cena.arrastar(g.x, g.y, 6, 0); } }
    let passos = 0; while (resto >= H && passos++ < 20) { resto -= H; const sobe = v.alt; for (const e of v.passo(H, dedo)) acontecer(e); if (v.alt !== sobe && dedo) dedo.y += v.alt - sobe; }
    ouvintes = ouvintes.filter(o => !o.morre?.());
    if (estado.axelAvisa && (!estado.avisa || estado.seguro)) estado.axelAvisa = estado.avisa && !estado.seguro; if (estado.axelAvisa && aHora(estado.quantoFalta ? estado.quantoFalta() : v.quantoFalta())) { estado.axelAvisa = false; segurar(); }
    cansar(); cam += (v.alt - cam) * (1 - Math.exp(-dt * (v.tranco ? 4.2 : 6) * (RAPIDO ? 3 : 1))); if (v.alt - cam > R(150, 80)) cam = v.alt - R(150, 80); pulso = Math.max(0, pulso - dt * 1.8);
    cena.pintar(v, { anc, U, cam, cortina: estado.cortina, pulso: estado.cortina < 1 ? pulso : 0, luz: estado.luz, calor: estado.calor, escolhe: estado.escolhe, larg: R(540, 560), rebolo: estado.seguro && estado.seguro.ate !== Infinity ? Math.sin(t * 40) * 0.008 : 0 }, dt, t); moverMao(t); const a = $('ajuda'), some = !auto || estado.fase === 'fim'; if (a.hidden !== some) a.hidden = some;
}

/* ---------- Abrir ---------- */
(async () => {
    tela = new Tela($('tela'), { nivel: q.has('q') ? Number(q.get('q')) : null }); cena = new Cena(tela); tela.aoContar = (n) => { ritmo.push(n); if (q.get('medir') === '1') { $('medida').hidden = false; $('medida').textContent = `${n} q/s · nitidez ${tela.nivel}`; } };
    await carregar(tela, f => window.arrumando?.(0.85 + f * 0.14)); v = new Vulcao({}); tela.aoMedir = medir; medir(); tela.desenhar = desenhar; ligarToques(); window.arrumando?.(1);
    window.LAB = { estado, tela, cena, naTela, noMundo, ajudar: () => auto?.(), get v() { return v; }, get cam() { return cam; }, get auto() { return !!auto; }, botaoAjuda: () => !!auto };
    $('abrindo').classList.add('pronto'); setTimeout(() => $('abrindo').remove(), 600);
    const f = q.get('fase'); ({ juntar, fundo, sozinhas: () => sozinhas(), segura: () => segura(), grande: () => grande(), pedras, dois, vulcao }[f] || palpite)(); setTimeout(() => Voz.preparar(), 3000);
})().catch((e) => { console.error(e); window.falhou?.(); });
