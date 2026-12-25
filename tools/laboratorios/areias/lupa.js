// O desenho da lupa: grãos em massinha e vidro, numa janela redonda por cima da cena (recorte por estêncil).
import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { centroDoGomo } from './graos.js';
import { sorteio, relevoDeDedo, Escultura, F, massa } from '../nucleo/massinha.js';

const MAX = 110;
/* Grão com duas formas no mesmo vértice: caco de faces planas (position) e pedrinha rolada (posR). aRed mistura as duas */
function forma(semente, detalhe) {
    const g = mergeVertices(new THREE.IcosahedronGeometry(1, detalhe).deleteAttribute('uv').deleteAttribute('normal')), rnd = sorteio(semente);
    const planos = Array.from({ length: 11 }, () => {
        const z = rnd() * 2 - 1, a = rnd() * 6.283, s = Math.sqrt(1 - z * z);
        return { n: new THREE.Vector3(s * Math.cos(a), z, s * Math.sin(a)), d: 0.52 + rnd() * 0.32 };
    });
    for (const e of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]) planos.push({ n: new THREE.Vector3(...e), d: 0.85 + rnd() * 0.2 });
    const p = g.attributes.position, n = p.count, v = new THREE.Vector3();
    const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), posR = new Float32Array(n * 3), norR = new Float32Array(n * 3), eixo = [1.04 + rnd() * 0.08, 0.86 + rnd() * 0.08, 0.98];
    for (let i = 0; i < n; i++) {
        v.fromBufferAttribute(p, i).normalize();
        let r = 9, f = null;
        for (const q of planos) { const c = v.dot(q.n); if (c > 0.05 && q.d / c < r) { r = q.d / c; f = q.n; } }
        pos.set([v.x * r * 1.12, v.y * r * 1.12, v.z * r * 1.12], i * 3); nor.set(f.toArray(), i * 3);
        posR.set([v.x * eixo[0], v.y * eixo[1], v.z * eixo[2]], i * 3);
        norR.set(new THREE.Vector3(v.x / eixo[0], v.y / eixo[1], v.z / eixo[2]).normalize().toArray(), i * 3);
    }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
    g.setAttribute('posR', new THREE.BufferAttribute(posR, 3)); g.setAttribute('norR', new THREE.BufferAttribute(norR, 3));
    return g;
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

function materialDeGrao(concha) {
    const m = new THREE.MeshStandardMaterial({ roughness: 0.16, metalness: 0, envMapIntensity: 0.95, side: concha ? THREE.DoubleSide : THREE.FrontSide });
    if (concha) { m.roughness = 0.35; return m; }
    m.onBeforeCompile = (s) => {
        s.vertexShader = s.vertexShader
            .replace('#include <common>', '#include <common>\nattribute vec3 posR; attribute vec3 norR; attribute vec4 aG; varying vec4 vG; varying vec3 vP;')
            .replace('#include <beginnormal_vertex>', 'vec3 objectNormal = normalize(mix(normal, norR, aG.x));')
            .replace('#include <begin_vertex>', 'vec3 transformed = mix(position, posR, aG.x); vG = aG; vP = transformed;');
        s.fragmentShader = s.fragmentShader
            .replace('#include <common>', `#include <common>
                varying vec4 vG; varying vec3 vP;
                float h3(vec3 p){ p = fract(p * vec3(.1031,.1030,.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }`)
            .replace('#include <color_fragment>', `#include <color_fragment>
                // pintinhas foscas (areia riscada pelo vento) e furinhos de bolha (lava)
                float pinta = h3(floor(vP * 13.0) + 7.0);
                diffuseColor.rgb *= 1.0 - vG.y * 0.2 * pinta;
                diffuseColor.rgb = mix(diffuseColor.rgb, vec3(dot(diffuseColor.rgb, vec3(.33))) * 1.15, vG.y * 0.1);
                vec3 cel = floor(vP * 2.7), dentro = fract(vP * 2.7);
                float furo = 1.0 - smoothstep(0.1, 0.27, distance(dentro, vec3(0.33) + 0.34 * vec3(h3(cel + 1.0), h3(cel + 5.0), h3(cel + 9.0))));
                diffuseColor.rgb *= 1.0 - vG.z * furo * 0.8;`)
            .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(roughness, 1.0, max(vG.y, vG.z * furo));')
            .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
                // luz que atravessa a borda do cristal; e a brasa da lava, que esfria do vermelho ao preto
                float borda = pow(1.0 - abs(dot(normal, normalize(vViewPosition))), 2.0);
                totalEmissiveRadiance += diffuseColor.rgb * borda * 0.35 * (1.0 - vG.y) * (1.0 - vG.z);
                totalEmissiveRadiance += mix(vec3(0.9, 0.05, 0.0), vec3(2.4, 0.85, 0.12), vG.w) * vG.w * vG.w * 1.5;`)
            .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.specularF90 *= 1.0 - 0.85 * vG.y; material.specularColor *= 1.0 - 0.85 * vG.y;');
    };
    return m;
}

const VAO = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), S = new THREE.Vector3(), C = new THREE.Color(), C2 = new THREE.Color();

export class Lupa {
    constructor(palco, mundo) {
        this.palco = palco; this.m = mundo; this.abre = 0; this.aberta = false; this.agua = 0; this.zoom = 0;
        this.cena = new THREE.Scene(); this.cena.environment = palco.reflexo; this.cena.environmentIntensity = 0.5;
        this.cam = new THREE.PerspectiveCamera(35, 1, 0.5, 30);
        const sol = new THREE.DirectionalLight('#fff0d8', 2.2); sol.position.set(-3.5, 7, 2.5); this.cena.add(sol, new THREE.HemisphereLight('#e8f1fa', '#6a7f80', 0.45));

        this.chao = new THREE.Mesh(new THREE.CircleGeometry(4.4, 40).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#6d9391', roughness: 0.95, normalMap: relevoDeDedo(), normalScale: new THREE.Vector2(0.5, 0.5), envMapIntensity: 0.4 }));
        this.cena.add(this.chao);
        // Sombra de contato: um disquinho escuro sob cada grão; custa quase nada e dá peso
        const alfa = new Uint8Array(64 * 64 * 4);
        for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const d = Math.hypot(x - 31.5, y - 31.5) / 31.5; alfa[(y * 64 + x) * 4 + 3] = 255 * Math.max(0, 1 - d) ** 1.4; }
        const tx = new THREE.DataTexture(alfa, 64, 64); tx.magFilter = THREE.LinearFilter; tx.needsUpdate = true;
        this.sombras = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false, opacity: 0.55, toneMapped: false }), MAX);
        this.sombras.renderOrder = 1; this.cena.add(this.sombras);

        const mat = materialDeGrao(false);
        this.tipos = [[3, 2], [8, 2], [15, 2], [21, 2]].map(([s, d]) => this.lote(forma(s, d), mat));
        const matC = materialDeGrao(true);
        this.conchas = [-1, 0, 1].map(k => this.lote(gomo(k), matC, 12));

        const gm = new THREE.PlaneGeometry(2.2, 5.4, 26, 14).rotateX(-Math.PI / 2), pm = gm.attributes.position;
        for (let i = 0; i < pm.count; i++) pm.setY(i, 0.6 * Math.max(0, 1 - Math.abs(pm.getX(i)) / 0.85) ** 1.15 - 0.02);
        gm.computeVertexNormals();
        this.morro = new THREE.Mesh(gm, new THREE.MeshStandardMaterial({ color: '#8fb0aa', roughness: 0.95, normalMap: relevoDeDedo(), envMapIntensity: 0.5 }));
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
        geo.setAttribute('aG', l.g);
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
    arrumar({ morro = false, divisa = false, agua = 0 } = {}) { this.morro.visible = morro; this.divisa.visible = divisa; this.agua = agua; this.zoom = 0; }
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
        const cont = this.tipos.map(() => 0), contC = [0, 0, 0];
        let s = 0;
        this.m.graos.forEach((g, i) => {
            const p = g.b.translation(), q = g.b.rotation(), k = i % 4;
            const l = g.concha ? this.conchas[g.concha - 1] : this.tipos[k], n = g.concha ? contC[g.concha - 1]++ : cont[k]++;
            if (n >= l.instanceMatrix.count) return;
            VAO.compose(P.set(p.x, p.y, p.z), Q.set(q.x, q.y, q.z, q.w), S.setScalar(g.r)); l.setMatrixAt(n, VAO);
            C.set(g.cor); if (g.tinge) C.lerp(C2.set(g.corFim), g.tinge); l.setColorAt(n, C);
            l.g.setXYZW(n, g.redondo, g.fosco, g.furos, g.brasa);
            const f = Math.max(0, 1 - p.y / 2.2), t = g.r * (g.concha ? 1.7 : 2.5 + p.y * 0.5) * (f > 0 ? 1 : 0);
            if (g.concha) { const c = centroDoGomo(g.concha, g.r); P.set(c.x, 0, c.z).applyQuaternion(Q); p.x += P.x; p.z += P.z; }
            VAO.compose(P.set(p.x + p.y * 0.35, 0.012, p.z - p.y * 0.2), Q.identity(), S.set(t, 1, t)); if (s < MAX) this.sombras.setMatrixAt(s++, VAO);
        });
        this.sombras.count = s; this.sombras.instanceMatrix.needsUpdate = true;
        const fim = (l, n) => { l.count = n; l.instanceMatrix.needsUpdate = l.g.needsUpdate = l.instanceColor.needsUpdate = true; };
        this.tipos.forEach((l, k) => fim(l, cont[k])); this.conchas.forEach((l, k) => fim(l, contC[k]));
    }
    desenhar(r, dt, t) {
        this.abre += ((this.aberta ? 1 : 0) - this.abre) * (1 - Math.exp(-dt * 7));
        if (this.abre < 0.02 || !this.raio) return;
        this.m.passar(dt); this.atualizarGraos();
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
