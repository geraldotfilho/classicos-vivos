// Pedidos de arte da Parte 3 de Robin Hood (26 cenas em 4 rodadas), para tools/gerar-imagens.mjs.
// Estilo C: Diorama de Papel Recortado (Paper Cut-Out Craft), 16:9, zero contorno preto, zero texto legível.
export const P1 = 'robin-hood/imagens/parte-1';
export const P2 = 'robin-hood/imagens/parte-2';
export const P3 = 'robin-hood/imagens/parte-3';

export default {
    modelo: 'gemini-3.1-flash-image',
    estilo: `Handcrafted 3D paper cut-out diorama illustration for a children's book, 16:9 widescreen aspect ratio, made of layered textured matte craft paper, construction paper and cotton paper fibers, visible paper thickness on cut edges, soft realistic drop shadows cast between paper layers creating deep theatrical stage depth, warm storybook lighting, NO black ink outlines, NO comic book line art, tactile paper-craft aesthetic. Warm, joyful, safe for 6-year-old children. STRICTLY NO text, NO letters, NO numbers, NO words, NO signatures anywhere in the image.`,
    estiloCamada: `Single isolated 3D paper cut-out craft object centered on a completely flat, solid, uniform pure magenta background (#FF00FF), NO background scenery, NO cast shadow on the magenta background, NO black ink outlines, NO comic book line art, tactile matte craft paper texture. STRICTLY NO text, NO letters, NO halos.`,
    personagens: {
        ROBIN: 'Robin Hood (exact look from reference): agile young man with light-medium skin, warm brown hair, green archer hood with a bright red feather, leaf-green tunic, quiver of red-fletched arrows, wooden bow, tall brown boots',
        ROBIN_COMUM: 'Robin Hood dressed as an ordinary villager (strictly ZERO green clothing anywhere on him): clean-shaven agile young man with light-medium skin, warm brown hair, simple cream linen shirt, earthy brown vest, simple wide-brimmed brown villager hat, brown trousers and boots',
        ROBIN_ACOUGUEIRO: 'Robin Hood disguised as a cheerful neighborhood butcher (strictly ZERO green clothing, ZERO blood, ZERO cleavers or knives): clean-shaven young man with light-medium skin, warm brown hair, simple cream linen shirt, crisp spotless white butcher apron tied neatly around his waist, simple brown villager hat',
        BENTO: 'Mestre Bento (friendly neighborhood butcher): warm-hearted stout middle-aged man with a big welcoming smile, rosy cheeks, neat mustache, crisp spotless white butcher apron over a cream shirt, simple cap (strictly ZERO blood, ZERO knives or cleavers)',
        MARIANA: 'Lady Mariana (exact look from reference): young Black woman with long dark braided hair, warm brown skin, emerald-green forest archer tunic and bow',
        JOAO: 'João Pequeno (exact look from reference): tall broad-shouldered gentle giant with brown beard and mustache, leaf-green shoulder capelets over brown/cream tunic, tall brown boots, wooden quarterstaff',
        JOAO_DISF: 'João Pequeno disguised hilariously as "Reinaldo da Folha" (strictly ZERO green clothing anywhere on him): tall broad-shouldered giant wearing a bright crimson-red tunic, earthy brown trousers and brown boots, a GIGANTIC fluffy carrot-orange curly wool wig, an ENORMOUS false mustache with curled tips, and a comically TINY little hat balanced right on top of the giant orange wig',
        GRILO: 'Grilo (exact look from reference): pre-teen pardo boy around 11–12 years old (chest-high to adults), short dark curly hair, wearing a leaf-green tunic',
        TOME: 'Mestre Tomé (exact look from reference): strong Black man with short dark hair and neat beard, wearing his flour-dusted white apron over a grey-cream shirt',
        CLARA_VERDE: 'Clara Escarlate (exact look from P2/p15-real.webp): young white woman in her early twenties, fair skin with rosy cheeks, brown hair in a braided bun, wearing a LEAF-GREEN forest archer tunic paired with her signature vivid scarlet-red short cloth neckerchief tied around her neck',
        MARTA: 'Mestra Marta (respected head castle cook): warm, determined 55-year-old Asian woman, physically strong arms from kneading bread every day, dark hair with silver streaks tied neatly in a practical bun, crisp white chef apron over a simple practical tunic (respectful, dignified portrayal, NO stereotypes)',
        MARTA_VERDE: 'Mestra Marta now part of the Green Band: 55-year-old Asian woman with silver-streaked dark hair in a practical bun, wearing the LEAF-GREEN forest tunic underneath her beloved crisp white chef apron',
        XERIFE: 'Sheriff of Nottingham (exact look from reference): ornate purple puffed-sleeve tunic, purple cloak, purple feathered hat',
        REI: 'King Richard (exact look from P1/p1-real.webp): royal king with golden crown and rich velvet robes, lounging comfortably on plush palace cushions',
        MORDOMO: 'Castle Head Butler (Mordomo): tall, thin white man with a pompous upturned nose, wearing stiff dark formal butler coat and high collar'
    },
    pedidos: [
        // =========================================================================
        // RODADA 1 (8 cenas base independentes)
        // =========================================================================
        {
            id: 'p1-real',
            destino: `${P3}/p1-real.png`,
            refs: [`${P1}/p1-real.webp`],
            prompt: `Royal Nottingham palace chamber made of rich layered matte craft paper, plush velvet-toned paper cushions piled in front of tall draped curtains (full-bleed diorama, NO outer border).
- On the cushions: [REI] lounges comfortably without looking toward the window, holding a wooden royal stamp in one hand and stamping TWO parchment papers on a low side tray (the papers show only decorative wavy lines and a small golden arrow sketch, STRICTLY NO readable letters or words).
- Kneeling beside the cushions: [XERIFE] sweating nervously, crumpling his purple feathered hat in his hands with a theatrical poor-me puppy-dog face as he tells a tall tale.`
        },
        {
            id: 'p2-real',
            destino: `${P3}/p2-real.png`,
            refs: ['.cache-arte/robin-hood-parte-3/p2-real/2026-11-29T03-36-38.png'],
            prompt: `Repaint the FIRST reference image EXACTLY as it is—keep every single character (all six friends), their poses, faces, clothing, the Great Oak, the table, and the lighting 100% identical.
ONLY ONE CHANGE: erase all English words ("ONLY", "STRICTLY NO") from the rolled paper poster hanging over the wooden table, leaving ONLY clean plain cream paper with a small golden arrow drawing and decorative wavy squiggles (ZERO letters, ZERO words anywhere in the picture).`
        },
        {
            id: 'p3-real',
            destino: `${P3}/p3-real.png`,
            refs: [`${P1}/p2-real.webp`],
            prompt: `Sunny country dirt road outside Nottingham lined with layered paper wildflowers, green hedgerows, and distant wooden cottages.
- Center: [ROBIN_COMUM] (simple cream shirt, brown vest, plain brown hat, strictly ZERO green clothing) warmly shaking hands with [BENTO] (friendly smiling butcher in a spotless white apron).
- Beside them stands a wooden market cart pulled by a gentle brown mare: the cart is neatly lined with crisp white cloths, clean woven baskets of golden roasted meats, tidy hams, sausages, and ribs, plus a brass two-pan balance scale (STRICTLY ZERO blood, ZERO raw carcasses, ZERO knives or cleavers).`
        },
        {
            id: 'p4-real',
            destino: `${P3}/p4-real.png`,
            refs: [`${P2}/p4-real.webp`, `${P1}/p2-real.webp`],
            prompt: `Cheerful Nottingham medieval market square in warm daytime light (full-bleed diorama, NO outer border), wooden market stalls in the background.
- Center-left: the wooden butcher cart with the gentle brown mare and hanging brass two-pan balance scale. [ROBIN_ACOUGUEIRO] (spotless white apron over cream shirt, plain brown hat, ZERO green, ZERO knives) smiles joyfully behind the cart, weighing tidy paper-wrapped parcels of meat.
- Center-right: a lively, genuinely plural and diverse queue of happy town families—Black, pardo/brown, Indigenous, white, elderly grandparents, mothers, fathers, and children holding woven baskets.
- Far background: [XERIFE] in purple cloak peeking greedily around a wooden stall, rubbing his hands together.`
        },
        {
            id: 'p5-real',
            destino: `${P3}/p5-real.png`,
            refs: [`${P2}/p4-real.webp`, `${P1}/p1-real.webp`],
            prompt: `Nottingham town square in warm afternoon light, now quiet after the market rush.
- Center: the wooden butcher cart ready to depart. [ROBIN_ACOUGUEIRO] sits on the driver's bench holding the reins with a sly, innocent smile, while [XERIFE] climbs eagerly onto the bench right beside him, hugging a heavy bulging brown pouch of jingling coins tightly to his purple cloak!
- Behind them on the cobblestones: two confused grey-armored guards standing back as the Sheriff waves them to stay behind in the square.`
        },
        {
            id: 'p6-real',
            destino: `${P3}/p6-real.png`,
            refs: [`${P2}/p15-real.webp`, `${P1}/p1-real.webp`],
            prompt: `Open sunlit grassy clearing at the outer edge of Sherwood Forest (STRICTLY NO Great Oak hollow here—just open sunlit meadow, scattered forest trees, and bushes).
- Background meadow: graceful wild deer with tall antlers leaping and bounding freely across the sunlit grass.
- Foreground: [ROBIN_COMUM] has untied his white butcher apron (tossing it over the cart) and blows a gleaming golden horn held high! Emerging smiling from behind trees and bushes are [MARIANA], [JOAO], [CLARA_VERDE], [GRILO], and [TOME] in leaf-green tunics, while [XERIFE] stands frozen with his jaw dropped to his knees, clutching the coin pouch.`
        },
        {
            id: 'p7-real',
            destino: `${P3}/p7-real.png`,
            refs: [`${P2}/p15-real.webp`, `${P1}/p1-real.webp`],
            prompt: `Same open sunlit grassy clearing at the edge of Sherwood Forest (NO Great Oak hollow).
- Cheerful forest picnic banquet spread on a mossy log and grassy blanket: warm loaves of bread, sweet red apples, berries, and steaming bowls of savory soup.
- Seated awkwardly on a low tree stump: [XERIFE] with a grumpy scowl and bright red blushing ears, holding a wooden soup bowl almost scraped clean.
- Standing politely in front of him: [ROBIN] bowing playfully and holding out one open hand with a warm grin to collect the fair bill, while [MARIANA], [JOAO], [CLARA_VERDE], [GRILO], and [TOME] chuckle happily around the feast.`
        },
        {
            id: 'p8-real',
            destino: `${P3}/p8-real.png`,
            refs: ['.cache-arte/robin-hood-parte-3/p8-real/2026-11-29T03-41-54.png'],
            prompt: `Repaint the FIRST reference image EXACTLY as it is—keep Robin, Lady Mariana, the hilarious disguised giant in the center with his giant carrot-orange curly wig, tiny hat and brown trousers, Grilo rolling on the grass laughing, Clara holding her dyer's bag, Mestre Tomé on the right, and the Great Oak background 100% identical.
ONLY ONE CHANGE: COMPLETELY REMOVE the extra woman in a brown dress sitting on the far left beside Robin Hood, replacing her with natural green ferns, wildflowers, and sunlit forest trees so there are ONLY SIX friends total in the clearing.`
        },

        // =========================================================================
        // RODADA 2 (7 cenas dependentes de p4-real / p8-real + estreia de Mestra Marta)
        // =========================================================================
        {
            id: 'p4-stage-1',
            destino: `${P3}/p4-stage-1.png`,
            refs: [`${P3}/p4-real.webp`],
            prompt: `EXACT SAME camera angle, lighting, and background setting as the FIRST reference image (Nottingham market square, wooden butcher cart with brown mare, plural families in queue, Sheriff peeking in the background).
Progressive Activity Stage 1 (COSTELA — Tender Ribs delivered):
- [ROBIN_ACOUGUEIRO] leans happily forward from the cart handing a neat paper-wrapped bundle of golden roasted ribs (costela) to the first delighted family in line, while the brass two-pan balance scale tilts cheerfully.`
        },
        {
            id: 'p4-stage-2',
            destino: `${P3}/p4-stage-2.png`,
            refs: ['.cache-arte/robin-hood-parte-3/p4-stage-2/2026-11-29T03-41-54.png'],
            prompt: `Repaint the FIRST reference image EXACTLY as it is—keep Robin, the golden-brown roast on the platter, the cart, the brown mare, the hanging balance scale, the plural smiling families, and the Sheriff peeking in the background 100% identical.
ONLY ONE CHANGE: COMPLETELY REMOVE all three paper signs with text ("DELICIOSO ASSADO", "O MELHOR", "DE NOTTINGHAM") from the roof and wooden posts of the butcher cart, leaving plain clean brown wood planks on the cart roof like the rest of the cart (STRICTLY ZERO signs, ZERO text, ZERO letters anywhere in the picture).`
        },
        {
            id: 'p4-stage-3',
            destino: `${P3}/p4-stage-3.png`,
            refs: [`${P3}/p4-real.webp`],
            prompt: `EXACT SAME camera angle, lighting, and background setting as the FIRST reference image (Nottingham market square, wooden butcher cart with brown mare, plural families, Sheriff watching greedily in the background).
Progressive Activity Stage 3 (LINGUIÇA — Final Sausages & Happy Families):
- [ROBIN_ACOUGUEIRO] hands out strings of seasoned sausages (linguiça) to the last happy families in line; everyone's woven baskets are now brimming with good food at fair prices, and the whole square beams with joy.`
        },
        {
            id: 'p9-real',
            destino: `${P3}/p9-real.png`,
            refs: [`${P3}/p9-real.webp`],
            prompt: `Repaint the FIRST reference image EXACTLY as it is—keep the festive Nottingham square, raised wooden stage, plural cheering crowd, Sheriff clapping on the dais, female blacksmith, and the disguised giant's exact pose, red tunic, giant orange curly wig, curled mustache, and tiny hat 100% identical.
ONLY ONE CHANGE: change the disguised giant's trousers from green to earthy brown (matching his brown boots) so he wears STRICTLY ZERO green clothing anywhere on him.`
        },
        {
            id: 'p10-real',
            destino: `${P3}/p10-real.png`,
            refs: [`${P3}/p8-real.webp`, `${P1}/p1-real.webp`],
            prompt: `Stone castle corridor leading to a grand hall with a heavy wooden door left slightly ajar (layered grey stone paper walls, warm torchlight).
- Outside the ajar door in the corridor: [JOAO_DISF] holding stacked wicker baskets of bread and fruit, standing still as a statue and leaning one ear close to the crack in the door with wide, glowing eyes!
- Visible through the ajar doorway inside the hall: [XERIFE] pacing nervously and biting his fingernails while whispering anxiously to [MORDOMO] (tall thin butler with upturned nose in stiff dark formal coat).`
        },
        {
            id: 'p11-real',
            destino: `${P3}/p11-real.png`,
            refs: [`${P3}/p8-real.webp`],
            prompt: `Wide stone corridor of the grand castle kitchen, far away from any stove (the distant stone hearth is completely cold and unlit, ZERO fire).
- Center action (playful, non-violent balance duel): [MARTA] (strong 55-year-old Asian head cook in crisp white chef apron, silver-streaked dark hair in a bun) wields a giant wooden cooking spoon like a sword and a round pot lid like a shield! Facing her in a spirited, nimble balance duel is [JOAO_DISF] (red tunic, giant orange curly wig, tiny hat) holding his wooden quarterstaff and another pot lid.
- An open burlap sack of flour sits tipped between them, sending a comical puff of fluffy white paper flour cloud into the air around both of them as they look at each other in laughing admiration!`
        },
        {
            id: 'p13-real',
            destino: `${P3}/p13-real.png`,
            refs: [`${P3}/p8-real.webp`, `${P1}/p1-real.webp`],
            prompt: `Sheriff's private castle study bathed in warm afternoon sunlight streaming through a tall arched stone window, heavy oak desk piled with ledgers.
- Standing beside the desk on tiptoe: [JOAO_DISF] grinning in pure wonder as he holds up two pieces of parchment paper:
  1) a hand-drawn poster draft featuring ONLY a drawn arrow symbol and a bright PURPLE wax seal stamp;
  2) a folded letter featuring ONLY a simple drawn wooden barrier sketch and a PURPLE wax seal stamp.
- CRITICAL: STRICTLY NO readable text, NO letters, NO words, NO numbers on any paper or ledger!`
        },

        // =========================================================================
        // RODADA 3 (8 cenas dependentes de p9-real / p11-real + Capa)
        // =========================================================================
        {
            id: 'p0-real',
            destino: `${P3}/p0-real.png`,
            refs: [`${P3}/p4-real.webp`, `${P3}/p11-real.webp`, `${P3}/p8-real.webp`],
            prompt: `Children's book cover composition framed by a lush layered arch of green paper oak leaves from Sherwood Forest.
- Foreground left: [ROBIN_ACOUGUEIRO] smiling warmly beside a brass two-pan balance scale and a basket of golden bread and meats.
- Foreground right: [JOAO_DISF] (red tunic, gigantic carrot-orange curly wig, tiny hat) laughing side-by-side with [MARTA] (55-year-old Asian head cook in crisp white apron holding her giant wooden spoon proudly).
- Background depth: soft layered paper silhouettes of the lively Nottingham market square on one side and the grand stone castle with fluttering banners on the other, bathed in warm golden storybook light.`
        },
        {
            id: 'p9-stage-1',
            destino: `${P3}/p9-stage-1.png`,
            refs: [`${P3}/p9-real.webp`],
            prompt: `EXACT SAME camera angle, lighting, and background setting as the FIRST reference image (festive Nottingham town square, raised wooden stage, plural cheering crowd, Sheriff watching from dais).
Progressive Activity Stage 1 (FIRMA — Steady Footing):
- On the wooden stage: [JOAO_DISF] (red tunic, giant orange curly wig, curled mustache, tiny hat) plants both boots firmly and steadily on the wooden planks, crossing his quarterstaff cleanly against the skilled female blacksmith's staff in balanced, fair sport.`
        },
        {
            id: 'p9-stage-2',
            destino: `${P3}/p9-stage-2.png`,
            refs: [`${P3}/p9-real.webp`],
            prompt: `EXACT SAME camera angle, lighting, and background setting as the FIRST reference image (festive Nottingham town square, raised wooden stage, plural cheering crowd, Sheriff watching from dais).
Progressive Activity Stage 2 (GIRA — Artist's Spin Catching Tiny Hat):
- On the wooden stage: [JOAO_DISF] executes a dazzling fast spin like a circus acrobat, catching his comically tiny hat mid-air with one hand while his giant orange curls swirl! The crowd laughs and gasps in delight.`
        },
        {
            id: 'p9-stage-3',
            destino: `${P3}/p9-stage-3.png`,
            refs: [`${P3}/p9-real.webp`],
            prompt: `EXACT SAME camera angle, lighting, and background setting as the FIRST reference image (festive Nottingham town square, raised wooden stage, plural cheering crowd, Sheriff clapping wildly from dais).
Progressive Activity Stage 3 (SALTA — Agile Leap & Fair Victory):
- On the wooden stage: [JOAO_DISF] makes a light, graceful leap to the other side of the planks, raising his staff triumphantly with his tiny hat back on top! The female blacksmith steps onto the grass laughing warmly and shaking his hand/applauding his fair victory as the whole square erupts in cheers.`
        },
        {
            id: 'p12-real',
            destino: `${P3}/p12-real.png`,
            refs: [`${P3}/p11-real.webp`, `${P2}/p15-real.webp`],
            prompt: `Castle kitchen pantry doorway opening toward a sunlit window showing the kitchen delivery cart parked in the courtyard outside.
- Center: [JOAO] (WITHOUT his orange wig—his real brown beard and friendly face, still wearing the red tunic dusted lightly with white flour) shaking hands warmly in a flour-dusted handshake with [MARTA] (with a bright clever smile).
- In her other hand, [MARTA] holds up a gleaming brass spare pantry key while pointing toward the wooden delivery cart waiting in the courtyard outside.`
        },
        {
            id: 'p14-real',
            destino: `${P3}/p14-real.png`,
            refs: [`${P3}/p11-real.webp`, `${P3}/p8-real.webp`],
            prompt: `Grand stone castle main gate in bright daylight (heavy wooden and iron-studded gate doors, cobblestone courtyard).
- Center: the wooden kitchen delivery cart stacked with wicker baskets neatly covered by crisp white cloths. [MARTA] sits confidently on the driver's seat holding the reins, while [JOAO_DISF] (wearing his red tunic, giant carrot-orange curly wig, curled mustache, and tiny hat) stands beside the cart giving a serious salute while steadying his tiny hat!
- At the gate: two grey-armored guards smiling and holding back chuckles at the giant's tiny hat.`
        },
        {
            id: 'p15-real',
            destino: `${P3}/p15-real.png`,
            refs: [`${P2}/p15-real.webp`, `${P3}/p11-real.webp`],
            prompt: `EXACT SAME Sherwood Great Oak clearing stage as the FIRST reference image (massive gnarled Great Oak tree, rustic wooden log table laden with warm bread, mossy floor, sunlit canopy).
- Joyful celebration with ALL SEVEN friends raising wooden mugs around the table:
  - Center-prominent: [MARTA_VERDE] (55-year-old Asian head cook) beaming proudly in her new LEAF-GREEN forest tunic worn underneath her beloved crisp white chef apron, clinking mugs with [TOME]!
  - Around them: [ROBIN], [MARIANA], [CLARA_VERDE] (leaf-green tunic + short scarlet neckerchief), [GRILO], and [JOAO] (WITHOUT his wig—holding the gigantic carrot-orange curly wig in one hand and laughing heartily!).`
        },
        {
            id: 'p16-real',
            destino: `${P3}/p16-real.png`,
            refs: [`${P3}/p15-real.webp`, `${P3}/p13-real.webp`],
            prompt: `Repaint the FIRST reference image keeping ALL SEVEN friends (Robin, Lady Mariana, Clara Escarlate with short scarlet neckerchief, the boy Grilo, Mestra Marta in green + white apron, João Pequeno, and Mestre Tomé — keep every single one of their faces, outfits, and identities 100% identical!) and the Great Oak clearing stage.
ONLY TWO CHANGES:
1) Replace the bread and raised mugs on the wooden log table with THREE clean parchment proof papers spread neatly across the table: left, a hand-drawn poster draft with an arrow sketch and a bright PURPLE wax seal; center, a folded letter with a PURPLE wax seal; right, a crisp receipt with a small GOLDEN wax seal (STRICTLY NO text, NO letters, NO words anywhere!).
2) All seven friends lean forward eagerly looking down at the proof papers on the table with hopeful smiles, while Grilo raises one hand pointing excitedly toward the forest path ahead.`
        },

        // =========================================================================
        // RODADA 4 (3 etapas progressivas de p14-real — Cap. 40)
        // =========================================================================
        {
            id: 'p14-stage-1',
            destino: `${P3}/p14-stage-1.png`,
            refs: [`${P3}/p14-real.webp`],
            prompt: `EXACT SAME camera angle, lighting, and background setting as the FIRST reference image (grand stone castle main gate, kitchen delivery cart with [MARTA] and [JOAO_DISF], two smiling guards at the gate).
Progressive Activity Stage 1 (BOLO — Golden Cake packed):
- On top of the open front wicker basket on the cart, a delicious round golden-baked cake (bolo dourado) rests neatly beside the white cloths as [MARTA] tucks it safely in place.`
        },
        {
            id: 'p14-stage-2',
            destino: `${P3}/p14-stage-2.png`,
            refs: [`${P3}/p14-real.webp`],
            prompt: `EXACT SAME camera angle, lighting, and background setting as the FIRST reference image (grand stone castle main gate, kitchen delivery cart with [MARTA] and [JOAO_DISF], two smiling guards at the gate).
Progressive Activity Stage 2 (MEL — Golden Honey Jars packed):
- Now both the golden cake AND gleaming glass/ceramic jars of golden honey (potes de mel dourado) are nestled safely inside the wooden delivery cart's baskets, ready for the forest families.`
        },
        {
            id: 'p14-stage-3',
            destino: `${P3}/p14-stage-3.png`,
            refs: [`${P3}/p14-stage-2.webp`],
            prompt: `Repaint the FIRST reference image EXACTLY as it is—keep the EXACT SAME bright crimson-red tunic on [JOAO_DISF] (do NOT turn his tunic brown!), his giant orange curly wig and tiny hat, Mestra Marta driving the cart, the golden cake and plain unlabeled golden honey jars (STRICTLY ZERO text or labels on the jars!), and the grand open stone castle gate 100% identical.
ONLY TWO CHANGES:
1) Add a folded cream parchment letter with a bright PURPLE wax seal tucked visibly into the belt/pocket on the front of [JOAO_DISF]'s bright RED tunic (ZERO readable text on the letter).
2) Both grey-armored castle guards on the left raise one hand high waving cheerful, friendly goodbyes as the cart rolls out.`
        }
    ]
};
