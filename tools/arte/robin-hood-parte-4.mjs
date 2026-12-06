// Pedidos de arte da Parte 4 de Robin Hood (35 cenas em 3 rodadas), para tools/gerar-imagens.mjs.
// Estilo C: Diorama de Papel Recortado (Paper Cut-Out Craft), 16:9, zero contorno preto, zero texto legível.
export const P1 = 'robin-hood/imagens/parte-1';
export const P2 = 'robin-hood/imagens/parte-2';
export const P3 = 'robin-hood/imagens/parte-3';
export const P4 = 'robin-hood/imagens/parte-4';

export default {
    modelo: 'gemini-3.1-flash-image',
    estilo: `FULL-BLEED edge-to-edge handcrafted 3D paper cut-out diorama illustration for a children's book, 16:9 widescreen aspect ratio (STRICTLY NO outer cardboard picture frame, NO outer mat border around the edges), made of layered textured matte craft paper, construction paper and cotton paper fibers, visible paper thickness on cut edges, soft realistic drop shadows cast between paper layers creating deep theatrical stage depth, warm storybook lighting, NO black ink outlines, NO comic book line art, tactile paper-craft aesthetic. Warm, joyful, safe for 6-year-old children. STRICTLY NO text, NO letters, NO numbers, NO words, NO signatures anywhere in the image.`,
    estiloCamada: `Single isolated 3D paper cut-out craft object centered on a completely flat, solid, uniform pure magenta background (#FF00FF), NO background scenery, NO cast shadow on the magenta background, NO black ink outlines, NO comic book line art, tactile matte craft paper texture. STRICTLY NO text, NO letters, NO halos.`,
    personagens: {
        ROBIN: 'Robin Hood (exact look from reference): agile young man with light-medium skin, warm brown hair, green archer hood with a bright red feather, leaf-green tunic, quiver of red-fletched arrows, wooden bow, tall brown boots',
        MARIANA: 'Lady Mariana (exact look from reference): young Black woman with long dark braided hair, warm brown skin, emerald-green forest archer tunic and bow, leather pouch secured at her waist',
        MARIANA_COMUM: 'Lady Mariana dressed incognito as an ordinary traveler (STRICTLY ZERO green clothing anywhere on her): young Black woman with long dark braided hair, warm brown skin, wearing a plain earthy-brown hooded traveler cloak over simple brown-cream clothes',
        JOAO: 'João Pequeno (exact look from reference): tall broad-shouldered gentle giant with brown beard and mustache, leaf-green shoulder capelets over brown/cream tunic, tall brown boots, wooden quarterstaff',
        JOAO_AJUDANTE: 'João Pequeno dressed quietly as an ordinary helper (STRICTLY ZERO green clothing, STRICTLY ZERO orange wig): tall broad-shouldered gentle giant with brown beard and mustache, wearing a plain rustic brown-cream helper tunic and a simple wide-brimmed brown hat pulled low over his eyes',
        GRILO: 'Grilo (exact look from reference): pre-teen pardo boy around 11–12 years old (chest-high to adults), short dark curly hair, wearing a leaf-green tunic',
        TOME: 'Mestre Tomé (exact look from reference): strong Black man with short dark hair and neat beard, wearing his flour-dusted white apron over a grey-cream shirt and leaf-green tunic',
        CLARA_VERDE: 'Clara Escarlate (exact look from P3/p15-real.webp): young white woman in her early twenties, fair skin with rosy cheeks, brown hair in a braided bun, wearing a LEAF-GREEN forest archer tunic paired with her signature vivid scarlet-red short cloth neckerchief tied around her neck',
        MARTA_VERDE: 'Mestra Marta (exact look from P3/p15-real.webp): 55-year-old Asian woman with silver-streaked dark hair in a practical bun, wearing the LEAF-GREEN forest tunic underneath her beloved crisp white chef apron',
        XERIFE: 'Sheriff of Nottingham (exact look from reference): ornate purple puffed-sleeve tunic, purple cloak, purple feathered hat',
        REI: 'King Richard (exact look from P1/p1-real.webp): royal king with golden crown and rich velvet robes, lounging comfortably on plush palace cushions',
        MORDOMO: 'Castle Head Butler (Mordomo, exact look from P3/p10-real.webp): tall, thin white man with a pompous upturned nose, wearing stiff dark formal butler coat and high collar',
        CAUA: 'Cauã: respectful, dignified Indigenous Brazilian young-adult minstrel man in his early twenties, warm bronze-brown skin, straight dark shoulder-length hair, friendly open smile, wearing simple practical earth-toned traveler linen tunic and woven shoulder strap, carrying a round wooden medieval lute (STRICTLY NO feathered headdress/warbonnet, NO face paint, NO loincloth, NO mystical clichés)',
        CAUA_SEM_ALAUDE: 'Cauã without his lute (STRICTLY NO lute, empty hands, NO musical instrument): respectful, dignified Indigenous Brazilian young-adult minstrel man in his early twenties, warm bronze-brown skin, straight dark shoulder-length hair, wearing simple practical earth-toned traveler linen tunic and woven shoulder strap',
        RAINHA: 'Queen Eleanor (Rainha Leonor): dignified, intelligent warm-hearted queen in her thirties, graceful golden crown, rich deep-blue and gold layered paper gown, observant kind eyes',
        BARAO: 'The Wealthy Baron: plump pompous wealthy nobleman with smug expression, rich burgundy velvet-toned coat with gold trim, feathered noble cap',
        ROSA: 'Dona Rosa do Prado (warm, dignified parda/Black community farmer leader in her early fifties): warm brown skin, dark curly hair tied neatly under a simple ochre-yellow patterned cloth headscarf, kind strong expressive eyes, wearing practical mended terracotta-brown and cream rustic linen farm work clothes with an apron and sturdy worn boots (STRICTLY NO armor, NO noble cape, NO fancy jewelry)',
        GISBERTO: 'Gisberto the Tracker: lean, quiet, sharp-eyed tracker wearing a hooded dark charcoal-grey forest cloak and soft quiet leather boots (clever, focused, STRICTLY NO weapons, NO blades, NO violence)'
    },
    pedidos: [
        // =========================================================================
        // RODADA 1 (9 cenas independentes — usam apenas refs já existentes em P1/P2/P3)
        // =========================================================================
        {
            id: 'p1-real',
            destino: `${P4}/p1-real.png`,
            refs: [`${P3}/p10-real.webp`],
            prompt: `Sheriff's private stone castle office in warm daylight (full-bleed diorama, NO outer border), heavy oak desk with closed ledger books.
- Center: [XERIFE] comically startled and grumpy with wide eyes and puffed cheeks, staring into an open, completely EMPTY wooden desk drawer. Balanced playfully right next to the empty drawer on the desk is a comically TINY plain brown-tan felt miniature cone cap (STRICTLY NO pirate hat, NO skull, NO symbols on the tiny hat).
- Behind him: [MORDOMO] looking nervous with raised hands, while two friendly grey-armored castle guards near the door scratch their helmets in comical confusion.`
        },
        {
            id: 'p2-real',
            destino: `${P4}/p2-real.png`,
            refs: [`${P2}/p15-real.webp`, `${P3}/p14-real.webp`],
            prompt: `Grand locked ornate wrought-iron palace gate on top of Nottingham hill in bright daylight (full-bleed diorama, NO outer border).
- Outside the locked iron bars: [MARIANA_COMUM] (young Black woman with long dark braids, wearing a plain earthy-brown traveler cloak with STRICTLY ZERO green clothing anywhere on her!) standing calm and dignified as she speaks politely.
- Blocking the gate behind the iron bars: two grey-armored palace guards crossing their spears firmly in front of the gate.`
        },
        {
            id: 'p3-real',
            destino: `${P4}/p3-real.png`,
            refs: [`${P2}/p4-real.webp`],
            prompt: `Vibrant, colorful medieval town market square in warm afternoon sunlight (full-bleed diorama, NO outer border), wooden market stalls with striped cloth awnings in the background.
- Center: [CAUA] (Indigenous Brazilian young-adult minstrel in earth-toned linen tunic, NO feathered headdress, NO face paint, NO loincloth) standing on a sturdy low wooden stool, smiling warmly as he strums his round wooden lute.
- Around him in a joyful circle: a genuinely plural, diverse crowd of townsfolk—Black, pardo/brown, Indigenous, and white mothers, fathers, elderly grandparents, stallkeepers, and happy children clapping along.
- CRITICAL: STRICTLY NO Green Band members (NO Robin Hood, NO Lady Mariana, NO João, NO Grilo, NO Tomé, NO Clara, NO Marta) anywhere in this scene.`
        },
        {
            id: 'p5-real',
            destino: `${P4}/p5-real.png`,
            refs: [`${P1}/p1-real.webp`],
            prompt: `Grand Nottingham royal palace throne chamber with tall velvet curtains and plush cushions (full-bleed diorama, NO outer border).
- Center-left: [REI] lounging on plush cushions, clapping his hands delightedly; beside him [XERIFE] whispers slyly into the King's ear while holding up a parchment stamped with a purple wax seal (ONLY wavy decorative lines, STRICTLY NO readable text).
- Center-right: [BARAO] (plump pompous nobleman in rich burgundy velvet coat with gold trim and feathered noble cap) smiling smugly.
- Standing beside the throne: [RAINHA] (dignified warm-hearted queen in her thirties, golden crown, deep-blue and gold layered paper gown) frowning thoughtfully as she asks a sharp, observant question.`
        },
        {
            id: 'p6-real',
            destino: `${P4}/p6-real.png`,
            refs: [`${P2}/p15-real.webp`, `${P4}/p5-real.webp`],
            prompt: `Open sunlit country dirt road running along the OUTER EDGE of Sherwood Forest with bright blue sky, rolling green meadow hills on one side, wooden fence posts, wildflowers, and ordinary slender roadside birch and beech trees on the other side (full-bleed diorama, no outer border — CRITICAL: STRICTLY NO giant gnarled Great Oak tree, NO hollow tree trunk, NO secret forest clearing!).
- Stopped peacefully on the open country road (ZERO fighting): a fancy noble horse-drawn carriage.
- Left: [ROBIN] bowing politely with a friendly smile, explaining the rule of the road, while [MARIANA] stands calmly nearby.
- Center at the open carriage door: [JOAO] (tall, broad-shouldered hefty gentle giant) lifting the plush cushioned carriage seat and pulling out a heavy bulging sack of golden coins!
- Right beside the carriage: [BARAO] (matching the burgundy gold-trimmed noble coat from the SECOND reference) holding a tiny nearly-empty coin pouch, his cheeks and ears glowing bright red with embarrassment.`
        },
        {
            id: 'p7-real',
            destino: `${P4}/p7-real.png`,
            refs: [`${P2}/p15-real.webp`],
            prompt: `Open sunlit country dirt road running along the OUTER EDGE of Sherwood Forest with bright blue sky, rolling green meadow hills on one side, wooden fence posts, wildflowers, and ordinary slender roadside trees on the other side (full-bleed diorama, no outer border — CRITICAL: STRICTLY NO giant gnarled Great Oak tree, NO hollow tree trunk, NO secret forest clearing!).
- Center-right: [ROSA] (warm, dignified parda/Black woman farmer in her early fifties wearing mended terracotta-brown and cream rustic linen work clothes and an ochre cloth headscarf, NO armor) standing beside her gentle brown mule pulling a small patched empty wooden farm cart; she honestly opens a small cloth pouch holding just ONE single gold coin.
- Left: [ROBIN] gently closing his hand over Dona Rosa's hand in warm friendship, while [MARIANA] and [JOAO] (tall broad-shouldered hefty giant) smile with deep respect.`
        },
        {
            id: 'p13-real',
            destino: `${P4}/p13-real.png`,
            refs: [`${P1}/p1-real.webp`, `${P3}/p13-real.webp`],
            prompt: `Dimly lit stone hall inside Nottingham castle (full-bleed diorama, NO outer border), tall arched stone windows.
- Left: [XERIFE] pacing impatiently and handing a rolled parchment poster (showing ONLY a simple sketch of a round lute and wavy squiggles, STRICTLY NO readable text) and a handful of gold coins.
- Right: [GISBERTO] (lean quiet sharp-eyed tracker in a hooded dark charcoal-grey forest cloak and soft quiet leather boots, STRICTLY NO weapons, NO blades) accepting the poster silently with a cold, focused gaze.`
        },
        {
            id: 'p17-stage-2',
            destino: `${P4}/p17-stage-2.png`,
            refs: [`${P4}/p17-stage-3.webp`],
            prompt: `Cozy nighttime village square illuminated by warm glowing golden paper lanterns strung between cottages and a tall wooden windmill silhouette against the starry night sky (full-bleed diorama, NO outer border, STRICTLY NO guards, NO Sheriff, NO archery target).
- Foreground: four ordinary smiling village musicians of diverse backgrounds (Black, pardo/brown, white, elderly) wearing simple plain medieval tunics and aprons (STRICTLY NO feathers in hair, STRICTLY NO face paint, STRICTLY NO headbands or tribal costumes on anyone!) happily playing a rustic wooden fiddle (rabeca), a wooden flute, and a round hand drum under the glowing lanterns, while diverse village families gather smiling and humming along.`
        },
        {
            id: 'p17-stage-3',
            destino: `${P4}/p17-stage-3.png`,
            refs: [`${P1}/p11-real.webp`],
            prompt: `Grand festive town square of the whole kingdom at night under a deep starry sky and rows of warm glowing golden paper lanterns (full-bleed diorama, NO outer border, STRICTLY NO guards, NO Sheriff, NO archery target, NO weapons).
- Filling the square: a large, joyful, genuinely plural crowd of ordinary Black, pardo/brown, Indigenous, and white adults, elderly grandparents, musicians with rustic flutes, fiddles and drums, and happy children holding hands and singing together in a luminous chorus of hope.`
        },

        // =========================================================================
        // RODADA 2 (11 cenas — usam refs da Rodada 1: Cauã p3-real, Rainha/Barão p5-real, Ramiro p7-real, Gisberto p13-real)
        // =========================================================================
        {
            id: 'p0-real',
            destino: `${P4}/p0-real.png`,
            refs: [`${P4}/p3-real.webp`, `${P4}/p5-real.webp`, `${P3}/p15-real.webp`],
            prompt: `Children's book cover composition framed by a lush layered arch of green paper oak leaves from Sherwood Forest.
- Foreground center-left: [CAUA] playing his round wooden lute with a bright joyful smile, delicate paper-craft golden musical swirls floating softly from the strings, standing beside [ROBIN] and [MARIANA].
- Background depth: soft layered paper silhouettes of the lively plural town market, [RAINHA] watching thoughtfully from a palace balcony, and [XERIFE] scowling in the distance, all bathed in warm golden storybook light.`
        },
        {
            id: 'p4-real',
            destino: `${P4}/p4-real.png`,
            refs: [`${P4}/p0-real.webp`],
            prompt: `Quiet cozy stone cottage room at night bathed in the warm golden glow of a single tall candle on a wooden desk beside a small open moonlit window (full-bleed diorama, NO outer border).
- CRITICAL: [CAUA] is COMPLETELY ALONE in the empty quiet room — ONLY ONE SINGLE PERSON in the entire illustration! STRICTLY NO crowd, NO townsfolk, NO other people anywhere in the room!
- Seated alone at the wooden desk: [CAUA] resting his chin thoughtfully in one hand, feather quill hovering over a blank draft parchment (completely blank paper, NO letters), while his round wooden lute leans safely against the table leg.
- On the wooden floor beside the desk: a woven basket overflowing with crumpled paper balls.`
        },
        {
            id: 'p8-real',
            destino: `${P4}/p8-real.png`,
            refs: [`${P3}/p15-real.webp`, `${P4}/p7-real.webp`],
            prompt: `EXACT SAME Sherwood Great Oak clearing stage as the FIRST reference image (massive gnarled Great Oak tree, rustic wooden log table, mossy floor, sunlit canopy).
- CRITICAL: EXACTLY EIGHT unique people gathered around the wooden log table (ZERO duplicate characters — only ONE Lady Mariana and ONE Dona Rosa!): left to right: [ROBIN], [MARIANA], [ROSA] (from the SECOND reference, with an empty wooden soup bowl in front of her), [CLARA_VERDE], [GRILO] (leaf-green tunic), [JOAO] (tall broad-shouldered hefty giant), [MARTA_VERDE], and [TOME].
- Center of the wooden log table: a gleaming heap of one hundred golden coins poured out from a heavy cloth sack, as the eight friends count them together with hopeful, reassuring smiles.`
        },
        {
            id: 'p9-real',
            destino: `${P4}/p9-real.png`,
            refs: [`${P4}/p5-real.webp`, `${P4}/p7-real.webp`, `${P3}/p10-real.webp`],
            prompt: `Grand dining hall inside the Wealthy Baron's manor house with rich wood-paneled paper walls, tall arched window showing village hills outside, and a long oak table (full-bleed diorama, no outer border).
- Seated at the table: [BARAO] scowling and [XERIFE] eating greedily from a feast plate as the Baron's dinner guest, while a clerk sits at the left end of the table with a blank parchment and inkpot (no writing).
- Standing respectfully as equals facing the table: [ROSA] (exact look from SECOND reference, wearing mended terracotta-brown/cream farm work clothes and ochre headscarf) side by side with her genuinely plural fellow village farmers (Black, pardo/brown, Indigenous, white men and women).
- Standing quietly behind Dona Rosa: [JOAO_AJUDANTE] (tall broad-shouldered hefty giant in plain rustic brown-cream helper tunic and simple wide-brimmed brown hat pulled low over his eyes, STRICTLY ZERO green clothing, STRICTLY ZERO orange wig).`
        },
        {
            id: 'p10-real',
            destino: `${P4}/p10-real.png`,
            refs: [`${P4}/p3-real.webp`],
            prompt: `Lively sunny Nottingham market square with colorful striped wooden stalls and timber houses (full-bleed diorama, no outer border, no archery target, no Robin Hood, no Queen, no Sheriff).
- Center-left standing on a wooden crate: a pompous town crier holding up an unrolled paper scroll displaying a simple hand-drawn picture of a golden arrow and decorative wavy squiggle lines (completely wordless pictorial scroll, no printed writing).
- Center: a genuinely plural crowd of townsfolk (Black, pardo/brown, Indigenous, white adults, elderly grandparents, and children) roaring with laughter—a smiling girl mimics shooting an arrow high into the sky!
- Right leaning casually against a fruit stall: [CAUA] hugging his round wooden lute, watching with sparkling, mischievous eyes.`
        },
        {
            id: 'p11-real',
            destino: `${P4}/p11-real.png`,
            refs: [`${P4}/p5-real.webp`, `${P1}/p1-real.webp`],
            prompt: `Sunlit royal palace parlor with tall draped curtains and flower vases (full-bleed diorama, NO outer border).
- Foreground: [RAINHA] (golden crown, deep-blue and gold layered paper gown) frozen in sudden realization with her delicate teacup suspended mid-air and eyes wide! Beside a flower vase nearby, a smiling maid hums softly.
- Background: [REI] lounging comfortably on plush cushions with honey cakes, while [XERIFE] gulps nervously under the Queen's sharp, questioning gaze.`
        },
        {
            id: 'p12-real',
            destino: `${P4}/p12-real.png`,
            refs: [`${P4}/p10-real.webp`],
            prompt: `Nottingham town square in daytime under a new royal decree, with timber houses and colorful striped market stalls (full-bleed diorama, no outer border, no archery target).
- CRITICAL: Cauã is NOT physically present anywhere in this square! Strictly NO Cauã and NO lookalike in the crowd — pasted on the stone walls are small wordless square paper drawings showing a smiling young singer with a round wooden lute and decorative wavy squiggle lines (completely wordless drawings, NO printed titles, NO letters, NO alphabet symbols anywhere).
- Left: two grey-armored castle guards gently taking a wooden lute from an ordinary older bearded merchant stallkeeper (unarmed) while a stern town crier holds a wordless paper scroll with only a crossed-out music note symbol and gestures for silence.
- Right behind the guards' backs: genuinely plural townsfolk humming quietly with closed smiling mouths and happy diverse children whistling cheerfully together.`
        },
        {
            id: 'p14-real',
            destino: `${P4}/p14-real.png`,
            refs: [`${P4}/p3-real.webp`, `${P3}/p15-real.webp`],
            prompt: `Busy daytime Nottingham market square beside the entrance to a narrow cobblestone alleyway between two timber-framed houses (full-bleed diorama, NO outer border, NO archery target).
- Center: three grey-armored castle guards closing in from the square toward [CAUA] (holding his round wooden lute), who looks startled.
- Right at the mouth of the narrow alleyway: [GRILO] (11–12 year old pardo boy in leaf-green tunic) peeking out, winking brightly and waving Cauã quickly into the alley! Plural townsfolk watch in surprise.`
        },
        {
            id: 'p15-real',
            destino: `${P4}/p15-real.png`,
            refs: [`${P4}/p16-stage-4.webp`, `${P4}/p13-real.webp`],
            prompt: `Early pre-dawn twilight in the EXACT SAME Sherwood Great Oak clearing as the FIRST reference image (soft blue-gold dawn sky, full-bleed diorama, no outer border).
- High in the Great Oak canopy: dozens of small paper birds bursting upward in an alarmed flock.
- Foreground (EXACTLY EIGHT friends, all awake and alert, ZERO duplicates): left to right: [JOAO] (tall bearded giant), [TOME] (Black man in flour-dusted white apron), [CAUA] (waking Robin), [ROBIN] (blowing his gleaming golden horn!), [MARIANA] (young Black woman in emerald-green archer tunic pressing her leather pouch firmly at her waist), [GRILO] (11–12 year old pardo boy wearing a LEAF-GREEN tunic — NEVER yellow!), [CLARA_VERDE] (scarlet red neckerchief), and [MARTA_VERDE] (white apron over green tunic).
- Background among distant dark tree trunks on the RIGHT SIDE ONLY: glowing guard lanterns and STRICTLY ONE hooded dark charcoal-grey silhouette of [GISBERTO] (NO second hooded figure on the left, NO weapons!).`
        },
        {
            id: 'p16-real',
            destino: `${P4}/p16-real.png`,
            refs: [`${P4}/p16-stage-4.webp`, `${P4}/p16-real.webp`, `${P4}/p13-real.webp`],
            prompt: `EXACT SAME dawn Sherwood Great Oak clearing and sparkling shallow stream (Riacho Fundo) flowing along the LEFT foreground as the FIRST reference image (full-bleed diorama, NO outer border, NO signs or writing).
- FOREGROUND CENTER-RIGHT (strictly ALL EIGHT unique friends, ZERO duplicates): [CAUA] (holding his wooden lute in one hand) points urgently WITH HIS EXTENDED ARM TOWARD THE LEFT AT THE SPARKLING SHALLOW STREAM, telling [MARIANA] (young Black woman in emerald-green dress gripping her brown leather proof-pouch tightly at her waist, turning toward the left stream) to run through the water; [ROBIN] nods firmly encouraging her; beside them stand VERY TALL, BROAD-SHOULDERED, HEFTY giant [JOAO], [TOME], [GRILO] (11–12yo pardo boy in leaf-green tunic), [CLARA_VERDE], and [MARTA_VERDE].
- BACKGROUND on the distant grassy slopes behind the Great Oak: grey-armored castle guards with lanterns and strictly ONE hooded dark-grey [GISBERTO] (NO weapons) closing in to surround the clearing.`
        },
        {
            id: 'p17-real',
            destino: `${P4}/p17-real.png`,
            refs: [`${P3}/p15-real.webp`, `${P4}/p3-real.webp`],
            prompt: `Inside a grey stone prison cell at night with heavy iron bars and a small high barred window showing starry moonlight (full-bleed diorama, NO outer border).
- Sitting quietly and downcast inside the cell are EXACTLY SEVEN friends: [ROBIN], [JOAO], [GRILO], [TOME], [CLARA_VERDE], [MARTA_VERDE], and [CAUA_SEM_ALAUDE] (STRICTLY NO lute, empty hands!), plus one friendly ordinary fellow prisoner sitting on a wooden bench.
- CRITICAL: STRICTLY NO Lady Mariana in this cell!
- [CAUA_SEM_ALAUDE] looks up softly toward the high moonlit barred window and begins to sing gently.`
        },

        // =========================================================================
        // RODADA 3 (15 etapas progressivas dependentes das bases da Rodada 2 — mesma câmera/cenário!)
        // =========================================================================
        {
            id: 'p4-stage-1',
            destino: `${P4}/p4-stage-1.png`,
            refs: [`${P4}/p4-real.webp`],
            prompt: `EXACT SAME camera angle, lighting, cozy stone cottage room, open night window, golden candle, and wooden desk as the FIRST reference image.
Progressive Activity Stage 1 (First Rhyme — Candle & Window):
- [CAUA] smiles warmly as a fresh idea sparks, dipping his feather quill into the inkpot beside the glowing golden candle next to the open moonlit window, writing his first line on the parchment (ONLY wavy ink lines, STRICTLY NO readable text).`
        },
        {
            id: 'p4-stage-2',
            destino: `${P4}/p4-stage-2.png`,
            refs: [`${P4}/p4-real.webp`],
            prompt: `EXACT SAME camera angle, lighting, cozy stone cottage room, open night window, golden candle, and wooden desk as the FIRST reference image.
Progressive Activity Stage 2 (Second Rhyme — Singing Little Bird):
- A cute little paper-craft songbird perches happily on the open window sill singing softly as [CAUA] leans forward eagerly, eyes shining in the warm golden candlelight, writing swiftly across the parchment (decorative wavy ink lines ONLY, STRICTLY NO readable text or letters).`
        },
        {
            id: 'p4-stage-3',
            destino: `${P4}/p4-stage-3.png`,
            refs: [`${P4}/p4-real.webp`],
            prompt: `EXACT SAME camera angle, lighting, cozy stone cottage room, open night window, golden candle, and wooden desk as the FIRST reference image.
Progressive Activity Stage 3 (Poem Complete!):
- [CAUA] beams with a triumphant joyful smile, holding up the finished parchment (ONLY decorative wavy lines and a tiny sun sketch, STRICTLY NO readable text) in one hand while cradling his round wooden lute with the other.`
        },
        {
            id: 'p9-stage-1',
            destino: `${P4}/p9-stage-1.png`,
            refs: [`${P4}/p9-real.webp`],
            prompt: `EXACT SAME camera angle, lighting, and Baron's dining hall setting as the FIRST reference image ([BARAO], [XERIFE] eating as guest, clerk, plural farmers, [JOAO_AJUDANTE] in brown helper clothes and low brown hat with zero green and zero orange wig).
Progressive Activity Stage 1 (100 Gold Coins Paid):
- CRITICAL: There is strictly ONE [ROSA] in the room (do NOT duplicate her!) — she has stepped forward from her spot to the center of the oak table and pours a gleaming pile of one hundred golden coins out of a cloth sack onto the table while the clerk counts them and [BARAO] stares in shock and grumpiness.`
        },
        {
            id: 'p9-stage-2',
            destino: `${P4}/p9-stage-2.png`,
            refs: [`${P4}/p9-real.webp`],
            prompt: `EXACT SAME camera angle, lighting, and Baron's dining hall setting as the FIRST reference image ([BARAO], [XERIFE], clerk, [ROSA], plural farmers, [JOAO_AJUDANTE] in brown helper clothes and low brown hat with zero green and zero orange wig).
Progressive Activity Stage 2 (Receipt Signed):
- Huffing reluctantly, [BARAO] signs the clean parchment receipt with a feather quill (only decorative wavy squiggles and a golden wax seal, no readable letters) while [ROSA] and her plural village neighbors watch closely as witnesses.`
        },
        {
            id: 'p9-stage-3',
            destino: `${P4}/p9-stage-3.png`,
            refs: [`${P4}/p9-real.webp`],
            prompt: `Same Baron's manor dining hall as the FIRST reference image, with the right-hand arched window replaced by tall open double wooden doors leading out onto the sunlit country road. Inside: ONLY [BARAO] scowling, [XERIFE] gasping in comical shock dropping his wooden spoon, and the seated clerk remain. Walking out through the open doorway: strictly ONE [ROSA] holding a tiny folded wordless parchment with a golden wax seal, her plural neighbors, and strictly ONE bareheaded [JOAO_AJUDANTE] (tall broad-shouldered bearded giant in plain brown-cream helper clothes, zero green, zero orange wig, NO hat on his head) waving his single brown hat high in farewell.`
        },
        {
            id: 'p14-stage-1',
            destino: `${P4}/p14-stage-1.png`,
            refs: [`${P4}/p14-real.webp`],
            prompt: `EXACT SAME daytime Nottingham cobblestone alleyway and architectural style as the FIRST reference image.
Progressive Activity Stage 1 (Dashing Through the Alley):
- [GRILO] leads [CAUA] (hugging his round wooden lute) sprinting swiftly down the narrow cobblestone alleyway between timber-framed houses, while the three grey-armored guards back at the alley entrance look confusedly the wrong way.`
        },
        {
            id: 'p14-stage-2',
            destino: `${P4}/p14-stage-2.png`,
            refs: [`${P4}/p14-real.webp`],
            prompt: `Sunlit lush green edge of Sherwood Forest beside the clear shallow flowing stream, matching the paper-craft style of the FIRST reference image (full-bleed diorama, no outer border, strictly no wooden signposts, no signs, no boards, no writing anywhere in the forest!).
Progressive Activity Stage 2 (Crossing Into the Forest):
- [GRILO] (11–12 year old pardo boy in leaf-green tunic) and [CAUA] (hugging his round wooden lute) dash lightly across the shallow stream stepping stones into the dense bright green forest, with only trees, ferns, wildflowers, and sparkling water around them (no bystanders in the forest).`
        },
        {
            id: 'p14-stage-3',
            destino: `${P4}/p14-stage-3.png`,
            refs: [`${P3}/p15-real.webp`, `${P4}/p3-real.webp`, `${P4}/p13-real.webp`],
            prompt: `EXACT SAME Sherwood Great Oak clearing stage as the FIRST reference image (massive gnarled Great Oak, rustic log table, sunlit forest canopy).
Progressive Activity Stage 3 (Warm Welcome & Muddy Footprints):
- [CAUA] stands open-mouthed hugging his round wooden lute in awe as [ROBIN], [MARIANA], [JOAO], [TOME], [CLARA_VERDE], [MARTA_VERDE], and [GRILO] clap and welcome him warmly.
- In the damp muddy trail among ferns in the foreground/side, two pairs of fresh muddy footprints are clearly visible, and hidden silently behind distant ferns crouches [GISBERTO] (dark charcoal-grey hooded cloak, NO weapons) staring at the footprints with a cold smile.`
        },
        {
            id: 'p16-stage-1',
            destino: `${P4}/p16-stage-1.png`,
            refs: [`${P4}/p16-stage-4.webp`, `${P4}/p16-real.webp`],
            prompt: `EXACT SAME massive Great Oak clearing, dawn lighting, and sparkling shallow stream on the LEFT as the FIRST reference image. Background left slope behind the trunk: hefty barrel-chested giant [JOAO] with wide outstretched arms playfully bumps three grey-armored castle guards so they tumble comically like bowling pins. Foreground center-left: [MARIANA] (brown leather proof-pouch at her waist) sprints swiftly LEFTWARD directly toward the sparkling shallow stream. Foreground right of the oak: [ROBIN], [TOME], [CAUA], [GRILO], [CLARA_VERDE], and [MARTA_VERDE] watch her escape (8 unique friends total, zero duplicates).`
        },
        {
            id: 'p16-stage-2',
            destino: `${P4}/p16-stage-2.png`,
            refs: [`${P4}/p16-stage-4.webp`, `${P4}/p16-stage-2.webp`, `${P4}/p13-real.webp`],
            prompt: `EXACT SAME camera angle, dawn lighting, massive Great Oak clearing, and sparkling shallow stream (Riacho Fundo) on the LEFT foreground as the FIRST reference image (full-bleed diorama, NO outer border).
Progressive Stage 2 (Mariana Splashing Leftward Through the Shallow Water While All 7 Other Friends Remain in the Clearing):
- FOREGROUND LEFT (inside the sparkling shallow stream): [MARIANA] (leather proof-pouch secured at her waist) dashes swiftly LEFTWARD right through the shallow sparkling water, kicking up lively paper-craft water splashes toward the dense green trees on the far left bank.
- MIDGROUND & BACKGROUND CLEARING (ALL SEVEN remaining friends MUST be visible, ZERO duplicates): on the left-back grassy slope, hefty broad-shouldered giant [JOAO] stands beside the three tumbled guards sitting on the grass; in front of the Great Oak stand [ROBIN], [CAUA] (holding his round wooden lute — Cauã MUST be clearly visible!), [TOME], [GRILO] (in leaf-green tunic), [CLARA_VERDE], and [MARTA_VERDE], watching Mariana escape as dark-cloaked [GISBERTO] (NO weapons) and grey-armored castle guards advance from the right to encircle the clearing.`
        },
        {
            id: 'p16-stage-3',
            destino: `${P4}/p16-stage-3.png`,
            refs: [`${P4}/p16-stage-4.webp`, `${P4}/p13-real.webp`],
            prompt: `EXACT SAME camera angle, dawn lighting, massive Great Oak clearing, and sparkling shallow stream (Riacho Fundo) on the LEFT foreground as the FIRST reference image (full-bleed diorama, NO outer border).
Progressive Stage 3 (Gisberto Alone at the Water's Edge Finding No Tracks While Guards Surround the 7 Friends in the Clearing Behind Him):
- CRITICAL CHRONOLOGY: [MARIANA] has ALREADY vanished safely beyond the far-left trees — STRICTLY NO Lady Mariana anywhere in this image!
- FOREGROUND LEFT AT THE STREAM BANK: strictly ONE dark-cloaked [GISBERTO] (charcoal-grey hooded cloak, NO weapons) crouches COMPLETELY ALONE right at the edge of the sparkling flowing stream, looking down at the clear water with a frustrated frown because the current washed away every single track. STRICTLY NO Cauã and NO other friend next to Gisberto!
- BACKGROUND CENTER-RIGHT IN THE GREAT OAK CLEARING (NEVER an empty clearing!): clearly visible behind Gisberto around the Great Oak trunk, grey-armored castle guards encircle ALL SEVEN remaining friends standing together calmly — [ROBIN], hefty broad-shouldered giant [JOAO], [GRILO] (leaf-green tunic), [TOME], [CLARA_VERDE], [MARTA_VERDE], and [CAUA] (standing WITH his six friends inside the surrounded group, holding his wooden lute).`
        },
        {
            id: 'p16-stage-4',
            destino: `${P4}/p16-stage-4.png`,
            refs: [`${P4}/p16-stage-3.webp`, `${P4}/p17-real.webp`],
            prompt: `EXACT SAME dawn Great Oak clearing and shallow stream as the FIRST reference image, with ONLY the exact seven friends from the SECOND reference image (no Lady Mariana anywhere — she already escaped!). Pure forest foreground with flowers and ferns ONLY (strictly no wooden signs, no boards, no lettering anywhere).
- Surrounded calmly by castle guards wearing GREY METAL ARMOR and GREY METAL HELMETS (guards NEVER wear green!), strictly these SEVEN unique friends raise their empty hands peacefully: left to right: [ROBIN], [JOAO], [GRILO] (smiling cheekily), [TOME], [MARTA_VERDE], [CLARA_VERDE], and [CAUA_SEM_ALAUDE] (empty raised hands; a grey-armored guard beside him holds Cauã's wooden lute).`
        },
        {
            id: 'p17-stage-1',
            destino: `${P4}/p17-stage-1.png`,
            refs: [`${P4}/p17-real.webp`],
            prompt: `EXACT SAME camera angle, stone prison cell, iron bars, and high moonlit barred window as the FIRST reference image.
Progressive Stage 1 (Chorus & Pocket Harmonica Inside the Cell):
- The friendly fellow prisoner on the bench smiles warmly while playing a small silver pocket harmonica (gaita) held in his hands, [GRILO] lifts his head smiling, [JOAO] sings deeply, and ALL SEVEN friends ([ROBIN], [JOAO], [GRILO], [TOME], [CLARA_VERDE], [MARTA_VERDE], [CAUA_SEM_ALAUDE] — STRICTLY NO lute, STRICTLY NO Lady Mariana!) sing together in a warm glowing chorus looking toward the illuminated high window.`
        },
        {
            id: 'p17-stage-4',
            destino: `${P4}/p17-stage-4.png`,
            refs: [`${P4}/p17-real.webp`],
            prompt: `Same grey stone prison cell and corridor outside the iron bars at night as the FIRST reference image.
Progressive Stage 4 (Unstoppable Song):
- Inside the cell, the SEVEN friends ([ROBIN], [JOAO], [GRILO], [TOME], [CLARA_VERDE], [MARTA_VERDE], [CAUA_SEM_ALAUDE] — STRICTLY NO lute, STRICTLY NO Lady Mariana!) and the fellow prisoner beam with luminous, hopeful shining eyes.
- Sitting on a wooden stool right outside the cell bars with a brass key hanging on his belt, the prison jailer taps one foot to the music with an unwitting, warm smile.`
        }
    ]
};
