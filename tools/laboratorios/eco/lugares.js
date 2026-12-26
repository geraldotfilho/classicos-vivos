// Onde cada coisa está nas pinturas (0 a 1, da esquerda e do alto), deitado (d) e em pé (p). Mudou a pintura? Confira aqui.
export const PINTURA = { d: 16 / 9, p: 3 / 4 };
export const CAVERNA = {
    d: { bocas: [[0.475, 0.363], [0.663, 0.311], [0.853, 0.412]], raio: 0.075, axel: [0.205, 0.86, 0.6], cristal: [0.578, 0.675], pingos: [0.339, 0.13], lanterna: [0.37, 0.754] },
    p: { bocas: [[0.299, 0.253], [0.657, 0.214], [0.736, 0.469]], raio: 0.118, axel: [0.285, 0.84, 0.42], cristal: [0.81, 0.72], pingos: [0.467, 0.1], lanterna: [0.521, 0.765] }
};
// O túnel visto de lado, de Axel até o fundo: uma curva que passa por estes pontos
export const TUNEL = {
    d: [[0.124, 0.478], [0.236, 0.516], [0.347, 0.471], [0.459, 0.513], [0.571, 0.591], [0.682, 0.565], [0.794, 0.554], [0.906, 0.609]],
    p: [[0.465, 0.136], [0.383, 0.233], [0.405, 0.33], [0.509, 0.426], [0.542, 0.523], [0.459, 0.62], [0.411, 0.717], [0.468, 0.813]]
};
