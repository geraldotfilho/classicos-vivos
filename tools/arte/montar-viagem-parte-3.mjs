// PROVISÓRIO (noite de 2026-12-27): monta viagem-ao-centro-da-terra/parte-3.html a partir do texto do caderno. Sai do repositório
// quando a parte estiver pronta; depois disso, parte-3.html se edita direto, como a Parte 1.
import { readFileSync, writeFileSync } from 'node:fs';
const md = readFileSync('docs/cadernos/viagem-classico-parte-3-texto.md', 'utf8');
const um = readFileSync('viagem-ao-centro-da-terra/parte-1.html', 'utf8');
const secao = (t) => { const i = md.indexOf(`\n## ${t}`); if (i < 0) throw new Error('sem seção ' + t); const f = md.indexOf('\n## ', i + 4), b = md.slice(i + 1, f < 0 ? undefined : f).split('\n').slice(1).join('\n').trim(); const sub = (b.match(/^\*Subtítulo\*: *(.+)$/m) || [])[1]; return { sub, paras: b.replace(/^\*Subtítulo\*.*$/m, '').trim().split(/\n\s*\n/).map(p => p.trim()) }; };
const semChave = (t) => t.replace(/\{\{([^|}]+)\|[^}]*\}\}/g, '$1');
const js = (s) => `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;

/* Cada página: gravuras (m), pontos de toque (h: momento, palavra, emoji, x, y, w, h em %), gatilhos da narração (a: frase, momento ou ação) */
const PRONTOS = (process.env.PRONTOS || '').split(',').filter(Boolean);   // laboratórios que já podem abrir pelo livro
const LAB = (n, nome, pasta, src, alt) => ({ sec: `Laboratório ${n}`, cap: `🔬 Laboratório ${n} • ${nome}`, cor: 'text-teal-700', emoji: '🔬', lab: pasta, m: [[src, nome]], alt });
const P = [
    { sec: 'Capa', titulo: 'Parte 3: O que havia lá embaixo', emoji: '🌊', m: [['p0-real', 'Esta parte balança']], alt: 'Num mar imenso debaixo da terra, Axel, o tio dele e Hans navegam numa jangada com vela de cobertor; atrás, uma floresta de cogumelos gigantes; em cima, nuvens brancas sob um teto de pedra', h: [] },
    { sec: '22.', cap: '🍄 Capítulo 22 • A floresta de cogumelos', cor: 'text-amber-700', emoji: '🍄', m: [['p1-real', 'Aqui ficam as ondas', '🌊', 'O mar'], ['p1-cogumelos', 'Como uma formiga no jardim', '🍄', 'Os cogumelos'], ['p1-medida', 'Muito obrigado, viu?', '🌡️', 'A medida'], ['p1-osso', 'E onde estão os bichos?', '🦴', 'O osso']],
      alt: 'Na praia do mar de baixo, o tio de Axel mostra tudo de braços abertos, Axel olha espantado e Hans pega água num riacho; depois, os três, pequenininhos, no pé de cogumelos do tamanho de torres; o tio abraça um cogumelo, e Axel olha o termômetro de braços cruzados; por fim, os três olham para o mar, ao lado de um osso maior que Axel',
      h: [[0, 'NUVENS', '☁️', 20, 10, 60, 28], [1, 'COGUMELOS', '🍄', 48, 2, 40, 45], [3, 'OSSO', '🦴', 19, 72, 34, 24]],
      a: [['uma porção de guarda-sóis', 'olharAlto'], ['pendurei o termômetro', 'momento', 2], ['tropecei num galho branco', 'momento', 3]], extra: 'alto' },
    { sec: '23.', cap: '🧭 Capítulo 23 • O porto de Grauben', cor: 'text-sky-700', emoji: '🧭', m: [['p2-real', 'Um nó muito bonito', '🪵', 'A jangada'], ['p2-bussola', 'A ponta vermelha mostra o que ficou para trás', '🧭', 'A bússola'], ['p2-peixe', 'Ele não tem olhos!', '🐟', 'O peixe'], ['p2-ferro', 'Dentes', '🦷', 'O ferro']],
      alt: 'Na praia, os três amarram troncos para fazer a jangada; depois, vista do alto, a bússola na areia, com o mar em cima e os cogumelos embaixo, e a ponta vermelha virada para os cogumelos; na jangada, Hans segura um peixe sem olhos, e Axel abana a mão na frente dele; por fim, os três olham uma barra de ferro com cinco furos redondos em fila',
      h: [[0, 'JANGADA', '🪵', 20, 70, 34, 23], [1, 'BÚSSOLA', '🧭', 33, 20, 34, 60], [2, 'PEIXE', '🐟', 34, 47, 15, 15], [3, 'DENTES', '🦷', 33, 57, 36, 16]],
      a: [['Fiquei em pé na areia', 'agulha'], ['Hans pescou um', 'momento', 2], ['Puxamos de volta', 'momento', 3]], extra: 'agulha2' },
    LAB(7, 'A mordida', 'mordida', 'p3-real', 'No chão da jangada, uma barra de ferro com cinco furos redondos em fila e três barras de massinha coloridas, cada uma com marcas de dentes diferentes'),
    { sec: '24.', cap: '🦕 Capítulo 24 • Seis monstros, ou dois?', cor: 'text-indigo-700', emoji: '🦕', m: [['p4-seis', 'Um, dois, três, quatro, cinco, seis!', '👀', 'Os monstros'], ['p4-dois', 'Um ic-ti-os-sau-ro e um ple-si-os-sau-ro', '🌊', 'Os dois'], ['p4-ondas', 'Deita!', '🪢', 'As ondas'], ['p4-coluna', 'Outro!', '⛲', 'Lá longe']],
      alt: 'Em volta da jangada saem da água um focinho, um olho, uma cauda, um pescoço comprido, umas costas redondas e uma nadadeira; depois, dois répteis marinhos gigantes, um azul com jeito de golfinho e um verde de pescoço comprido, se empurram na água; os três se seguram deitados na jangada, em cima de uma onda; por fim, com o mar calmo, Axel aponta uma coluna de água muito longe',
      h: [[0, 'PESCOÇO', '🦕', 59, 6, 25, 27], [0, 'CAUDA', '🐋', 15, 60, 21, 32], [3, 'REMO', '🚣', 27, 57, 35, 38]],
      a: [['Aí a jangada subiu', 'contar'], ['Hans olhava também', 'dois'], ['estava em pé, agarrado no mastro', 'momento', 1], ['Deitamos os três', 'momento', 2], ['O mar foi alisando', 'momento', 3]], extra: 'conta' },
    { sec: '25.', cap: '🏝️ Capítulo 25 • A ilha que soprava', cor: 'text-emerald-700', emoji: '🏝️', m: [['p5-real', 'Uma chaleira enterrada', '⛲', 'A ilha'], ['p5-medida', 'Seis a cinco!', '🌡️', 'A poça'], ['p5-sabado', 'Sábado', '🪙', 'O sábado'], ['p5-cabelo', 'Por que está me olhando assim?', '⚡', 'O cabelo']],
      alt: 'Axel pula da jangada para uma ilha de pedra, onde um jato de água sobe até as nuvens; depois, ajoelhado ao lado de uma poça quente, ele mergulha o termômetro num barbante e comemora, e o tio põe na boca o dedo queimado; na jangada, Hans estende a mão e o tio vira a bolsa molhada; por fim, o cabelo do tio está todo em pé, e uma nuvem preta cresce atrás dele',
      h: [[0, 'GÊISER', '⛲', 31, 4, 13, 54], [0, 'ILHA', '🏝️', 5, 62, 34, 32]],
      a: [['Pendurei o termômetro num barbante', 'momento', 1], ['Nisso, Hans estendeu a mão', 'momento', 2], ['Voltamos para a jangada', 'momento', 3]], extra: 'jato' },
    { sec: '26.', cap: '⚡ Capítulo 26 • A bola de fogo', cor: 'text-violet-700', emoji: '⚡', m: [['p6-vento', 'Vai ter bolo?', '🌧️', 'A tempestade'], ['p6-real', 'Uma visita que quer conhecer a casa', '⚪', 'A bola'], ['p6-bota', 'A bota ficou', '🥾', 'A bota'], ['p6-areia', 'Areia!', '🏖️', 'A areia']],
      alt: 'Na jangada, debaixo de chuva, Hans amarra Axel no mastro, e o tio berra alguma coisa para ele; depois, os três, amarrados e quietinhos, olham uma bola de luz que passeia e para em cima da bússola; o tio puxa Axel pela cintura, e a bota dele fica grudada na caixa de ferro; por fim, Axel e o tio, de mãos dadas, na jangada encalhada na areia',
      h: [[0, 'RAIO', '⚡', 60, 14, 18, 34], [2, 'BOTA', '🥾', 40, 69, 9, 18], [2, 'ÍMÃ', '🧲', 30, 64, 10, 22]],
      a: [['De repente, tudo parou', 'bola'], ['Fui tirar o pé', 'momento', 2], ['senti uma coisa debaixo de mim', 'momento', 3]], extra: 'bola' },
    { sec: '27.', cap: '🧭 Capítulo 27 • A bússola diz que voltamos', cor: 'text-rose-700', emoji: '🧭', m: [['p7-real', 'Nem pede desculpa!', '☝️', 'A bronca'], ['p7-bussola', 'A ponta vermelha mostra a terra', '🧭', 'A bússola'], ['p7-pegadas', 'Nenhuma pegada', '🔎', 'A areia'], ['p7-trilha', 'Duas fileiras de pegadas', '👣', 'A trilha']],
      alt: 'O tio de Axel briga com o mar, de dedo em pé, e uma onda molha as botas dele, enquanto Axel anota no caderno; vista do alto, a bússola na areia, com o mar embaixo e a mata em cima, e a ponta vermelha virada para a mata; Axel, sozinho, de caderno na mão, procura pegadas na areia lisa; por fim, duas fileiras de pegadas novas entram numa mata sem cor',
      h: [[0, 'MAR', '🌊', 66, 52, 33, 38], [3, 'PEGADAS', '👣', 32, 42, 34, 57]],
      ini: 0, a: [['Fiquei em pé na areia', 'agulha'], ['ficou vermelho. Depois ficou roxo', 'momento', 0], ['fui dar uma olhada', 'momento', 2], ['Na areia lisinha', 'momento', 3]], extra: 'agulha7' },
    { sec: '28.', cap: '🌫️ Capítulo 28 • A floresta sem sombra', cor: 'text-stone-600', emoji: '🐘', m: [['p8-real', 'Cadê a minha sombra?', '👤', 'A sombra'], ['p8-mastodontes', 'Mas-to-don-tes', '🐘', 'Os bichos'], ['p8-cochicho', 'Mais perto! Mais longe!', '🤫', 'O cochicho'], ['p8-vulto', 'Não sei até hoje', '🌫️', 'O vulto']],
      alt: 'Numa floresta sem cor, o tio de Axel pula para ver se a sombra dele aparece, e Axel olha para o chão; depois, uma família de mastodontes come folhas, e o filhote segura o rabo da mãe; escondidos atrás de uma folha, o tio aponta para a frente, e Axel puxa ele para trás; por fim, os dois vão embora de mãos dadas, e Axel olha para o fundo da mata',
      h: [[0, 'SOMBRA', '👤', 26, 80, 36, 18], [0, 'FLORESTA', '🌳', 62, 8, 36, 60], [1, 'TROMBA', '🐘', 69, 41, 13, 22], [1, 'FILHOTE', '🐾', 50, 63, 11, 18]],
      a: [['Um galho estalou', 'momento', 1], ['Então fez a coisa mais difícil', 'momento', 2], ['Bem no fundo da mata', 'vulto']], extra: 'vulto' },
    { sec: '29.', cap: '💥 Capítulo 29 • A pressa de Axel', cor: 'text-red-700', emoji: '🌀', m: [['p9-real', 'O dedo se lembrou antes de mim', '👆', 'Os riscos'], ['p9-pressa', 'Depois, tio, depois!', '🪨', 'A pedra'], ['p9-longe', 'Cinco, quatro, três...', '⏱️', 'A contagem'], ['p9-ralo', 'Um mar na banheira', '🌀', 'O ralo']],
      alt: 'Axel passa o dedo nos riscos de uma pedra, e o tio levanta os braços de alegria; depois, uma pedra enorme tapa o túnel, Axel sacode os braços com pressa, e o tio pede calma; na jangada, longe da praia, Axel e o tio tapam os ouvidos um do outro; por fim, o mar gira como a água de uma banheira e leva a jangada',
      h: [[0, 'NOME', '✍️', 15, 24, 18, 26], [1, 'PEDRA', '🪨', 31, 9, 38, 30], [3, 'RALO', '🌀', 44, 44, 36, 36]],
      a: [['Nunca tinha me acontecido aquilo', 'momento', 1], ['Meu tio contou no relógio', 'contagem'], ['A pedra sumiu', 'momento', 3]], extra: 'explosao' },
    { sec: '30.', cap: '🌋 Capítulo 30 • Que sorte, um vulcão!', cor: 'text-orange-700', emoji: '🌋', m: [['p10-queda', 'Foi culpa minha!', '🌊', 'A descida'], ['p10-pao', 'Gostinho de mar', '🥖', 'O pão'], ['p10-real', 'Que sorte!', '🌋', 'O calor'], ['p10-relogio', 'Quando vem o próximo?', '⏱️', 'A espera']],
      alt: 'Os três descem na jangada por um túnel cheio de água, como num escorregador; depois, com a água parada, Axel reparte o último pão em três pedaços; está tudo vermelho e quente, Axel abana a fumaça e o tio bate palmas de alegria; por fim, os dois esperam, o tio com o relógio na mão e Axel olhando para cima',
      h: [[1, 'PÃO', '🥖', 37, 63, 29, 14], [2, 'FUMAÇA', '💨', 14, 16, 20, 45]],
      a: [['De repente, o barulho acabou', 'momento', 1], ['Só que foi esquentando', 'esquentar'], ['O que será que empurrava', 'momento', 3]], extra: 'calor' },
    LAB(8, 'O fôlego do vulcão', 'folego', 'p11-real', 'Um corte numa montanha mostra um cano comprido, cheio de pedra derretida cor de laranja, com bolhas de vários tamanhos presas dentro dela'),
    { sec: '31.', cap: '🍇 Capítulo 31 • Que lugar é este?', cor: 'text-purple-700', emoji: '🍇', m: [['p12-luz', 'Ainda não, tio...', '🫧', 'O tranco'], ['p12-uvas', 'Neve não dá em cacho', '👁️', 'Um olho só'], ['p12-crianca', 'Stromboli!', '🌋', 'A menina'], ['p12-letra', 'Uma letra bem pequena', '📓', 'O caderno'], ['p12-hans', 'Sábado', '⛵', 'Hans']],
      alt: 'A jangada sobe com um tranco, e Axel, de cachecol até o nariz, levanta o braço para pedir que esperem; depois, sentado na grama, ele abre um olho só diante de um cacho de uvas; uma menina de chapéu de palha aponta para a montanha que solta fumaça; o tio olha para o outro lado, e Axel encosta o nariz no caderno; por fim, Hans, num barco, acena e sorri',
      h: [[0, 'CACHECOL', '🧣', 45, 32, 12, 24], [1, 'UVAS', '🍇', 54, 13, 12, 27], [2, 'STROMBOLI', '🌋', 53, 8, 24, 38]],
      a: [['Abri um olho, só um', 'olhos'], ['uma menina de chapéu de palha', 'momento', 2], ['me empresta o caderno', 'momento', 3], ['Na beira da água', 'momento', 4]], extra: 'olhos' },
    { sec: '32.', cap: '🐜 Capítulo 32 • Quem está mentindo?', cor: 'text-teal-700', emoji: '🐜', m: [['p13-pulga', 'Uma pulga atrás da orelha', '🍇', 'A pulga'], ['p13-real', 'Cadê as pegadas?', '☝️', 'O dedo'], ['p13-agulhas', 'Uma para cá, outra para lá', '🧭', 'As duas bússolas']],
      alt: 'No tapete da sala, ao lado das pedras em fila e de um prato de uvas, Axel coça atrás da orelha; depois, Grauben, à mesa, aponta para uma página do caderno, enquanto Axel e o tio olham; por fim, as duas bússolas em cima do mapa, com as pontas vermelhas viradas para lados contrários',
      h: [[0, 'PULGA', '🐜', 59, 45, 15, 24], [1, 'CADERNO', '📓', 42, 66, 20, 14], [2, 'MAPA', '🗺️', 5, 78, 88, 20], [2, 'AGULHAS', '🧭', 18, 30, 63, 47]],
      a: [['foi lendo, folha por folha', 'momento', 1], ['balançaram. Ninguém respirava', 'agulhas']], extra: 'agulhas' },
    LAB(9, 'Qual delas mente?', 'agulhas', 'p14-real', 'Em cima da mesa, duas bússolas iguais, um caderno aberto e uma porção de agulhinhas vermelhas e brancas em volta de uma luz azulada'),
    { sec: '33.', cap: '🌙 Capítulo 33 • A página dobrada', cor: 'text-indigo-700', emoji: '🌙', m: [['p15-caderno', 'Em que dia ela mudou?', '📓', 'O caderno'], ['p15-mapa', 'A gente nunca voltou!', '🗺️', 'O caminho'], ['p15-danca', 'Eu disse!', '🪑', 'A dança'], ['p15-real', 'Por via das dúvidas', '👖', 'A cama']],
      alt: 'Axel e Grauben, à mesa, entendem tudo de uma vez diante do caderno; depois, um mapa de massinha mostra o mar entre duas praias, uma com cogumelos e outra com árvores sem cor, e o caminho da jangada vai de uma até a outra; o tio dança com os dois pela sala; por fim, de noite, Axel está na cama vestido de calça e casaco, com o cachecol na cadeira e as botas no chão, e a luz do corredor entra pela porta',
      h: [[1, 'CAMINHO', '🗺️', 38, 22, 42, 62], [3, 'CALÇA', '👖', 35, 45, 22, 16]],
      a: [['No mapa, eu tinha riscado', 'caminho'], ['Grauben apagou a volta', 'desdobrar'], ['Dançou com Grauben', 'momento', 2], ['De noite, a luz do corredor', 'momento', 3]], extra: 'mapa' },
    { sec: 'O que é de verdade?', cap: '🍎 O que é de verdade?', cor: 'text-lime-700', emoji: '🍎', m: [['p16-real', 'Prometi a Grauben']], alt: 'Em cima da mesa, um caderno aberto e, em volta, uma maçã cortada, um vulcão, a Terra aberta com o meio brilhante, um fóssil, um cogumelo e uma bússola', h: [] }
];

const img = (n) => `./imagens/parte-3/${n}.webp`;
/* A agulha é a mesma em todo o livro: ponta vermelha, ponta branca; r é o meio comprimento */
const agulha = (classe, x, y, r) => `<g transform="translate(${x} ${y})"><g class="${classe}"><path d="M0 ${-r}L${r * .13} 0H${-r * .13}Z" fill="#DC2626" stroke="#7F1D1D" stroke-width="2.5" stroke-linejoin="round"/><path d="M0 ${r}L${r * .13} 0H${-r * .13}Z" fill="#FFFBEB" stroke="#78350F" stroke-width="2.5" stroke-linejoin="round"/></g><circle r="${r * .12}" fill="#B08642" stroke="#5B3A12" stroke-width="2.5"/></g>`;
const svg = (q, dentro, classe = '') => `<svg class="vg-letras ${classe}" data-q="${q}" viewBox="0 0 1344 756" aria-hidden="true">${dentro}</svg>`;
/* pág. 4: os seis pedaços, na ordem em que saem da água; o terceiro número diz de quem é cada um */
const PEDACOS = [[226, 262, 1], [1142, 262, 2], [905, 34, 2], [1080, 500, 2], [300, 452, 1], [340, 70, 1]];
const EXTRA = {
    alto: `<div class="vg-camada vg-corte" data-q="1" aria-hidden="true"><img src="${img('p1-cogumelos')}" alt="" draggable="false" loading="lazy"></div>`,
    agulha2: svg(1, agulha('vg-ponteiro', 672, 379, 138)),
    agulha7: svg(1, agulha('vg-ponteiro', 672, 379, 138)),
    conta: svg(0, PEDACOS.map(([x, y, de], k) => `<g class="vg-conta" data-de="${de}" transform="translate(${x} ${y})" style="opacity:0"><circle r="34"/><text y="14" text-anchor="middle" font-size="42" fill="#fff" class="vg-seis">${k + 1}</text><text y="14" text-anchor="middle" font-size="42" fill="#fff" class="vg-dois">${de}</text></g>`).join(''), 'vg-contas'),
    jato: svg(0, [[492, 330], [522, 360], [556, 340], [508, 300], [540, 310], [476, 372], [570, 372]].map(([x, y], k) => `<circle style="animation-delay:${(k * .31).toFixed(2)}s" cx="${x}" cy="${y}" r="${10 + k % 3 * 3}"/>`).join(''), 'vg-jato'),
    bola: svg(1, `<path class="vg-caminho" d="M1190 30 C1090 90 900 20 760 90 C640 150 560 120 520 230 C500 300 560 300 620 260 C680 220 740 300 800 270 C880 240 960 330 1066 420" fill="none"/><g transform="translate(1066 458) scale(1 .45)"><g class="vg-piao"><path d="M0 -24L6 0H-6Z" fill="#DC2626"/><path d="M0 24L6 0H-6Z" fill="#fff"/></g></g><g class="vg-bola" style="opacity:0"><circle r="70" fill="#BFDBFE" opacity=".16"/><circle r="44" fill="#DBEAFE" opacity=".38"/><circle r="25" fill="#F8FAFC"/><path d="M-12 -4Q0 -16 12 -4" stroke="#93C5FD" stroke-width="3" fill="none"/></g>`),
    vulto: `<svg class="vg-letras vg-vulto" data-q="3" viewBox="0 0 1344 756" aria-hidden="true"><g style="opacity:0"><ellipse cx="960" cy="96" rx="30" ry="36"/><path d="M960 128C1006 130 1026 170 1022 250L1012 430H974L960 320L946 430H908L898 250C894 170 914 130 960 128Z"/></g></svg>`,
    explosao: svg(0, `<g font-size="96" text-anchor="middle">${[['A', 232], ['S', 318]].map(([l, x]) => `<text x="${x + 2.5}" y="${322.5}" fill="#D6D3D1" opacity=".55">${l}</text><text x="${x}" y="320" fill="#23262F">${l}</text>`).join('')}</g>`)
        + svg(2, `<text class="vg-numero" x="672" y="170" font-size="150" text-anchor="middle" fill="#FFFBEB" stroke="#7C2D12" stroke-width="10" paint-order="stroke" stroke-linejoin="round"></text>`)
        + `<div class="vg-camada vg-clarao" data-q="2" aria-hidden="true"></div>`
        + svg(3, `<g transform="translate(874 452) scale(1 .46)">${[60, 104, 152, 204].map((r, k) => `<circle r="${r}" style="animation-duration:${2.2 + k * .9}s" stroke-dasharray="${r * 1.5} ${r * .9} ${r * .7} ${r * 1.1}"/>`).join('')}</g>`, 'vg-giro'),
    calor: `<div class="vg-camada vg-frio" data-q="2" aria-hidden="true"></div>`,
    olhos: `<div class="vg-camada vg-clarao" data-q="1" aria-hidden="true"></div><div class="vg-camada vg-olhos" data-q="1" aria-hidden="true"></div>`,
    agulhas: svg(2, agulha('vg-ponteiro vg-certa', 435, 407, 122) + agulha('vg-ponteiro vg-torta', 904, 407, 122)),
    /* pág. 15: a ida, a volta que a bússola inventou e o resto do caminho, que é a volta desvirada */
    mapa: svg(1, `<path class="vg-ida" d="M842 178C800 250 600 260 560 330C536 372 590 400 660 420"/><path class="vg-volta" d="M660 420C770 440 900 400 960 330C1000 280 1040 220 1050 168"/><path class="vg-segue" d="M660 420C770 440 860 470 850 520C846 560 860 590 852 634"/><g class="vg-partida" transform="translate(842 178)"><circle r="17"/></g><g class="vg-chegada vg-falsa" transform="translate(1050 168)" style="opacity:0"><circle r="17"/></g><g class="vg-chegada vg-verdadeira" transform="translate(852 634)" style="opacity:0"><circle r="17"/><circle r="28" fill="none" stroke="#DC2626" stroke-width="5"/></g>`, 'vg-mapa')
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
        .drop-zone-target[data-vg="1"] .vg-camada[data-q="1"], .drop-zone-target[data-vg="2"] .vg-camada[data-q="2"] { visibility: visible; }

        /* Pág. 1: a câmera começa na areia, onde estão os três, e sobe até o chapéu dos cogumelos */
        .vg-corte img { width: 100%; height: 100%; object-fit: cover; display: block; will-change: transform; }

        /* Pág. 4: seis pedaços numerados que viram dois bichos */
        .vg-conta { transition: opacity 0.3s ease; }
        .vg-conta circle { fill: #B45309; stroke: #FFFBEB; stroke-width: 5; transition: fill 0.5s ease; }
        .vg-contas .vg-dois, .vg-contas.vg-juntos .vg-seis { display: none; }
        .vg-contas.vg-juntos .vg-dois { display: inline; }
        .vg-contas.vg-juntos [data-de="1"] circle { fill: #1D4ED8; }
        .vg-contas.vg-juntos [data-de="2"] circle { fill: #15803D; }

        /* Pág. 5: pingos que sobem no jato */
        .vg-jato circle { fill: #fff; opacity: 0; animation: vgJato 2.2s ease-out infinite; }
        @keyframes vgJato { 0% { opacity: 0; transform: translateY(60px); } 25% { opacity: 0.85; } 100% { opacity: 0; transform: translateY(-300px); } }

        /* Pág. 8: o vulto no fundo da mata */
        .drop-zone-target[data-vg="3"] .vg-vulto { opacity: 1; }
        .vg-vulto g { fill: #8d8673; filter: blur(9px); }

        /* Pág. 9: a contagem, o clarão e o mar que gira */
        .vg-clarao { --claro: 0; background: radial-gradient(circle at 50% 42%, #fff 0%, #FFF7D6 45%, #FDBA74 100%); opacity: var(--claro); }
        .vg-giro circle { fill: none; stroke: #fff; stroke-width: 9; stroke-linecap: round; opacity: 0.75; animation: vgGira 3s linear infinite; }
        @keyframes vgGira { to { transform: rotate(360deg); } }

        /* Pág. 10: o frio do túnel, que vai embora */
        .vg-frio { --frio: 0; background: #0b2a4a; opacity: calc(var(--frio) * 0.62); }

        /* Pág. 12: os olhos de Axel, que se abrem para o que está lá fora */
        .vg-olhos { --abre: 0; background: radial-gradient(ellipse calc(62% + var(--abre) * 60%) calc(var(--abre) * 78%) at 50% 52%, transparent 58%, #2a1712 100%); opacity: 0; }

        .vg-caminho { stroke: none; }

        /* Pág. 15: o caminho no mapa */
        .vg-mapa path { fill: none; stroke: #7F1D1D; stroke-width: 11; stroke-linecap: round; }
        .vg-mapa .vg-segue { stroke: #DC2626; }
        .vg-mapa circle { fill: #7F1D1D; stroke: #FFFBEB; stroke-width: 5; }

        @media (prefers-reduced-motion: reduce) {
            .vg-letras, .vg-conta, .vg-conta circle { transition: none; }
            .vg-jato circle, .vg-giro circle { animation: none; }
        }

`;
const cab = um.slice(0, um.indexOf('    <style>')).replace(/<!-- enderecos:inicio[\s\S]*?enderecos:fim -->/, (m) => m.replaceAll('Parte 1: O papel que caiu do livro', 'Parte 3: O que havia lá embaixo').replaceAll('parte-1.html', 'parte-3.html'));
const corpo = `<body class="p-1 sm:p-2.5 select-none">\n<!-- sem-script:inicio (gerado por tools/build-enderecos.mjs) --><!-- sem-script:fim -->\n    <noscript>Este livro interativo precisa de JavaScript ativado no navegador.</noscript>\n`;
const rodape = um.slice(um.indexOf('</script>', um.indexOf('window.LIVRO = {')));
const fim = secao('Mensagem do fim').paras.join(' ');
writeFileSync('viagem-ao-centro-da-terra/parte-3.html', `${cab}    <style>
${CSS}${cssLab}        /* Palavras para tocar na cena: só as do momento que está à vista */
        ${regras.join('\n        ')}
    </style>
</head>
${corpo}
    <script>
    /* =========================================================================
       VIAGEM AO CENTRO DA TERRA (o clássico) — PARTE 3: O QUE HAVIA LÁ EMBAIXO
       Adaptação de Júlio Verne, capítulos XXX a XLV. Rascunho.
       Escaleta, decisões e arte: docs/cadernos/viagem-classico-parte-3.md.
       Laboratórios 7, 8 e 9 (🔬): jogos em ./laboratorios/ (fichas em tools/laboratorios/<nome>/FICHA.md).
       ========================================================================= */
${readFileSync('tools/arte/viagem-parte-3-molde.js', 'utf8')}${labJs}    window.LIVRO = {
        obra: 'Viagem ao Centro da Terra',
        autor: 'Júlio Verne',
        parte: 3,
        totalPartes: 3,
        rascunho: true,
        imagens: './imagens/parte-3/',
        fim: {
            mensagem: ${js(fim)}
        },
        acoes: {
            // Vai para um momento da página, pela palavra do texto ou pela narração
            momento: (api, ctx) => VG.ir(api, ctx.ponto.momento),
            olharAlto: (api, ctx) => { VG.ir(api, 1); VG.subir(8, ctx.instantaneo); },
            agulha: (api, ctx) => { VG.ir(api, 1); VG.agulha(api.pagina, 4.5, ctx.instantaneo); },
            contar: (api, ctx) => {
                VG.ir(api, 0);
                const falta = ctx.tempoAte && ctx.tempoAte({ paragrafo: 2, palavra: 'Seis!' });
                VG.contar(falta > 4 ? Math.min(falta, 60) : 7, ctx.instantaneo);
            },
            dois: (api) => { VG.ir(api, 0); VG.dois(); },
            bola: (api, ctx) => { VG.ir(api, 1); VG.bola(13, ctx.instantaneo); },
            vulto: (api, ctx) => { VG.ir(api, 3); VG.vulto(7, ctx.instantaneo); },
            contagem: (api, ctx) => {
                VG.ir(api, 2);
                const falta = ctx.tempoAte && ctx.tempoAte({ paragrafo: 6, palavra: 'BUM' });
                VG.contagem(falta > 3 ? Math.min(falta, 30) : 6, ctx.instantaneo);
            },
            esquentar: (api, ctx) => { VG.ir(api, 2); VG.esquentar(8, ctx.instantaneo); },
            olhos: (api, ctx) => { VG.ir(api, 1); VG.olhos(5, ctx.instantaneo); },
            agulhas: (api, ctx) => { VG.ir(api, 2); VG.agulha(api.pagina, 4.5, ctx.instantaneo); },
            caminho: (api, ctx) => { VG.ir(api, 1); VG.caminho(5, ctx.instantaneo); },
            desdobrar: (api, ctx) => { VG.ir(api, 1); VG.desdobrar(6, ctx.instantaneo); }
        },
        paginas: [
${paginas}
        ]
    };
    ${rodape}`);
console.log('parte-3.html montado:', P.length, 'páginas');
