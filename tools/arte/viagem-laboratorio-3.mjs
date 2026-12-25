// Laboratório 3 (O relógio de sombra): o abrigo por dentro, os perfis que fazem sombra no pano, a mão de Hans e a gravura da
// página. Autorizado pelo humano em 2026-12-25 ("Testei no tablet, pode fazer a arte e as vozes"), até US$ 1 com as vozes.
import parte1, { FICHA } from './viagem-classico-parte-1.mjs';
const DESTINO = 'tools/laboratorios/sombra/pintura/', CENA = 'viagem-ao-centro-da-terra/imagens/parte-1/';
const perfil = (id, quem, lado, extra, refs) => ({
    id, destino: `${DESTINO}${id}.webp`, refs, proporcao: '3:4', camada: true,
    prompt: `ONE single character: [${quem}], the same puppet as in the reference image, shown as a HEAD-AND-SHOULDERS BUST in STRICT SIDE PROFILE, exactly like the profile on a coin, facing ${lado}: only ONE eye and ONE ear visible, the nose sticks out sideways against the background. ${extra} The bust is cut straight by the bottom edge of the picture; there is empty background above the hair and in front of the nose. No hands, no arms raised, no objects.`
});
const pedidos = [
    {
        id: 'pano', destino: `${DESTINO}pano.webp`, refs: [CENA + 'p15-nuvens.webp'], proporcao: '16:9',
        prompt: 'BACKGROUND TEXTURE, NO PEOPLE: one big old PATCHWORK BLANKET, the same one that covers the stone shelter in the reference image, hanging like a flat curtain and seen exactly from the FRONT, filling the ENTIRE picture from edge to edge. Large soft patches of coarse woven clay cloth in light sand, cream, pale brown and dusty rose, joined by big clumsy stitches; a few gentle vertical folds. Pale, calm and LOW CONTRAST, because shadows will be projected on it. Perfectly even flat light: NO shadows, NO dark corners, NO lamp, NO glow. Nothing else: no ground, no stones, no poles, no sky.'
    },
    {
        id: 'chao', destino: `${DESTINO}chao.webp`, refs: [CENA + 'p14-real.webp'], proporcao: '1:1',
        prompt: 'GROUND TEXTURE: the flat packed volcanic earth of the crater floor in the reference image, photographed exactly from STRAIGHT ABOVE (top-down, no horizon, no perspective), filling the ENTIRE picture from edge to edge. Warm grey-brown matte clay with thumb dents, tiny cracks and very few tiny grains. Uniform everywhere, LOW CONTRAST, perfectly even flat light: NO shadows, NO big stones, NO objects, NO holes, NO pointed rock.'
    },
    perfil('perfil-tio', 'TIO', 'RIGHT', 'His long funny nose, bushy mustache and wild hair standing up make a very clear outline. Mouth closed.', [FICHA + 'tio.webp', FICHA + 'tio-feliz.webp']),
    perfil('perfil-tio-fala', 'TIO', 'RIGHT', 'His long funny nose, bushy mustache and wild hair standing up make a very clear outline. He is SPEAKING LOUDLY: mouth WIDE OPEN, chin dropped, so that the open mouth is clearly visible in the outline.', [FICHA + 'tio.webp', FICHA + 'tio-feliz.webp']),
    perfil('perfil-hans', 'HANS', 'LEFT', 'His big full beard sticks out forward and down, and his long hair falls straight behind his shoulders: a very clear outline. Calm, mouth closed.', [FICHA + 'hans.webp']),
    {
        id: 'mao-hans', destino: `${DESTINO}mao-hans.webp`, refs: [FICHA + 'hans.webp'], proporcao: '3:4', camada: true,
        prompt: 'ONLY ONE HAND AND FOREARM of [HANS], nothing else of him: a big fair clay RIGHT hand with the cuff and sleeve of the ice-blue knitted sweater, seen from ABOVE. The forearm enters from the BOTTOM edge of the picture and points straight UP; the fingers at the top pinch ONE small smooth cream-colored PEBBLE between thumb and index finger. Exactly one thumb and four fingers. No face, no body, no ground.'
    },
    {
        id: 'p14-abrigo', destino: CENA + 'p14-real.webp', refs: [CENA + 'p15-nuvens.webp', CENA + 'p14-real.webp'],
        prompt: 'SCENE, NO PEOPLE: INSIDE the small stone shelter of the FIRST reference image, at night: rough piled stones at the left and right edges, and the same patchwork blanket hanging as the back wall. On the flat earth floor in the middle stands the small thin POINTED STONE of the SECOND reference image, upright, as tall as a hand. In FRONT of it and to the left, on the ground, an old brass LANTERN with closed glass glows warm yellow, no open flame. The lantern light throws the shadow of the pointed stone onto the blanket behind it: one BIG, sharp, pointed, mountain-shaped SHADOW, much taller than the stone. Everything else is dim and cozy, in warm brown and golden tones. Calm and mysterious, not scary. No people, no hands, no holes, no other pointed rock.'
    },
    {   // capítulo 11, autorizada à parte pelo humano em 2026-12-25 (~US$ 0,03)
        id: 'p13-abrigo', destino: CENA + 'p13-abrigo.webp', refs: [CENA + 'p15-nuvens.webp', CENA + 'p14-real.webp', FICHA + 'tio.webp', FICHA + 'axel.webp'],
        prompt: 'SCENE (cozy and funny), exactly THREE people: INSIDE the small stone shelter of the SECOND reference image, at night, seen from the front: rough piled stones at the left and right edges, the patchwork blanket hanging as the back wall. The three sit squeezed together on the earth floor: on the left [TIO], seen in SIDE PROFILE facing RIGHT, lost in thought, one hand on his chin; in the middle, a little behind, big [HANS], calm, arms crossed; on the right [AXEL], looking up at the blanket with wide eyes and open mouth, amazed. On the ground at the far left, in front of [TIO], the closed brass LANTERN from the second reference image is the only light, glowing warm yellow, no open flame. The lantern throws ONE HUGE SHADOW of the profile of [TIO] on the blanket above their heads: his long NOSE in the shadow is enormous and pointed, like a mountain. No other shadows of faces. Warm golden light on the faces, dim brown corners. Do NOT paint any pointed rock on the floor. No food, no books, no holes, no snow inside.'
    }
];
export default { ...parte1, pedidos };
