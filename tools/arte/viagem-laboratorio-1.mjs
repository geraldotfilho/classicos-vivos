// Prova de arte do laboratório 1 (A mesa das areias): a praia e o tio pintados em massinha, para comparar com o 3D em código.
// Nada foi gerado: espera a autorização do humano na sessão (AGENTS.md §2.7). Estilo e fichas vêm da Parte 1.
import parte1, { FICHA, CENA } from './viagem-classico-parte-1.mjs';

const DESTINO = 'tools/laboratorios/areias/img/';
const tio = (id, pose) => ({
    id: `tio-${id}`, destino: `${DESTINO}tio-${id}.webp`, refs: [FICHA + 'tio.webp', FICHA + 'tio-feliz.webp'], proporcao: '3:4', camada: true,
    prompt: `ONE single character: [TIO], EXACTLY the same puppet as in the reference images (same head, hair, mustache, coat, skin), full body from hair to boots, body turned three-quarters to the RIGHT. ${pose} Same size and same camera height as in the first reference image, feet at the same place near the bottom of the picture.`
});
const pedidos = [
    {
        id: 'praia-fundo', destino: `${DESTINO}praia-fundo.webp`, refs: [CENA + 'p7-praia.webp'], proporcao: '4:3',
        prompt: `SCENE, NO PEOPLE: the clay beach of the reference image, seen from the front and slightly above, as a miniature film set. Golden clay sand fills the LEFT half and the whole foreground, EMPTY and gently rippled; on the RIGHT, small rounded blue clay waves with thick white clay foam reach the sand along a diagonal shoreline. Two leaning clay coconut palms at the far left. A few small clay shells near the water. Big blue sky with two clay clouds. No boots, no hole, no hands, no people, no animals.`
    },
    {
        id: 'estudio-fundo', destino: `${DESTINO}estudio-fundo.webp`, refs: [CENA + 'p8-real.webp'], proporcao: '4:3',
        prompt: `SCENE, NO PEOPLE: the same study as in the reference image, seen from the front at desk height, softly OUT OF FOCUS like the background of a close-up photo: shelves with books, crystals and stones, a potted plant, warm lamp light on the left, window light on the right. The lower third is only the EMPTY wooden desk top, clear and clean: no box, no scale, no glass, no jars, no papers.`
    },
    tio('fala', 'He is explaining something with delight: mouth open under the mustache, one hand raised with an open palm, the other holding a small clay trowel at his side.'),
    tio('ouve', 'He is listening, mouth closed, eyebrows up, curious, leaning slightly forward, a small clay trowel at his side.'),
    tio('cava', 'He is bending down, knees flexed, scooping with a small clay trowel near his boots, looking at it with great interest.'),
    tio('pote', 'He proudly holds up a small corked glass jar filled with sand at the height of his face, looking at it with shining eyes.'),
    tio('espirro', 'He is in the middle of a huge comic sneeze: eyes shut, cheeks puffed, hair and mustache blown forward, both hands flying.')
];
export default { ...parte1, pedidos };
