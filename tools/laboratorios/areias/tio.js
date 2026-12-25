// O tio pintado (Nano Banana 3, tools/arte/viagem-laboratorio-1.mjs) como boneco de stop-motion: cinco poses, quatro caras.
import * as THREE from 'three';
import { Boneco } from '../nucleo/pintura.js';

const POSES = {
    ouve: { pescoco: [0.453, 0.70], caras: true },
    fala: { pescoco: [0.453, 0.70], caras: true, braco: { cotovelo: [0.66, 0.50], de: [0.68, 0.44], ate: [1, 0.70] } },
    pote: { pescoco: [0.445, 0.69], caras: true },
    espirro: { pescoco: [0.49, 0.69] },
    cava: { pescoco: [0.55, 0.66] }
};
let prontas = null, filme = null;
export async function carregarTio(tex) {
    prontas = {};
    await Promise.all(Object.entries(POSES).map(async ([n, p]) => {
        const [mapa, relevo, caras] = await Promise.all([tex(`tio-${n}.webp`), tex(`tio-${n}-relevo.webp`, false), p.caras ? tex(`tio-${n}-caras.webp`) : null]);
        prontas[n] = { ...p, mapa, relevo, caras };
    }));
    // O filme (Gemini Omni, recortado por tools/arte/montar-gestos-lab1.py): 0 a 28, explica; 29 a 47, cava
    const [mapa, relevo] = await Promise.all([tex('tio-filme.webp'), tex('tio-filme-relevo.webp', false)]);
    filme = { mapa, relevo, colunas: 8, linhas: 6, trechos: { fala: { sobe: [0, 7], fica: [7, 28] }, cava: { sobe: [29, 47] } } };
}
export function criarTio() {
    const b = new Boneco({ poses: prontas, filme, proporcao: 640 / 1040, base: 0.023, cabeca: [0.219, 0.0096, 0.656, 0.3077] });
    // torrõezinhos que saltam da pá
    const N = 22, graos = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.0075, 1), new THREE.MeshBasicMaterial({ color: '#d9b271', toneMapped: false }), N), m = new THREE.Matrix4(), v = Array.from({ length: N }, () => ({ t: 9 }));
    graos.renderOrder = 4; graos.frustumCulled = false; b.grupo.add(graos);
    let cava = 9, modo = null;
    return {
        grupo: b.grupo, boneco: b,
        falar(f) { b.fala = f; if (!modo) f ? b.rodar('fala') : b.recolher('ouve'); },
        cavar() { modo = 'cava'; cava = 0; b.rodar('cava', () => { modo = 'pote'; b.por('pote'); }); },
        fazer(pose) { modo = pose; if (pose) b.por(pose); else if (b.fala) b.rodar('fala'); else b.por('ouve'); },
        cor(c) { graos.material.color.set(c); },
        passar(dt, t) {
            cava += dt;
            for (let k = 0; k < N; k++) {
                const q = v[k]; q.t += dt;
                if (modo === 'cava' && cava > 0.65 && cava < 1.15 && q.t > 0.6 && Math.random() < 0.3) Object.assign(q, { t: 0, x: 0.04, y: 0.17, vx: 0.1 + Math.random() * 0.45, vy: 0.45 + Math.random() * 0.5, z: 0.05 + Math.random() * 0.1 });
                const s = q.t < 0.8 ? 1 : 0; m.makeScale(s, s, s).setPosition((q.x || 0) + (q.vx || 0) * q.t, Math.max(0.005, (q.y || 0) + (q.vy || 0) * q.t - 1.5 * q.t * q.t), q.z || 0); graos.setMatrixAt(k, m);
            }
            graos.instanceMatrix.needsUpdate = true;
            b.passar(dt, t);
        }
    };
}
