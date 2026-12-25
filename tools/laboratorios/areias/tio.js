// O tio em massinha 3D, a partir da ficha dele (biblioteca/referencias/personagens/tio.webp): cabelo branco em pé,
// bigodão, casaco verde-azulado, colete marrom, calça escura e botas. Provisório: serve para o teste de jogo.
import * as THREE from 'three';
import { Escultura, F, sorteio } from '../nucleo/massinha.js';

const PELE = '#b87a50', PELE2 = '#a66a43', CABELO = '#ece7dc', CASACO = '#23706f', CASACO2 = '#1b5b5b', COLETE = '#7b4a31', CAMISA = '#dccbad', CALCA = '#3b3d40', BOTA = '#5f3823';

export function criarTio() {
    const g = new THREE.Group(), rnd = sorteio(12);
    const pernas = new Escultura(20);
    for (const s of [-1, 1]) pernas.por(F.capsula(0.13, 0.5), CALCA, { p: [s * 0.17, 0.52, 0] })
        .por(F.bola(0.17), BOTA, { p: [s * 0.19, 0.12, 0.09], s: [0.95, 0.72, 1.5] }).por(F.cilindro(0.15, 0.16, 0.2), BOTA, { p: [s * 0.18, 0.24, 0] }).por(F.anel(0.15, 0.035), '#4d2c1a', { p: [s * 0.18, 0.34, 0], r: [Math.PI / 2, 0, 0] });
    g.add(pernas.malha());

    const tronco = new THREE.Group(); tronco.position.y = 0.78; g.add(tronco);
    const t = new Escultura(30);
    t.por(F.torno([[0.0, -0.18], [0.44, -0.2], [0.42, -0.05], [0.33, 0.25], [0.35, 0.55], [0.33, 0.75], [0.2, 0.88], [0, 0.9]]), CASACO, { s: [1.05, 1, 0.76], amassa: 0.035 });
    t.por(F.bola(0.3), COLETE, { p: [0, 0.42, 0.12], s: [0.62, 1.25, 0.62] }).por(F.bola(0.2), CAMISA, { p: [0, 0.74, 0.13], s: [0.68, 0.9, 0.62] });
    for (const s of [-1, 1]) {
        t.por(F.caixa(0.14, 0.52, 0.07, 0.03), CASACO2, { p: [s * 0.2, 0.52, 0.27], r: [-0.16, s * 0.35, s * 0.2] });
        t.por(F.caixa(0.2, 0.14, 0.05, 0.03), CASACO2, { p: [s * 0.27, 0.03, 0.27], r: [0, s * 0.4, 0] });
    }
    for (const y of [0.2, 0.36, 0.52]) t.por(F.bola(0.03, 8), '#d9b45e', { p: [0, y, 0.32], amassa: 0 });
    tronco.add(t.malha());

    const cabeca = new THREE.Group(); cabeca.position.set(0, 0.98, 0.04); tronco.add(cabeca);
    const c = new Escultura(50);
    c.por(F.capsula(0.12, 0.12), PELE2, { p: [0, 0, 0] })
        .por(F.bola(0.34, 24), PELE, { p: [0, 0.4, 0], s: [0.92, 1.14, 0.92], amassa: 0.03 })
        .por(F.bola(0.2), PELE, { p: [0, 0.18, 0.08], s: [1.1, 0.75, 1] })
        .por(F.bola(0.095), '#bf7f57', { p: [0, 0.38, 0.36], s: [0.95, 1.15, 1.1] });
    for (const s of [-1, 1]) {
        c.por(F.bola(0.1), PELE2, { p: [s * 0.33, 0.38, 0], s: [0.5, 1.1, 0.85] });
        c.por(F.capsula(0.045, 0.16), CABELO, { p: [s * 0.13, 0.62, 0.3], r: [0, 0, Math.PI / 2 + s * 0.28], amassa: 0.015 });
        // bigode: três gomos de cada lado, caindo
        for (let k = 0; k < 3; k++) c.por(F.bola(0.082 - k * 0.013), CABELO, { p: [s * (0.055 + k * 0.085), 0.265 - k * k * 0.022, 0.335 - k * 0.035], s: [1.25, 0.8, 0.8], amassa: 0.015 });
    }
    // cabelo: mechas pontudas para trás e para os lados, deixando a testa à mostra
    for (let k = 0; k < 46; k++) {
        const a = Math.PI * (0.02 + 1.96 * rnd()), alt = rnd(), testa = Math.sin(a) > 0.25;   // sen > 0 é a frente
        if (testa && alt < 0.72) continue;
        const y = 0.36 + alt * 0.38, r = Math.sqrt(Math.max(0.02, 1 - ((y - 0.4) / 0.42) ** 2)) * 0.3, dir = new THREE.Vector3(Math.cos(a), 0.35 + alt * 1.15, Math.sin(a) * 0.9 - 0.15).normalize();
        const comp = 0.26 + rnd() * 0.16, q = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir));
        c.por(F.cone(0.085 + rnd() * 0.03, comp, 7), CABELO, { p: [Math.cos(a) * r + dir.x * comp * 0.36, y + dir.y * comp * 0.36, Math.sin(a) * r * 0.95 + dir.z * comp * 0.36], r: [q.x, q.y, q.z], amassa: 0.05, freq: 5 });
    }
    cabeca.add(c.malha());
    const olhos = new THREE.Group(); cabeca.add(olhos);
    const o = new Escultura(70);
    for (const s of [-1, 1]) o.por(F.bola(0.066, 14), '#f7f3ea', { p: [s * 0.125, 0.475, 0.283], amassa: 0 }).por(F.bola(0.032, 10), '#2a1a12', { p: [s * 0.12, 0.475, 0.335], s: [1, 1, 0.5], amassa: 0 }).por(F.bola(0.01, 6), '#ffffff', { p: [s * 0.12 - 0.012, 0.488, 0.352], amassa: 0 });
    olhos.add(o.malha(undefined, false)); olhos.position.y = 0;

    const braco = (s) => {
        const ombro = new THREE.Group(); ombro.position.set(s * 0.37, 0.7, 0.02); tronco.add(ombro);
        ombro.add(new Escultura(80 + s).por(F.capsula(0.115, 0.3), CASACO, { p: [0, -0.18, 0] }).malha());
        const cotovelo = new THREE.Group(); cotovelo.position.y = -0.38; ombro.add(cotovelo);
        const e = new Escultura(90 + s).por(F.capsula(0.1, 0.24), CASACO, { p: [0, -0.13, 0] }).por(F.anel(0.105, 0.035), CASACO2, { p: [0, -0.28, 0], r: [Math.PI / 2, 0, 0] })
            .por(F.bola(0.1), PELE, { p: [0, -0.41, 0.01], s: [0.85, 1.1, 0.65] }).por(F.capsula(0.03, 0.07, 8), PELE, { p: [-s * 0.08, -0.39, 0.05], r: [0.4, 0, -s * 0.6], amassa: 0.006 });
        for (let k = -1; k <= 1; k++) e.por(F.capsula(0.029, 0.09, 8), PELE, { p: [k * 0.052, -0.53, 0.02], r: [-0.25, 0, k * 0.1], amassa: 0.006 });
        cotovelo.add(e.malha());
        return { ombro, cotovelo };
    };
    const D = braco(1), E = braco(-1);
    // pazinha na mão direita dele
    const pa = new Escultura(99).por(F.capsula(0.032, 0.3, 8), '#8a5a30', { p: [0, 0, 0], amassa: 0.008 }).por(F.bola(0.14, 14), '#a9b0b4', { p: [0, -0.32, 0.02], s: [0.85, 1.25, 0.32], amassa: 0.012 }).malha();
    pa.position.set(0, -0.55, 0.12); pa.rotation.x = -0.9; D.cotovelo.add(pa);

    const p = { fala: 0, cava: -1 };
    return {
        grupo: g,
        falar(v) { p.fala = v ? 1 : 0; },
        cavar() { p.cava = 0; },
        passar(dt, tempo) {
            const f = p.fala * (0.5 + 0.5 * Math.sin(tempo * 9));
            if (p.cava >= 0) { p.cava += dt / 2.6; if (p.cava >= 1) p.cava = -1; }
            const c = p.cava < 0 ? 0 : Math.sin(Math.min(1, p.cava * 1.15) * Math.PI), pega = p.cava < 0 ? 0 : Math.sin(p.cava * Math.PI * 5) * 0.25 * c;
            tronco.rotation.x = c * 0.75 + Math.sin(tempo * 1.7) * 0.012; tronco.position.y = 0.78 - c * 0.12;
            cabeca.rotation.set(-c * 0.35 + f * 0.05, Math.sin(tempo * 0.7) * 0.12, Math.sin(tempo * 1.1) * 0.035 + f * 0.04 * Math.sin(tempo * 5));
            D.ombro.rotation.set(-0.35 - c * 0.9 + pega, 0, 0.16); D.cotovelo.rotation.x = -0.55 + c * 0.35 - pega;
            E.ombro.rotation.set(-0.15 - p.fala * 0.75 - f * 0.12, 0, -0.2 - p.fala * 0.25); E.cotovelo.rotation.x = -0.3 - p.fala * 0.75 + f * 0.15;
            const pisca = (tempo % 3.7) < 0.12 ? 0.12 : 1; olhos.scale.y = pisca; olhos.position.y = 0.475 * (1 - pisca);
        }
    };
}
