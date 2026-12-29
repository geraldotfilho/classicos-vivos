// Tabela "o que está pronto", tirada das próprias partes: assim a documentação não depende de alguém lembrar de atualizar.
// Escreve em docs/RETOMADA.md (uma linha por parte) e no README.md (uma linha por volume), entre os marcadores
// `situacao:inicio` e `situacao:fim`. Não edite ali.
// Fontes: window.LIVRO de <livro>/parte-N.html, <livro>/traducoes/, <livro>/audio/vozes.js e <livro>/desafios/.
// Uso: npm run situacao            (grava; já incluído em `npm run build:sw` e `npm run build`)
//      node tools/situacao.mjs --conferir   (só confere; usado por tools/conferir-docs.mjs)
import { readFileSync, writeFileSync, existsSync, globSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import vm from 'node:vm';

const ler = (f) => readFileSync(f, 'utf8');
const IDIOMAS = ['pt', 'en', 'es', 'fr'];

function janela(codigo) {
    const contexto = { window: {} };
    vm.runInNewContext(codigo, contexto);
    return contexto.window;
}

/* [2, 3, 4, 7] → "2–4, 7" */
const faixas = (ns) => ns.reduce((r, n) => {
    const u = r.at(-1);
    if (u && u[1] === n - 1) u[1] = n; else r.push([n, n]);
    return r;
}, []).map(([a, b]) => (a === b ? `${a}` : `${a}–${b}`)).join(', ');

export function partes() {
    const lista = [];
    for (const vozes of globSync('*/audio/vozes.js').sort()) {
        const pasta = vozes.split(/[\\/]/)[0];
        const gravadas = janela(ler(vozes)).VOZES_GRAVADAS || [];
        const arquivos = globSync(`${pasta}/parte-*.html`).map(f => f.replaceAll('\\', '/')).filter(f => /parte-\d+(-rascunho)?\.html$/.test(f));
        for (const arquivo of arquivos) {
            const bloco = [...ler(arquivo).matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]).find(c => c.includes('window.LIVRO'));
            const livro = janela(bloco).LIVRO;
            const n = Number(arquivo.match(/parte-(\d+)/)[1]);
            const versao = arquivo.includes('-rascunho');
            lista.push({
                pasta, arquivo, n, versao,
                obra: livro.obra,
                titulo: String(livro.paginas[0].titulo || '').replace(/<[^>]+>/g, '').replace(/^(?:Parte \d+|Posfácio): /, '').trim(),
                paginas: livro.paginas.length,
                rascunho: !!livro.rascunho,
                posfacio: !!livro.posfacio,
                textos: IDIOMAS.filter(i => i === 'pt' || (!versao && existsSync(`${pasta}/traducoes/parte-${n}.${i}.js`))),
                vozes: IDIOMAS.filter(i => !versao && gravadas.some(v => (v.idioma || 'pt') === i && (v.partes || []).includes(n))),
                desafios: !versao && existsSync(`${pasta}/desafios/parte-${n}.js`)
            });
        }
    }
    return lista.sort((a, b) => a.pasta.localeCompare(b.pasta) || a.n - b.n || a.versao - b.versao);
}

function tabelaRetomada(ps) {
    return [
        '| Obra | Parte | Páginas | Situação | Texto | Narração | Desafios 🧩 |',
        '| :--- | :--- | :--- | :--- | :--- | :--- | :--- |',
        ...ps.map(p => `| ${p.obra} | [${p.posfacio ? 'Posfácio' : p.n}. ${p.titulo}](../${p.arquivo}) | ${p.paginas} | ${p.rascunho ? '📝 rascunho' : '✅ publicada'} | ${p.textos.join(', ')} | ${p.vozes.join(', ') || 'voz do aparelho'} | ${p.desafios ? 'sim' : 'não'} |`)
    ].join('\n');
}

function tabelaReadme(ps) {
    const obras = Map.groupBy(ps.filter(p => !p.rascunho), p => p.pasta);
    const nomes = { pt: 'português', en: 'inglês', es: 'espanhol', fr: 'francês' };
    return [
        '| Obra | Partes publicadas | Idiomas do texto | Narração gravada |',
        '| :--- | :--- | :--- | :--- |',
        ...[...obras.values()].map(grupo => {
            const por = (campo) => IDIOMAS.map(i => [i, grupo.filter(p => p[campo].includes(i)).map(p => p.n)]).filter(([, ns]) => ns.length)
                .map(([i, ns]) => nomes[i] + (ns.length === grupo.length ? '' : ` (${faixas(ns)})`)).join(', ');
            return `| **${grupo[0].obra}** | ${grupo.map(p => `[${p.posfacio ? 'posfácio' : p.n}](./${p.arquivo})`).join(' · ')} | ${por('textos')} | ${por('vozes')} |`;
        })
    ].join('\n');
}

const INICIO = '<!-- situacao:inicio (gerado por tools/situacao.mjs; não edite aqui) -->';
const FIM = '<!-- situacao:fim -->';

/* Devolve os arquivos cujo bloco está fora do dia; com `gravar`, escreve o bloco novo */
export function situacao(gravar) {
    const ps = partes();
    const fora = [];
    for (const [arquivo, tabela] of [['docs/RETOMADA.md', tabelaRetomada(ps)], ['README.md', tabelaReadme(ps)]]) {
        const original = ler(arquivo);
        const crlf = original.includes('\r\n'); // no Windows o Git pode trocar as quebras de linha
        const texto = original.replaceAll('\r\n', '\n');
        const a = texto.indexOf(INICIO);
        const b = texto.indexOf(FIM);
        if (a < 0 || b < a) throw new Error(`${arquivo}: faltam os marcadores situacao:inicio e situacao:fim`);
        const novo = `${texto.slice(0, a)}${INICIO}\n${tabela}\n${texto.slice(b)}`;
        if (novo === texto) continue;
        fora.push(arquivo);
        if (gravar) writeFileSync(arquivo, crlf ? novo.replaceAll('\n', '\r\n') : novo);
    }
    return fora;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
    const conferir = process.argv.includes('--conferir');
    const fora = situacao(!conferir);
    if (conferir && fora.length) {
        console.error(`❌ Tabela de situação vencida em ${fora.join(' e ')}. Rode: npm run situacao`);
        process.exitCode = 1;
    } else console.log(fora.length ? `✅ Situação das partes atualizada em ${fora.join(' e ')}` : '✅ Situação das partes em dia');
}
