// Pedidos de arte da Parte 6 de Robin Hood (31 imagens: 16 bases + 12 etapas stage-* + 3 camadas #FF00FF),
// para tools/gerar-imagens.mjs e disparo em lotes pelo image-generator nativo.
// Estilo C: Diorama de Papel Recortado (Paper Cut-Out Craft), 16:9 (1:1 512px nas 3 camadas p10-fig-*),
// modelo Nano Banana 3 (gemini-nano-banana-3), zero contorno preto, zero texto legível, zero tochas.
export const P1 = 'robin-hood/imagens/parte-1';
export const P2 = 'robin-hood/imagens/parte-2';
export const P3 = 'robin-hood/imagens/parte-3';
export const P4 = 'robin-hood/imagens/parte-4';
export const P5 = 'robin-hood/imagens/parte-5';
export const P6 = 'robin-hood/imagens/parte-6';

export default {
    modelo: 'gemini-nano-banana-3',
    estilo: `FULL-BLEED edge-to-edge handcrafted 3D paper cut-out diorama illustration for a children's book, 16:9 widescreen aspect ratio (STRICTLY NO outer cardboard picture frame, NO outer mat border around the edges), made of layered textured matte craft paper, construction paper and visible organic cotton paper fibers, visible paper thickness on cut edges, soft realistic theatrical drop shadows cast between paper layers creating deep stage depth, warm storybook lighting, NO glossy or waxy finish, NO plastic-smooth skin, NO black ink outlines, NO comic book line art, tactile paper-craft aesthetic. Warm, joyful, safe for 6-year-old children. STRICTLY NO text, NO letters, NO numbers, NO words, NO signatures anywhere in the image.`,
    estiloCamada: `Single isolated 3D paper cut-out craft object centered on a completely flat, solid, uniform pure magenta background (#FF00FF), NO background scenery, NO cast shadow on the magenta background, NO glossy or waxy finish, NO black ink outlines, NO comic book line art, tactile matte handmade craft paper with cotton paper fibers and visible cut edges. STRICTLY NO text, NO letters, NO halos.`,
    personagens: {
        ROBIN_SEM_ARCO: 'Robin Hood WITHOUT bow and WITHOUT arrows (STRICTLY NO bow, NO quiver, NO arrows, empty hands!): agile young man with light-medium skin, warm brown hair, green archer hood with a bright red feather, leaf-green tunic, tall brown boots',
        MARIANA_PANO_VERDE: 'Lady Mariana (exact look from reference): young Black woman with long dark braided hair, warm brown skin, wearing a plain earthy-brown traveler cloak/tunic with a small green cloth armband tied neatly around her arm, leather proof-pouch at her waist',
        JOAO: 'João Pequeno (exact look from reference): VERY TALL, BROAD-SHOULDERED, HEFTY gentle giant with brown beard and mustache, leaf-green shoulder capelets over brown/cream tunic, tall brown boots (NEVER skinny)',
        GRILO_VERDE: 'Grilo (exact look from P5): pre-teen pardo boy around 11–12 years old (chest-high to adults — NEVER a tiny 4-year-old toddler!), short dark curly hair, wearing a LEAF-GREEN tunic (NEVER yellow!)',
        TOME: 'Mestre Tomé (exact look from reference): strong Black man with short dark hair and neat beard, wearing his flour-dusted white apron over a grey-cream shirt and leaf-green tunic',
        CLARA_VERDE: 'Clara Escarlate (exact look from P3/p15-real.webp and P5/p7-real.webp): young white woman in her early twenties, fair skin with rosy cheeks, brown hair in a braided bun, wearing a LEAF-GREEN forest archer tunic paired with her signature vivid scarlet-red short cloth neckerchief tied around her neck',
        MARTA_VERDE: 'Mestra Marta (exact look from P3/p15-real.webp and P5/p7-real.webp): 55-year-old Asian woman with silver-streaked dark hair in a practical bun, wearing the LEAF-GREEN forest tunic underneath her beloved crisp white chef apron',
        CAUA_SEM_ALAUDE: 'Cauã without his lute (STRICTLY NO lute, empty hands, NO musical instrument): respectful, dignified Indigenous Brazilian young-adult minstrel man in his early twenties, warm bronze-brown skin, straight dark shoulder-length hair, friendly open smile, wearing simple practical earth-toned traveler linen tunic and woven shoulder strap (STRICTLY NO feathered headdress, NO face paint, NO loincloth)',
        CAUA_COM_ALAUDE: 'Cauã WITH his recovered wooden medieval lute (exact look from P4, holding and strumming his warm wooden lute): respectful, dignified Indigenous Brazilian young-adult minstrel man in his early twenties, warm bronze-brown skin, straight dark shoulder-length hair, joyful smile, wearing simple practical earth-toned traveler linen tunic and woven shoulder strap (STRICTLY NO feathered headdress, NO face paint, NO loincloth)',
        XERIFE: 'Sheriff of Nottingham (exact look from reference): ornate purple puffed-sleeve tunic, purple cloak, purple feathered hat',
        REI: 'King Richard (exact look from P4/p11-real.webp): normal proportional royal king (NO body caricature!) with golden crown and rich velvet robes',
        REI_ENCAPUZADO: 'King Richard disguised as an ordinary hooded traveler (plain heavy earthy-brown/grey coarse traveler cloak with a deep hood pulled low over his forehead and nose, hiding his face/crown — STRICTLY NO crown visible, NO royal velvet robes)',
        REI_SEM_COROA: 'Former King Richard WITHOUT his crown (normal proportional man, NO body caricature, bareheaded without any crown, wearing simple practical dark-blue/brown noble tunic without royal velvet cape)',
        RAINHA: 'Queen Eleanor (Rainha Leonor, exact look from P4/p11-real.webp and P5/p9-real.webp): dignified, intelligent warm-hearted queen in her thirties, graceful golden crown, rich deep-blue and gold layered paper gown, observant kind eyes',
        RAINHA_SEM_COROA: 'Queen Eleanor (Rainha Leonor, exact look from P4/p11-real.webp): dignified, intelligent warm-hearted queen in her thirties, bareheaded (her golden crown is resting on the cushion below the Book of Laws, NOT on her head!), rich deep-blue and gold layered paper gown, warm proud smile',
        BARAO: 'The Wealthy Baron (exact look from P4/p5-real.webp and P4/p9-real.webp): plump pompous wealthy nobleman with grumpy/smug expression, rich burgundy velvet-toned coat with gold trim, feathered noble cap',
        MORDOMO: 'Castle Head Butler (Mordomo, exact look from P3/p10-real.webp and P5/p9-real.webp): tall, thin white man with a pompous upturned nose, wearing stiff dark formal butler coat and high collar',
        ROSA: 'Dona Rosa do Prado (exact look from P4/p7-real.webp and P5/p12-amanhecer.webp): warm, dignified parda/Black community farmer leader in her early fifties, warm brown skin, dark curly hair tied neatly under a simple ochre-yellow patterned cloth headscarf, kind strong expressive eyes, wearing practical clean mended terracotta-brown and cream rustic linen farm work clothes with an apron',
        DAVI: 'Davi the gate guard (exact look from P4/p2-real.webp and P5/p5-real.webp): young white palace guard in grey metal armor and grey helmet, earnest kind face',
        DONA_NINA: 'Dona Nina (exact look from P5/p5-real.webp): warm white village woman around 55 years old, greying braided hair, brown woven shawl over simple clean village dress, a green cloth armband tied on her arm',
        SEU_JUCA: 'Seu Juca (exact look from P5/p7-real.webp): cheerful elderly white basket-maker with a fluffy cotton-white mustache, wearing simple rustic village tunic, holding a shiny silver pocket harmonica (gaita)',
        BASTIAO: 'Bastião the jailer (exact look from P5/p7-real.webp): friendly white prison guard in simple grey guard tunic with a brass key hanging on his belt',
        ZEZE: 'Zezé (Bastião’s wife, exact look from P5): warm Black village woman standing happily beside her two smiling pardo children',
        DONA_CELESTE: 'Dona Celeste (exact look from P5/p3-real.webp): palace head cook, white woman around 60 years old with ginger-grey hair, warm freckles, practical clean kitchen apron (or resting without apron at the Cap. 85 feast)',
        SEU_DITO: 'Seu Dito (exact look from P5/p3-real.webp): palace baker, pardo man around 45 years old, tall, neat thin mustache, flour-dusted baker apron (or resting without apron at the Cap. 85 feast)',
        TONHO: 'Tonho (exact look from P5/p3-real.webp): palace laundry worker, Black young man around 25 years old, wearing a blue work apron (or resting without apron at the Cap. 85 feast)',
        LU: 'Lu (exact look from P5/p3-real.webp): head of the palace stables, young Asian person in practical stable clothes and sturdy riding boots',
        DONA_FILO: 'Dona Filó (exact look from P4/p11-real.webp and P5/p3-real.webp): older white maid wearing a neat floral mobcap and clean maid outfit',
        MESTRA_HELENA: 'Mestra Helena (exact look from P5/p6-real.webp): master goldsmith, parda woman around 65 years old, round spectacles, short white curly/coily hair, sturdy brown leather workshop apron',
        JUIZ: 'Tournament Judge (exact look from P5/p6-real.webp): short older white man wearing a modest brown tunic, carrying a round medieval wooden hand drum',
        GUARDAS_FITA: 'The two friendly white grey-armored guards from the tournament (exact look from P5/p6-stage-3.webp, wearing green cloth armbands)'
    },
    pedidos: [
        // =========================================================================
        // LOTE 1 (8 imagens: p0-real .. p4-real, incluindo p3-stage-1..3)
        // =========================================================================
        {
            id: 'p0-real',
            destino: `${P6}/p0-real.png`,
            refs: [`${P5}/p12-amanhecer.webp`],
            prompt: `Children's book cover diorama at golden sunrise on Nottingham palace hill, matching the exact paper-craft setting of the reference image (full-bleed diorama, NO outer border).
- Center-right: the grand wrought-iron palace gate is STILL CLOSED; behind the iron bars and on the stone palace walls, grey-armored guards hold their spears UPRIGHT POINTING TO THE SKY, looking thoughtfully at the people.
- Outside the closed gate on the hillside road: [MARIANA_PANO_VERDE] and [ROSA] stand calmly side by side at a respectful distance, with a genuinely plural crowd of village families (Black, pardo/brown, Indigenous, white, Asian adults, elders, children safely on parents' shoulders) wearing small green cloth armbands and holding warm glowing CLOSED glass-and-metal lanterns (STRICTLY NO torches!).
- Foreground/lower-left back path slipping quietly down from a small palace side postern door: a single mysterious hooded figure [REI_ENCAPUZADO] in a plain coarse brown traveler cloak with a deep hood pulled low hiding his face (NO crown visible), walking stealthily down toward the village.`
        },
        {
            id: 'p1-real',
            destino: `${P6}/p1-real.png`,
            refs: [`${P5}/p9-real.webp`, `${P5}/p8-real.webp`, `${P4}/p11-real.webp`],
            prompt: `Morning inside the sunlit royal palace hall with tall arched windows overlooking the hillside where a plural village crowd sings peacefully far outside (full-bleed diorama, NO outer border).
- Left-center: [XERIFE] (purple tunic, cloak, feathered hat, face glowing bright tomato-red in panic) pointing frantically toward the tall open window while shouting.
- Center: [RAINHA] (golden crown, deep-blue and gold gown) stepping calmly and firmly forward in front of [XERIFE], cutting him off with a serene raised hand.
- Right: [REI] (normal proportional body, golden crown, velvet robes) sitting thoughtfully in his armchair looking toward the window for the first time, with one golden honey cake lying dropped on the patterned rug beside his feet.`
        },
        {
            id: 'p2-real',
            destino: `${P6}/p2-real.png`,
            refs: [`${P5}/p9-real.webp`, `${P5}/p3-real.webp`, `${P5}/p8-real.webp`],
            prompt: `Inside the royal palace hall near a tall wooden doorway (full-bleed diorama, NO outer border).
- Center: [REI] has taken off his heavy velvet royal cape (draped over a chair beside his golden crown!) and is awkwardly pulling on a plain coarse earthy-brown hooded traveler cloak brought by [TONHO] (young Black palace worker in blue apron from the SECOND reference), pulling the deep hood clumsily down over his nose.
- Right at the partially open wooden doorway: [RAINHA] (golden crown, deep-blue and gold gown) holds the door open just a tiny crack with the calmest smile, gently blocking [XERIFE] who peers impatiently from the outer hallway.`
        },
        {
            id: 'p3-real',
            destino: `${P6}/p3-real.png`,
            refs: [`${P5}/p7-real.webp`],
            prompt: `Bright sunlit stone prison cell in the morning, EXACT SAME clean cell architecture and warm sunlight shaft as the reference image (STRICTLY NO chains, NO shackles, NO dark dungeon gloom; full-bleed diorama, NO outer border).
- Right side outside the unlocked iron-barred cell door: [BASTIAO] (friendly white jailer in grey tunic with brass key at his belt) holding the iron gate open and winking warmly as [REI_ENCAPUZADO] (plain coarse brown traveler cloak with deep hood pulled low hiding his face, NO crown visible) steps inside.
- Inside the bright cell (CRITICAL EXACT INVENTORY: STRICTLY NO Mariana inside! Cauã has ZERO lute! Robin has ZERO bow!): EXACTLY SEVEN Green Band friends plus [SEU_JUCA] (cheerful white elder with silver pocket harmonica) looking curiously and warmly at the hooded guest: [ROBIN_SEM_ARCO] (empty hands, NO bow, NO arrows), [JOAO] (VERY TALL, BROAD-SHOULDERED, HEFTY gentle giant — NEVER skinny!), [GRILO_VERDE] (11–12 year old pardo boy in LEAF-GREEN tunic — NEVER yellow, NEVER a toddler!), [TOME] (white apron over leaf-green), [CLARA_VERDE] (leaf-green tunic + scarlet neckerchief), [MARTA_VERDE] (leaf-green tunic + white apron), and [CAUA_SEM_ALAUDE] (empty hands, STRICTLY NO lute!).`
        },
        {
            id: 'p3-stage-1',
            destino: `${P6}/p3-stage-1.png`,
            refs: [`${P6}/p3-real.webp`],
            prompt: `EXACT SAME camera angle, lighting, and sunlit stone prison cell backdrop as the reference image (STRICTLY NO Mariana, Cauã has ZERO lute, Robin has ZERO bow, NO chains).
Complete inventory inside cell: EXACTLY SEVEN Green Band friends ([ROBIN_SEM_ARCO], VERY TALL BROAD-SHOULDERED HEFTY [JOAO], 11–12yo [GRILO_VERDE] in leaf-green, [TOME], [CLARA_VERDE], [MARTA_VERDE], [CAUA_SEM_ALAUDE]), [SEU_JUCA] with silver harmonica, [REI_ENCAPUZADO] (hood still up hiding his face), and [BASTIAO] smiling at the cell gate.
Progressive Stage 1 (Welcoming the Guest with a Stool):
- The seven friends and [SEU_JUCA] open a warm welcoming semicircle around [REI_ENCAPUZADO], and VERY TALL BROAD-SHOULDERED HEFTY [JOAO] gently places and offers a simple rustic wooden stool for the hooded guest to sit down.`
        },
        {
            id: 'p3-stage-2',
            destino: `${P6}/p3-stage-2.png`,
            refs: [`${P6}/p3-real.webp`],
            prompt: `EXACT SAME camera angle, lighting, and sunlit stone prison cell backdrop as the reference image (STRICTLY NO Mariana, Cauã has ZERO lute, Robin has ZERO bow, NO chains).
Complete inventory inside cell: EXACTLY SEVEN Green Band friends ([ROBIN_SEM_ARCO], VERY TALL BROAD-SHOULDERED HEFTY [JOAO], 11–12yo [GRILO_VERDE] in leaf-green, [TOME], [CLARA_VERDE], [MARTA_VERDE], [CAUA_SEM_ALAUDE]), [SEU_JUCA], [REI_ENCAPUZADO] (hood still up), and [BASTIAO] smiling by the gate.
Progressive Stage 2 (Sharing Bread, Harmonica & Singing):
- [REI_ENCAPUZADO] is seated on the wooden stool holding a piece of fresh shared bread and a wooden/tin cup of cool water, looking amazed at their kindness.
- [SEU_JUCA] plays his shiny silver pocket harmonica joyfully while [CAUA_SEM_ALAUDE] sings cheerfully with empty hands snapping his fingers to the beat (STRICTLY NO lute!), and the rest of the Green Band clap along warmly.`
        },
        {
            id: 'p3-stage-3',
            destino: `${P6}/p3-stage-3.png`,
            refs: [`${P6}/p3-real.webp`],
            prompt: `EXACT SAME camera angle, lighting, and sunlit stone prison cell backdrop as the reference image (STRICTLY NO Mariana, Cauã has ZERO lute, Robin has ZERO bow, NO chains).
Complete inventory inside cell: EXACTLY SEVEN Green Band friends ([ROBIN_SEM_ARCO], VERY TALL BROAD-SHOULDERED HEFTY [JOAO], 11–12yo [GRILO_VERDE] in leaf-green, [TOME], [CLARA_VERDE], [MARTA_VERDE], [CAUA_SEM_ALAUDE]), [SEU_JUCA], [REI_ENCAPUZADO] (hood STILL up!), and [BASTIAO] watching warmly by the gate.
Progressive Stage 3 (Robin Tells the Truth About the Golden Arrow):
- [ROBIN_SEM_ARCO] (empty hands — STRICTLY NO bow, NO arrows!) leans forward warmly and mimes drawing an invisible bow toward the sky to explain the truth about the Golden Arrow and the tournament barrier.
- Seated on the stool with his hood still up, [REI_ENCAPUZADO] widens his eyes in sudden shock and realization under the edge of his hood.`
        },
        {
            id: 'p4-real',
            destino: `${P6}/p4-real.png`,
            refs: [`${P5}/p5-real.webp`, `${P5}/p12-amanhecer.webp`],
            prompt: `Sunny morning along the rocky country road winding up Nottingham hill toward the palace gate in the distance, surrounded by a peaceful plural crowd of village families walking uphill together (full-bleed diorama, NO outer border).
- Center foreground: [REI_ENCAPUZADO] (plain coarse brown traveler cloak with hood up hiding his face, NO crown) walking slowly with a tired, wincing step as pebbles press his thin boots, looking surprised and touched.
- Standing warmly beside him: [DONA_NINA] (white woman ~55, greying braid, brown shawl, green armband from FIRST reference) smiling kindly as she hands him a warm round loaf of bread and a green cloth armband to tie on his arm.`
        },

        // =========================================================================
        // LOTES 2–4 (23 imagens restantes: p5-real .. p15-real + stages + figuras)
        // =========================================================================
        {
            id: 'p5-real',
            destino: `${P6}/p5-real.png`,
            refs: [`${P5}/p12-amanhecer.webp`, `${P5}/p7-real.webp`, `${P4}/p11-real.webp`],
            prompt: `Bright sunlit courtyard just inside and outside the grand wrought-iron palace gate, which now stands WIDE OPEN (full-bleed diorama, NO outer border).
- Left-center foreground: standing atop a low wooden town-crier crate in front of the cheering plural crowd, [REI_SEM_COROA] (actually still wearing the plain brown traveler cloak with a green cloth armband tied around his arm!) pulls his hood back, revealing he is King Richard!
- High up on the palace stone wall: [XERIFE] nearly slips backward in comical shock; from a high arched palace window, [RAINHA] smiles proudly.
- Right foreground inside the opening gate: [MARIANA_PANO_VERDE] (leather proof-pouch at her waist) shares a joyful warm group hug with [SEU_JUCA] and ALL SEVEN Green Band friends ([ROBIN_SEM_ARCO], VERY TALL BROAD-SHOULDERED HEFTY [JOAO], 11–12yo [GRILO_VERDE] in leaf-green, [TOME], [CLARA_VERDE], [MARTA_VERDE], and [CAUA_SEM_ALAUDE] — ZERO lute!), while [BASTIAO] smiles behind them with his brass key.`
        },
        {
            id: 'p6-real',
            destino: `${P6}/p6-real.png`,
            refs: [`${P5}/p9-real.webp`, `${P5}/p6-stage-3.webp`, `${P4}/p11-real.webp`],
            prompt: `Grand sunlit stone palace judgment hall filled with an attentive plural crowd of villagers (Black, pardo/brown, Indigenous, white, Asian families and elders; full-bleed diorama, NO outer border).
- Center behind a long bare wooden judgment table (completely EMPTY wooden tabletop!): [RAINHA] (golden crown, deep-blue and gold gown) presiding calmly with one hand resting on the table, while [REI] (with crown, seated quietly to the side) listens.
- Left-center in front of the table: [MARIANA_PANO_VERDE] stepping forward and opening her leather waist pouch.
- Right side seated in a carved wooden accused chair: [XERIFE] (purple cloak and feathered hat) sitting stiffly and nervously.`
        },
        {
            id: 'p6-stage-1',
            destino: `${P6}/p6-stage-1.png`,
            refs: [`${P6}/p6-real.webp`],
            prompt: `EXACT SAME camera angle, lighting, grand sunlit palace judgment hall, and EXACT SAME characters as the reference image ([RAINHA] presiding at the table, [REI] seated quietly beside her, [MARIANA_PANO_VERDE], [XERIFE] in his chair, plural crowd watching).
Progressive Stage 1 (The Inked Purple Stamp on the Barrier Letter):
- [MARIANA_PANO_VERDE] has placed the unfolded barrier letter flat on the wooden judgment table: it has ONLY decorative wavy squiggles (STRICTLY ZERO readable text or letters!) and a bright, bold, ink-filled PURPLE WAX/INK STAMP clearly visible at the bottom.
- Seated in his chair on the right, [XERIFE] sweats nervously with wide eyes.`
        },
        {
            id: 'p6-stage-2',
            destino: `${P6}/p6-stage-2.png`,
            refs: [`${P6}/p6-stage-1.webp`, `${P5}/p6-stage-3.webp`, `${P3}/p10-real.webp`],
            prompt: `EXACT SAME camera angle, lighting, grand sunlit palace judgment hall, and characters as the FIRST reference image ([RAINHA] at table, [REI] beside her, [MARIANA_PANO_VERDE], [XERIFE] shrinking nervously in his chair, plural crowd).
Progressive Stage 2 (The Poster Draft & Witnesses):
- Now lying on the wooden table beside the purple-stamped letter is the torn poster draft showing a rough little drawing/squiggle (STRICTLY ZERO readable text or letters!).
- Stepping forward beside the table to testify calmly: [GUARDAS_FITA] (the two friendly white grey-armored guards with green armbands from SECOND reference) and [MORDOMO] (tall thin white butler in dark high-collar coat from THIRD reference).`
        },
        {
            id: 'p6-stage-3',
            destino: `${P6}/p6-stage-3.png`,
            refs: [`${P6}/p6-stage-2.webp`, `${P5}/p6-stage-3.webp`],
            prompt: `EXACT SAME camera angle, lighting, grand sunlit palace judgment hall, and characters as the FIRST reference image ([RAINHA], [REI], [MARIANA_PANO_VERDE], [GUARDAS_FITA], [MORDOMO], plural crowd).
Progressive Stage 3 (Golden Arrow, Sealed Receipt & Empty Sheriff's Chair):
- Standing beside the wooden table, [MESTRA_HELENA] (parda ~65, round spectacles, short white hair, leather apron, open small iron chest) lays the gleaming Golden Arrow and a folded wordless parchment receipt with a red wax seal (ZERO readable text!) onto the table alongside the stamped letter and poster draft, while [JUIZ] (short older white man in brown tunic with hand drum from SECOND reference) nods confirming.
- CRITICAL ON THE RIGHT: [XERIFE] is COMPLETELY GONE — his carved wooden chair stands 100% EMPTY as everyone looks toward it in surprise!`
        },
        {
            id: 'p7-real',
            destino: `${P6}/p7-real.png`,
            refs: [`${P6}/p6-real.webp`, `${P3}/p15-real.webp`, `${P5}/p8-real.webp`],
            prompt: `Same grand sunlit stone palace judgment hall with the plural crowd watching (full-bleed diorama, NO outer border).
- Left-center near a pulled-back heavy red velvet wall curtain: [XERIFE] discovered hiding behind the curtain, wrapped in his purple cloak with playful pale-green wavy paper scent lines (wet-horse smell!) curling up from it, sobbing comically and wiping his nose on his sleeve.
- Center: [RAINHA] (golden crown, deep-blue and gold gown) raises one firm calm hand guaranteeing everyone's right to defense, while [CLARA_VERDE] (leaf-green tunic + vivid scarlet-red neckerchief from SECOND reference) steps forward firmly with a hand raised, calmly refuting his excuses. [REI] watches gravely.`
        },
        {
            id: 'p8-real',
            destino: `${P6}/p8-real.png`,
            refs: [`${P6}/p6-real.webp`, `${P4}/p11-real.webp`, `${P5}/p8-real.webp`],
            prompt: `Same grand sunlit stone palace judgment hall filled with a joyful applauding plural crowd (full-bleed diorama, NO outer border).
- Center-left: [REI_SEM_COROA] (bareheaded, NO crown on his head!) has just handed over the golden crown, which now sits upon the head of [RAINHA] (deep-blue and gold gown), as the entire plural hall cheers and claps in acclamation.
- Center-right: bareheaded [REI_SEM_COROA] stands gravely and with quiet dignity right beside [XERIFE], whose jaw drops wide open in utter comical astonishment.`
        },
        {
            id: 'p9-real',
            destino: `${P6}/p9-real.png`,
            refs: [`${P6}/p8-real.webp`, `${P4}/p5-real.webp`, `${P4}/p7-real.webp`, `${P5}/p7-real.webp`],
            prompt: `Same grand sunlit stone palace judgment hall, suddenly hushed and attentive (full-bleed diorama, NO outer border).
- Center foreground standing tall atop a sturdy wooden bench: [GRILO_VERDE] (11–12 year old pardo boy in LEAF-GREEN tunic — NEVER yellow, NEVER a toddler!) speaking earnestly with one hand raised and calm courage.
- Standing right beside the bench as equals: [ROSA] (ochre headscarf, clean mended farm clothes) and [MARIANA_PANO_VERDE] (green armband, leather pouch).
- Facing them on the right: [BARAO] (plump pompous nobleman in burgundy gold-trimmed coat and feathered noble cap from SECOND reference) looking uncomfortable and speechless, while [RAINHA] (wearing the crown) and bareheaded [REI_SEM_COROA] and the plural crowd listen intently.`
        },
        {
            id: 'p10-real',
            destino: `${P6}/p10-real.png`,
            refs: [`${P4}/p5-real.webp`, `${P4}/p7-real.webp`, `${P4}/p11-real.webp`],
            prompt: `Sunlit open palace stone terrace overlooking wide rolling empty unplanted fields and green hills in the distance (full-bleed diorama, NO outer border).
- Left-center: [RAINHA] (golden crown, deep-blue and gold gown) standing firm and calm, while [ROSA] (ochre headscarf, clean mended farm clothes) stands beside her at center pointing toward the wide empty fields below.
- Center-back: bareheaded [REI_SEM_COROA] bowing his head respectfully in agreement.
- Right foreground: [BARAO] (burgundy gold-trimmed coat, feathered noble cap) huffing angrily and gripping a packed leather travel suitcase, ready to storm off.`
        },
        {
            id: 'p10-stage-1',
            destino: `${P6}/p10-stage-1.png`,
            refs: [`${P6}/p10-real.webp`],
            prompt: `EXACT SAME camera angle, palace stone terrace foreground, and wide rolling fields backdrop as the reference image.
Progressive Stage 1 (Gentle Rain & Families Arriving with Seeds):
- Over the wide dark fertile fields in the midground/background, a gentle silver-blue paper-craft rain falls softly from fluffy paper clouds, watering the soil as plural village farming families led by [ROSA] arrive happily carrying woven seed baskets.
- On the right corner of the terrace foreground: [BARAO] has dropped his travel suitcase on the stone floor and stands with arms crossed, grumbling, while [RAINHA] watches the fields warmly.`
        },
        {
            id: 'p10-stage-2',
            destino: `${P6}/p10-stage-2.png`,
            refs: [`${P6}/p10-stage-1.webp`],
            prompt: `EXACT SAME camera angle, palace stone terrace foreground, and wide rolling fields backdrop as the reference image.
Progressive Stage 2 (Tall Golden Cornfields):
- The rain clouds have cleared into warm golden sunshine; across the wide fields below, tall green cornstalks heavy with bright golden ears of corn grow abundantly as [ROSA] and plural village families harvest together joyfully.
- On the right corner of the terrace foreground: [BARAO] remains with arms crossed beside his suitcase on the floor, while [RAINHA] smiles proudly.`
        },
        {
            id: 'p10-stage-3',
            destino: `${P6}/p10-stage-3.png`,
            refs: [`${P6}/p10-stage-2.webp`],
            prompt: `EXACT SAME camera angle, palace stone terrace foreground, and wide rolling fields/yard backdrop as the reference image.
Progressive Stage 3 (Baskets of Corn & Happy Chickens):
- Now the sunny fields and farmyard below are bustling with woven baskets overflowing with golden corn and cheerful paper-craft chickens pecking happily on the ground, with plural families and children watching joyfully (NO heavy child labor!).
- On the right corner of the terrace: [BARAO] watches with arms crossed beside his suitcase, and [RAINHA] smiles warmly.`
        },
        {
            id: 'p10-fig-chuva',
            destino: `${P6}/p10-fig-chuva.png`,
            camada: true,
            proporcao: '1:1',
            tamanho: '512',
            prompt: `A single handcrafted 3D paper cut-out fluffy white-and-light-blue cloud with neat hanging blue paper raindrops beneath it, centered on solid flat #FF00FF magenta background.`
        },
        {
            id: 'p10-fig-milho',
            destino: `${P6}/p10-fig-milho.png`,
            camada: true,
            proporcao: '1:1',
            tamanho: '512',
            prompt: `A single handcrafted 3D paper cut-out bright golden ear of corn partially husked in layered green paper leaves, centered on solid flat #FF00FF magenta background.`
        },
        {
            id: 'p10-fig-galinha',
            destino: `${P6}/p10-fig-galinha.png`,
            camada: true,
            proporcao: '1:1',
            tamanho: '512',
            prompt: `A single handcrafted 3D paper cut-out friendly warm-brown and cream farm hen standing cheerfully, centered on solid flat #FF00FF magenta background.`
        },
        {
            id: 'p11-real',
            destino: `${P6}/p11-real.png`,
            refs: [`${P5}/p6-real.webp`, `${P5}/p7-real.webp`, `${P4}/p11-real.webp`],
            prompt: `Bright sunlit palace stone room with wooden worktables (full-bleed diorama, NO outer border).
- Left-center: [MESTRA_HELENA] (parda ~65, round spectacles, short white curly hair, leather apron) smiling warmly as she hands a shining brass-rimmed magnifying glass from a velvet case to [MARIANA_PANO_VERDE] (chief of the independent investigators) and a smaller magnifying glass to [GRILO_VERDE] (11–12 year old pardo boy in LEAF-GREEN tunic — NEVER yellow!).
- Center-right: [GRILO_VERDE] bends down laughing delightedly as he holds his magnifying glass over a tiny white speck of flour on his own boot!
- Background: [RAINHA] and a plural crowd applauding warmly.`
        },
        {
            id: 'p12-real',
            destino: `${P6}/p12-real.png`,
            refs: [`${P4}/p7-real.webp`, `${P5}/p7-real.webp`],
            prompt: `Joyful sunlit wide-angle countryside panorama of connected medieval villages flourishing together in a cooperative community effort (full-bleed diorama, NO outer border).
- Across the rolling green hills: an open-door village school with diverse happy children walking in, a cozy healing house with herb bundles, a clean stone water well with buckets of clear water near cottages, a sturdy large common grain barn high up on a dry hilltop far above the river, and newly repaired wooden plank bridges connecting Vila do Moinho and Vila do Rio.
- Foreground overlooking the thriving villages: [TOME], VERY TALL BROAD-SHOULDERED HEFTY [JOAO], and [ROSA] smiling warmly together.`
        },
        {
            id: 'p13-real',
            destino: `${P6}/p13-real.png`,
            refs: [`${P4}/p7-real.webp`, `${P5}/p11-real.webp`],
            prompt: `Bright sunny morning in the cobblestone square of Vila do Rio surrounded by cozy cottages and greenery (full-bleed diorama, NO outer border).
- Center: a genuinely plural crowd of village families (Black, pardo/brown, Indigenous, white, Asian men, women, elders, youth) gathered in a friendly open circle talking earnestly together, with [ROSA] standing respectfully among her neighbors.`
        },
        {
            id: 'p13-stage-1',
            destino: `${P6}/p13-stage-1.png`,
            refs: [`${P6}/p13-real.webp`],
            prompt: `EXACT SAME camera angle, lighting, and sunny cobblestone square of Vila do Rio as the reference image.
Progressive Stage 1 (Raising Hands to Choose Representative):
- Every single villager in the plural circle joyfully raises one arm and open hand high into the air together in a unanimous vote, pointing/turning warmly toward [ROSA] in the center, who smiles with a hand over her heart.`
        },
        {
            id: 'p13-stage-2',
            destino: `${P6}/p13-stage-2.png`,
            refs: [`${P4}/p7-real.webp`, `${P4}/p11-real.webp`],
            prompt: `Grand sunlit hall of the new House of the People (Casa do Povo) inside the open palace, with tall arched windows letting in warm daylight (full-bleed diorama, NO outer border).
- Around a large circular/long wooden council table: genuinely plural village representatives (Black, pardo/brown, Indigenous, white, Asian men, women, elders, including [ROSA] in her ochre headscarf) seated and conversing as equals.
- Center of the wooden table: a large thick leather-bound Book of Laws lying open on a wooden lectern/stand, showing completely BLANK or softly ruled wordless cream pages (STRICTLY ZERO readable text, ZERO letters!).
- Standing quietly to one side watching with respect: [RAINHA] (still wearing her golden crown here).`
        },
        {
            id: 'p13-stage-3',
            destino: `${P6}/p13-stage-3.png`,
            refs: [`${P6}/p13-stage-2.webp`],
            prompt: `EXACT SAME camera angle, lighting, and sunlit House of the People (Casa do Povo) hall backdrop as the reference image.
Progressive Stage 3 (Crown Placed BELOW the Book of Laws):
- CRITICAL PLACEMENT: On a low velvet cushion placed clearly BELOW the raised wooden stand holding the large open Book of Laws (ZERO readable text on pages!), rests the golden royal crown — visibly lower than the Book of Laws!
- Standing bareheaded ([RAINHA_SEM_COROA] — NO crown on her head!) right beside [ROSA] and the plural village representatives as equals, the Queen smiles warmly while the entire hall applauds joyfully.`
        },
        {
            id: 'p14-real',
            destino: `${P6}/p14-real.png`,
            refs: [`${P5}/p3-real.webp`, `${P5}/p7-real.webp`, `${P4}/p5-real.webp`, `${P5}/p8-real.webp`],
            prompt: `Festive sunlit open palace courtyard packed with music, colorful paper bunting flags (ZERO text!), and joyful celebration (full-bleed diorama, NO outer border).
- Foreground/left at a grand banquet table as honored guests WITHOUT work aprons: [DONA_CELESTE], [SEU_DITO], [TONHO], [LU], and [DONA_FILO] relaxing happily alongside [TOME], [SEU_JUCA], [DAVI], [DONA_NINA], and [BASTIAO] with [ZEZE] and their two pardo children.
- On a festive musicians' corner: [ROBIN_SEM_ARCO] blowing a shiny golden horn (NO bow!) and [CAUA_COM_ALAUDE] joyfully strumming his recovered wooden lute alongside drummers and tambourine players.
- Right-center performing cheerful reparation service: bareheaded [REI_SEM_COROA] and grumpy [BARAO] hurrying back and forth carrying wooden trays of juice pitchers and bread to serve the seated villagers!
- Far right beside neat wooden restroom doors: [XERIFE] (purple outfit) holding a clean wooden bucket of clear water and a long wooden scrub brush, covered up to his nose in fluffy pure-white soap bubbles and making a comical grimace (STRICTLY ZERO graphic dirt, mud, or mess — ONLY clean water, brush, and fluffy white soap foam!).`
        },
        {
            id: 'p15-real',
            destino: `${P6}/p15-real.png`,
            refs: [`${P5}/p7-real.webp`, `${P4}/p7-real.webp`, `${P5}/p6-real.webp`, `${P4}/p11-real.webp`],
            prompt: `Grand golden-hour finale celebration in the wide-open sunlit palace courtyard with the wrought-iron palace gate standing completely open behind them (full-bleed diorama, NO outer border).
- Center-left: [CAUA_COM_ALAUDE] strumming his recovered wooden lute and singing joyfully, leading a vibrant dancing circle (ciranda) of the plural community clapping and spinning together.
- In the dancing circle: [ROBIN_SEM_ARCO] and [MARIANA_PANO_VERDE] smiling side by side before the open gate; 11–12yo [GRILO_VERDE] (leaf-green tunic, small magnifying glass peeking from his pocket) dancing beside his father [TOME]; VERY TALL BROAD-SHOULDERED HEFTY [JOAO] lifting happy children safely on his shoulders; [CLARA_VERDE] (scarlet neckerchief) and [MARTA_VERDE] leading the circle dance.
- Right near the festive table: [ROSA] chatting happily with [MESTRA_HELENA] and [SEU_JUCA] playing his silver harmonica, while [RAINHA] stands right down on the courtyard cobblestones mingled among the villagers as an equal, clapping and singing along in the golden sunlight.`
        }
    ]
};
