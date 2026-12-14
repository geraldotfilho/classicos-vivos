# 🐝 Equipe Swarm (Antigravity) — Escalação, Contexto Limpo e Prompt de Abertura

Guia oficial para montar a equipe `/swarm` do projeto **Clássicos Vivos** no Google Antigravity com o padrão de qualidade consolidado nas Partes 1 a 4 de *Robin Hood* — já atualizado com as lições das **revisões do autor (`#69–#99`)**, da **produção completa e publicação da Parte 4 (músicas, `extraAbaixo`, sincronia/marcadores `▶`, audição de voz falada/cantada e continuidade cronológica das gravuras)** e da **calibragem econômica de modelos e contexto**.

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

## 3. Regras de ouro por papel (lições das Issues `#69–#99` e produção da Parte 4)

### `@coordinator` (orquestração, QA adversarial e publicação)
1. **Revisão adversarial independente antes de entregar ao humano** (lição da P4): ao fechar o rascunho ilustrado/animado, lançar um subagente `research` com contexto limpo para auditar **texto, UI, acessibilidade em tablet e coerência cronológica das animações/gravuras** antes do merge — na P4 esse passo pegou 4 bloqueios reais antes da leitura em família.
2. **Checklist de publicação na estante principal** (lição da P4): ao sair de rascunho para publicado, conferir os 7 pontos de uma vez: (a) remover `rascunho: true` do `parte-N.html`, (b) ligar `fim.proxima` / `fim.proximaRotulo` na parte anterior, (c) atualizar `partes` e `minutagem` em `<obra>/audio/vozes.js`, (d) retirar o rascunho de `assets/js/acervo.js`, (e) liberar a capa fixa e o selo `Partes 1 a N` em `index.html`, (f) acrescentar a descrição em `sobre.html` e nos 4 idiomas em `assets/js/i18n-site.js`, (g) rodar `npm run build` (`build-sw.mjs` já inclui `audio/cancoes/*.mp3` referenciados no pacote offline da parte), `npm run conferir:traducoes`, `conferir-narracao.mjs --fim` e QA Playwright (dica: em botões com animação flutuante como `#boxset-robin-hood`, usar `click(force=True)` no Playwright).

### `@escritor-hydrogen` e `@revisor-literario`
1. **Leitor de 6 anos em voz alta**: máximo de 4 parágrafos curtos (~170–195 palavras), frases cantáveis e imagens concretas.
2. **Humor leve e tom certo**: incluir momentos genuínos de comédia/leveza ao longo da parte (sem virar pastelão) e **nunca forçar piada no fecho de cena tensa** (Issue `#99`, Cap. 58).
3. **Sem travessão para interjeição ou som curto** (Issue `#80`, `TODO-NARRACAO.md` §11): espirros, tosses e exclamações de 1–3 palavras (`"Aaa…"`, `"Cof, cof!"`, `"Atchinf!"`, `"Hum!"`) **ficam na narração, sem travessão**, para não confundir o TTS de duas vozes.
4. **Explicar termos e situações concretas para 6 anos** (Issues `#70`, `#90`, `#92`, `#93`): palavras antigas (*moleiro*, *pregoeiro*), acordos injustos (por que o Barão passou a receber do rei com o imposto das vilas) e relações em cena (Xerife como convidado à mesa do Barão) precisam ficar **explícitos no texto**, preferindo eventos concretos do cotidiano infantil (cheia do rio em vez de chuva de granizo).
5. **Conflito e justiça com nuance, sem paternalismo** (Issues `#69`, `#82`, `#92`): antes de uma prisão ou virada dura, mostrar argumentação e escalada real; não dizer "sem provas" quando houve pista — nomear o erro certo (ex.: negar direito de defesa). Evitar o tropo do "nobre salvador/porta-voz" falando pelos trabalhadores: dar protagonismo direto a representantes da própria comunidade (ex.: Dona Rosa do Prado).
6. **Continuidade rígida de conhecimento e figurino** (Issues `#67`, `#71–#72`, `#97`): nunca usar roupa/objeto que só será ganho depois, nem fazer um personagem presumir algo que o outro ainda não conhece (ex.: Xerife supondo que Cauã já conhece o Bando Verde).
7. **Pensar junto com a cena**: quando o capítulo tiver ação marcante (tiro, tombo, fuga, revelação), plantar no texto palavras-gatilho claras **fora de `{{...}}`** (onomatopeias ou marcos curtos) para `narracaoEtapas` / `narracaoAcoes` (`tocavel`).

### `@diversidade-compliance`
1. **Pesquisar na internet em temas novos**: sempre que surgir um grupo, cultura ou questão de representação ainda não tratada no projeto, fazer pesquisa na web antes de emitir parecer — evita tanto estereótipos quanto "correções exageradas" que apagam vínculos legítimos.
2. **Inspeção visual obrigatória de TODAS as imagens (`.webp` e etapas `stage-*`)**: abrir e olhar cada imagem gerada (não só prompts) para conferir traços de personagens, coerência familiar (Issue `#69`), proporções físicas (ex.: João Pequeno sempre alto e forte/corpulento, Issue `#98`), contagem exata do elenco, vestimenta, ausência de texto/placas em inglês ou português e pluralidade real em cenas de grupo.
3. **Nada de "falsa diversidade" nem paternalismo visual**: multidões, plateias, feiras e vizinhos devem ser plurais; representantes comunitários ficam no centro da ação em pé de igualdade, nunca atrás de figuras de autoridade.
4. **Representação orgânica, sem estereótipo** (ex.: Cauã com sabedoria observacional + presença urbana/feira; Dona Rosa limpa, digna e firme, nunca esfarrapada).

### `@ilustrador-hydrogen`
1. **Coerência geográfica e de figurino** (Issue `#91`): nunca reutilizar esconderijo secreto (Grande Carvalho) em cena onde inimigos ou viajantes passam pela estrada comum; nunca vestir o bando com a cor secreta (verde) quando estão disfarçados em público.
2. **Continuidade cronológica e inventário completo em TODAS as etapas (`pN-stage-1..K`)** (lição crítica do Cap. 58!): prompts curtos de etapa fazem o gerador **apagar personagens da clareira ou deslocá-los no tempo** (ex.: Cauã ao lado de Gisberto numa clareira vazia). Todo prompt de etapa DEVE:
   - Ancorar na **mesma câmera/cenário-base** (`EXACT SAME camera angle & backdrop`);
   - Declarar o **inventário completo de quem está em primeiro plano e ao fundo**, com contagem explícita (`EXACTLY SEVEN friends`, `STRICTLY NO Mariana`, `STRICTLY ONE`, `ZERO duplicates`);
   - Especificar **direção de movimento** (`sprinting LEFTWARD toward the stream on the left`) e **proporções físicas** (`VERY TALL, BROAD-SHOULDERED, HEFTY giant João — NEVER skinny`, Issue `#98`);
   - Proibir texto/letreiros/placas em papéis e cenários (`wordless parchment with wax seal`, nunca `"Receipt / Signed"`).
3. **Modelo padrão Nano Banana 3 (`gemini-nano-banana-3`) e edição cirúrgica** (adotado em 2026-12-13; detalhes em `docs/ARTE-PELA-API.md` §4.4): use o Nano Banana 3 tanto no Antigravity nativo (`image-generator`, grátis dentro da cota) quanto na API (`modelo: 'gemini-nano-banana-3'`, ~US$ 0,017 Batch / ~US$ 0,034 `--standard`, metade do antigo Nano Banana 2). Quando uma imagem sai 95% pronta exceto por 1 detalhe, faça **edição cirúrgica por objeto** sobre ela (preserva câmera, luz e `hotspots`); **sempre restaure os `refs` relativos ao repositório** em `tools/arte/*.mjs` depois (nunca commitar `.cache-arte/`). Para animações orgânicas, gere **3 quadros alinhados** (`repouso` → `ação` → `meio`) e recorte pela caixa unificada.
4. **Uso correto de `tools/gerar-imagens.mjs`**: não passar `--forcar` antes de `--autorizado` (flag desconhecida consome o argumento seguinte); o script agora usa `gemini-nano-banana-3` como padrão e grava candidatos em `.cache-arte/<obra>-parte-N/<id>/` para **inspeção visual antes** de copiar para `imagens/` e rodar `npm run build:images`.
5. **Panorâmicas de impacto (`4:1` na API ou ponte sem emenda no Antigravity)** (Issue `#81` e Cap. 60): pela API peça `proporcao: '4:1'` (`2K`, `4128×1024`); pelo Antigravity nativo (teto `16:9`), use a técnica de **ponte de inpainting entre faixas-âncora** (`ARTE-PELA-API.md` §4.4, gera ~3,2:1 sem emenda a custo zero). `tools/otimizar-imagens.py` preserva até 1024 px de altura acima de 2:1.
6. **Mudança de pose por posição corporal e fundo intacto** (`AGENTS.md` §2.2.1): descrever poses pela posição do corpo (nunca em graus numéricos) e nunca recortar pedaço da pintura de fundo para animar.
7. **Custo zero primeiro**: priorizar o gerador nativo gratuito (`image-generator`); API Batch só com autorização expressa do humano no prompt e `--seco` antes.

### `@diretor-animacao`
1. **Tablet sem pisca-pisca — `<canvas>` único** (`AGENTS.md` §2.2.1, lição de 2026-11-29): para cenas panorâmicas, paralaxe ou múltiplas peças móveis, desenhar num **único `<canvas>`** (≤ 1,5× DPR, ≤ 1,5 Mpx, `contain: strict`, bitmaps pré-preparados, `requestAnimationFrame` parado quando a página sai de tela). Nunca empilhar dezenas de camadas DOM/SVG com `will-change`.
2. **Luz e partículas sem "quadrado piscante"**: camadas full-frame `100%×100%` (`x: 50, y: 100, w: 100, h: 100`), SVG com blur moderado (9–10) e partículas legíveis, evitando `mix-blend-mode`.
3. **Controles musicais e sing-along SEMPRE FORA da gravura** (Issues `#95` e `#96`):
   - Usar `cena.extra` **só** para o palco/efeitos dentro da cena 16:9 e **`cena.extraAbaixo`** (suportado pelo motor `livro.js`) para o botão de música e a faixa de versos sincronizados — zero pixels da ilustração obstruídos em paisagem ou retrato.
   - **Nunca confiar só na letra escrita para o sing-along**: rodar `tools/transcrever.py` (Whisper local na GPU) no MP3 final da canção para extrair os versos **realmente cantados** e os timestamps exatos antes de preencher o mapa de versos!
4. **Narração conduzindo a cena + trava da atividade + marcadores `▶` no texto** (Issues `#78`, `#80` e lição do Cap. 58):
   - Toda página com gravuras sequenciais + atividade leva **`cena.narracaoEtapas`** explícito (calibrado nas palavras da `minutagem.json`: troca as gravuras na hora exata e ativa `.page-narrando`, bloqueando os cartões com *🎧 Ouvindo a história…* até a leitura terminar) **combinado com `cena.narracaoAcoes` + `tocavel`** nas mesmas palavras (fora de `{{...}}`), criando os marcadores `▶` clicáveis no texto para quem lê sem som!
   - Em `realCena(st)`, respeitar `st.simulado` durante a narração e zerar o passo manual de marcador quando a criança começar a atividade ou em `aoReiniciar` / `aoTerminarLeitura`.
   - Animações longas com ponto de chegada na fala usam **acerto de passo** (ação inicial + ação final que acelera ou segura a última etapa).
5. **Isolamento do motor**: não editar `assets/js/livro.js` nem `assets/css/livro.css` para animação específica de um livro; usar `<style>`/`<script>` locais no `parte-N.html`, usar `cena.aoReiniciar(api)` para resetar e proteger qualquer acesso a `document` com `if (typeof document !== 'undefined')` (exigido pelo `exportar-frases.mjs`).
6. **Coerência física**: animação precisa fazer sentido com a história (ex.: nunca vapor quente em tinta fria).
7. **Proibição absoluta de sons robóticos em animações**: nunca sintetizar efeitos sonoros (`createOscillator`, ruído procedural etc.) para animações. Buscar sempre **áudios reais** em bancos públicos CC0 / domínio público (Freesound CC0, BigSoundBank, Wikimedia Commons), fazer corte limpo com fade suave (zero estalo), ouvir cada arquivo com `read_file` para validar qualidade e salvar em `<obra>/audio/efeitos/*.mp3` (sem fallback robótico).

### `@diretor-vozes`
1. **Principais novos (e correspondência com voz cantada)**: gerar 4–5 amostras curtas (~US$ 0,009 total, com autorização) numa página HTML local (`ouvir.html`) contendo os trechos cantados de referência no topo quando o personagem já canta (como Cauã na P4 → `pt-br-advisor-10`). **Ouvir cada amostra com `read_file`** antes de apresentar ao humano para descartar falhas técnicas.
2. **Temporários**: escolher sozinho sem interromper o humano, garantindo **forte contraste vocal** entre personagens que falam na mesma página e **reaproveitando sempre** as vozes já fixadas em `<obra>/audio/narracao/elenco.json` (em Robin Hood: `CAUA = pt-br-advisor-10`, `DONA_ROSA = pt-br-advisor-1`, `RAINHA = pt-br-concierge-5`, `BARAO = pt-br-advisor-9`, etc.).
3. **Regra do roteiro (`TODO-NARRACAO.md` §11) e validação literal**: só atribuir fala a um personagem no `roteiro.json` quando houver **pelo menos uma frase completa** (~4+ palavras). Antes de chamar a API, validar por script que a concatenação dos trechos de cada frase em `roteiro.json` bate **100% letra por letra** com o campo `fala` do `frases-*.json` (atenção às palavras-chave `{{...}}`, que ficam em minúsculas no `fala`, ex.: `a rainha Leonor`).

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
2. **Prompt (lições empíricas da P4 em `docs/estudos/LYRIA-CANCOES.md`)**: letra sob `Lyrics:` com as seções marcadas (`[Verse]`, `[Chorus]`…), **sem timestamps `[m:ss]` colados no prompt** (travaram o ritmo nas tomadas iniciais da P4), "Brazilian Portuguese", instrução de letra literal, estilo orgânico/aberto sem microgerenciar cada compasso, nenhum prompt negativo e **sem citar voz feminina no cabeçalho quando a voz principal for masculina** (evita dueto indesejado).
3. **API paga só com autorização expressa do humano**, sempre com `--seco` antes (prompt e custo, sem chamar a API); todo gasto registrado em `docs/narracao/gastos.csv`.
4. **3 ou 4 tomadas por canção**; conferir a letra cantada (**Whisper local via `tools/transcrever.py` e escuta direta com `read_file`**), o sotaque e a voz; montar uma **página de audição** para o humano escolher.
5. **Depois da escolha**: MP3 em `robin-hood/audio/cancoes/`, recortes com `ffmpeg` para as reaparições e **minutagem real do áudio cantado** (Whisper local) para o `@diretor-animacao` alinhar o sing-along sem erro. **Nunca gerar de novo** uma canção já escolhida para "fazer outro trecho".

### `@produtor-narracao`
1. **Autorização, chaves e Windows PowerShell 5.1**: só chamar a API com autorização expressa do humano no prompt; alternar `GEMINI_API_KEY` e `GEMINI_API_KEY_ANTIGRAVITY` se bater o limite diário; registrar todo gasto em `docs/narracao/gastos.csv`. No Windows (PowerShell 5.1), `npm run gravar:narracao` falha por usar prefixo POSIX (`NODE_USE_ENV_PROXY=1`): chamar direto com `$env:NODE_USE_ENV_PROXY="1"; $env:CV_PYTHON="C:\Users\geral\Projetos\field-image-curator\.venv\Scripts\python.exe"; node --no-warnings tools/gravar-narracao.mjs ...` (ativa GPU RTX 4050 no Whisper local, ~2,5 s/página).
2. **Auditoria de ouvido em avisos de corte (palavras-chave e falas)**: qualquer palavra-chave sinalizada pelo Whisper no corte em grupo (como `assobio.mp3` na P4, que veio com uma ponta da palavra seguinte!) **deve ser ouvida diretamente com `read_file`** e, se houver sangramento ou corte, regravada isolada com `--agrupar 1 --ids <slug> --forcar` (~US$ 0,0008).
3. **Conferência completa obrigatória (Issues `#75/#76/#79` + 2026-11-29)**:
   - Conferir palavras **e fim não cortado** no MP3 final:
     `node tools/conferir-narracao.mjs --livro <livro> --partes N --idiomas pt --fim`
   - Gerar **minutagem palavra a palavra** (gratuita, Whisper GPU local) para o `@diretor-animacao`:
     `& $env:CV_PYTHON tools/minutagem.py --livro <livro> --parte N`
   - Publicar relatório `docs/narracao/qa-<livro>-parte-N.md` destacando páginas com `<90%` ouvidas, fim suspeito, falas curtas de personagem e checagens feitas de ouvido.

---

## 4. Convivência com outro agente em paralelo (Claude na nuvem)

Quando houver outro agente trabalhando na `main`:
1. Crie uma **branch própria** (`feat/<obra>-parte-N`) e trabalhe nos arquivos novos da parte.
2. **Não edite** arquivos em que o outro agente esteja mexendo ativamente (ex.: parte anterior ou `livro.js`) sem combinar com o humano.
3. Antes de rodar `npm run build` final ou entregar na `main`, faça `git fetch origin` e mescle `origin/main` na branch. Em conflitos nos arquivos gerados (`sw.js` e `assets/js/offline-manager.js`), aceite a base da `origin/main` (`git checkout --theirs`) e **rode `npm run build` novamente** para gerar o bundle unificado com o trabalho dos dois lados; em `docs/RETOMADA.md` e `docs/HISTORICO.md`, preserve sempre as entradas de ambos os agentes.

---

## 5. Prompt pronto para abrir uma nova conversa com `/swarm`

### 5.1 Robin Hood — Parte 5: continuar depois do texto (atualizado com as lições da Parte 4, 2026-12-06)

A Parte 4 (*A Canção de Cauã*) já está **publicada na estante principal**, e a Parte 5 (*A Força da Canção*: Capa + Caps. 60–71, atividades 1–3 e o tocador da Parte 2 de *Esperançar*) já está na `main` como **rascunho só de texto** (`robin-hood/parte-5.html`), feito pelo Swarm reduzido no Claude. O Swarm do Antigravity assume agora a arte, a atividade nova, as animações, o QA adversarial e (após a leitura em família) a narração e publicação. Copie e cole (ajustando a última linha caso já queira autorizar a API paga para arte):

```text
/swarm Vamos continuar Robin Hood — Parte 5 (A Força da Canção). A Parte 4 já está publicada na estante, e o texto da Parte 5 (Capa + Caps. 60–71), as atividades 1–3 e o tocador de Esperançar (Parte 2) já estão na main como rascunho só de texto (robin-hood/parte-5.html).

Antes de criar qualquer agente, leia:
1. docs/RETOMADA.md
2. docs/EQUIPE-SWARM.md (escalação, matriz de contexto limpo, fluxo das canções e regras de ouro atualizadas com as lições da Parte 4)
3. docs/PLANO-ROBIN-HOOD.md, docs/receitas/ROBIN-HOOD.md e docs/DIRETRIZES_ROBIN_HOOD.md (§6 e §11, arte Estilo C)
4. docs/cadernos/robin-hood-parte-5.md (§1.4 elenco e fichas visuais, §1.7 pedidos de arte por página, §2 pendências) e docs/cadernos/robin-hood-parte-5-atividades.md (etapas das gravuras e especificação do tipo novo `separar`, §4 e §5)
5. O texto da P5 em docs/traducao/fonte-robin-hood-parte-5.json e as issues abertas com label `revisao-autor` no GitHub (`gh issue list --state open --label revisao-autor` / `npm run revisoes`) referentes à Parte 5.

Trabalhe em branch própria (feat/robin-hood-parte-5), uma etapa por vez, sem mexer na Parte 4 (use apenas como referência visual: Dona Rosa em p7/p9-real.webp, Portão em p2-real.webp, e corrija Grilo de 11–12 anos de verde + Robin sem arco ao reaproveitar a cela do Cap. 59 nos Caps. 66 e 70). Ajuste o texto apenas para atender às minhas issues `revisao-autor` (e encaixes mínimos com a arte/música, registrados no caderno).

Ordem de execução:
(1) Primeiro passo — Revisões do rascunho + faixa bônus musical:
    a) Ler e atender todas as issues `revisao-autor` abertas para a Parte 5 (acionando `@escritor-hydrogen`, `@revisor-literario` e `@diversidade-compliance` conforme a necessidade de escrita/continuidade) e registrar os ajustes no caderno;
    b) Produzir a faixa bônus musical pedida na issue seguindo o fluxo das canções (`EQUIPE-SWARM.md` §1): `@letrista` (letra) → `@diversidade-compliance` e `@revisor-literario` → parar para minha aprovação da letra → `@compositor-arranjador` (ficha musical) → parar para minha aprovação → `@prompt-lyria` (`--seco` + minha autorização de API → 3–4 tomadas + página de audição para eu escolher → MP3 final + minutagem real no Whisper local via `tools/transcrever.py`), integrando na página com `extraAbaixo` (controles e sing-along sempre fora da gravura).
(2) Engenharia (`separar`): implementar o novo tipo `separar` no motor (`assets/js/texto.js`, `assets/js/livro.js`, `assets/css/livro.css`) e a atividade 4 do Cap. 70 (e o campo `inicio` na atividade 1 se couber limpo).
(3) Arte (`@ilustrador-hydrogen` + auditoria visual obrigatória do `@diversidade-compliance` em TODOS os `.webp`): gerar as 13 bases + etapas das atividades (`p3/p6/p8/p11-stage-*`) + panorâmica nova da multidão no Cap. 71 (caderno §1.7 e anexo, já refletindo as issues do passo 1). Regra rígida da P4: em toda etapa `stage-*`, manter câmera-base fixa, inventário completo e contagem exata do elenco em primeiro plano e ao fundo (zero sumiço ou duplicata, zero texto em papéis/placas, direção coerente de movimento, João Pequeno sempre alto e corpulento). Se 1 detalhe sair torto num quadro 95% pronto, usar edição cirúrgica e restaurar `refs` relativos ao repo depois.
(4) Animação e música (`@diretor-animacao`): mapa ficando verde no Cap. 63; palco sincronizado do Cap. 71 com `esperancar-p5.mp3` (e tocador da faixa bônus nova) mantendo controles e sing-along FORA da gravura (`extraAbaixo`, conferindo versos e tempos reais no Whisper local via `tools/transcrever.py`); `narracaoEtapas` + `narracaoAcoes` com marcadores `▶` tocáveis no texto (fora de `{{...}}`) e trava `.page-narrando` nas páginas de atividade com gravuras sequenciais; hotspots calibrados das palavras-chave.
(5) QA adversarial + Playwright: lançar subagente adversarial (contexto limpo) para revisar coerência visual/cronológica, UI e animações, rodar Playwright em 1280×800 e 800×1280, `npm run build`, mesclar `origin/main` antes de entregar e mandar na `main` ainda como rascunho (`rascunho: true`) para minha leitura em família (fechando as issues atendidas).
(6) Só depois da minha revisão: narração PT-BR (reaproveitando `elenco.json`, incluindo Cauã `pt-br-advisor-10` e Dona Rosa `pt-br-advisor-1`, com audição de candidatas para novos principais, `conferir-narracao --fim` e `minutagem.py`) e publicação na estante principal.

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
