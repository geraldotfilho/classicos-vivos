// O calor, sem tela: passa do mais quente para o mais frio, tanto mais depressa quanto maior a diferença, até empatar.
// Graus Celsius por dentro; na tela, só os riscos do vidro (um risco = 8 graus). Provas: testar.mjs. Simplificações: FICHA.md.
export const TUNEL = 10, PELE = 34, CHA = 66;      // pedra do túnel, pele de gente, chá que ainda solta fumaça
export const RISCOS = 8;                            // quantos riscos o vidro tem
export const risco = (graus) => (graus - 2) / 8;
export const graus = (r) => r * 8 + 2;
export const K = { encosta: 1.25, ar: 0.1, escuro: 4 };   // pressa do calor, por segundo: encostado, solto no ar e na brincadeira do escuro

/* Um passo do termômetro, tão pequeno que não esfria o que toca. Vai na direção da coisa e nunca passa dela */
export const passo = (t, coisa, dt, k = K.encosta) => t + (coisa - t) * (1 - Math.exp(-k * dt));
/* Quanto calor passa agora: positivo entra no termômetro, negativo sai */
export const fluxo = (t, coisa) => coisa - t;
export const FOLGA = 1;                             // um oitavo de risco: a olho, parou
export const empatou = (t, coisa) => Math.abs(coisa - t) < FOLGA;
export const quantoFalta = (t, coisa, k = K.encosta) => empatou(t, coisa) ? 0 : Math.log(Math.abs(coisa - t) / FOLGA) / k;

/* Duas coisas de tamanho parecido: uma esfria, a outra esquenta, e o calor total não muda. c: quanto calor cada grau guarda */
export function trocar(a, b, dt, k = 1) {
    const q = (a.t - b.t) * (1 - Math.exp(-k * dt)) * a.c * b.c / (a.c + b.c);
    return [{ ...a, t: a.t - q / a.c }, { ...b, t: b.t + q / b.c }];
}
/* Uma noite no túnel. Coisa vai igualando a pedra; gente fabrica o próprio calor e não esfria */
export const depois = (t, horas, gente = false) => gente ? t : TUNEL + (t - TUNEL) * Math.exp(-0.9 * horas);
export const NOITE = 8;

/* No escuro: o ar perto de uma pessoa. d: distância até a beira do corpo, em corpos (0 = encostou). O alcance é exagero assumido */
export const ar = (ds) => TUNEL + (PELE - 8 - TUNEL) * Math.max(0, ...ds.map(d => Math.exp(-Math.max(0, d) * 1.7)));

/* Canecas iguais de chá e de água, juntas: o calor se divide por todas */
export const mistura = (chas, aguas) => chas + aguas ? (chas * CHA + aguas * TUNEL) / (chas + aguas) : TUNEL;

/* O que a mão sente ao tocar: não a temperatura da coisa, e sim a da pele no ponto do toque, que depende de quão depressa o material
   puxa o calor (efusividade térmica, em J/m²·K·s^½, valores de tabela arredondados) */
export const PUXA = { martelo: 13000, pedra: 2200, meia: 80 }, PUXA_PELE = 1300;
export const tato = (material, t = TUNEL) => (PUXA_PELE * PELE + PUXA[material] * t) / (PUXA_PELE + PUXA[material]);

/* A descida: o palpite de Axel (um risco a mais em cada parada) e a medida, que na história não sobe */
export const palpiteDeAxel = (parada) => parada;
export const medida = () => risco(TUNEL);
