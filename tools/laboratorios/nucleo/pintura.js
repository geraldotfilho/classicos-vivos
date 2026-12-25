// Pintura viva: uma ilustração vira cenário com profundidade, e um personagem pintado vira boneco de stop-motion.
// Cenário: cada ponto da pintura é posto no raio da câmera que o "fotografou", à distância dada pelo mapa de fundura.
//   Parado, é a pintura exata; quando a câmera anda, o perto e o longe se separam de verdade.
// Boneco: poses inteiras trocadas como num filme de massinha (12 por segundo), com caras trocáveis, relevo e respiração.
import * as THREE from 'three';

const F = Math.tan(THREE.MathUtils.degToRad(17.5));           // meia altura da pintura a 1 de distância
const PERTO = 0.2, LONGE = 0.03;                                // inverso da distância no pé e no fundo da pintura
export const EM_DOZE = (t) => Math.floor(t * 12) / 12;

export async function lerPixels(url) {
    const i = await new Promise((ok, erro) => { const m = new Image(); m.onload = () => ok(m); m.onerror = erro; m.src = url; });
    const c = document.createElement('canvas'); c.width = i.naturalWidth; c.height = i.naturalHeight;
    const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(i, 0, 0);
    const p = x.getImageData(0, 0, c.width, c.height).data, w = c.width, h = c.height;
    /* leitura suave; u e v de 0 a 1, com v = 0 no alto da pintura */
    return (u, v, canal = 0) => {
        const X = Math.min(w - 1.001, Math.max(0, u * w - 0.5)), Y = Math.min(h - 1.001, Math.max(0, v * h - 0.5)), a = X | 0, b = Y | 0, s = X - a, t = Y - b, q = (i, j) => p[((b + j) * w + a + i) * 4 + canal] / 255;
        return (q(0, 0) * (1 - s) + q(1, 0) * s) * (1 - t) + (q(0, 1) * (1 - s) + q(1, 1) * s) * t;
    };
}
const material = (uniforms, vertex, fragment, op = {}) => new THREE.ShaderMaterial({ uniforms, vertexShader: vertex, fragmentShader: `${fragment}`, ...op });
const FIM = '\n#include <colorspace_fragment>\n}';

/* ------------------------------------------------------------------ cenário */
export class Pintura {
    /* fundura: função de lerPixels; aspecto: largura / altura da pintura */
    constructor({ textura, fundura, mar = null, aspecto = 4 / 3 }) {
        this.cena = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(35, 1, 0.1, 80);
        this.fundura = fundura; this.aspecto = aspecto; this.olhar = { x: 0, y: 0, ax: 0, ay: 0 };
        this.u = { uT: { value: 0 }, uMapa: { value: textura }, uMar: { value: mar }, uOnda: { value: 0 }, uForca: { value: 1 } };
        textura.wrapS = textura.wrapT = THREE.MirroredRepeatWrapping; textura.needsUpdate = true;
        // A malha passa do pé da pintura (o chão continua, espelhado, até debaixo da lupa) e um pouco dos lados
        const NX = 150, NY = 190, g = new THREE.PlaneGeometry(1, 1, NX, NY), p = g.attributes.position, uv = g.attributes.uv;
        for (let i = 0; i < p.count; i++) {
            const u = -0.12 + uv.getX(i) * 1.24, v = -0.08 + (1 - uv.getY(i)) * 2.1, q = this.ponto(u, v);
            p.setXYZ(i, q.x, q.y, q.z); uv.setXY(i, u, 1 - v);
        }
        g.computeBoundingSphere();
        this.malha = new THREE.Mesh(g, material(this.u, `
            uniform float uT; uniform float uOnda; uniform sampler2D uMar; varying vec2 vUv;
            void main() {
                vUv = uv; vec3 p = position;
                ${mar ? 'vec2 m = texture2D(uMar, vec2(uv.x, clamp(uv.y, 0.0, 1.0))).rg; p.y += m.r * smoothstep(0.5, 0.9, m.g) * 0.10 * (1.0 + abs(uOnda)) * sin(uT * 1.5 + p.x * 0.9 - p.z * 0.5);' : ''}
                gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
            }`, `
            uniform float uT; uniform float uOnda; uniform float uForca; uniform sampler2D uMapa; uniform sampler2D uMar; varying vec2 vUv;
            void main() {
                vec2 uv = vUv; float molhado = 0.0;
                ${mar ? `
                // O mar gira no lugar, como a água faz de verdade: cada ponto anda num laço, um pouco depois do vizinho
                vec2 m = texture2D(uMar, clamp(uv, 0.0, 1.0)).rg; float d = (m.g - 0.5) * 2.0;             // d > 0: mar adentro
                float longe = smoothstep(0.60, 0.30, uv.y);                                                  // miudinho perto do horizonte
                float fase = uT * 1.5 + uv.x * 21.0 + uv.y * 34.0;
                vec2 laco = vec2(cos(fase) * 0.0085, sin(fase) * 0.0075) + vec2(cos(fase * 1.7 + 2.0), sin(fase * 1.7 + 2.0)) * 0.0028;
                float dentro = m.r * smoothstep(0.04, 0.5, d);
                // A espuma sobe e desce a areia: o vaivém puxa a pintura na direção da praia
                float vai = (0.5 + 0.5 * sin(uT * 0.95 + uv.x * 3.0)) * 0.55 + uOnda;
                vec2 praia = vec2(-0.30, -0.95) * 0.055 * vai * longe * exp(-d * d * 3.2) * step(uv.y, 0.603);
                uv -= praia; uv += laco * dentro * (0.25 + longe) * uForca * (1.0 + 0.8 * abs(uOnda));
                molhado = smoothstep(-0.62, -0.10, d) * (1.0 - smoothstep(-0.05, 0.12, d + vai * 0.45)) * longe;` : ''}
                if (vUv.y < 0.0) uv.y = 0.21 - abs(mod(-vUv.y, 0.42) - 0.21);                              // abaixo do pé: só a faixa de chão, em vaivém
                vec3 c = texture2D(uMapa, uv).rgb;
                c *= 1.0 - molhado * vec3(0.20, 0.22, 0.20);
                c *= 1.0 - 0.35 * smoothstep(0.0, -0.75, vUv.y);
                gl_FragColor = vec4(c, 1.0);` + FIM));
        this.malha.frustumCulled = false; this.malha.renderOrder = -10; this.cena.add(this.malha);
    }
    /* distância no ponto (u, v) da pintura; abaixo do pé, o chão segue a mesma ladeira */
    dist(u, v) {
        const uu = Math.min(1, Math.max(0, u)), f = v <= 0.98 ? this.fundura(uu, Math.max(0, v)) : this.fundura(uu, 0.98) + (v - 0.98) * 1.15;
        return 1 / (LONGE + (PERTO - LONGE) * f);
    }
    ponto(u, v, d = this.dist(u, v)) { return new THREE.Vector3((u - 0.5) * 2 * F * this.aspecto * d, (0.5 - v) * 2 * F * d, -d); }
    /* Uma peça recortada da pintura (coqueiro, nuvem), solta à frente do fundo. caixa: x0, y0, x1, y1 na pintura; pe: ponto de apoio */
    camada(textura, caixa, { d, balanca = 0, anda = 0, ordem = 0 }) {
        const [x0, y0, x1, y1] = caixa, g = new THREE.PlaneGeometry(1, 1, 24, 24), p = g.attributes.position, uv = g.attributes.uv;
        for (let i = 0; i < p.count; i++) { const q = this.ponto(x0 + uv.getX(i) * (x1 - x0), y0 + (1 - uv.getY(i)) * (y1 - y0), d); p.setXYZ(i, q.x, q.y, q.z + Math.sin(uv.getX(i) * Math.PI) * 0.25); }
        const u = { uT: this.u.uT, uMapa: { value: textura }, uB: { value: balanca }, uA: { value: anda } };
        const m = new THREE.Mesh(g, material(u, `
            uniform float uT; uniform float uB; uniform float uA; varying vec2 vUv;
            void main() { vUv = uv; vec3 p = position; float h = uv.y * uv.y;
                p.x += uB * h * (sin(uT * 0.9) * 0.6 + sin(uT * 2.3 + uv.x * 5.0) * 0.4 * abs(uv.x - 0.45) * 2.0) + uA * sin(uT * 0.07);
                p.y += uB * h * sin(uT * 2.1 + uv.x * 7.0) * 0.5 * abs(uv.x - 0.45);
                gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }`, `
            uniform sampler2D uMapa; varying vec2 vUv;
            void main() { vec4 c = texture2D(uMapa, vUv); if (c.a < 0.02) discard; gl_FragColor = c;` + FIM, { transparent: true, depthWrite: false }));
        m.renderOrder = ordem; m.frustumCulled = false; this.cena.add(m); return m;
    }
    /* Põe um boneco de pé em (u, v); altura em fração da pintura. A sombra deita no chão pintado, seguindo a ladeira dele */
    pisar(boneco, u, v, altura) {
        const p = this.ponto(u, v), atras = this.ponto(u, v - 0.1), lado = this.ponto(u + 0.1, v);
        boneco.grupo.position.copy(p); boneco.grupo.scale.setScalar(altura * 2 * F * -p.z);
        boneco.chao(atras.sub(p).normalize(), lado.sub(p).normalize()); this.cena.add(boneco.grupo);
        return p;
    }
    /* px: altura da pintura em pixels; cx, cy: onde o centro dela cai na tela */
    enquadrar(w, h, px, cx, cy) {
        this.cam.aspect = w / h; this.cam.fov = THREE.MathUtils.radToDeg(Math.atan(F * h / px)) * 2;
        this.cam.setViewOffset(w, h, w / 2 - cx, h / 2 - cy, w, h); this.cam.updateProjectionMatrix();
    }
    desenhar(r, dt, t) {
        this.u.uT.value = t;
        const o = this.olhar, k = 1 - Math.exp(-dt * 3); o.x += (o.ax - o.x) * k; o.y += (o.ay - o.y) * k;
        this.cam.position.set(Math.sin(t * 0.32) * 0.16 + o.x * 0.55, Math.sin(t * 0.23) * 0.05 + o.y * 0.22, Math.sin(t * 0.17) * 0.10 - 0.10);
        this.cam.lookAt(0, 0, -8.5);
        r.render(this.cena, this.cam);
    }
}

/* ------------------------------------------------------------------ boneco */
/* poses: { nome: { mapa, relevo, caras?, pescoco: [u, v], braco?: { cotovelo: [u, v], de: [u0, v0], ate: [u1, v1] } } }, v = 0 no pé
   cabeca: caixa das caras no recorte (x0, y0, x1, y1), com y = 0 no alto */
export class Boneco {
    constructor({ poses, proporcao, base, cabeca, relevo = 0.13 }) {
        this.poses = poses; this.grupo = new THREE.Group(); this.fala = false; this.humor = 0; this.p = { troca: 9 };
        const g = new THREE.PlaneGeometry(proporcao, 1, 40, 64).translate(0, 0.5 - base, 0);
        this.u = {
            uMapa: { value: null }, uRelevo: { value: null }, uCaras: { value: null }, uTemCaras: { value: 0 }, uCara: { value: 0 }, uCabeca: { value: new THREE.Vector4(...cabeca) },
            uPescoco: { value: new THREE.Vector2() }, uAng: { value: 0 }, uSobe: { value: 0 }, uResp: { value: 0 }, uCabelo: { value: 0 }, uRel: { value: relevo }, uProp: { value: proporcao },
            uCot: { value: new THREE.Vector2() }, uBraco: { value: new THREE.Vector4(2, 2, 3, 3) }, uAngB: { value: 0 }, uAmassa: { value: 0 }, uLuz: { value: new THREE.Color(1, 1, 1) }, uBase: { value: base }
        };
        const DOBRA = `
            uniform sampler2D uRelevo; uniform vec2 uPescoco, uCot; uniform vec4 uBraco; uniform float uAng, uSobe, uResp, uCabelo, uRel, uProp, uAngB, uAmassa, uBase; varying vec2 vUv;
            vec2 gira(vec2 p, vec2 c, float a) { p = (p - c) * vec2(uProp, 1.0); return c + vec2(p.x * cos(a) - p.y * sin(a), p.x * sin(a) + p.y * cos(a)) / vec2(uProp, 1.0); }
            vec2 dobra(vec2 q) {                                              // tudo em fração do recorte
                vec2 o = q;
                float peito = smoothstep(0.30, 0.52, o.y) * (1.0 - smoothstep(0.62, 0.74, o.y));
                q.x += (o.x - uPescoco.x) * peito * uResp * 0.05; q.y += smoothstep(0.25, 0.62, o.y) * uResp * 0.006;
                float b = smoothstep(uBraco.x, uBraco.x + 0.10, o.x) * step(o.x, uBraco.z) * smoothstep(uBraco.y - 0.04, uBraco.y, o.y) * (1.0 - smoothstep(uBraco.w, uBraco.w + 0.04, o.y));
                q = mix(q, gira(q, uCot, uAngB), b);
                float c = smoothstep(uPescoco.y - 0.03, uPescoco.y + 0.06, o.y) * (1.0 - smoothstep(0.24, 0.34, abs(o.x - uPescoco.x)));
                q = mix(q, gira(q, uPescoco, uAng) + vec2(0.0, uSobe), c);
                float pelo = c * smoothstep(0.86, 0.99, o.y); q.x += pelo * uCabelo * 0.02; q.y += pelo * abs(uCabelo) * 0.006;
                q.x = uPescoco.x + (q.x - uPescoco.x) * (1.0 + uAmassa * 0.5); q.y = uBase + (q.y - uBase) * (1.0 - uAmassa);
                return q;
            }
            vec3 lugar() { vec2 q = dobra(uv); return vec3((q.x - 0.5) * uProp, q.y - uBase, (texture2D(uRelevo, uv).r - 0.5) * uRel); }`;
        const COR = `
            uniform sampler2D uMapa, uCaras; uniform vec4 uCabeca; uniform float uTemCaras, uCara; varying vec2 vUv;
            vec4 cor(float desfoque) {
                vec4 c = texture2D(uMapa, vUv, desfoque); vec2 h = vec2(vUv.x, 1.0 - vUv.y), f = (h - uCabeca.xy) / (uCabeca.zw - uCabeca.xy);
                if (uTemCaras > 0.5 && f.x > 0.004 && f.x < 0.996 && f.y > 0.004 && f.y < 0.985) c = texture2D(uCaras, vec2((clamp(f.x, 0.01, 0.99) + uCara) / 4.0, 1.0 - f.y), desfoque);
                return c;
            }`;
        this.corpo = new THREE.Mesh(g, material(this.u, `${DOBRA} void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(lugar(), 1.0); }`,
            `${COR} uniform vec3 uLuz; void main() { vec4 c = cor(-0.6); if (c.a < 0.05) discard; gl_FragColor = vec4(c.rgb * uLuz, c.a);${FIM}`, { transparent: true, side: THREE.DoubleSide }));
        this.uSombra = { ...this.u, uTras: { value: new THREE.Vector3(0.5, 0, -0.8) }, uLado: { value: new THREE.Vector3(1, 0, 0) }, uEscuro: { value: 0.62 } };
        this.sombra = new THREE.Mesh(g, material(this.uSombra, `${DOBRA} uniform vec3 uTras, uLado; void main() { vUv = uv; vec3 p = lugar();
                gl_Position = projectionMatrix * modelViewMatrix * vec4(uLado * (p.x + p.y * 0.62) + uTras * p.y * 0.5 + vec3(0.0, 0.006, 0.0), 1.0); }`,
            `${COR} uniform float uEscuro; void main() { float a = cor(2.6).a; gl_FragColor = vec4(0.16, 0.09, 0.05, a * uEscuro * (1.0 - 0.55 * vUv.y));${FIM}`, { transparent: true, depthWrite: false, depthTest: false }));
        this.sombra.renderOrder = -1; this.corpo.renderOrder = 3; this.corpo.frustumCulled = this.sombra.frustumCulled = false;
        this.grupo.add(this.sombra, this.corpo); this.por('ouve');
    }
    chao(tras, lado) { this.uSombra.uTras.value.copy(tras); this.uSombra.uLado.value.copy(lado); }
    por(nome) {
        if (this.nome === nome) return; this.nome = nome; const p = this.poses[nome], u = this.u;
        u.uMapa.value = p.mapa; u.uRelevo.value = p.relevo; u.uCaras.value = p.caras || null; u.uTemCaras.value = p.caras ? 1 : 0; u.uPescoco.value.set(...p.pescoco);
        if (p.braco) { u.uCot.value.set(...p.braco.cotovelo); u.uBraco.value.set(...p.braco.de, ...p.braco.ate); } else u.uBraco.value.set(2, 2, 3, 3);
        this.p.troca = 0;
    }
    passar(dt, tempo) {
        const u = this.u, t = EM_DOZE(tempo), a = (k) => { const s = Math.sin(k * 127.1) * 43758.5453; return s - Math.floor(s); };
        this.p.troca += dt; const q = EM_DOZE(this.p.troca);
        u.uAmassa.value = q < 0.3 ? Math.sin(q / 0.3 * Math.PI * 1.5) * 0.045 * (1 - q / 0.3) : 0;                 // amassa e volta ao trocar de pose
        const fala = this.fala ? 1 : 0, s = Math.floor(tempo * 7);
        const boca = fala && a(s) > 0.34 ? 1 : 0, pisca = (tempo % 3.4) < 0.17 || (a(Math.floor(tempo / 3.4)) > 0.6 && (tempo % 3.4) > 0.3 && (tempo % 3.4) < 0.42) ? 1 : 0;
        u.uCara.value = boca * 2 + pisca;
        u.uResp.value = Math.sin(t * 2.1); u.uCabelo.value = Math.sin(t * 3.1) * 0.7 + Math.sin(t * 7.3) * 0.3 * (0.4 + fala);
        u.uAng.value = Math.sin(t * 0.9) * 0.022 + fala * Math.sin(t * 4.1) * 0.035; u.uSobe.value = fala * Math.abs(Math.sin(t * 5.2)) * 0.006;
        u.uAngB.value = this.nome === 'fala' ? Math.sin(t * 1.4) * 0.06 + fala * Math.sin(t * 5.6) * 0.17 : Math.sin(t * 1.6) * 0.03;
        if (this.nome === 'cava') { u.uAng.value += Math.sin(t * 6) * 0.05; u.uAmassa.value += Math.max(0, Math.sin(t * 6)) * 0.03; }
        if (this.nome === 'espirro') { u.uAng.value += Math.sin(t * 30) * 0.03; u.uCabelo.value = Math.sin(t * 26) * 1.6; }
    }
}
