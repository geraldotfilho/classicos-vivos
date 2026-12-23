// Confere a documentação do projeto (regras em docs/GOVERNANCA.md). Sem dependências e sem API.
//   1. tamanho dos arquivos que todo agente carrega ou lê no começo;
//   2. links quebrados e caminhos citados que não existem;
//   3. números de seção: todo "AGENTS.md §x" citado no projeto existe, e o índice do AGENTS.md aponta para o arquivo certo;
//   4. comandos `npm run ...` citados existem;
//   5. todo documento está no mapa do docs/GOVERNANCA.md;
//   6. HISTORICO.md datado e do mais novo para o mais antigo; RETOMADA.md não mais velha que ele;
//   7. tabela de situação das partes em dia (tools/situacao.mjs);
//   8. entrega com registro: mudou o produto, muda também HISTORICO.md e RETOMADA.md (ou a mensagem de commit traz
//      uma linha "Sem-historico: <motivo>").
// Uso: npm run conferir:docs   [-- --base <commit>]   (a base padrão é o ponto em que o ramo saiu da origin/main)
import { readFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join, normalize } from 'node:path/posix';
import { situacao } from './situacao.mjs';

const LIMITES = { 'AGENTS.md': 16000, 'CLAUDE.md': 4000, 'GEMINI.md': 4000, 'docs/RETOMADA.md': 14000, 'docs/HISTORICO.md': 60000 };
const erros = [];
const avisos = [];
const erro = (m) => erros.push(m);
const aviso = (m) => avisos.push(m);
const git = (...a) => execFileSync('git', ['-c', 'core.quotepath=off', ...a], { encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore'] }).trim();
const linhas = (s) => s.split('\n').filter(Boolean);
const ler = (f) => readFileSync(f, 'utf8').replaceAll('\r\n', '\n'); // no Windows o Git pode trocar as quebras de linha

const arquivos = [...new Set(linhas(git('ls-files', '--cached', '--others', '--exclude-standard')))].filter(f => existsSync(f));
const existe = new Set(arquivos);
for (const f of arquivos) for (let d = dirname(f); d !== '.'; d = dirname(d)) existe.add(d);

const arquivado = (f) => f.startsWith('docs/arquivo/');
const mural = (f) => /\/mural\//.test(f);
const mds = arquivos.filter(f => f.endsWith('.md') && !mural(f));
const vivos = mds.filter(f => !arquivado(f));
// Documentos de regra e de estado: neles, também os caminhos escritos entre crases têm de existir
const nucleo = (f) => /^(AGENTS|CLAUDE|GEMINI|README)\.md$|^docs\/(arquitetura\/.*|GOVERNANCA|RETOMADA|BACKLOG|EQUIPE-.*|RECEITA-.*|DIRETRIZES.*)\.md$/.test(f);
const semCodigo = (t) => t.replace(/```[\s\S]*?```/g, m => m.replace(/[^\n]/g, ' '));
const naLinha = (t, i) => t.slice(0, i).split('\n').length;

/* 1. Tamanhos */
for (const [f, max] of Object.entries(LIMITES)) {
    if (!existsSync(f)) { erro(`${f}: não existe`); continue; }
    const n = Buffer.byteLength(ler(f));
    if (n > max) erro(`${f}: ${n} bytes, o limite é ${max}. ${f.includes('HISTORICO') ? 'Passe os meses antigos para docs/arquivo/' : 'Mova detalhe para o arquivo do assunto'} (docs/GOVERNANCA.md).`);
}

/* 2. Links e caminhos */
for (const f of mds) {
    const t = semCodigo(ler(f));
    for (const m of t.matchAll(/\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
        const alvo = decodeURI(m[1]).split(/[#?]/)[0];
        if (!alvo || /^[a-z][a-z+.-]*:/i.test(alvo) || /[<>*{}…]/.test(alvo)) continue;
        const p = normalize(join(dirname(f), alvo)).replace(/\/$/, '');
        if (!existe.has(p) && p !== '.') (arquivado(f) ? aviso : erro)(`${f}:${naLinha(t, m.index)}: link quebrado para ${m[1]}`);
    }
    if (!nucleo(f)) continue;
    for (const m of t.matchAll(/`((?:docs|tools|assets|backend|dom-quixote|robin-hood)\/[\w./-]+\.(?:md|mjs|js|py|sh|css|csv|html|json))`/g)) {
        if (/parte-N|-N[.-]|AAAA/.test(m[1])) continue;
        if (!existe.has(m[1])) erro(`${f}:${naLinha(t, m.index)}: caminho citado não existe: ${m[1]}`);
    }
}

/* 3. Números de seção */
const titulos = new Map();
for (const f of ['AGENTS.md', ...arquivos.filter(a => a.startsWith('docs/arquitetura/') && a.endsWith('.md'))]) {
    for (const m of semCodigo(ler(f)).matchAll(/^#{2,3} (\d+(?:\.\d+)*)\.? /gm)) titulos.set(m[1], [...(titulos.get(m[1]) || []), f]);
}
const indice = ler('AGENTS.md').split(/^## 7\. /m)[1] || '';
for (const [n, onde] of titulos) for (const f of onde.filter(o => o !== 'AGENTS.md')) {
    const linha = indice.split('\n').find(l => l.includes(f));
    if (!linha || !new RegExp(`§${n.replaceAll('.', '\\.')}(?![\\d.]*\\d)`).test(linha)) erro(`AGENTS.md §7: o índice não diz que a §${n} está em ${f}`);
}
for (const f of arquivos.filter(a => /\.(md|mjs|js|py|sh|css|html|sql)$/.test(a) && !arquivado(a) && !mural(a) && a !== 'docs/HISTORICO.md')) {
    const t = ler(f);
    for (const m of t.matchAll(/AGENTS(?:\.md)?[`\])]*(?:\([^)]*\))?[\s,(]*((?:§\s*\d+(?:\.\d+)*(?:\s*(?:,|e|\/|a|–)\s*)?)+)/g)) {
        for (const [, n] of m[1].matchAll(/§\s*(\d+(?:\.\d+)*)/g)) if (!titulos.has(n)) erro(`${f}:${naLinha(t, m.index)}: cita AGENTS.md §${n}, que não existe`);
    }
}

/* 4. Comandos */
const scripts = JSON.parse(ler('package.json')).scripts;
for (const f of vivos.filter(f => f !== 'docs/HISTORICO.md' && f !== 'backend/README.md')) {
    const t = ler(f);
    for (const m of t.matchAll(/npm run ([a-z][\w:-]*)/g)) if (!scripts[m[1]]) erro(`${f}:${naLinha(t, m.index)}: o comando "npm run ${m[1]}" não existe no package.json`);
}

/* 5. Mapa dos documentos */
if (existsSync('docs/GOVERNANCA.md')) {
    const mapa = ler('docs/GOVERNANCA.md');
    const porPasta = /^docs\/(cadernos|narracao|traducao|arquivo)\//;
    for (const f of vivos.filter(f => f.startsWith('docs/') && !porPasta.test(f))) {
        if (!mapa.includes(f.split('/').pop())) erro(`${f}: não está no mapa do docs/GOVERNANCA.md §2`);
    }
} else erro('docs/GOVERNANCA.md: não existe');

/* 6. Datas */
const datas = [];
{
    const t = ler('docs/HISTORICO.md');
    for (const m of t.matchAll(/^## (.*)$/gm)) {
        const d = m[1].match(/^(\d{4}-\d{2}-\d{2}) — \S/);
        if (!d) { erro(`docs/HISTORICO.md:${naLinha(t, m.index)}: título fora do modelo "## AAAA-MM-DD — título"`); continue; }
        if (datas.length && d[1] > datas.at(-1)) erro(`docs/HISTORICO.md:${naLinha(t, m.index)}: ${d[1]} abaixo de ${datas.at(-1)} (o mais novo fica no topo)`);
        datas.push(d[1]);
    }
    const r = ler('docs/RETOMADA.md').match(/Atualizado em \*\*(\d{4}-\d{2}-\d{2})\*\*/);
    if (!r) erro('docs/RETOMADA.md: falta a linha "Atualizado em **AAAA-MM-DD**"');
    else if (datas[0] && r[1] < datas[0]) erro(`docs/RETOMADA.md: atualizada em ${r[1]}, mas o HISTORICO.md já tem entrega de ${datas[0]}`);
}

/* 7. Situação das partes */
for (const f of situacao(false)) erro(`${f}: a tabela de situação das partes está vencida. Rode: npm run situacao`);

/* 8. Entrega com registro */
{
    const arg = process.argv.indexOf('--base');
    let base = (arg > 0 && process.argv[arg + 1]) || '';
    const valido = (c) => { try { return git('rev-parse', '--verify', '--quiet', `${c}^{commit}`); } catch { return ''; } };
    base = /^0*$/.test(base) ? '' : valido(base);
    if (!base) try { base = git('merge-base', 'HEAD', 'origin/main'); } catch { /* sem origin/main */ }
    if (!base) aviso('sem a origin/main para comparar: não deu para conferir se a entrega tem registro (rode git fetch origin main)');
    else {
        const mudou = new Set([...linhas(git('diff', '--name-only', base)), ...linhas(git('ls-files', '--others', '--exclude-standard'))]);
        const gerado = (f) => /^(sw\.js|sitemap\.xml)$|\.en\.html$/.test(f);
        const produto = [...mudou].filter(f => !f.endsWith('.md') && !f.startsWith('docs/') && !f.startsWith('.github/') && f !== '.gitignore' && !gerado(f));
        const dispensa = /^Sem-historico: *\S/mi.test(git('log', '--format=%B', `${base}..HEAD`));
        if (produto.length && !dispensa) {
            for (const f of ['docs/HISTORICO.md', 'docs/RETOMADA.md']) {
                if (!mudou.has(f)) erro(`entrega sem registro: mudou ${produto.slice(0, 3).join(', ')}${produto.length > 3 ? ` e mais ${produto.length - 3}` : ''}, mas não ${f} (AGENTS.md §6)`);
            }
        }
        for (const f of produto) {
            const m = f.match(/^([\w-]+)\/parte-(\d+)\.html$/);
            const caderno = m && `docs/cadernos/${m[1]}-parte-${m[2]}.md`;
            if (caderno && existe.has(caderno) && !mudou.has(caderno)) aviso(`mudou ${f}, mas não o caderno ${caderno}: confira se a decisão ficou registrada`);
        }
    }
}

for (const m of avisos) console.log(`⚠️  ${m}`);
for (const m of erros) console.error(`❌ ${m}`);
console.log(`\n${erros.length ? '❌' : '✅'} Documentação: ${erros.length} erro(s), ${avisos.length} aviso(s) em ${mds.length} documentos.`);
if (erros.length) process.exitCode = 1;
