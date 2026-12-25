// Ilustrações de Viagem ao Centro da Terra, o clássico, Parte 1 (massinha; docs/cadernos/viagem-classico-parte-1.md §6).
// Teto autorizado pelo humano na sessão de 2026-12-25: US$ 2 (gasto: US$ 1,51). Pedidos com o mesmo destino: vale o último. O bilhete e qualquer letra NUNCA são pintados: entram em HTML.
const PROVA = 'viagem-ao-centro-da-terra/biblioteca/referencias/provas-de-estilo/';
const FICHA = 'viagem-ao-centro-da-terra/biblioteca/referencias/personagens/';
const CENARIO = 'viagem-ao-centro-da-terra/biblioteca/referencias/cenarios/';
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
    ficha('tio', 'TIO', [FICHA + 'axel.webp', PROVA + 'massinha-tinteiro.webp'], 'Keep the design of the old man in the SECOND reference image (hair, mustache, coat, long nose), but CHANGE HIS SKIN: face, ears and hands are the same medium brown as the boy in the FIRST reference image. Do NOT draw the boy.'),

    // Bancadas dos laboratórios (caderno §7): sem personagens, com espaço livre, para servirem de cenário aos jogos
    {
        id: 'p3-lab1', destino: CENA + 'p3-real.webp', refs: [PROVA + 'massinha-tinteiro.webp'],
        prompt: `SCENE, NO PEOPLE: the wooden desk of the study in the reference image, seen from the front and slightly above, in warm lamp light. On the back half of the desk, a tidy row of FIVE small glass jars with cork lids, each with sand of a different color: pale cream, golden yellow, reddish brown, light grey, and black. In front of them lie a big round MAGNIFYING GLASS with a wooden handle and a red horseshoe MAGNET with grey tips. In the middle of the desk, on a small plain white saucer, a tiny pinch of BLACK sand. The front third of the desk is EMPTY clear wood. Shelf with a few blurred stones behind. The jars have no labels. No hands, no people, no animals.`
    },
    {
        id: 'p8-lab2', destino: CENA + 'p8-real.webp', refs: [PROVA + 'massinha-tinteiro.webp'],
        prompt: `SCENE, NO PEOPLE: the same study as in the reference image, in soft morning light from the window, seen from the front. In the middle of the wooden desk stands ONE CLOSED cardboard-brown BOX, about as long as a shoe box and narrower, tied with a leaf-green ribbon; the lid is shut and nothing shows what is inside. To the left, a simple old two-pan BALANCE SCALE, both pans empty and level. To the right, a plain drinking glass and a small round cushion. Lots of EMPTY clear wood around the box. No hands, no people, no animals.`
    },
    {
        id: 'p14-lab3', destino: CENA + 'p14-real.webp', refs: [PROVA + 'massinha-sombra.webp'],
        prompt: `SCENE, NO PEOPLE: a flat, smooth, EMPTY patch of dark sandy ground inside the wide volcano bowl of the reference image, seen from the front and slightly above. In the center stands ONE small thin POINTED STONE, planted upright like a tiny model of a sharp peak, as tall as a hand. Around it only smooth flat sand. Behind, far away and out of focus, the snowy rim of the crater and a very WIDE EMPTY pale sky filling the upper half of the picture. Even, soft, cloudy light: the stone casts NO visible shadow, and there is NO sun in the sky. There are NO holes, NO wells and NO big peak. No hands, no people.`
    },

    // Capítulos 1 a 4 (págs. 1, 2, 4 e 5). `-a`, `-b`: gravuras a mais da mesma página
    {
        id: 'p1-a', destino: CENA + 'p1-pijama.webp', refs: [FICHA + 'axel.webp', FICHA + 'tio.webp', PROVA + 'massinha-tinteiro.webp'],
        prompt: `SCENE (funny): inside a cozy old train carriage at NIGHT, dark blue window with a small moon. On the wooden bench sit [AXEL] and, next to him by the window, [TIO]. THIS TIME [AXEL] IS WEARING STRIPED LIGHT-BLUE PAJAMAS and one slipper-like soft shoe on each foot, NO red jacket, NO scarf; he hugs his pillow, sleepy and embarrassed. [TIO], wide awake and delighted, in his teal coat and a brown hat, leans toward the window pointing outside. On the opposite bench a kind elderly lady with grey bun, purple coat and a small handbag looks at the pajamas with raised eyebrows. Exactly THREE people.`
    },
    {
        id: 'p1-real', destino: CENA + 'p1-real.webp', refs: [FICHA + 'axel.webp', FICHA + 'tio.webp', PROVA + 'massinha-tinteiro.webp'],
        prompt: `SCENE: a bright, cozy living room on a Sunday morning, same house as in the THIRD reference image (shelves with crystals and books, a potted plant whose leaves are comically long from being pulled). On the LEFT, [AXEL] sits on the wooden floor on a rug, where he has been lining up a neat straight ROW of small different stones; one round stone has rolled out of the row. He looks up, surprised. On the RIGHT, [TIO] bursts in through the open door in one long hurried step, still wearing a brown HAT and his teal coat, hugging with both arms a big very old thick LEATHER BOOK with worn yellow pages, beaming with excitement. Two characters only.`
    },
    {
        id: 'p2-real', destino: CENA + 'p2-real.webp', refs: [FICHA + 'axel.webp', FICHA + 'tio.webp', PROVA + 'massinha-tinteiro.webp'],
        prompt: `SCENE: the study of the THIRD reference image, in daylight. [TIO] stands behind the big desk, flipping the pages of a huge old leather book so fast that they make wind: pages fanning up, his white hair blown back, a loose sheet flying. From the open book falls ONE single old folded-and-opened yellowish PAPER, floating in the air in the middle of the picture, completely BLANK, with a little trail of BLACK sand sprinkling down from it. [AXEL] stands on the left, watching the falling paper with wide eyes, one hand reaching out. On the shelf behind: a big magnifying glass, a red horseshoe magnet and a few small jars of colored sand. On a corner of the desk, a plate with lunch and a half-eaten piece of bread. Two characters only.`
    },
    {
        id: 'p2-b', destino: CENA + 'p2-bilhete.webp', refs: [PROVA + 'massinha-tinteiro.webp'],
        prompt: `SCENE, NO PEOPLE, seen from EXACTLY ABOVE (flat lay, top view): a warm brown wooden clay desk. In the center lies ONE large old yellowish sheet of PAPER with slightly torn edges and soft fold marks, perfectly straight, its sides parallel to the picture borders, wider than tall, filling the middle 70% of the picture width and 80% of the height. The paper is COMPLETELY BLANK AND EMPTY: no writing, no drawing, no stains in the middle. A small pinch of BLACK sand is scattered near its lower right corner, on the wood and on the very edge of the paper. A magnifying glass with a wooden handle peeks in at the bottom left corner of the picture, outside the paper. Soft even daylight, no strong shadow on the paper.`
    },
    {
        id: 'p4-a', destino: CENA + 'p4-arretado.webp', refs: [FICHA + 'axel.webp', FICHA + 'tio.webp', PROVA + 'massinha-tinteiro.webp'],
        prompt: `SCENE (very funny and joyful): the study of the THIRD reference image, in daylight. [TIO], overjoyed, dances in the middle of the room holding both hands of [AXEL] and pulling him around in a spin; the uncle has one leg kicked up, coat tails and white hair flying, eyes shut with happiness, mouth open singing. [AXEL] is dragged along, stiff and startled, one boot off the floor, his yellow scarf flying. Blank papers flutter around them. On the desk behind, a plate of lunch nobody has touched. Two characters only.`
    },
    {
        id: 'p4-real', destino: CENA + 'p4-real.webp', refs: [FICHA + 'axel.webp', PROVA + 'massinha-tinteiro.webp'],
        prompt: `SCENE: the study on a hot sunny day. In the RIGHT half of the picture, ONE large thin sheet of paper, wider than tall, is held up flat against a bright sunny WINDOW, facing the camera squarely and perfectly straight (its sides parallel to the picture borders), glowing with the sunlight that comes THROUGH it; it takes about 45% of the picture width and 55% of the picture height. The sheet is COMPLETELY BLANK AND EMPTY, evenly luminous cream. In the LEFT half, close to the camera, [AXEL] seen from the side, holding the left edge of the sheet with his fingertips only at its border, looking at it with mouth open in amazement, face lit by the glow. His hands do not cover the sheet. One character only.`
    },
    {
        id: 'p5-real', destino: CENA + 'p5-real.webp', refs: [PROVA + 'massinha-tinteiro.webp', FICHA + 'tio.webp', FICHA + 'axel.webp'],
        prompt: `Repaint the FIRST reference image with the same camera, room, night light, poses and objects: [TIO] at the desk dips a piece of BREAD into the inkwell and writes with it as if it were a pen, ink dripping; [AXEL] stands with the empty plate, mouth open in comic dismay. CHANGES: 1. the uncle's face, ears and hands have the SAME medium-brown skin as the boy and as in the SECOND reference image; 2. the bread is a chunky piece of clearly HANDMADE CLAY bread with visible fingerprints, not real bread; 3. all skin is matte clay with thumb marks; 4. the papers on the desk have only soft wavy squiggles. Two characters only.`
    },
    {
        id: 'p5-b', destino: CENA + 'p5-corda.webp', refs: [FICHA + 'axel.webp', FICHA + 'tio.webp', PROVA + 'massinha-tinteiro.webp'],
        prompt: `SCENE (funny and warm): the kitchen table of the same house, in morning light. [TIO], tired but beaming, out of breath, coat half buttoned, has just put on the table: a round loaf of clay bread, a steaming pot of orange soup, and an ENORMOUS thick coil of ROPE, much bigger than the bread. [AXEL] sits at the table with a spoon in his hand, hungry, but his eyes are fixed on the rope with great suspicion, one eyebrow raised. Two characters only.`
    },

    // Correção: a bancada das areias é de dia (o capítulo 3 começa na hora do almoço)
    {
        id: 'p3-dia', destino: CENA + 'p3-real.webp', refs: [CENA + 'p3-real.webp', CENA + 'p8-real.webp'],
        prompt: `Repaint the FIRST reference image EXACTLY as it is: same camera, desk, five jars with the same sand colors, magnifying glass, red magnet, saucer with black sand, shelves. ONLY ONE CHANGE: it is a bright sunny DAY. Daylight comes in through the window on the right (green blurred garden outside, as in the SECOND reference image), and the oil lamp is NOT lit. No people.`
    },

    // Capítulos 5 a 7 (págs. 6, 7 e 9): a mesma mesa, que vai juntando coisas
    {
        id: 'p6-real', destino: CENA + 'p6-real.webp', refs: [FICHA + 'axel.webp', FICHA + 'tio.webp', PROVA + 'massinha-tinteiro.webp'],
        prompt: `SCENE (very funny): the kitchen table of the same house, in daylight. [TIO] has just burned his tongue: his spoon is stuck in the very MIDDLE of a big bowl of orange soup from which steam rises only in the center; his TONGUE is sticking out, eyes wide, white hair standing up, one hand fanning his mouth. Across the table, [AXEL], calm and a little proud, holds his own spoon at the very EDGE of his own bowl and raises one finger, explaining. On the table between them: one BLACK stone full of little holes, and a round loaf of clay bread with a finger-sized hole in it. Two characters only.`
    },
    {
        id: 'p7-a', destino: CENA + 'p7-praia.webp', refs: [FICHA + 'axel.webp', FICHA + 'tio.webp'],
        prompt: `SCENE (happy memory): a sunny beach made of clay, golden sand, small blue clay waves, big blue sky. [TIO], barefoot, trousers rolled up to the knees, in his brown waistcoat and shirt sleeves, digs quickly in the sand with both hands like a dog, sand flying. [AXEL], barefoot, trousers rolled up, in a plain mustard-yellow T-shirt, without jacket or scarf, sits on the sand with both feet buried in the hole they have dug, where the sand is DARKER and damp, eyes closed in blissful relief. Two pairs of boots stand to the side. Two characters only.`
    },
    {
        id: 'p7-real', destino: CENA + 'p7-real.webp', refs: [FICHA + 'axel.webp', FICHA + 'tio.webp', PROVA + 'massinha-tinteiro.webp'],
        prompt: `SCENE (funny): the same kitchen table, in daylight. [TIO] throws both arms up in the air, radiantly happy, his fork flying from his hand, as if not knowing something were the best news in the world. On the table in front of him: a soup plate turned UPSIDE DOWN and a glass jug of water with a spoon standing in it. [AXEL], at the other side, cheeks full, holds a RED APPLE eaten down to the CORE and stares at him, not understanding. Two characters only.`
    },
    {
        id: 'p7-b', destino: CENA + 'p7-lista.webp', refs: [CENA + 'p3-real.webp'],
        prompt: `SCENE, NO PEOPLE, seen from EXACTLY ABOVE (flat lay, top view): a warm brown wooden clay table. In the center lies ONE clean cream sheet of PAPER, perfectly straight, its sides parallel to the picture borders, wider than tall, filling the middle 66% of the picture width and 84% of the height. The paper is COMPLETELY BLANK AND EMPTY. Around it, outside the paper, near the picture borders: on the left a small black stone full of holes and a spoon; on the right a red apple core and a short thick pencil. Soft even daylight, no strong shadow on the paper.`
    },
    {
        id: 'p9-real', destino: CENA + 'p9-real.webp', refs: [FICHA + 'grauben.webp', FICHA + 'axel.webp', FICHA + 'tio.webp', CENA + 'p8-real.webp'],
        prompt: `SCENE (funny): the study of the FOURTH reference image, in daylight. [GRAUBEN] has just come in and stands on the LEFT with her hands on her hips, looking with amused surprise at the messy table in the middle: a bowl of soup, a black stone with holes, a loaf of bread with a hole, an apple core, a big coil of rope, and the SAME closed brown box with the leaf-green ribbon as in the FOURTH reference image. [AXEL] stands behind the table and points straight DOWN at the floor with one finger, embarrassed. On the RIGHT, [TIO] is hiding a small HAMMER behind his back, looking innocently at the ceiling. Exactly THREE characters.`
    },
    {
        id: 'p9-b', destino: CENA + 'p9-dobra.webp', refs: [CENA + 'p8-real.webp'],
        prompt: `SCENE, NO PEOPLE, seen from EXACTLY ABOVE (flat lay, top view): a wooden clay desk. In the center lies an open small NOTEBOOK with a brick-red cover; the left page is blank cream; on the right page a big part of the paper is FOLDED over itself toward the center, like a closed flap, slightly lighter, wide and flat, COMPLETELY BLANK, straight and parallel to the picture borders. To the left of the notebook, an old-fashioned glass THERMOMETER on a small wooden board, with a red liquid line and NO numbers or marks. To the right, the open empty brown box with its leaf-green ribbon loose. Soft even daylight.`
    },

    // A cratera vazia: cenário de referência dos capítulos 10 a 13 (bico, três poços naturais, sem sombra do bico)
    {
        id: 'cratera', destino: 'viagem-ao-centro-da-terra/biblioteca/referencias/cenarios/cratera.webp', refs: [PROVA + 'massinha-sombra.webp'],
        prompt: `Repaint the reference image as an EMPTY LANDSCAPE, with the same camera, the same wide crater bowl, the same single very sharp POINTED PEAK on the far rim (a little left of the center) and snow patches on the rim. CHANGES: 1. NO people. 2. NO shadow of the peak on the ground: the whole crater floor is evenly lit. 3. The three round wells become three big NATURAL HOLES in the lava rock: irregular, jagged, broken edges level with the ground, dark inside, NO raised rims, NO stone rings, nothing built by hand. They keep their places: one left, one in the MIDDLE and closer to the camera, one right, clearly apart from each other. 4. The floor is dark grey-brown volcanic clay. 5. NO sun visible in the picture; pale blue sky with soft light from above and behind the peak.`
    },

    // Capítulos 8 e 9 (págs. 10 e 11)
    {
        id: 'p10-a', destino: CENA + 'p10-bussolas.webp', refs: [FICHA + 'grauben.webp', FICHA + 'axel.webp'],
        prompt: `SCENE: a close view across a wooden table where a hand-drawn MAP of an island lies open (only simple shapes, no letters). [GRAUBEN] on the left and [AXEL] on the right lean over the table, seen from the front, looking down and smiling a little. Between them on the map, side by side, lie TWO IDENTICAL round brass COMPASSES seen from above: each has a plain blank white dial and one needle with a RED tip and a grey tip. BOTH RED TIPS POINT IN EXACTLY THE SAME DIRECTION, toward the top of the picture; the two needles are parallel. No letters or marks on the dials. Exactly TWO characters.`
    },
    {
        id: 'p10-real', destino: CENA + 'p10-real.webp', refs: [FICHA + 'axel.webp', FICHA + 'tio.webp'],
        prompt: `SCENE (funny): the outside of a tall white-and-stone church TOWER with a wooden STAIRCASE with a solid HANDRAIL winding around the OUTSIDE, in a sunny little harbor town. [AXEL] stands on one of the FIRST LOW steps, just above the ground, eyes squeezed SHUT, hugging the handrail with both arms, knees bent, as if he were very high up. Passing by him on the same stairs, going down lightly, the bell-ringer [SINEIRA] waves hello to him, smiling. Higher up the stairs, [TIO] has stopped and looks back down at Axel with patience. The bell is visible at the top of the tower. Exactly THREE characters.`
    },
    {
        id: 'p10-b', destino: CENARIO + 'torre-de-costas.webp', refs: [FICHA + 'axel.webp', FICHA + 'tio.webp'],
        prompt: `SCENE (wonder): on the high platform of the tower, with a solid chest-high wooden railing. [AXEL], in the foreground on the left, seen from behind and slightly from the side, one hand firmly on the railing, the other arm stretched straight out toward the sea, one eye closed, his raised THUMB (upright, back of the hand toward him) exactly covering a tiny sailing SHIP far below in the harbor: only the tip of a mast shows above the thumb. Below: tiny red roofs, the little harbor, blue clay sea. Big soft clay clouds. [TIO] stands behind him to the right, delighted, coat blowing in the wind. Exactly TWO characters.`
    },
    {
        id: 'p11-real', destino: CENA + 'p11-real.webp', refs: [FICHA + 'hans.webp', FICHA + 'tio.webp', FICHA + 'axel.webp'],
        prompt: `SCENE (funny): the shore of a small Icelandic fishing village: low houses with grass roofs, a wooden boat, green hills, and far away a wide snowy mountain. [TIO] talks without stopping, waving both arms, drawing holes and depths in the air. [HANS], twice as broad as him, stands perfectly still with his arms folded and looks DOWN at the travelers' boots, silent, NOT smiling. [AXEL] stands between them, hands clasped, looking up at Hans full of hope. Exactly THREE characters.`
    },
    {
        id: 'p11-a', destino: CENA + 'p11-mesa.webp', refs: [FICHA + 'professora.webp', FICHA + 'hans.webp', FICHA + 'axel.webp', FICHA + 'tio.webp'],
        prompt: `SCENE (warm, crowded, joyful): inside a cozy Icelandic house with wooden walls and shelves FULL OF BOOKS, a very long wooden table packed with MANY CHILDREN of all ages, from toddlers to teenagers, about nineteen, some red-haired, some blond, some dark-haired, squeezed together, passing bread and books from hand to hand, talking all at once. In the middle of them sit [AXEL], squeezed between two children, and [TIO], who has stopped with his spoon in the air. At the head of the table, [PROFESSORA] speaks, holding a book to her chest. In a corner, [HANS] eats calmly in silence, NOT smiling.`
    },
    {
        id: 'p11-b', destino: CENA + 'p11-noite.webp', refs: [FICHA + 'axel.webp', CENA + 'p8-real.webp'],
        prompt: `SCENE (funny and tender): a small attic bedroom in the Icelandic house, at MIDNIGHT in early summer: through the window, a PALE GOLDEN AND PINK SKY that is not dark at all, over a quiet sea. [AXEL], fully dressed in his jacket and scarf, lies on his back in a wide bed under a big patchwork blanket, eyes WIDE OPEN, looking at the ceiling. FOUR small children in nightshirts (two red-haired, one blond, one dark-haired) are fast asleep sprawled on top of the blanket and of him: one across his legs, one on his belly, one hugging his arm, one with a foot near his cheek. Exactly FIVE people: Axel and four sleeping children.`
    },
    // Capítulo 13: a boca do poço vista de dentro, em 2K, para encolher na tela
    {
        id: 'p16-boca', destino: CENA + 'p16-boca.webp', refs: [PROVA + 'massinha-poco.webp'], tamanho: '2K',
        prompt: `SCENE, NO PEOPLE: looking STRAIGHT UP from inside a deep natural volcanic shaft. In the EXACT CENTER of the picture, the opening of the well: a small, almost perfectly round bright disc of pale blue sky with one tiny white cloud, about one fifth of the picture height. All around it, the dark lava walls of the shaft in rough rings of clay, lighter near the opening and darker toward the picture borders, with natural rock ledges. Seen in perfect one-point perspective, everything converging on the central disc of sky. No ropes, no stairs, no people, nothing built by hand.`
    },

    // Refeitas: edições cirúrgicas da 1ª versão
    {
        id: 'p1-feliz', destino: CENA + 'p1-real.webp', refs: [CENA + 'p1-real.webp', FICHA + 'tio-feliz.webp'],
        prompt: `Repaint the FIRST reference image EXACTLY as it is: same camera, room, boy, row of stones, open door, book, hat and pose. ONLY ONE CHANGE: the uncle's FACE is now radiantly happy and excited, eyebrows up, big bright eyes, wide open laughing mouth under the mustache, as cheerful as the face in the SECOND reference image (but with his eyes OPEN). Not worried, not sad.`
    },
    {
        id: 'p7-botas', destino: CENA + 'p7-praia.webp', refs: [CENA + 'p7-praia.webp'],
        prompt: `Repaint the reference image EXACTLY as it is: same camera, beach, sky, sea, boy and uncle. ONLY ONE CHANGE: the boots on the left are exactly TWO PAIRS, FOUR boots in total: one pair of big boots and, next to it, one pair of small boots, neatly side by side, clearly separate and easy to count.`
    },
    {
        id: 'p10-polegar', destino: CENARIO + 'torre-de-costas.webp', refs: [CENARIO + 'torre-de-costas.webp', FICHA + 'tio-feliz.webp'],
        prompt: `Repaint the FIRST reference image with the same tower railing, harbor town, sea, clouds and characters, with THREE CHANGES: 1. The camera is now right BEHIND THE BOY'S SHOULDER, close to his line of sight: we see the back of his curly head on the left and his arm stretched straight out AWAY from us toward the sea. His fist is closed with the thumb pointing UP, and we see the BACK of the thumb. 2. The ship is tiny and very far away, and the thumb is exactly IN FRONT of it: the thumb hides the ship almost completely; only the tips of the sails and a bit of the hull peek out on each side of the thumb. There is no other ship. 3. The uncle, on the right, is delighted, laughing with his mouth open as in the SECOND reference image, his hair and coat blown by the wind. Exactly TWO characters. The boy keeps his other hand on the railing.`
    },
    {
        id: 'p11-mesa2', destino: CENA + 'p11-mesa.webp', refs: [CENA + 'p11-mesa.webp'],
        prompt: `Repaint the reference image EXACTLY as it is: same camera, room, table, uncle, teacher, big red-haired man and children. ONLY TWO CHANGES: 1. the child in the front with dark curly hair and red jacket (the one touching the small blond child) becomes a GIRL with straight long BLOND hair and a dark-green sweater; 2. the small dark-curly-haired child sitting right next to the boy with the yellow scarf becomes a child with straight RED hair and a grey sweater. The boy with the red jacket and YELLOW SCARF appears only ONCE in the picture.`
    },
    {
        id: 'p11-noite2', destino: CENA + 'p11-noite.webp', refs: [CENA + 'p11-noite.webp', FICHA + 'axel.webp'],
        prompt: `Repaint the FIRST reference image with the same attic room, window with pale golden-pink midnight sky, patchwork bed and four sleeping children, with these CHANGES: the boy [AXEL] is SMALLER, a boy of 13 and not a grown man, clearly shorter than the bed; he is tucked UNDER the patchwork blanket up to his chest, wearing striped light-blue PAJAMAS (no jacket, no scarf, NO BOOTS), lying on his back with eyes WIDE OPEN and resigned. The FOUR small sleeping children are sprawled on top of the blanket and of him, as before. Exactly FIVE people.`
    },

    // Capítulos 10 a 13 (págs. 12, 13, 15 e 16) e a capa
    {
        id: 'p12-real', destino: CENA + 'p12-real.webp', refs: [FICHA + 'hans.webp', FICHA + 'axel.webp', FICHA + 'tio.webp', PROVA + 'massinha-sombra.webp'],
        prompt: `SCENE (funny): the wide slope of a sleeping snowy volcano, dark volcanic ground with patches of snow, big pale sky, the white icy top of the mountain behind. In the CENTER, [HANS] sits calmly on a flat stone, an open bag beside him, and takes out bread and cheese for lunch, NOT smiling. Next to him, [TIO] sits too, looking curiously at a gentle little plume of white STEAM coming out of a crack in the ground. Far away on the LEFT, much lower on the slope and small, [AXEL] is running away downhill, arms in the air, looking back over his shoulder, scarf flying. A small neat PILE OF STACKED STONES marks the path in the foreground. No fire, no lava. Exactly THREE characters.`
    },
    {
        id: 'p12-b', destino: CENA + 'p12-pocos.webp', refs: ['viagem-ao-centro-da-terra/biblioteca/referencias/cenarios/cratera.webp', FICHA + 'hans.webp', FICHA + 'tio.webp', FICHA + 'axel.webp'],
        prompt: `Repaint the FIRST reference image EXACTLY (same camera, crater, single pointed peak on the rim, snow, THREE natural holes in the same places, no shadow of the peak), and ADD three small characters on the open ground between the MIDDLE hole and the RIGHT hole, no taller than one quarter of the picture height: [TIO] eagerly running toward the right hole with one arm stretched forward; [HANS], calm, right behind him, holding him back by the tail of his teal COAT with one hand; and [AXEL] a little behind, wide-eyed, looking up at the pointed peak. A rope ties the three together at the waist. Exactly THREE characters and exactly THREE holes.`
    },
    {
        id: 'p13-real', destino: CENA + 'p13-real.webp', refs: [FICHA + 'axel.webp', FICHA + 'tio.webp', 'viagem-ao-centro-da-terra/biblioteca/referencias/cenarios/cratera.webp'],
        prompt: `SCENE: inside the volcano crater, under a grey cloudy sky. A HUGE flat upright slab of dark grey lava rock fills the center and right of the picture, its face turned squarely to the camera: a broad, smooth, EMPTY surface with NO carving, NO marks, NO letters. On the LEFT, close to the camera, [AXEL] in profile touches the left edge of the smooth rock face with one fingertip of his outstretched hand, eyes wide, mouth open, just realizing something. Behind him in the distance, small, [TIO] comes running with both arms up. Exactly TWO characters.`
    },
    {
        id: 'p13-b', destino: CENA + 'p13-prova.webp', refs: [FICHA + 'axel.webp', CENA + 'p2-bilhete.webp'],
        prompt: `SCENE, close-up of a flat dark-grey lava ROCK FACE filling the whole picture, seen exactly from the front, smooth and EMPTY on its left half, with NO carving, NO marks, NO letters. On the RIGHT half, [AXEL]'s two hands (medium-brown clay skin, brick-red jacket cuffs) come in from the right border and hold flat against the rock ONE old yellowish sheet of PAPER like the one in the SECOND reference image, straight, its sides parallel to the picture borders, taking about 38% of the picture width and 62% of the height; the fingers touch only its right edge. The paper is COMPLETELY BLANK. We see only his hands and cuffs, no face.`
    },
    {
        id: 'p15-a', destino: CENA + 'p15-nuvens.webp', refs: [FICHA + 'tio.webp', FICHA + 'hans.webp', FICHA + 'axel.webp', 'viagem-ao-centro-da-terra/biblioteca/referencias/cenarios/cratera.webp'],
        prompt: `SCENE (funny): the floor of the volcano crater under a low ceiling of thick, puffy grey clay CLOUDS that hide the sun completely; soft grey light, no shadows. [TIO] stands on a rock, on tiptoe, scolding the clouds with one finger raised, hair wild. On the right, a small round SHELTER made of piled stones with a cloth roof: [HANS] is sitting in its doorway, calm, arms folded, NOT smiling, and [AXEL] is squeezed beside him, knees to his chin, an open little notebook on his knees. Exactly THREE characters.`
    },
    {
        id: 'p15-real', destino: CENA + 'p15-real.webp', refs: ['viagem-ao-centro-da-terra/biblioteca/referencias/cenarios/cratera.webp', FICHA + 'axel.webp', FICHA + 'tio.webp', FICHA + 'hans.webp'],
        prompt: `Repaint the FIRST reference image EXACTLY (same camera, crater, single pointed peak on the rim, snow, THREE natural holes in the same places, and still NO shadow of the peak on the ground), in warmer sunny light with a clear blue sky, and ADD three small characters standing close together in the open ground between the LEFT hole and the MIDDLE hole, no taller than one quarter of the picture height, none of them standing right of the picture center: [AXEL] pointing with his whole arm to the ground in the middle of the crater, shouting with joy; [TIO] on TIPTOE, arms out for balance, taking a careful step to the right; [HANS] behind them, standing still with the bag on his shoulder. The ground in the center and right of the picture stays EMPTY. Exactly THREE characters and exactly THREE holes.`
    },
    {
        id: 'p15-b', destino: CENA + 'p15-botas.webp', refs: ['viagem-ao-centro-da-terra/biblioteca/referencias/cenarios/cratera.webp', FICHA + 'hans.webp', FICHA + 'axel.webp', FICHA + 'tio.webp'],
        prompt: `SCENE, close to the ground: the jagged edge of the natural hole in the crater floor, dark inside, at the bottom of the picture. In sunny light, a long narrow triangular SHADOW, like the hand of a giant clock, comes from the top of the picture across the ground, and its sharp TIP touches exactly the edge of the hole. Beside the tip, on the right, stand THREE PAIRS OF BOOTS with the lower legs of the people wearing them, seen only up to the knees: big boots with grey fur cuffs and dark trousers, medium boots with the hem of a TEAL coat, and small boots with dark trousers. Exactly SIX boots. No faces, no hands.`
    },
    {
        id: 'p16-a', destino: CENA + 'p16-descida.webp', refs: [CENA + 'p16-boca.webp', FICHA + 'hans.webp', FICHA + 'axel.webp', FICHA + 'tio.webp'],
        prompt: `SCENE (adventurous, safe, not scary): inside the wide natural lava shaft, seen from across it. A path of broad uneven natural ROCK STEPS goes down along the wall from the upper left to the lower right. Three travelers go down in line, all tied to the same rope at the waist: [HANS] first and lowest, holding a lit lantern, one arm out to guide; [AXEL] in the middle, one hand on the wall, looking only at his own boots; [TIO] last and highest, leaning forward impatiently, asking something. Each stands firmly on a wide step. High above, a round opening with bright blue sky. Warm lantern light on dark blue-grey clay rock. Exactly THREE characters.`
    },
    {
        id: 'p16-real', destino: CENA + 'p16-real.webp', refs: [CENA + 'p16-boca.webp', FICHA + 'axel.webp', PROVA + 'massinha-poco.webp', FICHA + 'tio.webp', FICHA + 'hans.webp'],
        prompt: `SCENE (quiet, cozy wonder): the dark bottom of the very deep lava shaft, seen from just BEHIND AND ABOVE THE HEAD of [AXEL], who lies on his back on a blanket in the lower center of the picture; we look where he looks: up the long dark shaft. High in the upper center is the tiny round disc of pale blue sky, the size of a coin. Axel's arm is stretched straight UP toward it, his fist closed and his THUMB pointing up right IN FRONT of the disc of sky, hiding almost all of it, so that only a thin bright blue ring shows around the thumb. We see the back of the thumb. It is NOT a thumbs-up gesture to somebody. On the left, a lit LANTERN on the ground gives a warm golden circle of light; next to it [TIO] lies wrapped in his coat, pretending to sleep, with a piece of bread near his hand. On the right, [HANS] sits against the wall with closed eyes, NOT smiling. Exactly THREE characters.`
    },
    {
        id: 'p0-real', destino: CENA + 'p0-real.webp', refs: [FICHA + 'axel.webp', FICHA + 'tio-feliz.webp', FICHA + 'tio.webp', CENA + 'p2-bilhete.webp', CENA + 'p16-boca.webp'],
        prompt: `BOOK COVER ILLUSTRATION (adventurous, funny, inviting): we look UP from inside a dark natural hole in the ground at two people peeking down into it from its edge, framed by the round jagged rock opening and a bright blue sky with one white cloud. On the left, [TIO], leaning far in, laughing with excitement, hair standing up, pointing down at us. On the right, [AXEL], holding on to the rock with one hand, worried and curious, wearing his yellow scarf that hangs down into the hole; in his other hand he holds an old yellowish sheet of paper, blank. A pinch of black sand falls from the paper toward us, sparkling. Warm light on their faces. The dark rock around them is empty and calm. Exactly TWO characters.`
    },

    // A última página: o polegar tem de cobrir o céu, e não fazer sinal de "legal". Resolvido pelos olhos de Axel
    {
        id: 'p16-olhos', destino: CENARIO + 'polegar-e-ceu.webp', refs: [CENA + 'p16-boca.webp', FICHA + 'axel.webp'],
        prompt: `FIRST-PERSON VIEW, as if the camera were the boy's own eyes while he lies on his back at the bottom of the shaft of the FIRST reference image, looking STRAIGHT UP. Keep the same dark lava walls in one-point perspective, but deeper, so that the disc of pale blue sky in the EXACT CENTER of the picture is much smaller: only about one eighth of the picture height, like a coin. From the bottom border of the picture rises the boy's OWN forearm (brick-red clay jacket sleeve) and his closed medium-brown clay hand, seen from the back, close to the camera, with the THUMB stretched up. The tip of the THUMB is exactly IN FRONT of the disc of sky and covers almost ALL of it: only a thin bright crescent of blue light peeks out around the nail. A soft warm golden glow from a lantern lights the arm and the lower left of the rock. No face, no other people.`
    },
    {
        id: 'p16-fundo2', destino: CENA + 'p16-fundo.webp', refs: [CENA + 'p16-fundo.webp', FICHA + 'axel.webp'],
        prompt: `Repaint the FIRST reference image EXACTLY as it is: same dark rock, lit lantern, sleeping uncle with the bread near him, big red-haired man resting against the wall. ONLY TWO CHANGES: 1. the boy lying on his back in the middle has BOTH ARMS DOWN, his hands resting on his chest, holding a small glass THERMOMETER on a wooden board (no numbers); no raised arm, no thumb. 2. The opening of the shaft at the top is much SMALLER and farther away: a tiny round disc of pale blue sky like a coin, completely visible inside the picture, with dark rock all around it. Exactly THREE characters.`
    },

    // O braço de Axel como camada: por cima da boca do poço animada, o polegar cobre o céu no tamanho certo
    {
        id: 'p16-braco', destino: CENA + 'camadas/p16-braco.webp', camada: true, refs: [CENARIO + 'polegar-e-ceu.webp'], proporcao: '9:16',
        prompt: `Repaint ONLY the boy's forearm and hand of the reference image: the brick-red clay jacket sleeve coming up from the bottom border, and the closed medium-brown clay fist with the THUMB stretched straight UP, same pose, same clay with fingerprints, with a soft warm light from the lower left. It is vertical, centered, and fills most of the height of the picture. Behind it, everything is pure flat magenta #FF00FF: no rock, no sky, no shadow.`
    },

    // Correções do crítico de arte e da proteção
    {
        id: 'p10-vista', destino: CENA + 'p10-vista.webp', refs: [CENA + 'p10-real.webp', CENARIO + 'torre-de-costas.webp'],
        prompt: `SCENE, NO PEOPLE: the view from the top of the high tower, straight ahead over the harbor of the reference images, as seen by somebody standing there. In the EXACT CENTER of the picture, far away on the calm blue clay sea, ONE single tiny sailing ship with white sails, only about one tenth of the picture height, floating clearly on the water BELOW the horizon line. Below: tiny red roofs and the little harbor, very far down. Big soft white clay clouds in a blue sky. At the very bottom border, a thick wooden handrail crosses the whole picture. No other ships or boats near the center. No hands, no people.`
    },
    {
        id: 'p10-mesa', destino: CENA + 'p10-bussolas.webp', refs: [CENA + 'p10-bussolas.webp', CENA + 'p8-real.webp'],
        prompt: `Repaint the FIRST reference image EXACTLY as it is: same girl and boy, poses, table, map and the two identical compasses with both red tips pointing up. ONLY ONE CHANGE: the plain grey background becomes the cozy STUDY of the SECOND reference image, softly out of focus in warm daylight: wooden shelves with books and crystals, a plant, a window. Exactly TWO characters.`
    },
    {
        id: 'p13-rocha', destino: CENA + 'p13-real.webp', refs: [CENA + 'p13-real.webp', CENA + 'p12-pocos.webp'],
        prompt: `Repaint the FIRST reference image with the same crater, pointed peak, grey sky, and the same two characters in the same poses. CHANGE THE ROCK: it must NOT look like a gravestone or a cut slab. It is now a huge NATURAL BOULDER of dark grey lava, WIDER than tall, irregular and rounded, leaning a little, half sunk in the ground, with bumps, ledges and a jagged top, higher than the boy. Its face toward the camera is fairly flat and smooth in the middle, COMPLETELY EMPTY: NO carving, NO marks, NO letters. The boy's fingertip touches it. In the ground between the boy and the background there are the THREE natural dark holes of the SECOND reference image, partly visible.`
    },
    {
        id: 'p15-pocos', destino: CENA + 'p15-nuvens.webp', refs: [CENA + 'p15-nuvens.webp', CENA + 'p12-pocos.webp'],
        prompt: `Repaint the FIRST reference image EXACTLY as it is: same clouds, crater, uncle on the rock scolding the clouds, stone shelter with the big red-haired man and the boy. ONLY TWO CHANGES: 1. add the THREE natural jagged dark holes of the SECOND reference image on the crater floor, small, in the background and on the left, far from the characters; 2. add the single sharp POINTED PEAK of the SECOND reference image on the far rim, on the left. Exactly THREE characters.`
    },
    {
        id: 'p15-corda', destino: CENA + 'p15-botas.webp', refs: [CENA + 'p15-botas.webp'],
        prompt: `Repaint the reference image with the same ground, light and the same long triangular shadow whose sharp tip touches exactly the edge of the hole. CHANGES: 1. the three pairs of boots stand FARTHER BACK from the hole, at the top right of the picture, smaller, well away from the edge, with empty safe ground between them and the hole; 2. the middle pair (teal coat) has clearly LONGER legs than the small pair on the right (brick-red jacket), and the pair with grey fur cuffs is the biggest. Exactly SIX boots. No faces, no hands.`
    },

    // Revisão do autor (Issue #136): no domingo de manhã Axel ainda está de pijama, e por isso corre atrás da calça
    {
        id: 'p1-domingo', destino: CENA + 'p1-real.webp', refs: [CENA + 'p1-real.webp', CENA + 'p1-pijama.webp'],
        prompt: `Repaint the FIRST reference image EXACTLY as it is: same camera, room, door, uncle with hat and book, rug and row of stones. ONLY ONE CHANGE: the boy sitting on the rug is wearing his PAJAMAS: the same light-blue striped pajama shirt AND striped pajama trousers and the soft grey slippers he wears in the SECOND reference image. NO red jacket, NO yellow scarf, NO dark trousers, NO boots on the boy. Same face, same surprised look, same pose. Exactly TWO characters.`
    }
];

const ESTILO_CAMADA = `ART STYLE: handmade matte PLASTICINE (modeling clay) with visible fingerprints and small tool marks, like a stop-motion film prop, same as the reference image. ONE isolated element on a PURE FLAT MAGENTA #FF00FF background, with clean edges, NO white outline, NO shadow on the background, no text.`;

export default { modelo: 'gemini-nano-banana-3', estilo: ESTILO, estiloCamada: ESTILO_CAMADA, personagens: PERSONAGENS, pedidos: PEDIDOS };
export { PROVA, FICHA, CENA };
