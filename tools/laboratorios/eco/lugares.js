// Onde cada coisa está nas pinturas (0 a 1, da esquerda e do alto), deitado (d) e em pé (p). Mudou a pintura? Confira aqui.
export const PINTURA = { d: 16 / 9, p: 3 / 4 };
export const CAVERNA = {
    d: { bocas: [[0.47, 0.36], [0.66, 0.31], [0.85, 0.41]], raio: 0.078, axel: [0.2, 0.84, 0.56], cristal: [0.57, 0.7], pingos: [0.34, 0.14], lanterna: [0.37, 0.77] },
    p: { bocas: [[0.29, 0.25], [0.66, 0.21], [0.73, 0.47]], raio: 0.13, axel: [0.27, 0.78, 0.36], cristal: [0.8, 0.72], pingos: [0.47, 0.11], lanterna: [0.52, 0.74] }
};
// O túnel visto de lado, de Axel até o fundo: uma curva que passa por estes pontos
export const TUNEL = {
    d: [[0.125, 0.47], [0.2, 0.53], [0.33, 0.47], [0.47, 0.52], [0.6, 0.6], [0.74, 0.54], [0.91, 0.61]],
    p: [[0.47, 0.15], [0.37, 0.25], [0.43, 0.36], [0.55, 0.46], [0.51, 0.58], [0.4, 0.68], [0.47, 0.8]]
};
