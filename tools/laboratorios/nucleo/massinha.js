// A massinha em 3D: ruído, textura de dedo, material e "escultura" (muitas peças numa malha só, para o tablet).
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

/* Sorteio com semente: a cena sai sempre igual, o que permite testar */
export function sorteio(semente) {
    let a = semente >>> 0;
    return () => {
        a = (a + 0x6D2B79F5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}
const hash = (x, y, z) => {
    let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 2147483647);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
const suave = (t) => t * t * (3 - 2 * t);
const mix = (a, b, t) => a + (b - a) * t;
/* Ruído de valor, de -1 a 1; `volta` faz a textura se repetir sem emenda */
export function ruido(x, y, z = 0, volta = 0) {
    const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
    const u = suave(x - xi), v = suave(y - yi), w = suave(z - zi);
    const m = (n) => volta ? ((n % volta) + volta) % volta : n;
    const h = (i, j, k) => hash(m(xi + i), m(yi + j), zi + k);
    return 2 * mix(
        mix(mix(h(0, 0, 0), h(1, 0, 0), u), mix(h(0, 1, 0), h(1, 1, 0), u), v),
        mix(mix(h(0, 0, 1), h(1, 0, 1), u), mix(h(0, 1, 1), h(1, 1, 1), u), v), w) - 1;
}

let normalDeDedo = null;
/* Relevo de massinha amassada, com algumas marcas de dedo */
export function relevoDeDedo() {
    if (normalDeDedo) return normalDeDedo;
    const N = 256, alt = new Float32Array(N * N), rnd = sorteio(7);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        const u = x / N, v = y / N;
        alt[y * N + x] = ruido(u * 5, v * 5, 1, 5) * 1.5 + ruido(u * 14, v * 14, 2, 14) * 0.55 + ruido(u * 60, v * 60, 3, 60) * 0.1;
    }
    for (let k = 0; k < 7; k++) {
        const cx = rnd() * N, cy = rnd() * N, ang = rnd() * 6.3, r = 20 + rnd() * 10;
        for (let dy = -34; dy <= 34; dy++) for (let dx = -34; dx <= 34; dx++) {
            const a = dx * Math.cos(ang) + dy * Math.sin(ang), b = (-dx * Math.sin(ang) + dy * Math.cos(ang)) * 1.35;
            const d = Math.hypot(a, b);
            if (d > r) continue;
            const i = (((cy + dy) | 0) + N) % N * N + (((cx + dx) | 0) + N) % N, borda = suave(1 - d / r);
            alt[i] += -0.9 * borda + Math.sin(Math.hypot(a + 9, b) * 1.7) * 0.16 * borda;
        }
    }
    const px = new Uint8Array(N * N * 4), em = (x, y) => alt[((y + N) % N) * N + (x + N) % N];
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        const n = new THREE.Vector3(em(x - 1, y) - em(x + 1, y), em(x, y - 1) - em(x, y + 1), 0.9).normalize(), i = (y * N + x) * 4;
        px[i] = n.x * 127 + 128; px[i + 1] = n.y * 127 + 128; px[i + 2] = n.z * 127 + 128; px[i + 3] = 255;
    }
    const t = new THREE.DataTexture(px, N, N);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter;
    t.generateMipmaps = true; t.needsUpdate = true;
    return (normalDeDedo = t);
}

export const massa = (op = {}) => new THREE.MeshStandardMaterial({
    vertexColors: true, roughness: 0.78, normalMap: relevoDeDedo(), normalScale: new THREE.Vector2(1.1, 1.1), envMapIntensity: 0.6, ...op
});

/* Normais lisas mesmo nas emendas: junta pela posição, não pelo vértice */
export function alisar(geo) {
    geo.computeVertexNormals();
    const p = geo.attributes.position, n = geo.attributes.normal, soma = new Map();
    const chave = (i) => `${Math.round(p.getX(i) * 500)},${Math.round(p.getY(i) * 500)},${Math.round(p.getZ(i) * 500)}`;
    for (let i = 0; i < p.count; i++) {
        const k = chave(i), s = soma.get(k) || [0, 0, 0];
        s[0] += n.getX(i); s[1] += n.getY(i); s[2] += n.getZ(i);
        soma.set(k, s);
    }
    for (let i = 0; i < p.count; i++) {
        const [x, y, z] = soma.get(chave(i)), d = Math.hypot(x, y, z) || 1;
        n.setXYZ(i, x / d, y / d, z / d);
    }
    return geo;
}
/* Entorta a peça como mão de gente: nenhuma forma sai perfeita */
export function amassar(geo, forca = 0.03, freq = 2.2, semente = 0) {
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
        const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = x * freq + semente * 7.3, b = y * freq + 11, c = z * freq + 5;
        p.setXYZ(i, x + ruido(a, b, c) * forca, y + ruido(a + 31, b, c) * forca, z + ruido(a, b + 47, c) * forca);
    }
    return alisar(geo);
}

export const F = {
    bola: (r = 1, d = 18) => new THREE.SphereGeometry(r, d, Math.round(d * 0.7)),
    capsula: (r, h, d = 10) => new THREE.CapsuleGeometry(r, h, 5, d),
    caixa: (x, y, z, r = 0.08) => mergeVertices(new RoundedBoxGeometry(x, y, z, 2, Math.min(r, x / 2.01, y / 2.01, z / 2.01))),
    cone: (r, h, d = 7) => new THREE.ConeGeometry(r, h, d, 3),
    cilindro: (a, b, h, d = 18) => new THREE.CylinderGeometry(a, b, h, d, 2),
    torno: (pontos, d = 28) => new THREE.LatheGeometry(pontos.map(([x, y]) => new THREE.Vector2(x, y)), d),
    anel: (r, t, arco = Math.PI * 2, d = 36) => new THREE.TorusGeometry(r, t, 10, d, arco)
};

/* Junta peças de cores diferentes numa malha só: uma chamada de desenho por escultura */
export class Escultura {
    constructor(semente = 1) { this.pecas = []; this.n = semente; }
    por(geo, cor, { p = [0, 0, 0], r = [0, 0, 0], s = 1, amassa = 0.02, freq = 2.6 } = {}) {
        if (!geo.index) geo = mergeVertices(geo);
        const e = Array.isArray(s) ? s : [s, s, s];
        geo.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(...p), new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)), new THREE.Vector3(...e)));
        if (amassa) amassar(geo, amassa, freq, this.n++);
        const c = new THREE.Color(cor), n = geo.attributes.position.count, cores = new Float32Array(n * 3);
        for (let i = 0; i < n; i++) cores.set([c.r, c.g, c.b], i * 3);
        if (!geo.attributes.color) geo.setAttribute('color', new THREE.BufferAttribute(cores, 3));
        for (const a of Object.keys(geo.attributes)) if (!['position', 'normal', 'uv', 'color'].includes(a)) geo.deleteAttribute(a);
        this.pecas.push(geo);
        return this;
    }
    malha(material = Escultura.padrao(), sombra = true) {
        const m = new THREE.Mesh(mergeGeometries(this.pecas), material);
        this.pecas.forEach(g => g.dispose());
        m.castShadow = m.receiveShadow = sombra;
        return m;
    }
    static padrao() { return (Escultura._m ||= massa()); }
}

/* Bloco de terreno: altura e cor por função; os lados aparecem, como numa maquete */
export function terreno({ largura, fundo, nx = 60, nz = 44, base = 1.1, altura, cor }) {
    const g = new THREE.BoxGeometry(largura, 1, fundo, nx, 3, nz), p = g.attributes.position, c = new Float32Array(p.count * 3), k = new THREE.Color();
    for (let i = 0; i < p.count; i++) {
        const x = p.getX(i), z = p.getZ(i), t = p.getY(i) + 0.5, h = altura(x, z);
        p.setY(i, mix(-base, h, t));
        k.set(cor(x, z, h, t)); k.toArray(c, i * 3);
    }
    g.setAttribute('color', new THREE.BufferAttribute(c, 3));
    const uv = g.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) * 0.35, (p.getZ(i) + p.getY(i)) * 0.35);
    alisar(g);
    const m = new THREE.Mesh(g, Escultura.padrao());
    m.receiveShadow = m.castShadow = true;
    return m;
}
