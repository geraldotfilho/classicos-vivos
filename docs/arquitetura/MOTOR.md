# Arquitetura: o motor dos livros

> Parte detalhada das regras do projeto. As seções guardam os números de sempre (`§2.5`, `§3.4`…): "AGENTS.md §2.5" quer dizer a §2.5 desta pasta. O índice de todas está no [`AGENTS.md`](../../AGENTS.md). **Leia quando** for mexer no motor (`assets/js/livro.js`), no layout, nos tipos de cartão, no build ou no Modo Desafio.

## 2. Arquitetura Técnica & Frontend

O projeto adota uma filosofia **Zero-Build para o leitor**: cada livro é um HTML autocontido que abre direto no navegador, sem servidor, e **funciona 100% offline**. Não existe nenhuma dependência de CDN. Os poucos arquivos gerados (CSS, fontes, ícones, service worker) ficam **versionados no repositório**. O `npm` é só ferramenta de desenvolvimento, nunca é exigido de quem lê.

## 2.1 Tecnologias Utilizadas
- **HTML5 & CSS3 Moderno**: Estrutura semântica e layouts fluidos com CSS Grid e Flexbox.
- **Tailwind CSS compilado** (`assets/css/tailwind.css`): contém só as classes usadas nos HTMLs. **Proibido voltar ao `cdn.tailwindcss.com`**, que exige internet e é feito para protótipo, não para produção.
- **Fontes locais** (`assets/fonts/`, `assets/css/fonts.css`): Fredoka (títulos) e Nunito (texto), subconjunto latin (cobre todo o português).
- **Ícones Phosphor locais** (`assets/css/icons.css`): cada ícone usado vira uma máscara SVG embutida, com as mesmas classes (`ph-bold ph-arrow-left`, `ph-fill ...`). O JS pode trocar `className` normalmente.
- **Ilustrações em WebP** (1376 × 768, qualidade 80, ~150–230 KB cada). Panorâmicas (mais de 2:1, ex.: a 4:1 do desempate de Robin Hood P2) ficam com até 1024 px de **altura** em vez de 1376 de largura (`tools/otimizar-imagens.py`).
- **PWA**: `manifest.webmanifest` + `sw.js` na raiz. O service worker baixa todos os livros na primeira visita via HTTPS (GitHub Pages). HTML segue a estratégia rede-primeiro; o resto, cache-primeiro. **O cache-primeiro procura só no cache da versão atual** (`caches.open(CACHE).match`), nunca em todos (`caches.match`): os volumes do botão "Baixar" (`cv-volume-quixote-N`) guardam o `livro.js`/`livro.css` da época e, por serem mais antigos, ganhavam da versão nova (bug de 2026-11-14: o tablet que baixou partes ficou preso no motor velho; o celular, não). Eles servem só de reserva sem internet. A instalação baixa com `cache: 'reload'`, para não guardar um arquivo velho do cache HTTP (10 min no GitHub Pages).
- **Web Audio API Procedural**: Restrita **exclusivamente** aos micro-feedbacks de interface do motor de leitura (cliques táteis de cartões, avisos de dica, celebração do motor). **Proibido usar sons robóticos/sintetizados (`createOscillator`, ruído procedural etc.) em animações de cena**: todo efeito sonoro de animação deve ser **áudio real** obtido em bancos públicos de efeitos sonoros (CC0 / domínio público, como Freesound CC0, BigSoundBank, Wikimedia Commons), salvo em `<livro>/audio/efeitos/*.mp3` (cacheado offline automaticamente por `tools/build-sw.mjs`), conferido de ouvido via `read_file` antes de integrar e sem fallback robótico (se o som estiver desligado ou indisponível, falha em silêncio). Para tocar, use `tocarEfeitoGravado(nome)` e, no carregamento, `prepararEfeitos([nomes])` (`livro.js`). **Exceção**: oito sons sintetizados de *Robin Hood* Partes 2, 3 e 5 ficam, porque o humano os preferiu depois de comparar (decisão do humano, 2026-12-23; [`estudos/SONS-ROBIN-HOOD.md`](../estudos/SONS-ROBIN-HOOD.md)).
- **Narração**: gravada (vozes neurais da API de voz do Gemini, produzidas por um agente com autorização do humano, um MP3 por página com o tempo de cada frase) com a **Web Speech API** do aparelho como reserva automática. Ver §2.6.
- **Contador anônimo** (`assets/js/contador.js`, decisões do humano, 2026-10-27 e 2026-12-22): GoatCounter, sem cookies, sem dados pessoais e sem identificador de leitor; painel em `classicosvivos.goatcounter.com`. Conta visitas (também as feitas sem internet), instalações e o avanço em cada parte: **o que cada número quer dizer está no §2.12**. Só funciona no site oficial (`geraldotfilho.github.io`): testes locais e cópias não contam, e se ele falhar o livro segue normal. Fora ele, a única conversa com outro servidor é a das estrelas e sugestões (§2.10). A estante e o `sobre.html` têm a tag; os livros o carregam pelo motor (rascunhos não). Nunca troque por um rastreador com cookies ou perfil (ex.: Google Analytics): o público é infantil, e o aviso aos pais promete isso.
- **Pointer Events**: Eventos unificados (`pointerdown`, `pointermove`, `pointerup`) para drag-and-drop fluido compatível tanto com touchscreen/caneta quanto com mouse. O swipe de troca de página ignora toques iniciados em `.draggable-card`.

## 2.1.1 Ferramentas de Desenvolvimento (`npm run build`)
```bash
npm install          # uma vez (Tailwind, fontes e ícones como devDependencies)
npm run build        # fontes + ícones + Tailwind + frases + traduções + endereços + service worker + situação das partes
npm run build:images # converte novos JPG/PNG de <livro>/imagens/ para WebP
npm run build:audio  # converte a narração WAV/PCM de <livro>/audio/ para MP3 (corta silêncios)
npm run exportar:frases # lista de frases e palavras-chave para gravar (docs/narracao/, já incluso no build)
npm run exportar:traducoes # o que traduzir, parte por parte (docs/traducao/, já incluso no build)
npm run build:enderecos # títulos, descrições, endereços em inglês e sitemap.xml (§2.11; já incluso no build:sw e no build)
npm run build:previas   # imagem de prévia de link de cada parte nova, recortada da capa (assets/icones/compartilhar/)
npm run conferir     # documentação + traduções + desafios (obrigatório antes de entregar, §6)
npm run situacao     # tabela "o que está pronto" em docs/RETOMADA.md e README.md (já incluso no build)
npm run conferir:docs # só a documentação: tamanho, links, § citados, registro da entrega (docs/GOVERNANCA.md)
npm run conferir:traducoes # confere as traduções (páginas, palavras-chave, sílabas, textos soltos, páginas desatualizadas)
npm run gravar:narracao -- --voz narracao --parte 1 --pagina-inteira --autorizado # grava pela API de voz do Gemini (§2.7: só com autorização do humano)
npm run gerar:imagens -- --lista tools/arte/dom-quixote-parte-2.mjs --seco   # ilustrações pela API (Batch), só com autorização pontual (§2.7, docs/ARTE-PELA-API.md)
```
**Rode `npm run build` sempre que** usar uma classe Tailwind nova, um ícone Phosphor novo, ou adicionar/alterar qualquer HTML ou imagem. O `sw.js` precisa da lista atualizada e de uma nova versão de cache, senão os tablets não recebem a mudança. Os scripts ficam em `tools/`, e `sw.js` é gerado a partir de `tools/sw.template.js` (nunca edite `sw.js` à mão).

## 2.2 Isolamento de Páginas e Navegação
- **Eliminação de Ghosting/Bleed-Through**: Para alternar entre as páginas do livro, as páginas inativas devem **obrigatoriamente** receber a regra:
  ```css
  .page-hidden {
      display: none !important;
  }
  ```
  *Nota*: O uso exclusivo de `opacity: 0` ou transições com `position: absolute` causa sangramento visual em capturas de tela e acionamento acidental de elementos ocultos.
- **Parâmetros de URL para Testes e Navegação**:
  O aplicativo suporta parâmetros de query na URL para inicialização direta em qualquer página e modo de lente:
  ```text
  ?page=N&imag=1
  ```
  - `page`: índice da página, de `0` (a capa) ao número de páginas menos 1 (ex.: na Parte 1, `?page=3` para o Capítulo 3, `?page=6` para Sancho Pança, `?page=7` para os Moinhos).
  - `imag=1` ou `imag=true`: Ativa imediatamente a **Lente da Imaginação** daquela página.
- **Convenção de nomes das ilustrações**: `pN` = **índice da página** (`?page=N`). Exemplos: `p2-real-stage-3.webp`, `p6-imag.webp` (Sancho), `p7-real.webp` (Moinhos).

## 2.3 Responsividade & Regras de Layout do Reader Frame
Para garantir que o texto narrativo nunca seja cortado ou coberto pela barra de navegação inferior:
- **Tablet Retrato**:
  ```css
  .storybook-frame {
      height: calc(100vh - 10px);
      height: calc(100dvh - 10px);
      max-height: 100%; /* Permite expansão vertical no formato retrato */
  }
  ```
- **Tablet Paisagem**:
  ```css
  @media (min-width: 1024px) and (orientation: landscape) {
      .storybook-frame {
          max-height: 900px; /* Mantém proporção harmônica no formato paisagem */
      }
  }
  ```
- **Nunca centralize verticalmente um contêiner rolável com `align-items: center`**: quando o conteúdo é mais alto que a área, o topo fica cortado e inalcançável. Para centralizar conteúdo que pode crescer, use um filho com `min-height: 100%` + `justify-content: center` (como `.page-text-inner`).

## 2.4 Layout de Livro Aberto (spread)
Cada `section.page-slide.spread` é um **livro aberto** com duas folhas de papel sobre a capa de couro (`.book-viewport`):
- **`.page-art`**: ilustração (com lente, bandeja de cartões e badge). **`.page-text`**: capítulo, título e texto.
- **Paisagem** (`orientation: landscape`): folhas **lado a lado**, lombada vertical no meio. **Retrato**: folhas **empilhadas** (ilustração em cima, texto embaixo), lombada horizontal. As sombras da lombada e as bordas das folhas empilhadas são só CSS.
- **Só o texto rola** (`.page-text-scroll`, `overscroll-behavior: contain`): a ilustração fica sempre à vista durante a leitura. O `#pages-viewport` **não rola** (`overflow: clip`). Quando há mais texto abaixo, aparecem um esmaecido e a seta ⬇ "Continuar lendo" (`updateScrollHint`). A leitura guiada rola só a coluna de texto (`scrollTextToSentence`); não use `scrollIntoView`, que pode deslocar contêineres com `overflow: hidden`.
- **A ilustração é maximizada** (pedido do humano, 2026-10-25): na folha da arte, a cena (`.cena-caixa`, `container-type: size`) fica com todo o espaço que sobra, sempre em 16:9. Embaixo dela vêm só a **barra estreita da lente** (`.barra-lente`: chave deslizante 👓 Realidade ↔ ✨ Imaginação, a legenda da cena sem o nome da lente e o 🔄 Recomeçar só com o ícone) e a bandeja de cartões (`.cartoes-area`), com **altura máxima** (34% da folha na paisagem, 24% da tela no retrato; rola por dentro se precisar). Cartões numa fileira só até 5 itens.
- **Paisagem**: a folha da arte fica mais larga (de 50% até 60%) quando sobra altura (`.spread` com `clamp` sobre `100cqh` da `.book-viewport`). A virada de página dá ao verso da folha que gira a largura da folha onde ela pousa.
- **Barras compactas e que se escondem**: botões de 40 px no topo e na base. O 👁 do topo liga o modo "esconder os botões" (`body.barras-auto`, lembrado em `cv-barras-auto`): as barras flutuam sobre o livro (sem empurrar a cena e o texto), somem sozinhas depois de 4 s sem uso e voltam com um toque nos controles dos cantinhos (`#alca-topo`, em cima à direita; `#alca-base`, embaixo à esquerda). Virar a página continua pelo deslizar do dedo, **de acordo com o desenho do livro**: na paisagem, arrastar para os lados; no retrato (lombada horizontal), arrastar **para cima avança e para baixo volta** (decisão do humano, 2026-10-26; se o gesto começa numa área que ainda rola, como o texto, ele rola em vez de virar; a folha acompanha o dedo, ver "Virada de página" abaixo) e, com as barras escondidas, por duas **setas flutuantes pequenas** (`.nav-flutuante`, ‹ ›) no centro da borda de baixo. Com a barra de baixo escondida, um contador discreto no cantinho inferior direito (`#contador-canto`, sobre o couro) mostra a página e quanto do livro já foi lido (`4/11 · 30%`; capa = 0%, última = 100%).
- **Virada de página que acompanha o dedo** (`prepararVirada` + `initViradaPeloDedo`, pedido do humano, 2026-11-13): uma camada `.turn-layer` de **cópias inertes** (`inertClone`: sem `id`, com `inert` e `aria-hidden`, `pointer-events: none`) cobre o livro (fica direto no `<body>`, `position: fixed` sobre o `#pages-viewport`, para a folha levantada poder passar da borda do livro): embaixo, a metade da página nova que a folha vai revelando e a metade da antiga que fica parada (com uma sombra que a folha levantada joga); em cima, a folha que gira em torno da lombada (frente: a antiga; verso: a nova, posicionado para pousar exatamente sobre a folha correspondente da página nova, mesmo que ela tenha outro tamanho). Só `transform`/`opacity`, um `requestAnimationFrame` por quadro, medição só no começo do gesto.
  - **Paisagem** (lombada vertical, `rotateY`): avançar vira a folha do texto (direita) para a esquerda; voltar, a da ilustração para a direita.
  - **Retrato** (lombada horizontal, `rotateX`, **na vertical**): avançar levanta a folha do texto (de baixo) pela borda de cima e ela pousa sobre a ilustração; voltar baixa a folha da ilustração pela borda de baixo.
  - **Progresso** = deslocamento do dedo ÷ tamanho da folha que gira (largura na paisagem, altura no retrato); o ângulo da ponta da folha é 180° × progresso. **Limiar: 50%** (`LIMIAR_VIRADA`, a folha em pé; era 20% até 2026-11-14, pedido do humano). Soltar antes disso: a folha volta (curva de saída, 160–480 ms) e **nada muda** (página, lente, cartões, rolagem e **áudio**: o gesto nunca chama `stopReadingPage`, nem pausa a gravação ou a voz do aparelho). Soltar depois do limiar, ou um **peteleco** (≥ 0,6 px/ms nos últimos ~100 ms, com pelo menos 4% andados) no sentido certo: a folha termina a virada de onde está e `goToPage(destino, { virada })` troca a página, e só aí a leitura para, como sempre. Passou do limiar mas voltou o dedo depressa (≤ −0,6 px/ms): desiste. Um segundo dedo cancela.
  - **A folha se curva** (pedido do humano, 2026-11-14): ela é cortada em 8 tiras paralelas à lombada (`FATIAS`, `.turn-fatia`, cada uma com a sua cópia da frente e do verso, recortada por `clip-path`), e cada tira gira um pouco mais que a anterior: a ponta, que o dedo puxa, vai na frente, e a lombada vem até 50° atrás no meio da virada (`CURVA_FOLHA` × sen(π·progresso); zero com a folha pousada). Cada tira escurece conforme se inclina (`.turn-shade`), e a folha joga sombra na página que aparece e, depois do meio, na que fica. Lições do Chrome: divisas das tiras em **pixels inteiros** e 1 px de sobra para dentro das vizinhas (senão aparece um risco claro em cada dobra); recorte das tiras por `clip-path`, não `overflow: hidden`; e **nenhum ancestral com recorte** (`overflow`) em volta da camada, senão as tiras inclinadas saem serrilhadas (por isso a camada fica no `<body>`); as cópias paradas (`.turn-static`) têm `isolation: isolate`, para os botões de dentro delas não passarem na frente da folha.
  - O gesto é "pego" no primeiro movimento de 10 px: precisa estar no eixo do livro (1,2× mais que no outro eixo); no retrato, se começou numa área que ainda rola naquele sentido, é rolagem e não virada. Toque usa *touch events* (o `touchmove` só chama `preventDefault` depois de pegar o gesto, para o texto continuar rolando); mouse e caneta usam *pointer events* com `setPointerCapture` (e o clique que vem depois de arrastar é engolido). Cartões (`.draggable-card`) nunca viram a página.
  - Primeira/última página: só um **elástico** (a página real escorrega até ~36 px e volta).
  - Botões ‹ ›, setas e "Continuar da página X" usam a mesma folha, animada de 0 a 1 em 750 ms (`TURN_MS`).
  - A página real só troca na confirmação (`.page-hidden` continua obrigatório); durante o gesto e a animação, `isTurning` ignora novos comandos de navegação. Com `prefers-reduced-motion`, não há dobra: a troca é instantânea, e só se o gesto confirmar. Abrir por `?page=N` não anima. Teste de toque no Playwright: `Input.dispatchTouchEvent` pelo CDP (cada passo leva ~70 ms; para o peteleco, dispare `TouchEvent` sintéticos dentro da página).

## 2.5 Motor Único e Livros como Configuração (`assets/js/livro.js`)
Todas as partes usam **o mesmo motor** (`assets/js/livro.js` + `assets/css/livro.css`). Cada `parte-N.html` só tem o `<head>` padrão, um `<script>` com `window.LIVRO = {...}` e `<script src="../assets/js/livro.js">`. O motor monta a moldura, o livro aberto, as lentes, os cartões, as camadas, a leitura guiada, o cartão de alfabetização e a virada de página. **Nunca copie o motor para dentro de um livro**: melhorias no motor valem para todas as partes de uma vez.
```js
window.LIVRO = {
  obra, autor, parte, totalPartes,
  rascunho?: true,                        // obra em produção (ver abaixo); some ao publicar
  posfacio?: true,                        // fecha a coleção fora da conta das partes (ver abaixo)
  imagens: './imagens/parte-2/',          // nomes simples de imagem são relativos a esta pasta
  fim: { mensagem, proxima: './parte-3.html', proximaRotulo },   // bloco final da última página
  paginas: [{
    capa: true | capitulo: '🌳 Capítulo 8 • ...', corCapitulo: 'text-emerald-700',
    titulo: '...',
    comandoAtividade?: '...',             // instrução da atividade num quadro destacado (.quadro-atividade); lida só pelo 🔊 próprio
    texto: `Parágrafos separados por linha em branco. Palavras-chave: {{CARVALHO|CAR • VA • LHO|🌳}}`,
    cena: {
      real, imag? /* sem imag, a página não tem a chave das lentes */, alt, emoji /* do aviso "ilustração a caminho" */, legendaReal, legendaImag?,
      hotspots: [{ x, y, w, h, palavra, emoji, emojiImag?, lente?: 'real'|'imag', acao? }],
      camadas: [{ id, src | fundo /* véu CSS */, x, y, w, h?, z?, anim?, lente?, item?, ate?, emoji }],
      cartoes: { tipo, itens: [{ id, palavra, emoji, icone?, borda?, som?, animar?, efeito?, acao?, domId?, figura?, pegadinha? }], ... },
      realCena?: (estado) => ({ src, legenda }) | null,   // variação da Realidade calculada pelo estado
      narracaoEtapas?: ['p6-s5', 4, { frase: 'p3-s4', palavra: 'CENOURA' }, null] | false,   // gravuras sequenciais: onde cada etapa começa na narração (§2.2.1)
      narracaoAcoes?: [{ em: { paragrafo: 3, palavra: 'ZUP' }, acao: 'atirarFlecha', item?: 'atirar', tocavel?: true | 'BUM' | { paragrafo?, frase?, palavra } }],   // ações que a narração dispara; `tocavel`: a palavra vira botão no texto (§2.2.1)
      extra?, precarregar?, aoTrocarLente?, aoReiniciar?: (api) => {},   // aoReiniciar: 🔄 Recomeçar / Ler de Novo
      lenteInicial?: 'imag'   // abre a página já na Imaginação (só sem cartões; ex.: a cabeça encantada da Parte 8)
    }
  }],
  acoes: { nome: (api, ctx) => {} }   // ações personalizadas (ex.: o VENTO da Parte 1); ctx: { card, item, ponto?, narracao?, tempoAte?, palavra?, instantaneo? } (§2.2.1)
};
```
- **Tipos de cartão** (`cena.cartoes.tipo`):
  | Tipo | Comportamento | Exemplo |
  | :--- | :--- | :--- |
  | `progressivo` | ilustrações **cumulativas** (`etapas`, `legendas`) numa **ordem fixa** (`ordem`) | vestir o cavaleiro |
  | `variante` | itens independentes: a cena mostra a variante do último (`variantes`, `legendaTodas`) | pousada da Parte 1 |
  | `camadas` | cada item mostra/esconde camadas (`item`/`ate`) e pode disparar um `efeito`; qualquer ordem | mesa dos pastores, bengala |
  | `contagem` | um cartão; cada toque revela a próxima camada de `sequencia` e fala `falas[n]` | cabras no barco |
  | `ordem` | palavras na ordem certa, escritas numa faixa e lidas em voz alta. Itens fora de `ordem` são **distratoras** (ex.: CAI, que João não fez); um item com `dica` (uma fala) a diz quando é tocado fora da hora, em vez de só balançar | assinatura da carta; FIRMA, GIRA, SALTA (+ CAI) |
  | `pedido` | a faixa mostra a **figura** do que o personagem quer (`pedidos`, na ordem; `figura` de cada item); os cartões têm só a palavra. Acerto: a camada do item aparece e a palavra é lida; item certo fora da vez: dica. Itens com `pegadinha` (uma fala) fazem uma bagunça engraçada e a brincadeira recomeça. **Use com parcimônia** (2026-11-29): a figura precisa nomear a palavra sem dúvida (🍗 não é "assado", 🌭 não é "linguiça"); quando não nomeia, prefira a `escolha` (`docs/ALFABETIZACAO-RECOMENDACOES.md`) | o lanche de Sancho (PÃO × PIÃO, QUEIJO × QUEIXO, ÁGUA × ÁGUIA) |
  | `escolha` | **escolha guiada**, em rodadas numa ordem fixa (gravuras cumulativas por `realCena` com `st.usados.size`). Item = rodada: `{ id, frase, opcoes: [{ texto, certa?: true, dica? }], rima?, fala?, pista?, emoji? }`. A faixa mostra a pista **escrita** (`frase`: versinho com lacuna `___` ou pergunta), com um 🔊 que a lê (`pista`, ou a frase com a lacuna em suspense); a bandeja, as opções (palavras ou frases curtas, **sem emoji**, na ordem escrita; frases ficam uma por linha). Acerto: a resposta entra na faixa (na lacuna, com o finalzinho comum de `rima` colorido nas duas palavras; ou embaixo da pergunta), a voz lê `fala` (ou a frase completa), a gravura avança e, quando a fala acaba, vem a próxima rodada, com a pista lida. Erro: sem castigo e sem recomeçar, a voz diz a `dica` da opção (o porquê, apontando o som ou a letra que muda); depois de 2 erros, a opção certa brilha de leve. Serve para rima, leitura de frase, compreensão, par mínimo. Regras do texto em `texto.js` (`pistaDaEscolha`, `acertoDaEscolha`, `dicaDaEscolha`), as mesmas da exportação das falas (tipos `pista`, `acerto`, `dica`) | versinhos de feirante que rimam (Robin Hood, Parte 3, cap. 30: COSTELA · BELA); conferir a carroça (cap. 40: TEM BOLO × TEM BOLA NO CESTO) |
  | `completar` | completar a letra (ou sílaba) que falta, palavra por palavra, numa **ordem fixa** (`ordem`, gravuras cumulativas por `realCena` com `st.usados.size`). Item: `{ id, palavra, falta, posicao?, silabas?, emoji \| figura, opcoes, dicas? }`. A faixa mostra a palavra da vez com a lacuna (`T Ú _ I C A`) e as figuras das palavras; a bandeja, as letras de `opcoes` (embaralhadas de modo estável). Acerto: a letra voa até a lacuna, a voz lê a palavra (sílabas + palavra, `palavras/<slug>.mp3` ou a voz do aparelho), a gravura avança e, depois de uma pausa, vem a próxima palavra. Erro: som de dica, a letra balança e a voz fala `dicas[letra]` (ou a padrão: "Com L, fica túlica! Escute de novo: tú... ni... ca... túnica!"); depois de 2 erros, a lacuna mostra a letra certa bem de leve. `rotulo` opcional. A narração só conduz as gravuras com `narracaoEtapas` em lista | o disfarce de João (Robin Hood, Parte 3, cap. 34: TÚNICA, PERUCA, BIGODE, CHAPÉU) |
  | `acao` | chama `LIVRO.acoes[item.acao]` com a API da página | vento nos moinhos |
  | `livre` | só celebra. **Evite** (§3.3) | (provisório) |
- **A Imaginação é a recompensa** (regra do humano, 2026-10-25, vale para todos os livros): numa página com cartões, a chave da lente fica **trancada** (🔒, `.lente-trancada`) até a atividade terminar (`atividadeConcluida`: cada tipo tem o seu "acertou"; no `acao`, quando a ação chama `definirLente(true)` ou o cartão é usado). Um toque na chave trancada só dá uma dica (a legenda avisa e o próximo cartão balança). Voltar para a Realidade nunca é bloqueado; `?imag=1` (testes) abre direto; o 🔄 Recomeçar tranca de novo.
- **Página sem Imaginação**: sem `imag` na cena, a chave não aparece (ex.: uma história contada por um personagem, já desenhada dentro do balão; uma página da vida real).
- **Arte ausente não quebra nada**: cena sem arquivo mostra "🎨 Ilustração a caminho"; camada sem arquivo mostra o `emoji` dela. Assim o texto e as interações podem ser escritos e testados **antes** da arte do Nano-Banana.
- **Rascunho** (`rascunho: true`): o livro mostra o selo "📝 Rascunho", lê só com a voz do aparelho em português (a narração gravada e as traduções seriam de outro texto; `?narracao=1` libera a gravação para a escuta da fase 6), não carrega traduções e guarda o progresso numa chave à parte (`cv-progresso-…-rascunho`), sem mexer no "Continuar lendo" da estante. A obra em produção também tem uma entrada em `assets/js/acervo.js` (§3.4). Uma versão nova de uma parte já publicada nasce num arquivo à parte (ex.: `parte-4-rascunho.html`), com `pastaAudio: 'parte-4-rascunho'` para a narração dela ficar em `<voz>/parte-4-rascunho/` (o `exportar:frases` gera `frases-<livro>-parte-4-rascunho.json` e a gravação usa `--parte 4-rascunho`), sem tocar na da parte que está no ar.
- **Posfácio** (`posfacio: true`): o arquivo continua `parte-N.html`, com o próximo número, mas o topo do livro, a estante, o "Continuar lendo", o contador e a aba Acervo dizem "Posfácio", e o `totalPartes` das outras partes não muda (*Viagem*: 3 partes e um posfácio). O título da capa começa com "Posfácio: ".
- **Eventos delegados** (sem `onclick` no HTML): palavras-chave (`data-palavra`), lente (`data-lente`), hotspots (`data-hotspot`) e navegação (`data-nav`).

## 2.9 Modo Desafio (segunda camada)
Atividades para quem **já lê sozinho** (~8 a 10 anos), opcionais e fora do caminho de quem está aprendendo a ler (pedido do humano, 2026-11-14). **Especificação, formato dos dados e regras de conteúdo: `docs/DESAFIOS.md`.**
- **Ganchos em `livro.js`** (seção "MODO DESAFIO", mínimos): o botão 🧩 `#btn-nivel` (junto do Aa, `aria-pressed`), a preferência `cv-nivel` (`'1'` desligado, `'2'` ligado), `body.modo-desafio`, `quadroDesafio(i)` (chamado por `montarConteudoDoTexto`, depois do `.quadro-atividade`, por isso sobrevive a idioma e maiúsculas), `fecharDesafio()` (troca de página, de idioma, Esc) e o carregamento **sob demanda** (`carregarRecurso`, como o contador). Com o modo desligado, nada da camada é baixado e o livro é exatamente o de antes.
- **Motor da camada**: `assets/js/desafios.js` + `assets/css/desafios.css` (CSS próprio, sem classes Tailwind novas). Expõe `window.CamadaDesafios` (`ligar`, `desligar`, `quadro`, `abrir`, `fechar`, `aoTrocarIdioma`). Monta o **quadro** índigo no fim da folha de texto (não tem `.sentence`: a leitura guiada não o lê) e o **caderno** (`#caderno-desafio`, uma `.phonics-backdrop`: bloqueia a virada e as setas como o cartão de alfabetização; fecha com ✕, toque fora, Esc ou troca de página). Os 7 tipos de etapa (`quiz`, `ordenar`, `classificar`, `lacunas`, `ligar`, `enigma`, `erro`) são todos por toque, com botões ≥ 48 px; errar só balança, e a dica aparece depois de 2 erros na etapa. Sem relógio, pontos ou vidas.
- **Dados**: `<livro>/desafios/<nome do HTML>.js` (`parte-5.html` → `desafios/parte-5.js`; `LIVRO.desafios` troca o caminho), com `window.DESAFIOS`. Sem o arquivo, ou fora do português, o 🧩 fica ligado sem quadros e um aviso curto explica (`desafiosPreparando`, `desafiosSoPortugues`). Textos da interface em `IDIOMAS` (`nivelLigar`, `abrirDesafio`, `conferir`, `voceSabia`...).
- **Progresso** (selos ganhos): `cv-desafios-<livro>-<parte-N>` (lista de índices de página; rascunhos com `-rascunho`). Na última página, a tela de conquista mostra os selos da parte.
- **Testes**: `?nivel=2` liga (sem gravar a preferência), `?nivel=1` desliga, `?desafio=1` abre o caderno da página de `?page=N`. `npm run conferir:desafios` valida todos os `*/desafios/parte-*.js` (erros saem com código 1). O `build:sw` põe os desafios no pré-cache e no "Baixar" de cada parte publicada.
