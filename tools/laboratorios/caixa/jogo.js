// Laboratório 2 — A caixa que não abre. Um verbo só, balançar: uma caixa fechada e a gêmea aberta se movem juntas; a criança
// põe um suspeito na gêmea e vê se as duas fazem igual. A última, a de Grauben, não abre: ali só cabe palpite.
// Ficha: docs/cadernos/viagem-classico-parte-1.md §7. Testes: ?fase=1|2|3|grauben|esconder, ?q=0..4, ?rapido=1
import * as THREE from 'three';
import { Palco } from '../nucleo/palco.js';
import { Voz, RAPIDO } from '../nucleo/voz.js';
import { Boneco } from '../nucleo/pintura.js';
import { criarTio, carregarTio } from '../areias/tio.js';
import { Gangorra, COISAS, combinam, ANGULO, MEIA } from './fisica.js';
import { criarCena, coisa, LADO, ALT } from './cena.js';
import { RODADAS, OUTRAS, DE_GRAUBEN, FALAS } from './dados.js';
import GRAVADAS from './voz/indice.json';

const $ = (id) => document.getElementById(id), q = new URLSearchParams(location.search);
const espera = (s) => new Promise(r => setTimeout(r, RAPIDO ? Math.min(50, s * 100) : s * 1000));
const estado = { fase: 'abrindo', dentro: null, suspeito: null, mexidas: 0, batidas: 0, riscados: [], combinaram: [], enganos: 0, aberta: false, fim: false };
const g = new Gangorra();
let palco, cena, tio, axel, cena_ = 0, auto = null, mesa = [], toque = null, falaAtual = null, maoAte = null, fechada, relogio = 0, solta = 0, ultimoLado = 0, tique = 0, tioFora = 0, tapete = null, pronto = null;

const sons = {};
for (const s of ['toc', 'tum', 'tlim', 'tof', 'puf', 'tique', 'abre']) { const a = new Audio(`./som/${s}.mp3`); a.preload = 'auto'; sons[s] = [a, a.cloneNode()]; }
const som = (s, v = 0.7) => { if (!Voz.ligada) return; const par = sons[s], a = par[0].paused ? par[0] : par[1]; a.volume = Math.min(1, Math.max(0, v)); try { a.currentTime = 0; } catch { /* ainda carregando */ } a.play().catch(() => {}); };

Voz.gravadas = GRAVADAS;
Voz.aoFalar = (quem, texto) => {
    $('fala').hidden = false; $('texto').textContent = texto; const i = $('quem'); i.src = `./img/${quem}.webp`; i.alt = quem === 'tio' ? 'Meu tio' : 'Axel';
    i.classList.remove('fala'); void i.offsetWidth; i.classList.add('fala'); if (tio) { tio.falar(quem === 'tio'); axel.falar(quem === 'axel'); }
};
const novaCena = () => { const c = ++cena_; auto = null; mao(null); pronto = null; return () => c === cena_; };
async function dizer(f, vivo) { falaAtual = f; const ok = await Voz.falar(...f); if (ok && tio) { tio.falar(false); axel.falar(false); } return ok && (!vivo || vivo()); }
const ate = async (f, vivo) => { while (!f()) { await espera(0.08); if (!vivo()) return false; } return vivo(); };

/* ---------- Tela ---------- */
const alcas = () => { try { return parent !== window && parent.document.body.classList.contains('barras-auto'); } catch { return false; } };
function arrumarTela() {
    const folga = alcas() ? 40 : 0; document.body.classList.toggle('alcas', !!folga);
    const h = palco.h - folga;
    palco.enquadrar(palco.emPe ? { alvo: [0, 1.6, 0.4], dir: [0, 0.44, 1], largura: 7.4, altura: 7.4, cx: 0.5, cy: 0.55 } : { alvo: [0, 1.62, 0.5], dir: [0, 0.4, 1], largura: 10, altura: 6.25, cx: 0.5, cy: (h - 100) / 2 / palco.h + 0.01, rh: (h - 96) / palco.h });
    const poe = (el, x, y) => { el.style.left = `${x}px`; el.style.top = `${y}px`; };
    poe($('escolha'), palco.w / 2, h - 142);
}
const naTela = (x, y, z) => palco.naTela(new THREE.Vector3(x, y, z));
function mao(gesto) { maoAte = gesto ? { gesto, desde: performance.now() } : null; $('mao').style.opacity = 0; }
function moverMao(t) {
    if (!maoAte || toque || performance.now() - maoAte.desde < 1800) { $('mao').style.opacity = 0; return; }
    const p = maoAte.gesto(t); if (!p) { $('mao').style.opacity = 0; return; }
    $('mao').style.opacity = p[2] ?? 1; $('mao').style.transform = `translate(${p[0] - 22}px, ${p[1] - 6}px)`;
}
const gestoBalanco = (t) => { const [x, y] = naTela(0, ALT, 0.7); return [x + Math.sin(t * 2.6) * palco.w * 0.14, y]; };
const gestoSuspeito = (n) => (t) => { const s = mesa.find(o => o.nome === n && !o.fora); if (!s) return null; const u = (t * 0.45) % 1, e = u < 0.7 ? u / 0.7 : 1, a = naTela(s.casa.x, 0.3, s.casa.z), b = naTela(LADO, ALT, 0); return [a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e, u > 0.9 ? 0 : 1]; };

/* ---------- As caixas ---------- */
function encher(c, lado, nome) {   // o objeto da caixa fechada existe desde já; só aparece quando ela abre
    if (c.coisa) { c.g.remove(c.coisa); c.coisa = null; }
    lado.por(nome === 'nada' ? null : nome); if (nome && nome !== 'nada' && nome !== 'segredo') { c.coisa = coisa(nome); c.g.add(c.coisa); }
}
function nivelar() { g.nivelar(); for (const p of cena.papeis) p.limpar(); estado.mexidas = estado.batidas = 0; ultimoLado = 0; }
function porMesa(nomes) {
    for (const s of mesa) cena.grupo.remove(s.g);
    const n = nomes.length, passo = Math.min(2.7, (palco.emPe ? 6.6 : 8.4) / n);
    mesa = nomes.map((nome, k) => { const o = coisa(nome), casa = new THREE.Vector3((k - (n - 1) / 2) * passo, 0, 3.05); o.position.set(casa.x, 3, casa.z); if (COISAS[nome]?.meia > 1.05) o.scale.setScalar(0.82); cena.grupo.add(o); return { nome, g: o, casa, y: 3, vy: 0, voa: null, fora: false, k }; });
}
/* Leva um suspeito da mesa à gêmea; o que estava lá volta */
function porNaGemea(nome) {
    if (estado.aberta || estado.fim) return;
    const s = mesa.find(o => o.nome === nome); if (!s || s.fora) return;
    for (const o of mesa) if (o.dentro) { o.dentro = false; o.g.visible = true; o.g.position.set(LADO, 2.6, 0.4); o.voa = 0; }
    s.dentro = true; s.voa = null; s.g.visible = nome === 'nada'; if (nome === 'nada') { s.g.visible = false; }
    encher(cena.gemea, g.b, nome); estado.suspeito = nome; nivelar(); solta = relogio; $('cordao').hidden = true; som('toc', 0.35); mao(gestoBalanco);
}
function tirarDaGemea() { for (const o of mesa) if (o.dentro) { o.dentro = false; o.g.visible = !o.fora; } encher(cena.gemea, g.b, null); estado.suspeito = null; }
const testado = () => estado.suspeito && estado.mexidas >= 3;
/* Balanço de demonstração: devolve quando termina */
async function balancarSozinha(vivo, vezes = 4) { for (let k = 0; k < vezes; k++) { g.alvo = ANGULO * (k % 2 ? -1 : 1); await espera(0.85); if (!vivo()) return; } g.alvo = 0; solta = relogio; await espera(1.1); }
function diferenca() { const a = COISAS[estado.dentro], b = COISAS[estado.suspeito]; if (g.balanca && (a?.peso || 0) !== (b?.peso || 0)) return 'peso'; return a && b && !!a.rola !== !!b.rola ? 'anda' : 'som'; }
const nada = (n) => n === 'nada' ? null : n;

/* ---------- Rodadas ---------- */
function limparMesa() { porMesa([]); tirarDaGemea(); fechada.alvo = 0; estado.aberta = false; estado.dentro = null; $('cordao').hidden = $('escolha').hidden = $('fim').hidden = true; nivelar(); }
async function brinquedo() {
    const vivo = novaCena(); estado.fase = 'brinquedo'; limparMesa(); g.balanca = false; fechada.abre = fechada.alvo = 1; encher(fechada, g.a, 'madeira'); estado.dentro = 'madeira';
    if (!await dizer(FALAS.abertura, vivo)) if (!vivo()) return; if (!await dizer(FALAS.treino, vivo)) if (!vivo()) return;
    dizer(FALAS.balance); mao(gestoBalanco); auto = () => { auto = null; balancarSozinha(vivo, 5); };
    if (!await ate(() => estado.batidas >= 3, vivo)) return;
    await dizer(FALAS.rola, vivo); if (!vivo()) return; fechada.alvo = 0; som('tof', 0.5); estado.batidas = 0; await dizer(FALAS.tampa, vivo); if (!vivo()) return;
    mao(gestoBalanco); auto = () => { auto = null; balancarSozinha(vivo, 5); };
    if (!await ate(() => estado.batidas >= 2, vivo)) return;
    await dizer(FALAS.aindaLa, vivo); if (vivo()) rodada(0, RODADAS);
}
async function esconder(n, dentro, vivo) {
    limparMesa(); axel.fazer('tapa'); tio.fazer('esconde'); await dizer(n === 0 ? FALAS.esconde : n === 1 ? FALAS.esconde2 : FALAS.esconde3, vivo); if (!vivo()) return false;
    fechada.sai = 1; await espera(0.5); if (!vivo()) return false; encher(fechada, g.a, dentro); estado.dentro = dentro; fechada.sai = 0; await espera(0.6); tio.fazer(null); axel.fazer(null); return vivo();
}
async function rodada(n, lista) {
    const vivo = novaCena(), r = lista[n]; estado.fase = `rodada${n + 1}`; estado.enganos = 0; estado.fim = false; g.balanca = n > 0 || lista !== RODADAS;
    if (!await esconder(n, r.dentro, vivo)) return; porMesa(r.suspeitos); nivelar();
    auto = async () => { const f = auto; auto = null; if (estado.suspeito !== r.dentro) porNaGemea(r.dentro); await balancarSozinha(vivo, 4); if (vivo()) { if (estado.fase === `rodada${n + 1}`) puxar(); auto = f; } };
    pronto = async () => {   // puxou o cordão
        if (combinam(nada(estado.dentro), nada(estado.suspeito))) return abrir(n, lista, vivo);
        estado.enganos++; const s = mesa.find(o => o.dentro); mao(null); $('cordao').hidden = true; await dizer(estado.enganos === 1 ? FALAS.segura : FALAS.enganos[diferenca()], vivo); if (!vivo()) return;
        nivelar(); await balancarSozinha(vivo, 4); if (!vivo()) return; await dizer(FALAS.enganos[diferenca()], vivo); if (!vivo()) return; tirarDaGemea(); if (s) s.voa = 0;
        if (estado.enganos >= 2 && s && mesa.filter(o => !o.fora).length > 2) { s.fora = true; }
        mao(gestoSuspeito(r.dentro));
    };
    if (r.primeiro) {
        await dizer(FALAS.gemea, vivo); if (!vivo()) return; if (!estado.suspeito) porNaGemea(r.primeiro);
        if (!await ate(() => testado() || estado.suspeito !== r.primeiro, vivo)) return;
        if (estado.suspeito === r.primeiro) { await dizer(FALAS.diferente, vivo); if (!vivo()) return; if (estado.suspeito === r.primeiro) { tirarDaGemea(); mao(gestoSuspeito(r.dentro)); } }
    } else {
        mao(gestoSuspeito(r.suspeitos[0])); await dizer(FALAS.teste, vivo); if (!vivo()) return;
        if (r.dentro === 'nada') { if (!await ate(() => estado.mexidas >= 3 || estado.aberta, vivo)) return; if (!estado.aberta) await dizer(FALAS.muda, vivo); }
        else if (n === 1) { if (!await ate(() => testado(), vivo)) return; await dizer(FALAS.pratos, vivo); }
    }
}
async function abrir(n, lista, vivo) {
    estado.aberta = true; auto = null; mao(null); $('cordao').hidden = true; $('ajuda').hidden = true; g.alvo = 0; som('abre', 0.8); fechada.alvo = 1; palco.tremor = 0.6; axel.fazer('espanto'); tio.fazer('espirro');
    await espera(0.9); if (!vivo()) return; tio.fazer(null); await dizer(FALAS.acertos[estado.dentro], vivo); if (!vivo()) return;
    if (estado.dentro === 'nada') await dizer(FALAS.esqueci, vivo); else if (n === 0) await dizer(FALAS.comoSabia, vivo); if (!vivo()) return;
    axel.fazer(null); await espera(0.6); if (!vivo()) return; $('ajuda').hidden = false;
    if (n + 1 < lista.length) rodada(n + 1, lista); else if (lista === RODADAS) grauben(); else final(false);
}
function puxar() { if (pronto && testado() && !estado.aberta) { const f = pronto; f(); } }

/* ---------- A caixa de Grauben ---------- */
async function grauben() {
    const vivo = novaCena(); estado.fase = 'grauben'; estado.riscados = []; estado.combinaram = []; limparMesa(); g.balanca = true;
    fechada.sai = 1; await espera(0.5); if (!vivo()) return; fechada.g.visible = false; fechada = cena.dela; fechada.vem = 1; encher(fechada, g.a, 'segredo'); estado.dentro = 'segredo'; $('ajuda').hidden = false;
    await dizer(FALAS.grauben, vivo); if (!vivo()) return;
    tique = 1; tioFora = 0; auto = () => { tioFora = 1; }; mao(() => { const [x, y] = naTela(tio.grupo.position.x, tio.grupo.position.y + 3.4, -2.4); return [x + (performance.now() / 9 % 70), y]; });
    dizer(FALAS.tique); if (!await ate(() => tioFora === 1, vivo)) return; auto = null; mao(null); tique = 0; await dizer(FALAS.bolso, vivo); if (!vivo()) return; await dizer(FALAS.relogioNao, vivo); if (!vivo()) return;
    tioFora = 0; porMesa(DE_GRAUBEN.nao); mao(gestoSuspeito('pedra')); dizer(FALAS.podeSer);
    const testa = async (nomes, depois) => {
        while (vivo()) {
            auto = async () => { const f = auto; auto = null; const s = estado.suspeito && !estado.riscados.includes(estado.suspeito) ? estado.suspeito : nomes.find(k => !estado.riscados.includes(k) && !estado.combinaram.includes(k)); if (s) { if (s !== estado.suspeito) porNaGemea(s); await balancarSozinha(vivo, 4); } if (vivo()) auto = f; };
            if (!await ate(() => testado() && !toque && relogio - solta > 0.9 && !estado.riscados.includes(estado.suspeito) && !estado.combinaram.includes(estado.suspeito), vivo)) return false;
            if (await depois(estado.suspeito)) return true;
        }
        return false;
    };
    if (!await testa(DE_GRAUBEN.nao, async (s) => { estado.riscados.push(s); await dizer(FALAS.risca[s], vivo); if (!vivo()) return true; const o = mesa.find(k => k.nome === s); tirarDaGemea(); if (o) { o.g.visible = true; o.g.position.set(LADO, 2.4, 0.4); o.voa = 0; o.riscado = true; riscar(o); } const f = mesa.find(k => !k.riscado); if (f) mao(gestoSuspeito(f.nome)); return estado.riscados.length === 3; }) || !vivo()) return;
    await dizer(FALAS.chegam, vivo); if (!vivo()) return; porMesa(DE_GRAUBEN.sim); mao(gestoSuspeito('regua'));
    if (!await testa(DE_GRAUBEN.sim, async (s) => { estado.combinaram.push(s); axel.fazer(estado.combinaram.length > 1 ? 'espanto' : null); await dizer(estado.combinaram.length > 1 ? FALAS.combinaOutra : FALAS.combina, vivo); axel.fazer(null); return estado.combinaram.length === 2; }) || !vivo()) return;
    estado.fase = 'palpite'; $('escolha').hidden = false; auto = () => palpite(false); dizer(FALAS.palpite);
}
async function palpite(outra) {
    if (estado.fase !== 'palpite') return; const vivo = novaCena(); estado.fase = 'despedida'; estado.palpite = outra ? 'outra coisa' : estado.suspeito; $('escolha').hidden = true; $('ajuda').hidden = true;
    if (outra) await dizer(FALAS.outraCoisa, vivo); if (!vivo()) return; await espera(outra ? 2.5 : 0.2);
    for (const f of ['anotado', 'resumo', 'terra', 'barriga']) { if (!vivo()) return; await dizer(FALAS[f], vivo); } if (vivo()) final(true);
}
function final(historia) { estado.fase = 'fim'; estado.fim = true; $('ajuda').hidden = true; $('seguir').hidden = false; $('fim').hidden = false; if (historia) avisar('feito'); const o = [...ritmo].sort((a, b) => a - b); if (o.length) $('ritmo').textContent = `teste: ${o[o.length >> 1]} quadros por segundo; no pior momento, ${o[Math.floor(o.length * 0.05)]}; nitidez ${palco.nivel}`; }
function riscar(o) { const e = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color: '#d8402f', depthTest: false, transparent: true, toneMapped: false }); for (const s of [-1, 1]) { const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 1.15, 4, 8), m); b.rotation.z = s * 0.8; b.renderOrder = 9; e.add(b); } e.position.set(0, 0.4, 0.5); o.g.add(e); }

/* ---------- Agora você esconde ---------- */
async function voceEsconde() {
    const vivo = novaCena(); estado.fase = 'esconder'; estado.fim = false; if (fechada === cena.dela) { fechada.vem = 0; encher(fechada, g.a, null); fechada = cena.fechada; fechada.g.visible = true; } limparMesa(); g.balanca = true; fechada.sai = 0; fechada.alvo = 1; $('ajuda').hidden = true;
    const todos = ['madeira', 'metal', 'chaves', 'almofada', 'nada'].slice(0, 5); porMesa(todos); estado.escolhendo = true; tio.fazer(null); dizer(FALAS.voceEsconde);
    if (!await ate(() => !estado.escolhendo, vivo)) return; const dentro = estado.escondido; const o = mesa.find(k => k.nome === dentro); if (o) o.g.visible = false; encher(fechada, g.a, dentro); som('toc', 0.4); await espera(0.7); fechada.alvo = 0; som('tof', 0.5); await dizer(FALAS.passeTablet, vivo); if (!vivo()) return;
    estado.dentro = dentro; porMesa(todos); nivelar(); $('ajuda').hidden = false; estado.enganos = 0;
    pronto = async () => { if (combinam(nada(estado.dentro), nada(estado.suspeito))) return abrir(9, [], vivo); $('cordao').hidden = true; await dizer(FALAS.enganos[diferenca()], vivo); if (vivo()) tirarDaGemea(); };
    auto = async () => { const f = auto; auto = null; porNaGemea(dentro); await balancarSozinha(vivo, 4); if (vivo()) { puxar(); auto = f; } }; mao(gestoBalanco);
}

/* ---------- Toques ---------- */
const avisar = (o) => { if (parent !== window) parent.postMessage({ laboratorio: 'caixa', acao: o }, location.origin); };
function suspeitoEm(x, y) { let m = null; for (const s of mesa) if (!s.dentro && !s.fora && s.voa === null && s.g.visible) { const [a, b] = naTela(s.g.position.x, s.g.position.y + 0.25, s.g.position.z), d = Math.hypot((a - x) * 0.8, b - y); if (d < Math.max(44, Math.min(72, palco.w * 0.1)) && (!m || d < m.d)) m = { s, d }; } return m && m.s; }
function ligarToques() {
    const tela = $('tela'), plano = new THREE.Plane(), raio = new THREE.Raycaster(), P = new THREE.Vector3();
    const noPlano = (x, y, z) => { raio.setFromCamera(new THREE.Vector2(x / palco.w * 2 - 1, 1 - y / palco.h * 2), palco.camera); plano.set(new THREE.Vector3(0, 0, 1), -z); return raio.ray.intersectPlane(plano, P); };
    tela.addEventListener('pointerdown', (e) => {
        if (toque) return; tela.setPointerCapture(e.pointerId); const x = e.clientX, y = e.clientY; toque = { id: e.pointerId, x0: x, y0: y, x, y, s: null, tio: false, laco: false };
        if (maoAte) maoAte.desde = performance.now();
        if (estado.fase === 'grauben' && tique) { const [a, b] = naTela(tio.grupo.position.x, tio.grupo.position.y + 3.4, -2.4); if (Math.hypot(a - x, (b - y) * 0.6) < palco.w * 0.17) { toque.tio = true; return; } }
        toque.s = suspeitoEm(x, y);
        if (!toque.s && fechada === cena.dela) { const [a, b] = naTela(-LADO, ALT + 0.85, 0); toque.laco = Math.hypot(a - x, b - y) < 46; }
    });
    tela.addEventListener('pointermove', (e) => {
        if (!toque || e.pointerId !== toque.id) return; toque.x = e.clientX; toque.y = e.clientY;
        if (toque.tio) { if (toque.x - toque.x0 > 34) tioFora = 1; return; }
        if (toque.s) { if (Math.hypot(toque.x - toque.x0, toque.y - toque.y0) > 8) { const s = toque.s, p = noPlano(toque.x, toque.y, 1.6); if (p) { s.leva = true; s.g.position.set(p.x, Math.max(0, p.y - 0.2), 1.6); } } return; }
        if (estado.aberta || estado.fim) return; const d = toque.x - toque.x0; g.alvo = Math.max(-1, Math.min(1, d / Math.min(170, palco.w * 0.17))) * ANGULO;
        // arrasto longo: o ponto de apoio acompanha o dedo, para a volta responder logo
        const lim = Math.min(170, palco.w * 0.17); if (Math.abs(d) > lim) toque.x0 = toque.x - Math.sign(d) * lim;
    });
    const solto = (e) => {
        if (!toque || e.pointerId !== toque.id) return; const t = toque; toque = null; if (maoAte) maoAte.desde = performance.now(); const parado = Math.hypot(e.clientX - t.x0, e.clientY - t.y0) < 12;
        if (t.tio) { if (parado) tioFora = 1; return; }
        if (t.s) {
            const s = t.s; s.leva = false; if (estado.escolhendo) { estado.escondido = s.nome; estado.escolhendo = false; return; }
            const [a, b] = naTela(LADO, ALT, 0); if (parado || Math.hypot(e.clientX - a, e.clientY - b) < palco.w * 0.2) porNaGemea(s.nome); else s.voa = 0; return;
        }
        if (t.laco && parado) { fechada.tranco = 0.12; dizer(FALAS.semAbrir); }
        g.alvo = 0; solta = relogio;
    };
    tela.addEventListener('pointerup', solto); tela.addEventListener('pointercancel', solto); addEventListener('contextmenu', (e) => e.preventDefault());
    // o cordão: só para baixo; tocar também vale
    const c = $('cordao'); let de = null; const puxa = (v) => c.style.setProperty('--puxa', `${v}px`);
    c.addEventListener('pointerdown', (e) => { c.setPointerCapture(e.pointerId); de = e.clientY; });
    c.addEventListener('pointermove', (e) => { if (de !== null) puxa(Math.max(0, Math.min(60, (e.clientY - de) * 0.8))); });
    c.addEventListener('pointerup', (e) => { if (de === null) return; const d = e.clientY - de; de = null; puxa(0); if (d > 34 || Math.abs(d) < 10) puxar(); }); c.addEventListener('pointercancel', () => { de = null; puxa(0); });
    c.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') puxar(); });
    $('ajuda').onclick = () => { if (auto) auto(); }; $('guardar').onclick = () => palpite(false); $('outra').onclick = () => palpite(true);
    $('esconder').onclick = voceEsconde; $('denovo').onclick = () => { if (fechada === cena.dela) { fechada.vem = 0; encher(fechada, g.a, null); fechada = cena.fechada; fechada.g.visible = true; } rodada(0, OUTRAS[Math.floor(Math.random() * OUTRAS.length)]); $('fim').hidden = true; $('ajuda').hidden = false; };
    $('repetir').onclick = () => { if (falaAtual && !Voz.falando) dizer(falaAtual); };
    $('voz').onclick = () => { const l = Voz.alternar(); $('voz').textContent = l ? '🔊' : '🔇'; $('voz').setAttribute('aria-pressed', String(l)); };
    $('sair').onclick = () => { Voz.calar(); if (parent !== window) avisar('sair'); else location.href = '../../parte-1.html?page=8'; };
    $('seguir').onclick = () => { Voz.calar(); if (parent !== window) avisar('seguir'); else location.href = '../../parte-1.html?page=9'; };
}

/* ---------- A cada quadro ---------- */
const ritmo = []; let marcaTique = 0;
function quadro(dt, t) {
    relogio = t;
    if (toque && !toque.s && !toque.tio || Math.abs(g.alvo) > 0.01) { const s = Math.abs(g.ang) > ANGULO * 0.45 ? Math.sign(g.ang) : 0; if (s && s !== ultimoLado) { ultimoLado = s; estado.mexidas++; } solta = t; }
    const mexe = t - solta < 0.9 || Math.abs(g.ang) > 0.02, bal = g.balanca; g.balanca = bal && !mexe;
    g.passar(dt, (k, lado, f, s) => { const c = k === 'a' ? fechada : cena.gemea; if (k === 'a') estado.batidas++; som(s, 0.25 + f * 0.75); cena.papeis[k === 'a' ? 0 : 1].bater(lado, s, f); c.tranco = lado * f * 0.16; if (f > 0.5 && navigator.vibrate) try { navigator.vibrate(Math.round(f * 28)); } catch { /* sem vibração */ } });
    g.balanca = bal;
    const k = 1 - Math.exp(-dt * 7);
    [[fechada, g.a, -1], [cena.gemea, g.b, 1]].forEach(([c, f, s], i) => {
        const y = ALT - s * -1 * g.prato * 0.34 * (mexe ? 0.2 : 1) + (mexe ? 0.12 : 0); c.tranco *= Math.exp(-dt * 9); c.fora = (c.fora || 0) + ((c.sai || 0) - (c.fora || 0)) * k;
        c.g.position.set(s * LADO + Math.sin(g.ang) * 0.3 + c.tranco - c.fora * 6, c.g.position.y + (y - c.g.position.y) * k, 0); c.g.rotation.set(0, 0, -g.ang); c.g.scale.setScalar(c.g.scale.x + (1 - c.g.scale.x) * k);
        cena.pratos[i].position.y = 0.72 + s * g.prato * 0.34 * (mexe ? 0.2 : 1);
        if (c.coisa) { const o = c.coisa; o.position.set(f.x, -0.58, 0.05); if (f.c?.rola) o.corpo.rotation.z = f.giro; o.visible = c === cena.gemea || c.abre > 0.03; if (f.nome === 'almofada') o.scale.set(1 - Math.abs(f.v) * 0.02, 1, 1); }
        cena.papeis[i].passar(dt, f.x, mexe && Math.abs(g.ang) > 0.015, !!f.c?.rola, !!f.c);
        c.abre += (c.alvo - c.abre) * (1 - Math.exp(-dt * 8)); c.frente.rotation.x = c.abre * 1.75; c.tampa.position.set(c.abre * 0.6, 0.66 + c.abre * 5.4, -c.abre * 1.2); c.tampa.rotation.set(-c.abre * 0.9, 0, c.abre * 0.7);
    });
    cena.trave.rotation.z = g.prato * 0.17 * (mexe ? 0.2 : 1);
    if (!cena.dela.vem) { const d = cena.dela.g; d.position.set(0, 0.5, -1.75); d.scale.setScalar(0.62); d.rotation.z = 0; d.visible = estado.fase !== 'fim' || fechada === cena.dela; }
    for (const s of mesa) {
        if (s.dentro || s.leva) continue; const p = s.g.position;
        if (s.voa !== null) { p.x += (s.casa.x - p.x) * k; p.z += (s.casa.z - p.z) * k; if (Math.abs(p.x - s.casa.x) < 0.05) s.voa = null; s.y = p.y; }
        s.vy -= 22 * dt; p.y += s.vy * dt; if (p.y < 0) { p.y = 0; s.vy = s.vy < -2 ? -s.vy * 0.25 : 0; }
        s.g.visible = !s.fora; s.g.rotation.y = Math.sin(t * 0.8 + s.k * 2) * 0.12; if (s.nome === 'nada') s.g.position.y = Math.max(p.y, 0);
    }
    const abreCordao = !!pronto && testado() && !estado.aberta && !toque && t - solta > 1 && !mexe; if ($('cordao').hidden === abreCordao) { $('cordao').hidden = !abreCordao; if (abreCordao) { const [x, y] = naTela(-LADO, 0.95, 1), c = $('cordao'); c.style.left = `${x}px`; c.style.top = `${Math.min(y - 10, palco.h - 250)}px`; mao(null); if (!estado.falouPuxe) { estado.falouPuxe = true; dizer(FALAS.puxe); } } }
    // o relógio no bolso do tio: o tique-taque pulsa no papel e vai embora com ele
    const tx = (palco.emPe ? 2.1 : 4) + tioFora * 3.4; tio.grupo.position.x += (tx - tio.grupo.position.x) * (1 - Math.exp(-dt * 3)); axel.grupo.position.x = palco.emPe ? -2.1 : -4; axel.grupo.position.y = tio.grupo.position.y = palco.emPe ? -0.35 : -1.35;
    if (tique && t - marcaTique > 0.5) { marcaTique = t; if (Math.round(t * 2) % 2) som('tique', 0.5); tapete.scale.setScalar(1.3); }
    tapete.visible = !!tique || (tapete.scale.x > 0.4 && tioFora === 1); tapete.scale.setScalar(Math.max(0.01, tapete.scale.x * (1 - dt * (tique ? 1.6 : 4)))); tapete.position.set(tio.grupo.position.x - 0.2, tio.grupo.position.y + 2.75, -2.1);
    axel.escutar(mexe && !!estado.dentro && !estado.aberta); tio.passar(dt, t); axel.passar(dt, t); moverMao(t);
    if (estado.fase.startsWith('rodada') && maoAte === null && !toque && !estado.aberta && t - solta > 12 && !$('cordao').hidden === false && estado.suspeito === null) mao(gestoSuspeito(mesa.find(o => !o.fora)?.nome));
}

async function criarAxel(tex) {
    const nomes = { ouve: [0.47, 0.68], fala: [0.47, 0.68], tapa: [0.47, 0.68], espanto: [0.47, 0.68] }, poses = {};
    const carga = (n) => Promise.all([tex(`./pintura/${n}.webp`), tex(`./pintura/${n}-relevo.webp`, false)]);
    await Promise.all(Object.entries(nomes).map(async ([n, pescoco]) => { const [mapa, relevo] = await carga(`axel-${n}`); poses[n] = { mapa, relevo, pescoco }; }));
    const [m, r] = await carga('axel-filme'), esc = await carga('tio-esconde'), info = await fetch('./pintura/axel-filme.json').then(x => x.json());
    const b = new Boneco({ poses, filme: { mapa: m, relevo: r, ...info }, proporcao: 640 / 1040, base: 0.023, cabeca: [0, 0, 0.01, 0.01] }); let modo = null;
    return { esc, axel: { grupo: b.grupo, boneco: b, falar(f) { b.fala = f; if (!modo) f ? b.rodar('fala') : b.recolher('ouve'); }, escutar(v) { if (modo || b.fala) return; const ja = b.rolo && b.rolo.nome === 'escuta'; if (v && !ja) b.rodar('escuta'); else if (!v && ja && !b.rolo.sair) b.recolher('ouve'); }, fazer(p) { modo = p; if (p) b.por(p); else if (b.fala) b.rodar('fala'); else b.por('ouve'); }, passar(dt, t) { b.passar(dt, t); } } };
}
async function comecar() {
    const passo = (f) => { window.arrumando?.(f); return new Promise(r => requestAnimationFrame(() => setTimeout(r))); }; await passo(0.87);
    const tex = (u, cor = true) => new THREE.TextureLoader().loadAsync(u).then(t => { if (cor) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; });
    const [estante, a] = await Promise.all([tex('./img/estante.webp'), criarAxel(tex), carregarTio((n, cor) => tex(`../areias/pintura/${n}`, cor)), document.fonts.load('600 40px Fredoka').catch(() => {})]); await passo(0.92);
    palco = new Palco($('tela'), { nivel: q.has('q') ? Number(q.get('q')) : null }); palco.cena.background = new THREE.Color('#2a1a10'); palco.sol.intensity = 2.2; await passo(0.95);
    cena = criarCena({ estante }); fechada = cena.fechada; palco.cena.add(cena.grupo); axel = a.axel; tio = criarTio(); tio.boneco.poses.esconde = { mapa: a.esc[0], relevo: a.esc[1], pescoco: [0.45, 0.69] };
    for (const [p, x] of [[axel, -3.25], [tio, 3.25]]) { p.grupo.scale.setScalar(5.2); p.grupo.position.set(x, -1.75, -2.75); p.boneco.sombra.visible = false; p.boneco.u.uLuz.value.set('#f3dcc0'); cena.grupo.add(p.grupo); } tio.grupo.scale.x = -5.2;
    tapete = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.06, 8, 30), new THREE.MeshBasicMaterial({ color: '#ffd34d', toneMapped: false, transparent: true, opacity: 0.85 })); tapete.visible = false; cena.grupo.add(tapete);
    palco.aoMedir = arrumarTela; arrumarTela(); palco.enquadrar(palco.meta, true); palco.tique.push(quadro);
    let tinha = alcas(); setInterval(() => { if (alcas() !== tinha) { tinha = alcas(); arrumarTela(); } if (palco.qps) { ritmo.push(palco.qps); if (ritmo.length > 900) ritmo.shift(); } if (q.get('medir') === '1') { $('medida').hidden = false; $('medida').textContent = `${palco.qps} q/s · nível ${palco.nivel}`; } }, 1000);
    ligarToques(); $('ajuda').hidden = false;
    window.LAB = { estado, g, get palco() { return palco; }, get mesa() { return mesa; }, get cena() { return cena; }, axel, tio, porNaGemea, puxar, naTela, ajudar: () => auto && auto(), LADO, ALT, MEIA };
    const f = q.get('fase'); if (['1', '2', '3'].includes(f)) rodada(Number(f) - 1, RODADAS); else if (f === 'grauben') grauben(); else if (f === 'esconder') voceEsconde(); else brinquedo();
    setTimeout(() => Voz.preparar(), 5000);
    await passo(0.98); requestAnimationFrame(() => requestAnimationFrame(() => { window.arrumando?.(1); $('abrindo').classList.add('pronto'); setTimeout(() => $('abrindo').remove(), 600); }));
}
comecar().catch((e) => { console.error(e); $('abrindo').innerHTML = '<p>Este aparelho não consegue abrir o laboratório.</p>'; const b = document.createElement('button'); b.textContent = 'Voltar ao livro'; b.onclick = () => parent !== window ? avisar('sair') : history.back(); $('abrindo').append(b); });
