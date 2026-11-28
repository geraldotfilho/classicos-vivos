// Gravura dupla da fuga (Cap. 19, pág. 8) da Parte 2 de Robin Hood, pedido do humano em 2026-11-28: a fuga sem
// discurso de "ninguém se machucou", usando a euforia da multidão que foi à loucura com o arqueiro de Xervedo.
// API paga autorizada pelo humano no prompt da sessão ("Pode usar a api para as alterações na gravura"). Batch, 1K.
//
// As duas gravuras são EDIÇÕES da p8-real.webp (a mesma praça, a mesma câmera), para a troca entre elas parecer a
// cena andando, não um corte:
//  1. p8-festa: a praça em delírio logo depois do tiro às nuvens; o povo cerca o campeão, o guarda grita e ninguém
//     ouve, e o bando joga as fitas vermelhas para o alto, que o povo pega para dançar.
//  RESULTADO (2026-11-28): 1 rodada, 4 pedidos, US$ 0,1396. Escolhidas a "festa-b" (Mariana certa, os guardas apontando
//  sem ninguém ligar) e a "fuga-b" (a roda de dança, Robin de chapéu de palha, o feirante com o chapéu dele).
//  2. p8-fuga: a mesma praça depois do PUF: o Xerife branco de farinha, os dois guardas embrulhados nas fitas, o povo
//     dançando com elas, e Robin, de chapéu de palha trocado com um feirante, sumindo no meio da dança com o bando.
import base, { P2 } from './robin-hood-parte-2.mjs';

// p8-real.webp (a gravura antiga da fuga) saiu do repositório depois desta rodada; está no histórico do Git (commit 9f7bdae).
const REF = `${P2}/p8-real.webp`;
const REF_DISF = `${P2}/p3-stage-3.webp`;

const festa = `Repaint the FIRST reference image keeping EXACTLY the same festive Nottingham town square, the same camera, the same 16:9 framing, the same timber houses, the same big paper oak tree at the right, the same striped market stall, the same wooden dais at the left, the same hills, bunting and warm golden sky, the same paper-craft style and light. Change the moment: this is the instant RIGHT AFTER the champion's impossible shot, and the whole crowd has gone wild with joy.
- Center: [ROBIN_DISF] (exactly as in the second reference image: wide-brimmed brown hat with a red feather, bushy wool beard, long closed brown cloak) holds the Golden Arrow high above his head with a big surprised grin, completely surrounded by a cheering crowd that hugs him, pats his back and jumps around him.
- The crowd fills the square from side to side: genuinely plural and diverse townsfolk (women and men, Black, brown/pardo, Indigenous, white, elderly people, children on their parents' shoulders, women archers holding bows), jumping, waving arms, throwing caps and hats high into the air, mouths open in happy cheers.
- On the dais at the left: [XERIFE] (clean purple clothes, NOT floured yet) stands with his mouth open and arms raised, completely ignored. Two grey-armored guards stuck at the edge of the crowd: one points toward the champion and shouts, but nobody pays attention; the crowd pushes them back like a happy wave.
- Among the crowd: [CLARA] (scarlet neckerchief) opens her wicker basket, and [MARIANA], [GRILO] and [JOAO] throw long vivid scarlet-red paper ribbon rolls UP into the air: the ribbons unroll in big swirling loops above the heads, and some townsfolk already grab the ribbon ends and twirl them like a party.
- Joyful, festive, celebratory carnival mood. Everybody is happy. NO weapons drawn, NO fighting. NO text.`;

const fuga = `Repaint the FIRST reference image keeping EXACTLY the same festive Nottingham town square, the same camera, the same 16:9 framing, the same timber houses, the same big paper oak tree at the right, the same striped market stall, the same wooden dais at the left, the same hills, bunting and warm golden sky, the same paper-craft style and light. The square has become a huge happy street party:
- On the dais at the left: [XERIFE] covered in white flour from head to toe like a snowman, his purple feathered hat peeking out, rubbing his eyes, with a soft white flour cloud drifting around him.
- Midground left: two grey-armored guards wrapped together in long vivid scarlet-red paper ribbons like a funny gift parcel, looking puzzled.
- The whole square: a dense, plural and diverse crowd (women and men, Black, brown/pardo, Indigenous, white, elderly people, children) DANCING in a joyful round dance, holding hands, twirling long scarlet-red ribbons over their heads, throwing hats in the air, some playing a drum and a flute.
- Hidden in the middle of the dancers, slightly right of center: Robin Hood, still with his bushy wool beard and long closed brown cloak, but now wearing a round STRAW hat instead of his wide brown hat (a smiling market vendor nearby wears Robin's wide brown hat with the red feather and winks). A tiny golden glint of the Golden Arrow peeks from under Robin's cloak. He dances away toward the big oak tree at the right edge together with [MARIANA], [JOAO] and [GRILO], blending into the party.
- Far right, by the oak tree: [CLARA] (scarlet neckerchief, wicker basket on her arm) walks calmly away into a narrow side alley between the houses, looking back with a little smile.
- Joyful festival mood, everybody laughing. NO weapons, NO fighting. STRICTLY NO text.`;

export default {
    ...base,
    pedidos: [
        ...['p8-festa-a', 'p8-festa-b'].map(id => ({
            id, destino: `${P2}/p8-festa.png`, refs: [REF, REF_DISF], proporcao: '16:9', tamanho: '1K', prompt: festa
        })),
        ...['p8-fuga-a', 'p8-fuga-b'].map(id => ({
            id, destino: `${P2}/p8-fuga.png`, refs: [REF, REF_DISF], proporcao: '16:9', tamanho: '1K', prompt: fuga
        }))
    ]
};
