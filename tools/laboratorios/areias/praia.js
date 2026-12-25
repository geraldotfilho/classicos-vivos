// A praia pintada: a mesma promessa das maquetes de lugares.js, só que dentro da ilustração.
import { Pintura } from '../nucleo/pintura.js';

export function criarPraia(tx) {
    const p = new Pintura({ textura: tx.praia.fundo, fundura: tx.praia.fundura, mar: tx.praia.mar });
    p.camada(tx.praia.nuvem0, [0.2604, 0.0741, 0.4983, 0.2002], { d: 26, anda: 1.6, ordem: -9 });
    p.camada(tx.praia.nuvem1, [0.6623, 0.1262, 0.8993, 0.2674], { d: 24, anda: -1.3, ordem: -8 });
    p.camada(tx.praia.coqueiros, [0, 0.0938, 0.3342, 0.6574], { d: p.dist(0.1, 0.645), balanca: 0.16, ordem: -2 });
    let onda = 0, vel = 0;
    return {
        pintura: p,
        gesto(dx) { vel -= dx * 0.55; },
        passar(dt) { vel -= onda * 5 * dt; vel *= 1 - 1.7 * dt; onda = Math.max(-0.55, Math.min(1.15, onda + vel * dt)); p.u.uOnda.value = onda; }
    };
}
