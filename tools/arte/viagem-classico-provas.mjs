// Provas de estilo de Viagem ao Centro da Terra, o clássico (2026-12-25, autorizadas pelo humano na sessão).
// As MESMAS três cenas em três estilos, para ele escolher. Nada daqui entra no livro.
// Cenas: 4 (o pão no tinteiro: humor e rostos), 12 (a sombra: dia) e 13 (o fundo do poço: escuro).
const SEM_TEXTO = 'No text, no letters, no numbers, no signature, no border or frame. 16:9 landscape, full bleed.';

const ESTILOS = {
    xilo: `ART STYLE: an original children's picture-book illustration made as a hand-carved COLOR WOODCUT print, in the spirit of Brazilian cordel folk woodcuts and 19th-century adventure-book engravings. Thick confident black carved lines, visible gouge marks and wood grain, flat areas of ink with slightly imperfect registration on cream paper. LIMITED PALETTE: cream, ink black, ice blue, teal, mustard yellow, brick red, one warm brown for skin. Big clear shapes and generous empty space. Faces are clean, round, friendly and expressive, with simple eyes and NO hatching on the skin. Handmade and matte, never glossy, never 3D, no gradients.`,
    giz: `ART STYLE: an original children's picture-book illustration drawn with SOFT CHALK PASTEL ON BLACK PAPER. The black paper shows through everywhere, in the grain and around the shapes. Broad velvety pastel strokes, smudged by finger, luminous glowing colors, no ink outlines. Faces are clean, round, friendly and expressive. Handmade and matte, never glossy, never 3D render, no watercolor.`,
    massinha: `ART STYLE: an original children's picture-book illustration that is a photograph of a handmade PLASTICINE (modeling clay) scene, like a stop-motion film set. Everything is modeled in matte clay with visible fingerprints and small tool marks, soft studio light, shallow miniature depth. Faces are clean, round, friendly and expressive, with simple bead-like eyes. NOT paper cut-out, no paper texture, no outlines, never glossy plastic.`
};

const PERSONAGENS = {
    AXEL: 'a boy of about 13, light-brown skin, short dark curly hair, brick-red jacket, mustard-yellow scarf, dark trousers; curious, careful, a little worried',
    TIO: "Axel's uncle, a tall thin man of about 55, the same light-brown skin and family look as Axel, wild white hair standing up, bushy white mustache, long teal coat, always leaning forward as if already leaving; funny and warm, never angry at people",
    HANS: 'the Icelandic guide, a big broad calm man of about 40, fair skin, long straight red hair and red beard, ice-blue wool sweater, a coil of rope worn across his chest; relaxed, serious face, NOT smiling'
};

const CENAS = {
    tinteiro: `SCENE: a cozy, messy study at night, lit by one oil lamp. [TIO] sits at a big desk covered with papers, eyes tired but very focused on a sheet of paper; without noticing, he is dipping a long piece of BREAD into the INKWELL and writing with the bread as if it were a pen, ink dripping from its tip. [AXEL] stands beside the desk with an empty plate in his hands, looking at the bread with his mouth open in comic dismay. Shelves with labeled-looking stones and crystals behind them, a potted plant with stretched leaves. The papers show only squiggles. Funny and tender. Only these TWO characters.`,
    sombra: `SCENE: daytime, inside the wide rocky bowl of a sleeping volcano crater, patches of snow on the rim. One very thin, sharp pointed peak rises on the rim, with the sun low behind it. Three round dark wells open in the crater floor. The long pointed SHADOW of the peak stretches across the floor and its TIP exactly touches the edge of the MIDDLE well, like the hand of a giant clock. [AXEL] points at the tip of the shadow, excited. [TIO] walks on tiptoe beside the shadow, as if it could run away. [HANS] stands still behind them, arms crossed. A wide view: the people are small, the mountain is huge. Exactly THREE characters and exactly THREE wells.`,
    poco: `SCENE: the bottom of a very deep, dark rock well inside a volcano, seen from the side. Far above, the opening is a tiny round disc of pale blue sky. One lantern on the ground makes a circle of warm golden light; everything outside it is dark. [AXEL] lies on his back on the rocks, one arm stretched straight up, his thumb raised toward the tiny disc of sky. [TIO] sits next to him wrapped in his coat, looking at him with tenderness. [HANS] sits leaning on the wall with his rope, calm. Quiet, cozy and full of wonder, not scary. Exactly THREE characters.`
};

export default {
    modelo: 'gemini-nano-banana-3',
    estilo: SEM_TEXTO,
    personagens: PERSONAGENS,
    pedidos: Object.entries(ESTILOS).flatMap(([e, estilo]) => Object.entries(CENAS).map(([c, cena]) => ({
        id: `${e}-${c}`,
        destino: '(prova: não entra no livro)',
        refs: [],
        prompt: `${estilo}\n\n${cena}`
    })))
};
