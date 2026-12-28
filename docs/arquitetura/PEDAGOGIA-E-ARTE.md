# Diretrizes: pedagogia, linguagem, proteção e arte

> Parte detalhada das regras do projeto. As seções guardam os números de sempre (`§2.5`, `§3.4`…): "AGENTS.md §2.5" quer dizer a §2.5 desta pasta. O índice de todas está no [`AGENTS.md`](../../AGENTS.md). **Leia quando** for escrever texto, propor atividade ou fazer ilustração.

## 3. Diretrizes Pedagógicas, UX e Crítica à Gamificação

## 3.1 A Dupla Lente da Imaginação (recurso próprio de Dom Quixote)
> O motor oferece as duas lentes a qualquer livro, mas elas nasceram do tema de *Dom Quixote* (o choque entre o real e o imaginado). Um livro novo só usa esse recurso, ou cria o seu, se o mapa da obra pedir (receita geral §3). Regras da Imaginação em Dom Quixote: `docs/receitas/DOM-QUIXOTE.md` §3.

- Cada página oferece dois pontos de vista alternáveis pela chave da lente (barra estreita logo abaixo da ilustração, §2.4):
  1. **Lente da Realidade**: O mundo como ele é (Alonso Quixano idoso em sua poltrona; bacia de latão na cabeça; camponesa Aldonza; moinhos de vento na colina).
  2. **Lente da Imaginação**: Como Dom Quixote enxerga com seus olhos poéticos (O rei em seu trono com dragões e o **leão guardião**; armadura dourada reluzente; Princesa Dulcineia do Toboso; gigantes descomunais agitando braços de vento).
- **Consistência Textual**: O texto literário principal **não** é alterado ao trocar de lente; a cena visual é que se metamorfoseia, ensinando à criança a magia de ler e imaginar.

## 3.2 Fronteira Rígida da Pronúncia Silábica (`speakWord`)
- **Regra de Ouro**: A pronúncia silábica pausada (ex: `I-MA-GI-NA-ÇÃO`, `CA-VA-LEI-ROS`, `DRAGÕES`) aplica-se **exclusivamente** às palavras destacadas em caixa alta dentro do bloco de texto narrativo.
- **Proibição de Poluição Visual**: **NUNCA** adicionar cartões com leitura silábica ou balões de fala extensos dentro do quadro da cena interativa ou nas áreas de drop. O quadro da cena deve permanecer limpo, focado na arte e na atmosfera visual.
- **Cartão de Alfabetização** (`#phonics-modal`): ao tocar numa palavra-chave, abre-se um cartão **centralizado na tela** (vertical e horizontal), sobre um fundo escurecido, com o emoji, a palavra e as **sílabas em blocos de cores alternadas** (rosa, azul, amarelo, verde), para a criança ver onde cada sílaba começa e termina. O cartão **permanece aberto até um toque fora dele** (ou Esc), sem temporizador: a criança lê no próprio ritmo. Tocar no cartão repete a pronúncia. Ele fecha sozinho ao trocar de página. É uma camada sobre o livro inteiro, nunca um elemento dentro do quadro da cena.

## 3.3 Postura Crítica contra o Excesso de Gamificação
- **Aviso Mandatório**: Os agentes devem ser **sempre rigorosamente críticos** quanto a possíveis excessos de gamificação ao longo da narrativa.
- A interatividade **nunca deve competir com a leitura nem quebrar o ritmo poético do livro**.
- **Regra Prática**: Botões ou cartões arrastáveis que não geram transformação tangível e divertida na cena são ruído pedagógico e devem ser banidos.
  - *Exemplo real (Página 6)*: Na cena da sagração de cavaleiro, havia cartões para arrastar "LUA CHEIA" e "ESPADA" que apenas faziam a imagem tremer sem alterar a ilustração. Foram eliminados para manter o quadro limpo, preservando a interatividade das palavras apenas no texto da história.
  - *Exemplo de boa interatividade (Página 8, `?page=7`)*: O botão "VENTO" não é decorativo; ele dispara fisicamente a rotação acelerada das pás dos moinhos com som de rajada e partículas `💨`, até culminar na transformação mágica dos moinhos nos gigantes de Cervantes.
- **Padrão ouro** (nota 10 do humano): a assinatura da carta (Dom Quixote, Parte 3, cap. 18), em que a criança ajuda Sancho a lembrar as palavras na ordem certa. O crivo de seis perguntas e o cardápio de atividades alfabetizadoras estão na receita geral (`docs/RECEITA-CLASSICO-VIVO.md` §6.2).

## 3.5 Linguagem: simples sem perder a beleza
- **Leitor de referência: uma criança de 6 anos ouvindo (ou lendo junto com) um adulto.** Retorno do humano (2026-10-25): o texto das Partes 2–4 estava rebuscado demais, com construções complexas e palavras arcaicas, longe da realidade brasileira.
- **Faça**: frases curtas (uma ideia por frase), ordem direta, palavras do dia a dia do Brasil (pousada, moça, "o senhor", estilingue, "tremendo que nem gelatina"), verbos concretos e imagens vivas (o vinho "como um rio vermelho"). Diminutivos e expressões afetivas cabem.
- **Evite**: "vossa mercê", "donzela", "estalagem", "aposento", "desventurada", "sonâmbulo", "carmesim", ênclises e mesóclises rebuscadas, adjetivos empilhados ("vívido", "colossal", "engenhoso" na mesma frase) e palavras que só aparecem em livro antigo.
- **Palavras difíceis que fazem parte da história** (odre, elmo, bolota, fole, fidalgo) podem ficar, com uma explicação curta no próprio texto: "os odres: grandes sacos de couro, cheios de vinho". Nomes de Cervantes (Pandafilando da Fosca Vista, Alifanfarrão) ficam: são divertidos.
- Vale também para as traduções (§2.8), cada uma no dia a dia de uma criança daquele idioma.

## 3.6 Proteção da infância
- Muitos clássicos foram escritos quando a ideia de proteger a criança não existia como hoje. Adaptar é também trazer a obra para os valores de agora: sem violência como eixo, sem humilhação como piada, sem conteúdo adulto, sem medo gratuito, sem preconceito, sem castigo cruel apresentado como justo. O conflito, o perigo e a emoção que a história precisa ficam; muda a forma.
- Cada decisão é registrada com o motivo (no mapa da obra, receita geral §3). Exemplo: os cortes de Dom Quixote em `docs/receitas/DOM-QUIXOTE.md` §1.3.

## 4. Pipeline de Ilustração: Nano-Banana, Desacoplamento e Banco de Referências

## 4.1 Uso Obrigatório do Nano-Banana (padrão: Nano Banana 3)
- **Regra Indiscutível**: Todas as ilustrações, cenários, personagens e adereços visuais do projeto devem ser produzidos **exclusivamente através do Nano Banana 3** (`image-generator` nativo no Antigravity ou `gemini-nano-banana-3` via API Batch, `docs/ARTE-PELA-API.md` §4.4). Sempre ancore os prompts nas referências aprovadas da obra e reforce textura artesanal orgânica (aquarela/lápis de cor ou papel recortado fosco) para evitar acabamento liso/artificial.
- **Edição Cirúrgica e Multi-Quadro**: o Nano Banana 3 permite editar objetos específicos sem deslocar câmera, luz ou `hotspots`, além de gerar quadros intermediários alinhados pixel a pixel para animações naturais (ex.: `repouso → meio → coachando`). No Antigravity nativo (que vai até `16:9` e salva `.jpg`), panorâmicas largas podem ser feitas sem emenda por **ponte de inpainting entre âncoras** (`docs/ARTE-PELA-API.md` §4.4).
- **Proibição de Gambiarras Gráficas**: É terminantemente proibido tentar montar ilustrações por colagem vetorial SVG externa ou composições manuais quando o usuário pedir arte. O Nano-Banana possui sensibilidade única para aquarela infantil, guache caloroso e contornos suaves de lápis de cor.
- **Camada ≠ colagem achatada.** A distinção é importante:
  - ✅ **Permitido e incentivado (§4.2)**: o Nano-Banana gera o cenário limpo e, separadamente, personagens e adereços com fundo transparente, que o **livro** sobrepõe no HTML. Cada camada continua independente, animável e reutilizável.
  - ❌ **Proibido**: abrir uma ilustração pronta (com personagens) num editor, colar um recorte por cima e salvar o resultado como uma nova cena "achatada". Exemplo real: a antiga `p6-imag` era a capa (`p0-imag`) com Sancho na ilha colado dentro do arquivo. Perde-se a vantagem das camadas (nada se move), o fundo não é um cenário limpo e a cena não corresponde à da Lente da Realidade. Se a cena precisa de um elemento a mais, ele vira uma **camada no DOM** ou a cena é **gerada de novo inteira** pelo Nano-Banana.

## 4.2 Arquitetura Desacoplada: Cenário Separado de Personagens (Layered Scene)
Para possibilitar ricas experiências interativas sem perder a fidelidade artística do livro ilustrado:
1. **Cenário de Fundo (Background)**:
   - Produzido **limpo**, em proporção 16:9 (`aspect-[16/9]`, `object-contain`), sem personagens fixados diretamente no desenho.
   - Serve como palco imersivo permanente.
2. **Personagens e Adereços em Camadas (Transparent Sprites)**:
   - Produzidos com **fundo transparente (PNG com canal alfa)** ou fundo branco puro isolado para recorte de precisão.
   - Sobrepostos ao cenário através de posicionamento absoluto/relativo no DOM.
   - **Transparência e recorte**: pela **API (`gemini-nano-banana-3`)**, é possível pedir PNG RGBA com transparência nativa ou decomposição em camadas. No **Antigravity nativo** (que entrega `.jpg` sem alfa) ou quando precisar de recorte garantido, peça **fundo magenta puro `#FF00FF`, nunca branco** (o branco come as partes claras e deixa "chão"; ver P-003/P-005) e recorte com `tools/recortar-camada.py`. Para **sprites multi-quadro** (animação em 2–3 quadros), recorte todos os quadros pela **mesma caixa delimitadora unificada (união)** para não "pular" na troca.
   - Camadas que o livro carrega ficam em `<livro>/imagens/camadas/` (WebP com alfa, gerado por `npm run build:images`). No `parte-N.html`, o `src` da camada aponta para o **`.webp`** (o motor não troca a extensão; um `.png` no código não carrega e cai no emoji). Recortes usados só como referência de prompt ficam em `biblioteca/referencias/`.
   - **Quando usar camada × ilustração inteira** (modelo híbrido):
     | Use **camada** quando o elemento… | Use **ilustração inteira** quando… |
     | :--- | :--- |
     | se move ou é animado (pás girando, porquinhos dançando, burrico andando, notas musicais) | é a grande transformação da **Lente da Imaginação** (a pintura integrada pesa mais que a animação) |
     | aparece/some com uma interação **independente** das outras (flauta, sopa): aceita **qualquer ordem** e combinações sem gerar uma imagem por combinação | personagens se **tocam ou interagem fisicamente** (escudo na mão, lança no punho, abraço): recortes separados não casam com a pose |
     | se repete em várias cenas (o mesmo Sancho, o mesmo Rocinante) | a luz, sombra ou atmosfera da cena inteira muda |
   - **Regras de integração das camadas** (para não parecer "colado"):
     1. Mesma **direção de luz**, paleta e espessura de traço do cenário. Gere a camada usando o cenário como imagem de referência.
     2. **Sombra de contato pintada no próprio sprite** (uma mancha suave sob os pés/cascos), para o personagem "pisar" no chão.
     3. Mesma **escala e perspectiva**: posicione e dimensione em `%` do quadro 16:9, ancorando pela base (pés), e confira nas duas orientações.
     4. Recorte limpo, **sem halo branco** nas bordas. Se o Nano-Banana entregar fundo branco, faça o recorte antes de versionar.
     5. Cada variação de pose (pastor parado × tocando) é um sprite próprio com **o mesmo enquadramento e tamanho de tela**, para trocar sem "pular".
   - **Motor de camadas implementado** (§2.5): `cena.camadas` com posição em % (`x`, `y` = base, `w`), visibilidade pelo estado (`item`: aparece depois que o item é usado; `ate`: some quando o item é usado), animação contínua (`anim`: `balanco`, `flutuar`, `girar`, `pulsar`, `martelar`) e efeitos de um toque (`efeito`: `cambalhota`, `pulo`, `estouro`, `atravessar`). Véus sem arte (ex.: a escuridão da noite) usam `fundo` com um gradiente CSS. Todas as partes de Dom Quixote já usam camadas (na Parte 1, as pás dos moinhos e a pousada).
3. **Mecânica Progressiva (Páginas 3, 4 e 5)**:
   - **Página 3 (`?page=2`, Capítulo 2 - A Armadura do Bisavô)**: Cada clique ou drop de um item da bandeja (`ARMADURA`, `BACIA`, `ESCUDO`, `LANÇA`) revela uma nova ilustração do personagem se vestindo progressivamente (`p2-real-stage-1.webp` a `p2-real-stage-4.webp`).
   - **Página 4 (`?page=3`, Capítulo 3 - O Cuidado com Rocinante)**: Cada clique ou drop de carinho (`MAÇÃ`, `CENOURA`, `ESCOVA`) revela uma nova ilustração do cavalo se alimentando alegremente, ganhando energia e com as crinas penteadas com esmero (`p3-real-stage-1.webp` a `p3-real-stage-3.webp`).
   - **Página 5 (`?page=4`, Capítulo 4 - O Acolhimento na Pousada)**: Os botões de `TROMBETA` e `SOPA` mostram, em camadas independentes e em qualquer ordem, o pastor tocando flauta com os porquinhos dançando e o estalajadeiro servindo a sopa (`camadas/p4-*.webp`; as antigas ilustrações inteiras `p4-real-flauta`/`p4-real-sopa` foram aposentadas).
   - **Regra das ilustrações cumulativas**: quando cada etapa **contém** as anteriores (a etapa 2 já mostra o peitoral da etapa 1), os itens **precisam seguir uma ordem fixa**, a mesma do texto, declarada em `cena.cartoes.ordem` (tipo `progressivo`). O próximo item brilha (`.card-next`), os seguintes ficam esmaecidos (`.card-waiting`) e um toque fora de ordem só dá uma dica gentil (som `hint` + balanço do cartão certo), **sem trocar a cena**. Nunca escolha a etapa pela *quantidade* de itens usados: esse foi o bug "toco na bacia e ele veste o peitoral". Se a interação precisar aceitar qualquer ordem, use **camadas independentes** por item (ver acima) ou ilustrações independentes por item (não cumulativas).
   - Usar um item com a Lente da Imaginação ativa volta para a Lente da Realidade (vestir e cuidar acontecem no mundo real).
   - **Tempo de Contemplação do Leitor**: É terminantemente proibido forçar auto-toggle, transições automáticas precipitadas ou piscamentos relâmpagos para a imaginação. O leitor infantil deve contemplar a cena real concluída pelo tempo que desejar. O botão da Lente da Imaginação apenas pulsa suavemente para convidar a criança à transformação deliberada.

## 4.3 Estrutura de Ativos (sem duplicatas) e Banco de Referências
```text
classicos-vivos/
├── assets/                              # Compartilhado por todos os livros
│   ├── js/  livro.js                    # O MOTOR dos livros (editado à mão)
│   ├── js/  texto.js                    # frases, HTML e texto falado (motor + exportação)
│   ├── js/  acervo.js                   # obras em produção (fila/rascunho): teasers da estante e lista para adultos
│   ├── js/  i18n-site.js, sobre.js      # idiomas e interações da estante (index); traduções e abas de sobre.html
│   ├── css/ livro.css                   # estilo dos livros (editado à mão)
│   ├── css/  tailwind.css · fonts.css · icons.css
│   ├── fonts/                           # woff2 locais
│   └── icones/                          # ícones do app (PWA)
├── tools/                               # scripts de build (fontes, ícones, Tailwind, WebP, service worker)
├── docs/                                # documentação: mapa completo em docs/GOVERNANCA.md
├── backend/                             # estrelas, sugestões e Issues (Vercel + Supabase), ver §2.10
├── index.html                           # Biblioteca das crianças (estante de livros, quase sem texto)
├── sobre.html                           # Detalhes para adultos (proposta, acervo, uso no tablet, licença)
├── sw.js · manifest.webmanifest
└── dom-quixote/                         # robin-hood/ segue o mesmo desenho
    ├── parte-1.html … parte-N.html      # só conteúdo (window.LIVRO), ver §2.5; rascunhos com `rascunho: true`
    ├── audio/                           # narração gravada: vozes.js, <voz>/parte-N/<id>.mp3, palavras/
    ├── traducoes/                       # parte-N.<idioma>.js (en, fr, es), ver §2.8
    ├── imagens/                         # FONTE ÚNICA do que o livro carrega (cenas pN-*.webp)
    │   ├── parte-2/ … parte-8/          # cenas de cada parte (a Parte 1 fica na raiz de imagens/)
    │   │   └── camadas/                 # sprites com alfa daquela parte (WebP)
    │   ├── camadas/                     # sprites com alfa da Parte 1
    │   └── objetos/                     # ícones SVG das bandejas
    └── biblioteca/
        ├── CATALOGO.md
        └── referencias/                 # NÃO carregado pelo livro: contexto para o Nano-Banana
            ├── personagens/             # Sprites com canal alfa (Alonso simples, armadurado, dourado, etc.)
            ├── cenarios/                # Cenários vazios 16:9 (sótão, etc.)
            └── itens/                   # Adereços isolados (bacia, escudo, cocho...)
```
- **Nunca copie** uma ilustração de `imagens/` para `biblioteca/`. Cenas finalizadas já servem de referência: aponte o caminho original.
- Ilustração nova: salve o PNG/JPG em `imagens/`, rode `npm run build:images` (converte para WebP e apaga o original) e depois `npm run build:sw`.
- **Uso como Contexto**: Ao solicitar novas cenas ao Nano-Banana, os caminhos desses ativos de referência devem ser informados no prompt para que a IA mantenha total continuidade de design, proporção, tons de pele e vestimentas ao longo de toda a coleção.

## 4.4 Coerência Mitológica e Literária dos Monstros e Transformações
- **Proibição de Monstros Estilo Alien / Cartoon Genérico**: As transformações imaginárias devem respeitar a atmosfera clássica da literatura de Cervantes.
- *Caso dos Moinhos (Página 8 / `?page=7` / Capítulo 7)*: Os gigantes não podem ser aliens ou "blobs" coloridos sem nexo. Devem ser titãs mitológicos de pedra, terra e musgo cujos braços giratórios são as próprias vigas dos moinhos girando no vendaval, com Dom Quixote investindo heroicamente de lança em punho e Sancho Pança abismado sobre o burrico.
