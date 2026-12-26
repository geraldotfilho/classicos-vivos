// PROVISÓRIO (noite de 2026-12-26): monta viagem-ao-centro-da-terra/parte-2.html a partir do texto do caderno. Sai do repositório
// quando a parte estiver pronta; depois disso, parte-2.html se edita direto, como a Parte 1.
import { readFileSync, writeFileSync } from 'node:fs';
const md = readFileSync('docs/cadernos/viagem-classico-parte-2-texto.md', 'utf8');
const um = readFileSync('viagem-ao-centro-da-terra/parte-1.html', 'utf8');
const secao = (t) => { const i = md.indexOf(`\n## ${t}`); if (i < 0) throw new Error('sem seção ' + t); const f = md.indexOf('\n## ', i + 4), b = md.slice(i + 1, f < 0 ? undefined : f).split('\n').slice(1).join('\n').trim(); const sub = (b.match(/^\*Subtítulo\*: *(.+)$/m) || [])[1]; return { sub, paras: b.replace(/^\*Subtítulo\*.*$/m, '').trim().split(/\n\s*\n/).map(p => p.trim()) }; };
const semChave = (t) => t.replace(/\{\{([^|}]+)\|[^}]*\}\}/g, '$1');
const js = (s) => `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;

/* Cada página: gravuras (m), pontos de toque (h: momento, palavra, emoji, x, y, w, h em %), gatilhos da narração (a: frase, momento ou ação) */
const PRONTOS = ['calor', 'camadas', 'eco'];   // laboratórios que já podem abrir pelo livro
const LAB = (n, nome, pasta, sub, src, alt) => ({ sec: `Laboratório ${n}`, cap: `🔬 Laboratório ${n} • ${nome}`, cor: 'text-teal-700', emoji: '🔬', lab: pasta, m: [[src, nome]], alt, sub });
const P = [
    { sec: 'Capa', titulo: 'Parte 2: Por dentro da pedra', emoji: '🔦', m: [['p0-real', 'Lá embaixo é quente ou frio?']], alt: 'Um corte na terra, com camadas de pedra de várias cores, conchas e cristais; no meio, dentro de um túnel, Hans levanta a lanterna, Axel segura o termômetro e o tio de Axel ri e aponta para a frente', h: [[0, 'TERMÔMETRO', '🌡️', 50, 53, 9, 18]] },
    { sec: '14.', cap: '✨ Capítulo 14 • O túnel que brilha', cor: 'text-amber-700', emoji: '✨', m: [['p1-raio', 'Um raio de sol no fundo do poço', '🌤️', 'O sol'], ['p1-real', 'As paredes se acenderam!', '✨', 'O túnel'], ['p1-escorrega', 'Volte aqui!', '💼', 'A pasta'], ['p1-caneca', 'Será que quebrou?', '🌡️', 'A caneca']],
      alt: 'No fundo do poço, um raio de sol desce até Axel, ajoelhado diante do termômetro, enquanto o tio dança de alegria e Hans enrola a manta; depois, Hans levanta a lanterna num túnel de paredes vermelhas e douradas; o tio de Axel escorrega atrás da própria pasta; por fim, Axel encosta o termômetro no ouvido, ao lado de uma caneca de chá',
      h: [[1, 'LANTERNAS', '🔦', 38, 44, 10, 18], [1, 'LAVA', '🌋', 4, 24, 24, 56]],
      a: [['Hans tirou duas', 'momento', 0, 1], ['levantou a luz', 'acender'], ['Meu tio se sentou, pôs no colo', 'momento', 2], ['sentei num canto para pensar', 'momento', 3]],
      extra: 'tunel' },
    LAB(4, 'Está quente, está frio', 'calor', null, 'p2-real', 'Numa pedra lisa, dentro do túnel, uma caneca de chá que solta fumaça, um cantil, uma pedra e um termômetro antigo'),
    { sec: '15.', cap: '🐚 Capítulo 15 • As paredes contam uma história', cor: 'text-orange-700', emoji: '🐚', m: [['p3-divisao', 'Como o senhor sabe?', '↔️', 'Os dois túneis'], ['p3-real', 'Uma concha dentro da montanha', '🐚', 'A concha'], ['p3-carvao', 'Achei melhor não contar', '🖐️', 'A mão preta'], ['p3-achados', 'O tatuzinho, o peixe e a folha', '🔦', 'Os achados']],
      alt: 'O túnel se divide em dois, e o tio de Axel já entra por um deles, muito seguro, enquanto Axel aponta para os dois lados; depois, Axel toca uma concha de pedra numa parede de listras coloridas; Axel, de nariz preto de carvão, olha para o tio, que tem marcas de dedos pretos no rosto; por fim, três achados em fila: um bichinho parecido com um tatu-bola, um peixe e uma folha',
      h: [[1, 'CONCHA', '🐚', 73, 34, 10, 16], [2, 'CARVÃO', '⚫', 8, 60, 30, 18], [3, 'FÓSSIL', '🦴', 18, 52, 60, 34]],
      a: [['As paredes mudaram', 'momento', 1], ['a parede ficou preta', 'momento', 2], ['Pus os três achados em fila', 'momento', 3]] },
    LAB(5, 'O bolo de pedra', 'camadas', null, 'p4-real', 'Um bloco de pedra em camadas coloridas, como um bolo, cortado ao meio com um fio; nas camadas aparecem conchas, um peixe e uma folha'),
    { sec: '16.', cap: '💧 Capítulo 16 • O último gole', cor: 'text-sky-700', emoji: '💧', m: [['p5-parede', 'Ninguém veio abrir', '✊', 'A parede'], ['p5-cantil', 'Eu vi', '👀', 'O cantil'], ['p5-real', 'Guardei para você', '💧', 'O gole'], ['p5-maos', 'O túnel da esquerda', '🤝', 'As mãos']],
      alt: 'O túnel acaba numa parede de pedra, e o tio de Axel bate nela como se fosse uma porta; depois, ele guarda o cantil dentro do casaco, e Axel, sentado longe, vê e fica triste; o tio, ajoelhado, dá o último gole de água a Axel; por fim, os três, de mãos dadas, diante de um túnel escuro',
      h: [[1, 'CANTIL', '💧', 72, 38, 14, 24], [2, 'CANTIL', '💧', 42, 50, 11, 18], [3, 'TÚNEL', '🕳️', 36, 12, 26, 22]],
      a: [['guardou o cantil dentro do casaco', 'momento', 1], ['Meu tio se ajoelhou', 'momento', 2], ['Hans me levantou do chão', 'momento', 3]] },
    { sec: '17.', cap: '👂 Capítulo 17 • Hans escuta a pedra', cor: 'text-indigo-700', emoji: '👂', m: [['p6-lanterna', 'A luz foi embora', '🔦', 'A luz'], ['p6-real', 'Devagar', '👂', 'O ouvido'], ['p6-agua', 'Ponto para mim!', '💦', 'A água'], ['p6-espera', 'Já esfriou?', '☕', 'A espera']],
      alt: 'De noite, Axel acorda e vê Hans se afastar pelo túnel com a lanterna, enquanto o tio dorme; depois, Hans encosta o ouvido na pedra, e Axel e o tio prendem a respiração; um fio de água fervendo pula da parede, o tio sacode a mão e Axel dança; por fim, os três olham três canecas que soltam fumaça',
      h: [[1, 'OUVIDO', '👂', 68, 20, 14, 26], [2, 'RIO', '🏞️', 74, 44, 16, 48], [3, 'FUMAÇA', '💨', 28, 56, 46, 14]],
      a: [['encostei a mão na parede', 'momento', 1], ['um fio de água pulou da pedra', 'momento', 2], ['Enchemos as canecas', 'esfriar']],
      extra: 'vapor' },
    { sec: '18.', cap: '🐋 Capítulo 18 • Um oceano no teto', cor: 'text-sky-700', emoji: '🐋', m: [['p7-sabado', 'Sábado', '🪙', 'O sábado'], ['p7-real', 'O que tem em cima da nossa cabeça?', '👆', 'O teto'], ['p7-frente', 'Quantas meias?', '🧦', 'Na frente'], ['p7-seco', 'O chão estava seco', '🔦', 'O chão']],
      alt: 'Ao lado do riacho, o tio de Axel põe uma moeda na mão aberta de Hans; depois, um corte na terra mostra os três numa gruta pequena e, muito acima deles, o mar, com um navio e duas baleias; Axel anda sozinho, contando nos dedos; por fim, ele se abaixa com a lanterna e vê que o chão está seco',
      h: [[0, 'MOEDA', '🪙', 47, 44, 9, 14], [1, 'OCEANO', '🌊', 2, 14, 34, 24], [1, 'BALEIA', '🐋', 38, 18, 28, 20]],
      a: [['sabe o que tem em cima', 'subir'], ['No outro dia, o apressado era eu', 'momento', 2], ['Abaixei a lanterna', 'momento', 3]],
      extra: 'corte' },
    { sec: '19.', cap: '🌑 Capítulo 19 • Sozinho', cor: 'text-indigo-700', emoji: '🌑', m: [['p8-fim', 'O túnel acabou', '🧱', 'A parede'], ['p8-dobra', 'Abrir quando chegar ao centro', '📓', 'A dobra'], ['p8-caderno', 'Quem se perde, para', '✋', 'Parar'], ['p8-real', 'Era o meu nome!', '👂', 'O ouvido']],
      alt: 'Axel, sozinho, de costas para uma parede que fecha o túnel, segura a lanterna de luz fraca; depois, à luz fraca, o dedo dele encosta na página dobrada do caderno, sem abrir; ele se senta e espera; por fim, no escuro, com o ouvido na pedra e os olhos fechados, ele sorri',
      h: [[0, 'LANTERNA', '🔦', 38, 58, 9, 24], [1, 'CADERNO', '📓', 24, 24, 52, 56], [3, 'ORELHA', '👂', 68, 22, 12, 20]],
      a: [['a luz começou a ficar amarela', 'encolherLuz'], ['Sentei no chão', 'momento', 2], ['um fiozinho de som', 'momento', 3]],
      extra: 'luz' },
    LAB(6, 'A voz que viaja', 'eco', null, 'p9-real', 'Uma gruta escura, de pedra azulada; círculos de luz se espalham pela parede e acendem os cristais'),
    { sec: '20.', cap: '🗣️ Capítulo 20 • A voz na parede', cor: 'text-emerald-700', emoji: '🗣️', m: [['p10-real', 'Metade para ir, metade para voltar', '🗣️', 'A voz'], ['p10-luz', 'Uma moeda, um prato, uma lagoa', '💡', 'A luz'], ['p10-abraco', 'Meu tio, não', '🤗', 'Os braços']],
      alt: 'Um corte na montanha mostra túneis que se juntam como os galhos de uma árvore; numa ponta, Axel, pequenininho, escuta a pedra; na outra, muito longe, o tio dele chama com as mãos em volta da boca; depois, uma luz dourada cresce no fundo do túnel; por fim, o tio, ajoelhado, abraça Axel, ao lado da lanterna acesa',
      h: [[0, 'GALHOS', '🌳', 38, 10, 32, 52], [1, 'LUZ', '💡', 42, 34, 16, 32]],
      a: [['a minha voz foi, e a dele voltou', 'voz'], ['Era do tamanho de uma moeda', 'crescer', null, null, 0.27], ['a moeda virou um prato', 'crescer', null, null, 1], ['o prato virou uma lagoa', 'crescer', null, null, 3], ['Caí bem nos braços dele', 'momento', 2]],
      extra: 'voz' },
    { sec: '21.', cap: '🍃 Capítulo 21 • Que barulho é esse?', cor: 'text-rose-700', emoji: '🍃', m: [['p11-acorda', 'Que nada, acabei de chegar', '🥖', 'O pão'], ['p11-beliscao', 'Ai!', '🤏', 'O beliscão'], ['p11-saida', 'Um olho só, como na torre', '👁️', 'A saída'], ['p11-mar', 'O outro olho', '👀', 'O outro olho']],
      alt: 'Numa gruta clara, Axel, enrolado no casaco do tio, empurra um pão inteiro para ele, e Hans descansa ao fundo; depois, Axel se belisca, e o tio tapa a boca com as mãos para não contar o segredo; Axel sai da gruta com um olho aberto e o outro fechado; por fim, o que ele viu',
      h: [[0, 'PÃO', '🥖', 34, 68, 15, 17], [1, 'VENTO', '🍃', 18, 46, 14, 14], [2, 'OLHO', '👁️', 38, 20, 14, 16], [3, 'ONDAS', '🌊', 20, 64, 70, 24]],
      a: [['me belisquei', 'momento', 1], ['Calcei as botas', 'momento', 2], ['Depois abri o outro', 'olhos']],
      extra: 'olhos' }
];

const img = (n) => `./imagens/parte-2/${n}.webp`;
const estrelas = [[505, 60, 1.1], [560, 118, .8], [610, 72, 1], [655, 150, .7], [700, 58, 1.2], [742, 128, .8], [790, 88, 1], [838, 150, .7], [880, 66, 1.1], [930, 120, .9], [975, 78, 1], [455, 118, .8], [690, 262, .6], [760, 268, .5], [300, 250, .7], [1060, 230, .8], [210, 420, .6], [1130, 430, .7]];
const EXTRA = {
    tunel: `<div class="vg-camada vg-escuro" data-q="1" aria-hidden="true"></div><svg class="vg-letras vg-brilhos" data-q="1" viewBox="0 0 1344 756" aria-hidden="true">${estrelas.map(([x, y, e], k) => `<g transform="translate(${x} ${y}) scale(${e})"><path style="animation-delay:${(k * 0.37 % 2.6).toFixed(2)}s" d="M0 -17L3 -3L17 0L3 3L0 17L-3 3L-17 0L-3 -3Z" fill="#FFF3C4"/></g>`).join('')}</svg>`,
    vapor: `<svg class="vg-letras vg-vapor" data-q="2" viewBox="0 0 1344 756" aria-hidden="true">${[[1010, 640], [1070, 600], [1110, 650]].map(([x, y], k) => `<ellipse style="animation-delay:${k * 0.9}s" cx="${x}" cy="${y}" rx="44" ry="30"/>`).join('')}</svg><svg class="vg-letras vg-vapor" data-q="3" viewBox="0 0 1344 756" aria-hidden="true">${[[448, 525], [462, 525], [672, 520], [686, 520], [902, 530], [916, 530]].map(([x, y], k) => `<ellipse style="animation-delay:${(k * 0.7).toFixed(1)}s" cx="${x}" cy="${y}" rx="20" ry="34"/>`).join('')}</svg>`,
    corte: `<div class="vg-camada vg-corte" data-q="1" aria-hidden="true"><img src="${img('p7-real')}" alt="" draggable="false" loading="lazy"></div>`,
    luz: `<svg class="vg-letras" data-q="1" viewBox="0 0 1344 756" aria-hidden="true">${['Abrir', 'quando', 'chegar', 'ao centro.'].map((t, k) => `<text x="758" y="${332 + k * 46}" font-size="30" text-anchor="middle" fill="#3B2314">${t}</text>`).join('')}</svg><div class="vg-camada vg-luz" data-q="1" aria-hidden="true"></div>`,
    voz: `<svg class="vg-letras vg-voz" data-q="0" viewBox="0 0 1344 756" aria-hidden="true"><path class="vg-caminho" d="M1106 280 C1070 284 1040 280 1008 292 C970 308 930 334 896 350 C850 374 820 392 784 406 C740 428 710 446 672 462 C630 484 590 500 546 514 C500 532 460 542 420 553 C390 562 330 574 270 580" fill="none"/><g class="vg-bola" style="opacity:0"><circle r="34" fill="#FDE68A" opacity=".22"/><circle r="20" fill="#FDE68A" opacity=".5"/><circle r="9" fill="#FFFBEB"/></g></svg><div class="vg-boca" aria-hidden="true">${[8, 4, 2, 1].map(k => `<img src="${img('p10-luz')}" alt="" draggable="false" loading="lazy" style="transform:scale(${(k * 0.27).toFixed(3)})">`).join('')}</div>`,
    olhos: `<div class="vg-camada vg-olhos" data-q="3" aria-hidden="true"></div>`
};
const regras = []; const paginas = P.map((p, i) => {
    const s = secao(p.sec), texto = s.paras.map(t => p.lab ? semChave(t) : t);
    const achar = (f) => { const k = texto.findIndex(t => semChave(t).toLowerCase().includes(f.toLowerCase())); if (k < 0) throw new Error(`pág. ${i}: frase não achada: ${f}`); if (texto.filter(t => semChave(t).toLowerCase().includes(f.toLowerCase())).length > 1) throw new Error(`pág. ${i}: frase repetida: ${f}`); return k + 1; };
    for (const [, palavra] of p.h || []) if (!texto.join(' ').includes(`{{${palavra}|`)) throw new Error(`pág. ${i}: palavra-chave não achada: ${palavra}`);
    const L = [], T = '                ';
    if (p.sec === 'Capa') L.push(`capa: true,`, `titulo: ${js(p.titulo)},`); else L.push(`capitulo: ${js(p.cap)}, corCapitulo: '${p.cor}',`, `titulo: ${js(s.sub)},`);
    L.push('texto: `' + texto.join('\n\n                    ').replace(/`/g, "'") + '`,', 'cena: {');
    const C = [`real: '${p.m[0][0]}.webp', emoji: '${p.emoji}',`, `alt: ${js(p.alt)},`, `legendaReal: ${js(p.m[0][1])},`];
    if (p.h) { C.push(`hotspots: [\n${p.h.map(([m, w, e, x, y, l, a]) => `                        { x: ${x}, y: ${y}, w: ${l}, h: ${a}, palavra: '${w}', emoji: '${e}' }`).join(',\n')}\n                    ],`);
        if (p.m.length > 1) p.h.forEach(([m], k) => regras.push(m === 0 ? `#drop-zone-${i}:not([data-vg="0"])[data-vg] [data-hotspot="${k}"] { display: none; }` : `#drop-zone-${i}:not([data-vg="${m}"]) [data-hotspot="${k}"] { display: none; }`)); }
    if (p.m.length > 1) {
        C.push(`realCena: VG.pagina(${i}, [${p.m.map(([f, l]) => `{ src: '${f}.webp', legenda: ${js(l)} }`).join(', ')}]),`, `precarregar: [${p.m.slice(1).map(([f]) => `'${f}.webp'`).join(', ')}],`);
        if (p.extra) C.push('extra: `' + EXTRA[p.extra] + '`,');
        C.push(`extraAbaixo: \`<div class="vg-momentos" data-vg-pagina="${i}" role="group" aria-label="Os momentos desta página">${p.m.map(([, , e, b], k) => `<button type="button" class="vg-momento" data-vg-ir="${k}" aria-pressed="${k === 0}"><span aria-hidden="true">${e}</span>${b}</button>`).join('')}</div>\`,`);
        C.push(`narracaoAcoes: [\n${p.a.filter(a => a[3] !== 1).map(([f, ac, m, , esc]) => `                        { em: { paragrafo: ${achar(f)}, palavra: ${js(f)} }, acao: '${ac}'${m != null ? `, momento: ${m}` : ''}${esc ? `, escala: ${esc}` : ''}, tocavel: true }`).join(',\n')}\n                    ],`, 'aoReiniciar: (api) => VG.reiniciar(api)');
    }
    if (PRONTOS.includes(p.lab)) C.push(`extraAbaixo: \`<div class="vg-porta"><button type="button" class="vg-entrar" data-laboratorio="${p.lab}"><span aria-hidden="true">🔬</span>Entrar no laboratório</button></div>\``);
    C[C.length - 1] = C[C.length - 1].replace(/,$/, '');
    return `            {\n${L.map(l => T + l).join('\n')}\n${C.map(l => T + '    ' + l).join('\n')}\n${T}}\n            }`;
}).join(',\n');

const entre = (a, b) => { const i = um.indexOf(a), f = um.indexOf(b, i); if (i < 0 || f < 0) throw new Error('trecho da Parte 1: ' + a); return um.slice(i, f); };
const cssComum = entre('        /* Letras e desenhos por cima', '        /* Pág. 4: a folha');
const cssLab = entre('        /* Laboratório: abre dentro', '        /* Palavras para tocar na cena');
const labJs = entre('    /* Laboratórios: um jogo à parte', '    window.LIVRO = {');
const CSS = cssComum.replace(`.drop-zone-target:not([data-vg]) .vg-letras`, `.drop-zone-target[data-vg="3"] .vg-letras[data-q="3"] { opacity: 1; }\n        .drop-zone-target:not([data-vg]) .vg-letras`)
    .replace(/        \.vg-lado[^\n]*\n/g, '').replace(/        \.vg-momento\.vg-extra[^\n]*\n/, '') + `
        /* Véus e cópias da cena que se mexem: só no momento deles */
        .vg-camada { position: absolute; inset: 0; z-index: 4; overflow: hidden; pointer-events: none; visibility: hidden; contain: strict; }
        .drop-zone-target[data-vg="1"] .vg-camada[data-q="1"], .drop-zone-target[data-vg="3"] .vg-camada[data-q="3"] { visibility: visible; }

        /* Pág. 1: o túnel no escuro, e os pingos de vidro que piscam depois que a luz sobe */
        .vg-escuro { opacity: 0; background: radial-gradient(circle at 43% 52%, rgba(6,5,12,0.35) 0%, rgba(6,5,12,0.97) 34%); }
        .drop-zone-target:not([data-vg="1"]) .vg-brilhos { visibility: hidden; }
        .vg-brilhos path { animation: vgPisca 2.6s ease-in-out infinite; }
        @keyframes vgPisca { 0%, 100% { transform: scale(0.2); opacity: 0.1; } 50% { transform: scale(1); opacity: 1; } }

        /* Pág. 6: vapor da água fervendo e das canecas; --forca cai enquanto a água esfria */
        .vg-vapor { --forca: 1; }
        .vg-vapor ellipse { fill: #fff; filter: blur(9px); opacity: 0; transform-box: fill-box; transform-origin: center; animation: vgVapor 3.6s ease-out infinite; }
        @keyframes vgVapor { 0% { opacity: 0; transform: translateY(20px) scale(0.6); } 30% { opacity: calc(0.55 * var(--forca)); } 100% { opacity: 0; transform: translateY(-110px) scale(1.7); } }

        /* Pág. 7: a câmera começa na gruta e sobe até o mar que está em cima */
        .vg-corte img { width: 100%; height: 100%; object-fit: cover; display: block; will-change: transform; }

        /* Pág. 8: a luz da lanterna encolhe */
        .vg-luz { --luz: 1; background: radial-gradient(circle at 46% 47%, transparent calc(var(--luz) * 46%), rgba(5,8,18,0.94) calc(var(--luz) * 100%)); }

        /* Pág. 10: a luz lá embaixo cresce: a mesma arte dentro dela mesma */
        .vg-boca { position: absolute; inset: 0; z-index: 4; overflow: hidden; pointer-events: none; opacity: 0; transition: opacity 0.45s ease; contain: strict; background: #10141d; }
        .drop-zone-target[data-vg="1"] .vg-boca { opacity: 1; }
        .vg-boca img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; transform-origin: 50% 50%; will-change: transform;
            -webkit-mask-image: radial-gradient(ellipse 50% 50% at 50% 50%, #000 62%, transparent 98%); mask-image: radial-gradient(ellipse 50% 50% at 50% 50%, #000 62%, transparent 98%); }
        .vg-caminho { stroke: none; }

        /* Pág. 11: os olhos de Axel, que se abrem para o que está lá fora */
        .vg-olhos { --abre: 0; background: radial-gradient(ellipse calc(62% + var(--abre) * 60%) calc(var(--abre) * 78%) at 50% 52%, transparent 58%, #2a1712 100%); }

        @media (prefers-reduced-motion: reduce) {
            .vg-letras, .vg-boca { transition: none; }
            .vg-brilhos path, .vg-vapor ellipse { animation: none; }
        }

`;
const cab = um.slice(0, um.indexOf('    <style>')).replace(/<!-- enderecos:inicio[\s\S]*?enderecos:fim -->/, (m) => m.replaceAll('Parte 1: O papel que caiu do livro', 'Parte 2: Por dentro da pedra').replaceAll('parte-1.html', 'parte-2.html'));
const corpo = `<body class="p-1 sm:p-2.5 select-none">\n<!-- sem-script:inicio (gerado por tools/build-enderecos.mjs) --><!-- sem-script:fim -->\n    <noscript>Este livro interativo precisa de JavaScript ativado no navegador.</noscript>\n`;
const rodape = um.slice(um.indexOf('</script>', um.indexOf('window.LIVRO = {')));
const fim = secao('Mensagem do fim').paras.join(' ');
writeFileSync('viagem-ao-centro-da-terra/parte-2.html', `${cab}    <style>
${CSS}${cssLab}        /* Palavras para tocar na cena: só as do momento que está à vista */
        ${regras.join('\n        ')}
    </style>
</head>
${corpo}
    <script>
    /* =========================================================================
       VIAGEM AO CENTRO DA TERRA (o clássico) — PARTE 2: POR DENTRO DA PEDRA
       Adaptação de Júlio Verne, capítulos XVIII a XXX. Rascunho.
       Escaleta, decisões e arte: docs/cadernos/viagem-classico-parte-2.md.
       Laboratórios 4, 5 e 6 (🔬): jogos em ./laboratorios/ (fichas em tools/laboratorios/<nome>/FICHA.md).
       ========================================================================= */
${readFileSync('tools/arte/viagem-parte-2-molde.js', 'utf8')}${labJs}    window.LIVRO = {
        obra: 'Viagem ao Centro da Terra',
        autor: 'Júlio Verne',
        parte: 2,
        totalPartes: 3,
        rascunho: true,
        imagens: './imagens/parte-2/',
        fim: {
            mensagem: ${js(fim)}
        },
        acoes: {
            // Vai para um momento da página, pela palavra do texto ou pela narração
            momento: (api, ctx) => VG.ir(api, ctx.ponto.momento),
            acender: (api, ctx) => { VG.ir(api, 1); VG.acender(3.2, ctx.instantaneo); },
            esfriar: (api, ctx) => {
                VG.ir(api, 3);
                const falta = ctx.tempoAte && ctx.tempoAte({ paragrafo: 7, palavra: 'Por fim' });
                VG.esfriar(falta > 2 ? Math.min(falta, 30) : 9, ctx.instantaneo);
            },
            subir: (api, ctx) => { VG.ir(api, 1); VG.subir(8, ctx.instantaneo); },
            encolherLuz: (api, ctx) => { VG.ir(api, 1); VG.luzAgora = 1; VG.encolherLuz(0.5, 7, ctx.instantaneo); },
            voz: (api, ctx) => { VG.ir(api, 0); VG.voz(1, 7, ctx.instantaneo); },
            crescer: (api, ctx) => {
                VG.ir(api, 1);
                if (ctx.ponto.escala === 0.27) VG.luzinha = 0.27;
                VG.crescer(ctx.ponto.escala, ctx.ponto.escala === 0.27 ? 0.1 : 2.4, ctx.instantaneo);
            },
            olhos: (api, ctx) => { VG.ir(api, 3); VG.olhos(5, ctx.instantaneo); }
        },
        paginas: [
${paginas}
        ]
    };
    ${rodape}`);
console.log('parte-2.html montado:', P.length, 'páginas');
