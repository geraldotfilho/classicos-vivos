// Pedidos prontos do videoclipe de Esperançar, para o Google Flow. Fonte única: mude aqui e gere o caderno de novo.
//   node tools/videoclipe/esperancar/pedidos.mjs            escreve docs/cadernos/videoclipe-esperancar.md
//   node tools/videoclipe/esperancar/pedidos.mjs <pasta>    também um .txt por pedido, para copiar um a um
// Receita: docs/RECEITA-VIDEOCLIPE.md. Nada aqui chama API nem gasta crédito.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const D = import.meta.dirname, RAIZ = join(D, '../../..');
const { planos } = JSON.parse(readFileSync(join(D, 'planos.json'), 'utf8'));
const TENTATIVAS = 2;
const segundos = (n) => { const p = planos[n - 1]; return Math.max(3, Math.ceil(p.fim - p.inicio + 1 - 1e-6)); };

// ---------- blocos repetidos ----------
const ESTILO = 'STYLE: handcrafted 3D paper-craft world, volumetric stop-motion paper puppets with full bodies, layered textured matte craft paper, visible cotton fibers and paper thickness, deep stage depth, soft shadows, warm storybook lighting, gentle family tone. No black outlines, no text, no picture frame, full-bleed 16:9.';
const FIM_VIDEO = 'Handcrafted 3D paper-craft look, stop-motion paper puppets, visible paper fibers. No dialogue, no music, no text.';
const PAPEL = 'Match the matte paper texture of the stone wall and wooden door reference.';
const CELA = 'Stone room at night, built like the lantern wall reference: warm amber light from one hanging lantern, cool blue moonlight from a small barred window. Every moon is a full round moon. Safe and gentle mood: no chains, no weapons.';
const VILA = 'Village of timber-framed paper houses with blue roofs and strings of round paper lanterns, like the village at night reference.';
const estrutura = (o, resto) => `Repaint the rough 3D block render as a finished storybook scene. The block render (${o}) is the STRUCTURE: keep exactly its camera, framing and horizon, ${resto}.`;

// quem é quem: a cor do boneco no rascunho e o que se vê na referência
const Q = {
    robin: 'bright green mannequin with pointed hat: the young man with the green hat and red feather',
    joao: 'large olive mannequin: the big bearded man with the olive hood and brown vest',
    grilo: 'small lime-green mannequin: the boy with short dark curls and a leaf-green tunic, chest-high to the adults, calm, beside his father in the white apron',
    tome: 'white mannequin with dark beard: the strong Black man with a short beard and a white apron',
    clara: 'red mannequin: the young woman with the braided bun, red neckerchief and green dress',
    marta: 'purple mannequin: the older woman with the grey bun, green dress and white apron',
    caua: 'orange-yellow mannequin with long black hair: the young man in his early twenties with warm bronze-brown skin, straight black shoulder-length hair and beige linen tunic with a woven shoulder strap',
    juca: 'dark orange mannequin with white hair and moustache: the cheerful old man with the fluffy white moustache, brown vest and beige shirt',
    bastiao: 'grey mannequin: the friendly middle-aged jailer with short brown hair going grey, grey stubble, grey tunic and brown belt',
    rosa: 'orange mannequin with yellow head: the woman of about fifty with warm brown skin, dark curls under an ochre-yellow headscarf, terracotta dress and cream patched apron',
    rab: 'teal mannequin with bald head: the smiling old man with white hair, white moustache and brown vest, playing his small rustic fiddle',
    mari: 'white mannequin with brown hood: the young adult Black woman with long dark braids, brown hooded cloak, cream tunic and leather pouch at her waist',
    davi: 'light-blue mannequin: the young guard in simple grey padded armour and a pointed grey helmet',
    v1: 'pink mannequin with bun: a woman of about forty with light golden skin, black hair in a bun, dusty-rose dress and grey shawl, carrying a small lantern',
    v2: 'light-blue mannequin with red beard: a man of about thirty-five with fair skin, ginger hair and beard, blue-grey tunic and brown trousers',
    v3: 'yellow mannequin with white curls: a Black man of about sixty with short white curls, mustard-yellow tunic and brown trousers',
};
const lista = (l) => l.map((x, i) => `${i + 1}. ${x};`).join('\n').replace(/;$/, '.');

const R = (...n) => n.map((x) => `kit/referencias/${x}.jpg`);
const r = (n, q = 'ini') => `kit/quadros/esp_p${String(n).padStart(2, '0')}_${q}.jpg`;

// ---------- os 31 planos ----------
// B: quadro ilustrado (I) e, se houver, quadro final (F), depois vídeo. C: só texto e referências.
const P = {
    1: { A: 'The drops fall and the ripples open at exactly the same moments and places as in the video. The flat white rings are soft round water ripples that bend the reflection; the flat disc is a real reflection of the full moon on dark water. Nothing else moves.', cena: 'Poça', I: { a: [r(1), ...R('papel')], t: [
        estrutura('a dark blue puddle seen from above', 'the shape of the puddle and the place of the round moon reflected in it'),
        'A small, still puddle on the stone floor of a room at night, seen from above. Large worn paving stones around it. The water is layered translucent blue paper, smooth as a mirror, with the reflection of ONE full round moon in the upper right. Cool blue moonlight, the faintest amber glint on the wet stones. No people, no drops yet, no ripples. ' + PAPEL] },
        V: 'Static camera looking down at the puddle. Everything is still. At about one second a single clear drop falls and touches the water just below the reflected moon; one round ripple opens slowly to the edges, and the reflection trembles and settles. At about three seconds a second drop falls near the centre, with a second ripple. Only the drops and the water move.' },
    2: { A: 'A quiet living night: the river flows with soft moon glints, thin mist drifts over the water, the lantern strings sway a little and the one lit castle window flickers. The houses stay dark. Nobody appears.', cena: 'Vila e castelo', I: { a: [r(2), ...R('castelo', 'praca', 'papel')], t: [
        estrutura('a village and a castle by a river at night', 'the village on the left, the castle wall and tower on the right, the river across the foreground and the small moon'),
        'Wide view of a sleeping village at night. ' + VILA + ' But here ALL the houses are dark and ALL the lanterns are off, blue in the moonlight. On the right, the stone castle of the castle reference; high on its tower ONE single barred window glows warm amber: the only warm light in the picture. In the foreground a calm river with moon glints. Dark hills, a few stars, a full round moon. No people. ' + PAPEL] },
        V: 'Static wide camera. The river flows slowly from left to right with soft moon glints. The single window on the castle tower on the right flickers gently, like a lantern. All the houses stay dark. Nobody appears.' },
    3: { A: 'The mannequin is the young man of the image: adult in his early twenties, same face, straight black hair, linen tunic and woven strap. Follow the head, the mouth and the push-in of the camera exactly: he sings softly with closed eyes. Real eyelids, lips and breathing chest; no block parts, no floating eyebrows. One person only.', cena: 'Cela', feito: true, I: { a: [r(3), ...R('caua-rosto', 'caua', 'cela', 'papel')], t: [
        'Repaint the rough 3D block render as a finished storybook scene. The block render (smooth mannequin with a plain orange shirt) is the STRUCTURE: keep exactly its camera, framing, head angle, pose and the empty wall on the left. The orange mannequin is Cauã, the young man in the two portrait references: adult man in his early twenties, warm bronze-brown skin, straight black shoulder-length hair, plain beige linen tunic with a small neck cord and a woven shoulder strap. Same face as the references. His eyes are gently closed, his face is turned to the left in near profile, his lips are slightly parted, singing very softly.',
        'Exactly ONE person. Behind him only a plain stone wall, built like the stone wall reference with the lantern, at night: warm amber lantern light on his face from the left, cool blue moonlight on the back of his hair. No musical instrument. ' + PAPEL] },
        V: "Starting from the first frame, the camera very slowly pushes in towards the man's face at constant speed. He keeps his eyes closed and sings softly: small, slow mouth movements in long vowels, a calm breath in the chest, his chin lifting slightly. Lantern light flickers gently. Face, hair, clothes, light and wall stay unchanged. One person only." },
    4: { A: 'The mannequin is the old man of the image: same face, fluffy white moustache, brown vest and beige shirt. Follow the timing exactly: he looks to the left, smiles, lifts the small silver harmonica to his mouth and plays, swaying. Real hands with five fingers and bent elbows; no block parts. One person only.', cena: 'Cela', I: { a: [r(4), ...R('juca', 'cela', 'papel')], t: [
        estrutura('a mannequin with white hair sitting on a wooden box', 'the empty wall on the left, the head angle and the pose'),
        `Exactly ONE person, the ${Q.juca}. He sits on a wooden box and holds a small silver harmonica in his lap with one hand, looking to the left at someone outside the picture, with a tender smile. `
        + CELA + ' The window is not visible. ' + PAPEL] },
        V: 'Static camera. The old man listens for a moment, smiles, and slowly lifts the harmonica from his lap to his mouth; he closes his eyes and starts to play, his shoulders swaying gently. The harmonica covers his lips. One person only.' },
    5: { cena: 'Semente', I: { a: [r(5), ...R('papel')], t: [
        estrutura('a brown seed in a dark crack between stones', 'the crack crossing the picture, the seed in its centre and the blue water in the lower right corner'),
        'Extreme close-up of a stone floor at night. One small brown seed, smooth and oval, rests in a crack between two paving stones, on a little dark earth. The edge of a puddle in the lower right corner. Cool blue light, with a small warm amber glow on the seed. No plant yet, no people. ' + PAPEL] },
        V: 'Static camera, shallow depth of field. At about one and a half seconds a single drop of water falls from above onto the seed, breaks into tiny droplets, and the earth around it turns darker. The seed shines with a small amber glow. It does not sprout.' },
    6: { cena: 'Cela', I: { a: [r(6), 'imagem aprovada do plano 8', ...R('tome', 'papel')], t: [
        estrutura('a mannequin with a dark beard', 'the framing from the chest up, the bowed head and the eyes looking down'),
        `Exactly ONE person, the ${Q.tome}: the same man, clothes and light as in the illustrated picture of the room, where he sits in the middle of the bench. He is SITTING, head slightly bowed, looking down at the floor in front of him: tired and thoughtful, not crying. Plain stone wall behind him, warm amber lantern light from above. ` + PAPEL] },
        V: 'Static camera. The man looks down at the floor; his eyes stop on something small there and open a little wider; his brow softens and the beginning of a smile appears. Slow and quiet. His mouth stays closed. One person only.' },
    7: { cena: 'Semente', crianca: true, I: { a: [r(7), 'imagem aprovada do plano 5', ...R('papel')], t: [
        estrutura('a brown seed in a dark crack between stones', 'the crack, the seed in the centre, the wet round stain and the blue water in the lower right corner'),
        'The illustrated picture of the seed is the SAME seed and the SAME stones a moment earlier: same colours and materials. Now the earth around the seed is wet and dark, and the amber glow is a little stronger. No plant yet, no people. ' + PAPEL] },
        F: { a: [r(7, 'fim'), 'quadro inicial aprovado do plano 7', 'imagem aprovada do plano 8', ...R('papel')], sem: r(7, 'fim_sem-grilo'), t: [
        estrutura('a tiny green sprout on the stone floor, with seated mannequins behind it', 'the low camera, the sprout in the foreground, the puddle on the right, and the place, size and pose of every figure. Ignore the thin strip of green at the far left edge'),
        'The illustrated picture of the room is the CAST and the SET: same faces, hair, clothes, straw bench, wall, lantern and window. From left to right in the render:\n' + lista([Q.joao, Q.grilo, Q.tome, Q.clara, Q.marta])
        + '\nExactly FIVE people, all SITTING with their heads bowed, thoughtful, not crying, softly out of focus. In sharp focus in front of them, a tiny green sprout with two open leaves grows from the crack in the stone, touched by amber light. ' + PAPEL] },
        V: 'From the first frame to the last frame. The seed opens and a tiny green sprout slowly rises and unfolds two leaves. Then the camera glides straight back, low over the floor, at constant speed, until five seated friends appear behind the sprout, heads bowed, breathing quietly. The sprout stays in the foreground. Nobody stands up, nobody enters.' },
    8: { cena: 'Cela', crianca: true, feito: true, I: { a: [r(8), ...R('elenco-cela', 'cela', 'papel')], sem: r(8, 'ini_sem-grilo'), t: [
        'Repaint the rough 3D block render as a finished storybook scene. The block render (coloured mannequins on a long straw bench) is the STRUCTURE: keep exactly its camera, framing, and the place, size and pose of every figure. The group picture is the CAST: same faces, hair and clothes. From left to right in the render:\n'
        + lista([Q.robin, Q.joao, 'small lime-green mannequin: the boy with short dark curls and a leaf-green tunic, sitting calmly between the two men, chest-high to the adults', Q.tome + ', here SITTING', Q.clara, Q.marta, 'orange mannequin, STANDING at the right: the young man with straight black shoulder-length hair and beige linen tunic, softly singing'])
        + '\nExactly SEVEN people. The old man with the white moustache is NOT in this picture. The six seated friends have their heads bowed, thoughtful, not crying. Nobody holds anything. No chains, no weapons, no instruments.',
        'Stone room at night like the lantern wall reference: one hanging lantern on the wall giving warm amber light, a small window with three bars and a round full moon, stone floor with a small puddle at the bottom edge. Safe and gentle mood. ' + PAPEL] },
        V: 'Static camera with a barely perceptible push in. The six seated friends slowly raise their heads together and look towards the standing man who sings on the right; small hopeful smiles appear. The lantern light grows slightly warmer. Exactly seven people, nobody enters, leaves or stands up. Faces, clothes and room stay unchanged.' },
    9: { cena: 'Cela', crianca: true, I: { a: [r(9), 'imagem aprovada do plano 8', ...R('papel')], sem: r(9, 'ini_sem-grilo'), t: [
        estrutura('coloured mannequins sitting on a long straw bench', 'and the place, size and pose of every figure'),
        'The illustrated picture of the room is the CAST and the SET: same faces, hair, clothes, straw bench, wall, lantern and window. From left to right in the render:\n' + lista([Q.joao, Q.grilo, Q.tome, Q.clara, Q.marta])
        + '\nExactly FIVE people, all SITTING, heads up, eyes bright, small hopeful smiles, lips softly parted as if singing. Nobody holds anything. ' + PAPEL] },
        V: 'Static camera. The man in the white apron, in the centre, leans forward and stands up in one calm, steady movement, straight and hopeful. The other four stay seated and turn their faces up towards him. Exactly five people, nobody enters or leaves.' },
    10: { cena: 'Cela', I: { a: [r(10), 'imagem aprovada do plano 8', ...R('papel')], t: [
        estrutura('two mannequins seen from behind, holding hands, and one singing at the right', 'and the place, size and pose of every figure'),
        'The illustrated picture of the room is the CAST and the SET: same hair, clothes, wall, lantern, window and straw bench, seen here from closer.\n' + lista([Q.clara + ', on the left, seen from BEHIND', Q.marta + ', in the centre, seen from BEHIND', Q.caua + ', STANDING at the right, facing us, softly singing with open arms'])
        + '\nExactly THREE people. The two women hold hands between them. The straw bench behind them is empty. Blue moonlight from the window outlines their hair and shoulders; the lantern glows on the left. ' + PAPEL] },
        V: 'Static camera. The two women, seen from behind and holding hands, rise slowly to their feet together and stay standing side by side, swaying gently to a slow song; their hands stay joined all the time. The young man on the right keeps singing softly, looking at them. Moonlight outlines their hair. Exactly three people.' },
    11: { cena: 'Poça', I: { a: [r(11), 'imagem aprovada do plano 1'], t: [
        'Use the illustrated puddle picture as it is: same camera, same puddle, same paving stones, same materials. Change ONLY the light: the reflected full round moon turns from white to pale amber, and a soft warm lantern glow falls on the wet stones around the puddle. The block render shows the exact place of the moon. No people, no drops, no ripples, no text.'] },
        V: 'Static camera looking down at the puddle. Everything is still. At about one second ONE single drop falls into the centre of the water, and one single round ripple, edged with amber light, opens slowly and evenly until it reaches the edges. No other drop. Only the water moves.' },
    12: { cena: 'Cela', crianca: true, I: { a: [r(12), 'imagem aprovada do plano 8', ...R('elenco-cela', 'papel')], sem: r(12, 'ini_sem-grilo'), t: [
        estrutura('eight coloured mannequins holding hands in a ring, seen from above', 'and the place, size and pose of every figure'),
        'A camera high above the room, looking down. The two illustrated pictures are the CAST and the SET: same faces, hair, clothes, straw bench, lantern light and paving. Clockwise from the top of the ring:\n' + lista([Q.robin, Q.joao, Q.grilo, Q.tome, Q.clara, Q.marta, Q.caua, Q.juca])
        + '\nExactly EIGHT people, each one a whole separate person with natural paper-puppet proportions, joined hand in hand in one ring around the small puddle, faces turned slightly up, smiling. The puddle reflects a small full moon. Warm amber light. No chains, no weapons, no instruments. ' + PAPEL] },
        V: 'Static camera high above, looking down. The eight people hold hands and walk slowly sideways, turning the ring clockwise around the puddle with small, gentle dance steps. Hands never let go. Their long shadows turn with them. Exactly eight people.' },
    13: { cena: 'Vila e castelo', I: { a: [r(13), ...R('cela', 'papel')], t: [
        estrutura('a stone wall with a lantern and a barred window', 'the lantern on the left and the window with its bars and the moon behind them'),
        'Exactly the wall of the lantern wall reference, at night: one hanging lantern on the left giving warm amber light, a square window with three dark vertical bars, and outside it a deep blue sky with stars and ONE full round moon. No people. ' + PAPEL] },
        F: { a: [r(13, 'fim'), 'imagem aprovada do plano 2', ...R('papel')], t: [
        estrutura('a village around a round square, seen from a hill at night', 'the round square in the centre, the ring of houses, the round mill with its water wheel in the lower left and the moon at the top'),
        'The illustrated picture of the village by the river is the SAME village, now seen from high above: same houses, same blue roofs, same strings of lanterns. ALL windows are dark and ALL lanterns are off. Blue moonlight, dark hills and pine trees behind. No people. ' + PAPEL] },
        V: 'From the first frame to the last frame. The camera glides forward at a calm, constant speed towards the barred window, rises slightly, passes cleanly between two of the bars without touching them, and floats out into the night, revealing the dark village below. The amber light stays behind. Smooth flight, no shake, nobody appears.' },
    14: { cena: 'Vila e castelo', I: { a: [r(14), ...R('praca', 'papel')], t: [
        estrutura('an empty village square at night', 'the houses, the strings of lanterns, the circles in the paving and the moon'),
        VILA + ' Eye-level view from the middle of the EMPTY square. ALL windows are dark and ALL lanterns are off. Blue moonlight, deep blue sky, full round moon. Wide paving of cut paper stones with faint circles. No people. ' + PAPEL] },
        V: 'Static camera. For one second nothing moves but the paper lanterns swaying in the breeze. Then ONE single upper window, on the house left of the centre, lights up in warm amber and its glow falls softly on the paving. All the other windows and all the lanterns stay dark. Nobody appears.' },
    15: { cena: 'Vila e castelo', I: { a: [r(15), ...R('moinho', 'praca', 'papel')], t: [
        estrutura('a mill with a big water wheel beside a river at night', 'the place and size of the mill, the wheel, the door, the river in the foreground and the houses on the right'),
        'The mill is made of the same stone, timber and wooden wheel as the mill reference, but at NIGHT. Its door and window are dark. Houses of the village at night reference on the right, one of them with a single lit window far away. Dark pine trees on the left, blue moonlight, full round moon, moon glints on the water. No people. ' + PAPEL] },
        V: 'Static camera. The big wooden wheel turns slowly and steadily, water running off its paddles into the river. At about one second the door of the mill and its small upper window light up in warm amber, and the glow falls on the grass. Nobody appears.' },
    16: { cena: 'Vizinhos', I: { a: [r(16), ...R('rabequeiro', 'praca', 'papel')], t: [
        estrutura('a mannequin with a fiddle in a lit doorway', 'the doorway, the step, the wooden porch post on the left and the place, size and pose of the figure'),
        `Exactly ONE person, the ${Q.rab}. He stands in the open doorway of a village house at night, warm golden light behind him, fiddle under his chin, bow on the strings. ` + VILA + ' Only this doorway is lit. ' + PAPEL] },
        V: 'Static camera. The old man steps out of the bright doorway, down the low step, and walks calmly towards us while he plays the fiddle: the bow moves back and forth in long, slow strokes, his head tilted over the instrument, smiling. He stops at a medium distance, still playing. One person only.' },
    17: { cena: 'Vizinhos', I: { a: [r(17), ...R('praca', 'papel')], t: [
        estrutura('three mannequins walking side by side to the left', 'and the place, size and pose of every figure'),
        'Three ADULT neighbours walk to the LEFT across the village square at night. From left to right:\n' + lista([Q.v1, Q.v2, Q.v3])
        + '\nExactly THREE people, full bodies visible, smiling softly. Simple storybook village clothes. ' + VILA + ' One upper window glows behind them; the lantern lights the paving in an amber pool. ' + PAPEL] },
        V: 'The camera tracks to the left at walking speed, beside the three neighbours, who walk calmly to the left, in step, looking ahead and at each other with small smiles. The lantern swings gently and its amber pool of light moves with them. Exactly three people; faces and clothes stay unchanged.' },
    18: { cena: 'Janela e portão', I: { a: [r(18), ...R('praca', 'papel')], t: [
        estrutura('an open window with wooden shutters', 'the window in the centre, the two open shutters and the flower box'),
        'Front view of ONE window of a timber-framed village house at night. The two wooden shutters are wide open, each with a small heart-shaped cut-out. Behind the window only a warm golden glow, nobody there. Five round paper flowers, red, yellow and pink, in the box below. Cool blue light on the wall around it. No people. ' + PAPEL] },
        V: 'Static camera. The two wooden shutters swing slowly towards each other and close completely by the second second, with a soft stop. The room light keeps escaping: a thin golden line between the shutters and two small glowing hearts. The flowers tremble slightly. No hands, no people.' },
    19: { cena: 'Janela e portão', I: { a: [r(19), ...R('portao', 'praca', 'papel')], t: [
        estrutura('an open double iron gate in a stone wall', 'the low camera, the straight stone lintel, the two open gate leaves and the village far behind'),
        'Seen from INSIDE the castle wall, at NIGHT: a tall double gate of dark wrought iron, made like the gate reference, its two leaves standing open inwards. Through the opening, far away, the village at night with a few lit windows. Cool blue moonlight on the stones. No people. ' + PAPEL] },
        V: 'Static low camera. The two iron gate leaves swing slowly towards each other and close at the centre by the second second, with a soft stop. Through the bars, far away, the small windows of the village keep glowing. No people.' },
    20: { cena: 'Cela', I: { a: [r(20), 'imagem aprovada do plano 8', ...R('bastiao', 'papel')], t: [
        estrutura('a grey mannequin sitting in front of iron bars, with coloured mannequins far behind', 'the bars, and the place, size and pose of every figure'),
        `In front of the bars, large, at the right: the ${Q.bastiao}, sitting on a stool, seen from the chest up, one arm resting. Kind and thoughtful face, looking to the right, away from the room.\nBehind the bars, small and softly out of focus, the SAME room and friends of the illustrated picture, from left to right:\n`
        + lista([Q.tome + ', STANDING at the left edge', Q.clara + ', sitting', Q.marta + ', sitting', Q.caua + ', STANDING, singing'])
        + '\nExactly FIVE people: one in front, four behind. Lantern light from the side on his face. Nobody is sad, nobody holds the bars. ' + PAPEL] },
        V: 'Static camera. The jailer sits still; then his eyes slowly move to the left, towards the singing behind him, his head turns a little, and his face softens: he is listening. His mouth stays closed. Behind the bars the four friends, out of focus, sway gently and sing. Exactly five people; the bars do not move.' },
    21: { cena: 'Vila e castelo', I: { a: [r(21), 'imagem aprovada do plano 19', ...R('papel')], t: [
        estrutura('a closed iron gate in a stone wall', 'the low camera, the straight stone lintel and the closed gate'),
        'The illustrated picture of the gate is the SAME gate and the SAME wall, now with the two leaves CLOSED and joined in the centre. Through the bars, far away, a few lit windows. Cool blue moonlight. No people. ' + PAPEL] },
        F: { a: [r(21, 'fim'), 'quadro final aprovado do plano 13', ...R('praca', 'papel')], t: [
        estrutura('a village around a round square, seen from high above, with a ring of tiny people', 'the round square, the houses, the mill, the river on the left and the ring of people'),
        'The illustrated picture of the dark village from above is the SAME village, now WAKING UP: every window and every string of lanterns glows warm amber, and the square is a pool of golden light. In the square, tiny and far away, about forty adult villagers hold hands in two rings, natural paper-puppet bodies in earth, ochre, blue, terracotta and plum clothes. The river and the far roofs stay blue. ' + PAPEL] },
        V: 'From the first frame to the last frame. The camera rises smoothly along the closed gate and the stone wall, goes over the top, and keeps rising and gliding forward while it looks down, revealing the village beyond. As it rises, windows and strings of lanterns light up one after another, from the near houses to the far ones, until the whole square glows, and a ring of tiny people slowly turns. One smooth crane move, no shake.' },
    22: { cena: 'Vizinhos', I: { a: [r(22), ...R('praca', 'papel')], t: [
        estrutura('a drum seen from above, with the hands of a mannequin', 'the drum in the centre, the two hands and the two sticks'),
        'A big village drum with a cream skin and a red wooden body, seen from above. Two strong brown hands of ONE adult drummer in a blue shirt hold two wooden sticks with round tips; only the arms and part of the chest are visible, NO face. Each hand has five fingers and holds one stick. Warm amber light, paving of cut paper stones around. ' + PAPEL] },
        V: 'Static camera from above. The two sticks beat the drum in turns, slow and steady, about two beats per second. At every beat a ring of small water drops jumps from the drum skin in a perfect circle, glowing amber, and falls back. The hands keep their shape. No face appears.' },
    23: { cena: 'Vizinhos', I: { a: [r(23), ...R('rosa', 'praca', 'papel')], t: [
        estrutura('a mannequin with a yellow head sitting on a doorstep', 'the lit doorway, the step, the long shadow on the wall and the place, size and pose of the figure'),
        `Exactly ONE person, the ${Q.rosa}. She SITS on the stone doorstep of a village house at night, with a small glowing lantern in the hand at the right side of the picture, the open door full of golden light behind her. She smiles with quiet courage. ` + PAPEL] },
        V: 'Static camera. The woman lifts her head as if she heard a song, leans forward, and stands up from the doorstep in one calm movement, holding her lantern; she takes one step forward, smiling. The golden doorway glows behind her. One person only.' },
    24: { cena: 'Vizinhos', I: { a: [r(24), 'imagem aprovada do plano 17', ...R('rabequeiro', 'praca', 'papel')], t: [
        estrutura('five mannequins seen from behind, holding hands, in front of a lit village', 'the five figures in a row, the people far behind and the lit houses'),
        'Five ADULT villagers seen from BEHIND, holding hands in a row, walk away from us into the bright village square. From left to right:\n' + lista([
            'light-blue mannequin: the ginger man in the blue-grey tunic, from the three neighbours picture',
            'purple mannequin with bun: the woman with the black bun and dusty-rose dress, from the same picture',
            'teal mannequin with white hair: the old man with white hair and brown vest, WITHOUT his fiddle',
            'yellow-green mannequin with white curls: the Black man with white curls and mustard-yellow tunic, from the three neighbours picture',
            'dark blue mannequin: a tall man of about thirty with dark brown skin, short black hair and a deep-blue shirt'])
        + '\nThe five are dark silhouettes edged with golden light, no faces visible, empty hands joined. Beyond them, small, other adult villagers already dance in the square. ' + VILA + ' Every window and lantern glows. ' + PAPEL] },
        V: 'The camera follows slowly behind the five people at walking speed. They walk away from us into the glowing square, hand in hand, in a gentle common rhythm; their hands never let go. Far ahead, a ring of villagers turns slowly. The lanterns sway. We never see the faces of the five.' },
    25: { A: 'The mannequin is the woman of the reference image: a grown woman of about fifty, tall adult proportions, mature face, not a child. Follow exactly her walk to the centre, the stop and the lifted lantern. Strict top-down view: only paving fills the frame, no sky, no horizon, no house fronts. One person only.', cena: 'Roda', C: { a: ['kit/referencias/rosa.jpg', 'kit/resultados/praca-vista-de-cima.jpg'], t: `SHOT SPEC, 5 seconds, one continuous shot, no cuts. The two images are references: the woman (face, ochre headscarf, terracotta dress, cream patched apron) and the village square seen from directly above (paving, houses, lanterns; ignore the people in it).
CAMERA: strict top-down view, looking straight down, 34 mm lens, fixed at 5 m height. No tilt, no pan, no rotation, no zoom. The ground fills the whole frame: no sky, no horizon, no house fronts.
FRAMING: only round cobblestone paving with pale stone circles. The woman is alone. She enters the centre from the bottom edge of the frame.
PEOPLE: exactly 1 grown woman of about fifty, mature face with laugh lines, tall adult proportions with a small head and long legs, not a child, standing on her feet, holding a small glowing lantern in one hand. Nobody else.
ACTION: 0.0 to 3.5 s she walks slowly to the exact centre of the circles; 3.5 to 5.0 s she stops there, turns her face up towards the camera and opens her free arm.
LIGHT: night, one small pool of amber light around her lantern, blue everywhere else.
LOOK: handcrafted 3D paper-craft, stop-motion paper puppets with natural bodies, matte paper with visible fibers, warm storybook mood. No dialogue, no music, no text.` } },
    26: { A: 'The mannequin in the centre is the woman of the reference: a grown woman of about fifty, tall adult proportions, mature face, not a child. She keeps turning on the spot during the whole shot, exactly as in the video: we see her front, side, back and front again, skirt and lantern swinging outwards. The three rings of adult villagers hold hands and walk around her in the directions of the video, with natural bodies. Strict top-down view: the ground and the roofs seen from above, no sky, no horizon, no house fronts lying on the ground.', cena: 'Roda', feito: true, C: { a: ['kit/referencias/rosa.jpg', 'kit/resultados/praca-vista-de-cima.jpg'], t: `SHOT SPEC, 6 seconds, one continuous shot, no cuts. The two images are references: the woman (face, ochre headscarf, terracotta dress, cream patched apron) and the village square seen from directly above (paving, houses, lanterns, rings of people).
CAMERA: strict top-down view, looking straight down, 39 mm lens. Height 5 m at 0.0 s, rising vertically with a smooth ease to 27 m at 4.5 s, then holding still until 6.0 s. No tilt, no pan, no rotation, no lateral drift. The ground fills the whole frame from the first to the last frame: we see roofs from above, no sky, no horizon, no house fronts lying on the ground.
FRAMING: at 0.0 s only the woman, alone, fills the centre of the frame on round cobblestone paving. At 2.0 s the first ring of people is fully visible. At 4.5 s three complete rings and the roofs and lit windows of four houses in the corners.
PEOPLE: in the centre, 1 grown woman of about fifty, mature face with laugh lines, tall adult proportions with a small head and long legs, not a child, standing on her feet, one arm holding out a small glowing lantern, the other arm open. Around her, adult villagers holding hands in 3 concentric rings with empty paving between them: 11 people at 3.4 m, 18 at 5.9 m, 25 at 8.4 m.
ACTION, the woman: she dances, turning on the spot like a slow spinning top, one full clockwise turn every 3 seconds, two full turns in the shot. We clearly see her front, her side, her back and her front again; skirt, apron and lantern swing outwards with the turn, and her lantern light sweeps the paving.
ACTION, the rings: the inner and outer rings walk sideways clockwise, the middle ring counter-clockwise, slow festive steps. Hands never let go.
LIGHT: night, amber lantern light spreading from the centre until the whole square glows, soft blue at the edges.
LOOK: handcrafted 3D paper-craft, stop-motion paper puppets with natural bodies, matte paper with visible fibers, warm storybook mood. No dialogue, no music, no text.` } },
    27: { cena: 'Mata', I: { a: [r(27), ...R('mariana', 'mariana-capuz', 'riacho', 'papel')], t: [
        estrutura('a hooded mannequin walking beside a stream in a dark wood', 'the figure on the left, the tree trunks, the stream at the bottom and the fireflies'),
        `Exactly ONE person, the ${Q.mari}. Hood up, she walks to the right along the bank of a stream, calm and alert. STRICTLY no green on her clothes. Night wood like the forest reference: big trunks, ferns, a few glowing fireflies, moon glints on the water. Nobody else. ` + PAPEL] },
        V: 'Static camera. The young woman takes two slow steps to the right beside the stream, stops, and turns her head as if the wind brought her a distant song. She listens; a small smile slowly appears and her shoulders relax. Fireflies drift, water glints. Her mouth stays closed. One person only.' },
    28: { cena: 'Cela', I: { a: [r(28), 'imagem aprovada do plano 3', ...R('caua-rosto', 'papel')], t: [
        estrutura('a mannequin with long black hair, facing us with closed eyes', 'the frontal close framing and the calm, slightly bowed head'),
        'Exactly ONE person: the SAME young man of the illustrated picture and of the portrait reference, now seen from the FRONT. Same face, hair, beige linen tunic and woven shoulder strap. His eyes are gently closed and his mouth is closed, peaceful. Plain stone wall behind him, warm amber lantern light, a thin blue edge of moonlight on his hair. ' + PAPEL] },
        V: 'Static camera. The young man takes a quiet breath, slowly opens his eyes, looks straight ahead just above the camera, and a warm, hopeful smile grows on his face. The lantern light becomes slightly brighter on his skin. His mouth stays closed. One person only; face, hair and clothes stay unchanged.' },
    29: { cena: 'Cela', I: { a: [r(29), 'imagem aprovada do plano 20', ...R('bastiao', 'papel')], t: [
        estrutura('the legs and boots of a seated grey mannequin, with a key on the belt', 'the low camera, the bars on the left, the boots, the hands and the hanging key'),
        'Low view of the SAME jailer of the illustrated picture, sitting on his stool: only his legs, brown boots, hands and the hem of his grey tunic are visible, NO face. A big old brass key hangs from his belt at the right. Iron bars and the lit room behind. Stone floor. Exactly ONE person. ' + PAPEL] },
        V: 'Static low camera. One boot keeps its heel on the floor while the toe taps the stone softly in a slow, steady rhythm, about two taps per second, as if by itself; the brass key sways a little with it. Everything else is still. No face appears. One person only.' },
    30: { cena: 'Janela e portão', I: { a: [r(30), 'primeiro quadro aprovado do plano 21', ...R('guarda', 'praca', 'papel')], t: [
        estrutura('a guard beside a closed iron gate, seen from inside the wall', 'the closed gate in the centre, the guard at the left, seen from behind, and the lit village far beyond the bars'),
        `The illustrated picture of the gate is the SAME gate and wall: the gate is CLOSED. At the left, seen from BEHIND, the ${Q.davi}, standing calmly, his spear upright and at rest, looking at the gate. Far beyond the bars, very small, the village square glows amber, with a ring of tiny villagers dancing. Exactly ONE person in the foreground. Blue night on this side, one long line of amber light on the ground through the gate. ` + PAPEL] },
        V: 'Static camera. The gate stays CLOSED the whole time. The guard stands still and slowly turns his head a little towards the light, listening; his spear stays upright and does not move. Far beyond the bars the small ring of people turns and the lanterns glow. Quiet and hopeful.' },
    31: { cena: 'Poça', I: { a: [r(31), 'imagem aprovada do plano 1'], t: [
        'Use the illustrated puddle picture as it is: same camera, same puddle, same paving stones, same materials. Change ONLY the light: the whole floor is now bathed in calm warm amber lantern light, and the reflected full round moon is golden. The water stays deep blue. The block render shows the exact place of the moon. No people, no drops, no ripples, no text.'] },
        V: 'Static camera looking down at the puddle. At about one second one last drop falls into the centre of the water; one single golden ripple opens slowly to the edges, and then the water becomes perfectly still, like a mirror, and stays still until the end. Only the water moves. Leave the centre calm and empty.' },
};

// ---------- montagem ----------
const imagem = (x) => x.t.join('\n') + '\n' + ESTILO;
const video = (n) => P[n].C ? P[n].C.t : `One continuous shot, no cuts. ${P[n].V} ${FIM_VIDEO}`;
const videoGuia = (n) => `Restyle this block animation as a finished film scene that looks exactly like the reference image: same place, same materials, same light, same point of view. Use the video only as a guide for camera, framing, movement and timing, and keep these exactly. Replace every block and flat colour with real paper, cloth, wood, stone and water. ${(P[n].A ?? P[n].V).replace(/^(From the first frame to the last frame\. |Starting from the first frame, )/, '').replace(/^./, (c) => c.toUpperCase())} One continuous shot, no cuts. ${FIM_VIDEO}`;
const trecho = (n) => Math.max(4, Math.ceil(planos[n - 1].fim - planos[n - 1].inicio + .25)); // o mesmo de guia.mjs
const nome = (n) => String(n).padStart(2, '0');
const cr = (n) => segundos(n) * TENTATIVAS;
const todos = Object.keys(P).map(Number);
const faltam = todos.filter((n) => !P[n].feito);
const soma = (l) => l.reduce((s, n) => s + cr(n), 0);

// ordem de trabalho: primeiro quem serve de referência para os outros
const RODADAS = [
    ['1. O que serve de base para o resto', [1, 2, 5, 17, 19]],
    ['2. A cela', [4, 6, 9, 10, 12, 20, 28, 29]],
    ['3. A semente e a poça', [7, 11, 31]],
    ['4. A vila e o castelo', [13, 14, 15, 18, 21, 30]],
    ['5. A gente da vila e a mata', [16, 22, 23, 24, 27]],
];
const VIDEOS = [ // na ordem do filme, como o humano pediu (2026-12-30)
    ['1. O começo', [1, 2, 4]],
    ['2. A semente e os amigos', [5, 6, 7, 9, 10]],
    ['3. Da roda à janela', [11, 12, 13, 14, 15, 16]],
    ['4. O muro e o tambor', [17, 18, 19, 20, 21, 22]],
    ['5. A roda e o fim', [23, 24, 25, 27, 28, 29, 30, 31]],
];
{ // conferência: cada plano que falta aparece uma vez em cada lista
    const a = (L) => L.flatMap((x) => x[1]).sort((x, y) => x - y).join();
    const semImagem = faltam.filter((n) => P[n].I).join();
    if (a(RODADAS) !== semImagem || a(VIDEOS) !== faltam.join()) throw new Error('listas de trabalho incompletas');
    const visto = new Set(['3', '8', '26'].map(Number)); // aprovados no teste
    for (const [, l] of RODADAS) for (const n of l) { for (const f of [...P[n].I.a, ...(P[n].F?.a ?? [])]) { const m = f.match(/plano (\d+)/); if (m && +m[1] !== n && !visto.has(+m[1])) throw new Error(`plano ${n} usa o ${m[1]} antes da hora`); } visto.add(n); }
}

const bloco = (t) => '```text\n' + t + '\n```\n';
const arq = (a) => a.map((f) => (/\.jpg$/.test(f) ? `\`${f}\`` : f)).join(' · ');
let m = `# 🎬 Caderno do videoclipe *Esperançar*: pedidos prontos para o Flow

> **Arquivo gerado** por \`tools/videoclipe/esperancar/pedidos.mjs\`. Mude lá e gere de novo; não edite aqui.
> **Vai continuar o trabalho? Comece pelo [estado do clipe](videoclipe-esperancar-estado.md)**: onde parou, o que o humano decidiu e o próximo passo.

Os pedidos dos 31 planos da primeira parte da canção (88 s). Servem a uma pessoa ou a um agente. O método e as regras estão na [receita](../RECEITA-VIDEOCLIPE.md); a lista de planos com tempos e versos, no §8 dela.

**O visual ainda não está aprovado** (2026-12-30). O próximo passo é só a etapa 0, abaixo: os planos 1 a 4. O resto espera o humano ver esses quatro.

## 1. Antes de abrir o Flow

1. As imagens e o guia estão em \`tools/videoclipe/esperancar/kit/\`. Os caminhos dos pedidos partem de \`tools/videoclipe/esperancar/\`.
2. Ajustes do vídeo: **Omni 1.2 Flash · 16:9 · 360p**. Confira **360p, a duração e o número de tentativas antes de cada geração**: 1 crédito por segundo e por tentativa. Imagem no Nano Banana 3 custou 0.
3. **Texto nunca vai para a IA**: título e letra entram na montagem.
4. **Referência de lugar, só vista do mesmo ângulo do plano.** Uma vila de frente num plano do alto fez a cidade tombar.

### Regras para quem opera
- Recusou uma imagem ou um vídeo? Tente **uma** vez mais, igual. Depois pule, anote e proponha outro plano. **Nunca disfarce o pedido.**
- Criança (Grilo) só nos planos 7, 8, 9 e 12, calma, entre adultos. Se for recusada, use o quadro \`_sem-grilo\`, tire a linha dele do pedido e diminua em um o número de pessoas.
- **Conte as pessoas** antes de aprovar. É o erro mais comum e o mais barato de achar.
- Termos, caixas "Concordo", compra de créditos e troca de plano são sempre do humano.

## 2. Roteiro

### Etapa 0. Os planos 1 a 4, com o rascunho 3D como guia (até 40 créditos) 👈 parou aqui
Passo a passo em [estado do clipe](videoclipe-esperancar-estado.md) §4. O humano quer ver o começo do clipe, na ordem e com a canção, ao lado do 3D.

### Depois que ele aprovar o começo
As etapas A a C foram escritas para o caminho por imagem (quadro inicial). Se o vídeo-guia vencer na etapa 0, a etapa A continua igual, porque a imagem de cada plano é a referência do guia, e a etapa B usa os pedidos "com o rascunho 3D como guia". O guia de outros planos sai de \`guia.mjs\` (§6).

### Etapa A. Imagens (0 crédito)
Peça x2 e escolha uma. A ordem importa: algumas imagens aprovadas viram referência de outras.

| Rodada | Planos |
| :--- | :--- |
${RODADAS.map(([t, l]) => `| ${t} | ${l.map((n) => n + (P[n].F ? ' (início e fim)' : '')).join(', ')} |`).join('\n')}

O 25 e o 26 não têm imagem de partida: vão por texto e referências.

🛑 **Ponha todas em fila, na ordem do filme, e mostre ao humano antes de gastar crédito.** Mesmo rosto e roupa? A luz vai do azul ao âmbar? Quem anda para a esquerda continua para a esquerda?

### Etapa B. Vídeos por imagem (estimativa: ${soma(faltam)} créditos com ${TENTATIVAS} tentativas, ou ${soma(todos)} se os três do teste forem refeitos)

| Rodada | Planos (segundos pedidos) | Créditos |
| :--- | :--- | ---: |
${VIDEOS.map(([t, l]) => `| ${t} | ${l.map((n) => `${n} (${segundos(n)} s)`).join(', ')} | ${soma(l)} |`).join('\n')}

🛑 **Monte e mostre cada rodada na ordem do filme**, com a canção, antes de gastar na seguinte. Se um plano falhar nas duas tentativas, não insista: anote e proponha outro desenho.

### Etapa C. Guardar e montar
Baixe a tentativa escolhida de cada plano com o nome \`esp_pNN_ok.mp4\`. Os segundos a mais são sobra para ajustar o corte. Montagem com \`montar.mjs\` (§6), sempre com a gravação original.

## 3. Quem é quem
As cores são as dos bonecos do rascunho. No pedido, descreva **o que se vê na referência**; nome próprio não ajuda a IA.

| Personagem | Boneco | Referência |
| :--- | :--- | :--- |
| Robin | verde-vivo, chapéu pontudo | \`robin.jpg\` |
| João | verde-oliva, grande | \`joao.jpg\` |
| Grilo (criança) | verde-limão, pequeno | \`grilo.jpg\` |
| Mestre Tomé | branco, barba escura | \`tome.jpg\` |
| Clara | vermelho | \`clara.jpg\` |
| Mestra Marta | roxo, coque cinza | \`marta.jpg\` |
| Cauã | laranja-amarelado, cabelo preto longo | \`caua.jpg\`, \`caua-rosto.jpg\` |
| Seu Juca | laranja-escuro, bigode branco | \`juca.jpg\` |
| Bastião | cinza | \`bastiao.jpg\` |
| Dona Rosa | laranja, cabeça amarela | \`rosa.jpg\` |
| Rabequeiro | verde-azulado, calvo | \`rabequeiro.jpg\` |
| Mariana | capuz marrom | \`mariana.jpg\`, \`mariana-capuz.jpg\` |
| Davi | azul-claro, elmo | \`guarda.jpg\` |
| Três vizinhos | rosa com coque; azul-claro de barba ruiva; amarelo de cachos brancos | nascem no plano 17 |

**Fichas**: no teste, os recortes do livro bastaram, sem ficha nova. Se um rosto mudar entre planos, faça a ficha com este pedido, trocando o que está entre colchetes, e use-a no lugar do recorte. O elenco inteiro numa imagem só (\`elenco-cela.jpg\`) serviu para sete pessoas.

${bloco('Using image 1 as the exact character design, create a character sheet of the same adult [man/woman]: full body front view, three-quarter view and side view, plus one neutral head close-up. Same face, hair, skin tone, clothes and proportions in every view. Plain light grey background, even light, no props, no text.\n' + ESTILO)}
**Cenários**: também saem dos recortes. \`cela.jpg\` (parede com lampião e janela), \`praca.jpg\`, \`castelo.jpg\`, \`portao.jpg\` (de dia: o pedido manda refazer à noite), \`moinho.jpg\` (idem), \`riacho.jpg\` e \`papel.jpg\`, que é a amostra do material e vai em quase todos. A lua da cela no livro é minguante; no clipe, é sempre cheia.
Se precisar de um cenário vazio:

${bloco('Using image 1 as the exact place, paint the same place EMPTY: same architecture, colours, materials and light, [at night, blue moonlight, one warm lamp on the left]. Remove every person and every animal and rebuild what was behind them. Eye-level wide view, nobody in the picture, no text.\n' + ESTILO)}
## 4. Os pedidos, plano a plano

`;
for (const n of todos) {
    const p = P[n], d = planos[n - 1];
    m += `### Plano ${n}. ${d.frase || 'A última gota, e o título'}\n${d.inicio.toFixed(2).replace('.', ',')} a ${d.fim.toFixed(2).replace('.', ',')} s · ${p.cena} · pedir **${segundos(n)} s** · ${cr(n)} créditos (x${TENTATIVAS}) · ${p.C ? 'texto e referências' : p.F ? 'quadro inicial e final' : 'quadro inicial'}${p.feito ? ' · **gerado no teste, sem aprovação do humano**' : ''}${p.crianca ? ' · criança em cena' : ''}\n\n`;
    for (const [k, t] of [['I', p.F ? 'Imagem inicial' : 'Imagem'], ['F', 'Imagem final']]) if (p[k]) m += `**${t}.** Arquivos: ${arq(p[k].a)}${p[k].sem ? ` (sem a criança: \`${p[k].sem}\`)` : ''}\n\n${bloco(imagem(p[k]))}\n`;
    m += `**Vídeo com o rascunho 3D como guia** (caminho A, não testado) · ${trecho(n)} s. Arquivos: o trecho do plano ${n} no guia · ${p.C ? arq(p.C.a) : 'a imagem aprovada deste plano'}. Nenhuma referência de cenário vista de outro ângulo.\n\n${bloco(videoGuia(n))}\n`;
    m += p.C ? `**Vídeo, modo Elementos.** Arquivos: ${arq(p.C.a)}\n\n${bloco(video(n))}\n` : `**Vídeo, modo Frames.** ${p.F ? 'Início: imagem inicial · Fim: imagem final' : 'Início: a imagem aprovada'}\n\n${bloco(video(n))}\n`;
}
m += `## 5. Operar o Flow: o que o teste ensinou (2026-12-30)
- **Modo Frames** exige o quadro inicial; o final é opcional, mas **só o final é recusado**. **Modo Elementos** aceita as referências sem quadro.
- **Prancha**, para quem opera por um navegador de agente e precisa de autorização a cada envio: \`pranchas.py\` junta os quadros e as referências em poucas imagens de 3840 x 2160. No Flow: abra a prancha, Editar, Cortar, 16:9 ou formato livre, arraste os cantos, Cortar imagem, Concluir. Depois, botão direito, "Incluir no comando", que leva a versão atual.
- **Uma geração leva cerca de um minuto.** Recusa não gasta crédito.
- **O arquivo baixado fica no computador de quem está com o navegador.** Num navegador de agente na nuvem, ele não chega ao projeto: o humano baixa pela conta dele.
- **Sair da conta** do humano no fim da sessão e conferir na página.

## 6. Programas

Ficam em \`tools/videoclipe/esperancar/\`. Precisam de Node 20.11 ou mais novo; \`guia.mjs\`, \`render.mjs\` e \`montar.mjs\` pedem também o ffmpeg no PATH. No Windows, o rascunho usa o Chrome (ou o Edge) já instalado. **Testados só no Linux.**

\`\`\`bash
cd tools/videoclipe/esperancar
npm install                                      # uma vez; node_modules fica fora do Git
node go.mjs 8110 saida/amostras q 13:0.5         # um quadro com letreiro: plano 13, no meio
node go.mjs 8110 saida/quadros p --so=5,6 --limpo   # quadros limpos (começo, meio e fim) dos planos 5 e 6
node guia.mjs saida/guia-planos-5-a-8.mp4 5 8    # guia para o Flow; imprime que trecho recortar
node montar.mjs clipes saida 1 4 1=12 2=4 3=4 4=19  # os clipes com a canção, e lado a lado com o 3D
node render.mjs saida                            # o rascunho inteiro de novo (uns 20 minutos)
node pedidos.mjs [pasta]                         # refaz este caderno; com pasta, um .txt por pedido
\`\`\`

| Arquivo | O que é |
| :--- | :--- |
| \`base.js\`, \`sets.js\`, \`scene.js\` | bonecos, lugares e os 31 planos (câmera, lente, ação) |
| \`planos.json\`, \`versos.json\`, \`beats.json\` | tempos na gravação, letra e batidas (\`beat.py\` mediu as batidas) |
| \`kit/rascunho-3d.mp4\` | o rascunho aprovado, com a canção |
| \`kit/enviar/\` | o guia e a prancha dos planos 1 a 4, prontos para o Flow |
| \`kit/quadros/\`, \`kit/referencias/\` | quadros do rascunho e 23 recortes do livro (\`recortes.py\`) |
| \`kit/resultados/\` | cenas do primeiro teste e a praça vista de cima |
`;
if (/undefined|NaN/.test(m)) throw new Error('texto incompleto');
writeFileSync(join(RAIZ, 'docs/cadernos/videoclipe-esperancar.md'), m);
const saida = process.argv[2];
if (saida) { mkdirSync(saida, { recursive: true }); for (const n of todos) { const p = P[n]; if (p.I) writeFileSync(join(saida, `p${nome(n)}-1-imagem${p.F ? '-inicial' : ''}.txt`), imagem(p.I)); if (p.F) writeFileSync(join(saida, `p${nome(n)}-2-imagem-final.txt`), imagem(p.F)); writeFileSync(join(saida, `p${nome(n)}-3-video-${segundos(n)}s.txt`), video(n)); writeFileSync(join(saida, `p${nome(n)}-4-video-com-guia-${trecho(n)}s.txt`), videoGuia(n)); } }
console.log(`${todos.length} planos; faltam ${faltam.length}: ${soma(faltam)} créditos com ${TENTATIVAS} tentativas; total dos 31: ${soma(todos)}. Maior pedido: ${Math.max(...todos.map((n) => Math.max(video(n).length, P[n].I ? imagem(P[n].I).length : 0, P[n].F ? imagem(P[n].F).length : 0)))} letras`);
