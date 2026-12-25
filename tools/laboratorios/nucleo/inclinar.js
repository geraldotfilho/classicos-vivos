// Inclinar o aparelho para mover coisas no jogo. O que conta é a parte da gravidade que puxa para o lado da tela: é ela que faria
// um objeto escorregar ali, e vale para o tablet deitado no colo, em pé ou de lado. Sem tela (`Nivel`), testado no Node.
const G2R = Math.PI / 180, lim = (v, a, b) => Math.min(b, Math.max(a, v));
const MORTO = 3.5 * G2R, GANHO = 2, MAXIMO = 30 * G2R;   // até 3,5 graus é tremor; com ~18 graus a caixa chega ao máximo

export class Nivel {
    constructor() { this.zerar(); }
    /* O jeito de segurar agora passa a ser o "reto" */
    zerar() { this.zero = null; this.antes = null; this.calmo = 0; }
    /* beta e gamma em graus (deviceorientation), giro da tela (screen.orientation.angle) e tempo em segundos */
    ler(beta, gamma, tela, t) {
        const b = beta * G2R, g = gamma * G2R, a = tela * G2R, x = Math.cos(b) * Math.sin(g), y = -Math.sin(b);
        const lado = Math.asin(lim(x * Math.cos(a) - y * Math.sin(a), -1, 1));
        if (this.zero === null || tela !== this.tela) { this.zero = lado; this.tela = tela; this.antes = null; this.calmo = 0; }
        // Parado e quase reto por mais de 2 segundos: a criança mudou o jeito de segurar, e o zero vai atrás
        const dt = this.antes ? lim(t - this.antes.t, 0, 0.1) : 0, veloz = dt ? Math.abs(lado - this.antes.lado) / dt : 0; this.antes = { lado, t };
        this.calmo = veloz < 4 * G2R && Math.abs(lado - this.zero) < 8 * G2R ? this.calmo + dt : 0;
        if (this.calmo > 2) this.zero += (lado - this.zero) * (1 - Math.exp(-dt * 2));
        const d = lado - this.zero, f = Math.max(0, Math.abs(d) - MORTO) * GANHO;
        return Math.sign(d) * Math.min(MAXIMO, f) || 0;
    }
}

const giroDaTela = () => screen.orientation?.angle ?? ((window.orientation || 0) + 360) % 360;
const valeu = (e) => e.beta !== null && e.gamma !== null, pedeLicenca = () => typeof DeviceOrientationEvent.requestPermission === 'function';
let visto = false;   // já chegou uma leitura de verdade
/* O sensor de verdade. `existe(aviso)` chama quando há sensor, ou quando só dá para saber pedindo licença (iPad, Chrome novo);
   `ligar()` tem de vir de um toque, e diz se deu certo: sem licença, ou sem leitura em 1,5 segundo, o jogo segue no dedo */
export const Sensor = {
    nivel: new Nivel(), ligado: false, alvo: 0,
    existe(aviso) {
        if (!('DeviceOrientationEvent' in window)) return;
        const ve = (e) => { if (!valeu(e)) return; removeEventListener('deviceorientation', ve); visto = true; aviso(); };
        addEventListener('deviceorientation', ve);
        if (pedeLicenca() && navigator.maxTouchPoints > 0) aviso();
    },
    async ligar() {
        if (!visto && pedeLicenca()) try { if (await DeviceOrientationEvent.requestPermission() !== 'granted') return false; } catch { return false; }
        this.nivel.zerar(); this.alvo = 0; this.ligado = true; addEventListener('deviceorientation', ler);
        for (let k = 0; k < 15 && !visto; k++) await new Promise(r => setTimeout(r, 100));
        if (!visto) this.desligar(); return visto;
    },
    desligar() { this.ligado = false; this.alvo = 0; removeEventListener('deviceorientation', ler); }
};
function ler(e) { if (!valeu(e)) return; visto = true; Sensor.alvo = Sensor.nivel.ler(e.beta, e.gamma, giroDaTela(), e.timeStamp / 1000); }
