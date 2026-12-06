// Pedidos de arte da Parte 5 de Robin Hood (29 imagens em 2 rodadas), para tools/gerar-imagens.mjs.
// Estilo C: Diorama de Papel Recortado (Paper Cut-Out Craft), 16:9 (e 4:1 2K na panorâmica p12-pano; 1:1 512px nas 3 camadas p6-fig-*),
// zero contorno preto, zero texto legível, zero tochas (sempre lanternas fechadas).
export const P1 = 'robin-hood/imagens/parte-1';
export const P2 = 'robin-hood/imagens/parte-2';
export const P3 = 'robin-hood/imagens/parte-3';
export const P4 = 'robin-hood/imagens/parte-4';
export const P5 = 'robin-hood/imagens/parte-5';

export default {
    modelo: 'gemini-3.1-flash-image',
    estilo: `FULL-BLEED edge-to-edge handcrafted 3D paper cut-out diorama illustration for a children's book, 16:9 widescreen aspect ratio (STRICTLY NO outer cardboard picture frame, NO outer mat border around the edges), made of layered textured matte craft paper, construction paper and cotton paper fibers, visible paper thickness on cut edges, soft realistic drop shadows cast between paper layers creating deep theatrical stage depth, warm storybook lighting, NO black ink outlines, NO comic book line art, tactile paper-craft aesthetic. Warm, joyful, safe for 6-year-old children. STRICTLY NO text, NO letters, NO numbers, NO words, NO signatures anywhere in the image.`,
    estiloCamada: `Single isolated 3D paper cut-out craft object centered on a completely flat, solid, uniform pure magenta background (#FF00FF), NO background scenery, NO cast shadow on the magenta background, NO black ink outlines, NO comic book line art, tactile matte craft paper texture. STRICTLY NO text, NO letters, NO halos.`,
    personagens: {
        ROBIN_SEM_ARCO: 'Robin Hood WITHOUT bow and WITHOUT arrows (STRICTLY NO bow, NO quiver, NO arrows, empty hands!): agile young man with light-medium skin, warm brown hair, green archer hood with a bright red feather, leaf-green tunic, tall brown boots',
        MARIANA_COMUM: 'Lady Mariana dressed incognito as an ordinary traveler (STRICTLY ZERO green clothing anywhere on her unless a small green cloth armband is explicitly specified): young Black woman with long dark braided hair, warm brown skin, wearing a plain earthy-brown hooded traveler cloak over simple brown-cream clothes, leather pouch secured at her waist',
        MARIANA_PANO_VERDE: 'Lady Mariana (exact look from reference): young Black woman with long dark braided hair, warm brown skin, wearing a plain earthy-brown traveler cloak/tunic with a small green cloth armband tied neatly around her arm, leather proof-pouch at her waist',
        JOAO: 'João Pequeno (exact look from reference): VERY TALL, BROAD-SHOULDERED, HEFTY gentle giant with brown beard and mustache, leaf-green shoulder capelets over brown/cream tunic, tall brown boots (NEVER skinny)',
        GRILO_VERDE: 'Grilo (exact look corrected): pre-teen pardo boy around 11–12 years old (chest-high to adults — NEVER a tiny 4-year-old toddler!), short dark curly hair, wearing a LEAF-GREEN tunic (NEVER yellow!)',
        TOME: 'Mestre Tomé (exact look from reference): strong Black man with short dark hair and neat beard, wearing his flour-dusted white apron over a grey-cream shirt and leaf-green tunic',
        CLARA_VERDE: 'Clara Escarlate (exact look from P3/p15-real.webp): young white woman in her early twenties, fair skin with rosy cheeks, brown hair in a braided bun, wearing a LEAF-GREEN forest archer tunic paired with her signature vivid scarlet-red short cloth neckerchief tied around her neck',
        MARTA_VERDE: 'Mestra Marta (exact look from P3/p15-real.webp): 55-year-old Asian woman with silver-streaked dark hair in a practical bun, wearing the LEAF-GREEN forest tunic underneath her beloved crisp white chef apron',
        CAUA_SEM_ALAUDE: 'Cauã without his lute (STRICTLY NO lute, empty hands, NO musical instrument): respectful, dignified Indigenous Brazilian young-adult minstrel man in his early twenties, warm bronze-brown skin, straight dark shoulder-length hair, friendly open smile, wearing simple practical earth-toned traveler linen tunic and woven shoulder strap (STRICTLY NO feathered headdress, NO face paint, NO loincloth)',
        XERIFE: 'Sheriff of Nottingham (exact look from reference): ornate purple puffed-sleeve tunic, purple cloak, purple feathered hat',
        REI: 'King Richard (exact look from P1/p1-real.webp and P4/p11-real.webp): normal proportional royal king (NO body caricature!) with golden crown and rich velvet robes, lounging or dozing comfortably on plush palace cushions',
        RAINHA: 'Queen Eleanor (Rainha Leonor, exact look from P4/p11-real.webp): dignified, intelligent warm-hearted queen in her thirties, graceful golden crown, rich deep-blue and gold layered paper gown, observant kind eyes',
        MORDOMO: 'Castle Head Butler (Mordomo, exact look from P3/p10-real.webp): tall, thin white man with a pompous upturned nose, wearing stiff dark formal butler coat and high collar',
        ROSA: 'Dona Rosa do Prado (exact look from P4/p7-real.webp and P4/p9-real.webp): warm, dignified parda/Black community farmer leader in her early fifties, warm brown skin, dark curly hair tied neatly under a simple ochre-yellow patterned cloth headscarf, kind strong expressive eyes, wearing practical clean mended terracotta-brown and cream rustic linen farm work clothes with an apron and sturdy worn boots, with her gentle brown mule pulling a small patched wooden farm cart (STRICTLY NO ragged clothes, NO armor)',
        GISBERTO: 'Gisberto the Tracker (exact look from P4/p13-real.webp): lean, serious, sharp-eyed competent tracker wearing a hooded dark charcoal-grey forest cloak and soft quiet leather boots (focused, NOT goofy, STRICTLY NO weapons, NO blades)',
        DAVI: 'Davi the gate guard (exact look from P4/p2-real.webp): young white palace guard in grey metal armor and grey helmet (or helmet resting beside him when off duty), earnest face that blushes bright tomato-red easily',
        DONA_NINA: 'Dona Nina (Davi’s mother): warm white village woman around 55 years old, greying braided hair, brown woven shawl over simple clean village dress, a green cloth armband tied on her arm',
        SEU_JUCA: 'Seu Juca (exact look from P4/p17-real.webp): cheerful elderly white basket-maker with a fluffy cotton-white mustache, wearing simple rustic prison/village tunic, holding and playing a shiny silver pocket harmonica (gaita)',
        BASTIAO: 'Bastião the jailer (exact look from P4/p17-stage-4.webp): friendly white prison guard in simple grey guard tunic with a brass key hanging on his belt',
        ZEZE: 'Zezé (Bastião’s wife): warm Black village woman holding a closed glass-and-metal lantern up high, standing beside her two happy pardo children (no lit lanterns in small children’s hands)',
        DONA_CELESTE: 'Dona Celeste (palace head cook): white woman around 60 years old with ginger-grey hair, warm freckles, practical clean kitchen apron, holding a wooden spoon like a conductor’s baton',
        SEU_DITO: 'Seu Dito (palace baker): pardo man around 45 years old, tall, neat thin mustache, flour-dusted baker apron',
        TONHO: 'Tonho (palace laundry worker): Black young man around 25 years old, wearing a blue work apron',
        LU: 'Lu (head of the palace stables): young Asian person in practical stable clothes and sturdy riding boots',
        DONA_FILO: 'Dona Filó (palace maid, exact look from P4/p11-real.webp): older white maid wearing a neat floral mobcap and clean maid apron',
        TAINA: 'Tainá (palace guard): Indigenous young woman around 25 years old, straight dark hair tied neatly back, wearing grey metal palace armor, serious and fair expression (NO feathers, NO face paint)',
        MESTRA_HELENA: 'Mestra Helena (master goldsmith): parda woman around 65 years old, round spectacles, short white curly/coily hair, sturdy brown leather workshop apron, magnifying glass',
        JUIZ: 'Tournament Judge (from P2): short older white man wearing a modest brown tunic, carrying a round medieval wooden hand drum',
        GUARDAS_FITA: 'The two friendly white grey-armored guards from the P2 tournament (who got tangled in red ribbon)'
    },
    pedidos: [
        // =========================================================================
        // RODADA 1 (18 imagens: 15 cenas-base + 3 figuras recortadas em #FF00FF)
        // =========================================================================
        {
            id: 'p0-real',
            destino: `${P5}/p0-real.png`,
            refs: [`${P4}/p2-real.webp`, `${P4}/p13-real.webp`, `${P4}/p16-real.webp`],
            prompt: `Children's book cover diorama at twilight on a winding country hill road leading up toward Nottingham palace on the hilltop (full-bleed diorama, NO outer border).
- Foreground center: [MARIANA_COMUM] (young Black woman with long dark braids wearing a plain earthy-brown hooded cloak with STRICTLY ZERO green anywhere on her, leather proof-pouch at her waist) walking forward with calm courage, looking ahead.
- Winding up the hillside road behind her: a long peaceful procession of diverse ordinary villagers (Black, pardo/brown, Indigenous, white, Asian families and elders) carrying warm glowing CLOSED glass-and-metal lanterns (STRICTLY NO open-flame torches!) and wearing small green cloth armbands.
- Distant dark shadows to the side: strictly ONE [GISBERTO] (charcoal-grey hooded cloak, serious and sharp-eyed, NOT goofy, NO weapons) watching closely.`
        },
        {
            id: 'p1-real',
            destino: `${P5}/p1-real.png`,
            refs: [`${P4}/p16-stage-2.webp`, `${P4}/p13-real.webp`],
            prompt: `Starry night along a shallow sparkling forest stream (Riacho Fundo) bordered by smooth stepping stones and a muddy marsh bank on the far side (full-bleed diorama, NO outer border).
- Foreground right bank: [MARIANA_COMUM] (plain earthy-brown cloak, ZERO green, dripping wet from the shins down, gripping her leather pouch dry at her waist) leaping lightly from stepping stone to stepping stone away toward the right.
- Distant opposite muddy marsh bank on the left: strictly ONE [GISBERTO] (dark grey cloak, serious competent tracker, NOT goofy, NO weapons) crouching with a glowing CLOSED glass lantern, intently examining fake footprints in the mud while a plump green paper frog sits staring curiously up at him.`
        },
        {
            id: 'p2-real',
            destino: `${P5}/p2-real.png`,
            refs: [`${P4}/p7-real.webp`, `${P4}/p9-real.webp`, `${P4}/p16-real.webp`],
            prompt: `Pre-dawn cozy courtyard of the Vila do Rio community farmstead, warm glowing oil-lamp light from the open cottage door, gentle brown mule and patched wooden farm cart parked cleanly by the doorway (full-bleed diorama, NO outer border).
- CENTER FOREGROUND SIDE BY SIDE AS EQUALS: [ROSA] (exact look from P4/p7-real.webp: ochre headscarf, clean mended terracotta-brown/cream farm clothes, NOT behind Mariana!) kneeling/leaning beside [MARIANA_COMUM] (plain brown cloak, ZERO green, holding folded papers from her leather pouch), as Dona Rosa draws a route map in the dirt with a stick.
- Surrounding them in an attentive circle: a genuinely plural group of village farming families (Black, pardo/brown, Indigenous, white men, women, elders, youth) raising MANY eager hands together; on one side, an elderly farmwoman ties the very first green cloth armband around her own arm.`
        },
        {
            id: 'p3-real',
            destino: `${P5}/p3-real.png`,
            refs: [`${P4}/p11-real.webp`],
            prompt: `Warm stone palace kitchen before dawn lit by a glowing oil lamp while the tall window outside is still dark night (full-bleed diorama, NO outer border).
- CRITICAL: STRICTLY ADULTS ONLY — ZERO children working in the palace!
- Around a large wooden kitchen table holding a completely EMPTY wooden serving tray: a genuinely plural adult palace staff working joyfully together: [DONA_CELESTE] (white, ~60, ginger-grey hair, freckles, holding a wooden spoon), [SEU_DITO] (pardo, ~45, tall, thin mustache, tending a warm bread oven), [TONHO] (Black, ~25, blue apron, neatly folding a purple cloak in seven pleats), [LU] (young Asian stable master in riding boots peeking in from the stable doorway beside a gentle horse), and [DONA_FILO] (older white maid in floral mobcap from reference, arranging fresh flowers).`
        },
        {
            id: 'p4-real',
            destino: `${P5}/p4-real.png`,
            refs: [`${P4}/p7-real.webp`, `${P2}/p4-real.webp`],
            prompt: `Bright sunny morning along a bustling medieval country road passing village market stalls and a stone windmill with turning sails (full-bleed diorama, NO outer border).
- Leading in the foreground: [ROSA] riding calmly on her gentle brown mule side by side with [MARIANA_COMUM] (plain brown cloak, hood down, ZERO green), followed by diverse village farmers in a cart and on foot.
- Along the road and market: a young girl riding behind her grandmother on a donkey, a cheerful flour-dusted mustached miller, a market stallkeeper, and a small donkey wearing a green cloth ribbon tied neatly on its HALTER/BRIDLE (STRICTLY NOTHING tied to its ears!).
- Green cloth bands appear naturally on several cottage doors, windows, and hats, while a few doors naturally have no green cloth.`
        },
        {
            id: 'p5-real',
            destino: `${P5}/p5-real.png`,
            refs: [`${P4}/p2-real.webp`],
            prompt: `Peaceful sunlit small stone square at the foot of Nottingham palace hill with a carved stone bench and flowering shrubs (full-bleed diorama, NO outer border).
- Seated side by side on the stone bench: [DAVI] (young white palace guard in grey metal armor from reference, helmet resting beside him on the bench, blushing bright tomato-red with embarrassment) and his mother [DONA_NINA] (white woman ~55, greying braid, brown shawl, green cloth armband).
- Tender gentle moment (NO scolding!): Dona Nina places a cloth-wrapped round cheese into Davi's open hand and warmly closes his fingers over it with both of her hands.`
        },
        {
            id: 'p6-real',
            destino: `${P5}/p6-real.png`,
            refs: [`${P4}/p7-real.webp`, `${P2}/p8-festa.webp`, `${P2}/p5-real.webp`],
            prompt: `Warm late-afternoon interior of a goldsmith's stone workshop with wooden workbenches and glowing evening light through a side window (full-bleed diorama, NO outer border).
- Foreground: [MARIANA_PANO_VERDE] (plain brown cloak with small green cloth armband, holding a completely BLANK wordless sheet of parchment and feather quill — STRICTLY NO text on paper!) standing side by side with [ROSA] (ochre headscarf, clean mended farm clothes).
- Background, still hesitant: [MESTRA_HELENA] (parda ~65, round spectacles, short white curly hair, leather apron, magnifying glass, standing beside a closed iron chest), [GUARDAS_FITA] (the two white grey-armored guards from P2), and [JUIZ] (short older white judge in brown tunic holding a wooden drum).`
        },
        {
            id: 'p6-fig-cofre',
            destino: `${P5}/p6-fig-cofre.png`,
            camada: true,
            proporcao: '1:1',
            tamanho: '512',
            prompt: `A single handcrafted 3D paper cut-out small ornate iron goldsmith's chest slightly open, with the gleaming Golden Arrow glowing brightly inside it, centered on solid flat #FF00FF magenta background.`
        },
        {
            id: 'p6-fig-fita',
            destino: `${P5}/p6-fig-fita.png`,
            camada: true,
            proporcao: '1:1',
            tamanho: '512',
            prompt: `A single handcrafted 3D paper cut-out coiled roll of vivid scarlet-red festive ribbon, centered on solid flat #FF00FF magenta background.`
        },
        {
            id: 'p6-fig-tambor',
            destino: `${P5}/p6-fig-tambor.png`,
            camada: true,
            proporcao: '1:1',
            tamanho: '512',
            prompt: `A single handcrafted 3D paper cut-out round medieval wooden hand drum with two small wooden drumsticks resting neatly across it, centered on solid flat #FF00FF magenta background.`
        },
        {
            id: 'p7-real',
            destino: `${P5}/p7-real.png`,
            refs: [`${P5}/p7-real.webp`],
            prompt: `Repaint the reference image EXACTLY as it is—same 16:9 full-bleed paper-craft diorama, same sunlit stone prison cell, same EXACT 7 Green Band friends inside (Robin without bow, tall broad-shouldered João Pequeno, 11-12yo Grilo in leaf-green, Mestre Tomé hand on Seu Juca's shoulder, Clara Escarlate, Mestra Marta, Cauã snapping fingers without lute) and Seu Juca playing his silver harmonica on the bench.
ONLY ONE surgical change on the RIGHT SIDE outside the iron bars:
- Keep the exact same friendly white jailer [BASTIAO] (grey tunic, brass key hanging at his belt, warm joyful smile), but instead of holding the coffee tray in his hands, the wooden breakfast tray with the two steaming coffee mugs now rests safely on the wooden bench right beside him, while [BASTIAO] happily holds and strums a warm wooden acoustic guitar (violão) to accompany Seu Juca's harmonica and Cauã's singing!
- Everything else inside the cell and the sunlight shaft stays 100% identical. STRICTLY ZERO text.`
        },
        {
            id: 'p8-real',
            destino: `${P5}/p8-real.png`,
            refs: [`${P4}/p1-real.webp`, `${P3}/p10-real.webp`],
            prompt: `Sunlit royal palace breakfast hall in the morning (full-bleed diorama, NO outer border).
- Center: [XERIFE] (ornate purple tunic, purple cloak, feathered purple hat) seated suspiciously at a wooden table before a breakfast tray with a steaming cup of coffee, eyeing it distrustfully before taking a sip.
- Nearby: [DONA_CELESTE] (white ~60, ginger-grey hair, apron) innocently whistling while looking up at the ceiling, and a grey-armored palace guard standing stiffly at attention with an exaggerated angelic innocent face.
- King Richard and Queen Eleanor are NOT the focus (out of view).`
        },
        {
            id: 'p9-real',
            destino: `${P5}/p9-real.png`,
            refs: [`${P4}/p11-real.webp`, `${P3}/p10-real.webp`],
            prompt: `Bright sunlit palace parlor with tall arched windows overlooking distant green rolling hills (full-bleed diorama, NO outer border).
- Foreground left-center: [RAINHA] (golden crown, deep-blue and gold gown) listening attentively eye-to-eye to [TAINA] (Indigenous young woman ~25, straight dark hair tied neatly back, grey metal palace armor, NO feathers), who holds out a folded wordless parchment receipt with a wax seal (STRICTLY NO readable text).
- Midground near kitchen doorway: [DONA_CELESTE] and [MORDOMO] whispering earnestly together.
- Distant alcove background: [REI] (normal proportional body, NO caricature!) yawning lazily on plush cushions with a plate of honey cakes balanced in his lap.
- Outside through the tall window: tiny green dots scattered across the distant village hills.`
        },
        {
            id: 'p10-real',
            destino: `${P5}/p10-real.png`,
            refs: [`${P4}/p10-real.webp`, `${P4}/p11-real.webp`],
            prompt: `Two-part lively daytime scene in Nottingham (split naturally between palace terrace on the left and sunny town square on the right, full-bleed diorama, NO outer border).
- Left (palace terrace): [XERIFE] slamming a stamp forcefully onto a parchment scroll that stays 100% BLANK WHITE (zero ink mark, STRICTLY NO text!) while [REI] (normal proportional body, NO caricature) dozes on cushions behind him.
- Right (sunny market square): a town crier standing on a wooden crate whispering quietly, grey-armored guards standing peacefully with their spears UPRIGHT POINTING TO THE SKY while singing mothers and grandmothers smile (one mother gently straightens her guard son's helmet), and a cheerful market vendor placing a lightweight folded paper hat on a little donkey's head while a genuinely plural crowd laughs and sings.`
        },
        {
            id: 'p11-real',
            destino: `${P5}/p11-real.png`,
            refs: [`${P4}/p17-real.webp`, `${P4}/p7-real.webp`, `${P2}/p8-festa.webp`],
            prompt: `Starry night along a winding country dirt road between dark hills, with a distant stone prison building on one side showing a warm lit high barred window (full-bleed diorama, NO outer border).
- Along the road: a genuinely plural crowd of village families (Black, pardo/brown, Indigenous, white, Asian adults, elders with walking canes, children held safely in arms or on parents' shoulders) wearing green cloth armbands and holding UNLIT/LOW CLOSED glass-and-metal lanterns (STRICTLY NO open-flame torches!).
- Leading at the front side by side: [MARIANA_PANO_VERDE], [ROSA] (ochre headscarf, walking beside her mule), [MESTRA_HELENA], [JUIZ], and [GUARDAS_FITA].
- Near the front beside adults: diverse children holding TWO rolled/unfurled bright green cloth banners that are 100% SOLID BLANK GREEN (STRICTLY ZERO painted letters, ZERO text!).`
        },
        {
            id: 'p12-real',
            destino: `${P5}/p12-real.png`,
            refs: [`${P4}/p2-real.webp`, `${P4}/p7-real.webp`],
            prompt: `Pre-dawn twilight before the EXACT SAME grand locked ornate wrought-iron palace gate on top of Nottingham hill as the FIRST reference image (full-bleed diorama, NO outer border).
- Outside the locked iron bars, standing at a respectful clear distance from the gate side by side: [MARIANA_PANO_VERDE] and [ROSA] (ochre headscarf, clean mended farm clothes), with the front rows of a genuinely plural crowd carrying glowing CLOSED glass lanterns and green cloth armbands behind them.
- Behind the locked iron bars: [DAVI] and his partner grey-armored guard crossing their spears firmly (clanc!) across the closed gate.`
        },
        {
            id: 'p12-pano',
            destino: `${P5}/p12-pano.png`,
            refs: [`${P4}/p2-real.webp`, `${P4}/p7-real.webp`, `${P4}/p11-real.webp`],
            proporcao: '4:1',
            tamanho: '2K',
            prompt: `ULTRA-WIDE PANORAMIC 4:1 ASPECT RATIO (a single continuous horizontal theatre backdrop read from LEFT to RIGHT — STRICTLY NO split panels, NO outer border, pre-dawn sky just beginning to brighten softly at the horizon).
- LEFT HALF (the wide hillside road): a vast, genuinely plural crowd of villagers (Black, pardo/brown, Indigenous, white, Asian men, women, elders with canes, [DONA_NINA] wearing a green armband and winking warmly, [MESTRA_HELENA], [JUIZ] raising his drum, [GUARDAS_FITA], and children safely in the middle/back on parents' shoulders or in arms — NEVER in front of spears!) holding glowing CLOSED glass lanterns (NO torches!) and green armbands, leaving clear visible open ground before the gate.
- CENTER-RIGHT (the grand palace gate): [MARIANA_PANO_VERDE] and [ROSA] standing calmly side by side at a respectful distance before the STILL-CLOSED wrought-iron palace gate, while [DAVI] and his partner guard stand behind the bars holding their spears UPRIGHT WITH POINTS TO THE SKY!
- FAR RIGHT (palace walls and high windows): palace workers in clean work clothes ([DONA_CELESTE], [SEU_DITO], [TONHO], [LU], [DONA_FILO]) smiling happily from lower windows, [RAINHA] watching from a high palace window with shining eyes, and [REI] (normal body, NO caricature) waking up startled and dropping a honey cake!`
        },
        {
            id: 'p12-amanhecer',
            destino: `${P5}/p12-amanhecer.png`,
            refs: [`${P5}/p12-amanhecer.webp`],
            prompt: `Repaint the reference image EXACTLY as it is—same 16:9 full-bleed paper-craft diorama, same radiant golden sunrise over the hill, same plural crowd singing on the left, same Mariana and Dona Rosa side by side in the center before the STILL-CLOSED wrought-iron palace gate, same Queen Eleanor watching warmly from the high arched stone window on the upper right.
ONLY ONE surgical change on the LOWER RIGHT in front of the outer stone palace wall:
- COMPLETELY REMOVE King Richard (the crowned king in green robe), the young Asian worker (Lu), and the white maid (Dona Filó) from standing outside on the lower right! The King is STILL INSIDE the palace and MUST NOT appear outside!
- On the lower right beside the closed wrought-iron gate, keep ONLY the two grey-armored palace guards (Davi and his partner, both holding their spears UPRIGHT pointing to the sky, smiling warmly) next to the plain stone palace wall and wildflowers/foliage. Everything else stays identical. STRICTLY ZERO text.`
        },

        // =========================================================================
        // RODADA 2 (11 etapas stage-* ancoradas nas bases aprovadas da Rodada 1)
        // =========================================================================
        {
            id: 'p3-stage-1',
            destino: `${P5}/p3-stage-1.png`,
            refs: [`${P5}/p3-real.webp`],
            prompt: `EXACT SAME camera angle, lighting, stone palace kitchen before dawn, and EXACT SAME 5 adult workers ONLY (STRICTLY ZERO children!) as the FIRST reference image: [DONA_CELESTE], [SEU_DITO], [TONHO], [LU], and [DONA_FILO].
Progressive Stage 1 (Steaming Coffee Mug):
- Placed neatly on the wooden serving tray is a single steaming ceramic mug of fresh coffee.
- [DONA_CELESTE] smiles warmly with one finger gently against her lips in playful quietness.`
        },
        {
            id: 'p3-stage-2',
            destino: `${P5}/p3-stage-2.png`,
            refs: [`${P5}/p3-real.webp`],
            prompt: `EXACT SAME camera angle, lighting, stone palace kitchen before dawn, and EXACT SAME 5 adult workers ONLY (STRICTLY ZERO children!) as the FIRST reference image: [DONA_CELESTE], [SEU_DITO], [TONHO], [LU], and [DONA_FILO].
Progressive Stage 2 (Coffee Mug + Bowl of Bananas):
- On the wooden tray/table sit BOTH the steaming ceramic mug of coffee AND a wide wooden bowl filled with ripe yellow bananas, placed there by the adult staff.`
        },
        {
            id: 'p3-stage-3',
            destino: `${P5}/p3-stage-3.png`,
            refs: [`${P5}/p3-real.webp`, `${P4}/p11-real.webp`],
            prompt: `EXACT SAME camera angle, stone palace kitchen before dawn, and EXACT SAME 5 adult workers ONLY (STRICTLY ZERO children!) as the FIRST reference image: [DONA_CELESTE], [SEU_DITO], [TONHO], [LU], and [DONA_FILO].
Progressive Stage 3 (Coffee + Bananas + Shared Cake & Queen Listening):
- On the table sit the steaming coffee mug, the bowl of bananas, AND a warm golden cake being shared happily as the adult workers laugh softly together; tiny paper-craft musical notes float gently in the air (STRICTLY NO text!).
- Standing quietly in the stone kitchen doorway (NOT giving orders, just listening warmly): [RAINHA] (from the SECOND reference, golden crown, deep-blue and gold gown).`
        },
        {
            id: 'p6-stage-1',
            destino: `${P5}/p6-stage-1.png`,
            refs: [`${P5}/p6-real.webp`],
            prompt: `EXACT SAME camera angle, lighting, goldsmith's workshop, and EXACT SAME characters (ZERO duplicates!) as the FIRST reference image: [MARIANA_PANO_VERDE] (blank wordless sheet and quill), [ROSA], [MESTRA_HELENA], [GUARDAS_FITA], and [JUIZ].
Progressive Stage 1 (Mestra Helena Opens the Chest):
- [MESTRA_HELENA] has stepped forward beside [MARIANA_PANO_VERDE] and [ROSA], tying a green cloth band on her wrist and opening the iron chest to reveal the gleaming Golden Arrow inside.`
        },
        {
            id: 'p6-stage-2',
            destino: `${P5}/p6-stage-2.png`,
            refs: [`${P5}/p6-stage-1.webp`],
            prompt: `Repaint the FIRST reference image EXACTLY as it is—same goldsmith's workshop, Mariana, Dona Rosa, Mestra Helena on the left with the open iron chest and Golden Arrow + green wristband, and the short Judge in brown tunic with his drum. ONLY ONE change:
- The SAME TWO grey-armored guards from the background step slightly forward together smiling bashfully with small green cloth bands on their arms, and one of them holds a coiled roll of vivid scarlet-red ribbon. STRICTLY ONLY TWO guards in the entire room (ZERO extra guards!).`
        },
        {
            id: 'p6-stage-3',
            destino: `${P5}/p6-stage-3.png`,
            refs: [`${P5}/p6-real.webp`],
            prompt: `EXACT SAME camera angle, lighting, goldsmith's workshop, and EXACT SAME characters (ZERO duplicates!) as the FIRST reference image: [MARIANA_PANO_VERDE], [ROSA], [MESTRA_HELENA], [GUARDAS_FITA], and [JUIZ].
Progressive Stage 3 (The Judge Beats His Drum):
- [MESTRA_HELENA] (with open chest & Golden Arrow), [GUARDAS_FITA] (with red ribbon), and [JUIZ] (beating his round wooden drum happily) all stand together wearing green cloth armbands as [MARIANA_PANO_VERDE] folds her blank wordless list and tucks it neatly into her leather waist pouch.`
        },
        {
            id: 'p8-stage-1',
            destino: `${P5}/p8-stage-1.png`,
            refs: [`${P5}/p8-real.webp`, `${P4}/p11-real.webp`],
            prompt: `EXACT SAME camera angle, lighting, and sunlit royal palace breakfast hall as the FIRST reference image.
Progressive Stage 1 (Salty Coffee Spray!):
- [XERIFE] takes a sip and comically spits out a harmless funny mist spray of salty coffee with wide shocked eyes!
- Nearby: [DONA_CELESTE] stands calmly with her wooden spoon resting on her hip, and the grey-armored guard stands innocently at attention.
- Far in the peaceful background at another table: [REI] and [RAINHA] (normal bodies, NO caricature) eat their normal sweet breakfast calmly.`
        },
        {
            id: 'p8-stage-2',
            destino: `${P5}/p8-stage-2.png`,
            refs: [`${P5}/p8-real.webp`],
            prompt: `EXACT SAME palace hall architectural style as the FIRST reference image, near a tall open palace window looking out onto the stables.
Progressive Stage 2 (Wet-Horse Smelling Purple Cloak):
- [XERIFE] wears his ornate purple cloak and pinches his nose tightly with a comical grimace as playful pale-green wavy paper scent lines curl up from the cloak; peeking cheerfully through the open window behind him is a gentle brown horse.`
        },
        {
            id: 'p8-stage-3',
            destino: `${P5}/p8-stage-3.png`,
            refs: [`${P4}/p10-real.webp`, `${P5}/p8-real.webp`],
            prompt: `Sunny medieval Nottingham town square in daytime (matching the paper-craft style of the references, full-bleed diorama, NO outer border).
Progressive Stage 3 (Upside-Down Posters & Snail Patrol):
- Pasted on a stone wall: small paper posters showing ONLY an upside-down silhouette portrait of Mariana (STRICTLY ZERO readable letters, ZERO text!).
- [XERIFE] tilts his head sideways in utter confusion trying to read the upside-down picture, while behind him a grey-armored guard marches in comically slow motion behind a tiny smiling paper snail gliding ahead of him on the cobblestones.`
        },
        {
            id: 'p11-stage-1',
            destino: `${P5}/p11-stage-1.png`,
            refs: [`${P5}/p11-real.webp`],
            prompt: `Repaint the FIRST reference image with the EXACT SAME camera angle, starry night country road, distant prison with lit high window, Mariana, Dona Rosa, Mestra Helena, the Judge, the two guards, and the plural crowd. Make TWO super-clear, unmistakable changes for Progressive Stage 1:
1. On the lower right, the children and adults LIFT THE FIRST 100% SOLID BLANK GREEN CLOTH BANNER HIGH ABOVE THEIR HEADS on two wooden poles (raised clearly up into the air — NOT down at waist height! STRICTLY ZERO painted letters, ZERO words, ZERO symbols on the solid green cloth!).
2. Along the front half of the crowd (including Dona Rosa, Mariana's companions, and the front families), many CLOSED glass lanterns glow brightly warm golden yellow, illuminating their smiling faces (STRICTLY CLOSED glass lanterns, NEVER open torches!).`
        },
        {
            id: 'p11-stage-2',
            destino: `${P5}/p11-stage-2.png`,
            refs: [`${P5}/p11-real.webp`, `${P5}/p7-real.webp`],
            prompt: `EXACT SAME camera angle, starry night country road, distant prison with lit high window, and plural crowd as the FIRST reference image.
Progressive Stage 2 (Both Blank Banners Raised, Whole River of Lanterns Lit & Cell Window):
- BOTH 100% SOLID BLANK GREEN cloth banners are raised high (STRICTLY ZERO painted letters, ZERO text!), and the ENTIRE winding river of CLOSED glass lanterns glows warmly all the way to the distant horizon (NO torches!).
- Leading at the front: [MARIANA_PANO_VERDE], [ROSA], [MESTRA_HELENA], [JUIZ], and [GUARDAS_FITA].
- Clearly visible at the lit high barred prison window: the smiling Green Band friends ([GRILO_VERDE] 11–12yo in leaf-green tunic perched on VERY TALL BROAD-SHOULDERED [JOAO]'s shoulders, [ROBIN_SEM_ARCO], [CAUA_SEM_ALAUDE]), while outside the prison gate [BASTIAO] (white jailer with brass key) waves with his whole arm toward [ZEZE] (Black woman holding a closed lantern high) and her two happy pardo children.`
        }
    ]
};
