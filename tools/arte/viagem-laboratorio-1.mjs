// Prova de arte do laboratório 1 (A mesa das areias): a praia e o tio pintados em massinha, para comparar com o 3D em código.
// Autorizado pelo humano em 2026-12-25: até US$ 1 por laboratório (contando tudo). Estilo e fichas vêm da Parte 1.
// Composição dos lugares: a lupa cobre o terço da direita (paisagem) ou o pé (retrato); o assunto fica no centro-esquerda, e o tio, à esquerda.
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
const lugar = (id, texto) => ({
    id: `${id}-fundo`, destino: `${DESTINO}${id}-fundo.webp`, refs: ['.cache-arte/viagem-laboratorio-1/praia-fundo.png'], proporcao: '4:3',
    prompt: `SCENE, NO PEOPLE: a NEW miniature film set, made by the same hands as the beach in the reference image (same clay, same light, same sky texture, same camera height and horizon line at about 40% from the top). Do NOT draw the beach, the palms or the waves of the reference. ${texto} The sky is plain clay sky with NO clouds. The foreground at the LEFT is flat, open, EMPTY ground where a puppet could stand. The right third of the picture is simple and calm. No hands, no people, no animals, no footprints.`
});
pedidos.push(
    lugar('duna', 'A coastal SAND DUNE: in the CENTER of the picture (a little left of the middle) rises one tall elegant pale golden sand dune with a sharp curved crest, smooth on the windy left side and steep and shaded on the right side, with fine wind ripples. A few tufts of long green-gold beach grass at the far left and at the foot of the dune. Behind, far away, a thin strip of blue sea on the horizon.'),
    lugar('deserto', 'A vast DESERT in warm late-morning light: golden-orange sand with long wavy wind ripples, and in the CENTER of the picture (a little left of the middle), at middle distance, one big natural reddish ROCK ARCH worn round by the wind, with two smaller rounded rocks beside it. Low dunes on the horizon. Warm pale peach-blue sky with one simple round clay sun high at the left. No plants, no water.'),
    lugar('rio', 'A MOUNTAIN STREAM: tall grey rocky mountains with a little snow stand close behind; from their foot a clear blue-green stream comes toward the viewer, winding down the CENTER of the picture and leaving at the bottom right of the center, about as wide as a quarter of the picture in the foreground, with small white clay ripples around angular grey, brown and pinkish stones of many sizes. Grassy green clay banks; three round-topped clay trees at the left, far behind. The left bank in the foreground is flat gravel and grass.'),
    lugar('vulcao', 'A VOLCANO BY THE SEA: in the CENTER of the picture (a little left of the middle), at middle distance, one steep dark-grey cone-shaped volcano with a snowy top and an open crater glowing soft orange inside, its whole outline clearly visible against the pale cold sky, the crater at about 18% from the top of the picture. No smoke, no lava flowing. On the right, dark blue clay sea with small white foam touches a black shore. The foreground at the left is flat black volcanic sand with a few black pebbles.')
);
export default { ...parte1, pedidos };
