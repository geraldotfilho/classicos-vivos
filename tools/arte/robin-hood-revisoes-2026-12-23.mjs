// Revisões do autor em Robin Hood (Issues #127 e #123; 2026-12-23). Batch, 1K, Nano Banana 3.
//  #127 (Parte 1, pág. 4, `p3-real`): o Xerife foi desenhado gordo; ele é magro, como na Parte 6.
//  #123 (Parte 6, pág. 8, `p7-real`): as mãos do guarda que puxa a cortina estão grandes demais.
// As duas são EDIÇÕES da gravura publicada: só muda o que está pedido (as camadas e os toques dependem do resto).
import p1 from './robin-hood-parte-1.mjs';

const P1 = 'robin-hood/imagens/parte-1';
const P6 = 'robin-hood/imagens/parte-6';
const MANTER = 'Repaint the FIRST reference image EXACTLY as it is: same 16:9 framing, camera, lighting, colors, paper texture, background, and every person and object in the same position, size and pose. Make ONLY ONE change:';

export default {
    modelo: 'gemini-nano-banana-3',
    estilo: p1.estilo,
    personagens: {},
    pedidos: [
        {
            id: 'p1-p3-xerife-magro',
            destino: `${P1}/p3-real.png`,
            refs: [`${P1}/p3-real.webp`, `${P6}/p7-real.webp`],
            prompt: `${MANTER}
the Sheriff (the man in purple in the center, pointing left) becomes a SLIM, thin man: narrow waist, flat belly, slender arms and legs, narrow face, with the lean body build of the purple-dressed Sheriff in the SECOND reference image (copy ONLY his slim build and thin mustache with small goatee, NOT his pose, tears or wet cloak). Keep his height, his place, his angry red face, his pointing arm, his purple hat with feather, purple tunic, belt and cloak from the FIRST image. Fill the space left around his slimmer body with the same wall and ground behind him. No text.`
        },
        {
            id: 'p6-p7-maos-guarda',
            destino: `${P6}/p7-real.png`,
            refs: [`${P6}/p7-real.webp`, `${P6}/p7-antes.webp`],
            prompt: `${MANTER}
the hands of the grey-armored guard on the left, who is pulling the red curtain, become SMALL and natural: each gauntlet no wider than half of his face, in proportion with his forearms, the same hand size as the guard standing on the right side. He still grips the edge of the red curtain with both hands. The curtain, the crying Sheriff in purple and everybody else stay identical. No text.`
        },
        // 2ª tentativa da #123: a edição da cena inteira devolveu as mesmas mãos. Só o recorte ampliado (480 × 270 a
        // partir de x = 200, y = 270 da p7-real); as mãos novas são coladas de volta na gravura, com borda suave.
        {
            id: 'p6-p7-maos-guarda-recorte',
            destino: `${P6}/p7-real.png`,
            refs: ['.cache-arte/rh-rev/guarda-recorte.png'],
            prompt: `This is a close-up detail of a paper-craft illustration. Repaint it with the same framing, colors and paper texture, changing ONLY the two grey metal gloves of the armored guard that hold the red curtain. They are far too BIG and bulky. Redraw BOTH gloves about 40% SMALLER: slim, delicate gloved hands, clearly NARROWER than the guard's face, with a slim wrist and a thinner forearm. Where the old big gloves were, paint the continuous folds of the red curtain and the stone wall behind. The guard's face, helmet, chest armor, green armband, the curtain shape, the crying man in purple and the child stay exactly in the same place. No text.`
        }
    ]
};
