// A cena do laboratório 7, num mundo só e no tamanho de verdade (1 = 10 cm): a barra, as bocas, a tábua, a jangada de 3 metros e o mar.
// A vista abre sem corte: é a mesma boca que cresce, e tudo o que não cresce fica pequeno.
import * as THREE from 'three';
import { Escultura, F, massa, amassar, ruido } from '../nucleo/massinha.js';
import { BARRA, NX, NZ, xDe, zDe, Barra, FILA, AXEL, JANGADA } from './dentes.js';

export const V = (x, y, z) => new THREE.Vector3(x, y, z), FILEIRA = 0.55;   // FILEIRA: onde fica a fila de dentes na boca, perto de quem olha
const tela = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
const luz = tela(128, 128, (x) => { const g = x.createRadialGradient(64, 64, 2, 64, 64, 64); g.addColorStop(0, 'rgba(255,250,225,1)'); g.addColorStop(0.3, 'rgba(255,214,120,.55)'); g.addColorStop(1, 'rgba(255,180,60,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); });
const escuro = tela(64, 64, (x) => { const g = x.createRadialGradient(32, 32, 2, 32, 32, 32); g.addColorStop(0, 'rgba(20,10,4,.55)'); g.addColorStop(1, 'rgba(20,10,4,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); });
export function halo(tam, cor = '#ffffff') { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: luz, color: cor, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, toneMapped: false, opacity: 0 })); s.scale.setScalar(tam); s.renderOrder = 9; return s; }

/* ---------- A barra: a conta de dentes.js vira massa ---------- */
export class BarraMalha extends THREE.Group {
    constructor(barra, { cor = '#e9d9b8', fundo = '#b89c70', ferro = false } = {}) {
        super(); this.cor = new THREE.Color(cor); this.corFundo = new THREE.Color(fundo); this.ferro = ferro;
        const n = NX * NZ, B = 2 * (NX + NZ) - 4, g = this.g = new THREE.BufferGeometry(); this.beira = [];   // a volta da barra desce até embaixo
        for (let i = 0; i < NX; i++) this.beira.push((NZ - 1) * NX + i); for (let j = NZ - 2; j >= 0; j--) this.beira.push(j * NX + NX - 1); for (let i = NX - 2; i >= 0; i--) this.beira.push(i); for (let j = 1; j < NZ - 1; j++) this.beira.push(j * NX);
        const t = n + B, p = new Float32Array(t * 3), uv = new Float32Array(t * 2); for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const k = j * NX + i; p[k * 3] = xDe(i); p[k * 3 + 2] = zDe(j); uv[k * 2] = xDe(i) * 0.34; uv[k * 2 + 1] = zDe(j) * 0.34; }
        this.beira.forEach((k, q) => { p[(n + q) * 3] = p[k * 3] * 0.995; p[(n + q) * 3 + 2] = p[k * 3 + 2] * 0.94; uv[(n + q) * 2] = uv[k * 2]; uv[(n + q) * 2 + 1] = uv[k * 2 + 1] + 0.2; });
        g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(t * 3), 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(t * 3), 3)); g.setIndex(new THREE.BufferAttribute(new Uint32Array(((NX - 1) * (NZ - 1) + B) * 6), 1));
        this.malha = new THREE.Mesh(g, massa(ferro ? { roughness: 0.55, metalness: 0.25, side: THREE.DoubleSide } : { side: THREE.DoubleSide })); this.malha.receiveShadow = true; this.malha.frustumCulled = false; this.add(this.malha);
        this.sombra = new THREE.Mesh(new THREE.BoxGeometry(BARRA.L * 0.96, BARRA.A * 0.6, BARRA.P * 0.8).translate(0, BARRA.A * 0.3, 0), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false })); this.sombra.castShadow = true; this.add(this.sombra);
        this.trocar(barra);
    }
    trocar(barra) { this.barra = barra; const j = barra.janela; this.sombra.scale.x = j ? (j[1] - j[0]) / BARRA.L : 1; this.sombra.position.x = j ? (j[0] + j[1]) / 2 : 0; this.atualizar(); }
    atualizar() {
        const { h, lisa } = this.barra, g = this.g, p = g.attributes.position.array, N = g.attributes.normal, c = g.attributes.color.array, ix = g.index.array, n = NX * NZ, dx = 2 * BARRA.L / (NX - 1), dz = 2 * BARRA.P / (NZ - 1), a = this.cor, b = this.corFundo; let q = 0;
        const vazio = (k) => h[k] <= 0.012;
        for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) {
            const k = j * NX + i; p[k * 3 + 1] = h[k];
            const e = h[i ? k - 1 : k], d = h[i < NX - 1 ? k + 1 : k], f = h[j ? k - NX : k], r = h[j < NZ - 1 ? k + NX : k], nx = (e - d) / dx, nz = (f - r) / dz, l = Math.hypot(nx, 1, nz); N.array[k * 3] = nx / l; N.array[k * 3 + 1] = 1 / l; N.array[k * 3 + 2] = nz / l;
            const u = Math.min(1, Math.max(0, (lisa[k] - h[k]) / 0.34)), mancha = this.ferro ? 0.5 + 0.5 * ruido(xDe(i) * 1.7, zDe(j) * 2.3, 3) : 0; let R = a.r + (b.r - a.r) * u, G = a.g + (b.g - a.g) * u, Bl = a.b + (b.b - a.b) * u; if (this.ferro) { const m = mancha * mancha * 0.75 * (1 - u); R += (0.36 - R) * m; G += (0.13 - G) * m; Bl += (0.05 - Bl) * m; } c[k * 3] = R; c[k * 3 + 1] = G; c[k * 3 + 2] = Bl;
        }
        for (let j = 0; j < NZ - 1; j++) for (let i = 0; i < NX - 1; i++) { const k = j * NX + i; if (vazio(k) && vazio(k + 1) && vazio(k + NX) && vazio(k + NX + 1)) continue; ix[q++] = k; ix[q++] = k + NX; ix[q++] = k + 1; ix[q++] = k + 1; ix[q++] = k + NX; ix[q++] = k + NX + 1; }
        const B = this.beira.length; for (let s = 0; s < B; s++) { const k = this.beira[s], m = this.beira[(s + 1) % B], o = n + s, w = n + (s + 1) % B, x = p[k * 3], z = p[k * 3 + 2], lz = Math.abs(z) > BARRA.P / 2 - 0.01 ? Math.sign(z) : 0, lx = Math.abs(x) > BARRA.L / 2 - 0.01 ? Math.sign(x) : 0; p[o * 3 + 1] = 0; N.array.set([lx * 0.9, 0.25, lz * 0.95], o * 3); c.set([a.r * 0.62, a.g * 0.62, a.b * 0.62], o * 3); if (vazio(k) && vazio(m)) continue; ix[q++] = k; ix[q++] = o; ix[q++] = m; ix[q++] = m; ix[q++] = o; ix[q++] = w; }
        g.setDrawRange(0, q); for (const n of ['position', 'normal', 'color']) g.attributes[n].needsUpdate = true; g.index.needsUpdate = true; g.boundingSphere = null;
    }
}

/* ---------- As bocas ---------- */
/* Um lado do focinho: grosso atrás, fino na ponta, chato embaixo */
function focinho(l, h0, h1, w0, w1) {
    const A = 40, B = 18, p = [], uv = [], ix = [], suave = (t) => t * t * (3 - 2 * t);
    for (let i = 0; i <= A; i++) {
        const t = i / A, u = 0.5 - 0.5 * Math.cos(Math.PI * t), ponta = Math.sqrt(Math.max(0, 1 - Math.max(0, (u - 0.935) / 0.065) ** 2)), atras = Math.sqrt(Math.max(0, 1 - Math.max(0, (0.08 - u) / 0.08) ** 2)), k = Math.min(ponta, atras), h = (h0 + (h1 - h0) * suave(Math.min(1, u * 1.15))) * (0.25 + 0.75 * k), w = (w0 + (w1 - w0) * u) * k;
        for (let j = 0; j <= B; j++) { const a = Math.PI * 2 * j / B, s = Math.sin(a), c = Math.cos(a); p.push((u - 0.5) * l, s > 0 ? Math.pow(s, 0.75) * h : s * 0.12, c * w); uv.push(u * l * 0.18, j / B * 2); }
    }
    for (let i = 0; i < A; i++) for (let j = 0; j < B; j++) { const a = i * (B + 1) + j, b = a + B + 1; ix.push(a, a + 1, b, b, a + 1, b + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('normal', new THREE.Float32BufferAttribute(new Float32Array(p.length), 3)); g.setIndex(ix); return g;
}
function dente(forma, d) {   // de ponta para baixo, com a gengiva em y = 0
    if (forma === 'chato') return F.caixa(d.r * 2, d.h + 0.5, d.e * 2, 0.24).translate(0, -d.h / 2 + 0.25, 0);
    if (forma === 'serra') { const s = new THREE.Shape(), n = 5; s.moveTo(-d.r, 0.4); s.lineTo(-d.r, 0); for (let k = 1; k < n; k++) { const u = k / n; s.lineTo(-d.r * (1 - u) - 0.03, -d.h * u + 0.09); s.lineTo(-d.r * (1 - u) + 0.02, -d.h * u); } s.lineTo(0, -d.h); for (let k = n - 1; k > 0; k--) { const u = k / n; s.lineTo(d.r * (1 - u) - 0.02, -d.h * u); s.lineTo(d.r * (1 - u) + 0.03, -d.h * u + 0.09); } s.lineTo(d.r, 0); s.lineTo(d.r, 0.4); return new THREE.ExtrudeGeometry(s, { depth: d.e * 1.3, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.07, bevelSegments: 2, steps: 1 }).translate(0, 0, -d.e * 0.65); }
    const k = 0.22, pts = []; for (let i = 0; i <= 9; i++) { const m = i / 9; pts.push([Math.max(0.001, m * d.r), -d.h + d.h * (Math.sqrt(m * m + k * k) - k) / (Math.sqrt(1 + k * k) - k)]); } pts.push([d.r * 0.96, 0.4]); return F.torno(pts, 14);
}
const OSSO = '#fff1d2';
export class Boca extends THREE.Group {
    constructor(def, s = 1, semente = 5) {
        super(); this.def = def; const l = def.l, [h0, h1] = def.corpo, cor = new THREE.Color(def.cor), lado = (cima) => {
            const e = new Escultura(semente + (cima ? 0 : 60)), k = cima ? 1 : 0.62, w0 = 1.75, w1 = def.forma === 'chato' ? 1.75 : 1.4;
            e.por(focinho(l, h0 * k, h1 * k, w0, w1), cor.clone().multiplyScalar(cima ? 1 : 0.86), { amassa: 0.16, freq: 0.55 });
            const a = def.dentes[0].x, b = def.dentes[def.dentes.length - 1].x; e.por(F.capsula(0.34, b - a, 10), '#e39a8c', { p: [(a + b) / 2, 0.2, FILEIRA - 0.05], r: [0, 0, Math.PI / 2], s: [1, 1, 1.9], amassa: 0.05, freq: 1.2 });
            for (const d of def.dentes) if (Math.abs(d.x) < l / 2 - 0.2) e.por(dente(def.forma, d), OSSO, { p: [d.x + (cima ? 0 : def.forma === 'serra' ? 0 : 0.02), 0, FILEIRA], amassa: 0.02, freq: 1.7 });
            if (cima) for (const x of [0.36, 0.41]) e.por(F.bola(0.2, 10), cor.clone().multiplyScalar(0.45), { p: [l * x, h1 * 0.95 + (0.41 - x) * 5, 0.55], s: [1, 0.35, 0.7], amassa: 0 });
            const g = new THREE.Group(), m = e.malha(); m.position.x = l / 2; if (!cima) { m.scale.y = -1; m.material = this.avesso ||= massa({ side: THREE.DoubleSide }); } g.position.x = -l / 2; g.add(m); this.add(g); return g;
        };
        this.cima = lado(true); this.baixo = lado(false); this.pino = new Escultura(semente + 90).por(F.bola(1.25, 16), cor.clone().multiplyScalar(0.72), { s: [1, 1, 1.35], amassa: 0.1, freq: 0.9 }).malha(); this.pino.position.set(-l / 2 + 0.1, 0, 0); this.add(this.pino);
        this.argola = new Escultura(semente + 95).por(F.anel(1.05, 0.26), '#f0b43c', { amassa: 0.05 }).malha(); this.argola.position.set(l / 2 + 0.85, h1 * 0.45, 0.3); this.add(this.argola); this.argola.visible = false;
        this.pose = { x: 0, y: 0, z: 0, rx: 0, s, ab: 0.4, gc: 0.5, gb: 0.5 }; this.por();
    }
    /* gc, gb: a altura das gengivas de cima e de baixo, no tamanho do mundo; ab: abertura */
    por(p = this.pose) { this.pose = p; this.position.set(p.x, p.y, p.z); this.rotation.x = p.rx; this.scale.setScalar(p.s); this.cima.position.y = p.gc / p.s; this.baixo.position.y = -p.gb / p.s; this.cima.rotation.z = p.ab * 0.62; this.baixo.rotation.z = -p.ab * 0.38; this.pino.position.y = (p.gc - p.gb) / 2 / p.s; }
    alegria(k) { this.pino.scale.setScalar(k); }
}

/* ---------- Pinturas ---------- */
export const deitada = (tex, w, op = {}) => { const h = w * tex.image.height / tex.image.width, m = new THREE.Mesh(new THREE.PlaneGeometry(w, h).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false, ...op })); m.w = w; m.h = h; return m; };
/* Gente ajoelhada: uma figura em pé, inclinada para quem olha */
export const figura = (tex, alt) => { const w = alt * tex.image.width / tex.image.height, g = new THREE.Group(), s = new THREE.Mesh(new THREE.PlaneGeometry(w * 1.15, alt * 0.5).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: escuro, transparent: true, depthWrite: false })); s.position.set(0, 0.03, 0); s.renderOrder = 1; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, alt).translate(0, alt / 2, 0), new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.04, toneMapped: false })); m.renderOrder = 3; g.add(s, m); g.fig = m; g.alt = alt; return g; };
/* Uma comida: a pintura em duas metades, para a serrinha poder cortar */
export function comida(tex, w, aberta = null) {
    const g = new THREE.Group(), h = w * tex.image.height / tex.image.width, met = [0, 1].map(k => { const q = new THREE.PlaneGeometry(w / 2, h), u = q.attributes.uv; for (let i = 0; i < u.count; i++) u.setX(i, (u.getX(i) + k) / 2); const m = new THREE.Mesh(q, new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.3, side: THREE.DoubleSide, toneMapped: false })); m.position.x = (k - 0.5) * w / 2; g.add(m); return m; });
    g.metades = met; g.w = w; g.h = h; if (aberta) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w * 1.25, w * 1.25 * aberta.image.height / aberta.image.width), new THREE.MeshBasicMaterial({ map: aberta, transparent: true, alphaTest: 0.3, toneMapped: false })); m.visible = false; g.add(m); g.aberta = m; }
    g.inteira = () => { met.forEach((m, k) => { m.visible = true; m.position.set((k - 0.5) * w / 2, 0, 0); m.rotation.z = 0; m.scale.setScalar(1); }); if (g.aberta) g.aberta.visible = false; }; return g;
}
/* O contorno de uma cabeça comprida: a medida */
const contorno = tela(512, 200, (x) => { x.beginPath(); x.moveTo(12, 100); x.bezierCurveTo(12, 40, 40, 14, 92, 16); x.bezierCurveTo(200, 24, 330, 58, 450, 62); x.bezierCurveTo(492, 64, 504, 84, 500, 104); x.bezierCurveTo(498, 130, 480, 138, 450, 138); x.bezierCurveTo(330, 142, 200, 172, 92, 180); x.bezierCurveTo(40, 184, 12, 160, 12, 100); x.closePath(); x.fillStyle = 'rgba(255,246,220,.34)'; x.fill(); x.lineWidth = 11; x.strokeStyle = '#fff6da'; x.setLineDash([30, 17]); x.lineCap = 'round'; x.stroke(); });
export const cabeca = (l) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(l, l * 200 / 512).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: contorno, transparent: true, depthWrite: false, toneMapped: false })); m.renderOrder = 6; m.visible = false; return m; };
const somb = tela(512, 128, (x) => { x.filter = 'blur(10px)'; x.fillStyle = 'rgba(6,24,38,.95)'; x.beginPath(); x.ellipse(256, 64, 226, 34, 0, 0, 7); x.fill(); });

export function criarCena(tx) {
    const g = new THREE.Group(), C = { g, tx };
    // o mar, a jangada vista de cima e a tábua onde se brinca
    const uA = { uMapa: { value: tx.agua }, uT: { value: 0 }, uSombra: { value: new THREE.Vector4(0, 0, 0, 1) } }; tx.agua.wrapS = tx.agua.wrapT = THREE.MirroredRepeatWrapping;
    C.agua = new THREE.Mesh(new THREE.PlaneGeometry(420, 420).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ uniforms: uA, vertexShader: 'varying vec2 vP; void main() { vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: 'uniform sampler2D uMapa; uniform float uT; varying vec2 vP; void main() { vec2 p = vP / 46.0, w = vec2(sin(vP.y * 0.21 + uT * 0.7) + sin(vP.x * 0.13 - uT * 0.5), sin(vP.x * 0.19 - uT * 0.6)) * 0.012; vec2 a = p + w + vec2(uT * 0.004, 0.0); float m = smoothstep(-0.5, 0.5, sin(vP.x * 0.083 + 1.3) + sin(vP.y * 0.071 + vP.x * 0.03)); vec3 c = mix(texture2D(uMapa, a).rgb, texture2D(uMapa, vec2(a.y * 0.8 + a.x * 0.6, a.y * 0.6 - a.x * 0.8) * 0.83 + 0.37).rgb, m); gl_FragColor = vec4(c, 1.0);\n#include <colorspace_fragment>\n}' })); C.agua.position.y = -1.6; C.agua.renderOrder = -5; C.uA = uA; g.add(C.agua);
    C.sombraJ = new THREE.Mesh(new THREE.PlaneGeometry(JANGADA * 1.25, JANGADA * 0.95).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: escuro, transparent: true, depthWrite: false })); C.sombraJ.position.set(0.6, -1.5, 1.2); C.sombraJ.renderOrder = -4;
    C.jangada = deitada(tx.jangada, JANGADA); C.jangada.position.y = -0.4; C.jangada.renderOrder = -3; g.add(C.sombraJ, C.jangada);
    C.tabua = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: tx.tabua, color: '#cfc6bd', transparent: true, roughness: 0.95, envMapIntensity: 0.55 })); C.tabua.receiveShadow = true; C.tabua.renderOrder = -2; g.add(C.tabua);
    C.fantasmas = [0, 1, 2].map(k => { const m = deitada(tx.jangada, JANGADA, { opacity: 0 }); m.position.set(k * JANGADA, -1.2, 0); m.renderOrder = 2; g.add(m); return m; });
    // a barra de massa e o ferro, cada um sobre dois calços
    const calco = (x, cor) => { const m = new Escultura(300 + x).por(F.caixa(0.7, 1, 1.5, 0.16), cor, { p: [0, 0.5, 0], amassa: 0.05 }).malha(); m.position.x = x; return m; }; C.calcos = (o, cor) => { o.pes = [-3.2, 3.2].map(x => calco(x, cor)); o.pes.forEach(p => g.add(p)); };
    C.barra = new BarraMalha(new Barra()); g.add(C.barra); C.calcos(C.barra, '#8c5a3a');
    C.ferro = new BarraMalha(new Barra(), { cor: '#6f6a6b', fundo: '#2a2524', ferro: true }); g.add(C.ferro); C.calcos(C.ferro, '#7d5033');
    const no = new Escultura(320).por(F.anel(0.42, 0.13), '#77706f', { p: [-4.05, 0.32, 0], r: [Math.PI / 2, 0, 0], amassa: 0.02 }); for (let k = 0; k < 9; k++) no.por(F.capsula(0.15, 0.34, 8), k % 2 ? '#c9a468' : '#b98f52', { p: [-4.5 - k * 0.36, 0.3 - k * 0.07 + Math.sin(k * 0.9) * 0.05, -Math.sin(k * 0.55) * 0.5 - k * 0.08], r: [0, 0.3 * Math.cos(k * 0.55), Math.PI / 2 + 0.2], amassa: 0.02 }); C.corda = no.malha(); C.ferro.add(C.corda);
    C.pedaco = new Escultura(330).por(F.caixa(5, 0.5, 0.45, 0.12), '#e9d9b8', { amassa: 0.12, freq: 3 }).malha(); C.pedaco.visible = false; g.add(C.pedaco);
    C.furos = Array.from({ length: 14 }, () => { const h = halo(1); g.add(h); return h; });
    // quem está por perto
    C.gente = {}; for (const [n, poses, alt] of [['tio', ['tio', 'tio-alegre'], 3.5], ['axel', ['axel', 'axel-espanto'], 3.2], ['hans', ['hans'], 11]]) { const f = figura(tx[poses[0]], alt); f.poses = poses; g.add(f); C.gente[n] = f; }
    C.deitado = deitada(tx['axel-deitado'], AXEL); C.deitado.renderOrder = 4; C.deitado.visible = false; g.add(C.deitado); const sd = new THREE.Mesh(new THREE.PlaneGeometry(AXEL * 1.1, C.deitado.h * 1.5).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: escuro, transparent: true, depthWrite: false })); sd.position.y = -0.1; sd.renderOrder = 3; C.deitado.add(sd);
    // o golfinho de massa, as cabeças que medem e a sombra comprida
    C.golfinho = deitada(tx.golfinho, 1); C.golfinho.renderOrder = 5; C.golfinho.visible = false; const sg = new THREE.Mesh(new THREE.PlaneGeometry(1.1, C.golfinho.h * 1.5).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: escuro, transparent: true, depthWrite: false })); sg.position.set(0.01, -0.02, 0.02); sg.renderOrder = 4; C.golfinho.add(sg); g.add(C.golfinho);
    C.cabecas = Array.from({ length: 5 }, () => { const m = cabeca(1); g.add(m); return m; });
    C.vulto = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.2, 40, 1).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uMapa: { value: somb }, uT: { value: 0 }, uAlfa: { value: 0 } }, vertexShader: 'uniform float uT; varying vec2 vUv; void main() { vUv = uv; vec3 p = position; p.z += sin(uT * 1.6 - p.x * 7.0) * 0.018 * (0.4 + p.x); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }', fragmentShader: 'uniform sampler2D uMapa; uniform float uAlfa; varying vec2 vUv; void main() { vec4 c = texture2D(uMapa, vUv); gl_FragColor = vec4(vec3(0.0, 0.035, 0.055), c.a * uAlfa); }' })); C.vulto.renderOrder = -4.5; C.vulto.position.y = -1.55; g.add(C.vulto);
    C.comidas = { peixe: comida(tx.peixe, 4.2), concha: comida(tx.concha, 2, tx['concha-aberta']), alga: comida(tx.alga, 4.2) }; for (const o of Object.values(C.comidas)) { o.visible = false; g.add(o); }
    C.puxa = halo(1, '#ffd36b'); g.add(C.puxa);
    return C;
}
