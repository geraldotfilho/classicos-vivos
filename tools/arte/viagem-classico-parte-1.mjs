// Ilustrações de Viagem ao Centro da Terra, o clássico, Parte 1 (massinha; docs/cadernos/viagem-classico-parte-1.md §6).
// Teto autorizado pelo humano na sessão de 2026-12-25: US$ 2. O bilhete e qualquer letra NUNCA são pintados: entram em HTML.
const PROVA = 'viagem-ao-centro-da-terra/biblioteca/referencias/provas-de-estilo/';
const FICHA = 'viagem-ao-centro-da-terra/biblioteca/referencias/personagens/';
const CENA = 'viagem-ao-centro-da-terra/imagens/parte-1/';

const ESTILO = `ART STYLE: a children's picture-book illustration that is a photograph of a handmade PLASTICINE (modeling clay) miniature set, like a frame of a stop-motion film. EVERYTHING, including skin, hair, bread, cloth, snow and rock, is modeled in matte clay with visible fingerprints, thumb dents and small tool marks; nothing looks like real skin, real food or real stone. Soft studio light, shallow miniature depth. Rounded, simple, friendly shapes; clean expressive faces with simple bead-like eyes. Rich but calm colors. NOT paper cut-out, no paper-craft, no outlines, never glossy plastic, not a smooth 3D render.
Same handmade clay look as the reference images. ABSOLUTELY NO text, letters, numbers, runes, signature, border or frame anywhere (books, papers, signs and labels are blank or have only soft wavy squiggles). Full-bleed picture.`;

const PELE = 'warm MEDIUM-BROWN clay skin (like milk chocolate with a little caramel, about #A9714B)';

const PERSONAGENS = {
    AXEL: `a boy of 13, ${PELE}, short dark curly hair made of little clay curls, brick-red jacket, mustard-yellow scarf, dark trousers, brown boots; careful, curious, a little worried`,
    TIO: `Axel's uncle, a tall thin man of about 55 with EXACTLY the same skin color as Axel, ${PELE}, NOT paler than Axel, and the same family look; wild white hair standing up as if blown by wind, bushy white mustache, long teal coat, brown waistcoat; always leaning forward as if already leaving; funny and warm, never angry at anyone`,
    HANS: 'the Icelandic guide, a big broad calm man of about 40, fair skin, long straight red hair and full red beard, ice-blue knitted wool sweater, dark trousers, big boots, a coil of rope worn across his chest; serene, serious face, mouth closed, NOT smiling',
    GRAUBEN: "Axel's friend and neighbor, a girl of 13 with deep dark-brown skin, black hair in two thick short braids, round thin glasses, leaf-green overalls with big pockets full of small stones, cream shirt with rolled sleeves; bright, clever, amused",
    PROFESSORA: "Hans's sister, the village teacher, a sturdy warm woman of about 45, fair freckled skin, the same red hair as Hans in one thick braid over her shoulder, plum-colored wool dress, cream shawl; kind, intelligent eyes",
    SINEIRA: 'the bell-ringer, a cheerful strong young woman of about 25, tan skin, short black hair under a blue headscarf, orange work jacket, a big ring of keys at her belt'
};

const ficha = (id, quem, refs, extra = '') => ({
    id: `ficha-${id}`, destino: `${FICHA}${id}.webp`, refs, proporcao: '3:4',
    prompt: `CHARACTER REFERENCE, one single figure: [${quem}] standing, full body from head to boots, seen from the front, slightly turned, on a plain warm-grey studio backdrop with a soft contact shadow. Only this ONE character, nothing else in the picture. ${extra}`
});

const PEDIDOS = [
    ficha('axel', 'AXEL', [PROVA + 'massinha-tinteiro.webp'], 'Keep the design of the boy in the reference image: same head shape, curls, eyes, jacket and scarf.'),
    ficha('hans', 'HANS', [PROVA + 'massinha-sombra.webp', PROVA + 'massinha-poco.webp'], 'Keep the design of the big red-haired man in the reference images. Arms relaxed at his sides.'),
    ficha('grauben', 'GRAUBEN', [PROVA + 'massinha-tinteiro.webp'], 'She is a NEW character in the same clay film as the boy in the reference (same eyes, same proportions and size as him). Do NOT draw the boy or the old man.'),
    ficha('professora', 'PROFESSORA', [PROVA + 'massinha-tinteiro.webp', PROVA + 'massinha-sombra.webp'], 'She is a NEW character in the same clay film as the reference images. Do NOT draw any other person.'),
    ficha('tio', 'TIO', [FICHA + 'axel.webp', PROVA + 'massinha-tinteiro.webp'], 'Keep the design of the old man in the SECOND reference image (hair, mustache, coat, long nose), but CHANGE HIS SKIN: face, ears and hands are the same medium brown as the boy in the FIRST reference image. Do NOT draw the boy.')
];

export default { modelo: 'gemini-nano-banana-3', estilo: ESTILO, personagens: PERSONAGENS, pedidos: PEDIDOS };
export { PROVA, FICHA, CENA };
