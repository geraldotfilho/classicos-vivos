// O caminho do sol no Sneffels e a sombra de um bico de altura 1. Sem tela: testado no Node (testar.mjs).
// No chão: x cresce para o leste e z para o sul (o norte é o fundo da cena, para onde aponta a sombra do meio-dia).
// `h`: horas contadas do sol mais alto (-3 = três horas antes). Meio-dia do sol, não do relógio.
export const LATITUDE = 64.8, LIMITE = 6;
const R = Math.PI / 180, fi = LATITUDE * R;
/* Inclinação do sol (graus) no dia 21 de cada mês */
export const EPOCAS = { junho: 23.44, agosto: 12.2, dezembro: -23.44 };

/* Para onde fica o sol: vetor de tamanho 1, y para cima. Abaixo do horizonte, y é negativo */
export function sol(h, dec = EPOCAS.junho) {
    const d = dec * R, H = h * 15 * R;
    return { x: -Math.cos(d) * Math.sin(H), y: Math.sin(fi) * Math.sin(d) + Math.cos(fi) * Math.cos(d) * Math.cos(H), z: Math.sin(fi) * Math.cos(d) * Math.cos(H) - Math.cos(fi) * Math.sin(d) };
}
/* A ponta da sombra no chão, ou null com o sol abaixo do horizonte */
export function ponta(h, dec) {
    const s = sol(h, dec); if (s.y <= 0.002) return null;
    const x = -s.x / s.y, z = -s.z / s.y; return { x, z, tam: Math.hypot(x, z) };
}
export const menor = (dec) => ponta(0, dec).tam;
/* As horas em que a sombra tem o tamanho `tam`: duas, uma só (a mais curta) ou nenhuma */
export function horas(tam, dec, folga = 0) {
    const m = menor(dec); if (tam < m - folga) return []; if (tam <= m + folga) return [0];
    let a = 0, b = 12; const t = (h) => ponta(h, dec)?.tam ?? Infinity; if (t(12) < tam) return [];
    for (let k = 0; k < 50; k++) { const c = (a + b) / 2; if (t(c) < tam) a = c; else b = c; }
    return [-a, a];
}

/* O mesmo, nos eixos da cena: olha-se para o sul, então o leste (de onde nasce o sol) fica à esquerda, e a sombra vem na direção da criança */
export function pontaJogo(h, dec) { const p = ponta(h, dec); return p && { x: -p.x, z: -p.z, tam: p.tam }; }
export function solJogo(h, dec) { const s = sol(h, dec); return { x: -s.x, y: s.y, z: -s.z }; }
