// O desenho da lupa: grãos em massinha e vidro, numa janela redonda por cima da cena (recorte por estêncil).
import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { centroDoGomo } from './graos.js';
import { sorteio, relevoDeDedo, Escultura, F, massa } from '../nucleo/massinha.js';

const MAX = 110;
/* Grão com duas formas no mesmo vértice: caco de faces planas (position) e pedrinha rolada (posR). aRed mistura as duas.
   `furos`: bolhas de gás abertas na pedra; são covas de verdade, que mordem o contorno (aCova escurece o fundo delas) */
function forma(semente, detalhe, furos = 0) {
    const g = mergeVertices(new THREE.IcosahedronGeometry(1, detalhe).deleteAttribute('uv').deleteAttribute('normal')), rnd = sorteio(semente);
    const naEsfera = () => { const z = rnd() * 2 - 1, a = rnd() * 6.283, s = Math.sqrt(1 - z * z); return new THREE.Vector3(s * Math.cos(a), z, s * Math.sin(a)); };
    const planos = Array.from({ length: 11 }, () => ({ n: naEsfera(), d: 0.52 + rnd() * 0.32 }));
    for (const e of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]) planos.push({ n: new THREE.Vector3(...e), d: 0.85 + rnd() * 0.2 });
    const covas = [];
    for (let t = 0; covas.length < furos && t < 400; t++) { const c = naEsfera(), r = 0.17 + rnd() * 0.24; if (covas.every(o => o.c.angleTo(c) > o.r + r + 0.06)) covas.push({ c, r }); }
    const raio = (v) => {
        let r = 9, f = null, cova = 0;
        for (const q of planos) { const c = v.dot(q.n); if (c > 0.05 && q.d / c < r) { r = q.d / c; f = q.n; } }
        for (const o of covas) { const a = v.angleTo(o.c) / o.r; if (a < 1) { const p = Math.sqrt(1 - a * a); r -= p * o.r * 0.85; cova = Math.max(cova, p); } }
        return { r: r * 1.12, f, cova };
    };
    const p = g.attributes.position, n = p.count, v = new THREE.Vector3(), t1 = new THREE.Vector3(), t2 = new THREE.Vector3();
    const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), posR = new Float32Array(n * 3), norR = new Float32Array(n * 3), cv = new Float32Array(n), eixo = [1.04 + rnd() * 0.08, 0.86 + rnd() * 0.08, 0.98];
    for (let i = 0; i < n; i++) {
        v.fromBufferAttribute(p, i).normalize();
        const q = raio(v); let nv = q.f;
        if (furos) {   // normal pela inclinação ao redor: serve à face plana e à cova
            t1.set(v.y, -v.x, 0); if (t1.lengthSq() < 0.01) t1.set(0, v.z, -v.y); t1.normalize(); t2.crossVectors(v, t1);
            const em = (t, e) => { const d = v.clone().addScaledVector(t, e).normalize(); return d.multiplyScalar(raio(d).r); };
            nv = em(t1, 0.03).sub(em(t1, -0.03)).cross(em(t2, 0.03).sub(em(t2, -0.03))).normalize(); if (nv.dot(v) < 0) nv.negate();
        }
        pos.set([v.x * q.r, v.y * q.r, v.z * q.r], i * 3); nor.set(nv.toArray(), i * 3); cv[i] = q.cova;
        posR.set([v.x * eixo[0], v.y * eixo[1], v.z * eixo[2]], i * 3);
        norR.set(new THREE.Vector3(v.x / eixo[0], v.y / eixo[1], v.z / eixo[2]).normalize().toArray(), i * 3);
    }
    const poe = (k, a, t) => g.setAttribute(k, new THREE.BufferAttribute(a, t));
    poe('position', pos, 3); poe('normal', nor, 3); poe('posR', posR, 3); poe('norR', norR, 3); poe('aCova', cv, 1);
    return g;
}
/* Espinho de ouriço: coluninha com frisos ao comprido e ponta gasta */
function espinho() {
    const g = new THREE.CylinderGeometry(0.17, 0.26, 2, 40, 6), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), k = 1 + 0.16 * Math.cos(Math.atan2(z, x) * 10); p.setX(i, x * k); p.setZ(i, z * k); }
    g.computeVertexNormals(); return g;
}
/* Casquinha de foraminífero: câmaras que crescem em caracol */
function caracol() {
    const e = new Escultura(8);
    for (let k = 0; k < 10; k++) { const a = k * 0.72, r = 0.16 + k * 0.062; e.por(F.bola(0.14 + k * 0.034, 12), '#ffffff', { p: [Math.cos(a) * r, 0, Math.sin(a) * r], s: [1, 0.75, 1], amassa: 0 }); }
    const m = e.malha(); return m.geometry.deleteAttribute('color').deleteAttribute('uv');
}
/* Mica: lâmina fina de contorno quebrado, em folhinhas */
function lamina() {
    const rnd = sorteio(6), s = new THREE.Shape(), N = 9;
    for (let k = 0; k < N; k++) { const a = k / N * 6.283, r = 0.78 + rnd() * 0.36; s[k ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }
    return new THREE.ExtrudeGeometry(s, { depth: 0.07, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.02, bevelSegments: 1 }).rotateX(-Math.PI / 2).translate(0, -0.04, 0);
}
/* Um gomo de concha: leque com sulcos. Três gomos (-1, 0, 1) formam a concha inteira */
function gomo(k) {
    const NA = 10, NR = 7, v = [], idx = [];
    for (const lado of [1, -1]) for (let a = 0; a <= NA; a++) for (let r = 0; r <= NR; r++) {
        const ang = (k - 0.5 + a / NA) * 0.72, q = 0.12 + r / NR * 0.95 * (1 - 0.1 * Math.abs(ang));
        const sulco = Math.abs(Math.sin(a / NA * Math.PI * 3)) * 0.07 * (r / NR);
        v.push(Math.sin(ang) * q * 1.8, (Math.sin(r / NR * Math.PI * 0.8) * 0.2 + sulco + lado * 0.03) * 1.8, (0.5 - Math.cos(ang) * q) * 1.8);
    }
    const M = (NA + 1) * (NR + 1);
    for (let l = 0; l < 2; l++) for (let a = 0; a < NA; a++) for (let r = 0; r < NR; r++) {
        const i = l * M + a * (NR + 1) + r, t = [i, i + 1, i + NR + 1, i + 1, i + NR + 2, i + NR + 1];
        idx.push(...(l ? t.reverse() : t));
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setIndex(idx); g.computeVertexNormals();
    return g;
}

/* aG: arredondado, fosco, ferrugem, brasa. vidro vai em aV */
function materialDeGrao(luz) {
    const m = new THREE.MeshStandardMaterial({ roughness: 0.13, metalness: 0, envMapIntensity: 0.9 });
    m.onBeforeCompile = (s) => {
        s.uniforms.uLuz = luz;
        s.vertexShader = s.vertexShader
            .replace('#include <common>', '#include <common>\nattribute vec3 posR; attribute vec3 norR; attribute float aCova; attribute vec4 aG; attribute float aV; varying vec4 vG; varying vec3 vP; varying float vC; varying float vV;')
            .replace('#include <beginnormal_vertex>', 'vec3 objectNormal = normalize(mix(normal, norR, aG.x));')
            .replace('#include <begin_vertex>', 'vec3 transformed = mix(position, posR, aG.x); vG = aG; vP = transformed; vC = aCova * (1.0 - aG.x); vV = aV;');
        s.fragmentShader = s.fragmentShader
            .replace('#include <common>', `#include <common>
                varying vec4 vG; varying vec3 vP; varying float vC; varying float vV; uniform vec3 uLuz;
                float h3(vec3 p){ p = fract(p * vec3(.1031,.1030,.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }`)
            .replace('#include <color_fragment>', `#include <color_fragment>
                // Batidas do vento: meias-luas cavadas (aumentadas ~10 vezes para a criança ver); nelas sobra a ferrugem
                vec3 q = vP * 2.5, cel = floor(q), c0 = vec3(0.36) + 0.28 * vec3(h3(cel + 1.0), h3(cel + 5.0), h3(cel + 9.0));
                vec3 lado = normalize(vec3(h3(cel + 2.0), h3(cel + 3.0), h3(cel + 4.0)) - 0.5);
                float d0 = distance(fract(q), c0), lua = (1.0 - smoothstep(0.25, 0.3, d0)) * smoothstep(0.2, 0.26, distance(fract(q), c0 + lado * 0.15));
                float pinta = h3(floor(vP * 13.0) + 7.0), bate = smoothstep(0.55, 1.0, vG.y);
                diffuseColor.rgb *= 1.0 - vG.y * 0.13 * pinta;
                diffuseColor.rgb = mix(diffuseColor.rgb, mix(diffuseColor.rgb * 0.62, vec3(0.392, 0.098, 0.042), vG.z), lua * bate * 0.85);
                diffuseColor.rgb *= 1.0 - 0.6 * vC;`)
            .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(roughness, 1.0, max(vG.y, vC));')
            .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
                // Vidro: o miolo deixa ver o fundo, e a luz que atravessa acende o lado de lá
                float frente = abs(dot(normal, normalize(vViewPosition)));
                diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.16, 0.30, 0.29), vV * 0.42 * frente * frente * step(0.62, dot(diffuseColor.rgb, vec3(0.8))));
                totalEmissiveRadiance += diffuseColor.rgb * vV * (0.75 * pow(max(dot(normal, -uLuz), 0.0) + 0.12, 1.4) + 0.3 * pow(1.0 - frente, 2.0));
                totalEmissiveRadiance += mix(vec3(0.9, 0.05, 0.0), vec3(2.4, 0.85, 0.12), vG.w) * vG.w * vG.w * 1.5;`)
            .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nfloat apaga = 1.0 - 0.97 * smoothstep(0.3, 1.0, vG.y); material.specularF90 *= apaga; material.specularColor *= apaga;');
    };
    return m;
}

/* Mica: cada folhinha tem a sua inclinação (aG), então elas piscam uma de cada vez quando a luz anda */
function materialDeMica(ponto) {
    const m = new THREE.MeshStandardMaterial({ roughness: 0.22, metalness: 0.55, envMapIntensity: 1.3, side: THREE.DoubleSide });
    m.onBeforeCompile = (s) => {
        s.uniforms.uPonto = ponto;
        s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aG; varying vec3 vJ;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvJ = aG.xyz - 0.5;');
        s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vJ; uniform vec3 uPonto;')
            .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
                vec3 ateLuz = normalize(uPonto + vViewPosition);   // da lâmina até a lanterna
                float bate = abs(dot(normalize(normal + vJ * 0.45), normalize(ateLuz + normalize(vViewPosition))));
                diffuseColor.rgb *= 0.62;
                totalEmissiveRadiance += (diffuseColor.rgb * 0.6 + 0.8) * smoothstep(0.93, 0.985, bate) * 1.9;`);
    };
    return m;
}

const VAO = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), S = new THREE.Vector3(), C = new THREE.Color(), C2 = new THREE.Color();

export class Lupa {
    constructor(palco, mundo) {
        this.palco = palco; this.m = mundo; this.abre = 0; this.aberta = false; this.agua = 0; this.zoom = 0;
        this.cena = new THREE.Scene(); this.cena.environment = palco.reflexo; this.cena.environmentIntensity = 0.5;
        this.cam = new THREE.PerspectiveCamera(35, 1, 0.5, 30);
        const sol = this.sol = new THREE.DirectionalLight('#fff0d8', 2.2); sol.position.set(-3.5, 7, 2.5); this.ceu = new THREE.HemisphereLight('#e8f1fa', '#6a7f80', 0.45);
        // Lanterna: uma luz baixa que anda com o dedo; de lado, ela faz a mica piscar e o quartzo soltar pontinhos de luz
        this.lanterna = { liga: 0, on: false, x: 0, z: 1.5 };
        this.facho = new THREE.PointLight('#ffe9b8', 0, 9, 1.4); this.cena.add(sol, this.ceu, this.facho);
        this.luz = { value: new THREE.Vector3(0, 1, 0) }; this.ponto = { value: new THREE.Vector3() };

        this.chao = new THREE.Mesh(new THREE.CircleGeometry(4.4, 40).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#6d9391', roughness: 0.95, normalMap: relevoDeDedo(), normalScale: new THREE.Vector2(0.5, 0.5), envMapIntensity: 0.4 }));
        this.cena.add(this.chao);
        // Sombra de contato: um disquinho escuro sob cada grão; custa quase nada e dá peso
        const alfa = new Uint8Array(64 * 64 * 4);
        for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const d = Math.hypot(x - 31.5, y - 31.5) / 31.5; alfa[(y * 64 + x) * 4 + 3] = 255 * Math.max(0, 1 - d) ** 1.4; }
        const tx = new THREE.DataTexture(alfa, 64, 64); tx.magFilter = THREE.LinearFilter; tx.needsUpdate = true;
        this.sombras = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false, opacity: 0.55, toneMapped: false }), MAX);
        this.sombras.renderOrder = 1; this.cena.add(this.sombras);

        const mat = materialDeGrao(this.luz), brilho = (op) => new THREE.MeshStandardMaterial({ envMapIntensity: 0.9, ...op }), opaco = brilho({ roughness: 0.4, side: THREE.DoubleSide });
        this.lotes = {};
        [3, 8, 15, 21].forEach((s, k) => { this.lotes[`liso${k}`] = this.lote(forma(s, 4), mat, 60); });
        [5, 12, 19].forEach((s, k) => { this.lotes[`furado${k}`] = this.lote(forma(s, 9, 9), mat, 14); });
        [-1, 0, 1].forEach((g, k) => { this.lotes[`concha${k}`] = this.lote(gomo(g), opaco, 12); });
        this.lotes.espinho = this.lote(espinho(), opaco, 4); this.lotes.foram = this.lote(caracol(), opaco, 4);
        this.lotes.mica = this.lote(lamina(), materialDeMica(this.ponto), 8);

        const gm = new THREE.PlaneGeometry(2.6, 7.4, 40, 40).rotateX(-Math.PI / 2), pm = gm.attributes.position;
        for (let i = 0; i < pm.count; i++) { const x = pm.getX(i), z = pm.getZ(i), a = Math.abs(x - Math.sin(z * 1.1) * 0.07) / 0.95; pm.setY(i, a < 1 ? 0.62 * (1 - a) ** 1.25 * (1 + 0.05 * Math.sin(z * 5 + x * 3)) + Math.sin(x * 17 + z * 1.5) * 0.012 * (1 - a) - 0.01 : -0.03); }
        gm.computeVertexNormals();
        this.morro = new THREE.Mesh(gm, new THREE.MeshStandardMaterial({ color: '#cfae78', roughness: 0.95, normalMap: relevoDeDedo(), normalScale: new THREE.Vector2(0.8, 0.8), envMapIntensity: 0.5 }));
        this.divisa = new Escultura(5).por(F.caixa(0.12, 0.8, 5.4, 0.06), '#e9dcc0', { p: [0, 0.3, 0] }).malha(massa(), false);
        this.ima = this.fazerIma(); this.cena.add(this.morro, this.divisa, this.ima);
        this.mar = new THREE.Mesh(new THREE.CircleGeometry(4, 40).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#4fb0c6', roughness: 0.12, transparent: true, opacity: 0, normalMap: relevoDeDedo().clone(), normalScale: new THREE.Vector2(0.7, 0.7), depthWrite: false }));
        this.mar.position.y = 1.15; this.mar.renderOrder = 5; this.cena.add(this.mar);
        this.lavas = [0, 1, 2].map(() => { const l = new THREE.Mesh(new THREE.IcosahedronGeometry(0.62, 3), new THREE.MeshStandardMaterial({ color: '#401004', emissive: '#ff5a10', emissiveIntensity: 1.7 })); l.visible = false; this.cena.add(l); return l; });
        this.morro.visible = this.divisa.visible = this.ima.visible = false;

        // Moldura e máscara, em coordenadas da janela (−1 a 1)
        this.frente = new THREE.Scene(); this.frente.environment = palco.reflexo;
        this.camF = new THREE.OrthographicCamera(-1.3, 1.3, 1.3, -1.3, -5, 5);
        const luz = new THREE.DirectionalLight('#fff0d6', 2.2); luz.position.set(-2, 3, 4); this.frente.add(luz);
        const aro = new Escultura(9).por(F.anel(1.04, 0.085, Math.PI * 2, 64), '#b98a3c', { amassa: 0.012 }).por(F.anel(0.97, 0.03, Math.PI * 2, 64), '#7d5a22', { amassa: 0.006, p: [0, 0, 0.05] })
            .malha(massa({ roughness: 0.38, metalness: 0.45, envMapIntensity: 1 }), false);
        this.cabo = new Escultura(4).por(F.capsula(0.1, 0.5, 14), '#7a4a26', { p: [0, -1.42, 0], amassa: 0.02 }).por(F.cilindro(0.075, 0.09, 0.16), '#b98a3c', { p: [0, -1.14, 0] }).malha(massa(), false);
        this.cabo.rotation.z = 0.8;
        this.frente.add(aro, this.cabo);
        this.mascara = new THREE.Scene();
        this.mascara.add(new THREE.Mesh(new THREE.CircleGeometry(1, 64), new THREE.MeshBasicMaterial({ color: '#3f5b5a', stencilWrite: true, stencilRef: 1, stencilFunc: THREE.AlwaysStencilFunc, stencilZPass: THREE.ReplaceStencilOp, depthTest: false, depthWrite: false })));
        this.cena.traverse(o => { if (o.material) Object.assign(o.material, { stencilWrite: true, stencilRef: 1, stencilFunc: THREE.EqualStencilFunc }); });
        palco.passes.push((r, dt, t) => this.desenhar(r, dt, t));
    }
    lote(geo, mat, max = MAX) {
        const l = new THREE.InstancedMesh(geo, mat, max);
        l.instanceMatrix.setUsage(THREE.DynamicDrawUsage); l.frustumCulled = false; l.count = 0;
        l.setColorAt(0, C.set('#fff'));
        l.g = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4).setUsage(THREE.DynamicDrawUsage);
        l.v = new THREE.InstancedBufferAttribute(new Float32Array(max), 1).setUsage(THREE.DynamicDrawUsage);
        geo.setAttribute('aG', l.g); geo.setAttribute('aV', l.v);
        this.cena.add(l);
        return l;
    }
    fazerIma() {
        const e = new Escultura(3), V = '#c8322b', A = '#c9cdd2';
        e.por(F.anel(0.42, 0.17, Math.PI, 28), V, { p: [0, 0, 0.62], r: [Math.PI / 2, 0, 0], amassa: 0.015 });
        for (const s of [-1, 1]) e.por(F.cilindro(0.17, 0.17, 0.42), V, { p: [s * 0.42, 0, 0.43], r: [Math.PI / 2, 0, 0], amassa: 0.012 }).por(F.cilindro(0.175, 0.175, 0.24), A, { p: [s * 0.42, 0, 0.12], r: [Math.PI / 2, 0, 0], amassa: 0.01 });
        return e.malha(massa({ roughness: 0.42 }), false);
    }
    /* Prepara a lupa para uma viagem ou para um pote */
    arrumar({ morro = false, divisa = false, agua = 0 } = {}) { this.morro.visible = morro; this.divisa.visible = divisa; this.agua = agua; this.zoom = 0; this.lanterna.on = false; }
    abrir() { this.aberta = true; }
    fechar() { this.aberta = false; }
    /* cx, cy e raio em pixels da tela */
    posicao(cx, cy, r) { this.cx = cx; this.cy = cy; this.raio = r; }
    dentro(x, y) { return this.aberta && Math.hypot(x - this.cx, y - this.cy) < this.raio * 1.04; }
    /* Ponto da tela → chão da lupa */
    noChao(x, y, alt = 0.3) {
        const v = new THREE.Vector3((x - this.cx) / (this.raio * 1.3), -(y - this.cy) / (this.raio * 1.3), 0.5).unproject(this.cam);
        const d = v.sub(this.cam.position).normalize(), k = (alt - this.cam.position.y) / d.y;
        return [this.cam.position.x + d.x * k, this.cam.position.z + d.z * k];
    }
    atualizarGraos() {
        for (const l of Object.values(this.lotes)) l.n = 0;
        let s = 0;
        this.m.graos.forEach((g, i) => {
            const p = g.b.translation(), q = g.b.rotation();
            const l = this.lotes[g.concha ? `concha${g.concha - 1}` : g.peca || (g.furado ? `furado${i % 3}` : `liso${i % 4}`)], n = l.n++;
            if (n >= l.instanceMatrix.count) return;
            VAO.compose(P.set(p.x, p.y, p.z), Q.set(q.x, q.y, q.z, q.w), S.setScalar(g.r)); l.setMatrixAt(n, VAO);
            C.set(g.cor); if (g.tinge) C.lerp(C2.set(g.corFim), g.tinge); l.setColorAt(n, C);
            if (g.peca === 'mica') l.g.setXYZW(n, (i * 0.618) % 1, (i * 0.37) % 1, (i * 0.83) % 1, 0); else l.g.setXYZW(n, g.redondo, g.fosco, g.ferrugem || 0, g.brasa); l.v.setX(n, g.vidro || 0);
            const f = Math.max(0, 1 - p.y / 2.2), t = g.r * (g.concha || g.peca === 'espinho' ? 1.6 : 2.5 + p.y * 0.5) * (f > 0 ? 1 : 0);
            if (g.concha) { const c = centroDoGomo(g.concha, g.r); P.set(c.x, 0, c.z).applyQuaternion(Q); p.x += P.x; p.z += P.z; }
            VAO.compose(P.set(p.x + p.y * 0.35, 0.012, p.z - p.y * 0.2), Q.identity(), S.set(t, 1, t)); if (s < MAX) this.sombras.setMatrixAt(s++, VAO);
        });
        this.sombras.count = s; this.sombras.instanceMatrix.needsUpdate = true;
        for (const l of Object.values(this.lotes)) { l.count = Math.min(l.n, l.instanceMatrix.count); l.visible = l.count > 0; if (l.visible) l.instanceMatrix.needsUpdate = l.g.needsUpdate = l.v.needsUpdate = l.instanceColor.needsUpdate = true; }
    }
    desenhar(r, dt, t) {
        this.abre += ((this.aberta ? 1 : 0) - this.abre) * (1 - Math.exp(-dt * 7));
        if (this.abre < 0.02 || !this.raio) return;
        this.m.passar(dt); this.atualizarGraos();
        const a = this.lanterna; a.liga += ((a.on ? 1 : 0) - a.liga) * (1 - Math.exp(-dt * 6));
        this.sol.intensity = 2.2 - 1.75 * a.liga; this.ceu.intensity = 0.45 - 0.27 * a.liga; this.cena.environmentIntensity = 0.5 - 0.36 * a.liga; this.facho.intensity = 21 * a.liga; this.facho.visible = a.liga > 0.02;
        this.facho.position.set(a.x, 1.9, a.z);
        this.luz.value.copy(a.liga > 0.5 ? this.facho.position : this.sol.position).normalize().transformDirection(this.cam.matrixWorldInverse);
        this.ponto.value.copy(a.liga > 0.5 ? this.facho.position : this.sol.position).applyMatrix4(this.cam.matrixWorldInverse);
        const im = this.m.ima; this.ima.visible = !!im;
        if (im) { const p = im.b.translation(); this.ima.position.set(p.x, p.y + 0.02, p.z); }
        this.zoomAgora = (this.zoomAgora || 0) + (this.zoom - (this.zoomAgora || 0)) * (1 - Math.exp(-dt * 2));
        const z = this.zoomAgora, alvo = z * 1.05;
        this.cam.position.set(alvo, 11.2 - z * 2.6, 5.1 - z * 1.2); this.cam.lookAt(alvo, 0, 0.12);
        // A janela cobre −1,3 a 1,3 (sobra para a moldura): o círculo de raio 1 é o que se vê
        this.mar.material.opacity += (this.agua * 0.17 - this.mar.material.opacity) * 0.06; this.mar.visible = this.mar.material.opacity > 0.01;
        this.mar.material.normalMap.offset.set(t * 0.09, Math.sin(t) * 0.03);
        this.mar.position.y = 1.05 + Math.sin(t * 1.3) * 0.07;

        const R = this.raio * (0.25 + 0.75 * this.abre) * 1.3, x = this.cx - R, y = this.palco.h - this.cy - R + (1 - this.abre) * -this.palco.h * 0.2;
        r.setViewport(x, y, R * 2, R * 2); r.setScissor(x, y, R * 2, R * 2); r.setScissorTest(true);
        r.clear(false, true, true);
        r.render(this.mascara, this.camF);
        r.render(this.cena, this.cam);
        r.clear(false, true, false);
        // O cabo sai da janela: desenha a moldura num recorte maior
        const G = R * 1.6; r.setViewport(x + R - G, y + R - G, G * 2, G * 2); r.setScissor(x + R - G, y + R - G, G * 2, G * 2);
        this.camF.left = this.camF.bottom = -1.3 * 1.6; this.camF.right = this.camF.top = 1.3 * 1.6; this.camF.updateProjectionMatrix();
        r.render(this.frente, this.camF);
        this.camF.left = this.camF.bottom = -1.3; this.camF.right = this.camF.top = 1.3; this.camF.updateProjectionMatrix();
        r.setScissorTest(false);
    }
}
