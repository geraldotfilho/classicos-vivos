// As maquetes das cinco viagens. Cada uma devolve { grupo, passar(dt, t), gesto(dx), toque() } e diz onde o tio fica.
import * as THREE from 'three';
import { Escultura, F, terreno, ruido, sorteio, massa } from '../nucleo/massinha.js';

const L = 8.6, P = 6.2, mix = (a, b, t) => a + (b - a) * t, lim = (v) => Math.min(1, Math.max(0, v)), sv = (t) => { t = lim(t); return t * t * (3 - 2 * t); };
const passo = (a, b, x) => sv((x - a) / (b - a));

function fundo(grupo, textura, cor) {
    // céu pintado das ilustrações do livro, curvado por trás da maquete
    const g = new THREE.CylinderGeometry(15, 15, 13, 32, 1, true, Math.PI * 0.62, Math.PI * 0.76);
    const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: textura, color: cor, side: THREE.BackSide, toneMapped: false }));
    m.scale.x = -1; m.position.set(0, 3.6, 2); grupo.add(m);
}
/* Folha de água ondulada, com relevo refeito a cada quadro (poucos pontos) */
function agua(largura, fundoZ, cor, nx = 34, nz = 16) {
    const g = new THREE.PlaneGeometry(largura, fundoZ, nx, nz).rotateX(-Math.PI / 2), m = new THREE.Mesh(g, massa({ vertexColors: false, color: cor, roughness: 0.22, envMapIntensity: 0.9, transparent: true, opacity: 0.93 }));
    m.receiveShadow = true;
    m.ondas = (f) => { const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, f(p.getX(i), p.getZ(i))); p.needsUpdate = true; g.computeVertexNormals(); };
    return m;
}
function coqueiro(e, x, y, z, tam = 1, inclina = 0.25) {
    let px = x, py = y;
    for (let k = 0; k < 7; k++) { const a = inclina * (1 - k / 9); e.por(F.cilindro(0.1 * tam, 0.13 * tam, 0.44 * tam, 12), k % 2 ? '#8a6239' : '#7a5530', { p: [px, py + 0.2 * tam, z], r: [0, 0, -a], amassa: 0.02 }); px += Math.sin(a) * 0.4 * tam; py += Math.cos(a) * 0.4 * tam; }
    for (let k = 0; k < 8; k++) {
        const a = k / 8 * 6.283 + 0.3;
        for (let j = 0; j < 4; j++) { const r = (0.2 + j * 0.3) * tam; e.por(F.bola(0.2 * tam, 10), k % 2 ? '#4f8a3b' : '#3f7633', { p: [px + Math.cos(a) * r, py + (0.22 - (j - 0.7) ** 2 * 0.11) * tam, z + Math.sin(a) * r], r: [0, -a, -0.25 * j], s: [1.25, 0.22, 0.75 - j * 0.12], amassa: 0.02 }); }
    }
    for (let k = 0; k < 3; k++) e.por(F.bola(0.1 * tam, 10), '#6b4423', { p: [px + Math.cos(k * 2.1) * 0.13, py - 0.06, z + Math.sin(k * 2.1) * 0.13] });
}
function pedra(e, x, y, z, r, cor, n = 1) { e.por(new THREE.IcosahedronGeometry(r, 2), cor, { p: [x, y, z], s: [1.1, 0.75, 0.95], r: [0, x * 3, 0], amassa: r * 0.45, freq: 1.8 / r * 0.6 }); }

export const LUGARES = {
    praia(tx) {
        const g = new THREE.Group(); fundo(g, tx.ceu, '#ffffff');
        const h = (x, z) => 0.35 - passo(-1.2, 2.6, x + z * 0.25) * 0.95 + ruido(x * 0.8, z * 0.8, 3) * 0.07;
        g.add(terreno({ largura: L, fundo: P, altura: h, cor: (x, z, a, t) => t < 0.9 ? '#b8935c' : (a < 0.0 ? '#c9a56b' : '#e2c48d') }));
        const e = new Escultura(100); coqueiro(e, -3.6, 0.4, -1.9, 1.15, 0.38); coqueiro(e, -2.5, 0.35, -2.5, 0.85, -0.2);
        const rnd = sorteio(4);
        for (let k = 0; k < 9; k++) { const x = -3.4 + rnd() * 3.4, z = 0.4 + rnd() * 2.3; e.por(F.bola(0.09, 10), k % 2 ? '#f3e3d6' : '#eebfae', { p: [x, h(x, z) + 0.03, z], s: [1, 0.5, 0.8], amassa: 0.01 }); }
        g.add(e.malha());
        const mar = agua(L, P, '#2f9dbb'); g.add(mar);
        const espuma = new THREE.InstancedMesh(F.bola(0.13, 10), massa({ vertexColors: false, color: '#fbf8ef' }), 40); g.add(espuma);
        let onda = 0, vel = 0, m4 = new THREE.Matrix4();
        return {
            grupo: g, tio: [-1.75, 0.32, 0.75, 0.5],
            gesto(dx) { vel += dx * 0.5; },
            passar(dt, t) {
                vel -= onda * 3 * dt; vel *= 1 - 1.6 * dt; onda = Math.max(-1.1, Math.min(1.1, onda + vel * dt));
                const praia = 0.75 + Math.sin(t * 0.8) * 0.18 + onda * 0.75;
                mar.ondas((x, z) => { const d = x + z * 0.25 - praia; return d < 0 ? -0.9 : -0.12 + Math.sin(d * 2.1 - t * 1.6) * 0.07 * lim(d) + Math.exp(-((d - 0.3) ** 2) * 9) * 0.16 + ruido(x * 1.3, z * 1.3 + t * 0.4, 1) * 0.04; });
                for (let k = 0; k < 40; k++) { const z = -P / 2 + (k + 0.5) / 40 * P, x = praia - z * 0.25 + 0.1 + Math.sin(k * 2.7) * 0.06; m4.makeScale(1, 0.6 + 0.25 * Math.sin(k * 1.9), 1).setPosition(x, Math.max(h(x, z), -0.1) + 0.02, z); espuma.setMatrixAt(k, m4); }
                espuma.instanceMatrix.needsUpdate = true;
            }
        };
    },
    duna(tx) {
        const g = new THREE.Group(); fundo(g, tx.ceu, '#fff6e6');
        const crista = (z) => 0.55 + Math.sin(z * 0.7) * 0.4;
        const h = (x, z) => { const c = crista(z); return (x < c ? 1.95 * passo(-3.6, c, x) ** 1.35 : 1.95 * (1 - passo(c, c + 1.75, x))) + 0.1 + Math.sin(x * 6 + z * 1.2) * 0.022; };
        g.add(terreno({ largura: L, fundo: P, nx: 80, altura: h, cor: (x, z, a, t) => t < 0.9 ? '#c09a63' : (x > crista(z) ? '#d6b680' : '#ead09c') }));
        const e = new Escultura(140), rnd = sorteio(8);
        for (let k = 0; k < 26; k++) { const m = k % 4, x = [-3.7, 3.4, 2.9, -3.1][m] + rnd() * 0.5, z = [-1.8, 1.9, -1.9, 2.4][m] + rnd() * 0.5; e.por(F.cone(0.035, 0.55 + rnd() * 0.35, 5), k % 3 ? '#7f9a4a' : '#69863c', { p: [x, h(x, z) + 0.24, z], r: [(rnd() - 0.5) * 0.6, 0, -0.35 - rnd() * 0.3], amassa: 0.02 }); }
        g.add(e.malha());
        const N = 90, po = new THREE.InstancedMesh(F.bola(0.034, 6), massa({ vertexColors: false, color: '#f0dbab' }), N), v = Array.from({ length: N }, () => ({ t: 9, z: 0, v: 1 })); g.add(po);
        let vento = 0; const m4 = new THREE.Matrix4();
        return {
            grupo: g, tio: [-1.55, 0, 1.7, 0.55], altura: h,
            gesto(dx) { vento = Math.min(1.6, vento + Math.max(0, dx) * 0.9); },
            passar(dt) {
                vento *= 1 - 1.4 * dt;
                for (let k = 0; k < N; k++) {
                    const q = v[k]; q.t += dt * q.v * 0.75;
                    if (q.t > 1.15 && Math.random() < vento * 0.09) { q.t = 0; q.z = (Math.random() - 0.5) * 5.4; q.v = 0.8 + Math.random() * 0.7; q.y = Math.random() * 0.35; }
                    const x = -2.6 + q.t * 5, some = q.t > 1.1; m4.makeScale(some ? 0 : 1, some ? 0 : 1, some ? 0 : 1).setPosition(x, some ? -5 : h(x, q.z) + 0.07 + q.y * Math.sin(lim(q.t) * 3.14), q.z); po.setMatrixAt(k, m4);
                }
                po.instanceMatrix.needsUpdate = true;
            }
        };
    },
    deserto(tx) {
        const g = new THREE.Group(); fundo(g, tx.ceu, '#ffd9a8');
        const h = (x, z) => 0.2 + Math.sin(x * 1.1 + z * 0.5) * 0.2 + Math.sin((x + z * 0.35 + ruido(x * 0.5, z * 0.5) * 0.6) * 7) * 0.045;
        g.add(terreno({ largura: L, fundo: P, nx: 90, altura: h, cor: (x, z, a, t) => t < 0.9 ? '#a8683a' : (Math.sin((x + z * 0.35) * 7) > 0 ? '#d99a58' : '#e2aa69') }));
        const e = new Escultura(170);
        // arco de pedra gasto pelo vento
        e.por(F.anel(1.15, 0.36, Math.PI, 22), '#b8643a', { p: [1.6, 0.55, -1.7], r: [0, 0.35, 0], s: [1, 1.3, 1.15], amassa: 0.16, freq: 1.4 });
        for (const [x, s] of [[0.5, 1], [2.7, 1.25]]) e.por(F.cilindro(0.42 * s, 0.6 * s, 0.9, 14), '#a95833', { p: [x, 0.45, x < 1 ? -1.3 : -2.1], amassa: 0.14, freq: 1.6 });
        pedra(e, -3.3, 0.3, -1.9, 0.6, '#b8643a'); pedra(e, -2.5, 0.25, -2.3, 0.38, '#a95833'); pedra(e, 3.5, 0.3, 1.6, 0.36, '#b8643a');
        e.por(F.bola(0.62, 24), '#ffd34d', { p: [-2.6, 4.7, -6], amassa: 0.03 });
        g.add(e.malha());
        const N = 70, po = new THREE.InstancedMesh(F.bola(0.035, 6), massa({ vertexColors: false, color: '#f1c78b' }), N), v = Array.from({ length: N }, () => ({ t: 2, z: 0, y: 0, v: 1 })); g.add(po);
        let vento = 0; const m4 = new THREE.Matrix4();
        return {
            grupo: g, tio: [-1.6, 0.2, 0.8, 0.5],
            gesto(dx) { vento = Math.max(-1.6, Math.min(1.6, vento + dx * 0.8)); },
            passar(dt) {
                vento *= 1 - 1.2 * dt; const s = vento < 0 ? -1 : 1;
                for (let k = 0; k < N; k++) {
                    const q = v[k]; q.t += dt * q.v;
                    if (q.t > 1 && Math.random() < 0.004 + Math.abs(vento) * 0.12) { q.t = 0; q.s = s; q.z = (Math.random() - 0.5) * 5.6; q.v = 0.6 + Math.random() * 0.8; q.y = Math.random(); }
                    const some = q.t > 1, x = (q.s || 1) * (-4 + q.t * 8); m4.makeScale(some ? 0 : 1, some ? 0 : 1, some ? 0 : 1).setPosition(x, some ? -5 : h(x, q.z) + 0.1 + q.y * 0.9 * Math.abs(Math.sin(q.t * 9)), q.z); po.setMatrixAt(k, m4);
                }
                po.instanceMatrix.needsUpdate = true;
            }
        };
    },
    rio(tx) {
        const g = new THREE.Group(); fundo(g, tx.ceu, '#e6f2ee');
        const leito = (x) => 0.55 + Math.sin(x * 0.85) * 0.55, queda = (x) => 1.25 - passo(-4.2, 3.6, x) * 1.25;
        const h = (x, z) => { const d = Math.abs(z - leito(x)), m = passo(0.65, 1.25, d); return queda(x) + mix(-0.42, 0.18 + passo(1.2, 3.4, leito(x) - z) * 1.1, m) + ruido(x, z, 2) * 0.08; };
        g.add(terreno({ largura: L, fundo: P, nx: 70, nz: 54, altura: h, cor: (x, z, a, t) => { const d = Math.abs(z - leito(x)); return t < 0.9 ? '#7a5b3c' : d < 0.85 ? '#7d7263' : d < 1.15 ? '#9a8a6c' : ruido(x * 2, z * 2, 9) > 0.1 ? '#7a9a4c' : '#6b8c43'; } }));
        const e = new Escultura(200), rnd = sorteio(6);
        for (let k = 0; k < 20; k++) { const x = -4 + rnd() * 8, s = rnd() > 0.5 ? 1 : -1, z = leito(x) + s * (0.55 + rnd() * 0.5); if (Math.abs(z) < 2.9) pedra(e, x, h(x, z) + 0.08, z, 0.1 + rnd() * 0.2, ['#7d7263', '#696055', '#918069', '#a59b8a'][k % 4]); }
        for (const [x, z, s] of [[-3.4, -2.1, 1.1], [-2.2, -2.5, 0.85], [2.2, -2.2, 1], [3.5, -1.7, 0.8], [0.4, -2.5, 0.7]]) {
            const y = h(x, z); e.por(F.cilindro(0.09 * s, 0.13 * s, 0.7 * s), '#6e4a2b', { p: [x, y + 0.3 * s, z] });
            for (let k = 0; k < 4; k++) e.por(F.bola(0.46 * s, 14), ['#4d7f3a', '#5a8f42', '#437034', '#639a49'][k], { p: [x + Math.cos(k * 1.9) * 0.27 * s, y + (0.95 + (k % 2) * 0.28) * s, z + Math.sin(k * 1.9) * 0.24 * s], amassa: 0.09 });
        }
        g.add(e.malha());
        const N = 60, NZ = 5, geo = new THREE.PlaneGeometry(1, 1, N, NZ), m = new THREE.Mesh(geo, massa({ vertexColors: false, color: '#4aa3b5', roughness: 0.18, envMapIntensity: 1 })); m.receiveShadow = true; g.add(m);
        const esp = new THREE.InstancedMesh(F.bola(0.055, 8), massa({ vertexColors: false, color: '#f4f8f4' }), 26), m4 = new THREE.Matrix4(); g.add(esp);
        let corre = 0.5, fase = 0;
        return {
            grupo: g, tio: [-1.3, 0, -0.75, 0.35], altura: h,
            gesto(dx) { corre = Math.min(3.2, corre + Math.abs(dx) * 0.8); },
            passar(dt) {
                corre += (0.5 - corre) * dt * 0.8; fase += dt * corre;
                const p = geo.attributes.position;
                for (let i = 0; i <= N; i++) for (let j = 0; j <= NZ; j++) { const x = -L / 2 + i / N * L, q = j / NZ - 0.5; p.setXYZ(j * (N + 1) + i, x, queda(x) - 0.12 + Math.sin(x * 5 - fase * 6 + q * 3) * 0.035 + ruido(x * 2 - fase * 2, q * 4, 4) * 0.05, leito(x) + q * 1.9); }
                p.needsUpdate = true; geo.computeVertexNormals();
                for (let k = 0; k < 26; k++) { const u = (k / 26 + fase * 0.09) % 1, x = -L / 2 + u * L, z = leito(x) + Math.sin(k * 5.1) * 0.6; m4.makeScale(1.8, 0.5, 0.8).setPosition(x, queda(x) - 0.07, z); esp.setMatrixAt(k, m4); }
                esp.instanceMatrix.needsUpdate = true;
            }
        };
    },
    vulcao(tx) {
        const g = new THREE.Group(); fundo(g, tx.ceu, '#c3cfdd');
        const cx = 0.9, cz = -0.75, h = (x, z) => { const d = Math.hypot(x - cx, z - cz) * (1 + ruido(x * 1.1, z * 1.1, 6) * 0.13), cone = 3.1 * Math.exp(-d * 0.92) * 1.2; return Math.min(cone, 2.35 - passo(0.42, 0.05, d) * 0.55) + 0.12 - passo(1.5, 2.7, z + x * 0.12) * 0.65 + ruido(x * 1.8, z * 1.8, 5) * 0.07; };
        g.add(terreno({ largura: L, fundo: P, nx: 84, nz: 62, altura: h, cor: (x, z, a, t) => t < 0.9 ? '#2c2a2b' : a > 1.62 && ruido(x * 3, z * 3, 8) > -0.45 && Math.hypot(x - cx, z - cz) > 0.3 ? '#e9edf0' : ruido(x * 2, z * 2, 3) > 0.15 ? '#4b4745' : '#3b3837' }));
        const e = new Escultura(230); for (const [x, z, r] of [[-3.4, -1.9, 0.5], [-2.7, 1.5, 0.22], [3.6, 0.6, 0.35], [-3.6, 0.4, 0.28], [3.1, -2.2, 0.45]]) pedra(e, x, h(x, z) + r * 0.3, z, r, '#454140');
        g.add(e.malha());
        const lago = new THREE.Mesh(F.bola(0.36, 18), new THREE.MeshStandardMaterial({ color: '#5a1405', emissive: '#ff5312', emissiveIntensity: 1.6 })); lago.scale.y = 0.3; lago.position.set(cx, 1.93, cz); g.add(lago);
        const mar = agua(L, 2.2, '#3b7f9c', 34, 8); mar.position.z = 2.05; g.add(mar);
        const bolas = [0, 1, 2].map(() => { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(0.17, 2), lago.material); b.visible = false; b.t = 2; g.add(b); return b; });
        const N = 26, fum = new THREE.InstancedMesh(F.bola(0.2, 10), massa({ vertexColors: false, color: '#d5d3d0' }), N), f = Array.from({ length: N }, (_, k) => ({ t: k / N, x: cx, y: 2.3, z: cz, a: k })), m4 = new THREE.Matrix4(); g.add(fum);
        let forca = 0;
        return {
            grupo: g, tio: [-1.7, 0.1, 0.65, 0.5], altura: h,
            gesto() {},
            toque() { const b = bolas.find(q => !q.visible) || bolas[0]; b.visible = true; b.t = 0; b.fx = -0.6 + Math.random() * 2.2; forca = 1; },
            passar(dt, t) {
                forca *= 1 - 0.8 * dt; lago.material.emissiveIntensity = 1.5 + Math.sin(t * 3) * 0.25 + forca * 1.3;
                mar.ondas((x, z) => -0.2 + Math.sin(x * 2 + t * 1.2) * 0.045 + ruido(x, z * 1.4 + t * 0.4, 1) * 0.05);
                for (const b of bolas) if (b.visible) { b.t += dt / 1.05; const u = b.t; b.position.set(mix(cx, b.fx, u), 2.2 + 5.2 * u - 7.6 * u * u, mix(cz, 2.2, u)); b.rotation.x += dt * 6; if (u >= 1) { b.visible = false; for (let k = 0; k < 9; k++) { const q = f[(k * 3) % N]; Object.assign(q, { t: Math.random() * 0.15, x: b.fx, y: 0, z: 2.2 }); } } }
                for (let k = 0; k < N; k++) { const q = f[k]; q.t += dt * 0.3; if (q.t > 1) { Object.assign(q, { t: 0, x: cx, y: 2.25, z: cz, a: Math.random() * 6 }); } const s = (0.35 + q.t * 1.7) * (1 - q.t ** 3) * (0.55 + forca * 0.7); m4.makeScale(s, s * 0.9, s).setPosition(q.x + Math.cos(q.a) * q.t * 0.5 - q.t * 0.7, q.y + q.t * 1.9, q.z + Math.sin(q.a) * q.t * 0.4); fum.setMatrixAt(k, m4); }
                fum.instanceMatrix.needsUpdate = true;
            }
        };
    }
};
