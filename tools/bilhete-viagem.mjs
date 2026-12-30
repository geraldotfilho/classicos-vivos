// O bilhete em código de Viagem ao Centro da Terra (Parte 1, págs. 2 e 4), em outro idioma.
// As letras do papel são um desenho (SVG) no HTML da parte, em português. Cada idioma tem a sua frase, escrita de trás
// para a frente; este script desenha as letras no mesmo papel, na mesma perspectiva, pelo lado certo e pelo avesso, e
// grava o resultado em `trocas` das páginas 2 e 4 do idioma (o motor troca o desenho: AGENTS.md §2.8).
//
//   node tools/bilhete-viagem.mjs fr ELLASIU SYJERR ETALEDE RTNECEP ATEEREIN REDERBMO LSIUS
//
// Uma palavra por linha do papel. A palavra que Axel lê contra a luz (OMBRE, em francês) precisa caber inteira numa linha.
//   node tools/bilhete-viagem.mjs en UOYWON DERADI HTRAEEHT FOERTNEC EHTOT WODAHS EHTWOLLOF
//   node tools/bilhete-viagem.mjs --conferir en   (o que está desenhado dá mesmo a mensagem que os dois leem no cap. 4?)
//
// Rode de novo se a página 2 ou a 4 do idioma for refeita do zero, e depois `montar`.
import { readFileSync, writeFileSync } from 'node:fs';

if (process.argv[2] === '--conferir') conferir(process.argv[3]);
const [idioma, ...linhas] = process.argv.slice(2);
if (!idioma || linhas.length < 3) { console.log('uso: node tools/bilhete-viagem.mjs <idioma> LINHA1 LINHA2 ...'); process.exit(2); }
const html = readFileSync('viagem-ao-centro-da-terra/parte-1.html', 'utf8');

/* Grupo de letras do original: [{ m: [a,b,c,d,e,f], letra, linha, coluna }] */
const LINHAS_PT = ['IUFUE', 'ARRETAD', 'ORTNECO', 'ÉTA', 'ARBMOS', 'AAGIS'];
function letrasDe(marca) {
    const g = html.slice(html.indexOf(marca)).match(/^[^>]*>((?:<text[^>]*>[^<]*<\/text>)+)/)[1];
    const todas = [...g.matchAll(/matrix\(([^)]+)\)" y="35">([^<]+)</g)].map(m => ({ m: m[1].split(',').map(Number), letra: m[2] }));
    if (todas.map(x => x.letra).join('') !== LINHAS_PT.join('')) throw new Error(`o bilhete em português mudou: ${todas.map(x => x.letra).join('')}`);
    let k = 0;
    LINHAS_PT.forEach((l, linha) => [...l].forEach((_, coluna) => Object.assign(todas[k++], { linha, coluna })));
    return todas;
}

/* Sistema linear por eliminação (mínimos quadrados pelas equações normais) */
function resolver(A, b) {
    const n = A[0].length, M = [...Array(n)].map((_, i) => [...[...Array(n)].map((_, j) => A.reduce((s, l) => s + l[i] * l[j], 0)), A.reduce((s, l, k) => s + l[i] * b[k], 0)]);
    for (let i = 0; i < n; i++) {
        let p = i;
        for (let k = i; k < n; k++) if (Math.abs(M[k][i]) > Math.abs(M[p][i])) p = k;
        [M[i], M[p]] = [M[p], M[i]];
        for (let k = 0; k < n; k++) if (k !== i) { const f = M[k][i] / M[i][i]; for (let j = i; j <= n; j++) M[k][j] -= f * M[i][j]; }
    }
    return M.map((l, i) => l[n] / l[i]);
}

/* Perspectiva: (coluna, linha) → (x, y) */
function perspectiva(pontos) {
    const A = [], b = [];
    for (const [u, v, x, y] of pontos) {
        A.push([u, v, 1, 0, 0, 0, -u * x / 1000, -v * x / 1000]); b.push(x);
        A.push([0, 0, 0, u, v, 1, -u * y / 1000, -v * y / 1000]); b.push(y);
    }
    const h = resolver(A, b);
    return (u, v) => { const w = h[6] * u / 1000 + h[7] * v / 1000 + 1; return [(h[0] * u + h[1] * v + h[2]) / w, (h[3] * u + h[4] * v + h[5]) / w]; };
}

const colunas = Math.max(...linhas.map(l => [...l].length)), larguraPt = 6, alturaPt = 5;
const passoU = larguraPt / (colunas - 1), passoV = alturaPt / (linhas.length - 1), aperto = Math.min(1, passoU * 1.04, passoV * 1.04);
const num = (n, c = 3) => n.toFixed(c);

function desenhar(marca, espelho) {
    const original = letrasDe(marca);
    const onde = (c) => (espelho ? larguraPt - c : c);
    const P = perspectiva(original.map(x => [onde(x.coluna), x.linha, x.m[4], x.m[5]]));
    const deriva = (u, v) => { const e = 1e-3, [x, y] = P(u, v), [xu, yu] = P(u + e, v), [xv, yv] = P(u, v + e); return [(xu - x) / e, (yu - y) / e, (xv - x) / e, (yv - y) / e]; };
    // Quanto a letra ocupa do passo da grade, medido no original
    let ku = 0, kv = 0;
    for (const x of original) { const d = deriva(onde(x.coluna), x.linha); ku += Math.abs(x.m[0]) / d[0]; kv += x.m[3] / d[3]; }
    ku /= original.length; kv /= original.length;
    let saida = '';
    linhas.forEach((l, i) => [...l].forEach((letra, j) => {
        const u = espelho ? larguraPt - j * passoU : j * passoU, v = i * passoV;
        const [x, y] = P(u, v), d = deriva(u, v), s = espelho ? -1 : 1;
        const m = [s * d[0] * ku * aperto, s * d[1] * ku * aperto, d[2] * kv * aperto, d[3] * kv * aperto, x, y];
        saida += `<text transform="matrix(${m.map(n => num(n)).join(',')})" y="35">${letra}</text>`;
    }));
    return saida;
}

const base = `docs/traducao/viagem-ao-centro-da-terra-${idioma}/parte-1/${idioma}`;
const gravar = (pagina, trocas) => {
    const arquivo = `${base}/pagina-${pagina}.json`, p = JSON.parse(readFileSync(arquivo, 'utf8'));
    p.trocas = { ...(p.trocas || {}), ...trocas };
    writeFileSync(arquivo, JSON.stringify(p, null, 2) + '\n');
};
gravar('02', { '.vg-letras[data-q="1"] .vg-lado': desenhar('vg-lado" fill') });
gravar('04', { '.vg-certo': desenhar('vg-lado vg-certo'), '.vg-avesso': desenhar('vg-lado vg-avesso', true) });
console.log(`bilhete em ${idioma}: ${linhas.join(' / ')}\nlido de trás para a frente: ${[...linhas.join('')].reverse().join('')}`);

/* As letras gravadas nas páginas 2 e 4, lidas da última para a primeira, têm de dar a frase em maiúsculas da página 5;
   pelo avesso (da direita para a esquerda, a partir da linha de baixo), também. Letra acentuada vale como a simples. */
function conferir(lingua) {
    const pasta = `docs/traducao/viagem-ao-centro-da-terra-${lingua}/parte-1/${lingua}`;
    const ler = (n) => JSON.parse(readFileSync(`${pasta}/pagina-${n}.json`, 'utf8'));
    const so = (t) => t.normalize('NFD').replace(/[^A-Z]/g, '');
    const letras = (svg) => [...svg.matchAll(/matrix\(([^)]+)\)" y="35">([^<]+)</g)].map(m => ({ x: Number(m[1].split(',')[4]), letra: m[2] }));
    const aoContrario = (l) => l.map(k => k.letra).reverse().join('');
    const p4 = ler('04').trocas;
    // A frase é o trecho mais comprido só de maiúsculas no 4º parágrafo da página 5
    const mensagem = (ler('05').texto.split(/\n\n/)[3].replace(/\{\{[^}]*\}\}/g, 'x').match(/[A-ZÀ-Ý][A-ZÀ-Ý’' .:,!]+/g) || []).map(so).sort((x, y) => y.length - x.length)[0] || '';
    const desenhos = { 'pág. 2': ler('02').trocas['.vg-letras[data-q="1"] .vg-lado'], 'pág. 4, lado certo': p4['.vg-certo'], 'pág. 4, avesso': p4['.vg-avesso'] };
    let erros = 0;
    for (const [onde, svg] of Object.entries(desenhos)) {
        const lido = aoContrario(letras(svg)), certo = lido === mensagem;
        if (!certo) erros++;
        console.log(`${certo ? '✅' : '❌'} ${onde}: ${lido}`);
    }
    console.log(`mensagem no texto da pág. 5: ${mensagem}`);
    process.exit(erros ? 1 : 0);
}
