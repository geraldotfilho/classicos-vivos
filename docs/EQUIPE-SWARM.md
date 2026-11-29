# 🐝 Equipe Swarm (Antigravity) — Escalação, Contexto Limpo e Prompt de Abertura

Guia oficial para montar a equipe `/swarm` do projeto **Clássicos Vivos** no Google Antigravity com o padrão de qualidade consolidado nas Partes 1 e 2 de *Robin Hood* — já atualizado com as lições das **revisões do autor (`#69–#83`)**, das **melhorias do motor e de áudio (2026-11-28/29)** e da **calibragem econômica de modelos e contexto**.

> **Não substitui** `docs/RETOMADA.md`, `AGENTS.md`, `docs/RECEITA-CLASSICO-VIVO.md` nem a receita/diretrizes da obra. Este arquivo define **quem faz o quê, com qual modelo, com qual contexto e com quais cuidados práticos** dentro do Swarm.

---

## 1. Escalação oficial (7 papéis + coordenador)

> **Princípio de economia (2026-11-28)**: zero `XHigh`. A qualidade da prosa vem do **modelo certo + contexto literário completo e limpo**, não de esforço extremo de raciocínio. Esforço alto só se justifica pontualmente em lógica pesada de `<canvas>` / câmera / sincronização.

| Agente (`@nome`) | Modelo no Swarm | Missão principal | Pode editar |
| :--- | :--- | :--- | :--- |
| `@coordinator` | modelo da conversa (`gemini-4-neon-medium` recomendado) | Fala com o humano, orquestra fases, extrai texto limpo para os agentes, aplica texto no `parte-N.html`, roda build/testes e entrega na `main` | `parte-N.html`, caderno, `RETOMADA.md` |
| `@escritor-hydrogen` | `gemini-4-hydrogen-medium` | Rascunho inicial capítulo a capítulo (4 parágrafos, palavras-chave, atividades, humor leve e ganchos de animação/narração) | Só posta no mural (não edita arquivos) |
| `@revisor-literario` | `gemini-4-neon-medium` | Lapidação literária (ritmo em voz alta para 6 anos, imagens sensoriais, comédia leve, continuidade com toda a obra e crivo de narração) | Só posta no mural (não edita arquivos) |
| `@diversidade-compliance` | `gemini-4-neon-medium` | Revisão de escaleta, elenco, blocos de capítulos e **ilustrações geradas**: nuances culturais (com pesquisa na web em temas novos), diversidade orgânica, coerência familiar/visual e fidelidade ao espírito da obra | Só posta no mural |
| `@ilustrador-hydrogen` | `gemini-4-hydrogen-medium` | Prompts de ilustração (nativo gratuito ou lista `tools/arte/<obra>-parte-N.mjs` para Batch API) e conferência de continuidade visual | `tools/arte/*.mjs` |
| `@diretor-animacao` | `gemini-4-neon-medium` *(subir para `gemini-4-neon-high` só em cena panorâmica/canvas complexa)* | Animações locais (`<style>` / `<canvas>` / `RH2Camera`), sincronização com narração (`narracaoEtapas`, `narracaoAcoes`, `minutagem.json`) e teste visual em tablet | Blocos locais de animação em `parte-N.html` (quando autorizado pelo coordenador) |
| `@diretor-vozes` | `gemini-4-hydrogen-medium` | Escolha de elenco de vozes (audição HTML com 2–3 opções para novos principais; escolha autônoma com contraste vocal para temporários) e `roteiro.json` | `elenco.json`, `roteiro.json`, HTML de audição |
| `@produtor-narracao` | `gemini-4-hydrogen-medium` | Gravação pela API paga (só com autorização expressa), alternância de chaves, `audio_gate`, conferência `--fim`, `minutagem.py` e QA de escuta | `audio/`, `vozes.js`, `docs/narracao/qa-*.md`, `gastos.csv` |

**Regra de time enxuto**: não crie os 7 agentes de uma vez no início da sessão. Traga cada papel **quando a fase dele começar** (Fase 0–2: escritor, revisor, diversidade; Fase 4: ilustrador, diretor de animação; Fase 6: diretor de vozes, produtor de narração).

---

## 2. Matriz de Contexto Limpo (tudo o que precisa, zero ruído)

Todo agente deve receber **toda a informação necessária para não errar continuidade nem qualidade**, mas **sem carregar arquivos irrelevantes** que só inflam tokens e distraem o modelo.

> **Regra prática para o `@coordinator`**: antes de acionar escritor ou revisor, extraia o **texto puro** de todos os capítulos publicados da obra (a partir de `docs/traducao/fonte-<obra>-parte-*.json` ou de `window.LIVRO.paginas`, mantendo apenas capítulo, título, texto, palavras-chave e atividade — **zero HTML, CSS, SVG ou JS de animação**). Para 26 capítulos, isso soma ~6.500 tokens: barato e elimina quebras de continuidade, repetições e mudanças de tom.

| Papel | O que DEVE receber no briefing / leitura | O que NÃO deve ler (ruído) |
| :--- | :--- | :--- |
| `@escritor-hydrogen` | **Texto puro de todos os capítulos já publicados da obra** + **escaleta completa da parte atual** (e os capítulos já aprovados desta parte) + arco geral do `PLANO-*.md` + regras de escrita da obra | Código HTML/CSS/JS de animação (`<style>`, `<canvas>`, `RH2Camera`, `livro.js`), scripts de áudio, `sw.js`, logs de gastos |
| `@revisor-literario` | **Texto puro de todos os capítulos já publicados da obra** + **escaleta completa da parte atual** + rascunho do capítulo atual + regras literárias e de narração (§3 abaixo) | Código HTML/CSS/JS de animação, `livro.js`, prompts de imagem, scripts de gravação/build |
| `@diversidade-compliance` | `PLANO-*.md`, fichas de elenco, escaleta completa, **texto puro dos capítulos**, **pesquisa na web** quando surgir assunto inédito no projeto e, na Fase 4, **tanto os prompts quanto as imagens geradas (`.webp`)** para inspecionar visualmente personagens e multidões | Código JS/CSS, animações, `livro.js`, arquivos de áudio/build |
| `@ilustrador-hydrogen` | Fichas visuais de personagens e cenários (`DIRETRIZES_*.md`), **texto puro dos capítulos da parte** (com nota de figurino/cenário de cada personagem) e estilo da obra | Código de animação/JS/CSS, `livro.js`, scripts de TTS/áudio |
| `@diretor-animacao` | `parte-N.html`, imagens da parte, `AGENTS.md` §2.2.1 (`<canvas>`, `narracaoEtapas`, `narracaoAcoes`, `aoReiniciar`) e `minutagem.json` (quando houver áudio) | Histórico de rascunhos, `PLANO-*.md` inteiro, scripts de gravação/TTS |
| `@diretor-vozes` | `docs/narracao/frases-<obra>-parte-N.json` (ou texto puro da parte), `elenco.json` existente, catálogo de vozes da API e `TODO-NARRACAO.md` §11 | HTML/CSS/JS de animação, prompts de imagem, regras de frontend |
| `@produtor-narracao` | `elenco.json`, `roteiro.json`, `frases-*.json`, comandos de `gravar-narracao.mjs` / `conferir-narracao.mjs --fim` / `minutagem.py` e `docs/narracao/gastos.csv` | Texto literário completo de outras partes, CSS, JS, animações ou prompts de imagem |

---

## 3. Regras de ouro por papel (lições das Issues `#69–#83` e melhorias recentes)

### `@escritor-hydrogen` e `@revisor-literario`
1. **Leitor de 6 anos em voz alta**: máximo de 4 parágrafos curtos (~170–195 palavras), frases cantáveis e imagens concretas.
2. **Humor leve**: incluir momentos genuínos de comédia/leveza ao longo da parte (sem virar pastelão).
3. **Sem travessão para interjeição ou som curto** (Issue `#80`, `TODO-NARRACAO.md` §11): espirros, tosses e exclamações de 1–3 palavras (`"Aaa…"`, `"Cof, cof!"`, `"Atchinf!"`, `"Hum!"`) **ficam na narração, sem travessão**, para não confundir o TTS de duas vozes.
4. **Explicar termos antigos no fluxo da história** (Issue `#70`): palavras menos comuns para 6 anos (ex.: *moleiro*) precisam de pista natural no texto.
5. **Conflito e justiça com nuance** (Issues `#69`, `#82`): antes de uma prisão ou virada dura, mostrar argumentação e escalada real; não dizer "sem provas" quando houve pista — nomear o erro certo (ex.: negar direito de explicação/defesa).
6. **Continuidade rígida** (Issues `#67`, `#71–#72`): nunca usar roupa/objeto que só será ganho depois, nem citar personagem ou fato ainda desconhecido da criança (por isso ambos leem todos os capítulos anteriores e a escaleta completa).
7. **Pensar junto com a cena**: quando o capítulo tiver ação marcante (tiro, tombo, revelação), plantar no texto palavras-gatilho claras (onomatopeias ou marcos de cena) para `narracaoEtapas` / `narracaoAcoes`.

### `@diversidade-compliance`
1. **Pesquisar na internet em temas novos**: sempre que surgir um grupo, cultura ou questão de representação ainda não tratada no projeto, fazer pesquisa na web antes de emitir parecer — evita tanto estereótipos quanto "correções exageradas" que apagam vínculos legítimos (como tentar afastar um personagem indígena da mata sem necessidade).
2. **Inspeção visual obrigatória das imagens (Fase 4)**: abrir e olhar os `.webp` gerados (não só o texto/prompts) para conferir traços de personagens, coerência familiar (Issue `#69`), vestimenta e pluralidade real em cenas de grupo.
3. **Nada de "falsa diversidade"**: multidões, plateias, feiras e competidores devem ser plurais — nunca um protagonista diverso cercado de figurantes homogêneos.
4. **Representação orgânica, sem estereótipo** (ex.: na Parte 4, Alan/Cauã do Vale com sabedoria observacional + presença urbana/feira, sem caricatura).

### `@ilustrador-hydrogen`
1. **Coerência geográfica e de figurino**: nunca reutilizar esconderijo secreto em cena onde guardas passam por ali; nunca vestir o bando com a cor secreta (ex.: verde) quando estão disfarçados em público.
2. **Panorâmicas de impacto (4:1, 4128×1024)** (Issue `#81`): para cenas de distância/viagem dramática, projetar panorâmica larga (`tools/otimizar-imagens.py` preserva até 1024 px de altura acima de 2:1).
3. **Mudança de pose por edição cirúrgica** (`AGENTS.md` §2.2.1): descrever a pose pela **posição do corpo** ("punho acima do chapéu, olhando reto para cima"), nunca em graus numéricos.
4. **Plateia/fundo intactos**: nunca recortar pedaço da pintura de fundo para animar; reações entram em camadas novas por cima.
5. **Custo zero primeiro**: priorizar o gerador nativo gratuito (`image-generator`); API Batch só com autorização expressa do humano no prompt e `--seco` antes.

### `@diretor-animacao`
1. **Tablet sem pisca-pisca — `<canvas>` único** (`AGENTS.md` §2.2.1, lição de 2026-11-29): para cenas panorâmicas, paralaxe ou múltiplas peças móveis, desenhar num **único `<canvas>`** (≤ 1,5× DPR, ≤ 1,5 Mpx, `contain: strict`, bitmaps pré-preparados, `requestAnimationFrame` parado quando a página sai de tela). Nunca empilhar dezenas de camadas DOM/SVG com `will-change`.
2. **Luz e partículas sem "quadrado piscante"**: camadas full-frame `100%×100%` (`x: 50, y: 100, w: 100, h: 100`), SVG com blur moderado (9–10) e partículas legíveis, evitando `mix-blend-mode`.
3. **Narração conduzindo a cena** (Issues `#78`, `#80`):
   - Toda página com 3+ gravuras sequenciais leva `cena.narracaoEtapas` explícito (lendo texto + gravuras).
   - Ações sincronizadas com a voz usam `cena.narracaoAcoes`; quando já existir `minutagem.json`, calibrar os tempos palavra a palavra por ele.
   - Animações longas com ponto de chegada na fala usam **acerto de passo** (ação inicial + ação final que acelera ou segura a última etapa).
   - **Sempre manter controles manuais** (cartões/botões) para quem lê sem som.
4. **Isolamento do motor**: não editar `assets/js/livro.js` nem `assets/css/livro.css` para animação específica de um livro; usar `<style>`/`<script>` locais no `parte-N.html`, usar `cena.aoReiniciar(api)` para resetar e proteger qualquer acesso a `document` com `if (typeof document !== 'undefined')` (exigido pelo `exportar-frases.mjs`).
5. **Coerência física**: animação precisa fazer sentido com a história (ex.: nunca vapor quente em tinta fria).

### `@diretor-vozes`
1. **Principais novos**: gerar 2–3 amostras (Flex, com autorização) e entregar um HTML de audição com os MP3 embutidos em base64 para o humano escolher.
2. **Temporários**: escolher sozinho sem interromper o humano, garantindo **forte contraste vocal** entre personagens que falam na mesma página.
3. **Regra do roteiro (`TODO-NARRACAO.md` §11)**: só atribuir fala a um personagem no `roteiro.json` quando houver **pelo menos uma frase completa** (~4+ palavras). Interjeições e sons curtos ficam com a `NARRADORA` (ou em bloco isolado).

### `@produtor-narracao`
1. **Autorização e chaves**: só chamar a API com autorização expressa do humano no prompt; alternar `GEMINI_API_KEY` e `GEMINI_API_KEY_RESERVA` se bater o limite diário; registrar todo gasto em `docs/narracao/gastos.csv`.
2. **Conferência completa obrigatória (Issues `#75/#76/#79` + 2026-11-29)**:
   - Conferir palavras **e fim não cortado** no MP3 final:
     `node tools/conferir-narracao.mjs --livro <livro> --partes N --idiomas pt --fim`
   - Gerar **minutagem palavra a palavra** (gratuita, Whisper GPU local) para o `@diretor-animacao`:
     `python3 tools/minutagem.py --livro <livro> --parte N`
   - Publicar relatório `docs/narracao/qa-<livro>-parte-N.md` destacando páginas com `<90%` ouvidas, fim suspeito ou falas curtas de personagem.

---

## 4. Convivência com outro agente em paralelo (Claude na nuvem)

Quando houver outro agente trabalhando na `main`:
1. Crie uma **branch própria** (`feat/<obra>-parte-N`) e trabalhe nos arquivos novos da parte.
2. **Não edite** arquivos em que o outro agente esteja mexendo ativamente (ex.: parte anterior ou `livro.js`) sem combinar com o humano.
3. Antes de rodar `npm run build` final ou entregar na `main`, faça `git fetch origin` e mescle `origin/main` na branch para evitar conflitos em `sw.js`, `offline-manager.js` e `docs/RETOMADA.md`.

---

## 5. Prompt pronto para abrir uma nova conversa com `/swarm`

Copie e cole ao abrir a nova sessão (ajustando apenas a última linha se quiser autorizar API ou mudar o foco):

```text
/swarm Vamos produzir Robin Hood — Parte 3 (O Açougueiro e a Cozinha do Castelo).

Antes de criar qualquer agente, leia:
1. docs/RETOMADA.md
2. docs/EQUIPE-SWARM.md (siga exatamente a escalação enxuta de modelos, a matriz de contexto limpo e as regras de ouro)
3. docs/PLANO-ROBIN-HOOD.md e docs/receitas/ROBIN-HOOD.md
4. O texto puro (sem código de animação) das Partes 1 e 2 já publicadas (extraído de docs/traducao/fonte-robin-hood-parte-1.json e fonte-robin-hood-parte-2.json; a Parte 2 agora tem 16 páginas, Caps. 12–26, com a Flecha do Rei e o Cap. 25)

Atenção: pode haver outro agente trabalhando na main na Parte 2; trabalhe em branch própria (feat/robin-hood-parte-3) e não mexa nos arquivos da Parte 2 nem em livro.js.

Primeiro passo (uma coisa por vez, mensagens curtas): revise a escaleta da Parte 3 ajustada às mudanças da Parte 2 (começando no Cap. 27 e resolvendo o gancho da Flecha do Rei) e traga para minha aprovação antes de escrever os capítulos.
```
