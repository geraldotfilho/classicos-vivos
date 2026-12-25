// A mesa das areias: cinco potes parecidos, etiquetas, pires, e a estante do tio desfocada ao fundo.
import * as THREE from 'three';
import { Escultura, F, sorteio, massa, relevoDeDedo, ruido } from '../nucleo/massinha.js';
import { AREIAS, NOMES, ORDEM } from './dados.js';

/* Desenhos das etiquetas: servem a quem ainda não lê */
export function desenharEtiqueta(tipo, w = 256, h = 184) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const x = c.getContext('2d'), k = w / 256;
    x.scale(k, k);
    x.fillStyle = '#f3e6c6'; x.beginPath(); x.roundRect(3, 3, 250, 178, 16); x.fill();
    x.strokeStyle = '#8a6237'; x.lineWidth = 5; x.stroke();
    x.save(); x.beginPath(); x.roundRect(16, 14, 224, 108, 10); x.clip();
    const f = (cor, d) => { x.fillStyle = cor; x.fill(new Path2D(d)); }, ceu = { praia: '#bfe3f0', duna: '#cfe8f2', deserto: '#ffe0a6', rio: '#d9ecd9', vulcao: '#cfd6e2' }[tipo];
    x.fillStyle = ceu; x.fillRect(0, 0, 256, 130);
    if (tipo === 'praia') { f('#2f9dbb', 'M0 62 Q30 48 60 62 T120 62 T180 62 T256 62 V130 H0Z'); f('#e6c88f', 'M0 100 Q90 78 256 112 V130 H0Z'); f('#f4e7dc', 'M150 108 Q128 84 150 66 Q172 50 194 66 Q216 84 194 108Z'); x.strokeStyle = '#d18f78'; x.lineWidth = 4; for (const a of [156, 172, 188]) { x.beginPath(); x.moveTo(172, 108); x.lineTo(a, 66); x.stroke(); } }
    if (tipo === 'duna') { f('#e9cf9b', 'M0 116 Q100 104 146 40 Q160 84 256 104 V130 H0Z'); f('#cfae76', 'M146 40 Q160 84 256 104 V130 H150 Q170 84 146 40Z'); x.strokeStyle = '#7b98a8'; x.lineWidth = 6; x.lineCap = 'round'; for (const y of [30, 50]) { x.beginPath(); x.moveTo(36, y + 8); x.lineTo(92, y + 8); x.arc(92, y - 2, 10, 1.6, -2.2, true); x.stroke(); } }
    if (tipo === 'deserto') { x.fillStyle = '#ffb52e'; x.beginPath(); x.arc(186, 46, 26, 0, 7); x.fill(); f('#d99a58', 'M0 92 Q64 66 128 92 T256 88 V130 H0Z'); f('#b8643a', 'M30 108 V60 Q30 34 62 34 Q94 34 94 60 V108 H76 V68 Q76 54 62 54 Q48 54 48 68 V108Z'); f('#c98847', 'M0 112 Q64 96 128 112 T256 108 V130 H0Z'); }
    if (tipo === 'rio') { f('#7a9a4c', 'M0 60 Q70 30 128 56 T256 46 V130 H0Z'); f('#4aa3b5', 'M110 52 Q150 66 116 82 Q70 100 120 130 H214 Q150 100 178 82 Q196 64 138 50Z'); f('#696055', 'M52 112 l12 -20 l22 -2 l12 20Z M196 104 l10 -14 l20 4 l4 14Z'); }
    if (tipo === 'vulcao') { f('#3b3837', 'M28 124 L100 40 L152 40 L228 124Z'); f('#ff6a1f', 'M98 42 Q126 56 154 42 L148 58 Q140 74 132 60 Q124 96 114 62 Q106 70 104 58Z'); f('#e8e4df', 'M112 34 Q96 14 122 16 Q130 0 148 14 Q172 14 152 34Z'); }
    x.restore();
    x.fillStyle = '#4a2c14'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `600 ${NOMES[tipo].length > 6 ? 36 : 40}px Fredoka, sans-serif`;
    x.fillText(NOMES[tipo], 128, 153);
    return c;
}
function texturaDeAreia(tipo) {
    const a = AREIAS[tipo], N = 256, c = document.createElement('canvas'); c.width = c.height = N;
    const x = c.getContext('2d'), rnd = sorteio(tipo.length * 31);
    x.fillStyle = a.cores[0]; x.fillRect(0, 0, N, N);
    for (let k = 0; k < 9000; k++) { x.fillStyle = a.cores[Math.floor(rnd() * a.cores.length)]; x.globalAlpha = 0.55 + rnd() * 0.45; const r = 0.8 + rnd() * 1.4; x.fillRect(rnd() * N, rnd() * N, r, r); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 1);
    return t;
}

/* Veio da madeira: riscos compridos e alguns nós */
function veios() {
    const W = 512, H = 128, c = document.createElement('canvas'); c.width = W; c.height = H;
    const x = c.getContext('2d'), im = x.createImageData(W, H);
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
        const u = i / W, v = j / H, d = Math.hypot((u - 0.68) * 7, (v - 0.4) * 2.2), n = v * 9 + ruido(u * 4, v * 3, 5, 4) * 1.1 + 1.6 * Math.exp(-d * d * 3);
        const r = 0.5 + 0.5 * Math.sin(n * 6.283), f = ruido(u * 10, v * 60, 2, 10), k = 178 + r * 46 + f * 26 - 90 * Math.exp(-d * d * 26);
        im.data.set([k, k * 0.97, k * 0.93, 255], (j * W + i) * 4);
    }
    x.putImageData(im, 0, 0);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4;
    return t;
}
export function criarMesa(tx) {
    const g = new THREE.Group();
    tx.estante.wrapS = THREE.MirroredRepeatWrapping; tx.estante.repeat.x = 1.77; tx.estante.offset.x = -0.385; tx.estante.needsUpdate = true;
    const parede = new THREE.Mesh(new THREE.PlaneGeometry(46, 12), new THREE.MeshBasicMaterial({ map: tx.estante, toneMapped: false, color: '#cfc4b8' }));
    parede.position.set(0, 3.4, -7.5); g.add(parede);
    const tabuas = new Escultura(290), e = new Escultura(300);
    for (let k = 0; k < 8; k++) tabuas.por(F.caixa(15, 0.36, 1.32, 0.1), ['#8c5630', '#824e2a', '#915b34', '#7d4a27'][k % 4], { p: [0, -0.2, -2.3 + k * 1.33], amassa: 0.045, freq: 1.1 });
    tabuas.por(F.caixa(15, 0.5, 0.2, 0.08), '#6e4022', { p: [0, -0.55, 7.6], amassa: 0.03 });
    g.add(tabuas.malha(massa({ map: veios(), roughness: 0.7 })));
    // livros, caderno e lápis
    e.por(F.caixa(1.5, 0.24, 1.05, 0.05), '#2f6d78', { p: [-4.25, 0.12, -1.3], r: [0, 0.25, 0] }).por(F.caixa(1.35, 0.2, 0.95, 0.05), '#a63d33', { p: [-4.2, 0.35, -1.32], r: [0, -0.1, 0] }).por(F.caixa(1.2, 0.18, 0.9, 0.05), '#c08a3a', { p: [-4.25, 0.55, -1.3], r: [0, 0.35, 0] });
    e.por(F.caixa(1.3, 0.09, 0.95, 0.04), '#efe3c4', { p: [3.6, 0.05, 1.35], r: [0, -0.3, 0] }).por(F.capsula(0.05, 0.7, 8), '#d99a2b', { p: [3.75, 0.16, 1.4], r: [Math.PI / 2, 0, 0.9] });
    // cristais, para lembrar que aqui mora um geólogo
    for (let k = 0; k < 7; k++) e.por(new THREE.CylinderGeometry(0.02, 0.13, 0.5 + (k % 3) * 0.2, 6, 1), k % 2 ? '#8d5bb0' : '#a678c6', { p: [4.2 + Math.cos(k) * 0.2, 0.26, -1.4 + Math.sin(k * 1.7) * 0.2], r: [Math.sin(k * 2) * 0.4, 0, Math.cos(k * 3) * 0.4], amassa: 0.02 });
    // pires
    e.por(F.torno([[0, 0.02], [0.42, 0.02], [0.72, 0.13], [0.76, 0.16], [0.7, 0.17], [0.42, 0.07], [0, 0.07]], 36), '#efe7d8', { p: [0, 0, 1.45], amassa: 0.015 });
    // a lupa e o ímã que o capítulo 2 pôs na estante
    e.por(F.anel(0.5, 0.065, Math.PI * 2, 40), '#b98a3c', { p: [-2.35, 0.09, 1.35], r: [Math.PI / 2, 0, 0], amassa: 0.012 }).por(F.capsula(0.085, 0.62, 12), '#7a4a26', { p: [-3.12, 0.1, 1.82], r: [Math.PI / 2, 0, 1.02], amassa: 0.015 });
    e.por(F.anel(0.36, 0.13, Math.PI, 26), '#c8322b', { p: [2.1, 0.14, 1.55], r: [Math.PI / 2, 0, 0.35], amassa: 0.015 });
    for (const s of [-1, 1]) { const c = Math.cos(0.35), n = Math.sin(0.35), em = (d) => [2.1 + s * 0.36 * c + d * n, 0.14, 1.55 + s * 0.36 * n - d * c]; e.por(F.cilindro(0.13, 0.13, 0.34), '#c8322b', { p: em(0.16), r: [Math.PI / 2, 0, 0.35], amassa: 0.01 }).por(F.cilindro(0.135, 0.135, 0.2), '#c9cdd2', { p: em(0.42), r: [Math.PI / 2, 0, 0.35], amassa: 0.01 }); }
    g.add(e.malha());
    const lente = new THREE.Mesh(new THREE.CircleGeometry(0.48, 32).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#cfe6ea', transparent: true, opacity: 0.28, roughness: 0.04, envMapIntensity: 1.6 })); lente.position.set(-2.35, 0.1, 1.35); g.add(lente);
    const monte = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.028, 0), new THREE.MeshStandardMaterial({ roughness: 0.4 }), 130), m4 = new THREE.Matrix4(), rnd = sorteio(77), cor = new THREE.Color();
    for (let k = 0; k < 130; k++) { const a = rnd() * 6.283, r = Math.sqrt(rnd()) * 0.32; m4.makeScale(1, 0.8, 1).setPosition(Math.cos(a) * r, 0.09 + (0.32 - r) * 0.38 * rnd(), 1.45 + Math.sin(a) * r); monte.setMatrixAt(k, m4); monte.setColorAt(k, cor.set(AREIAS.vulcao.cores[k % 5])); }
    monte.castShadow = true; g.add(monte);

    // potes
    const vidro = new THREE.MeshStandardMaterial({ color: '#e6f3f2', transparent: true, opacity: 0.2, roughness: 0.05, envMapIntensity: 2.2, depthWrite: false });
    const gVidro = new THREE.LatheGeometry([[0, 0.02], [0.4, 0.02], [0.46, 0.08], [0.47, 0.95], [0.4, 1.1], [0.32, 1.16], [0.32, 1.27], [0.37, 1.3]].map(p => new THREE.Vector2(...p)), 32);
    const potes = {};
    ORDEM.forEach((t, i) => {
        const p = new THREE.Group(); p.position.set((i - 2) * 1.3, 0, -0.35 + Math.abs(i - 2) * 0.12);
        const areia = new THREE.Mesh(new THREE.LatheGeometry([[0, 0.05], [0.4, 0.05], [0.435, 0.1], [0.435, 0.74], [0.3, 0.8], [0, 0.84]].map(q => new THREE.Vector2(...q)), 28), new THREE.MeshStandardMaterial({ map: texturaDeAreia(t), roughness: 0.95, normalMap: relevoDeDedo(), normalScale: new THREE.Vector2(0.3, 0.3), envMapIntensity: 0.4 }));
        areia.castShadow = true;
        const rolha = new Escultura(330 + i).por(F.cilindro(0.33, 0.29, 0.3, 20), '#b98452', { p: [0, 1.32, 0], amassa: 0.03 }).malha();
        const v = new THREE.Mesh(gVidro, vidro); v.renderOrder = 3;
        const et = new THREE.CanvasTexture(desenharEtiqueta(t)); et.colorSpace = THREE.SRGBColorSpace; et.anisotropy = 4;
        // a etiqueta acompanha a curva do vidro, virada para a frente
        const rotulo = new THREE.Mesh(new THREE.CylinderGeometry(0.485, 0.485, 0.6, 14, 1, true, -0.82, 1.64), new THREE.MeshStandardMaterial({ map: et, roughness: 0.9, side: THREE.DoubleSide, envMapIntensity: 0.4 }));
        rotulo.position.y = 0.46; rotulo.renderOrder = 4;
        p.add(areia, rolha, v, rotulo); g.add(p);
        const alvo = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 1.7, 8), new THREE.MeshBasicMaterial({ visible: false })); alvo.position.y = 0.75; alvo.tipo = t; p.add(alvo);
        potes[t] = { grupo: p, rotulo, rolha, alvo, x: p.position.x, z: p.position.z, visto: false, etiquetado: true, tampa: 0, pulo: 0 };
    });
    return {
        grupo: g, potes,
        /* Troca os lugares: ninguém acerta por lembrar da ordem */
        embaralhar(ordem) { ordem.forEach((t, i) => { potes[t].x = (i - 2) * 1.3; potes[t].z = -0.35 + Math.abs(i - 2) * 0.12; }); },
        passar(dt, t, { chamar = [], aberto = null } = {}) {
            ORDEM.forEach((k, i) => {
                const p = potes[k], s = 1 - Math.exp(-dt * 5), G = p.grupo;
                const andando = Math.abs(G.position.x - p.x) > 0.05;
                G.position.x += (p.x - G.position.x) * s; G.position.z += (p.z - G.position.z) * s + (andando ? Math.sin(i * 2.4) * 0.03 : 0);
                p.pulo = Math.max(0, p.pulo - dt * 2.2);
                const chama = chamar.includes(k) ? Math.max(0, Math.sin(t * 2.4 - i * 0.7)) ** 8 * 0.1 : 0;
                G.position.y = chama + Math.sin(p.pulo * Math.PI) * 0.35 + (aberto === k ? 0.12 : 0); G.rotation.z = andando ? Math.sin(t * 22 + i) * 0.05 : 0;
                p.tampa += ((aberto === k ? 1 : 0) - p.tampa) * s; p.rolha.position.set(p.tampa * 0.35, p.tampa * 0.42, 0); p.rolha.rotation.z = -p.tampa * 0.7;
                p.rotulo.visible = p.etiquetado;
            });
        }
    };
}
