// Laboratório 2 (A caixa que não abre): Axel em quatro poses e o tio escondendo algo. Autorizado pelo humano em 2026-12-25:
// 5 pinturas e 1 clipe, até US$ 0,70. Todas num lote só, com o mesmo enquadramento, para as caras se trocarem entre as poses.
import parte1, { FICHA } from './viagem-classico-parte-1.mjs';
const DESTINO = 'tools/laboratorios/caixa/pintura/';
const axel = (id, pose) => ({
    id: `axel-${id}`, destino: `${DESTINO}axel-${id}.webp`, refs: [FICHA + 'axel.webp'], proporcao: '3:4', camada: true,
    prompt: `ONE single character: [AXEL], EXACTLY the same puppet as in the reference image (same head, curls, eyes, skin, brick-red jacket, mustard scarf), full body from hair to boots, body turned three-quarters to the RIGHT. ${pose} Same size and same camera height as in the reference image, feet at the same place near the bottom of the picture. Empty hands, no objects.`
});
const pedidos = [
    axel('ouve', 'He stands still, arms relaxed at his sides, mouth closed, eyes wide open and curious.'),
    axel('fala', 'He is talking with excitement: mouth open, one hand raised with an open palm, the other arm relaxed at his side.'),
    axel('tapa', 'He covers BOTH his eyes completely with BOTH hands, elbows out, mouth closed in a small playful smile.'),
    axel('espanto', 'He is happily astonished: both arms thrown up, mouth wide open in a big laugh, eyes wide open.'),
    {
        id: 'tio-esconde', destino: `${DESTINO}tio-esconde.webp`, refs: [FICHA + 'tio.webp', FICHA + 'tio-feliz.webp'], proporcao: '3:4', camada: true,
        prompt: 'ONE single character: [TIO], EXACTLY the same puppet as in the reference images (same head, hair, mustache, coat, skin), full body from hair to boots, body turned three-quarters to the RIGHT. He hides something behind his back with BOTH arms, so that no hand and no object can be seen, looking sideways with a mischievous smile under the mustache, shoulders raised. Same size and same camera height as in the first reference image, feet at the same place near the bottom of the picture.'
    }
];
export default { ...parte1, pedidos };
