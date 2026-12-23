// Pedidos de arte das panorâmicas animadas da Parte 6 de Robin Hood (Caps. 75, 76, 83, 85 e 86), para
// tools/gerar-imagens.mjs. Quem executa: siga docs/arquivo/PLANO-PANORAMICAS-ROBIN-HOOD-PARTE-6.md, passo a passo e
// rodada por rodada (as ids de cada rodada estão lá). NUNCA rode a lista inteira de uma vez: há pedidos que
// usam como referência a imagem escolhida na rodada anterior.
//
// Panorâmicas: 4:1, 2K (4128 × 1024), modelo Nano Banana 3, Batch. Camadas: fundo magenta #FF00FF, 1K, recortadas
// com tools/recortar-camada.py e, nos sprites de vários quadros, alinhadas por tools/arte/cortar-quadros.py.
// Personagens e estilo-mestre vêm da lista da Parte 6 (mesmas fichas, mesmo papel recortado).
import base, { P5, P6 } from './robin-hood-parte-6.mjs';

// Onde o executor guarda o PNG bruto escolhido de cada rodada (fora do Git), para servir de referência à próxima
const ESC = '.cache-arte/rh6-pano-escolhidas';
const CAM = `${P6}/camadas`;

const PANO = `ULTRA-WIDE PANORAMIC 4:1 ASPECT RATIO: one single continuous horizontal theatre backdrop read from LEFT to RIGHT (STRICTLY NO split panels, NO vertical seams, NO repeated characters, NO outer border). Keep every important face and object between 12% and 92% of the image height (the camera zooms in and pans).`;
const EDITAR_PANO = `Edit the FIRST reference image (an ultra-wide 4:1 paper-craft panorama). Keep the EXACT SAME 4:1 framing, camera, horizon line, buildings, ground, lighting, colors, paper texture and EVERY person and object in the EXACT SAME pixel position, EXCEPT the changes listed below (this new image will be cross-faded over the first one pixel by pixel, so nothing else may move).`;
const QUADRO = (q) => `Edit the FIRST reference image (a paper-craft character cut-out on pure magenta #FF00FF). This is animation frame ${q}. Keep the EXACT SAME character, size, scale, clothing, colors, paper texture, canvas framing and the EXACT SAME position of the feet on the canvas; keep the background flat pure magenta #FF00FF with NO shadow. Change ONLY:`;

export default {
    modelo: base.modelo,
    estilo: base.estilo.replace('16:9 widescreen aspect ratio', 'ultra-wide 4:1 panoramic aspect ratio'),
    estiloCamada: base.estiloCamada,
    personagens: base.personagens,
    pedidos: [
        // =================================================================================================
        // PASSO 2 — FESTA, RODADA A (só a base; PARE e mostre ao Geraldo antes de seguir)
        // =================================================================================================
        {
            id: 'p14-pano',
            destino: `${P6}/p14-pano.png`,
            refs: [`${P6}/p14-real.webp`, `${P6}/p15-real.webp`, `${P5}/p3-real.webp`],
            proporcao: '4:1',
            tamanho: '2K',
            prompt: `${PANO}
PURE LAYERED CUT-PAPER COLLAGE DIORAMA in matte textured paper (STRICTLY NO black outlines, NO dark ink lines, NO cartoon lineart; shapes defined only by cut-paper edges and gentle paper shadows, matching the exact paper-craft style of the reference images).
A sunny festive open palace courtyard on Nottingham hill during the great people's feast (same courtyard, cobblestones, golden stone walls and colorful paper bunting flags as the reference images; bunting with ZERO letters). Warm late-afternoon sun, joyful and calm. Keep each zone tightly inside its exact horizontal band from LEFT to RIGHT (do NOT let left zones drift rightward):
1. 0%–10% (far left edge): the grand wrought-iron palace gate standing WIDE OPEN inward (tight against the left edge), a few plural villagers arriving through it, and [ROSA]'s gentle brown mule with a small patched wooden cart parked right inside the gate (within 0%–10%).
2. 10%–24%: a compact low wooden musicians' stage: [ROBIN_SEM_ARCO] blowing a shiny golden horn (NO bow, NO arrows!), [CAUA_COM_ALAUDE] strumming his lute, a drummer and a tambourine player beside them.
3. 25%–46%: one long banquet table with warm bread, fruit and clay juice jugs; ALL honored guests are SEATED on benches, wearing casual festive clothes with STRICTLY NO work aprons and NO armor ([DONA_CELESTE], [SEU_DITO], [TONHO], [LU], [DONA_FILO], [TOME], [SEU_JUCA], [DAVI] in simple tunic, [DONA_NINA], and [BASTIAO] with [ZEZE] and their two children). Nobody standing at the table.
4. 47%–67%: the central dance ground: a WIDE EMPTY CIRCLE of sunlit cobblestones in the middle (keep the circle completely EMPTY of people and objects), with plural villagers (different faces, NEVER repeating [ROSA] or anyone from the left) standing around its edge clapping and smiling.
5. 68%–79%: a clear service lane: an arched kitchen doorway in the back wall and a completely EMPTY cobblestone lane in front of it (no people in this band).
6. 80%–87%: open sunny courtyard cobblestones, completely EMPTY (nothing standing there).
7. 88%–100% (far right edge): two neat little wooden restroom huts with closed wooden doors and a small wooden bench, clean and tidy, with EMPTY ground in front of them.
STRICTLY NOT in this image: the King or former King, the Baron, the Sheriff, any guard sweeping, any broom, any apron, any armor, any weapon, any torch, any dirt or mess, any repeated character, any caricature.`
        },

        // =================================================================================================
        // PASSO 3 — FESTA, RODADA B (variante do Cap. 86 + primeiros quadros das camadas)
        // =================================================================================================
        {
            id: 'p15-pano',
            destino: `${P6}/p15-pano.png`,
            refs: [`${P6}/p14-pano.webp`, `${P6}/p15-real.webp`],
            proporcao: '4:1',
            tamanho: '2K',
            prompt: `${EDITAR_PANO}
Changes (the moment of the final song, Chapter 86):
1. Band 0%–10%: beside the open gate, [ROBIN_SEM_ARCO] (no bow, no arrows) is hanging his golden horn on a bar of the open gate, and [MARIANA_PANO_VERDE] stands smiling beside him.
2. Band 10%–25%: [ROBIN_SEM_ARCO] is no longer on the musicians' stage (leave his spot EMPTY); ONLY ONE [CAUA_COM_ALAUDE] stands at the front edge of the stage singing joyfully with his lute (STRICTLY NEVER duplicate Cauã — only ONE lute player on stage, alongside the drummer and tambourine player).
3. Band 25%–47%: the honored guests are now STANDING behind the table clapping; at the right end of the table [ROSA], [MESTRA_HELENA] and [SEU_JUCA] (playing his harmonica) talk happily.
4. Band 47%–68%: the central circle stays COMPLETELY EMPTY. On its LEFT edge: [GRILO_VERDE] (magnifying glass in his pocket) dancing beside his father [TOME], and [RAINHA_SEM_COROA] (NO crown) standing among the villagers clapping and singing. On its RIGHT edge: [JOAO] (very tall, hefty) carrying two happy children on his shoulders.
5. Bands 68%–100%: keep them exactly as they are (empty lane, empty ground, closed clean restroom huts), and add only two wooden brooms leaning neatly against the hut wall.
6. Add a few more colorful paper bunting flags overhead (ZERO letters).`
        },
        {
            id: 'p14-rei-q1',
            destino: `${CAM}/p14-rei-q1.png`,
            refs: [`${P6}/p14-real.webp`],
            camada: true,
            tamanho: '1K',
            proporcao: '1:1',
            prompt: `Full body, side three-quarter view, walking briskly toward the RIGHT: [REI_SEM_COROA] (bareheaded, normal proportional man, friendly smile) carrying with both hands a round wooden tray with a clay juice jug and two loaves of bread. Animation frame 1: LEFT foot forward touching the ground, right foot behind. The whole figure fits inside the canvas with a small margin, feet near the bottom.`
        },
        {
            id: 'p14-barao-q1',
            destino: `${CAM}/p14-barao-q1.png`,
            refs: [`${P6}/p14-real.webp`],
            camada: true,
            tamanho: '1K',
            proporcao: '1:1',
            prompt: `Full body, side three-quarter view, hurrying toward the RIGHT: [BARAO] (plump, NO caricature beyond the reference, comically worried face) carrying a wooden tray with three clay cups of juice in one hand and a clay jug in the other. Animation frame 1: LEFT foot forward touching the ground, right foot behind. The whole figure fits inside the canvas with a small margin, feet near the bottom.`
        },
        {
            id: 'p14-xerife-q1',
            destino: `${CAM}/p14-xerife-q1.png`,
            refs: [`${P6}/p14-real.webp`],
            camada: true,
            tamanho: '1K',
            proporcao: '1:1',
            prompt: `Full body, three-quarter view facing LEFT: [XERIFE] (purple outfit, purple feathered hat) playfully mopping with a long wooden-handled deck brush, a clean wooden bucket of sparkling clear water at his feet, fluffy white soap bubbles on the brush and a comical little puff of white soap bubbles on the tip of his nose, making a funny surprised expression. Animation frame 1: the wooden brush is pushed to the LEFT. Clean bright storybook scene on flat pure magenta #FF00FF.`
        },
        {
            id: 'p14-guardas-q1',
            destino: `${CAM}/p14-guardas-q1.png`,
            refs: [`${P6}/p14-real.webp`, `${P5}/p12-amanhecer.webp`],
            camada: true,
            tamanho: '1K',
            proporcao: '1:1',
            prompt: `Full body, side by side, two friendly palace guards in grey metal armor WITHOUT helmets and WITHOUT any spear or weapon (one white young man, one Black young woman), each sweeping cleanly with a straw broom and humming happily. Animation frame 1: both brooms swept to the LEFT. STRICTLY NO dust, NO sand, NO dirt, NO ground, NO shadow under the brooms or feet — ONLY floating cut-out figures on pure flat magenta #FF00FF.`
        },
        {
            id: 'p15-ciranda-q1',
            destino: `${CAM}/p15-ciranda-q1.png`,
            refs: [`${P6}/p15-real.webp`, `${P6}/p15-danca-2.webp`],
            camada: true,
            tamanho: '1K',
            proporcao: '16:9',
            prompt: `A joyful ciranda: a ROUND RING of eight dancers holding hands seen slightly from above (oval ring, wider than tall), led by [CLARA_VERDE] (scarlet neckerchief) and [MARTA_VERDE] at the front of the ring, with plural villagers (a Black elder, a pardo boy, an Indigenous young woman, a white father, an Asian girl, a parda grandmother) completing the circle. Animation frame 1: everyone stepping to the RIGHT with the left foot lifted. The whole ring fits inside the canvas with a margin; magenta also inside the middle of the ring.`
        },

        // =================================================================================================
        // PASSO 3 — FESTA, RODADA C (demais quadros; referência = o quadro 1 escolhido em ${ESC}/)
        // =================================================================================================
        { id: 'p14-rei-q2', destino: `${CAM}/p14-rei-q2.png`, refs: [`${ESC}/p14-rei-q1.png`], camada: true, tamanho: '1K', proporcao: '1:1',
            prompt: `${QUADRO(2)} the legs are in the middle of the step (passing position: both feet under the body, the right knee lifted a little) and the tray is a little higher.` },
        { id: 'p14-rei-q3', destino: `${CAM}/p14-rei-q3.png`, refs: [`${ESC}/p14-rei-q1.png`], camada: true, tamanho: '1K', proporcao: '1:1',
            prompt: `${QUADRO(3)} now the RIGHT foot is forward touching the ground and the left foot behind (the opposite step of frame 1).` },
        { id: 'p14-barao-q2', destino: `${CAM}/p14-barao-q2.png`, refs: [`${ESC}/p14-barao-q1.png`], camada: true, tamanho: '1K', proporcao: '1:1',
            prompt: `${QUADRO(2)} the legs are in the middle of the step (passing position) and the juice in the cups wobbles a little.` },
        { id: 'p14-barao-q3', destino: `${CAM}/p14-barao-q3.png`, refs: [`${ESC}/p14-barao-q1.png`], camada: true, tamanho: '1K', proporcao: '1:1',
            prompt: `${QUADRO(3)} now the RIGHT foot is forward touching the ground and the left foot behind (the opposite step of frame 1).` },
        { id: 'p14-xerife-q2', destino: `${CAM}/p14-xerife-q2.png`, refs: [`${ESC}/p14-xerife-q1.png`], camada: true, tamanho: '1K', proporcao: '1:1',
            prompt: `${QUADRO(2)} the scrub brush is now in the middle, straight down, with more white foam.` },
        { id: 'p14-xerife-q3', destino: `${CAM}/p14-xerife-q3.png`, refs: [`${ESC}/p14-xerife-q1.png`], camada: true, tamanho: '1K', proporcao: '1:1',
            prompt: `${QUADRO(3)} the scrub brush is now pushed to the RIGHT and his grimace is bigger.` },
        { id: 'p14-guardas-q2', destino: `${CAM}/p14-guardas-q2.png`, refs: [`${ESC}/p14-guardas-q1.png`], camada: true, tamanho: '1K', proporcao: '1:1',
            prompt: `${QUADRO(2)} both brooms are now swept to the RIGHT.` },
        { id: 'p15-ciranda-q2', destino: `${CAM}/p15-ciranda-q2.png`, refs: [`${ESC}/p15-ciranda-q1.png`], camada: true, tamanho: '1K', proporcao: '16:9',
            prompt: `${QUADRO(2)} everyone has both feet on the ground and the clasped hands are raised a little higher (keep the ring in the same place and size).` },
        { id: 'p15-ciranda-q3', destino: `${CAM}/p15-ciranda-q3.png`, refs: [`${ESC}/p15-ciranda-q1.png`], camada: true, tamanho: '1K', proporcao: '16:9',
            prompt: `${QUADRO(3)} everyone is stepping to the RIGHT with the RIGHT foot lifted, skirts and tunics swinging (keep the ring in the same place and size).` },

        // =================================================================================================
        // PASSO 4 — SUBIDA E PORTÃO (Caps. 75 e 76), RODADA D (bases e quadro 1 do rei)
        // =================================================================================================
        {
            id: 'p4-pano',
            destino: `${P6}/p4-pano.png`,
            refs: [`${P6}/p4-real.webp`, `${P6}/p5-antes.webp`, `${P5}/p7-real.webp`],
            proporcao: '4:1',
            tamanho: '2K',
            prompt: `${PANO}
Sunny morning on Nottingham hill. ONE wide rocky country road climbs DIAGONALLY from the LOWER-LEFT corner up to the UPPER-RIGHT: it starts at the bottom of the hill on the left and ends at the palace gate on the top right.
CRITICAL LAYOUT RULE: EVERY SINGLE PERSON in this panorama (all walking families, Dona Nina, the vendor, the mill woman) MUST stand STRICTLY ON THE UPPER / FAR SIDE (above the centerline of the road, closer to the uphill grassy bank). The ENTIRE LOWER HALF (bottom/foreground lane) of the diagonal road from x=0% to x=100% MUST BE 100% EMPTY BARE DIRT — ZERO people, ZERO feet, ZERO baskets on the lower half of the road!
From LEFT to RIGHT:
1. 0%–15% of the width: at the bottom of the hill, the small stone jail with its barred door, and [BASTIAO] at the doorway with his brass key. The road begins here, wide, near the bottom edge.
2. 15%–34%: plural village families (Black, pardo, Indigenous, white and Asian; elders with canes, children holding hands) walking uphill strictly along the UPPER edge of the road, leaving the entire lower half of the road completely empty.
3. 35%–42%: standing on the UPPER grassy edge ABOVE the road (never on the lower half), [DONA_NINA] with a basket of warm round bread, leaning slightly downward to hold out one loaf and a green cloth armband toward the EMPTY lower lane of the road.
4. 52%–58%: a market vendor (white man with a vegetable basket) standing on the UPPER side of the road talking calmly; 60%–65%: a parda woman from the mill village carrying a small flour sack on the UPPER side of the road.
5. 70%–85%: more families climbing along the UPPER side near the top, carrying green cloth armbands and CLOSED glass lanterns (NO torches).
6. 85%–100%, high on the top right: the grand wrought-iron palace gate, CLOSED, seen from the people's side, with the palace stone wall around it.
STRICTLY NO king, NO hooded traveler, NO weapons, NO caricature, NO person on the lower/foreground half of the road.`
        },
        {
            id: 'p5-pano-antes',
            destino: `${P6}/p5-pano-antes.png`,
            refs: [`${P6}/p5-antes.webp`, `${P6}/p5-real.webp`, `${P5}/p7-real.webp`],
            proporcao: '4:1',
            tamanho: '2K',
            prompt: `${PANO}
Bright morning at the top of Nottingham hill, in front of the palace. From LEFT to RIGHT:
1. 0%–25% of the width: the tall palace stone wall with battlements; standing on top of it, [XERIFE] (purple outfit) shouting with one arm raised; below him, two calm grey-armored guards with their spears held UPRIGHT pointing to the sky.
2. 25%–45%: a peaceful plural crowd (with green cloth armbands, CLOSED glass lanterns, NO torches), and in its front a low wooden town-crier crate with [REI_ENCAPUZADO] standing on it (deep hood still UP, a short beard visible in the shadow of the hood, a green cloth armband on his arm, a piece of bread in his hand).
3. 45%–65%: the grand wrought-iron palace gate, both leaves CLOSED; above it, to the right, a high arched window with [RAINHA_SEM_COROA] looking down calmly; [MARIANA_PANO_VERDE] and [ROSA] standing outside the gate.
4. 65%–100%: seen through and beside the gate, inside the walls: a stone path going DOWN to the right to the small stone jail with a barred door at about 90% of the width, where [BASTIAO] waits with his brass key; behind the bars, [SEU_JUCA] and the seven Green Band friends ([ROBIN_SEM_ARCO], [JOAO], [GRILO_VERDE], [TOME], [CLARA_VERDE], [MARTA_VERDE], [CAUA_SEM_ALAUDE]) waiting.`
        },
        {
            id: 'p4-rei-q1',
            destino: `${CAM}/p4-rei-q1.png`,
            refs: [`${P6}/p4-real.webp`],
            camada: true,
            tamanho: '1K',
            proporcao: '1:1',
            prompt: `Full body, side three-quarter view, walking uphill toward the RIGHT with a tired, limping step and a wincing face: [REI_ENCAPUZADO] (deep hood up, a short beard visible in the shadow of the hood, plain brown traveler cloak, empty hands, thin boots). Animation frame 1: LEFT foot forward touching the ground, body leaning forward. The whole figure fits inside the canvas with a margin, feet near the bottom.`
        },

        // =================================================================================================
        // PASSO 4 — RODADA E (variantes do portão + quadros do rei)
        // =================================================================================================
        {
            id: 'p5-pano-capuz',
            destino: `${P6}/p5-pano-capuz.png`,
            refs: [`${P6}/p5-pano-antes.webp`, `${P6}/p5-capuz.webp`],
            proporcao: '4:1',
            tamanho: '2K',
            prompt: `${EDITAR_PANO}
Changes (the hood falls):
1. On the crate: the hooded man has pulled his hood BACK: it is [REI_SEM_COROA] (King Richard bareheaded, still in the plain brown cloak with the green armband and the bread), surprised and dignified.
2. On top of the wall: [XERIFE] nearly slips backward in comical shock, his hat tilting.
3. In the crowd: [DONA_NINA] covers her mouth with both hands; the people nearest the crate look up in amazed silence.`
        },
        { id: 'p4-rei-q2', destino: `${CAM}/p4-rei-q2.png`, refs: [`${ESC}/p4-rei-q1.png`], camada: true, tamanho: '1K', proporcao: '1:1',
            prompt: `${QUADRO(2)} the legs are in the middle of the step (passing position), the body a little lower; keep the EXACT SAME calm tired expression with eyes open as frame 1 (NOT crying, NOT squinting eyes shut).` },
        { id: 'p4-rei-q3', destino: `${CAM}/p4-rei-q3.png`, refs: [`${ESC}/p4-rei-q1.png`], camada: true, tamanho: '1K', proporcao: '1:1',
            prompt: `${QUADRO(3)} now the RIGHT foot is forward touching the ground and the left foot behind.` },
        { id: 'p4-rei-q4', destino: `${CAM}/p4-rei-q4.png`, refs: [`${ESC}/p4-rei-q1.png`], camada: true, tamanho: '1K', proporcao: '1:1',
            prompt: `${QUADRO(4)} he is lifting the LEFT foot slightly with a limp, standing on the right foot (STRICTLY NO pebble, NO ground, NO shadow on the magenta background).` },
        { id: 'p4-rei-recebe', destino: `${CAM}/p4-rei-recebe.png`, refs: [`${ESC}/p4-rei-q1.png`], camada: true, tamanho: '1K', proporcao: '1:1',
            prompt: `${QUADRO('"receiving"')} facing RIGHT (same direction as frame 1), he stands still with both feet on the ground, BOTH HANDS COMPLETELY EMPTY and reaching forward open-palmed ready to receive something (STRICTLY NO bread in his hands yet), with a surprised and touched gentle smile.` },
        { id: 'p4-rei-pao-q1', destino: `${CAM}/p4-rei-pao-q1.png`, refs: [`${ESC}/p4-rei-q1.png`], camada: true, tamanho: '1K', proporcao: '1:1',
            prompt: `${QUADRO('1 (with bread)')} he now holds a round loaf of bread in his right hand and has a small green cloth armband tied on his left arm, and his face is calmer, listening.` },

        // =================================================================================================
        // PASSO 4 — RODADA F (portão aberto + quadros do rei com pão)
        // =================================================================================================
        {
            id: 'p5-pano',
            destino: `${P6}/p5-pano.png`,
            refs: [`${P6}/p5-pano-capuz.webp`, `${P6}/p5-real.webp`],
            proporcao: '4:1',
            tamanho: '2K',
            prompt: `${EDITAR_PANO}
Changes (the gate opens and the Green Band is freed):
1. Band 45%–65%: both leaves of the wrought-iron gate are now WIDE OPEN inward; in the high window, [RAINHA_SEM_COROA] smiles proudly.
2. Band 65%–100%: the jail door is OPEN, [BASTIAO] smiles beside it with his brass key; the jail behind the bars is EMPTY.
3. Band 65%–80%, just inside the open gate: [MARIANA_PANO_VERDE] (leather proof-pouch at her waist) shares a joyful group hug with [SEU_JUCA] and ALL SEVEN Green Band friends ([ROBIN_SEM_ARCO], [JOAO], [GRILO_VERDE], [TOME], [CLARA_VERDE], [MARTA_VERDE], [CAUA_SEM_ALAUDE] with NO lute).
4. [ROSA], who was outside the gate, now stands smiling just behind the hug.`
        },
        { id: 'p4-rei-pao-q2', destino: `${CAM}/p4-rei-pao-q2.png`, refs: [`${ESC}/p4-rei-q2.png`, `${ESC}/p4-rei-pao-q1.png`], camada: true, tamanho: '1K', proporcao: '1:1',
            prompt: `${QUADRO('2 (with bread)')} keep the EXACT SAME passing-step leg pose and body position from the FIRST reference image, and add ONLY the round loaf of bread in his right hand and the small green cloth armband tied on his left arm matching the SECOND reference image (calm listening face, eyes open).` },
        { id: 'p4-rei-pao-q3', destino: `${CAM}/p4-rei-pao-q3.png`, refs: [`${ESC}/p4-rei-q3.png`, `${ESC}/p4-rei-pao-q1.png`], camada: true, tamanho: '1K', proporcao: '1:1',
            prompt: `${QUADRO('3 (with bread)')} keep the EXACT SAME opposite-stride leg pose (right foot forward) and body position from the FIRST reference image, and add ONLY the round loaf of bread in his right hand and the small green cloth armband tied on his left arm matching the SECOND reference image (calm listening face, eyes open).` },
        { id: 'p4-rei-pao-q4', destino: `${CAM}/p4-rei-pao-q4.png`, refs: [`${ESC}/p4-rei-q4.png`, `${ESC}/p4-rei-pao-q1.png`], camada: true, tamanho: '1K', proporcao: '1:1',
            prompt: `${QUADRO('4 (with bread)')} keep the EXACT SAME lifted-left-foot leg pose and body position from the FIRST reference image, and add ONLY the round loaf of bread in his right hand and the small green cloth armband tied on his left arm matching the SECOND reference image (calm listening face, eyes open; STRICTLY NO pebble, NO ground, NO shadow).` },

        // =================================================================================================
        // PASSO 5 — ALDEIAS (Cap. 83), RODADA G (antes + quadro 1 do mutirão e do João)
        // =================================================================================================
        {
            id: 'p12-pano-antes',
            destino: `${P6}/p12-pano-antes.png`,
            refs: [`${P6}/p12-antes.webp`, `${P6}/p12-real.webp`],
            proporcao: '4:1',
            tamanho: '2K',
            prompt: `${PANO}
A wide sunny valley of green rolling hills with the villages of Nottingham BEFORE the community work. From LEFT to RIGHT:
1. 0%–22% of the width: the Mill Village (Vila do Moinho) with a windmill and cottages; at about 12% of the width, a simple rectangular wooden cottage schoolhouse with square windows, plain pitched roof (NO bell, NO arched windows, NO round window), doors CLOSED and NO bunting.
2. 22%–40%: a small closed wooden shed (the future healing house) and an old dry stone well with no rope.
3. 40%–62%: a DRY GREEN HILLTOP rising high above the valley, with only open grass on its top (NO barn yet), far above and away from the river.
4. 62%–85%: a winding blue river crossing the valley diagonally from top to bottom, with TWO SEPARATE, DISTINCT OLD BROKEN WOODEN BRIDGES crossing the river at two different spots (Bridge 1 further back at ~72% of the width, and Bridge 2 further forward at ~80% of the width): BOTH Bridge 1 AND Bridge 2 are clearly snapped in the middle with wide open gaps of blue water and broken planks fallen into the river (both impassable).
5. 85%–100%: the River Village (Vila do Rio): cottages and small fields.
Along the whole bottom of the image runs a wide EMPTY dirt path in the foreground (keep it completely EMPTY of people). Only a few small villagers far away. NO church, NO cross, NO text, NO letters.`
        },
        {
            id: 'p12-mutirao-q1',
            destino: `${CAM}/p12-mutirao-q1.png`,
            refs: [`${ESC}/p12-joao-q1.png`, `${P6}/p12-real.webp`],
            camada: true,
            tamanho: '1K',
            proporcao: '16:9',
            prompt: `Match the EXACT matte layered cut-paper collage style and flat pure magenta #FF00FF background of the FIRST reference image (STRICTLY NO black outlines, NO dark ink lines, NO ground, NO dirt, NO grass, NO pebbles, NO drop shadow under feet — ONLY floating cut-out figures on pure flat #FF00FF magenta). Full body group in strict RIGHT-FACING side profile, marching in a single-file procession from LEFT to RIGHT (CRITICAL: ALL SIX PEOPLE MUST have their noses, faces, chests, feet and strides pointing strictly toward the RIGHT edge ->, NOBODY facing left): from back to front (left to right), a white woman carrying a coil of rope, an Indigenous boy carrying a small wooden bucket, a Black elder with a wooden-handled hammer, [ROSA] carrying a woven wooden basket with medieval wooden carpenter tools (wooden mallet, simple hand saw, wooden pegs — NO modern metal wrenches), and at the front [TOME] together with a parda young woman carrying ONE continuous straight wooden plank resting across both of their shoulders. Animation frame 1: EVERY person facing RIGHT with the LEFT foot forward. The whole group fits inside the canvas with a margin, feet near the bottom.`
        },
        {
            id: 'p12-joao-q1',
            destino: `${CAM}/p12-joao-q1.png`,
            refs: [`${P6}/p12-real.webp`],
            camada: true,
            tamanho: '1K',
            proporcao: '1:1',
            prompt: `Full body, front three-quarter view: [JOAO] (VERY TALL, hefty gentle giant) laughing, knees bent, crouching just before a jump, standing on a short piece of new wooden plank bridge (the plank is part of this cut-out). Animation frame 1: crouched.`
        },

        // =================================================================================================
        // PASSO 5 — RODADA H (depois + demais quadros)
        // =================================================================================================
        {
            id: 'p12-pano',
            destino: `${P6}/p12-pano.png`,
            refs: [`${P6}/p12-pano-antes.webp`, `${P6}/p12-real.webp`],
            proporcao: '4:1',
            tamanho: '2K',
            prompt: `${EDITAR_PANO}
Changes (AFTER the community work):
1. The schoolhouse (about 12% of the width): doors WIDE OPEN, colorful paper bunting flags (ZERO letters) and a small wooden sign with ONLY a picture of an open book; a few children running in. NO church, NO cross.
2. Band 22%–40%: the shed is now a cheerful healing house with open door and bundles of herbs; the old well is now a new well with fresh water, a rope and a bucket.
3. Band 40%–62%: on top of the DRY hilltop, a large sturdy wooden common grain barn (NO waterwheel, NOT touching the river).
4. Band 62%–85%: both bridges are now NEW sturdy wooden plank bridges with railings.
5. Keep the foreground dirt path completely EMPTY.`
        },
        { id: 'p12-mutirao-q2', destino: `${CAM}/p12-mutirao-q2.png`, refs: [`${ESC}/p12-mutirao-q1.png`], camada: true, tamanho: '1K', proporcao: '16:9',
            prompt: `${QUADRO(2)} everyone is in the middle of the step (passing position).` },
        { id: 'p12-mutirao-q3', destino: `${CAM}/p12-mutirao-q3.png`, refs: [`${ESC}/p12-mutirao-q1.png`], camada: true, tamanho: '1K', proporcao: '16:9',
            prompt: `${QUADRO(3)} everyone now has the RIGHT foot forward.` },
        { id: 'p12-joao-q2', destino: `${CAM}/p12-joao-q2.png`, refs: [`${ESC}/p12-joao-q1.png`], camada: true, tamanho: '1K', proporcao: '1:1',
            prompt: `${QUADRO(2)} he is in the AIR in the middle of a happy jump, feet a hand's width above the same plank, arms up, laughing (the plank stays in the same place).` }
    ]
};
