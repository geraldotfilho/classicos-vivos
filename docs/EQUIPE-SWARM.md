# 🐝 Equipe Swarm (Antigravity) — Escalação, Contexto Limpo e Prompt de Abertura

Guia oficial para montar a equipe `/swarm` do projeto **Clássicos Vivos** no Google Antigravity com o padrão de qualidade consolidado nas Partes 1 e 2 de *Robin Hood* — já atualizado com as lições das **revisões do autor (`#69–#83`)**, das **melhorias do motor e de áudio (2026-11-28/29)** e da **calibragem econômica de modelos e contexto**.

> **Não substitui** `docs/RETOMADA.md`, `AGENTS.md`, `docs/RECEITA-CLASSICO-VIVO.md` nem a receita/diretrizes da obra. Este arquivo define **quem faz o quê, com qual modelo, com qual contexto e com quais cuidados práticos** dentro do Swarm.

---

## 1. Escalação oficial (11 papéis + coordenador)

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
| `@alfabetizacao` *(novo, 2026-12-05)* | `gemini-4-neon-medium` | Desenha as **atividades** da parte (3 ou 4, variadas e em progressão) sobre a escaleta aprovada, com o olhar de alfabetizadora de `docs/ALFABETIZACAO-RECOMENDACOES.md`; leva ao humano antes de programar | Só posta no mural (o coordenador passa para o caderno) |
| `@letrista` *(novo, 2026-12-05)* | `gemini-4-neon-medium` | **Poesia musical**: escreve e lapida as letras das canções (rima, métrica cantável, refrão que a criança aprende, continuidade com a obra) | Só posta no mural |
| `@compositor-arranjador` *(novo, 2026-12-05)* | `gemini-4-neon-medium` | **A música em si**: forma, tonalidade, andamento, extensão vocal, instrumentação e o **mapa de tempos** de cada canção (no hino, quando entra cada instrumento e o coro, casado com a animação) | Só posta no mural |
| `@prompt-lyria` *(novo, 2026-12-05)* | `gemini-4-hydrogen-medium` | Especialista em **promptar o Lyria mais recente pela API do Google**: confere o modelo e a documentação atuais, transforma letra + ficha musical em prompt, escreve o script de geração, confere as tomadas e faz os recortes | `tools/lyria/*.mjs`, `robin-hood/audio/cancoes/`, `docs/narracao/gastos.csv` (só com autorização) |
| `@produtor-narracao` | `gemini-4-hydrogen-medium` | Gravação pela API paga (só com autorização expressa), alternância de chaves, `audio_gate`, conferência `--fim`, `minutagem.py` e QA de escuta | `audio/`, `vozes.js`, `docs/narracao/qa-*.md`, `gastos.csv` |

**Regra de time enxuto**: não crie os 11 agentes de uma vez no início da sessão. Traga cada papel **quando a fase dele começar** (Fase 0–2: escritor, revisor, diversidade, **alfabetização**; **canções** (a partir da Parte 4 de Robin Hood): letrista → compositor-arranjador → prompt-lyria; Fase 4: ilustrador, diretor de animação; Fase 6: diretor de vozes, produtor de narração).

**Fluxo das canções** (uma etapa por vez, cada uma com o ok do humano):
1. `@letrista` escreve a letra a partir do caderno da parte (tema, capítulo, formato) → `@diversidade-compliance` e `@revisor-literario` dão parecer → **o humano aprova a letra** (ela vai para o caderno).
2. `@compositor-arranjador` faz a **ficha musical** sobre a letra aprovada (e, no hino, o mapa de tempos) → **o humano aprova**.
3. `@prompt-lyria` monta o prompt e o script, roda `--seco` (mostra o prompt e o custo, sem chamar a API) → **o humano autoriza o gasto** → gera 3 ou 4 tomadas, confere e monta uma página de audição → **o humano escolhe a tomada**.
4. `@prompt-lyria` faz os recortes e a minutagem e entrega ao `@diretor-animacao`.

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
| `@alfabetizacao` | `docs/ALFABETIZACAO-RECOMENDACOES.md` **inteiro**, receita geral §6.2 (crivo), `AGENTS.md` §2.5 (tipos de cartão do motor), **escaleta aprovada** da parte, **texto puro dos capítulos** (quando já houver) e a lista das atividades das partes anteriores da obra (para não repetir) | Código de animação, prompts de imagem, áudio, `sw.js` |
| `@letrista` | Caderno da parte (escaleta, mapa e rascunhos das canções), **texto puro de todos os capítulos publicados** (para os fatos cantados baterem com a história), `ALFABETIZACAO-RECOMENDACOES.md` §3.1 (rima) e o plano da obra (§3.1 e §4.1 em Robin Hood) | Código, prompts de imagem, scripts de áudio |
| `@compositor-arranjador` | Letras aprovadas, caderno da parte (o que cada cena pede; no hino, as gravuras e a animação previstas), `docs/estudos/LYRIA-CANCOES.md` §3 (o que o Lyria obedece) e a ficha de Cauã nas diretrizes da obra | Código, texto completo de outras partes, scripts de narração |
| `@prompt-lyria` | Letra e ficha musical aprovadas, `docs/estudos/LYRIA-CANCOES.md` inteiro, **documentação oficial atual do Lyria** (consultada na web na hora), `AGENTS.md` §2.7 (API paga) e `docs/narracao/gastos.csv` | Texto literário de outras partes, CSS/JS de animação, prompts de imagem |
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
4. **Representação orgânica, sem estereótipo** (ex.: na Parte 4, Cauã com sabedoria observacional + presença urbana/feira, sem caricatura).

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

### `@alfabetizacao`
1. **Só depois da escaleta aprovada** e sobre ela; a escaleta não traz atividades (receita geral §5).
2. **3 ou 4 atividades por parte**, alternadas com páginas calmas, cada uma treinando **uma** habilidade, nomeada no caderno.
3. **Variedade e progressão obrigatórias** (`ALFABETIZACAO-RECOMENDACOES.md` §2 e §4): nenhuma mecânica repetida em seguida, metade dos tipos trocada em relação à parte anterior, do som para a frase.
4. **Passar no crivo de seis perguntas** (receita geral §6.2), sobretudo: só se acerta **lendo** (ou ouvindo os sons), a pista não deixa dúvida (nada de emoji ambíguo) e o erro **ensina** com uma dica falada.
5. **As canções são aliadas** (rima e refrão), mas a atividade não pode atrapalhar a escuta da música; **o Cap. 59 de Robin Hood P4 (o hino) não leva atividade**, a menos que o humano peça.
6. Para cada atividade: o que a criança faz, por que nasce da história, o que treina, o tipo no motor (ou um tipo novo descrito para a fase 4), palavras, distratoras, dicas faladas e como a cena muda. **Leva ao humano antes de qualquer programação.**

### `@letrista`
1. **Português do Brasil para 5–8 anos, cantado**: palavras concretas, nenhuma que precise de explicação, versos que cabem num fôlego.
2. **Rima perfeita e métrica regular** (de preferência redondilha maior, 7 sílabas poéticas): ajuda a melodia e treina a consciência fonológica. Entregar cada letra com as sílabas poéticas contadas e as rimas marcadas.
3. **Refrão que a criança aprende de primeira**, repetido igual.
4. **Formato decidido pelo humano**: canções-bônus **só com refrão** (estrutura curta, menos de 1 min, harmonia simples); o hino pode ter estrofes, refrão e refrão final, seguindo o rascunho do caderno.
5. **Continuidade rígida**: só cantar fatos que a criança já viu (ex.: a Flecha de Ouro é do rei, o Xerife a pegou sem avisar, trapaceou com a barreira e perdeu; P2, Caps. 17–18). Zombar com graça, sem crueldade.
6. **Uma canção nunca adianta outra**: a letra do hino não aparece cantada antes da página dele.

### `@compositor-arranjador`
1. Entrega uma **ficha musical por canção**, em palavras que o Lyria entende: gênero e época, tonalidade, andamento (BPM), compasso, **extensão vocal confortável para criança cantar junto**, forma (seções), instrumentação e clima.
2. **Canções-bônus**: harmonia simples (três ou quatro acordes), voz e alaúde, menos de 1 min.
3. **O hino**: **a mesma melodia do começo ao fim**; começa a capela e ganha instrumentos um a um até o grande coro. Entrega o **mapa de tempos** (`[0:00–0:30] a capela…`) casado com a animação da página (cada instrumento que entra ↔ uma feira).
4. **Identidade de Cauã sem estereótipo**: instrumentos ligados à identidade indígena passam antes pelo `@diversidade-compliance`.
5. **Só existe uma gravação por canção** (o Lyria não repete melodia): pensar desde já nos pontos de corte que outras páginas ou partes vão reaproveitar (no hino, a marcha do povo na P5).

### `@prompt-lyria`
1. **Conferir na hora o modelo mais recente e o endpoint** na documentação oficial do Google (as páginas já se contradisseram nos nomes; `docs/estudos/LYRIA-CANCOES.md` §1.2) e atualizar o estudo se algo mudou.
2. **Prompt**: letra sob `Lyrics:` com as seções marcadas (`[Verse]`, `[Chorus]`…), tempos quando houver mapa, "Brazilian Portuguese", instrução de letra literal, nenhum prompt negativo (descrever só o que se quer) e o **prompt-base fixo de Cauã** reaproveitado palavra por palavra.
3. **API paga só com autorização expressa do humano**, sempre com `--seco` antes (prompt e custo, sem chamar a API); todo gasto registrado em `docs/narracao/gastos.csv`.
4. **3 ou 4 tomadas por canção**; conferir a letra cantada (Whisper e de ouvido), o sotaque e a voz; montar uma **página de audição** para o humano escolher.
5. **Depois da escolha**: MP3 em `robin-hood/audio/cancoes/`, recortes com `ffmpeg` para as reaparições e minutagem para o `@diretor-animacao`. **Nunca gerar de novo** uma canção já escolhida para "fazer outro trecho".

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

### 5.1 Robin Hood — Parte 5: continuar depois do texto (feito pelo coordenador Claude em 2026-12-06)

O texto da P5 (Capa + Caps. 60–71), as atividades 1–3 e o tocador da Parte 2 de *Esperançar* já estão na `main` como **rascunho só de texto** (`robin-hood/parte-5.html`). O Swarm do Antigravity segue com a arte, a animação, a atividade nova e a narração. Copie e cole (ajustando a última linha para autorizar a API, se for o caso):

```text
/swarm Vamos continuar Robin Hood — Parte 5 (A Força da Canção). O texto, as atividades 1–3 e o tocador do hino já estão na main como rascunho só de texto (robin-hood/parte-5.html), feitos por um Swarm reduzido no Claude.

Antes de criar qualquer agente, leia:
1. docs/RETOMADA.md
2. docs/EQUIPE-SWARM.md (escalação e matriz de contexto limpo)
3. docs/PLANO-ROBIN-HOOD.md, docs/receitas/ROBIN-HOOD.md e docs/DIRETRIZES_ROBIN_HOOD.md (§6 e §11, arte Estilo C)
4. docs/cadernos/robin-hood-parte-5.md, sobretudo §1.4 (elenco e fichas visuais), §1.7 (pedidos para a arte, por página) e §2 (pendências), e o anexo docs/cadernos/robin-hood-parte-5-atividades.md (etapas das gravuras das atividades e a especificação do tipo novo `separar`, §4 e §5)
5. O texto da P5 em docs/traducao/fonte-robin-hood-parte-5.json (não reescreva o texto sem o meu ok; ajustes pequenos para casar com a arte, sim, registrados no caderno)

Trabalhe em branch própria (feat/robin-hood-parte-5), uma coisa por vez, e não mexa na Parte 4.

Ordem: (1) @ilustrador-hydrogen: pedidos de arte das 13 páginas + etapas das atividades (caderno §1.7 e anexo), com a cela do Cap. 59 corrigida antes de reaproveitar; @diversidade-compliance confere prompts e imagens; (2) @diretor-animacao: mapa ficando verde no Cap. 63 e o palco sincronizado do Cap. 71 com esperancar-p5.mp3 (como o Cap. 59 da P4; versos no RH5 da página), hotspots das palavras-chave; (3) engenharia: tipo `separar` no motor e a atividade 4 do Cap. 70 (e, se quiser, o campo `inicio` da atividade 1 e as figuras recortadas da atividade 2); (4) QA Playwright nos dois tamanhos e entrega na main ainda como rascunho, para a leitura em família; (5) só depois, narração PT-BR.

Nenhuma chamada à API paga sem minha autorização.
```

### 5.2 Modelo usado na Parte 4 (referência)

Copie e cole ao abrir a nova sessão (ajustando apenas a última linha se quiser autorizar API ou mudar o foco):

```text
/swarm Vamos produzir Robin Hood — Parte 4 (A Canção de Cauã). A escaleta de enredo já está aprovada.

Antes de criar qualquer agente, leia:
1. docs/RETOMADA.md
2. docs/EQUIPE-SWARM.md (escalação, matriz de contexto limpo, regras de ouro e o fluxo das canções; há quatro papéis novos: @alfabetizacao, @letrista, @compositor-arranjador e @prompt-lyria)
3. docs/PLANO-ROBIN-HOOD.md, docs/receitas/ROBIN-HOOD.md e docs/DIRETRIZES_ROBIN_HOOD.md
4. docs/cadernos/robin-hood-parte-4.md (escaleta aprovada, mapa das canções §1.2 e rascunho do hino §1.3)
5. O texto puro (sem código de animação) das Partes 1, 2 e 3 já publicadas (docs/traducao/fonte-robin-hood-parte-1.json, -2.json e -3.json)

Trabalhe em branch própria (feat/robin-hood-parte-4), uma coisa por vez, mensagens curtas, e pare para minha aprovação a cada etapa.

Primeiro passo: traga @alfabetizacao (atividades sobre a escaleta) e @letrista (letras das duas canções-bônus e lapidação de Esperançar) e me mostre as propostas antes de escrever os capítulos. Nenhuma chamada à API paga sem minha autorização.
```
