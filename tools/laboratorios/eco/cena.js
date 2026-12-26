// A cena do laboratório 6: pedra pintada que só aparece onde o som passa. Um anel é luz rasante correndo pela pedra; o rastro
// dele demora a apagar, e é assim que se vê a caverna. Tudo em pixels da tela, com y para baixo; uma câmera sem perspectiva.
import * as THREE from 'three';
import { massa, amassar } from '../nucleo/massinha.js';
import { PINTURA, CAVERNA, TUNEL } from './lugares.js';

export const NA = 8, NL = 6, NP = 40;   // anéis, luzes e pedrinhas, no máximo
export const COR = { axel: '#ffae4d', tio: '#6fe8c4', hans: '#ff9c80', eco: '#ffd9a0', pedra: '#f1dcb6', acesa: '#ffc861' };
const LUZ = `
uniform vec4 uAnel[${NA}]; uniform vec4 uCorA[${NA}]; uniform vec4 uLuz[${NL}]; uniform vec3 uCorL[${NL}]; uniform float uRastro;
vec3 iluminar(vec2 px, vec2 n, vec3 base, out float fio) {
    vec3 luz = base; fio = 0.0;
    for (int i = 0; i < ${NA}; i++) { if (uAnel[i].w < 0.004) continue;
        vec2 d = px - uAnel[i].xy; float r = length(d), s = uAnel[i].z - r, k = uAnel[i].w * exp(-r / uCorA[i].w), w = 20.0 + r * 0.05;
        float rasante = clamp(0.55 - 1.5 * dot(n, d / max(r, 1.0)), 0.0, 2.2), frente = exp(-s * s / (2.0 * w * w)), rastro = step(0.0, s) * exp(-s / uRastro);
        luz += uCorA[i].rgb * k * rasante * (frente * 2.4 + rastro * 0.62); fio += k * exp(-s * s / 18.0) * 0.16; }
    for (int i = 0; i < ${NL}; i++) { if (uLuz[i].w < 0.004) continue;
        vec2 d = px - uLuz[i].xy; float r = length(d); luz += uCorL[i] * uLuz[i].w * exp(-r * r / (uLuz[i].z * uLuz[i].z)) * clamp(0.8 - 0.9 * dot(n, d / max(r, 1.0)), 0.2, 1.8); }
    return luz;
}`;
const VERT = 'uniform float uH; varying vec2 vUv; varying vec2 vPx; void main() { vUv = uv; vec4 p = modelMatrix * vec4(position, 1.0); vPx = vec2(p.x, uH - p.y); gl_Position = projectionMatrix * viewMatrix * p; }';
const desenho = (n, f) => { const c = document.createElement('canvas'); c.width = c.height = n; f(c.getContext('2d'), n); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };

/* Curva lisa por vários pontos, medida pelo comprimento: em(0) é o começo, em(1) é o fim */
class Curva {
    constructor(p) {
        const q = [[2 * p[0][0] - p[1][0], 2 * p[0][1] - p[1][1]], ...p, [2 * p.at(-1)[0] - p.at(-2)[0], 2 * p.at(-1)[1] - p.at(-2)[1]]]; this.p = [];
        const cr = (a, b, c, d, t) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
        for (let i = 1; i < q.length - 2; i++) for (let k = 0; k < 24; k++) this.p.push([0, 1].map(e => cr(q[i - 1][e], q[i][e], q[i + 1][e], q[i + 2][e], k / 24))); this.p.push(p.at(-1));
        this.ac = [0]; for (let i = 1; i < this.p.length; i++) this.ac.push(this.ac[i - 1] + Math.hypot(this.p[i][0] - this.p[i - 1][0], this.p[i][1] - this.p[i - 1][1])); this.tam = this.ac.at(-1);
    }
    em(u) {
        const d = Math.max(0, Math.min(1, u)) * this.tam; let i = 1; while (i < this.ac.length - 1 && this.ac[i] < d) i++;
        const [a, b] = [this.p[i - 1], this.p[i]], l = this.ac[i] - this.ac[i - 1] || 1, t = (d - this.ac[i - 1]) / l, dx = (b[0] - a[0]) / l, dy = (b[1] - a[1]) / l; return { x: a[0] + (b[0] - a[0]) * t, y: a[1] + (b[1] - a[1]) * t, nx: -dy, ny: dx };
    }
    /* O ponto da curva mais perto de um toque */
    perto(x, y) { let m = null; for (let i = 0; i < this.p.length; i++) { const d = Math.hypot(this.p[i][0] - x, this.p[i][1] - y); if (!m || d < m.d) m = { d, u: this.ac[i] / this.tam }; } return m; }
}

export class Cena {
    constructor(palco, tx) {
        this.palco = palco; this.tx = tx; this.cena = new THREE.Scene(); this.cena.background = new THREE.Color('#0b0912'); this.cena.environment = palco.reflexo; this.cena.environmentIntensity = 0.5; this.camera = new THREE.OrthographicCamera(0, 1, 1, 0, -500, 500);
        const sol = new THREE.DirectionalLight('#fff0d8', 2.6); sol.position.set(-3, 5, 6); this.cena.add(sol);
        const v4 = (n) => Array.from({ length: n }, () => new THREE.Vector4(0, 0, 0, 0)); this.U = { uAnel: { value: v4(NA) }, uCorA: { value: v4(NA) }, uLuz: { value: v4(NL) }, uCorL: { value: Array.from({ length: NL }, () => new THREE.Color()) }, uRastro: { value: 900 }, uH: { value: 1 } };
        this.aneis = []; this.luzes = {}; this.mapa = 0; this.mapaAlvo = 0; this.claro = 0; this.modo = null;
        this.plano = new THREE.PlaneGeometry(1, 1);
        this.fundos = ['caverna', 'tunel'].map((_, i) => { const m = new THREE.Mesh(this.plano, this.pintado(null, false, i)); m.renderOrder = i; m.frustumCulled = false; this.cena.add(m); return m; });
        const brilho = desenho(128, (x) => { const g = x.createRadialGradient(64, 64, 1, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.18, 'rgba(255,255,255,.62)'); g.addColorStop(0.5, 'rgba(255,255,255,.16)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); });
        this.halos = {}; this.novoHalo = (ordem = 12) => { const m = new THREE.Mesh(this.plano, new THREE.MeshBasicMaterial({ map: brilho, transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); m.renderOrder = ordem; m.visible = false; m.frustumCulled = false; this.cena.add(m); return m; };
        // as pedrinhas: uma malha só, em instâncias, amassadas como massinha
        const g = amassar(new THREE.SphereGeometry(1, 16, 12).scale(1.06, 0.94, 0.9), 0.09, 1.6, 3); this.contas = new THREE.InstancedMesh(g, massa({ vertexColors: false, roughness: 0.7, transparent: true }), NP); this.contas.frustumCulled = false; this.contas.renderOrder = 9; this.contas.material.depthTest = this.contas.material.depthWrite = true; this.cena.add(this.contas);
        this.P = Array.from({ length: NP }, () => ({ x: 0, y: 0, tx: 0, ty: 0, e: 0, te: 0, cor: new THREE.Color(COR.pedra), tc: new THREE.Color(COR.pedra), pulo: 0, vy: 0 }));
        // o cordão
        const N = 130, f = this.fita = new THREE.BufferGeometry(), ind = []; f.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 6), 3)); f.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(N * 4), 2)); for (let k = 0; k < N - 1; k++) ind.push(k * 2, k * 2 + 1, k * 2 + 2, k * 2 + 2, k * 2 + 1, k * 2 + 3); f.setIndex(ind); this.N = N;
        const trama = desenho(32, (x) => { x.fillStyle = '#d9512c'; x.fillRect(0, 0, 32, 32); x.strokeStyle = '#8f2c14'; x.lineWidth = 5; for (let k = -1; k < 3; k++) { x.beginPath(); x.moveTo(k * 16, 32); x.lineTo(k * 16 + 16, 0); x.stroke(); } }); trama.wrapS = THREE.RepeatWrapping;
        this.fio = new THREE.Mesh(f, new THREE.MeshBasicMaterial({ map: trama, side: THREE.DoubleSide, toneMapped: false, depthTest: false, transparent: true })); this.fio.renderOrder = 8; this.fio.frustumCulled = false; this.fio.visible = false; this.cena.add(this.fio);
        this.bonecos = {}; this._m = new THREE.Matrix4(); this._q = new THREE.Quaternion(); this._c = new THREE.Color(); this.medir();
    }
    pintado(tex, alfa, camada = 0) {
        const m = new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: { ...this.U, uTex: { value: tex }, uRel: { value: null }, uBase: { value: new THREE.Color('#ffffff') }, uAlfa: { value: 1 } }, vertexShader: VERT,
            fragmentShader: `${LUZ} uniform sampler2D uTex; uniform sampler2D uRel; uniform vec3 uBase; uniform float uAlfa; varying vec2 vUv; varying vec2 vPx;
void main() { vec4 t = texture2D(uTex, vUv); ${alfa ? 'if (t.a < 0.01) discard; vec2 n = vec2(0.0);' : 'vec2 n = (texture2D(uRel, vUv).rg - 0.5) * 2.0;'}
    float fio; vec3 l = iluminar(vPx, n, uBase${alfa ? '' : ' * (1.0 - 0.7 * dot(n, vec2(0.4, 0.8)))'}, fio); gl_FragColor = vec4(${alfa ? 'min(t.rgb * l, t.rgb * 1.5)' : 't.rgb * l + l * fio'}, ${alfa ? 't.a * uAlfa' : 'uAlfa'});
    #include <colorspace_fragment>
}` }); return m;
    }
    medir() {
        const { w, h } = this.palco; if (!w || !h) return; this.w = w; this.h = h; this.U.uH.value = h; Object.assign(this.camera, { left: 0, right: w, top: h, bottom: 0 }); this.camera.updateProjectionMatrix();
        const o = this.o = h > w ? 'p' : 'd', a = PINTURA[o]; this.lw = Math.max(w, h * a); this.lh = this.lw / a; this.L = CAVERNA[o];
        this.fundos.forEach((m, i) => { const n = ['caverna', 'tunel'][i]; m.scale.set(this.lw, this.lh, 1); m.position.set(w / 2, h / 2, 0); m.material.uniforms.uTex.value = this.tx[`${n}-${o}`]; m.material.uniforms.uRel.value = this.tx[`${n}-${o}-relevo`]; });
        this.curva = new Curva(TUNEL[o].map(p => this.px(p))); this.U.uRastro.value = Math.max(w, h) * 0.85;
    }
    px([u, v]) { return [(u - 0.5) * this.lw + this.w / 2, (v - 0.5) * this.lh + this.h / 2]; }
    boca(k) { const [x, y] = this.px(this.L.bocas[k]); return { x, y, r: this.L.raio * this.lw }; }
    coisa(n) { const [x, y] = this.px(this.L[n]); return { x, y }; }
    /* s em pedrinhas, num túnel em que cabem n; lado empurra para fora do meio do túnel */
    noTunel(s, n, lado = 0) { const q = this.curva.em(s / n); return { x: q.x + q.nx * lado, y: q.y + q.ny * lado }; }
    passo(n) { return this.curva.tam / n; }

    boneco(nome, texs) { const m = new THREE.Mesh(this.plano, this.pintado(texs[0], true)); m.renderOrder = 5; m.frustumCulled = false; m.visible = false; m.material.uniforms.uBase.value.set('#5a5a72'); this.cena.add(m); const b = { m, texs, x: 0, y: 0, alt: 100, pose: 0, base: m.material.uniforms.uBase.value, alfa: 1, ta: 1, pulo: 0, espelho: 1 }; this.bonecos[nome] = b; return b; }
    anel(x, y, cor, { f = 1, vel = 560, alcance = 620, de = 0 } = {}) { const a = { x, y, r: de, f, vel, alcance, cor: new THREE.Color(cor), t: 0 }; this.aneis.push(a); if (this.aneis.length > NA) this.aneis.shift(); return a; }
    /* Luz parada (ou que anda) com nome; f vai aos poucos até o alvo */
    luz(nome, op) { const l = this.luzes[nome] ||= { x: 0, y: 0, r: 80, f: 0, alvo: 0, cor: new THREE.Color(COR.axel) }; if (op) { const { cor, ...r } = op; Object.assign(l, r); if (cor) l.cor.set(cor); } return l; }
    /* Bolinha de brilho por cima de tudo */
    halo(nome, x, y, tam, cor, f = 1) { const m = this.halos[nome] ||= this.novoHalo(); m.visible = f > 0.01 && tam > 0.5; if (!m.visible) return; m.position.set(x, this.h - y, 20); m.scale.set(tam, tam, 1); m.material.color.set(cor).multiplyScalar(f); }
    /* O fio passa por esta lista de pontos */
    cordao(pts, larg) {
        this.fio.visible = pts.length > 1; if (!this.fio.visible) return; const sub = Math.max(1, Math.min(5, Math.floor((this.N - 1) / (pts.length - 1)))), pos = this.fita.attributes.position, uv = this.fita.attributes.uv, q = []; const g = (i) => pts[Math.max(0, Math.min(pts.length - 1, i))];
        for (let i = 0; i < pts.length - 1; i++) for (let k = 0; k < sub; k++) { const t = k / sub, a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2), f = (e) => 0.5 * (2 * b[e] + (c[e] - a[e]) * t + (2 * a[e] - 5 * b[e] + 4 * c[e] - d[e]) * t * t + (3 * b[e] - a[e] - 3 * c[e] + d[e]) * t * t * t); q.push([f('x'), f('y')]); } q.push([pts.at(-1).x, pts.at(-1).y]);
        let ac = 0; for (let k = 0; k < q.length; k++) { const a = q[Math.max(0, k - 1)], b = q[Math.min(q.length - 1, k + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l * larg / 2, ny = (b[0] - a[0]) / l * larg / 2; if (k) ac += Math.hypot(q[k][0] - q[k - 1][0], q[k][1] - q[k - 1][1]); pos.setXYZ(k * 2, q[k][0] + nx, this.h - q[k][1] - ny, 2); pos.setXYZ(k * 2 + 1, q[k][0] - nx, this.h - q[k][1] + ny, 2); uv.setXY(k * 2, ac / (larg * 1.4), 0); uv.setXY(k * 2 + 1, ac / (larg * 1.4), 1); }
        pos.needsUpdate = uv.needsUpdate = true; this.fita.setDrawRange(0, (q.length - 1) * 6);
    }
    desenhar(r, dt, t) {
        const U = this.U, k = 1 - Math.exp(-dt * 5);
        for (const a of this.aneis) { a.t += dt; a.r += a.vel * dt; } this.aneis = this.aneis.filter(a => a.t < 5.5);
        for (let i = 0; i < NA; i++) { const a = this.aneis[i], v = U.uAnel.value[i]; if (!a) { v.w = 0; continue; } v.set(a.x, a.y, a.r, a.f * Math.min(1, (5.5 - a.t) / 2.5)); U.uCorA.value[i].set(a.cor.r, a.cor.g, a.cor.b, a.alcance); }
        let i = 0; for (const l of Object.values(this.luzes)) { l.f += (l.alvo - l.f) * k; if (l.f < 0.01 || i >= NL) continue; U.uLuz.value[i].set(l.x, l.y, l.r, l.f); U.uCorL.value[i].copy(l.cor); i++; } for (; i < NL; i++) U.uLuz.value[i].w = 0;
        this.mapa += Math.sign(this.mapaAlvo - this.mapa) * Math.min(Math.abs(this.mapaAlvo - this.mapa), dt * 1.1); this.claro = Math.max(0, this.claro - dt * 1.4);
        const [c, m] = this.fundos; c.visible = this.mapa < 1; m.visible = this.mapa > 0; m.material.uniforms.uAlfa.value = this.mapa; c.material.uniforms.uBase.value.setRGB(0.10, 0.095, 0.17).multiplyScalar(1 + this.claro * 3); m.material.uniforms.uBase.value.setRGB(0.42, 0.38, 0.46).multiplyScalar(1 + this.claro);
        for (const b of Object.values(this.bonecos)) { b.alfa += (b.ta - b.alfa) * k; b.m.visible = b.alfa > 0.02; if (!b.m.visible) continue; const x = b.texs[b.pose], im = x.image, lx = b.alt * im.width / im.height; b.pulo = Math.max(0, b.pulo - dt * 1.6); b.m.material.uniforms.uTex.value = x; b.m.material.uniforms.uAlfa.value = b.alfa; const resp = 1 + Math.sin(t * 1.9 + b.x) * 0.006; b.m.scale.set(lx * b.espelho, b.alt * resp, 1); b.m.material.side = THREE.DoubleSide; b.m.position.set(b.x, this.h - b.y + b.alt * resp / 2 + Math.abs(Math.sin(b.pulo * Math.PI * 2)) * b.alt * 0.12 * b.pulo, 3); }
        const km = 1 - Math.exp(-dt * 10); this.P.forEach((p, j) => { p.x += (p.tx - p.x) * km; p.y += (p.ty - p.y) * km; p.e += (p.te - p.e) * km; p.cor.lerp(p.tc, km); if (p.pulo > 0) p.pulo = Math.max(0, p.pulo - dt * 3); const alto = Math.sin(p.pulo * Math.PI) * p.e * 1.1; this._m.compose(new THREE.Vector3(p.x, this.h - p.y + alto, 30), this._q.setFromAxisAngle(new THREE.Vector3(0, 0, 1), j * 1.7), new THREE.Vector3(p.e, p.e, p.e)); this.contas.setMatrixAt(j, this._m); this.contas.setColorAt(j, this._c.copy(p.cor).multiplyScalar(1 + p.pulo * 0.5)); }); this.contas.instanceMatrix.needsUpdate = true; this.contas.instanceColor.needsUpdate = true;
        r.render(this.cena, this.camera);
    }
}
