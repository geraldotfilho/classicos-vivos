// As cinco viagens: pinturas vivas (Nano Banana 3; tools/arte/viagem-laboratorio-1.mjs). Cada lugar diz onde o tio pisa,
// para onde aponta a mãozinha e o que o gesto da criança mexe. As texturas entram ao chegar e saem ao partir.
import * as THREE from 'three';
import { Pintura, lerPixels } from '../nucleo/pintura.js';
import { massa, F } from '../nucleo/massinha.js';

const mix = (a, b, t) => a + (b - a) * t, lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const PASTA = './pintura/';
const FICHAS = {
    praia: { agua: 'mar', mapa: true, tio: [0.415, 0.745, 0.55], nuvens: true, coqueiros: true },
    duna: { agua: 'mar', azul: 'planta', mapa: true, horizonte: 0.548, tio: [0.2, 0.75, 0.55], nuvens: true },
    deserto: { tio: [0.16, 0.75, 0.55] },
    rio: { agua: 'rio', azul: 'planta', mapa: true, tio: [0.19, 0.745, 0.55], nuvens: true },
    vulcao: { agua: 'mar', azul: 'brilho', mapa: true, horizonte: 0.597, tio: [0.14, 0.75, 0.55], luz: '#e4e6ec' }
};
export const textura = (n, cor = true) => new THREE.TextureLoader().loadAsync(PASTA + n).then(t => { if (cor) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; });

/* Adianta o download das próximas viagens, sem ocupar a memória da placa de vídeo */
export const adiantar = (nomes) => nomes.forEach(n => [`${n}-fundo.webp`, `${n}-relevo.png`, ...(FICHAS[n].mapa ? [`${n}-mapa.png`] : [])].forEach(f => fetch(PASTA + f).catch(() => {})));

/* Grãozinhos soltos no ar da pintura */
function graos(p, n, cor, r, forma = [1, 1, 1]) {
    const m = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(r, 1), new THREE.MeshBasicMaterial({ color: cor, toneMapped: false }), n), M = new THREE.Matrix4();
    m.frustumCulled = false; m.renderOrder = 5; p.cena.add(m);
    return { v: Array.from({ length: n }, () => ({ t: 9 })), por(k, q, s = 1) { M.makeScale(s * forma[0], s * forma[1], s * forma[2]); if (q) M.setPosition(q); m.setMatrixAt(k, M); }, pronto() { m.instanceMatrix.needsUpdate = true; } };
}

const VIDA = {
    praia(p) {
        let onda = 0, vel = 0;
        return { gesto(dx) { vel -= dx * 0.55; }, passar(dt) { vel -= onda * 5 * dt; vel *= 1 - 1.7 * dt; onda = lim(onda + vel * dt, -0.55, 1.15); p.u.uOnda.value = onda; } };
    },
    duna(p) {   // o vento empurra a areia ladeira acima; na crista, ela pula e cai do outro lado
        const g = graos(p, 150, '#f3dcae', 0.02); let vento = 0.12;
        return {
            gesto(dx) { vento = Math.min(1.7, vento + Math.max(0, dx) * 0.8); },
            passar(dt) {
                vento += (0.12 - vento) * dt * 1.3; p.u.uVento.value = vento;
                g.v.forEach((q, k) => {
                    q.t += dt * (q.v || 1) * (0.35 + vento * 0.55);
                    if (q.t > 1.02 && Math.random() < vento * 0.10) Object.assign(q, { t: 0, s: Math.random(), v: 0.7 + Math.random() * 0.8, a: Math.random() });
                    if (q.t > 1) return g.por(k, null, 0);
                    const s = q.s, x0 = 0.09 + s * 0.08, y0 = 0.47 + s * 0.17, xc = 0.445 - 0.115 * s, yc = 0.385 + 0.23 * s, a = Math.min(1, q.t / 0.62), b = Math.max(0, (q.t - 0.62) / 0.38);
                    const u = mix(x0, xc, a) + b * (0.13 + q.a * 0.09), v = mix(y0, yc, a ** 0.85) + b * (0.13 * b + 0.02) - Math.sin(b * Math.PI) * 0.035 - Math.abs(Math.sin(a * 11 + k)) * 0.010 * (1 - b);
                    g.por(k, p.ponto(u, v, p.dist(mix(x0, xc, a), mix(y0, yc, a ** 0.85) + 0.012) * 0.985), 0.6 + q.a * 0.7);
                });
                g.pronto();
            }
        };
    },
    deserto(p) {   // a areia anda aos pulos, rente ao chão, para onde o dedo soprar
        const g = graos(p, 170, '#f6d49a', 0.02); let vento = 0;
        return {
            gesto(dx) { vento = lim(vento + dx * 0.8, -1.8, 1.8); },
            passar(dt) {
                vento *= 1 - 1.1 * dt; const lado = vento < 0 ? -1 : 1;
                g.v.forEach((q, k) => {
                    q.t += dt * (q.v || 1) * (0.25 + Math.abs(vento) * 0.45);
                    if (q.t > 1 && Math.random() < 0.012 + Math.abs(vento) * 0.12) Object.assign(q, { t: 0, lado, chao: 0.60 + Math.random() ** 1.4 * 0.36, v: 0.6 + Math.random() * 0.8, a: Math.random(), de: Math.random() * 0.5 });
                    if (q.t > 1) return g.por(k, null, 0);
                    const u = q.lado > 0 ? q.de + q.t * 0.6 : 1 - q.de - q.t * 0.6;
                    g.por(k, p.ponto(u, q.chao - Math.abs(Math.sin(q.t * 9 + q.a * 6)) * (0.015 + 0.05 * q.a) * (0.4 + Math.min(1, Math.abs(vento))), p.dist(u, q.chao) * 0.99), 0.5 + q.a * 0.8);
                });
                g.pronto();
            }
        };
    },
    rio(p, { leito, agua }) {   // a pintura escorre; a espuma desce com ela e desvia das pedras
        const g = graos(p, 46, '#f1f7f4', 0.03, [1.9, 0.5, 1]); let corre = 0.35, fase = 0;
        const em = (s) => { const x = lim(s, 0, 0.999) * (leito.length - 1), i = x | 0, f = x - i, a = leito[i], b = leito[Math.min(leito.length - 1, i + 1)]; return [mix(a[0], b[0], f), mix(a[1], b[1], f), mix(a[2], b[2], f)]; };
        g.v.forEach((q) => Object.assign(q, { t: Math.random(), l: Math.random() - 0.5, a: Math.random() }));
        return {
            gesto(dx, dz = 0) { corre = Math.min(2.6, corre + Math.hypot(dx, dz) * 0.7); },
            passar(dt) {
                corre += (0.35 - corre) * dt * 0.9; fase += dt * corre * 0.62; p.u.uFase.value = fase; p.u.uVento.value = 0.1;
                g.v.forEach((q, k) => {
                    q.t += dt * corre * (0.10 + 0.10 * q.t); if (q.t > 1) Object.assign(q, { t: 0.08, l: Math.random() - 0.5 });
                    const [x, y, l] = em(q.t), u = x + q.l * l * 0.72, molhada = agua(u, y) > 0.55;
                    q.some = mix(q.some ?? 0, molhada ? 1 : 0, 1 - Math.exp(-dt * 12));
                    g.por(k, p.ponto(u, y, p.dist(u, y) * 0.992), q.some * (0.5 + q.a * 0.7));
                });
                g.pronto();
            }
        };
    },
    vulcao(p) {   // fumaça, gotas de lava e vapor em massinha 3D, dentro da pintura
        const BOCA = [0.343, 0.212], MAR = [0.605, 0.605], db = p.dist(0.343, 0.36), dm = p.dist(...MAR) * 0.98, N = 34;
        const luz = new THREE.DirectionalLight('#fff1dc', 2.6); luz.position.set(-5, 7, 9); const ceu = new THREE.HemisphereLight('#f2f6fb', '#a39a98', 2.6), braseiro = new THREE.PointLight('#ff6a22', 0, 8, 1.2);
        braseiro.position.copy(p.ponto(BOCA[0], BOCA[1] - 0.03, db)); p.cena.add(luz, ceu, braseiro);
        const fumo = new THREE.InstancedMesh(F.bola(0.3, 14), massa({ vertexColors: false, color: '#dcdad8', envMapIntensity: 0 }), N), M = new THREE.Matrix4(); fumo.frustumCulled = false; fumo.renderOrder = 6; p.cena.add(fumo);
        const f = Array.from({ length: N }, (_, k) => ({ t: k / N, a: k * 2.4, onde: 0 })), quente = massa({ vertexColors: false, color: '#ff8a2e', emissive: '#d63a06', emissiveIntensity: 0.55, roughness: 0.5, envMapIntensity: 0 });
        const gotas = [0, 1, 2].map(() => { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(0.24, 3), quente); b.visible = false; b.renderOrder = 7; b.t = 2; p.cena.add(b); return b; });
        const pb = p.ponto(...BOCA, db), pm = p.ponto(...MAR, dm); let forca = 0;
        return {
            alvo: [0.343, 0.40],
            gesto() {},
            toque() { const b = gotas.find(q => !q.visible) || gotas[0]; b.visible = true; b.t = 0; b.d = (Math.random() - 0.3) * 0.9; forca = 1; },
            passar(dt, t) {
                forca *= 1 - 0.9 * dt; p.u.uBrilho.value = forca * 1.3; braseiro.intensity = 1.2 + Math.sin(t * 3) * 0.4 + forca * 12;
                for (const b of gotas) if (b.visible) {
                    b.t += dt / 1.05; const u = Math.min(1, b.t); b.position.lerpVectors(pb, pm, u); b.position.x += b.d * u; b.position.y += Math.sin(u * Math.PI) * 1.5; b.rotation.x += dt * 6;
                    if (u >= 1) { b.visible = false; for (let k = 0; k < 10; k++) Object.assign(f[(k * 3 + 1) % N], { t: Math.random() * 0.12, onde: 1, x: b.d + (Math.random() - 0.5) * 0.5 }); }
                }
                f.forEach((q, k) => {
                    q.t += dt * (q.onde ? 0.5 : 0.17 + forca * 0.12); if (q.t > 1) Object.assign(q, { t: 0, onde: 0, a: Math.random() * 6.3 });
                    const s = (q.onde ? 0.5 : 0.65) * (0.5 + q.t * 1.7) * Math.min(1, q.t * 8) * (1 - q.t ** 2.5) * (1 + forca * 0.5), o = q.onde ? pm : pb;
                    M.makeScale(s, s * 0.92, s).setPosition(o.x + (q.onde ? q.x : 0) + Math.cos(q.a) * q.t * 0.45 + q.t * q.t * 0.9, o.y + q.t * (q.onde ? 1.2 : 2.3), o.z + Math.sin(q.a) * 0.3); fumo.setMatrixAt(k, M);
                });
                fumo.instanceMatrix.needsUpdate = true;
            }
        };
    }
};

export async function abrirLugar(nome) {
    const f = FICHAS[nome], [fundo, fundura, mapa, agua, leito, nuvem0, nuvem1, coqueiros] = await Promise.all([
        textura(`${nome}-fundo.webp`), lerPixels(`${PASTA}${nome}-relevo.png`), f.mapa ? textura(`${nome}-mapa.png`, false) : null,
        nome === 'rio' ? lerPixels(`${PASTA}rio-mapa.png`) : null, nome === 'rio' ? fetch(`${PASTA}rio-leito.json`).then(r => r.json()) : null,
        f.nuvens ? textura('praia-nuvem0.webp') : null, f.nuvens ? textura('praia-nuvem1.webp') : null, f.coqueiros ? textura('praia-coqueiros.webp') : null
    ]);
    const p = new Pintura({ textura: fundo, fundura, mapa, agua: f.agua, azul: f.azul, horizonte: f.horizonte });
    // As nuvens recortadas da praia servem a todo céu; atrás das montanhas, passam mais longe
    const alto = nome === 'praia' ? 0 : -0.035, esq = nome === 'rio' ? 0.12 : 0;
    if (nuvem0) p.camada(nuvem0, [0.2604 + esq, 0.0741 + alto, 0.4983 + esq, 0.2002 + alto], { d: 26, anda: 1.6, ordem: -9 });
    if (nuvem1) p.camada(nuvem1, [0.6623, 0.1262 + alto, 0.8993, 0.2674 + alto], { d: 24, anda: -1.3, ordem: -8 });
    if (coqueiros) p.camada(coqueiros, [0, 0.0938, 0.3342, 0.6574], { d: p.dist(0.1, 0.645), balanca: 0.16, ordem: -2 });
    const vida = VIDA[nome](p, { leito, agua: agua && ((u, v) => agua(u, v, 0)) });
    return {
        pintura: p, tio: f.tio, luz: f.luz || '#ffffff', alvo: null, toque() {}, ...vida,
        soltar() {
            for (const t of [fundo, mapa, nuvem0, nuvem1, coqueiros]) if (t) t.dispose();
            p.cena.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.isInstancedMesh) o.dispose(); if (o.material) o.material.dispose(); });
        }
    };
}
