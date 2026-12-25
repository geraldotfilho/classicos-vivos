// A cena do laboratório 3: o abrigo escuro, a pedrinha que faz de montanha, a lanterna no cordão, as marcas e a roda.
// Olha-se para o sul: o fundo (-z) é onde o sol fica mais alto; a sombra vem na direção da criança (+z).
import * as THREE from 'three';
import { Escultura, F, massa, ruido } from '../nucleo/massinha.js';
import { pontaJogo, solJogo, EPOCAS } from './sol.js';

export const PANO = -3.4, BASE = 0.17, H0 = 5;   // H0: o jogo mostra 5 horas para cada lado do meio-dia
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const tela = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
const liso = (cor, op = {}) => new THREE.MeshBasicMaterial({ color: cor, toneMapped: false, transparent: true, depthWrite: false, ...op });

/* Chão de terra batida e pano de remendos, como o abrigo da gravura do capítulo 12 */
const terra = () => tela(1024, 1024, (x, w, h) => { const im = x.createImageData(w, h); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const u = i / w, v = j / h, k = 1 + ruido(u * 7, v * 7, 1) * 0.12 + ruido(u * 40, v * 40, 2) * 0.07 + ruido(u * 210, v * 210, 3) * 0.1 + ruido(u * 420, v * 420, 4) * 0.07; im.data.set([176 * k, 143 * k, 112 * k, 255], (j * w + i) * 4); } x.putImageData(im, 0, 0); });
const remendos = () => tela(1024, 512, (x, w, h) => {
    const cores = ['#b99a78', '#a98563', '#c4a987', '#9d7a5c', '#b48f72', '#c9b193']; let k = 0;
    for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) { x.fillStyle = cores[(k * 5 + j * 2) % 6]; k++; x.fillRect(i * w / 6, j * h / 3, w / 6 + 1, h / 3 + 1); }
    x.globalAlpha = 0.09; for (let y = 0; y < h; y += 3) { x.fillStyle = y % 2 ? '#fff' : '#3a2010'; x.fillRect(0, y, w, 1); } for (let i = 0; i < w; i += 3) { x.fillStyle = i % 2 ? '#fff' : '#3a2010'; x.fillRect(i, 0, 1, h); }
    x.globalAlpha = 0.65; x.strokeStyle = '#6d4a30'; x.lineWidth = 3; x.setLineDash([11, 8]); for (let i = 1; i < 6; i++) { x.beginPath(); x.moveTo(i * w / 6 + 5, 0); x.lineTo(i * w / 6 + 5, h); x.stroke(); } for (let j = 1; j < 3; j++) { x.beginPath(); x.moveTo(0, j * h / 3 + 5); x.lineTo(w, j * h / 3 + 5); x.stroke(); }
});
/* Os perfis que fazem sombra no pano. Só o contorno: quem está do lado de cá da luz não aparece */
const perfil = (desenho) => { const t = tela(512, 640, (x) => { x.fillStyle = '#000'; x.strokeStyle = '#000'; x.lineCap = x.lineJoin = 'round'; desenho(x); }); return t; };
const PERFIS = {
    tio: (x) => {   // cabelo em pé, narigão e bigode, virado para a direita
        x.beginPath(); x.moveTo(60, 640); x.quadraticCurveTo(70, 535, 185, 500); x.lineTo(196, 440); x.quadraticCurveTo(128, 370, 124, 265); x.quadraticCurveTo(140, 140, 250, 136); x.quadraticCurveTo(334, 142, 338, 214); x.quadraticCurveTo(362, 226, 348, 254); x.bezierCurveTo(372, 268, 446, 300, 440, 340); x.bezierCurveTo(436, 366, 396, 362, 372, 352);
        x.bezierCurveTo(412, 362, 440, 392, 424, 428); x.bezierCurveTo(408, 408, 388, 404, 366, 404); x.bezierCurveTo(392, 434, 384, 474, 340, 478); x.quadraticCurveTo(306, 480, 300, 486); x.lineTo(304, 508); x.quadraticCurveTo(424, 536, 440, 640); x.fill();
        for (const [a, b, c, d, e, f] of [[322, 178, 262, 140, 372, 92], [292, 160, 226, 140, 300, 48], [252, 150, 184, 160, 212, 44], [212, 156, 146, 200, 126, 72], [176, 172, 128, 238, 62, 134], [150, 220, 122, 290, 36, 214], [140, 268, 134, 344, 34, 304], [142, 320, 156, 392, 62, 392]]) { x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo((a + e) / 2 + 12, (b + f) / 2 - 8, e, f); x.quadraticCurveTo((c + e) / 2 + 8, (d + f) / 2 + 8, c, d); x.fill(); }
    },
    hans: (x) => {  // cabelo comprido, ombros largos e o barbão, virado para a esquerda
        x.beginPath(); x.moveTo(510, 640); x.quadraticCurveTo(505, 530, 420, 505); x.bezierCurveTo(446, 400, 436, 290, 420, 220); x.quadraticCurveTo(390, 104, 282, 108); x.quadraticCurveTo(186, 116, 180, 210); x.quadraticCurveTo(156, 222, 172, 250); x.bezierCurveTo(150, 268, 116, 292, 126, 308); x.quadraticCurveTo(136, 322, 168, 316);
        x.bezierCurveTo(112, 326, 78, 372, 84, 430); x.lineTo(68, 470); x.lineTo(92, 476); x.lineTo(86, 520); x.lineTo(114, 514); x.lineTo(118, 556); x.lineTo(146, 538); x.lineTo(162, 572); x.lineTo(184, 540); x.quadraticCurveTo(216, 530, 236, 506); x.quadraticCurveTo(178, 560, 172, 640); x.fill();
    },
    caneca: (x) => { x.beginPath(); x.roundRect(120, 330, 210, 270, 24); x.fill(); x.lineWidth = 36; x.beginPath(); x.arc(335, 460, 66, -1.4, 1.4); x.stroke(); }
};

/* Fita no chão que passa por uma lista de pontos: o caminho da sombra e a roda de cordão */
class Fita {
    constructor(n, larg, cor, y, op) { this.n = n; this.larg = larg; this.y = y; const g = this.g = new THREE.BufferGeometry(), i = []; g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 6), 3)); for (let k = 0; k < n - 1; k++) i.push(k * 2, k * 2 + 1, k * 2 + 2, k * 2 + 2, k * 2 + 1, k * 2 + 3); g.setIndex(i); this.malha = new THREE.Mesh(g, liso(cor, { side: THREE.DoubleSide, ...op })); this.malha.frustumCulled = false; this.malha.renderOrder = 2; }
    por(f) { const p = this.g.attributes.position; let a = f(0); for (let k = 0; k < this.n; k++) { const q = f(k / (this.n - 1)), b = f(Math.min(1, (k + 1) / (this.n - 1))), c = k ? a : q, dx = b.x - c.x, dz = b.z - c.z, d = Math.hypot(dx, dz) || 1, l = this.larg / 2; p.setXYZ(k * 2, q.x - dz / d * l, this.y, q.z + dx / d * l); p.setXYZ(k * 2 + 1, q.x + dz / d * l, this.y, q.z - dx / d * l); a = q; } p.needsUpdate = true; }
    trecho(a, b) { const q = (v) => Math.round(v * (this.n - 1)); this.g.setDrawRange(q(a) * 6, Math.max(0, q(b) - q(a)) * 6); }
}
/* Raio de luz: um cilindro fino entre dois pontos */
class Fio { constructor(cor, r = 0.012) { this.malha = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, 6), liso(cor, { opacity: 0.55, blending: THREE.AdditiveBlending })); this.malha.visible = false; } entre(a, b) { const d = b.clone().sub(a), l = d.length(); this.malha.position.copy(a).addScaledVector(d, 0.5); this.malha.scale.set(1, l, 1); this.malha.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); } }

const brilho = () => tela(128, 128, (x) => { const g = x.createRadialGradient(64, 64, 2, 64, 64, 64); g.addColorStop(0, 'rgba(255,244,205,1)'); g.addColorStop(0.25, 'rgba(255,205,110,.62)'); g.addColorStop(1, 'rgba(255,170,60,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); });
let texBrilho = null;
const halo = (tam, cor = '#ffffff') => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: texBrilho ||= brilho(), color: cor, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); s.scale.setScalar(tam); s.renderOrder = 6; return s; };

export function criarCena() {
    const g = new THREE.Group();
    const chao = new THREE.Mesh(new THREE.PlaneGeometry(18, 18), new THREE.MeshStandardMaterial({ map: terra(), roughness: 0.95 })); chao.rotation.x = -Math.PI / 2; chao.receiveShadow = true; g.add(chao);
    const pano = new THREE.Mesh(new THREE.PlaneGeometry(18, 9, 60, 20), new THREE.MeshStandardMaterial({ map: remendos(), roughness: 1, side: THREE.DoubleSide })); { const p = pano.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 2.1) * 0.05 + ruido(p.getX(i), p.getY(i)) * 0.07); pano.geometry.computeVertexNormals(); } pano.position.set(0, 4.5, PANO - 0.12); g.add(pano);
    const seixos = new Escultura(610); for (let k = 0; k < 26; k++) { const a = k * 2.4, r = 3.3 + (k % 5) * 0.32; if (Math.abs(Math.cos(a) * r) < 2.9 && Math.sin(a) * r > -2.9) continue; seixos.por(F.bola(0.09 + (k % 4) * 0.05, 9), ['#7f6a58', '#8d7763', '#6e5b4c'][k % 3], { p: [Math.cos(a) * r, 0.03, Math.sin(a) * r * 0.8 + 0.2], s: [1.2, 0.7, 1], amassa: 0.05 }); } g.add(seixos.malha());

    // a montanha: fina como um dente, senão ela esconde a própria sombra ao meio-dia. A sombra dela é desenhada pela conta
    const bico = new Escultura(620).por(new THREE.ConeGeometry(BASE, 1, 7, 5).translate(0, 0.5, 0), '#8a8078', { amassa: 0.028, freq: 4 }).malha(massa({ flatShading: true, roughness: 0.85 })); bico.castShadow = false; g.add(bico);
    const N = 14, gs = new THREE.BufferGeometry(); gs.setAttribute('position', new THREE.BufferAttribute(new Float32Array((N + 2) * 3), 3)); // 0, o pé; 1, a ponta; de 2 a N + 1, a volta por trás do bico
    gs.setIndex([...Array.from({ length: N - 1 }, (_, k) => [0, k + 2, k + 3]).flat(), 0, 1, 2, 0, N + 1, 1]);
    const sombras = [[1, 0.5], [1.22, 0.24]].map(([larg, op], i) => { const m = new THREE.Mesh(i ? gs.clone() : gs, liso('#1c0f08', { opacity: op, side: THREE.DoubleSide })); m.position.y = 0.012 + i * 0.002; m.renderOrder = 1; m.frustumCulled = false; g.add(m); return { m, larg, op }; });
    const sombrear = (p, forca = 1) => { const T = Math.hypot(p.x, p.z), tam = Math.min(T, 9), a = Math.atan2(p.z, p.x); for (const s of sombras) { s.m.visible = forca > 0.02; s.m.material.opacity = s.op * forca; const r = BASE * s.larg, q = s.m.geometry.attributes.position; q.setXYZ(0, 0, 0, 0); const f = Math.acos(Math.min(1, r / Math.max(r * 1.001, tam))); q.setXYZ(1, Math.cos(a) * tam, 0, Math.sin(a) * tam); for (let k = 0; k < N; k++) { const b = a + f + (2 * Math.PI - 2 * f) * k / (N - 1); q.setXYZ(k + 2, Math.cos(b) * r, 0, Math.sin(b) * r); } q.needsUpdate = true; } };

    // a lanterna: gaiola de latão com vidro, sem chama à mostra
    const lanterna = new THREE.Group(), corpo = new Escultura(630).por(F.cilindro(0.15, 0.17, 0.07), '#b98a3c', { p: [0, -0.2, 0], amassa: 0.008 }).por(F.cone(0.17, 0.12, 14), '#c99a48', { p: [0, 0.22, 0], amassa: 0.008 }).por(F.anel(0.08, 0.017), '#8a6428', { p: [0, 0.34, 0], amassa: 0 }); for (let k = 0; k < 4; k++) corpo.por(F.capsula(0.014, 0.34), '#8a6428', { p: [Math.cos(k * 1.571 + 0.78) * 0.14, 0, Math.sin(k * 1.571 + 0.78) * 0.14], amassa: 0 });
    lanterna.add(corpo.malha(massa({ metalness: 0.35, roughness: 0.5, emissive: '#5a3a10', emissiveIntensity: 0.6 }), false), new THREE.Mesh(new THREE.SphereGeometry(0.115, 16, 12), new THREE.MeshBasicMaterial({ color: '#fff0c0', toneMapped: false })), halo(1.5)); g.add(lanterna);
    const luz = new THREE.PointLight('#ffc37a', 9, 0, 1.6); g.add(luz);

    // o cordão do sol: duas estacas e o arco, refeito a cada época
    const arco = new THREE.Group(); g.add(arco); let malhaArco = null; const estacas = [0, 1].map(k => { const e = new Escultura(640 + k).por(new THREE.CylinderGeometry(0.03, 0.045, 1, 8, 4).translate(0, 0.5, 0), '#7a5534', { amassa: 0.012 }).malha(); e.castShadow = false; arco.add(e); return e; });
    // paradas que brilham, sóis-fantasma e fios de luz
    const paradas = Array.from({ length: 5 }, () => { const s = halo(0.62, '#ffe9a0'); s.material.depthTest = false; const m = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 10), new THREE.MeshBasicMaterial({ color: '#fffbe6', toneMapped: false })); s.add(m); s.visible = false; g.add(s); return s; });
    const fantasmas = ['#ffb03a', '#ff7a4a'].map(c => { const o = new THREE.Group(); o.add(new THREE.Mesh(new THREE.SphereGeometry(0.1, 14, 10), liso(c, { opacity: 0.9 })), halo(0.85, c)); o.visible = false; g.add(o); return o; });
    const fios = [new Fio('#ffd27a'), new Fio('#ffb03a'), new Fio('#ff7a4a')]; for (const f of fios) g.add(f.malha);

    // o caminho, a roda e os cruzamentos
    const caminho = new Fita(161, 0.045, '#fff1cf', 0.022, { opacity: 0.9 }), dentro = new Fita(161, 0.075, '#ffc247', 0.026), roda = new Fita(121, 0.05, '#e4572e', 0.03), regua = new Fita(2, 0.05, '#e4572e', 0.03); for (const f of [caminho, dentro, roda, regua]) { f.malha.visible = false; g.add(f.malha); }
    const no = new Escultura(650).por(F.bola(0.09, 12), '#e4572e', { amassa: 0.02 }).por(F.capsula(0.022, 0.16), '#e4572e', { p: [0.09, 0, 0.1], r: [1.3, 0, -0.6] }).por(F.capsula(0.022, 0.16), '#e4572e', { p: [-0.09, 0, 0.1], r: [1.3, 0, 0.6] }).malha(); no.visible = false; g.add(no);
    const cruzes = ['#ffb03a', '#ff7a4a'].map(c => { const o = new THREE.Group(), a = new THREE.Mesh(new THREE.RingGeometry(0.1, 0.15, 28), liso(c, { side: THREE.DoubleSide })), h = halo(0.55, c); a.rotation.x = -Math.PI / 2; h.position.y = 0.05; o.add(a, h); o.position.y = 0.05; o.visible = false; g.add(o); return o; });
    // a bota do meu tio: em dezembro a sombra sobe por ela
    const pe = new THREE.Group(); [[0, 2.5, 0], [0.12, 3.15, 0.12]].forEach(([x, z, giro], i) => {   // de lado, para se reconhecer de cima
        const e = new Escultura(660 + i * 20).por(F.capsula(0.21, 0.4, 16), '#a5653c', { p: [0, 0.44, 0] }).por(F.bola(0.22, 16), '#a5653c', { p: [0.27, 0.17, 0], s: [1.6, 0.8, 1] }).por(F.caixa(0.95, 0.09, 0.42, 0.04), '#4d2f1c', { p: [0.17, 0.045, 0] }).por(F.anel(0.2, 0.075), '#e2cba6', { p: [0, 0.76, 0], r: [1.571, 0, 0] }).por(F.cilindro(0.17, 0.17, 0.05), '#3a2114', { p: [0, 0.78, 0] });
        for (let k = 0; k < 3; k++) e.por(F.capsula(0.022, 0.2), '#f3dfb8', { p: [0.2 + k * 0.1, 0.42 - k * 0.075, 0], r: [1.571, 0, 0], amassa: 0 }); const m = e.malha(); m.position.set(x, 0, z); m.rotation.y = giro; pe.add(m);
    }); g.add(pe);

    // teatro de sombras: cada perfil é um cartão invisível; o desenho é a projeção dele no pano, a partir da lanterna
    const uLuz = { value: V(0, 1, 0) }, uForca = { value: 1 };
    const projetar = (nome, x, y, z, alt) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(alt * 0.8, alt), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uLuz, uForca, uMapa: { value: perfil(PERFIS[nome]) } }, vertexShader: `uniform vec3 uLuz; varying vec2 vUv; varying float vK; void main() { vUv = uv; vec3 p = (modelMatrix * vec4(position, 1.0)).xyz; float k = (${(PANO + 0.02).toFixed(2)} - uLuz.z) / (p.z - uLuz.z); vK = k; gl_Position = projectionMatrix * viewMatrix * vec4(uLuz + (p - uLuz) * k, 1.0); }`, fragmentShader: 'uniform sampler2D uMapa; uniform float uForca; varying vec2 vUv; varying float vK; void main() { float a = texture2D(uMapa, vUv, clamp(vK - 0.6, 0.0, 4.0)).a; gl_FragColor = vec4(0.09, 0.045, 0.02, a * 0.8 * uForca); }' })); m.position.set(x, y, z); m.frustumCulled = false; m.renderOrder = 1; g.add(m); return m; };
    const perfis = { tio: projetar('tio', -0.85, 1.15, -1.9, 1.7), hans: projetar('hans', 0.9, 1.15, -1.9, 1.7), caneca: projetar('caneca', 0.02, 0.62, -2.1, 0.6) };

    const c = {
        grupo: g, bico, lanterna, luz, paradas, fantasmas, fios, caminho, dentro, roda, regua, no, cruzes, pe, perfis, raio: 2, dec: EPOCAS.junho, uForca, uLuz,
        /* onde fica a lanterna na hora h: na linha que passa pela ponta do bico e pela ponta da sombra */
        noArco(h, dec = c.dec) { const s = solJogo(h, dec); return V(s.x * c.raio, 1 + s.y * c.raio, s.z * c.raio); },
        arcoVisivel(v) { arco.visible = v; },
        esticar(raio, dec) {
            c.raio = raio; c.dec = dec; if (malhaArco) { arco.remove(malhaArco); malhaArco.geometry.dispose(); }
            const p = []; for (let h = -H0; h <= H0 + 0.01; h += 0.25) { const q = c.noArco(h); if (q.y > 0.98) p.push(q); }
            malhaArco = p.length > 1 ? new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p), 60, 0.016, 6), new THREE.MeshBasicMaterial({ color: '#d9a55c', toneMapped: false })) : null; if (malhaArco) arco.add(malhaArco);
            estacas.forEach((e, k) => { const q = c.noArco(k ? H0 : -H0), v = p.length > 1 ? p[k ? p.length - 1 : 0] : V(q.x, 1, q.z); e.position.set(v.x, 0, v.z); e.scale.y = Math.max(0.6, v.y); });
        },
        sombrear,
        pedrinha(cor, semente = 1) { const m = new Escultura(670 + semente).por(F.bola(0.1, 14), cor, { p: [0, 0.055, 0], s: [1.1, 0.62, 0.95], amassa: 0.022 }).malha(); g.add(m); return m; },
        halo
    };
    caminho.por((u) => pontaJogo(-H0 + 2 * H0 * u)); dentro.por((u) => pontaJogo(-H0 + 2 * H0 * u));
    return c;
}
