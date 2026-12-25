// O palco comum dos laboratórios: desenha, enquadra em retrato e paisagem e baixa a qualidade sozinho no tablet fraco.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const NIVEIS = [{ dpr: 1.5, sombra: 1 }, { dpr: 1.2, sombra: 1 }, { dpr: 1, sombra: 2 }, { dpr: 0.85, sombra: 4 }, { dpr: 0.7, sombra: 0 }];

export class Palco {
    constructor(tela, { nivel = null } = {}) {
        this.tela = tela;
        this.r = new THREE.WebGLRenderer({ canvas: tela, antialias: true, stencil: true, powerPreference: 'high-performance' });
        this.r.autoClear = false;
        this.r.shadowMap.enabled = true;
        this.r.shadowMap.type = THREE.PCFShadowMap;
        this.r.shadowMap.autoUpdate = false;
        this.r.toneMapping = THREE.NeutralToneMapping;
        this.r.toneMappingExposure = 0.92;
        const pm = new THREE.PMREMGenerator(this.r);
        this.reflexo = pm.fromScene(new RoomEnvironment(), 0.04).texture;
        pm.dispose();

        this.cena = new THREE.Scene();
        this.cena.environment = this.reflexo; this.cena.environmentIntensity = 0.45;
        this.camera = new THREE.PerspectiveCamera(30, 1, 0.5, 90);
        this.sol = new THREE.DirectionalLight('#ffe9c4', 2.3);
        this.sol.position.set(-5, 9, 6);
        this.sol.castShadow = true;
        this.sol.shadow.mapSize.set(1024, 1024);
        Object.assign(this.sol.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 1, far: 26 });
        this.sol.shadow.radius = 4; this.sol.shadow.normalBias = 0.04; this.sol.shadow.bias = -0.0006;
        this.ceu = new THREE.HemisphereLight('#dfeaf5', '#8a6a4c', 0.5);
        this.cena.add(this.sol, this.sol.target, this.ceu);

        this.fixo = nivel !== null; this.nivel = nivel ?? 0;
        this.tregua = performance.now() + 3000; this.passes = []; this.tique = []; this.quadros = 0; this.tempos = []; this.qps = 0;
        this.agora = { alvo: new THREE.Vector3(), dir: new THREE.Vector3(0, 0.5, 1), d: 12, cx: 0.5, cy: 0.5 };
        this.meta = null; this.tremor = 0;
        this.medir();
        addEventListener('resize', () => this.medir());
        let antes = performance.now();
        const laco = (t) => {
            requestAnimationFrame(laco);
            if (document.hidden) { antes = t; return; }
            const ms = t - antes; antes = t;
            this.vigiar(ms);
            this.quadro(Math.min(0.05, ms / 1000), t / 1000);
        };
        requestAnimationFrame(laco);
    }
    medir() {
        this.w = this.tela.clientWidth || innerWidth; this.h = this.tela.clientHeight || innerHeight;
        this.r.setPixelRatio(Math.min(devicePixelRatio || 1, NIVEIS[this.nivel].dpr));
        this.r.setSize(this.w, this.h, false);
        this.camera.aspect = this.w / this.h;
        this.emPe = this.h > this.w;
        if (this.aoMedir) this.aoMedir();
        if (this.meta) this.enquadrar(this.meta, true);
    }
    respirar(ms = 1500) { this.tregua = performance.now() + ms; this.tempos.length = 0; }
    /* Se a média de 45 quadros passar de 27 ms, desce um degrau de nitidez; o último desliga as sombras. `respirar` ignora o engasgo de montar uma cena */
    vigiar(ms) {
        if (ms > 250) return;
        this.tempos.push(ms);
        if (this.tempos.length < 45) return;
        const media = this.tempos.reduce((a, b) => a + b) / this.tempos.length;
        this.tempos.length = 0; this.qps = Math.round(1000 / media);
        if (this.fixo || performance.now() < this.tregua) return;
        if (media > 27 && this.nivel < NIVEIS.length - 1) { this.folga = 0; if (this.subiu) this.teto = this.nivel + 1; this.subiu = false; this.nivel++; this.medir(); return; }
        // Com folga por uns 4 segundos, tenta um degrau acima; se engasgar, volta e não insiste mais nele
        this.folga = media < 19 ? (this.folga || 0) + 1 : 0;
        if (this.folga >= 5 && this.nivel > (this.teto || 0)) { this.folga = 0; this.subiu = true; this.nivel--; this.medir(); }
    }
    /* Enquadra `largura` × `altura` do mundo num pedaço da tela: centro (cx, cy) e fração (rw, rh) */
    enquadrar(m, ja = false) {
        this.meta = m;
        const v = typeof m === 'function' ? m(this) : m, t = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
        this.destino = {
            alvo: new THREE.Vector3(...v.alvo), dir: new THREE.Vector3(...v.dir).normalize(), cx: v.cx ?? 0.5, cy: v.cy ?? 0.5,
            d: Math.max(v.altura / 2 / (t * (v.rh ?? 1)), v.largura / 2 / (t * this.camera.aspect * (v.rw ?? 1)))
        };
        if (ja) { const a = this.agora, b = this.destino; a.alvo.copy(b.alvo); a.dir.copy(b.dir); a.d = b.d; a.cx = b.cx; a.cy = b.cy; }
    }
    quadro(dt, t) {
        this.quadros++;
        for (const f of this.tique) f(dt, t);
        const a = this.agora, b = this.destino;
        if (b) {
            const k = 1 - Math.exp(-dt * 4.2);
            a.alvo.lerp(b.alvo, k); a.dir.lerp(b.dir, k); a.d += (b.d - a.d) * k; a.cx += (b.cx - a.cx) * k; a.cy += (b.cy - a.cy) * k;
        }
        this.tremor = Math.max(0, this.tremor - dt * 1.6);
        const treme = this.tremor * 0.12, balanco = Math.sin(t * 0.35) * 0.012;
        this.camera.position.copy(a.alvo).addScaledVector(a.dir.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), balanco).normalize(), a.d);
        this.camera.position.x += Math.sin(t * 61) * treme; this.camera.position.y += Math.sin(t * 47) * treme;
        this.camera.lookAt(a.alvo);
        this.camera.setViewOffset(this.w, this.h, (0.5 - a.cx) * this.w, (0.5 - a.cy) * this.h, this.w, this.h);
        const s = NIVEIS[this.nivel].sombra;
        this.sol.castShadow = s > 0;
        if (s && this.quadros % s === 0) this.r.shadowMap.needsUpdate = true;
        this.r.setViewport(0, 0, this.w, this.h);
        this.r.setScissorTest(false);
        this.r.clear(true, true, true);
        if (this.pintura) this.pintura.desenhar(this.r, dt, t); else this.r.render(this.cena, this.camera);
        for (const p of this.passes) p(this.r, dt, t);
    }
    naTela(v) {
        const q = v.clone().project(this.camera);
        return [(q.x + 1) / 2 * this.w, (1 - q.y) / 2 * this.h];
    }
}
