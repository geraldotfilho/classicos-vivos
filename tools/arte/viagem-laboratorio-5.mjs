// Laboratório 5 (O bolo de pedra): as quatro areias, as coisas que caem, o túnel listrado, meu tio dormindo, Hans e os três bonequinhos.
// Autorizado pelo humano na sessão de 2026-12-26 (Parte 2 inteira); teto deste laboratório: US$ 0,45. Montagem: tools/laboratorios/camadas/montar-arte.py
import parte1, { FICHA } from './viagem-classico-parte-1.mjs';
const DESTINO = 'tools/laboratorios/camadas/pintura/', CENA = 'viagem-ao-centro-da-terra/imagens/parte-1/';
const pedidos = [
    {
        id: 'areias', destino: `${DESTINO}areias.webp`, refs: [CENA + 'p14-real.webp'], proporcao: '1:1',
        prompt: `MATERIAL TEXTURE SHEET made of modeling clay, photographed exactly from straight above, filling the whole picture from edge to edge: FOUR equal square swatches in a 2 by 2 grid, touching each other, each one a flat slab of a different clay material:
TOP LEFT: golden yellow SAND, many tiny round clay grains pressed together. TOP RIGHT: brick red SANDSTONE clay with tiny grains and a few small rusty specks. BOTTOM LEFT: slate blue-grey MUD, smooth and soft, with gentle finger smears and thumb dents, no grains. BOTTOM RIGHT: cream white clay full of tiny crushed SHELL bits and small pale flakes.
Each swatch is UNIFORM over its whole area, LOW CONTRAST, no big objects, perfectly even flat light, no cast shadows, no frame between the swatches, no whole shells, no letters.`
    },
    {
        id: 'coisas', destino: `${DESTINO}coisas.webp`, refs: [CENA + 'p14-real.webp'], proporcao: '1:1', camada: true,
        prompt: `FOUR separate small clay objects, far apart from each other, one in the center of each quarter of the picture, all seen exactly flat from above like museum pieces, each about 40% of the picture width:
TOP LEFT quarter: one empty fan-shaped SCALLOP SHELL, warm peach and cream, with clear ribs, the hinge pointing down.
TOP RIGHT quarter: one empty shell of a TRILOBITE, warm caramel brown, lying horizontally, head shield to the LEFT: big rounded head shield with two small bumps, body of about ten clear rounded segments with a raised middle ridge, small tail at the right. Friendly, simple, no legs, no antennae.
BOTTOM LEFT quarter: one clean SKELETON OF A SMALL FISH, ivory bones, lying horizontally, head to the LEFT: simple rounded skull with one empty round eye hole, one backbone, short thick ribs above and below, a fan tail. Cute and gentle, not scary, no teeth.
BOTTOM RIGHT quarter: one FERN LEAF, deep green, lying horizontally, stem to the LEFT, pairs of thick rounded leaflets that get smaller to the right.
Every object is thick, chunky modeling clay with fingerprints and a very clear outline. No other objects, no shadows on the background.`
    },
    {
        id: 'fundo', destino: `${DESTINO}fundo.webp`, refs: [CENA + 'p16-descida.webp', CENA + 'p16-fundo.webp'], proporcao: '1:1',
        prompt: `BACKGROUND, NO PEOPLE: inside a wide cave TUNNEL deep in the rock, in the same clay world as the reference images, but here the back wall is made of clear horizontal STRIPES, like a layer cake: thick bands of warm brown, ochre, brick, cream and slate clay, gently wavy, running across the whole picture. At the bottom fifth of the picture, the flat empty tunnel floor of packed grey-brown earth. Warm lantern light comes from the lower left and fades to cozy dark brown at the upper corners. The whole picture is slightly OUT OF FOCUS and rather dark, because other things will be placed in front of it. No sky, no opening, no daylight, no water, no lantern visible, no fossils, no objects on the floor, no people.`
    },
    {
        id: 'tio-dorme', destino: `${DESTINO}tio-dorme.webp`, refs: [FICHA + 'tio-feliz.webp', FICHA + 'tio.webp'], proporcao: '4:3', camada: true,
        prompt: `ONE single character: [TIO], the same puppet as in the reference images, FAST ASLEEP and happy: he sits on the ground with his back against a big brown travel backpack, legs stretched out to the RIGHT, wearing his BOOTS (ready to go), hands folded on his belly, head tilted to one side. Eyes gently CLOSED, eyebrows relaxed and raised, a sweet dreamy SMILE under the bushy white mustache, mouth slightly open as if talking in a happy dream. Whole body visible, seen from the side and slightly from the front. Exactly two legs and two hands. No blanket, no ground, no other person.`
    },
    {
        id: 'hans', destino: `${DESTINO}hans.webp`, refs: [FICHA + 'hans.webp'], proporcao: '3:4', camada: true,
        prompt: `ONE single character: [HANS], the same puppet as in the reference image, sitting calmly on a low flat stone, seen from the front and slightly turned to the LEFT, forearms resting on his knees, both hands visible and empty, looking peacefully to the left with serene kind eyes; mouth closed, not smiling, not sad. Whole body visible from head to boots. Exactly two hands and two boots. No other person, no ground.`
    },
    {
        id: 'trio', destino: `${DESTINO}trio.webp`, refs: [FICHA + 'tio.webp', FICHA + 'axel.webp', FICHA + 'hans.webp', FICHA + 'tio-feliz.webp'], proporcao: '4:3', camada: true,
        prompt: `EXACTLY THREE characters walking in a tight single file toward the RIGHT, seen from the side, full bodies from head to boots, all boots on the same line: in FRONT (at the right) [TIO], hurrying, one arm pointing ahead, cheerful, eyes wide open; in the MIDDLE [AXEL], a head shorter, curious, looking around; at the BACK (at the left) big [HANS], calm, carrying a small lit brass lantern. They walk close together, one step apart, bodies slightly overlapping. No ground, no shadows, nobody else.`
    }
];
export default { ...parte1, pedidos };
