// Arte do triunfo de Robin na Parte 2 de Robin Hood (Cap. 17, a barreira do Xerife; Cap. 18, o disparo para o céu),
// pedido do humano em 2026-11-28 ("vamos caprichar: será um dos pontos altos de toda a saga"). API paga autorizada
// SÓ para a arte do desempate (Issue #81), com o SALDO de US$ 0,39 (teto US$ 0,60; US$ 0,21 já gastos). Batch, 1K.
//
// O cenário continua sendo a panorâmica p6-panorama.webp (4128 × 1024). Aqui só entram:
//  1. p7-robin-ceu: uma EDIÇÃO do trecho esquerdo da panorâmica (x 0–1365, 4:3) com Robin apontando o arco para o
//     céu. O livro mostra essa variante só sobre Robin (máscara radial suave) quando ele mira para o alto.
//  2. p6-barreira (Cap. 17, fica de pé no 18): a barreira de tábuas (camada sobre magenta), que os guardas erguem como página de livro pop-up.
//  3. p6-guarda: um guarda puxando a corda da barreira (camada sobre magenta; o livro espelha para o outro lado).
// As referências recortadas da panorâmica ficam em .cache-arte/refs-triunfo/ (fora do Git; refazer com PIL:
// esquerda-4x3 = crop (0, 0, 1365, 1024); capitao = crop (880, 280, 1330, 1000) de p6-panorama.webp).
//
// RESULTADO (2026-11-28): rodada 1 (6 pedidos, US$ 0,2059) + rodada 2 (p7-robin-ceu-c/d, US$ 0,0690) = US$ 0,2749.
//  - p7-robin-ceu: a "d" (braço bem alto, olhar para o céu); a/b/c ergueram o arco só ~20°. Redimensionada para
//    1372 × 1024 (a escala do trecho da panorâmica) e cortada em x 0–840 → p7-robin-ceu.webp. Bate pixel a pixel
//    com a panorâmica fora de Robin (o Xerife e o palanque ficaram iguais).
//  - p6-barreira: a "b" (tábuas com remendos de papel), recortada com --sem-rosa; os vãos entre as tábuas (abaixo da
//    travessa de cima) foram preenchidos com marrom-escuro de "tábuas de trás" (a barreira tem de TAPAR a mira).
//  - p6-guarda: a "b" (bochechas estufadas de esforço), recortada; o livro espelha para o guarda da direita.
import base, { P2 } from './robin-hood-parte-2.mjs';

const REF_ESQ = '.cache-arte/refs-triunfo/esquerda-4x3.png';
const REF_CAP = '.cache-arte/refs-triunfo/capitao.png';
const PANO = `${P2}/p6-panorama.webp`;

const robinCeu = `Repaint the reference image EXACTLY as it is: the same 4:3 frame, the same camera, the same paper-craft style, the same timber house at the far left, the same wooden dais with the Sheriff in purple holding the Golden Arrow, the same market stall, the same hills and sky with bunting, the same armored captain at the right edge, the same colours and light. Only ONE change:
Robin Hood (brown wide-brimmed traveller hat with a red feather, bushy wool beard, long brown cloak, brown tunic, brown boots, quiver on his back) now stands in the same place with his feet in the same spot, but leans back a little and aims his simple wooden bow HIGH UP TO THE SKY, steeply toward the upper right (about 60 degrees above the horizon). His left arm is stretched up and forward holding the bow, his right hand pulls the string back near his cheek, and his face looks up at the sky with calm concentration. There is NO arrow on the bow or string (the book draws the arrow later); the arrows in his back quiver stay. STRICTLY ZERO green clothing. Everything else stays identical. NO text.`;

// Rodada 2: na rodada 1 o braço do arco subiu só uns 20 graus (parecia mirar o alvo, não o céu). Prompt mais explícito.
const robinCeu2 = `Repaint the reference image EXACTLY as it is: the same 4:3 frame, the same camera, the same paper-craft style, the same timber house at the far left, the same wooden dais with the Sheriff in purple holding the Golden Arrow, the same market stall, the same hills and sky with bunting, the same armored captain at the right edge, the same colours and light. Only ONE change, Robin's pose:
Robin Hood (brown wide-brimmed traveller hat with a red feather, bushy wool beard, long brown cloak, brown tunic, brown boots, quiver on his back) keeps his feet in the same spot but LEANS BACKWARD and shoots STRAIGHT UP INTO THE SKY, like an archer aiming at a bird high above. His left arm is raised HIGH ABOVE HIS HEAD, stretched up toward the top of the picture and only a little to the right (about 70 degrees above the horizon); his left fist, holding the middle of the bow, is clearly HIGHER than the top of his hat. The bow is tilted so it lies almost horizontal above him. His right hand pulls the string down to his chin. His chin is lifted and his eyes look straight up at the sky. There is NO arrow on the bow or string (the book draws the arrow later); the arrows in his back quiver stay. STRICTLY ZERO green clothing. Everything else stays identical. NO text.`;

const barreira = `A very tall wooden barricade wall for a children's paper-craft diorama, seen perfectly straight from the FRONT (flat frontal view, no perspective, parallel to the picture plane), filling most of the picture height: a row of about nine rough vertical wooden planks with pointed tops, slightly uneven heights, in warm brown, honey and dark brown craft-paper tones with visible paper fibers and cut edges, held together by two horizontal wooden crossbeams with round wooden pegs, a few small paper patches, the bottom resting on a low wooden beam with two small wooden wheels at the ends. Same paper-craft style and palette as the reference image (the wooden dais and stalls). Sturdy, a bit comical, NOT scary, NO spikes pointing at anyone, NO metal, NO weapons, NO people, NO ropes. The whole object is isolated, centered, completely visible with a margin, on the flat pure magenta background.`;

const guarda = `ONE grey-armored guard of the Sheriff for a children's paper-craft diorama, exactly like the guard in the reference image (grey paper plate armor, round grey helmet, short dark beard, brown belt) but WITHOUT the red plume and WITHOUT any bow or weapon. Full body, seen in side view facing RIGHT, leaning far back with his feet planted wide and both fists closed in front of his chest at shoulder height, as if pulling a heavy rope toward himself (the rope is NOT drawn; his hands are empty fists), with a funny puffed-cheeks effort face. Same paper-craft style, palette and light as the reference image. Isolated, centered, completely visible with a margin, on the flat pure magenta background. NO rope, NO weapons, NO text.`;

export default {
    ...base,
    pedidos: [
        ...['p7-robin-ceu-a', 'p7-robin-ceu-b'].map(id => ({
            id,
            destino: `${P2}/p7-robin-ceu.png`,
            refs: [REF_ESQ],
            proporcao: '4:3',
            tamanho: '1K',
            prompt: robinCeu
        })),
        ...['p7-robin-ceu-c', 'p7-robin-ceu-d'].map(id => ({
            id,
            destino: `${P2}/p7-robin-ceu.png`,
            refs: [REF_ESQ],
            proporcao: '4:3',
            tamanho: '1K',
            prompt: robinCeu2
        })),
        ...['p6-barreira-a', 'p6-barreira-b'].map(id => ({
            id,
            destino: `${P2}/camadas/p6-barreira.png`,
            refs: [PANO],
            proporcao: '3:4',
            tamanho: '1K',
            camada: true,
            prompt: barreira
        })),
        ...['p6-guarda-a', 'p6-guarda-b'].map(id => ({
            id,
            destino: `${P2}/camadas/p6-guarda.png`,
            refs: [REF_CAP],
            proporcao: '3:4',
            tamanho: '1K',
            camada: true,
            prompt: guarda
        }))
    ]
};
