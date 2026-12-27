// Laboratório 9 (Qual delas mente?): o quarto com a janela, as três bússolas sem agulha, a cortina e a torre, as seis folhas do caderno,
// o mapa, a tempestade vista de cima, o campo e Grauben. Autorizado pelo humano em 2026-12-27 (noite da Parte 3, até US$ 5 no total);
// teto desta lista: US$ 0,45, até 12 imagens. Agulhas, flechas, letras e a bola de luz são desenhadas pelo jogo: nunca pintadas.
// Ordem: quarto-p usa quarto-d, e grauben-alegre usa grauben-fala. Montagem: tools/laboratorios/agulhas/montar.py.
import parte1, { FICHA } from './viagem-classico-parte-1.mjs';
const LAB = 'tools/laboratorios/agulhas/', DESTINO = LAB + 'pintura/', UM = 'viagem-ao-centro-da-terra/imagens/parte-1/', CENARIO = 'viagem-ao-centro-da-terra/biblioteca/referencias/cenarios/';
const SEM = 'NO people, NO animals, NO text, NO letters, NO numbers, NO arrows, NO compass needle.';
const boneco = (id, extra, refs) => ({ id, destino: `${DESTINO}${id}.webp`, refs, proporcao: '2:3', camada: true, prompt: `ONE single character: [GRAUBEN], the same clay puppet as in the reference image, FULL BODY from hair to boots, standing, centered, with empty background all around; the feet are at the bottom of the picture, fully visible. ${extra}` });
/* Duas folhas do caderno por imagem, separadas por uma faixa magenta. Embaixo está sempre o que ficou para trás */
const folhas = (id, refs, a, b) => ({
    id, destino: `${DESTINO}${id}.webp`, refs, proporcao: '16:9',
    prompt: `TWO SEPARATE SQUARE PICTURES side by side in one image, divided by a plain flat MAGENTA #FF00FF vertical band; each picture is complete in itself. Both are small clay dioramas seen from ABOVE, from a high steep bird's-eye view, like a toy map. In each picture the RIGHT side at middle height (a big round area) must stay plain and calm, with nothing important, because a round badge will be placed there. ${SEM} No raft or object may touch the magenta band.\nLEFT PICTURE: ${a}\nRIGHT PICTURE: ${b}`
});
const MAR = 'blue-green clay sea with small soft waves', JANGADA = 'a small wooden log RAFT with a cream blanket sail, exactly like the one in the reference image';
const pedidos = [
    {
        id: 'quarto-d', destino: DESTINO + 'quarto-d.webp', refs: [LAB + 'esboco/quarto-d.webp', UM + 'p10-bussolas.webp', UM + 'p10-real.webp'], proporcao: '16:9',
        prompt: `SCENE, NO PEOPLE: the cozy study of the SECOND reference image, seen straight from the FRONT across a big wooden table. The FIRST reference image is only a rough LAYOUT SKETCH: keep the position and size of its elements EXACTLY, but model everything beautifully in clay. Elements: 1. In the upper middle, ONE big WINDOW with a dark wooden frame, wide open to a sunny morning, with no curtains and no glass bars. Through it, far away and small, in the exact CENTER of the window, stands one tall white stone BELL TOWER with stone corners, like the tower of the THIRD reference image, with a golden bell and a reddish pointed roof, alone above low red roofs and green hills, pale blue sky. 2. On the wall at both sides, low simple bookshelves with a few old books, colored stones and one plant, not too busy, leaving calm wall space beside the window. 3. The whole lower part of the picture is the plain EMPTY TOP of the wooden table, warm brown boards, with a straight horizontal back edge from the left border to the right border, nothing on it. ${SEM}`
    },
    {
        id: 'bussolas', destino: DESTINO + 'bussolas.webp', refs: [UM + 'p10-bussolas.webp'], proporcao: '16:9', camada: true,
        prompt: `THREE separate old-fashioned pocket COMPASSES in a row, well apart from each other, each seen EXACTLY from ABOVE as a perfect circle (not tilted), all the same size: a thick round brass clay case with a small hinge loop at the top, and inside it a flat, plain, completely EMPTY cream-white dial: NO needle, NO center pin, NO marks, NO letters, NO star. LEFT compass: old and battered, many scratches and small dents on the brass, a little dry sand on the rim, and a short MUSTARD-YELLOW wool cord tied to its loop. MIDDLE compass: clean and shiny, with a small LEAF-GREEN ribbon bow tied to its loop. RIGHT compass: dark brown leather around the case, with a short TEAL-BLUE cord tied to its loop. The cords and the bow stay close above the loop.`
    },
    {
        id: 'cortina-torre', destino: DESTINO + 'cortina-torre.webp', refs: [UM + 'p10-real.webp', UM + 'p10-bussolas.webp'], proporcao: '4:3', camada: true,
        prompt: `TWO separate objects, far apart from each other. LEFT HALF: one closed CURTAIN panel, a tall plain rectangle of thick red-brown wool cloth modeled in clay, hanging straight down in soft regular vertical folds, seen exactly from the front, straight left and right edges, no rod, no rings, no pattern. RIGHT HALF: one tall white stone BELL TOWER with stone corners like in the FIRST reference image, complete from the pointed reddish roof to the grassy foot, with an open arch at the top where a golden BELL hangs, seen from the front, no stairs, no people.`
    },
    folhas('folhas-1', [CENARIO + 'praia-de-baixo.webp', CENARIO + 'jangada.webp'],
        `the BOTTOM third is a pale sandy beach with a few round MUSHROOMS as tall as houses at the very bottom edge; the upper two thirds are ${MAR}. In the left-center, on the wet sand at the edge of the water, ${JANGADA}, ready to leave, pointing UP to the open sea; small footprints come from the mushrooms at the bottom up to the raft.`,
        `only ${MAR}, everywhere. In the left-center, ${JANGADA}, sailing UP, with a long white V-shaped wake behind it going DOWN to the bottom edge. Beside the wake, one funny round pale FISH with NO eyes jumps out of the water.`),
    folhas('folhas-2', [CENARIO + 'jangada.webp', CENARIO + 'praia-de-baixo.webp'],
        `only ${MAR}. In the upper left, one small grey rocky ISLAND with a tall white GEYSER fountain of water and steam shooting out of it. Below it in the left-center, ${JANGADA}, sailing UP toward the island, with a white wake behind it going DOWN to the bottom edge.`,
        `a stormy night sea: dark blue and violet clay waves like hills and dark clouds in the corners. In the left-center, a small wooden log raft without sail, tossed by the waves; on it, a metal SPOON is stuck flat against a cooking PAN, as if glued. Nothing glows. Dramatic but friendly, not scary.`),
    folhas('folhas-3', [CENARIO + 'jangada.webp', CENARIO + 'praia-de-baixo.webp'],
        `the BOTTOM third is ${MAR}; the upper two thirds are a pale sandy beach with rounded grey ROCKS at the very top, completely smooth sand: NO footprints, NO mushrooms, NO plants. In the left-center, at the edge of the water, the same raft, broken, its sail fallen, with a short white wake behind it going DOWN.`,
        `the BOTTOM third is pale sand with a line of small footprints going UP; the upper two thirds are a tall wall of grey-brown rock with one dark round TUNNEL opening in the left-center and one big flat smooth stone beside it, with a few plain scratches that are not letters.`),
    {
        id: 'mapa', destino: DESTINO + 'mapa.webp', refs: [LAB + 'esboco/mapa.webp', CENARIO + 'floresta-de-cogumelos.webp', UM + 'p10-bussolas.webp'], proporcao: '5:4',
        prompt: `A handmade clay relief MAP seen exactly from above, filling the whole picture to the edges, no frame, no table. The FIRST reference image is only a rough LAYOUT SKETCH: keep its three horizontal bands at the same heights, but model everything beautifully in clay. 1. TOP BAND (about one fifth of the height): sandy land with a cold look; near the left, one white SNOWY VOLCANO with a thin pointed peak; to the right of the middle, a group of round giant MUSHROOMS like in the SECOND reference image; a clear irregular shoreline with a pale beach. 2. MIDDLE BAND (more than half of the height): plain open blue-green SEA with small soft waves, completely EMPTY: no islands, no boats, no fish. 3. BOTTOM BAND (about one fifth of the height): another shoreline with a grey stony beach; behind it warm green land with GRAPE VINES with purple grapes, and right of the middle one brown VOLCANO with a small friendly puff of smoke. The two shores must look clearly different from each other. ${SEM}`
    },
    {
        id: 'tempestade', destino: DESTINO + 'tempestade.webp', refs: [CENARIO + 'jangada.webp'], proporcao: '1:1',
        prompt: `BACKGROUND TEXTURE seen exactly from above, filling the whole picture: a calm-looking night sea of dark blue, indigo and violet matte clay, rolled into big soft swirling waves, with fingerprints. Dark and even everywhere, low contrast, no bright spots, no foam, no lightning, no raft, no objects, because many small pieces will be placed over it. ${SEM}`
    },
    {
        id: 'campo', destino: DESTINO + 'campo.webp', refs: [UM + 'p10-vista.webp'], proporcao: '1:1',
        prompt: `BACKGROUND seen from above, filling the whole picture: a green meadow of matte clay with soft hills, a few small round bushes and tiny flowers near the edges, two thin sandy paths that cross in the middle. Even soft light, low contrast, calm. No houses, no tower, no sky, no fog. ${SEM}`
    },
    boneco('grauben-fala', 'POSE: turned a little to the LEFT side of the picture, she speaks with a clever little smile, one hand open in front of her as if explaining, the other hand holding the strap of her overalls. Bright open eyes behind the round glasses.', [FICHA + 'grauben.webp']),
    {
        id: 'quarto-p', destino: DESTINO + 'quarto-p.webp', refs: [LAB + 'esboco/quarto-p.webp', DESTINO + 'quarto-d.webp'], proporcao: '3:4',
        prompt: `SCENE, NO PEOPLE: the SAME cozy clay study as in the SECOND reference image (same window frame, same white bell tower far away in the exact center of the window, same shelves, colors, light and wooden table), now in an UPRIGHT picture. The FIRST reference image is only a rough LAYOUT SKETCH: keep the position and size of its window and of the table EXACTLY. The window has no curtains and no glass bars. The whole lower half is the plain EMPTY TOP of the wooden table, seen from above, with a straight horizontal back edge from the left border to the right border, nothing on it. ${SEM}`
    },
    boneco('grauben-alegre', 'Same puppet, same size and same place in the picture as in the FIRST reference image. NEW POSE: she has just discovered something wonderful: one arm raised high, the index finger pointing UP to the upper LEFT, mouth open in a big happy smile, eyebrows up, eyes bright behind the round glasses; the other hand on her hip.', [DESTINO + 'grauben-fala.webp', FICHA + 'grauben.webp'])
];
export default { ...parte1, pedidos };
