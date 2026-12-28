// Ilustrações novas para o posfácio de Viagem ao Centro da Terra (Parte 4; escaleta e arte: docs/cadernos/viagem-classico-parte-4.md §4).
// Geradas em 2026-12-28, em Batch, com autorização do humano. As "-v2" são reparos de detalhe, a partir da própria imagem.
// Mesmo estilo e mesmas fichas das Partes 1 a 3. Letras, números e papéis escritos NUNCA são pintados: entram em SVG.
import parte1, { FICHA } from './viagem-classico-parte-1.mjs';
const UM = 'viagem-ao-centro-da-terra/imagens/parte-1/', TRES = 'viagem-ao-centro-da-terra/imagens/parte-3/', CENA = 'viagem-ao-centro-da-terra/imagens/parte-4/';
const AXEL = FICHA + 'axel.webp', TIO = FICHA + 'tio.webp', FELIZ = FICHA + 'tio-feliz.webp', HANS = FICHA + 'hans.webp', GRAUBEN = FICHA + 'grauben.webp';
const CASA = UM + 'p8-real.webp', SALA = TRES + 'p13-real.webp', NADAR = CENA + 'nadar.webp';
const cena = (id, refs, prompt, mais = {}) => ({ id, destino: `${CENA}${id.replace(/-v\d+$/, '')}.webp`, refs, prompt, ...mais });

const pedidos = [
    cena('p1-riso', [CASA, FELIZ, AXEL],
        'SCENE (very funny, at night): the study of the FIRST reference image lit by one warm oil lamp. [TIO] sits on the floor in the middle of piles of books, laughing so hard that he has tears in his eyes, one big open old book on his knees (blank pages). [AXEL], in jacket and trousers, hair messy from bed, stands in the doorway. On the window sill, a row of clay flower pots whose plants have absurdly long, stretched leaves. Exactly TWO characters. No writing.'),
    cena('p2-escada', [AXEL, FELIZ, GRAUBEN],
        'SCENE (wonder): an old stone CELLAR STAIRCASE seen from the bottom looking up; far above, the open door is a small bright circle like a coin. Coming down the steps in single file, holding the rail: [GRAUBEN] in front with one lit candle in a holder, [TIO] leaning forward with impatience, [AXEL] last, looking back at the light. Warm candle light, soft shadows, inviting and NOT scary. Exactly THREE characters.'),
    cena('p3-ilha', [UM + 'p10-vista.webp'],
        'SCENE (dreamy): the harbor of an old French river town in 1839, handmade clay: a long quay with narrow houses, tall sailing ships so close to the street that the masts reach the windows, barrels and crates. In the foreground, seen from BEHIND, a BOY of eleven in a blue cap and short jacket sits on a mooring post and looks at the ships. Golden morning light. Exactly ONE character. No writing, no flags.'),
    cena('p4-julio', [NADAR, UM + 'p5-real.webp'],
        'SCENE (warm portrait): the bearded man of the FIRST reference photograph (Jules Verne, 1828-1905) turned into a handmade CLAY character in the SAME claymation style of the SECOND reference image: curly grey-brown hair, full beard, kind half smile, dark 19th-century suit and bow tie. He sits at a small desk before dawn, writing with a pen by an oil lamp; around him, on shelves and on the walls, hundreds of tiny blank paper notes. Exactly ONE character. No writing, no tobacco.'),
    cena('p5-polegar', [SALA, AXEL, FELIZ, GRAUBEN],
        'SCENE (very funny): in the room of the FIRST reference image, [TIO], [AXEL] and [GRAUBEN] stand in a row facing the viewer, each touching the tip of their OWN NOSE with their OWN THUMB, fingers open, like a silly horn. [TIO] is very serious and scientific, [AXEL] is about to laugh, [GRAUBEN] is a little embarrassed but does it too. Exactly THREE characters.'),
    cena('p6-dedo', [GRAUBEN],
        'SCENE (joyful): a sunny Brazilian COFFEE FARM around 1883, handmade clay: rows of coffee bushes, red earth, a white farmhouse far away. Five children of different skin colors sit in a circle on the grass and laugh; ONE thin dark-haired boy of ten, in a white shirt, holds one finger up very high, sure of himself. Above them float three small paper balloons. The girl of the reference image is NOT in the scene. No writing.'),
    cena('p8-visita', [SALA, HANS, FELIZ, AXEL, GRAUBEN],
        'SCENE (tender): the open front door of the house of the FIRST reference image, morning light. [HANS] stands on the doorstep with a small travel bag, calm, NOT smiling. [TIO] hugs him with both arms; [AXEL] sits on the wrinkled rug in front of the door, where he slid, looking up, delighted; [GRAUBEN] holds a plate with a big cake. Exactly FOUR characters.'),
    cena('p9-touca', [TRES + 'p15-real.webp', AXEL],
        'SCENE (funny, at night): the SAME bedroom, bed and warm corridor light of the FIRST reference image. [AXEL] lies in bed fully dressed, one eye open. On the chair beside the bed hang his mustard scarf AND a funny old-fashioned striped SWIMMING CAP; under the chair, his boots, side by side. Exactly ONE character.'),
    // reparos (a própria imagem é a 1ª referência)
    cena('p4-julio-v2', [CENA + 'p4-julio.webp', NADAR],
        'Repaint the FIRST reference image EXACTLY: same room, same framing, same light, same desk, same hands, same clothes, same hair and beard. ONLY ONE CHANGE: his FACE is now happy and amused, a warm smile under the moustache, raised cheeks, bright eyes and relaxed eyebrows, like someone who has just had a wonderful idea. No sadness. Exactly ONE character.'),
    cena('p9-touca-v2', [CENA + 'p9-touca.webp'],
        'Repaint the FIRST reference image EXACTLY: same bedroom, same framing, same light, same boy, same clothes, same face with one eye open, same chair with the scarf and the striped cap, same boots on the floor. ONLY ONE CHANGE: the boy wears NO SHOES; on his feet there are thick, soft, cream-colored knitted WOOL SOCKS, with the knitting clearly visible. Exactly ONE character.')
];
export default { ...parte1, pedidos };
