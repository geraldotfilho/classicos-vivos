// Issue #87/#88 (Cap. 34, pág. 8): as etapas do disfarce de João Pequeno, em CADEIA. Na 1ª rodada
// (robin-hood-parte-3-revisoes.mjs) cada etapa saiu da p8-real antiga e o João mudava de tamanho de uma para a outra.
// Aqui cada etapa é uma edição da etapa anterior escolhida (P8_REF), para o gigante, a câmera e os amigos ficarem iguais.
// Uso: P8_ETAPA=1 P8_REF=<png escolhido da etapa anterior> node tools/gerar-imagens.mjs --lista tools/arte/robin-hood-parte-3-disfarce.mjs --autorizado
import base, { P3 } from './robin-hood-parte-3.mjs';

const etapa = Number(process.env.P8_ETAPA || 1);
const ref = process.env.P8_REF || `${P3}/p8-real.webp`;

const manter = `Repaint the reference image keeping EVERYTHING exactly the same: the same Great Oak scene, the same camera and 16:9 framing, the same light, the same characters in the same places with the same sizes (João Pequeno stays the SAME GIANT size, a full head and shoulders taller than every adult), the same faces and clothes, the same paper-craft style. Change ONLY this:`;

const mudanca = {
    1: `João Pequeno has now put on the bright crimson-red tunic that Clara was holding (with a brown belt; ZERO green on him anymore; his own brown hair and beard still show). Clara now holds up a GIGANTIC fluffy carrot-orange curly wool wig toward him, smiling.`,
    2: `João Pequeno now wears the GIGANTIC fluffy carrot-orange curly wool wig on his head, covering his hair (no hat yet). Clara now holds up an ENORMOUS brown false mustache with curled tips toward him. The friends giggle.`,
    3: `João Pequeno now wears the ENORMOUS brown false mustache with curled tips under his nose (still the giant orange wig, no hat yet). Clara now holds up, between two fingers, a comically TINY little brown hat with a small red feather. The friends laugh.`,
    4: `The comically TINY little brown hat with a small red feather now sits balanced right on top of João's giant orange wig. João proudly puts his hands on his hips. The boy Grilo now rolls on the grass laughing, holding his belly, and the friends laugh out loud.`
}[etapa];

export default {
    ...base,
    pedidos: ['a', 'b'].map(v => ({
        id: `p8-stage-${etapa}-${v}`, destino: `${P3}/p8-stage-${etapa}.png`, refs: [ref], proporcao: '16:9', tamanho: '1K',
        prompt: `${manter}\n${mudanca}\nSTRICTLY NO text.`
    }))
};
