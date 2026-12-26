// A cena do laboratório 5: o buraco cheio de água visto de cima, o bloco que se corta com o fio e a parede do túnel em três pedaços.
import * as THREE from 'three';
import { Escultura, F, massa, ruido, sorteio } from '../nucleo/massinha.js';
import { NX, NZ, LX, LZ, FUNDO, BASE, pedra, xDe, zDe, COISAS, PAREDE, ACHADOS, topos, PEDACO, GROSSA } from './camadas.js';

export const V = (x, y, z) => new THREE.Vector3(x, y, z), META = 2.95, ALTO = 2.55, LARGO = 1.7;   // META: meia largura do bloco; LARGO: largura de cada pedaço da parede
export const CORES = { amarela: '#e6b04a', vermelha: '#bb4c31', lama: '#5d6f84', branca: '#f1e6d0', carvao: '#2c2927', verde: '#86a07c', pedra: '#8b7c70' };
export const NOMES = Object.keys(CORES), indice = (m) => NOMES.indexOf(m);
const LINHAS = 17, tela = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d', { willReadFrequently: true }), w, h); return c; };
const deTela = (c) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };

/* As areias viram uma pilha de texturas: um sorteio só no desenho, seja qual for a camada. A pintura dá o relevo; a cor média é sempre a da tabela */
export function tecidos(img) {
    const N = 256, dados = new Uint8Array(N * N * 4 * NOMES.length), c = tela(N, N, () => {}), x = c.getContext('2d', { willReadFrequently: true });
    NOMES.forEach((nome, k) => {
        const cor = new THREE.Color(CORES[nome]).getRGB({}, THREE.SRGBColorSpace), alvo = [cor.r * 255, cor.g * 255, cor.b * 255], de = img.areias && { amarela: [0, 0], vermelha: [1, 0], lama: [0, 1], branca: [1, 1] }[nome];
        if (de) { const L = img.areias.width / 2, m = L * 0.05; x.drawImage(img.areias, de[0] * L + m, de[1] * L + m, L - 2 * m, L - 2 * m, 0, 0, N, N); }
        else { const l = Math.min(img.chao.width, img.chao.height) * 0.6; x.drawImage(img.chao, (k % 2) * l * 0.5, 0, l, l, 0, 0, N, N); }
        const p = x.getImageData(0, 0, N, N).data, media = [0, 0, 0]; for (let i = 0; i < p.length; i += 4) for (let q = 0; q < 3; q++) media[q] += p[i + q] / (N * N);
        const forca = de ? 1.05 : nome === 'carvao' ? 0.5 : 1.15; for (let i = 0; i < p.length; i += 4) { for (let q = 0; q < 3; q++) dados[k * N * N * 4 + i + q] = Math.max(0, Math.min(255, alvo[q] + (p[i + q] - media[q]) * forca)); dados[k * N * N * 4 + i + 3] = 255; }
    });
    const t = new THREE.DataArrayTexture(dados, N, N, NOMES.length); t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}
const COMUM = `precision highp sampler2DArray; uniform sampler2DArray uTec; uniform float uLuz;
vec3 tec(vec2 p, float m) { return pow(texture(uTec, vec3(p, m)).rgb, vec3(2.2)); }`;
const FIM = '\n#include <colorspace_fragment>\n}';

/* ---------- O corte: listras de verdade, na altura que a conta deu ---------- */
export class Corte {
    /* w × h: tamanho do plano, com o centro em (0, cy); lx: meia largura coberta pelas linhas de altura */
    constructor(tec, { w, h, cy = 0, lx = LX, rocha = 1, recorte = 0 }) {
        this.lx = lx; this.dados = new Uint16Array(NX * LINHAS); this.tex = new THREE.DataTexture(this.dados, NX, LINHAS, THREE.RedFormat, THREE.HalfFloatType); this.tex.magFilter = this.tex.minFilter = THREE.LinearFilter;
        this.u = { uTec: { value: tec }, uLuz: { value: 1 }, uTopos: { value: this.tex }, uN: { value: 0 }, uMat: { value: new Float32Array(16) }, uViva: { value: new Float32Array(16).fill(1) }, uAcesa: { value: -1 }, uAcesa2: { value: -1 }, uPulso: { value: 0 }, uPedra: { value: 1 }, uRocha: { value: rocha }, uRecorte: { value: recorte }, uMeia: { value: new THREE.Vector4(w / 2, h / 2, cy, lx) }, uDobra: { value: new THREE.Vector4(0, 1, 0, 0) }, uF: { value: 0 }, uAlfa: { value: 1 }, uDe: { value: new THREE.Vector2() }, uClarao: { value: 0 }, uEspelho: { value: 1 }, uSo: { value: 0 } };
        this.malha = new THREE.Mesh(new THREE.PlaneGeometry(w, h).translate(0, cy, 0), new THREE.ShaderMaterial({
            uniforms: this.u, transparent: true, side: THREE.DoubleSide,
            vertexShader: 'varying vec2 vP; uniform vec2 uDe; uniform float uEspelho; void main() { vP = vec2(position.x * uEspelho, position.y) + uDe; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
            fragmentShader: `${COMUM}
            uniform sampler2D uTopos; uniform int uN, uAcesa, uAcesa2; uniform float uMat[16], uViva[16]; uniform float uSo, uPulso, uPedra, uRocha, uRecorte, uF, uAlfa, uClarao; uniform vec4 uMeia, uDobra; uniform vec2 uDe; varying vec2 vP;
            float topo(int l, float u) { return texture2D(uTopos, vec2(u, (float(l) + 0.5) / ${LINHAS}.0)).r; }
            void main() {
                vec2 p = vP, q = vP - uDe; vec3 mancha = texture(uTec, vec3(p * 0.21 + 0.3, 6.0)).rgb; float n = mancha.g * 6.0 - 3.0;
                // a beira do bloco é quebrada à mão
                float bx = uMeia.x - abs(q.x) + n * 0.05 - 0.07, by = uRecorte > 0.5 ? uMeia.y - abs(q.y - uMeia.z) + n * 0.05 - 0.06 : 1.0; if (min(bx, by) < 0.0) discard;
                float y = p.y - uF * (uDobra.x * cos(uDobra.y * p.x + uDobra.z) + uDobra.w * p.x), u = ((p.x + uMeia.w) / (2.0 * uMeia.w) * ${NX - 1}.0 + 0.5) / ${NX}.0; bool dentro = abs(p.x) < uMeia.w || uRocha < 0.5;
                float ant = topo(0, u), t = ant, wob = n * 0.014; int cam = -1; if (!dentro || y <= ant) cam = -1; else { cam = -2; for (int l = 0; l < ${LINHAS - 1}; l++) { if (l >= uN) break; t = topo(l + 1, u); if (t - ant < 0.012) continue; if (y <= t + wob) { cam = l; break; } ant = t; } }
                if (cam == -2) { if (y < -0.02 || uRocha < 0.5) discard; cam = -1; }
                vec3 c; float brilho = 1.0;
                if (cam < 0) { if (uRocha < 0.5 || uSo > 0.5) discard; c = tec(p * 0.3, 6.0) * 0.62; float d = dentro ? topo(0, u) - y : 1.0; brilho -= 0.45 * exp(-max(0.0, d) * 22.0); }
                else {
                    float m = 0.0, viva = 1.0; for (int l = 0; l < 16; l++) if (l == cam) { m = uMat[l]; viva = uViva[l]; }
                    c = tec(vec2(p.x, y) * 0.5 + float(cam) * vec2(0.37, 0.21), m); float da = t + wob - y, db = y - ant - wob;
                    // cada camada é um rolinho achatado: claro em cima, sombra na junta
                    brilho += 0.16 * exp(-da * 26.0) - 0.42 * exp(-max(0.0, db) * 34.0) - 0.30 * exp(-da * 95.0); brilho *= mix(1.05, 0.94, uPedra);
                    float g = dot(c, vec3(0.33)); c = mix(vec3(g * 0.55 + 0.06) * vec3(1.0, 0.94, 0.88), c, viva);
                    if (cam == uAcesa || cam == uAcesa2) { float b = 0.55 + 0.45 * uPulso; brilho += 0.10 + 0.24 * b; c = mix(c, vec3(1.0, 0.66, 0.16), clamp(exp(-max(0.0, min(da, db) - 0.012) * 42.0) * (0.45 + 0.5 * b), 0.0, 1.0)) + vec3(0.03, 0.022, 0.01) * b; }
                }
                brilho -= 0.35 * exp(-min(bx, by) * 16.0); brilho *= 1.06 - 0.05 * q.x + uClarao * 0.7;
                gl_FragColor = vec4(c * brilho * uLuz, uAlfa);${FIM}`
        }));
    }
    por(linhas0, mats) {
        let linhas = linhas0;
        // onde a camada acaba no barranco, o topo dela segue reto até a pedra, em vez de subir como uma película
        linhas = linhas.map(l => Float32Array.from(l)); for (let l = 1; l < linhas.length; l++) for (let i = 0; i < NX; i++) { const t = (k) => linhas0[l][k] - linhas0[l - 1][k]; if (t(i) >= 0.012) continue; const k = i > 0 && t(i - 1) >= 0.012 ? i - 1 : i < NX - 1 && t(i + 1) >= 0.012 ? i + 1 : -1; if (k >= 0) linhas[l][i] = linhas0[l][k]; }
        for (let l = 0; l < LINHAS; l++) { const a = linhas[Math.min(l, linhas.length - 1)]; for (let i = 0; i < NX; i++) this.dados[l * NX + i] = THREE.DataUtils.toHalfFloat(a[i]); }
        this.tex.needsUpdate = true; this.u.uN.value = mats.length; mats.forEach((m, i) => { this.u.uMat.value[i] = indice(m); });
    }
}
/* As linhas da parede do túnel: deitadas, com um balanço de mão */
export const linhasDaParede = (de, ate) => topos.map((t, l) => Float32Array.from({ length: NX }, (_, i) => { const x = de + (ate - de) * i / (NX - 1); return t + (l ? 0.035 * Math.sin(x * 1.3 + l * 1.9) + 0.02 * Math.sin(x * 2.9 + l * 4.1) : 0); }));
export const linhasRetas = (n) => Array.from({ length: n + 1 }, (_, l) => Float32Array.from({ length: NX }, (_, i) => l * GROSSA + (l ? 0.02 * Math.sin(i * 0.31 + l * 2.3) : 0)));

/* ---------- Chão, buraco e areia: um terreno só, com a água escurecendo o fundo ---------- */
const terreno = (tec, extra = {}) => new THREE.ShaderMaterial({
    uniforms: { uTec: { value: tec }, uLuz: { value: 1 }, uA: { value: 6 }, uB: { value: 6 }, uNivel: { value: -0.12 }, uT: { value: 0 }, uPedra: { value: 0 }, uLonge: { value: 0.045 }, uTom: { value: new THREE.Color(1, 1, 1) }, ...extra }, side: THREE.DoubleSide,
    vertexShader: 'attribute float cobre, tem; varying vec3 vP, vN; varying float vC, vTem; void main() { vTem = tem; vP = position; vN = normal; vC = cobre; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `${COMUM} uniform float uA, uB, uNivel, uT, uPedra, uLonge; uniform vec3 uTom; varying vec3 vP, vN; varying float vC, vTem;
    void main() {
        if (vTem < 0.5) discard; vec3 n = normalize(vN), an = abs(n); vec2 uv = (an.y > 0.55 ? vP.xz : an.z > an.x ? vP.xy : vP.zy) * 0.42; vec3 c = mix(tec(uv, uA), tec(uv, uB), smoothstep(0.15, 0.85, vC)); if (uA > 5.5) c *= 0.8;
        float luz = 0.5 + 0.62 * max(0.0, dot(n, normalize(vec3(-0.5, 0.9, 0.35)))), fundo = max(0.0, uNivel - vP.y);
        if (fundo > 0.0) { vec2 w = vP.xz * 3.1 + vec2(uT * 0.32, -uT * 0.22); float k = abs(sin(w.x + sin(w.y * 1.3 + uT * 0.6)) + sin(w.y + sin(w.x * 1.1 - uT * 0.5))); luz += (0.13 * exp(-k * 5.0) - 0.02) * (1.0 - uPedra) * exp(-fundo * 0.4); c = mix(c * exp(-fundo * vec3(0.30, 0.09, 0.08)), vec3(0.02, 0.11, 0.13), 1.0 - exp(-fundo * 0.17)); }
        luz *= 1.12 / (1.0 + dot(vP.xz, vP.xz) * uLonge) ;
        gl_FragColor = vec4(c * luz * uLuz * uTom * vec3(1.05, 1.0, 0.93), 1.0);${FIM}`
});
function malhaDe(xs, zs, f, mat) {
    const g = new THREE.BufferGeometry(), n = xs.length, m = zs.length, p = new Float32Array(n * m * 3), i = []; for (let j = 0; j < m; j++) for (let k = 0; k < n; k++) p.set([xs[k], f ? f(xs[k], zs[j]) : 0, zs[j]], (j * n + k) * 3);
    for (let j = 0; j < m - 1; j++) for (let k = 0; k < n - 1; k++) { const a = j * n + k; i.push(a, a + n, a + 1, a + 1, a + n, a + n + 1); }
    g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('cobre', new THREE.BufferAttribute(new Float32Array(n * m), 1)); g.setAttribute('tem', new THREE.BufferAttribute(new Float32Array(n * m).fill(1), 1)); g.setIndex(i); g.computeVertexNormals(); const o = new THREE.Mesh(g, mat); o.frustumCulled = false; return o;
}
const faixa = (a, b, n) => Array.from({ length: n }, (_, k) => a + (b - a) * k / (n - 1));
const alturaPedra = (x, z) => Math.abs(x) < LX && Math.abs(z) < LZ ? pedra(x, z) : Math.max(0, ruido(x * 1.7, z * 1.7, 4)) * 0.03;

const sombraRedonda = () => deTela(tela(64, 64, (x) => { const g = x.createRadialGradient(32, 32, 2, 32, 32, 32); g.addColorStop(0, 'rgba(20,10,4,.6)'); g.addColorStop(1, 'rgba(20,10,4,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); }));
const brilho = () => deTela(tela(128, 128, (x) => { const g = x.createRadialGradient(64, 64, 2, 64, 64, 64); g.addColorStop(0, 'rgba(255,244,205,1)'); g.addColorStop(0.3, 'rgba(255,205,110,.5)'); g.addColorStop(1, 'rgba(255,170,60,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); }));

/* Uma coisa que caiu: pintura recortada. `pedra` a deixa da cor da camada, com sombra na beira, como um fóssil */
export function coisa(tex, tipo) {
    const { l, a } = COISAS[tipo], img = tex.image, k = Math.min(l / img.width, a / img.height), g = new THREE.PlaneGeometry(img.width * k, img.height * k);
    const u = { uMapa: { value: tex }, uPedra: { value: 0 }, uTinta: { value: new THREE.Color('#ffffff') }, uAlfa: { value: 1 }, uPx: { value: new THREE.Vector2(0.018 / (img.width * k), 0.022 / (img.height * k)) }, uAceso: { value: 0 }, uFundo: { value: 0 } };
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, side: THREE.DoubleSide, vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: `uniform sampler2D uMapa; uniform float uPedra, uAlfa, uAceso, uFundo; uniform vec3 uTinta; uniform vec2 uPx; varying vec2 vUv;
        void main() { vec4 c = texture2D(uMapa, vUv); float s = texture2D(uMapa, vUv + vec2(-uPx.x, uPx.y)).a, halo = max(max(texture2D(uMapa, vUv + uPx * 1.6).a, texture2D(uMapa, vUv - uPx * 1.6).a), s);
            float g = dot(c.rgb, vec3(0.3, 0.55, 0.15)); vec3 p = mix(c.rgb, (g * 1.25 + 0.05) * mix(vec3(1.0), uTinta * 1.7, 0.45), uPedra * 0.55); p = mix(p * exp(-uFundo * vec3(0.62, 0.2, 0.17)), p, step(uFundo, 0.001));
            vec3 beira = mix(vec3(0.05, 0.02, 0.01), vec3(1.0, 0.75, 0.3), uAceso); float fora = max(s, halo * uAceso) * mix(0.0, 0.62, max(uPedra, uAceso)) * (1.0 - c.a);
            float a = c.a + fora; if (a < 0.01) discard; gl_FragColor = vec4(mix(beira, p * (1.0 + uAceso * 0.25), c.a / a), a * uAlfa);${FIM}` }));
    m.renderOrder = 4; m.u = u; m.l = l; m.a = a; return m;
}

export function criarCena(tx, tec) {
    const g = new THREE.Group(), rio = new THREE.Group(), bloco = new THREE.Group(), tunel = new THREE.Group(), T = {}; g.add(rio, bloco, tunel); const mancha = sombraRedonda(), luzinha = brilho();
    const halo = (tam, cor = '#ffffff') => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: luzinha, color: cor, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); s.scale.setScalar(tam); s.renderOrder = 6; return s; };
    const pintado = (tex, h) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(h * tex.image.width / tex.image.height, h).translate(0, h / 2, 0), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false })); m.renderOrder = 1; return m; };

    /* 1. O buraco visto de cima */
    const bx = faixa(-LX - 0.12, LX + 0.12, 56), bz = faixa(-LZ - 0.12, LZ + 0.12, 34), matPedra = terreno(tec), matAreia = terreno(tec);
    rio.add(malhaDe([-9, -6, -4, -3, -2.6, ...bx, 2.6, 3, 4, 6, 9], [-8, -5, -3, -2, -1.6, ...bz, 1.6, 2, 3, 5, 8], alturaPedra, matPedra));
    const areia = malhaDe(Array.from({ length: NX }, (_, i) => xDe(i)), Array.from({ length: NZ }, (_, j) => zDe(j)), null, matAreia); g.add(areia);
    const uAgua = { uT: { value: 0 }, uAlfa: { value: 1 }, uAneis: { value: Array.from({ length: 6 }, () => new THREE.Vector4(0, 0, -9, 0)) } };
    const agua = new THREE.Mesh(new THREE.PlaneGeometry(2 * LX + 0.1, 2 * LZ + 0.1).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ uniforms: uAgua, transparent: true, depthWrite: false, vertexShader: 'varying vec2 vP; void main() { vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: `uniform float uT, uAlfa; uniform vec4 uAneis[6]; varying vec2 vP; void main() {
            vec2 n = vec2(sin(vP.x * 5.0 + uT * 1.1 + sin(vP.y * 3.0)), sin(vP.y * 6.0 - uT * 0.9 + sin(vP.x * 2.3))) * 0.05;
            for (int i = 0; i < 6; i++) { float id = uT - uAneis[i].z; if (id < 0.0 || id > 1.8) continue; vec2 d = vP - uAneis[i].xy; float r = length(d), o = r - id * 0.95; n += d / max(r, 0.05) * sin(o * 26.0) * exp(-o * o * 60.0) * (1.0 - id / 1.8) * uAneis[i].w; }
            float b = smoothstep(0.06, 0.34, n.x * 0.7 - n.y * 0.7 + 0.04); gl_FragColor = vec4(mix(vec3(0.03, 0.36, 0.44), vec3(0.85, 0.95, 0.92), b), (0.24 + 0.36 * b) * uAlfa);${FIM}` })); agua.position.y = -0.12; agua.renderOrder = 5; rio.add(agua);

    const cuias = ['amarela', 'vermelha', 'lama', 'branca'].map((mat, k) => {
        const o = new THREE.Group(), corpo = new Escultura(700 + k * 9).por(F.torno([[0.02, 0], [0.24, 0.01], [0.42, 0.14], [0.5, 0.34], [0.52, 0.42], [0.47, 0.44], [0.43, 0.36], [0.02, 0.3]], 26), ['#8a5a34', '#7d5230', '#946340', '#855631'][k], { amassa: 0.025 }).malha(massa({ side: THREE.DoubleSide }), false);
        const monte = new Escultura(740 + k).por(F.bola(0.42, 18), CORES[mat], { s: [1, 0.44, 1], p: [0, 0.36, 0], amassa: 0.035, freq: 5 }).malha(undefined, false), s = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: mancha, transparent: true, depthWrite: false })); s.position.set(0.06, 0.035, 0.05); s.renderOrder = 1;
        const vira = new THREE.Group(); vira.add(corpo, monte); o.add(vira, s); o.mat = mat; o.monte = monte; o.sombra = s; o.vira = vira; rio.add(o); return o;
    });
    const coisas = Object.keys(COISAS).map(tipo => { const o = coisa(tx[tipo], tipo), s = new THREE.Mesh(new THREE.PlaneGeometry(o.l * 1.3, o.a * 1.3), new THREE.MeshBasicMaterial({ map: mancha, transparent: true, depthWrite: false })); s.position.set(0.03, -0.05, -0.02); s.renderOrder = 2; o.add(s); o.sombra = s; o.tipo = tipo; rio.add(o); return o; });
    const graos = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.046, 1), new THREE.MeshLambertMaterial(), 420); graos.count = 0; graos.frustumCulled = false; graos.setColorAt(0, new THREE.Color()); g.add(graos);

    /* Quem está por perto: meu tio dormindo, com os seus zzz, e Hans */
    const gente = ['tio-dorme', 'hans'].map(n => { const o = new THREE.Group(), f = pintado(tx[n], 1); f.material.depthTest = false; f.renderOrder = 8; const s = new THREE.Mesh(new THREE.PlaneGeometry(1.25 * tx[n].image.width / tx[n].image.height, 0.3), new THREE.MeshBasicMaterial({ map: mancha, transparent: true, depthWrite: false, depthTest: false })); s.position.set(0, 0.03, -0.02); s.renderOrder = 7; o.add(s, f); o.figura = f; o.prop = tx[n].image.width / tx[n].image.height; o.meta = V(0, 0, 0); o.visible = false; g.add(o); return o; });
    const zes = Array.from({ length: 3 }, () => { const t = deTela(tela(64, 64, (x) => { x.font = '700 54px Fredoka, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineWidth = 9; x.strokeStyle = '#3b2314'; x.lineJoin = 'round'; x.strokeText('z', 32, 30); x.fillStyle = '#fff3d6'; x.fillText('z', 32, 30); })), m = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, depthTest: false, toneMapped: false })); m.renderOrder = 10; gente[0].add(m); return m; });

    /* 2. O bloco e o fio */
    const chaoB = malhaDe([-9, -4, 0, 4, 9], [-6.5, -3, 0, 3, 7, 14], null, terreno(tec, { uLonge: { value: 0.03 }, uNivel: { value: -9 }, uTom: { value: new THREE.Color(0.86, 0.68, 0.53) } })); chaoB.position.y = -ALTO; bloco.add(chaoB);
    const fundo = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tx.fundo, toneMapped: false })); fundo.position.z = -6.6; g.add(fundo);
    const nas = malhaDe([-META, -2.6, ...bx, 2.6, META], [-1.75, ...faixa(-LZ - 0.12, 0, 18)], alturaPedra, matPedra); bloco.add(nas);
    const corte = new Corte(tec, { w: 2 * META, h: ALTO, cy: -ALTO / 2 }); bloco.add(corte.malha);
    const lados = new Escultura(800).por(F.caixa(0.25, ALTO, 1.7, 0.1), '#5f544b', { p: [-META + 0.2, -ALTO / 2 - 0.03, -0.9], amassa: 0.05 }).por(F.caixa(0.25, ALTO, 1.7, 0.1), '#5f544b', { p: [META - 0.2, -ALTO / 2 - 0.03, -0.9], amassa: 0.05 }).malha(); bloco.add(lados);
    const eixo = new THREE.Group(); eixo.position.set(0, -ALTO, 0.02); bloco.add(eixo);   // a fatia tomba em volta do pé
    const frente = new Escultura(810).por(new THREE.BoxGeometry(2 * META + 0.06, ALTO + 0.14, 0.95, 26, 14, 5), '#ffffff', { p: [0, ALTO / 2 + 0.05, 0.5], amassa: 0.13, freq: 1.7 }).malha(terreno(tec, { uNivel: { value: -9 }, uLonge: { value: 0.02 } }), false); { const n = frente.geometry.attributes.position.count; frente.geometry.setAttribute('cobre', new THREE.BufferAttribute(new Float32Array(n), 1)); frente.geometry.setAttribute('tem', new THREE.BufferAttribute(new Float32Array(n).fill(1), 1)); } eixo.add(frente);
    const verso = new Corte(tec, { w: 2 * META, h: ALTO, cy: -ALTO / 2 }); verso.u.uTopos.value = corte.tex; verso.malha.position.set(0, ALTO, -0.09); eixo.add(verso.malha);
    const fio = new THREE.Group(), puxador = () => new Escultura(820).por(F.capsula(0.17, 0.4, 12), '#c9543a', { r: [Math.PI / 2, 0, 0], amassa: 0.02 }).por(F.anel(0.14, 0.03), '#e8c069', { r: [0, Math.PI / 2, 0], amassa: 0 }).malha(undefined, false);
    for (const s of [-1, 1]) { const p = puxador(); p.position.set(s * (META - 0.12), 0, 1.3); fio.add(p); const h = halo(1.25, '#ffcf6a'); h.position.set(s * (META - 0.12), 0, 1.5); fio.add(h); } const arame = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 2 * META + 0.4, 6).rotateZ(Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#ffe9b0', toneMapped: false })); fio.add(arame); const porCima = new THREE.Mesh(arame.geometry, new THREE.MeshBasicMaterial({ color: '#ffe9b0', toneMapped: false, transparent: true, opacity: 0.5, depthTest: false })); porCima.renderOrder = 9; porCima.position.z = 1.25; porCima.scale.x = 0.93; fio.add(porCima); bloco.add(fio);
    const sorte = sorteio(9), migalhas = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.06, 0), new THREE.MeshLambertMaterial({ color: '#8b7c70' }), 40); migalhas.frustumCulled = false; migalhas.count = 0; bloco.add(migalhas);

    /* 3. A parede do túnel, em três pedaços, e inteira */
    const mats = PAREDE.map(c => c.mat), pedacos = [0, 1, 2].map(n => {
        const o = new THREE.Group(), x0 = (n - 1) * LARGO, c = new Corte(tec, { w: LARGO - 0.05, h: 2 * PEDACO, lx: LARGO / 2, rocha: 0, recorte: 1 }); c.por(linhasDaParede(x0 - LARGO / 2, x0 + LARGO / 2), mats);
        const atras = new Escultura(850 + n).por(F.caixa(LARGO - 0.03, 2 * PEDACO + 0.01, 0.3, 0.08), '#3d332c', { p: [0, 0, -0.18], amassa: 0.03 }).malha(undefined, false); o.add(atras, c.malha); o.corte = c; o.atras = atras; o.position.x = x0; o.x0 = x0; tunel.add(o); return o;
    });
    const inteira = new Corte(tec, { w: 3 * LARGO + 0.5, h: 4.95, lx: 1.5 * LARGO + 0.25, rocha: 0, recorte: 1 }); inteira.por(linhasDaParede(-1.5 * LARGO - 0.25, 1.5 * LARGO + 0.25), mats); inteira.malha.position.z = -0.36; inteira.u.uAlfa.value = 0; tunel.add(inteira.malha);
    const dobrado = new Corte(tec, { w: 2 * LX + 1.1, h: 4.6, cy: 0.9, lx: LX + 0.55, rocha: 0 }); dobrado.malha.visible = false; bloco.add(dobrado.malha);
    const pontos = Array.from({ length: 13 }, () => { const m = new THREE.Mesh(new THREE.CircleGeometry(0.055, 14), new THREE.MeshBasicMaterial({ color: '#fff3c4', toneMapped: false, transparent: true, depthWrite: false })); m.renderOrder = 7; m.visible = false; tunel.add(m); return m; });

    // no chão do túnel, em cada pedaço: o achado daquele dia e os três viajantes
    pedacos.forEach((o, n) => {
        o.corte.u.uDe.value.y = (topos[ACHADOS[n].i] + topos[ACHADOS[n].i + 1]) / 2; const piso = new Escultura(860 + n).por(F.caixa(LARGO - 0.12, 0.1, 0.34, 0.04), '#5b4a3d', { p: [0, -0.64, 0.14], amassa: 0.03 }).malha(undefined, false); o.add(piso);
        o.trio = pintado(tx.trio, 0.76); o.trio.position.set(0.4, -0.6, 0.24); o.trio.renderOrder = 8; o.add(o.trio); o.achado = coisa(tx[ACHADOS[n].tipo], ACHADOS[n].tipo); o.achado.position.set(-0.4, 0, 0.03); o.achado.scale.setScalar(0.84); o.achado.u.uPedra.value = 0.7; o.achado.u.uTinta.value.set(CORES[PAREDE[ACHADOS[n].i].mat]); o.add(o.achado);
    });
    const final = ACHADOS[2].y - ACHADOS[0].y; inteira.u.uDe.value.y = ACHADOS[0].y + final / 2; inteira.malha.position.y = final / 2;
    const dobradas = Object.keys(COISAS).map(t => { const o = coisa(tx[t], t); o.u.uPedra.value = 0.7; o.visible = false; bloco.add(o); return o; }); dobrado.malha.position.set(0, -1.7, 0);
    // a fatia pronta, para fazer um bolo igual
    const modelo = new THREE.Group(); modelo.corte = new Corte(tec, { w: 4.9, h: 2.25, cy: -0.125 + 0 }); modelo.corte.u.uDe.value.y = -1; modelo.corte.u.uSo.value = 1; const folha = new Escultura(880).por(F.caixa(5, 2.5, 0.06, 0.03), '#f6ead0', { p: [0, -0.02, -0.08], amassa: 0.04 }).malha(new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }), false), beira = new Escultura(881).por(F.caixa(5.25, 2.75, 0.06, 0.03), '#9a6a3a', { p: [0, -0.02, -0.16], amassa: 0.05 }).malha(new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }), false); modelo.add(beira, folha, modelo.corte.malha); modelo.coisas = []; modelo.visible = false; g.add(modelo);
    return Object.assign(T, { g, rio, bloco, tunel, areia, matAreia, matPedra, agua, uAgua, cuias, coisas, graos, fundo, nas, corte, verso, eixo, fio, migalhas, sorte, pedacos, inteira, dobrado, pontos, halo, pintado, tx, chaoB, lados, dobradas, modelo, indice, gente, zes });
}
/* Atualiza a areia: altura, inclinação e o quanto a camada nova já cobre a antiga */
export function porAreia(c, alt, cobre) {
    const p = c.areia.geometry.attributes.position, n = c.areia.geometry.attributes.normal, a = c.areia.geometry.attributes.cobre, v = c.areia.geometry.attributes.tem, dx = 4 * LX / (NX - 1), dz = 4 * LZ / (NZ - 1);
    for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const k = j * NX + i, h = alt[k]; let y = h, tem = 1; if (h <= BASE[k] + 0.012) { y = -9; for (const m of [i > 0 ? k - 1 : k, i < NX - 1 ? k + 1 : k, j > 0 ? k - NX : k, j < NZ - 1 ? k + NX : k]) if (alt[m] > BASE[m] + 0.012 && alt[m] > y) y = alt[m]; if (y < -8) { tem = 0; y = Math.min(h, alt[(NZ * NX - 1) / 2] - 0.05); } } p.array[k * 3 + 1] = y; v.array[k] = tem; if (cobre) a.array[k] = Math.min(1, cobre[k] / 0.05); const e = alt[k - (i > 0)], d = alt[k + (i < NX - 1)], f = alt[k - (j > 0 ? NX : 0)], q = alt[k + (j < NZ - 1 ? NX : 0)], nx = (e - d) / dx, nz = (f - q) / dz, l = Math.hypot(nx, 1, nz); n.array[k * 3] = nx / l; n.array[k * 3 + 1] = 1 / l; n.array[k * 3 + 2] = nz / l; }
    p.needsUpdate = n.needsUpdate = a.needsUpdate = v.needsUpdate = true;
}
