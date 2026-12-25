// O mundo da lupa: grãos gigantes com física de corpo rígido (Rapier). Só regras e física; o desenho fica em lupa.js,
// para dar para testar no Node (tools/laboratorios/areias/testar.mjs).
import { AREIAS } from './dados.js';
import { sorteio } from '../nucleo/massinha.js';

export const RAIO = 2.45;
const PASSO = 1 / 60;
const lim = (v, a, b) => Math.min(b, Math.max(a, v));

/* Cada gomo da concha gira em torno do bico dela; o centro de massa fica no meio do leque */
export const centroDoGomo = (k, r) => { const a = (k - 2) * 0.72; return { x: Math.sin(a) * 1.1 * r, z: (0.5 - Math.cos(a) * 0.61) * 1.8 * r }; };

export class Mundo {
    constructor(R) { this.R = R; this.graos = []; this.novo(); }
    novo() {
        const R = this.R;
        if (this.w) this.w.free();
        this.w = new R.World({ x: 0, y: -14, z: 0 });
        this.graos = []; this.sobra = 0; this.tempo = 0; this.ima = null; this.versao = (this.versao || 0) + 1;
        const chao = this.w.createRigidBody(R.RigidBodyDesc.fixed());
        this.w.createCollider(R.ColliderDesc.cuboid(6, 0.5, 6).setTranslation(0, -0.5, 0).setFriction(0.55), chao);
        for (let k = 0; k < 20; k++) {
            const a = k / 20 * Math.PI * 2;
            this.w.createCollider(R.ColliderDesc.cuboid(0.2, 4, 0.48).setTranslation(Math.cos(a) * (RAIO + 0.2), 4, Math.sin(a) * (RAIO + 0.2))
                .setRotation({ x: 0, y: Math.sin(-a / 2), z: 0, w: Math.cos(a / 2) }).setFriction(0.1), chao);
        }
        this.chao = chao;
    }
    muro(altura = 1.5) { this.w.createCollider(this.R.ColliderDesc.cuboid(0.05, altura, 3).setTranslation(0, altura, 0).setFriction(0.1), this.chao); }
    /* Morrinho da duna: um prisma baixo no meio */
    morrinho(alt = 0.55, meia = 0.75) {
        const v = []; for (const z of [-2.6, 2.6]) v.push(-meia, 0, z, meia, 0, z, 0, alt, z);
        this.w.createCollider(this.R.ColliderDesc.convexHull(new Float32Array(v)).setFriction(0.12), this.chao);
    }
    grao(g, x, y, z, rnd) {
        const R = this.R, q = [rnd() - 0.5, rnd() - 0.5, rnd() - 0.5, rnd() - 0.5], d = Math.hypot(...q) || 1;
        const b = this.w.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(x, y, z)
            .setRotation({ x: q[0] / d, y: q[1] / d, z: q[2] / d, w: q[3] / d }).setLinearDamping(0.35).setAngularDamping(0.9));
        let c;
        if (g.concha) { const o = centroDoGomo(g.concha, g.r); c = R.ColliderDesc.cuboid(g.r * 0.42, g.r * 0.21, g.r * 0.62).setTranslation(o.x, g.r * 0.17, o.z); }
        else if (g.peca === 'espinho') c = R.ColliderDesc.capsule(g.r * 0.72, g.r * 0.2);
        else if (g.peca === 'mica') c = R.ColliderDesc.cylinder(0.035, g.r * 0.85);
        else if (g.redondo > 0.5 || g.vaiRolar || g.peca === 'foram') c = R.ColliderDesc.ball(g.r * 0.96);
        else {   // cacos: uma casca de 8 pontas tortas
            const v = [];
            for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) v.push(sx * g.r * (0.5 + rnd() * 0.22), sy * g.r * (0.42 + rnd() * 0.2), sz * g.r * (0.5 + rnd() * 0.22));
            c = R.ColliderDesc.convexHull(new Float32Array(v));
        }
        this.w.createCollider(c.setFriction(0.5).setRestitution(0.12).setDensity(1), b);
        g.b = b; g.brasa ??= 0; g.m = b.mass() || 0.05;
        this.graos.push(g);
        return g;
    }
    /* Um grão de acompanhamento: concha, espinho, mica, quartzo do rio, olivina... */
    extra(tipo, e, k, x, y, z, rnd, lado = 0) {
        return this.grao({ tipo, extra: true, peca: e.peca, concha: e.peca === 'concha' ? 1 + k % 3 : 0, r: e.r[0] + rnd() * (e.r[1] - e.r[0]), redondo: 0, fosco: e.fosco || 0, vidro: e.vidro || 0, cor: e.cores[k % e.cores.length], ferro: !!e.ferro, lado }, x, y, z, rnd);
    }
    comum(tipo, k, rnd, mais = {}) {
        const a = AREIAS[tipo], u = rnd();
        return { tipo, r: a.r[0] + (a.r[1] - a.r[0]) * (tipo === 'rio' ? u * u : u), redondo: a.redondo, fosco: a.fosco, vidro: a.vidro, ferrugem: rnd() < (a.ferrugem || 0) ? 1 : 0, cor: a.cores[Math.floor(rnd() * a.cores.length)], furado: (k * 0.618) % 1 < (a.furado || 0), ferro: k < Math.round(a.n * a.ferro), ...mais };
    }
    /* Despeja uma areia já pronta (como sai do pote). lado: -1 esquerda, 1 direita, 0 tudo */
    despejar(tipo, { semente = 1, lado = 0, n = null } = {}) {
        const a = AREIAS[tipo], rnd = sorteio(semente * 97 + tipo.length), total = n ?? a.n, parte = total / a.n;
        for (let k = 0; k < total; k++) {
            const ang = rnd() * 6.283, d = Math.sqrt(rnd()) * (lado ? 0.75 : 1.7);
            this.grao(this.comum(tipo, k, rnd, { lado, ferro: k < Math.round(total * a.ferro) }), Math.cos(ang) * d + lado * 1.15, 1.2 + k * 0.045 * (total > 60 ? 0.6 : 1), Math.sin(ang) * d * (lado ? 1.7 : 1), rnd);
        }
        let q = 0;
        for (const e of a.extras) for (let k = 0; k < Math.ceil(e.n * (lado ? Math.min(1, parte * 1.1) : 1)); k++) e.peca === 'mica' && !lado
            ? this.extra(tipo, e, k, Math.cos(k * 1.05 + 0.4) * 1.75, 3.4, Math.sin(k * 1.05 + 0.4) * 1.75, rnd)
            : this.extra(tipo, e, k, (rnd() - 0.5) * (lado ? 1.2 : 2.8) + lado * 1.15, 2.4 + q++ * 0.14, (rnd() - 0.5) * 2.8, rnd, lado);
    }
    /* Empurrão com o dedo (perto dele) ou da natureza (em todos). `leve`: quanto menor o grão, mais o vento o leva */
    empurrar(dx, dz, { x = null, z = null, alcance = 1, leve = false, sobe = 0 } = {}) {
        for (const g of this.graos) {
            const p = g.b.translation();
            let k = 1;
            if (x !== null) { const d = Math.hypot(p.x - x, p.z - z); if (d > alcance) continue; k = 1 - d / alcance * 0.6; }
            if (leve) k *= Math.min(1.25, (0.17 / g.r) ** 2.2);
            const v = g.b.linvel(), giro = 1 / (g.r + 0.12);
            g.b.setLinvel({ x: lim(v.x + dx * k, -5.5, 5.5), y: lim(v.y + sobe * k, -8, 3.6), z: lim(v.z + dz * k, -5.5, 5.5) }, true);
            const w = g.b.angvel();
            g.b.setAngvel({ x: lim(w.x + dz * k * giro, -14, 14), y: w.y, z: lim(w.z - dx * k * giro, -14, 14) }, true);
        }
    }
    porIma(x, z) {
        const R = this.R;
        if (!this.ima) {
            const b = this.w.createRigidBody(R.RigidBodyDesc.kinematicPositionBased().setTranslation(x, 1.05, z));
            for (const s of [-1, 1]) this.w.createCollider(R.ColliderDesc.cuboid(0.17, 0.12, 0.3).setTranslation(s * 0.42, 0, 0.3), b);
            this.ima = { b, x, z };
        }
        const d = Math.hypot(x, z), k = d > RAIO - 0.55 ? (RAIO - 0.55) / d : 1;
        this.ima.x = x * k; this.ima.z = z * k;
    }
    tirarIma() { if (this.ima) { this.w.removeRigidBody(this.ima.b); this.ima = null; for (const g of this.graos) { g.preso = false; g.b.resetForces(true); g.b.wakeUp(); } } }
    presos(lado = null) { return this.graos.filter(g => g.preso && (lado === null || g.lado === lado)).length; }
    passar(dt) {
        this.sobra = Math.min(this.sobra + dt, PASSO * 3);
        while (this.sobra >= PASSO) { this.sobra -= PASSO; this.umPasso(); }
    }
    umPasso() {
        this.tempo += PASSO;
        if (this.ima) {
            const p = this.ima.b.translation(), k = 0.22, nx = p.x + (this.ima.x - p.x) * k, nz = p.z + (this.ima.z - p.z) * k;
            this.ima.b.setNextKinematicTranslation({ x: nx, y: 1.05, z: nz });
            for (const g of this.graos) {
                if (!g.ferro) continue;
                const q = g.b.translation();
                let m = null;
                for (const s of [-1, 1]) {
                    const v = { x: nx + s * 0.42 - q.x, y: 1.05 - q.y, z: nz + 0.02 - q.z }, d = Math.hypot(v.x, v.y, v.z);
                    if (!m || d < m.d) m = { ...v, d };
                }
                g.b.resetForces(false);
                g.preso = m.d < 0.62;
                if (m.d > 2) continue;
                // A força cai com a distância: longe, o grão nem se mexe; perto, vence o peso e pula
                const f = Math.min(90, 24 / (m.d * m.d + 0.12)) * g.m / m.d;
                g.b.addForce({ x: m.x * f, y: m.y * f, z: m.z * f }, true);
            }
        }
        for (const g of this.graos) {
            if (g.brasa > 0) g.brasa = Math.max(0, g.brasa - PASSO / 1.8);
            const p = g.b.worldCom();
            if (p.y < -1 || Math.hypot(p.x, p.z) > RAIO + 0.6) { g.b.setTranslation({ x: p.x * 0.4, y: 1.2, z: p.z * 0.4 }, true); g.b.setLinvel({ x: 0, y: 0, z: 0 }, true); }
        }
        this.w.step();
    }
}

/* As viagens: em cada uma, a criança é a força da natureza. `gesto` recebe o arrasto em unidades da lupa. */
export const VIAGENS = {
    praia: {
        iniciar(m) {
            const a = AREIAS.praia, rnd = sorteio(11);
            for (let k = 0; k < a.n; k++) m.grao(m.comum('praia', k, rnd, { redondo: 0.02, vaiRolar: true, fosco: 0.6, vidro: 0.2 }),
                (rnd() - 0.5) * 3.2, 0.8 + k * 0.07, (rnd() - 0.5) * 3.2, rnd);
            for (let k = 0; k < 2; k++) m.extra('praia', a.extras[1], k, k ? 1.2 : -1.2, 2 + k, 0.2, rnd);
            this.juntas = [];
            for (const [x, z] of [[-0.9, 0.7], [1, -0.7]]) {   // duas conchas inteiras: três gomos presos, que a onda solta
                const g = [1, 2, 3].map((c) => m.grao({ tipo: 'praia', r: 0.5, concha: c, redondo: 0.5, fosco: 0.2, cor: x < 0 ? '#f4e7dc' : '#eec9b8', ferro: false }, x, 1.6, z, () => 0.5 + 1e-4 * c));
                for (const o of g) o.b.setRotation({ x: 0, y: 0, z: 0, w: 1 }, true);
                for (const [i, o] of [[g[1], g[0]], [g[1], g[2]], [g[0], g[2]]]) { const j = m.w.createImpulseJoint(m.R.JointData.fixed({ x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 0, w: 1 }, { x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 0, w: 1 }), i.b, o.b, true); j.setContactsEnabled(false); this.juntas.push(j); }
            }
            this.p = 0;
        },
        gesto(m, dx, dz) {
            m.empurrar(dx * 1.5, dz * 0.7, { sobe: Math.abs(dx) * 0.35 });
            this.p = Math.min(1, this.p + Math.hypot(dx, dz) / 26);
            if (this.p > 0.45 && this.juntas.length) { for (const j of this.juntas) m.w.removeImpulseJoint(j, true); this.juntas = []; }
            const a = AREIAS.praia;
            for (const g of m.graos) if (!g.extra && !g.concha) { g.redondo = a.redondo * this.p; g.fosco = 0.6 * (1 - this.p); g.vidro = 0.2 + (a.vidro - 0.2) * this.p; } else if (g.concha) g.r = 0.5 - 0.08 * this.p;
        },
        progresso() { return this.p; }
    },
    duna: {
        iniciar(m) {
            m.morrinho();
            const rnd = sorteio(5), a = AREIAS.duna;
            for (let k = 0; k < 46; k++) m.grao(m.comum('duna', k, rnd), -1.5 + (rnd() - 0.5) * 0.9, 0.5 + k * 0.05, (rnd() - 0.5) * 2.4, rnd);
            for (let k = 0; k < 9; k++) m.grao(m.comum('duna', k, rnd, { grande: true, r: 0.36 + rnd() * 0.1 }), -1.5 + (rnd() - 0.5) * 0.8, 1 + k * 0.35, (rnd() - 0.5) * 2.4, rnd);
        },
        gesto(m, dx, dz) { const f = Math.max(0, dx); m.empurrar(f * 1.7, dz * 0.15, { leve: true, sobe: f * 1.5 }); },
        progresso(m) { const p = m.graos.filter(g => !g.grande); return Math.min(1, p.filter(g => g.b.translation().x > 0.1).length / (p.length * 0.7)); }
    },
    deserto: {
        iniciar(m) {
            const a = AREIAS.deserto, rnd = sorteio(23);
            for (let k = 0; k < a.n; k++) m.grao(m.comum('deserto', k, rnd, { redondo: 0.1, vaiRolar: true, fosco: 0, vidro: 0.8, cor: AREIAS.praia.cores[k % 4], corFim: a.cores[k % 3] }),
                (rnd() - 0.5) * 3.2, 0.8 + k * 0.07, (rnd() - 0.5) * 3.2, rnd);
            this.p = 0;
        },
        gesto(m, dx, dz) {
            m.empurrar(dx * 2, dz * 2, { sobe: Math.hypot(dx, dz) * 0.8 });
            this.p = Math.min(1, this.p + Math.hypot(dx, dz) / 28);
            for (const g of m.graos) { g.redondo = 0.1 + 0.9 * this.p; g.fosco = this.p; g.vidro = 0.8 * (1 - this.p); g.tinge = this.p; }
        },
        progresso() { return this.p; }
    },
    rio: {
        iniciar(m) {
            this.rnd = sorteio(31); this.k = 0; this.p = 0;
            const a = AREIAS.rio;   // fila de chegada: as rochas escuras com os outros minerais espalhados no meio
            this.fila = Array.from({ length: a.n }, (_, k) => ({ k, o: k + 0.5 }));
            let q = 0; for (const e of a.extras) for (let k = 0; k < e.n; k++) this.fila.push({ e, k, o: (q++ * 0.618 % 1) * a.n });
            this.fila.sort((x, y) => x.o - y.o);
            for (let i = 0; i < 8; i++) this.chega(m);
        },
        chega(m) {
            const f = this.fila[this.k++], r = this.rnd, x = -1.6 + r() * 0.5, y = 1.2 + r(), z = (r() - 0.5) * 1.8;
            (f.e ? m.extra('rio', f.e, f.k, x, y, z, r) : m.grao(m.comum('rio', f.k, r), x, y, z, r)).b.setLinvel({ x: 3, y: 0, z: 0 }, true);
        },
        gesto(m, dx, dz) {
            m.empurrar(dx * 0.9, dz * 0.9, { sobe: Math.abs(dx) * 0.15 });
            this.p = Math.min(1, this.p + Math.hypot(dx, dz) / 22);
            while (this.k < Math.floor(8 + this.p * (this.fila.length - 8))) this.chega(m);
        },
        progresso() { return this.p; }
    },
    vulcao: {
        iniciar() { this.gotas = 0; this.caindo = []; this.rnd = sorteio(41); this.pico = 0; },
        toque(m) {
            if (this.gotas >= 3) return false;
            this.gotas++;
            this.caindo.push({ x: (this.rnd() - 0.5) * 1.6, z: (this.rnd() - 0.5) * 1.6, y: 7, v: 0 });
            return true;
        },
        /* A bola de lava cai; ao tocar a água, estala em cacos ainda em brasa */
        passar(m, dt) {
            const caiu = [];
            this.caindo = this.caindo.filter((c) => {
                c.v += 14 * dt; c.y -= c.v * dt;
                if (c.y > 0.6) return true;
                const a = AREIAS.vulcao;
                for (let k = 0; k < 15; k++) {
                    const ang = this.rnd() * 6.283;
                    const e = k > 13 ? a.extras[1] : k > 12 ? a.extras[0] : null;   // um caco de vidro cor de mel e uma olivina por gota
                    (e ? m.extra('vulcao', e, 0, c.x + Math.cos(ang) * 0.35, 0.7, c.z + Math.sin(ang) * 0.35, this.rnd)
                        : m.grao(m.comum('vulcao', k, this.rnd, { ferro: k < 7, furado: k % 2 === 0, brasa: 1 }), c.x + Math.cos(ang) * 0.35, 0.5 + this.rnd() * 0.5, c.z + Math.sin(ang) * 0.35, this.rnd))
                        .b.setLinvel({ x: Math.cos(ang) * 3.2, y: 2 + this.rnd() * 2.5, z: Math.sin(ang) * 3.2 }, true);
                }
                caiu.push(c);
                return false;
            });
            return caiu;
        },
        progresso(m) { this.pico = Math.max(this.pico, m.presos()); return Math.min(1, this.pico / 6); }
    }
};
