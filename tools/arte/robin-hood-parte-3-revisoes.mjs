// Revisões do autor na Parte 3 de Robin Hood (Issues #85, #87, #88, #89; 2026-11-29).
// API paga autorizada pelo humano na sessão (teto US$ 1,50 para as issues e as atividades novas). Batch, 1K.
//
//  #85 (Cap. 32, pág. 6): gravura tripla conduzida pela narração. Primeiro só Robin e o Xerife na clareira com os
//      cervos (p6-antes), depois o queixo do Xerife caindo até o joelho (p6-queixo) e, por fim, o bando que surge
//      depois da corneta (p6-bando, a p6-real sem a moldura de papel). As três são EDIÇÕES da p6-real (mesma câmera).
//  #87/#88 (Cap. 34, pág. 8): João Pequeno é um GIGANTE (estava do tamanho dos outros) e veste a fantasia aos poucos
//      numa atividade de completar letras: p8-real (de verde, Clara chegando com a túnica) → stage-1 túnica vermelha →
//      stage-2 peruca → stage-3 bigode → stage-4 chapeuzinho (Grilo rolando de rir).
//  #89 (Cap. 40, pág. 14): as rédeas saíam da cintura de João (a carroça não tinha animal). Entra uma mula mansa
//      atrelada à carroça; Mestra Marta segura as rédeas da mula, e João anda ao lado, sem nada na cintura.
import base, { P3 } from './robin-hood-parte-3.mjs';

const REF6 = `${P3}/p6-real.webp`;
const REF8 = `${P3}/p8-real.webp`;
const REF_JOAO = `${P3}/p2-real.webp`;   // João Pequeno de verde, junto dos outros cinco amigos

const camera6 = `Repaint the FIRST reference image keeping EXACTLY the same sunny forest clearing at the edge of Sherwood, the same camera, the same 16:9 framing, the same paper trees, rolling green hills, wildflowers, golden light and paper-craft style. REMOVE the cream paper passe-partout frame around the picture: the diorama fills the whole image edge to edge (full-bleed, NO border).`;

const antes = `${camera6}
Change the moment: ONLY TWO PEOPLE are in the clearing, nobody else (remove the green-clad band, the bearded giant, the young women, the boy and the baker completely; nobody hiding behind the trees).
- Left-center: [ROBIN_ACOUGUEIRO] (white butcher apron still tied on, NO horn in his hands) smiling mischievously and pointing with an open arm toward the deer.
- Right-center: [XERIFE] hugging a heavy brown coin sack to his chest, leaning forward greedily, looking at the deer with a puzzled frown.
- Background: three graceful wild deer with antlers leaping freely across the grassy hills.
- The empty wooden cart stands beside them. Bright, funny, safe mood. STRICTLY NO text.`;

const queixo = `${camera6}
Same moment as a cartoon gag: ONLY TWO PEOPLE are in the clearing, nobody else (remove the green-clad band, the bearded giant, the young women, the boy and the baker completely).
- Left-center: [ROBIN_ACOUGUEIRO] (white butcher apron still tied on, NO horn) holding back a laugh with a hand over his mouth, pointing at the deer.
- Right-center: [XERIFE] in an exaggerated, very funny cartoon shock: his jaw has dropped comically LONG, hanging down almost to his knees like a stretched rubber toy, his eyes popping wide like saucers, his face bright tomato-red, his purple feathered hat jumping up off his head, the coin sack slipping from his arms. Silly, friendly slapstick humour for small children, NOT scary, NOT grotesque.
- Background: three graceful wild deer with antlers leaping freely and happily across the grassy hills.
- The empty wooden cart stands beside them. STRICTLY NO text.`;

const bando = `${camera6}
Keep EVERYTHING ELSE in the scene exactly as it is: the same characters in the same places, poses and clothes (Robin without the apron blowing the golden horn, the green band smiling, the Sheriff shocked with his coin sack, the deer, the cart). Only remove the frame. STRICTLY NO text.`;

const camera8 = `Repaint the FIRST reference image keeping EXACTLY the same scene under the Great Oak of Sherwood, the same camera, the same 16:9 framing, the same trees, golden sunbeams, wildflowers, bread on the log table and paper-craft style.
IMPORTANT SIZE FIX: João Pequeno is a GENTLE GIANT. He stands in the center and is MUCH TALLER than everyone: a full head and shoulders above every adult (the other adults only reach his chest), with very broad shoulders and big hands; the boy Grilo only reaches his waist. Keep the other characters at their normal size: [ROBIN] (left), [MARIANA], [CLARA_VERDE] (right of João, with her open colourful dyer's bag), [TOME] (far right), [GRILO].
João's face: the same kind giant from the SECOND reference image (brown beard, warm smile).`;

const joao8 = [
    {
        id: 'p8-real',
        estado: `João still wears his usual look from the SECOND reference image: leaf-green shoulder capelet over a brown/cream tunic, tall brown boots, NO wig, NO hat, NO false mustache. Clara reaches up holding a bright crimson-red tunic toward him, smiling. Grilo stands curious beside João, the friends smile.`
    },
    {
        id: 'p8-stage-1',
        estado: `João now wears a bright crimson-red tunic with a brown belt, brown trousers and boots (ZERO green on him), his own brown hair and beard showing, NO wig, NO hat, NO false mustache. Clara holds up a GIGANTIC fluffy carrot-orange curly wool wig. The friends giggle.`
    },
    {
        id: 'p8-stage-2',
        estado: `João wears the bright crimson-red tunic (ZERO green on him) and now a GIGANTIC fluffy carrot-orange curly wool wig that covers all his hair, NO hat yet, NO false mustache yet (his own brown beard still shows). Clara holds up an ENORMOUS brown false mustache with curled tips. The friends laugh.`
    },
    {
        id: 'p8-stage-3',
        estado: `João wears the bright crimson-red tunic, the GIGANTIC carrot-orange curly wig and now an ENORMOUS brown false mustache with curled tips (ZERO green on him), NO hat yet. Clara holds up a comically TINY little brown hat with a small red feather between two fingers. The friends laugh loudly.`
    },
    {
        id: 'p8-stage-4',
        estado: `João wears the full hilarious disguise: bright crimson-red tunic, the GIGANTIC carrot-orange curly wig, the ENORMOUS curled false mustache and a comically TINY little brown hat balanced right on top of the giant wig (ZERO green on him). He proudly puts his hands on his hips and does a little twirl. Grilo rolls on the grass laughing, the friends laugh with their mugs raised.`
    }
];

const redeas = `Repaint the FIRST reference image keeping EXACTLY the same castle gate, the same camera, the same 16:9 framing, the same two smiling grey guards, the same cart, the same baskets and everything on the cart, the same Mestra Marta and the same João Pequeno (same pose, same disguise, same gesture), the same paper-craft style and light.
ONLY ONE FIX: the cart now has an animal to pull it. Add a small, gentle brown mule harnessed between two wooden shafts at the front of the cart (the cart faces right), standing calmly on the cobblestones between the cart and João. Mestra Marta's reins go from her hands straight to the mule's bridle. João Pequeno walks beside the mule: NOTHING is tied to him, NO reins or ropes touch his body or his waist; he only wears a simple brown belt. STRICTLY NO text.`;

export default {
    ...base,
    pedidos: [
        ...['a', 'b'].map(v => ({ id: `p6-antes-${v}`, destino: `${P3}/p6-antes.png`, refs: [REF6], proporcao: '16:9', tamanho: '1K', prompt: antes })),
        ...['a', 'b'].map(v => ({ id: `p6-queixo-${v}`, destino: `${P3}/p6-queixo.png`, refs: [REF6], proporcao: '16:9', tamanho: '1K', prompt: queixo })),
        ...['a', 'b'].map(v => ({ id: `p6-bando-${v}`, destino: `${P3}/p6-bando.png`, refs: [REF6], proporcao: '16:9', tamanho: '1K', prompt: bando })),
        ...joao8.flatMap(j => ['a', 'b'].map(v => ({
            id: `${j.id}-${v}`, destino: `${P3}/${j.id}.png`, refs: [REF8, REF_JOAO], proporcao: '16:9', tamanho: '1K',
            prompt: `${camera8}\n${j.estado}\nJoyful, warm, funny mood. STRICTLY NO text.`
        }))),
        ...['p14-real', 'p14-stage-1', 'p14-stage-2', 'p14-stage-3'].map(id => ({
            id: `${id}-a`, destino: `${P3}/${id}.png`, refs: [`${P3}/${id}.webp`], proporcao: '16:9', tamanho: '1K', prompt: redeas
        }))
    ]
};
