# Caderno — Robin Hood, Parte 2: A Flecha de Ouro e o Resgate na Torre

Arquivo: `robin-hood/parte-2.html` (**publicada** em 2026-11-27) · Trecho de referência: Howard Pyle (1883), caps. 3–4 (adaptados com Clara Escarlate e investigação por pistas) · Nossos capítulos: **12–26 (capa + 15 capítulos = 16 páginas)**; os Caps. 17 (desempate) e 18 (a flecha nas nuvens) entraram em 2026-11-28, e os seguintes andaram
Plano: [`../PLANO-ROBIN-HOOD.md`](../PLANO-ROBIN-HOOD.md) · Receita: [`../receitas/ROBIN-HOOD.md`](../receitas/ROBIN-HOOD.md) · Diretrizes: [`../DIRETRIZES_ROBIN_HOOD.md`](../DIRETRIZES_ROBIN_HOOD.md) · Pesquisa: [`../pesquisa/ROBIN-HOOD.md`](../pesquisa/ROBIN-HOOD.md) · Parte anterior: [`robin-hood-parte-1.md`](robin-hood-parte-1.md)

> ✅ **Parte publicada.** O que ela tem hoje (texto, narração, idiomas) está na tabela da [`RETOMADA.md`](../RETOMADA.md) §1. As fases e situações abaixo registram cada momento da produção.

| Fase | Situação | Data | Commit/PR | Gasto |
| :--- | :--- | :--- | :--- | :--- |
| 0 Concepção, elenco diverso e escaleta (com `@diversidade-compliance`) | ✅ aprovada pelo humano | 2026-11-26 | — | US$ 0,00 |
| 1 Adaptação e texto (`@escritor-hydrogen` → `@revisor-opus` → `@diversidade-compliance`) | ✅ **100% concluído e lapidado** (Capa + Caps. 12–24, com comédia e ajustes de diversidade) | 2026-11-27 | `main` | US$ 0,00 |
| 2 Interações e visual (Opção C — Diorama de Papel + `@diretor-animacao`) | ✅ concluído (3 atividades progressivas + 6 páginas animadas / 2 sprites) | 2026-11-27 | `main` | US$ 0,00 |
| 3 Revisão humana 🛑 | 🟡 **pronto para revisão do humano (texto + 24 WebPs + animações)** | 2026-11-27 | `main` | — |
| 4 Ilustrações e animações integradas | ✅ **100% concluído (24 cenas/etapas WebP + 2 sprites animados)** | 2026-11-27 | `main` | US$ 0,6901 |
| 5 Revisão final em família 🛑 | ⬜ | | | — |
| Publicação (estante principal, PT) | ✅ **publicada na prateleira principal** (`index.html`, link P1→P2) | 2026-11-27 | `0f794fb` | — |
| 6 Narração (pt) — P1 e P2 | ✅ **14/14 págs. + 39/39 palavras + falas gravadas (0 rajadas, `vozes.js` ativo)** · escuta em `qa-robin-hood-parte-2.md` | 2026-11-27 | `main` | US$ 0,18 |
| Revisões do autor #80 e #81 (empate + Cap. 17 novo, sincronia com a narração) | ✅ texto, arte (panorâmica 4:1), animação e motor (`narracaoAcoes`); 🛑 **a Parte 2 inteira precisa ser regravada** (§4.5) | 2026-11-28 | branch do subagente | US$ 0,2062 (arte) |
| O triunfo de Robin (Cap. 17 reescrito: segredo do Xerife, trapaça e barreira; Cap. 18 novo: a flecha que foi às nuvens) | 🟡 texto final, atividade e mapa de ações/narração no §5; animação com o artista; integração com o coordenador | 2026-11-28 | branch do escritor | US$ 0,00 |
| A fuga no meio da festa (Cap. 19 reescrito, gravura dupla p8-festa → p8-fuga com animação conduzida pela narração) | ✅ texto, arte (API autorizada pelo humano), animação; 🛑 regravar as págs. 3 e 8 junto com a P2 inteira | 2026-11-28 | `main` | US$ 0,1396 (arte) |

---

## 1. Escaleta aprovada (Capa + 14 capítulos, caps. 12–25; atualizada em 2026-11-28)

| Pág. | Cap. | Título provisório | O que acontece | Atividade / Destaque |
| :--- | :--- | :--- | :--- | :--- |
| 0 | — | **Capa** — *Parte 2: A Flecha de Ouro e o Resgate na Torre* | Apresentação calorosa sem spoilers | — |
| 1 | 12 | **O Cartaz da Flecha de Ouro** *(Ponte com a P1)* | No Grande Carvalho, o bando conhecido (Robin, Mariana, João Pequeno, Grilo e Mestre Tomé) discute o cartaz da Flecha de Ouro; decidem ir para transformar o ouro em comida e cobertores, mas Robin precisa de um disfarce sem nada de verde — Mariana lembra da amiga Clara | Ponte natural com P1 |
| 2 | 13 | **A Oficina das Cores** | Introdução com respiro de **Clara Escarlate** (*mulher branca*, tintureira/costureira de Nortigão), sua oficina vibrante, seu senso de justiça e amizade com Mariana | Estreia orgânica de Clara |
| 3 | 14 | **Um Viajante Sem Nada de Verde** | Clara ajuda Robin a montar um disfarce de viajante/artesão (chapéu largo, manto marrom, barba de lã — sem caricatura de mendigo nem deficiência) | **Atividade 1** (`pedido` + gravuras progressivas) |
| 4 | 15 | **A Praça das Bandeiras** | Feira e plateia plurais em Nortigão (mulheres arqueiras na fila, feirantes diversas); o Xerife exibe a Flecha de Ouro e vigia qualquer pano verde | Cuidado de diversidade na multidão |
| 5 | 16 | **A Flecha que Partiu a Flecha** | Disputa no alvo: o capitão acerta o meio, a flecha de Robin parte a dele ao meio (**empate**: uma flecha dentro da outra); o juiz anuncia o desempate de mais longe | Clímax do torneio (1); flecha disparada pela narração no "ZUP!" |
| 6 | 17 | **O Desempate de Mais Longe** *(novo, Issues #80 e #81)* | O alvo vai para o fim da praça; o capitão acerta pertinho; o Xerife: "Daquela distância, é impossível fazer melhor!"; Robin acerta o centro e recebe a Flecha de Ouro; a aba do chapéu sobe e um guarda arregala os olhos | **Atividade** (`ordem`: PUXA, MIRA, SOLTA) + panorâmica com câmera que acompanha a flecha |
| 8 | 19 | **Chuva de Fitas Escarlates** · *Sumiu no Meio da Festa!* | Um guarda reconhece Robin e grita o nome dele, e o povo, que já tinha ido à loucura com o tiro às nuvens, vai ao delírio com o arqueiro de Xervedo; o bando joga as fitas vermelhas, o povo acha que é festa e dança com elas, Grilo assopra a farinha no Xerife, e Robin troca de chapéu com um feirante e some dançando no meio do povo (§6) | Fuga em equipe; gravura dupla conduzida pela narração |
| 8 | 19 | **A Cor que Entregou a Oficina** | Na praça, o Xerife pisa furioso nas fitas vermelho-escarlate — só existe uma tintureira em Nortigão que faz aquela cor! Ele manda prender Clara em segredo numa torre afastada | Causalidade lógica |
| 9 | 20 | **A Oficina Vazia** | Mariana e Grilo voltam à oficina e a encontram revirada, com um tacho de tinta tombado e vizinhos assustados sem saber para onde os guardas levaram Clara | Início do mistério |
| 10 | 21 | **Os Sinais no Caminho** | Mariana e Grilo usam o **olhar de perito** para investigar o que aconteceu e o paradeiro de Clara (pegadas com tinta vermelha, fios escarlates deixados de propósito por Clara até a Torre Velha) | **Atividade 2** (`ordem` + gravuras progressivas) |
| 11 | 22 | **O Lenço na Janela Alta** | Ao entardecer, o bando chega perto da Torre Velha; **Clara** (ativa!) já observou a troca de guarda e sinaliza da fresta com um retalho escarlate mostrando por onde lançar a corda | Clara proativa |
| 12 | 23 | **Corda, Vento e Liberdade** | Resgate noturno silencioso na Torre Velha com João Pequeno, Robin, Mariana, Grilo e Clara atuando juntos, sem violência | **Atividade 3** (`pedido` + gravuras progressivas) |
| 13 | 24 | **O Ouro que Virou Cobertor** | O prêmio da Flecha de Ouro vira pães, mantimentos e cobertores entregues às famílias da vila; celebração coletiva | Recompensa concreta |
| 14 | 25 | **Verde com Lenço Escarlate** | **Clara Escarlate** veste o verde da floresta com seu lenço vermelho-escarlate e entra oficialmente para o bando. Gancho para a **Parte 3**: o Xerife tenta controlar a feira de comida e Robin tem a ideia de virar açougueiro por um dia | Gancho P2 → P3 |

---

## 2. Cuidados de Diversidade e Compliance (definidos com `@diversidade-compliance`)
1. **Multidão e competidores plurais** na praça do torneio (mulheres arqueiras, feirantes e plateia diversas em raça, gênero e idade).
2. **Sem "Donzela na Torre" nem "Salvador Branco"**: Clara age ativamente deixando rastros intencionais e observando a troca de guarda; Mariana e Grilo lideram a investigação das pistas.
3. **Disfarce sem caricatura**: Robin se disfarça de viajante/artesão comum (nada de fingir deficiência nem ridicularizar pobreza).
4. **Figuras femininas cotidianas** presentes naturalmente em Nortigão (feirantes, arqueiras, vizinhas).
5. **Linguagem limpa e zero rotulagem racial assimétrica** no texto; vilões sem piada baseada em corpo/aparência.

---

## 3. Notas de produção (2026-11-26 — produção noturna contínua)
- **Texto**:
  - **Capa + Caps. 12–24 (14/14 páginas)**: ✅ **100% lapidados pelo `@revisor-opus` (`Claude Opus 5.5`)** na retomada automática das 04:05 BRT de 2026-11-27, incorporando todos os ajustes de diversidade de `#55` (zero associação com sangue no Cap. 19, inclusão de famílias inteiras no Cap. 23, continuidade do lenço curtinho de Clara nos Caps. 21–24) e elementos de comédia leve em toda a obra.
- **Animações (`@diretor-animacao`, `Gemini 4 Neon`)**:
  - **Correção (2026-11-27, relato do humano no tablet: só as flâmulas mexiam)**: os véus pintados em CSS (`fundo: 'transparent'`) recebem do `livro.js` um `background` inline, que apagava o gradiente do brilho da capa (`c-brilho-p0`) e da farinha (`c-farinha-p6`) em qualquer aparelho; e os raios/poeira do sol (Caps. 12 e 24) dependiam de `mix-blend-mode: screen` sobre cena clara, com partículas de 3 px, invisíveis no tablet. Agora todo efeito pintado mora em `::before`/`::after`, sem blend, mais forte e com partículas maiores.
  - Vapor/bolhas do tacho no Cap. 13 **removidos** (feedback humano: parecia tinta fervendo).
  - Livro fechado com **6 páginas animadas em 14** (Capa, Caps. 12, 15, 17, 21 e 24) e apenas **2 sprites recortados** (`p4-flamula.webp` pronto + `p11-lenco.webp`, antes `p10-lenco`).
- **Ilustrações (100% concluídas — 24 cenas/etapas WebP + 2 sprites animados)**:
  - **Gerador nativo (`US$ 0,00`)**: `p1-real`, `p2-real`, `p3-real`, `p4-real`, `camadas/p4-flamula`.
  - **API paga Batch autorizada (`tools/arte/robin-hood-parte-2.mjs`, lote `batches/jz3e2knf0cdcakd91kf8cqty9yhja4mbvqns`, 20/20 aceitas, `US$ 0,6901` registrados em `docs/arte/gastos.csv`)**: `p0-real`, retoques `p3-stage-1..3`, `p5-real`, `p6-real`, `p7-real`, `p8-real`, `p9-real`, `p9-stage-1..3`, `p10-real`, `camadas/p10-lenco`, `p11-real`, `p11-stage-1..3`, `p12-real`, `p13-real` (nomes da época; desde 2026-11-28 as págs. 6 a 13 são 7 a 14, §4.4).
  - Recorte de `p10-lenco` (removida cornija superior, 0 pixels magenta/halo) e calibração de coordenadas (`c-brilho-p0`, `c-farinha-p7`, `c-lenco-p11`, `c-sol-p14` (nomes de 2026-11-28; eram p6, p10 e p13)) concluídos pelo `@diretor-animacao`.

---

## 4. Revisões do autor: Issues #80 e #81 (2026-11-28) — o empate e o desempate de mais longe

**Pedido** (`revisao-autor`, pág. índice 5, Cap. 16): (#80.1) Robin empatou com o guarda, não ganhou: um capítulo extra para o desempate, de mais longe; o guarda atira primeiro e acerta bem perto, o Xerife diz que daquela distância é impossível fazer melhor, e Robin acerta o meio. (#80.2) A animação deveria disparar sincronizada com a narração. (#80.3) A narração da página ficou quase toda na voz de Robin. (#81) O capítulo novo numa imagem ainda mais comprida na horizontal, com a flecha viajando por um bom tempo (API paga autorizada só para essa arte, ou colagem panorâmica).

### 4.1 Texto
- **Cap. 16 (pág. 5), título e texto originais** (correção do humano, 2026-11-28: "tem empate mais claro do que uma flecha abrindo a outra no meio?"): a flecha de Robin continua **partindo a do capitão ao meio**, e essa é a imagem do empate. Só o último parágrafo mudou: o final antigo (Flecha de Ouro, reverência, chapéu) foi para o Cap. 17, e no lugar dele o juiz olha o alvo ("Uma flecha dentro da outra, as duas bem no meio!") e anuncia o empate e o desempate de mais longe; os guardas levam o alvo até o fim da praça. Palavras-chave e animação (o CRAC em V) como antes; só o disparo pela narração (`narracaoAcoes`, no "ZUP!") foi acrescentado. **Lição**: num ajuste pedido, mude só o que o pedido exige; o que já funciona fica.
- **Cap. 17 novo (pág. 6) → "O Desempate de Mais Longe" / "Impossível Fazer Melhor?"**: o alvo fincado no fim da praça ("a bolinha dourada do meio parecia um botãozinho de camisa"); o capitão molha o dedo para sentir o VENTO e acerta "a um dedinho só" do meio; o Xerife: "— Daquela distância, é impossível fazer melhor!"; Grilo, no meio do povo, cochicha o segredo dos arqueiros de Xervedo, "— Puxa, mira, solta!"; ZUP!, a flecha passa por cima dos chapéus, das barracas e das bandeiras, "e foi, e foi, e foi… TUC!", no CENTRO. O 4º parágrafo é o **final antigo do Cap. 16** (Flecha de Ouro, reverência, aba do chapéu, guarda que arregala os olhos), que costura direto com o começo do Cap. 18 ("O guarda apontou para o rosto debaixo do chapéu e berrou…"). Palavras-chave: **DISTÂNCIA**, **VENTO**, **CENTRO** (nenhuma usada antes em P1 e P2).
- **Atividade (§3.3)**: `ordem` com PUXA, MIRA, SOLTA, os três com o mesmo emoji 🏹 (só acerta quem lê), na ordem em que Grilo cochicha. Cada acerto muda a cena: PUXA estica a corda (a flecha recua no arco), MIRA aproxima a câmera do olho de Robin, SOLTA dispara a flecha (a viagem inteira). Nasce da história (a criança ajuda Robin a lembrar o segredo, como na assinatura da carta de Dom Quixote) e não tem placar.
- A Parte 2 tem agora **15 páginas** (capa + Caps. 12–25). A Parte 3 começa no Cap. 26.

### 4.2 Arte (API paga, autorizada na Issue #81, teto US$ 0,60)
- Lista: `tools/arte/robin-hood-parte-2-desempate.mjs` (estilo C da P2 sem o "16:9"; fichas `ROBIN_DISF` e `XERIFE`; refs `p5-real`, `p4-real`/`p5-panoramico`, `p3-stage-3`).
- **Rodada 1** (2 pedidos 4:1, 2K, Batch): o modelo aceitou o **4:1** e entregou 4128 × 1024. A "a" saiu com céu creme e o capitão no meio da fila; a **"b"** foi a escolhida (céu azul com nuvens de papel como a p5, praça bem aberta com o poço, plateia diversa olhando para a direita, alvo vazio lá no fim), mas com uma flecha pintada no arco de Robin e um retalho solto de pedras no chão. US$ 0,1037.
- **Rodada 2** (2 edições da "b", ARTE-PELA-API §4.3 item 3: "Repaint EXACTLY… Only TWO changes"): a **"b2"** veio certa (arco sem flecha, chão liso, tudo o mais igual); a "b3" veio com personagens fantasmas. US$ 0,1025.
- **Sem colagem.** Aceita: `robin-hood/imagens/parte-2/p6-panorama.webp` (4128 × 1024, 182 KB; `otimizar-imagens.py` agora limita a altura das panorâmicas, não a largura). **Total: US$ 0,2062** (`docs/arte/gastos.csv`).
- Crivo: Robin de chapéu marrom, barba de lã e manto marrom, sem verde; o capitão de armadura cinza e pluma vermelha; o Xerife de roxo com a Flecha de Ouro; alvo bem distante e vazio; praça e torneio de Nortigão no traço de papel recortado. Ponto para o autor olhar: o **juiz** é um rapazinho de túnica marrom parado ao lado do alvo (o modelo o fez jovem); as flechas cravadas são desenhadas como "toquinhos" vistos de frente para nunca passarem por cima dele.
- Medidas (pixels da imagem): centro do alvo (3915, 620); acerto do capitão (3905, 578); ponta da flecha no arco de Robin (690, 532); arco do capitão (1310, 505).

### 4.3 Animação e sincronia com a narração
- **Pág. 5**: a mesma câmera panorâmica de antes (`rh2-p5-palco`); a flecha de Robin agora crava 9 px acima da do capitão, as duas tremem juntas e o brilho dourado "TOC!" aparece entre elas (legenda "TOC! Coladinha na Flecha do Capitão: Empate!").
- **Pág. 6** (`RH2P6`, no começo do script da página): o "mundo" (imagem + SVG) tem o tamanho da panorâmica e é deslocado/escalado por JS; câmera `{ cx, cy, z }` presa às bordas, `ResizeObserver` para retrato/paisagem. Flecha do capitão: 3,4 s, a câmera acompanha, mostra o acerto e volta para a fila dos arqueiros (onde o Xerife fala). Flecha de Robin: **5,6 s**, sobe num arco por cima da praça, encolhe com a distância, rastro de vento, e no fim a câmera fecha no alvo (zoom 1,9) com tremor, brilho, faíscas e fanfarra. Repetir: a câmera volta para Robin e ele atira de novo. 🔄 Recomeçar (`aoReiniciar`) devolve tudo. `prefers-reduced-motion`: sem viagem (flecha cravada e corte seco para o alvo).
- **Narração** (`narracaoAcoes`, motor): pág. 5 no "ZUP!" (§3); pág. 6 no "fiuuu!" do capitão (§2) e no "ZUP!" de Robin (§3). Durante a leitura os cartões esperam ("🎧 Ouvindo a história…"); depois, a criança pode atirar de novo. Na voz do aparelho, o voo de 5,6 s termina perto do "TUC!" (a frase do meio leva ~6 s).

### 4.4 Renumeração (inserir uma página desloca tudo)
- Capítulos 17–24 → 18–25; páginas 6–13 → 7–14.
- Imagens (de trás para a frente): `p13-real`→`p14-real`, `p12-real`→`p13-real`, `p11-real`/`p11-stage-1..3`→`p12-*`, `p10-real`→`p11-real`, `p9-real`/`p9-stage-1..3`→`p10-*`, `p8-real`→`p9-real`, `p7-real`→`p8-real`, `p6-real`→`p7-real`, `camadas/p10-lenco`→`camadas/p11-lenco`; camadas CSS `c-farinha-p6`→`p7`, `c-lenco-p10`→`p11`, `c-sol-p13`→`p14`; `narracaoEtapas` `p9-s*`→`p10-s*` e `p11-s*`→`p12-s*`; destinos de `tools/arte/robin-hood-parte-2.mjs`.
- Narração: `p13.mp3`→`p14.mp3` … `p8.mp3`→`p9.mp3`, `p6.mp3`→`p7.mp3` (a antiga pág. 7 já estava sem áudio desde a Issue #82); `p5.mp3` apagado. `paginas.json`: chaves, `arquivo` e ids das frases deslocados; `p5` fora (e não há `p6`). `roteiro.json`: chaves deslocadas, falas da pág. 5 retiradas, pág. 6 com o Xerife (`p6-s9`) e o Grilo (`p6-s11`).

### 4.5 🛑 Pendências
- **Regravar a Parte 2 inteira** (com autorização da API): as págs. 5 e 6 estão na voz do aparelho; as 7 a 14 tocam a gravação certa, mas o título falado diz o capítulo **antigo** (a pág. 7 diz "Capítulo 17"…), e há fins de página cortados pelo gate antigo (`TODO-NARRACAO.md` §10). O `conferir-narracao` mostra 5/15 páginas em dia e 4 palavras novas (EMPATE, DISTÂNCIA, VENTO, CENTRO) sem gravação: é o esperado. Na regravação, passar "Cof, cof, cof!" (`p7-s11`) e "Atchinf!" (`p12-s4`) para a narradora (`TODO-NARRACAO.md` §11). Falas novas das atividades (comando da pág. 6, PUXA/MIRA/SOLTA) também saem na voz do aparelho.
- O autor confere no tablet: o empate, a viagem da flecha, o tempo do disparo na narração e o juiz ao lado do alvo.

---

## 5. O triunfo de Robin: a barreira e a flecha que foi às nuvens (2026-11-28)

**Pedido do humano** (combinado com o coordenador no mesmo dia, depois do §4): o triunfo de Robin na disputa pela Flecha de Ouro é um dos pontos altos da saga. É aqui que ele se consagra como arqueiro extraordinário, para o leitor e para a vila, e o texto e a animação têm de impressionar. O desempate passa a ocupar **duas páginas**:
- **Cap. 17 (pág. 6), reescrito**: o alvo bem longe (como já estava); o **segredo do Xerife** (a Flecha de Ouro é **do rei**, emprestada sem avisar, e ele pode até deixar de ser xerife se ela se perder), que resolve **trapacear**; o tiro do capitão **no amarelo**, perto mas não no meio exato; na vez de Robin, uma **barreira bem alta** no meio da praça, com uma desculpa esfarrapada. Termina em suspense: Robin olha para o céu.
- **Cap. 18 (pág. 7), novo**: Robin mira **para o céu**; a flecha sobe entre as nuvens, perto do sol, desce por cima da barreira e crava **no meio do alvo**; espanto geral; o Xerife entrega a Flecha de Ouro a contragosto; e o final que fechava o Cap. 17 (reverência, aba do chapéu, guarda que arregala os olhos), que emenda com "O guarda apontou para o rosto debaixo do chapéu e berrou…".
- Os capítulos seguintes andam um número (Chuva de Fitas Escarlates vira o 19…), e as páginas 7–14 viram 8–15. A Parte 2 passa a ter **16 páginas** (capa + Caps. 12–26), e a Parte 3 começa no Cap. 27. A escaleta do §1, o cabeçalho deste caderno e a renumeração de imagens e narração ficam com a integração do coordenador.
- Arco que nasce daqui: a **Flecha do Rei** e o valor da prova ([`PLANO-ROBIN-HOOD.md`](../PLANO-ROBIN-HOOD.md) §3.1).

### 5.1 Texto final

**Pág. 6 · `🏹 Capítulo 17 • O Desempate de Mais Longe` · "Uma Trapaça no Meio da Praça"** (sem atividade)

> Lá no fim da praça, os guardas fincaram o alvo no chão. Era tão longe que a bolinha amarela do meio parecia um botãozinho de camisa! Que {{DISTÂNCIA|DIS • TÂN • CI • A|📏}}! As crianças subiram nos ombros dos pais para enxergar, e as bandeirinhas dançavam lá no alto.
>
> No palanque, o Xerife roía as unhas. O campeonato era uma armadilha para pegar Robin Hood, e nada de aparecer roupa verde! E tinha mais: a Flecha de Ouro nem era dele. Era do Rei Ricardo! O Xerife tinha pegado a flecha emprestada no palácio, sem avisar ninguém. Se ela se perdesse, o rei ia ficar uma fera, e ele podia até deixar de ser xerife. Por isso, resolveu fazer uma {{TRAPAÇA|TRA • PA • ÇA|🤥}}, que é roubar no jogo. Aquele viajante de barba fofa não ia ganhar de jeito nenhum!
>
> O capitão atirou primeiro. Molhou a ponta do dedo e ergueu no ar, para sentir o vento. Puxou a corda e soltou: fiuuu! A flecha atravessou a praça inteira e cravou na beiradinha do amarelo, a um dedinho do meio. O Xerife bateu palmas lá de cima: — Daquela distância, é impossível fazer melhor!
>
> Chegou a vez do viajante. Mas o Xerife, só para garantir, ergueu a mão: — Esperem! O sol está forte demais. O coitadinho do alvo precisa de uma sombrinha! Os guardas vieram bufando com uma {{BARREIRA|BAR • REI • RA|🚧}} de tábuas, mais alta que João Pequeno. BUM! Fincaram a barreira no meio da praça, e o alvo sumiu atrás dela. O povo cochichou: que desculpa mais esfarrapada! Robin olhou para a barreira. Depois, bem devagarinho, olhou para o céu.

**Pág. 7 · `☁️ Capítulo 18 • A Flecha que Foi às Nuvens` · "Mais Alto que a Barreira"** (`corCapitulo: 'text-amber-700'`)
`comandoAtividade`: *Ajude Robin a fazer o tiro por cima da barreira! Toque nas palavras na mesma ordem em que Robin fez. Cuidado: tem um cartão querendo enganar você!*

> Robin sorriu debaixo da barba de lã. Puxou a corda até a orelha, bem devagar. Mas, em vez de mirar no alvo, mirou no {{CÉU|CÉU|🌤️}}! O Xerife deu uma risadinha lá do palanque: — Esse viajante ficou maluco! Vai acertar uma nuvem? Robin nem ligou. Esperou o vento acalmar, prendeu o ar e soltou a corda.
>
> ZUP! A flecha subiu, subiu, subiu… Passou das bandeiras, passou dos telhados e entrou numa {{NUVEM|NU • VEM|☁️}} branquinha, pertinho do sol. Cadê a flecha? De repente, lá vinha ela, brilhando! Desceu, desceu, desceu, passou por cima da barreira e… TUC! Cravou bem no {{CENTRO|CEN • TRO|🎯}} do alvo, no meio do meio!
>
> Primeiro, foi um silêncio de boca aberta. Depois, uma gritaria de alegria! O povo pulava e jogava chapéus para o alto. O juiz espiou atrás da barreira e rufou o tambor: — Bem no meio! O viajante é o campeão! Já o Xerife suava frio. A flecha do rei! Mas, com a praça inteira olhando, não tinha jeito.
>
> Com cara de quem chupou limão, o Xerife desceu do palanque e estendeu a Flecha de Ouro ao viajante. E segurou firme na ponta, sem querer largar! Robin deu um puxãozinho, e plim: a flecha era dele. Então ele fez uma reverência exagerada, quase varrendo o chão com a barba. Só que, ao se abaixar, a aba do chapéu subiu um tiquinho. E um guarda, ali perto, arregalou os olhos!

**O que ficou do texto anterior e o que mudou** (lição do §4.1: mudar só o que o pedido exige):
- Ficaram, palavra por palavra: o 1º parágrafo do Cap. 17 (só "bolinha **dourada**" virou "**amarela**", porque o meio do alvo na arte é amarelo e o texto agora diz que o capitão acertou "no amarelo"); o capitão que molha o dedo para sentir o vento e o "fiuuu!"; a fala do Xerife "Daquela distância, é impossível fazer melhor!"; o "ZUP!", o "TUC!" e o CENTRO; e o final (cara de quem chupou limão, reverência, aba do chapéu, guarda), que passou para o fim do Cap. 18.
- Saiu o cochicho de Grilo ("Puxa, mira, solta!"): a façanha agora é a ideia do próprio Robin de mirar no céu, e quem ajuda na ordem é a criança (§5.2).
- Palavras-chave: Cap. 17 **DISTÂNCIA**, **TRAPAÇA**, **BARREIRA**; Cap. 18 **CÉU**, **NUVEM**, **CENTRO**. TRAPAÇA, BARREIRA, CÉU e NUVEM são novas em P1 e P2. **VENTO** deixou de ser palavra-chave (o vento continua no texto), sem perda: ainda não tinha gravação.
- Humor e proteção da infância: a trapaça é cômica (a "sombrinha" para o alvo não ficar torrado; o "só para garantir" logo depois de dizer que era impossível fazer melhor) e é desmascarada pela própria façanha, diante da praça inteira. Ninguém se machuca: o Xerife sua frio e entrega o prêmio de má vontade, num cabo de guerra de um puxãozinho só. A ironia do "Vai acertar uma nuvem?" se paga na frase seguinte.
- Voz da narração (`TODO-NARRACAO.md` §11): falas de personagem só em frases inteiras (Xerife: "Daquela distância…", "Esperem! O sol está forte demais. O coitadinho do alvo precisa de uma sombrinha!", "Esse viajante ficou maluco! Vai acertar uma nuvem?"; juiz: "Bem no meio! O viajante é o campeão!"). O cochicho do povo ("que desculpa mais esfarrapada!") e o pensamento do Xerife ("A flecha do rei! E agora?") ficam com a narradora, sem travessão.
- Continuidade: o Cap. 16 termina com os guardas levando o alvo para o fim da praça (o Cap. 17 começa ali); o Cap. 19 começa com o guarda que reconhece Robin e o Xerife que "correu para tomar de volta a Flecha de Ouro", o que agora tem um motivo a mais (a flecha é do rei). O "arregalou os olhos" no fim da pág. 7 e no começo da pág. 8 já vinha assim do texto anterior.
- Tamanho: 262 e 231 palavras (as outras páginas da P2 têm de 178 a 224). O Cap. 17 é o mais longo porque carrega o segredo e a trapaça; se o autor achar comprido, o corte mais barato é "As crianças subiram nos ombros dos pais…" (1º parágrafo).

### 5.2 Atividade, ações da animação e narração

- **Cap. 17: sem atividade.** É a página do suspense, e a única "ajuda" possível seria à trapaça do Xerife. A narração conduz a cena; depois, 🔄 Recomeçar devolve tudo.
- **Cap. 18: `ordem` PUXA → MIRA NO CÉU → SOLTA**, todos os cartões com 🏹, mais a **pegadinha MIRA NO ALVO** (fora da `ordem`: só balança, com o som de dica). Nasce da história (a barreira tapa o alvo, e a criança ajuda Robin a fazer o tiro na ordem em que o texto conta) e **só acerta quem lê** (MIRA NO CÉU × MIRA NO ALVO). Reaproveita a mecânica que já era do Cap. 17, agora com sentido novo. Se a pegadinha parecer sobrar na tela depois do acerto, a atividade fica só com os três cartões.
- `faixaVazia`: "O que Robin faz primeiro?"

| Página | Gatilho | Ação do artista | Narração (`narracaoAcoes`) |
| :--- | :--- | :--- | :--- |
| 6 (Cap. 17) | narração | `tiroGuarda` (a flecha do capitão crava na beiradinha do amarelo) | `{ em: { paragrafo: 3, palavra: 'FIUUU' }, acao: 'tiroGuarda' }` |
| 6 (Cap. 17) | narração | `ergueBarreira` (os guardas trazem e fincam a barreira; o "BUM!" vem logo depois) | `{ em: { paragrafo: 4, palavra: 'BARREIRA' }, acao: 'ergueBarreira' }` (a 1ª ocorrência no parágrafo é "uma BARREIRA de tábuas") |
| 7 (Cap. 18) | cartão **PUXA** + narração | `puxar` (opcional) | `{ em: { paragrafo: 1, palavra: 'PUXOU' }, acao: 'puxar', item: 'puxa' }` |
| 7 (Cap. 18) | cartão **MIRA NO CÉU** + narração | `mirarCeu` | `{ em: { paragrafo: 1, palavra: 'CÉU' }, acao: 'mirarCeu', item: 'miraCeu' }` |
| 7 (Cap. 18) | cartão **SOLTA** + narração | `soltarCeu` (a viagem longa: sobe, nuvens e sol, desce por cima da barreira, TUC no meio) | `{ em: { paragrafo: 2, palavra: 'ZUP' }, acao: 'soltarCeu', item: 'solta' }` |
| 7 (Cap. 18) | cartão **MIRA NO ALVO** | nenhuma (pegadinha) | — |

- **Tempo da viagem**: entre o "ZUP!" e o "TUC!" há cerca de 37 palavras (≈ 11 a 13 s na voz da narradora). A viagem de 8 a 10 s do roteiro termina um pouco antes do "TUC!"; vale esticar para ~11 s ou calibrar ouvindo (receita §6.2).
- Hotspots sugeridos (posições a calibrar na câmera da panorâmica): pág. 6, DISTÂNCIA (o chão entre a fila e o alvo), TRAPAÇA (o Xerife no palanque), BARREIRA (a barreira erguida); pág. 7, CÉU (o alto do céu), NUVEM (a nuvem onde a flecha entra), CENTRO (o meio do alvo).

### 5.3 Descrições (alt) e legendas

| Momento | `alt` | `legendaReal` |
| :--- | :--- | :--- |
| Pág. 6, cena inicial | Numa praça de Nortigão bem comprida, Robin disfarçado de viajante de chapéu largo, manto marrom e barba de lã espera na fila dos arqueiros ao lado do capitão dos guardas de armadura cinza, o Xerife de manto roxo rói as unhas no palanque segurando a Flecha de Ouro, e o povo olha para o alvo de palha lá longe, no fim da praça | 🏹 O Desempate de Mais Longe! |
| Pág. 6, `tiroGuarda` | A flecha de penas cinzentas do capitão atravessa a praça inteira e crava na beiradinha do amarelo do alvo, pertinho do meio, enquanto o Xerife bate palmas no palanque | 🎯 Fiuuu! O Capitão Acertou no Amarelo! |
| Pág. 6, `ergueBarreira` | Guardas fincam uma barreira alta de tábuas bem no meio da praça, tapando o alvo inteiro, enquanto o povo cochicha e Robin, de chapéu largo, olha para o céu | 🚧 Uma Sombrinha para o Alvo?! |
| Pág. 7, cena inicial | Na praça de Nortigão, uma barreira alta de tábuas esconde o alvo de palha; Robin, disfarçado de viajante de chapéu largo e barba de lã, segura o arco na fila dos arqueiros, e o Xerife de manto roxo ri no palanque, debaixo de um céu azul com nuvens de papel e o sol | ☁️ Para Onde Robin Vai Mirar? |
| Pág. 7, `puxar` | Robin puxa a corda do arco até a orelha, bem devagar | 🏹 Puxa… |
| Pág. 7, `mirarCeu` | Robin aponta a flecha para o alto, para as nuvens e o sol, e o Xerife ri no palanque | 🌤️ …Mira no Céu… |
| Pág. 7, `soltarCeu` (voo) | A flecha de penas vermelhas sobe entre as nuvens de papel, passa pertinho do sol, desce por cima da barreira e crava bem no meio do alvo | ☁️ …Solta! Lá Vai Ela, Até as Nuvens! |
| Pág. 7, fim (acerto) | A flecha de Robin cravada bem no meio do alvo, atrás da barreira, e a praça em festa, com chapéus voando | 🎯 TUC! Bem no Meio do Meio! |

### 5.4 Arte e animação
- **Estrutura**: a pág. 7 (Cap. 18, "o disparo de Robin") entrou logo depois do Cap. 17; os Caps. 18–25 viraram 19–26 e as págs. 7–14 viraram 8–15. A Parte 2 tem agora **16 páginas** (capa + Caps. 12–26). Renomeado de trás para a frente: `p14-real`→`p15-real` … `p7-real`→`p8-real`, `p12-stage-1..3`→`p13-*`, `p10-stage-1..3`→`p11-*`, `camadas/p11-lenco`→`camadas/p12-lenco`; classes `c-farinha-p7`→`p8`, `c-lenco-p11`→`p12`, `c-sol-p14`→`p15`; `narracaoEtapas` `p10-s*`→`p11-s*` e `p12-s*`→`p13-s*`; narração `p14.mp3`→`p15.mp3` … `p9.mp3`→`p10.mp3`, `p7.mp3`→`p8.mp3` (não há `p9.mp3`: a antiga pág. 8 já não tinha áudio); `paginas.json` (chaves, `arquivo`, ids) e `roteiro.json` (chaves `p7-s*` em diante); destinos de `tools/arte/robin-hood-parte-2.mjs`. As págs. 5, 6 e 7 seguem na voz do aparelho até a regravação.
- **Arte nova** (API de imagens, Batch, autorizada na Issue #81 só para o desempate; lista `tools/arte/robin-hood-parte-2-triunfo.mjs`): 8 imagens em duas rodadas, **US$ 0,2749** (com os US$ 0,2062 de antes, US$ 0,4811 de US$ 0,60; sobram US$ 0,1189).
  - `camadas/p6-barreira.webp`: paliçada de tábuas com remendos de papel e rodinhas; os vãos entre as tábuas foram preenchidos com "tábuas de trás" escuras (ela tem de tapar a mira). Fica ~1,8× mais alta que as pessoas daquela distância ("mais alta que João Pequeno").
  - `camadas/p6-guarda.webp`: guarda de armadura cinza puxando corda, bochechas estufadas; espelhado para o outro lado.
  - `p7-robin-ceu.webp`: edição do trecho x 0–840 da panorâmica (escala 1372 × 1024) com Robin de braço erguido acima do chapéu, mirando para o alto. A 1ª rodada (a, b) ergueu o arco só ~20° (parecia mirar o alvo); a "d" da 2ª rodada ficou certa.
  - `p7-ceu.webp` (sem custo): o céu alto, montado por `tools/arte/montar-ceu.py` a partir da panorâmica.
- **Cap. 17 (pág. 6), módulo `RH2P6`** (sem cartões; a narração conduz):
  - `tiroGuarda` (0,45 s de câmera + 3,4 s de voo): o capitão acerta o **amarelo** em (3903, 606), a um dedinho do centro (3914, 624). Legenda "No Amarelo, Pertinho do Meio!".
  - `ergueBarreira` (0,65 s de câmera + 3,1 s + 2,1 s): a câmera vai ao meio da praça; os dois guardas entram da direita com a barreira deitada nas rodinhas, param, as cordas esticam e a barreira se ergue **como página de livro pop-up** (`rotateX` de 86° a 0° em volta da base, passando um tiquinho e assentando com um quique); quando ela fica de pé, BUM (som sintetizado), poeira, tremor. Depois a câmera enquadra Robin e a barreira e uma **linha pontilhada da mira** sai do arco de Robin rumo ao alvo e para, toc, na barreira, com um "?" (a câmera mostra que ela tapa tudo).
- **Cap. 18 (pág. 7), módulo `RH2P7`**: mundo 4128 × 2600 (o céu em cima, a panorâmica embaixo), barreira de pé e flecha do capitão cravada desde o começo (estado do Cap. 17). Abre num quadro com Robin, a barreira e um pedaço do céu.
  - `puxar` (0,6 s): a corda estica (a flecha recua no arco).
  - `mirarCeu` (0,8 s de câmera + 0,7 s + 1,7 s): close em Robin, a variante dele mirando para o alto aparece (máscara oval), a flecha gira para −45° no arco novo e a câmera sobe para o céu, com Robin embaixo.
  - `soltarCeu` (**~11 s**, voo balístico desde 2026-11-29, veja §5.4.1): a flecha sobe desacelerando pelas bandeiras e telhados, passa entre as nuvens (as da frente passam na frente dela), **atravessa a nuvem branquinha no ápice, ao lado do sol** (some de verdade atrás dela por ~1–2 s, sem parar no ar; a nuvem balança; "Cadê a Flecha?"), sai do outro lado já descendo e **brilhando** (estrela na ponta, rastro dourado, reflexo de lente), desce acelerando com a barreira e o alvo no quadro e crava no centro com zoom ~2, tremor, estouro, faíscas, fanfarra, confete e fitas saindo do alvo e seis chapéus de papel jogados para o alto pela plateia (e devolvidos às cabeças); depois a câmera abre na plateia e no alvo. Assobio sintetizado que sobe e desce com a flecha. Repetir: a flecha volta ao arco e voa de novo.
  - `tucCeu`: o "TUC!" da narração. Disparada pela narração, o voo acerta o passo (só o relógio do voo muda; a parábola é sempre a mesma, e as mudanças de passo são suaves): TUC cedo → acelera (testado: TUC aos ~5 s → crava aos 8,1 s); TUC tarde → a última descida (últimos 1,3 s de voo) fica em câmera lenta até ele e, quando ele chega, crava em ~0,4 s; sem TUC → espera no máximo ~4 s (crava aos ~14 s).
  - Cartões `ordem`: PUXA, MIRA NO CÉU, SOLTA, com a pegadinha MIRA NO ALVO (fora da ordem: só dica).
- **Câmera no retrato**: a cena é sempre 16:9, então o enquadramento é o mesmo da paisagem, só menor (~720 × 405 em 800 × 1280). Decisão: não há câmera própria para o retrato; em vez disso a flecha fica 1,4× maior no céu e o zoom do voo nunca baixa de 0,72, para ela continuar legível.
- **prefers-reduced-motion**: sem viagem. O tiro do capitão já aparece cravado; a barreira já de pé, com a linha da mira desenhada; a mira para o céu troca de pose na hora; o SOLTA corta direto para o alvo com a flecha no centro (sem clarão, confete nem tremor).
- **🔄 Recomeçar** (`aoReiniciar`): pág. 6 volta sem barreira e sem a flecha do capitão; pág. 7 volta com Robin mirando na horizontal, a câmera no começo e a festa apagada (também no meio do voo).
- **5.4.1 O "pisca-pisca" no tablet e o voo em parábola (2026-11-29, relato do autor: "ficou piscando tudo, falhando", imagem E texto; "a trajetória não é parabólica")**
  - **Causa do pisca-pisca**: o mundo da pág. 7 era um `<div>` de 4128 × 2600 px com `will-change: transform`, duas SVGs do tamanho do mundo, e coisas animadas por dentro (raios do sol e flâmulas com animação CSS dentro da SVG, barreira e guardas com `will-change`, o reflexo de tela com gradientes mudando a cada quadro). O Chrome partia isso em **52 camadas compostas (~34 Mpx de área de camada; entre elas o mundo 4128 × 2950, uma SVG 4129 × 2601 e a panorâmica 4128 × 1024)**, e a **paralaxe das nuvens** (atributo `transform` em grupos do tamanho do céu) e os `drop-shadow` invalidavam a SVG grande inteira a cada quadro: **~1.980 pinturas e ~20 s de rasterização em 13 s de voo** (medido pelo CDP). Num tablet a memória de ladrilhos da GPU estoura; o navegador descarta e refaz ladrilhos de todas as camadas, inclusive a do texto, e tudo pisca. Além disso, 4128 px passa do limite de textura (4096) de muitas GPUs de tablet.
  - **Correção** (`RH2P7` reescrito, API igual): a cena inteira é **um `<canvas>` do tamanho da cena na tela** (densidade ≤ 1,5× e ≤ 1,5 Mpx), redesenhado num só `requestAnimationFrame` (parado quando a página está escondida; sem nada acontecendo, ~15 quadros/s só para o sol e as flâmulas; com `prefers-reduced-motion`, só quando algo muda). As imagens viram bitmaps uma vez: o céu em meia resolução (com o halo do sol já pintado), a panorâmica em dois pedaços de 2064 px, cada nuvem um bitmap pequeno (SVG → imagem, 0,6×), a barreira com guardas, cordas e sombras num bitmap só, Robin mirando para o céu com a máscara já aplicada. Sem filtros por quadro (sombras viram cópias escuras deslocadas; o brilho do rastro, um traço largo translúcido). O palco tem `contain: strict; isolation: isolate`. `RH2Camera` ganhou a opção `desenhar(vista)` (a vista traz o tremor `dx`/`dy`), e `RH2Barreira` a função `geometria()` (a pág. 6 continua desenhando com DOM, agora pela mesma geometria). `inertClone` em `livro.js` copia o desenho de um `<canvas>` para a cópia da virada de página.
  - **Medidas** (Playwright + CDP, `Galaxy Tab S4` paisagem, DPR 2,25, CPU 4× mais lenta; voo inteiro): camadas compostas **58 → 18** (com conteúdo 52 → 12), área de camadas **33,8 → 2,3 Mpx**, rasterização **19,6 s → 3,7 s**, pinturas 1.983 → ~1.100 (a pintura agora é só a do canvas); quadro p50 33 → 33 ms, **p99 150–167 → 67 ms, pior quadro 183 → 67 ms**. Sem limitar a CPU (1280 × 800): antes p99 67 ms e só 428 quadros em 11 s; depois 662 quadros, todos de 16,7 ms. Ressalva: no teste o canvas é desenhado sem GPU (no tablet ele é acelerado), então o tempo de quadro medido é pessimista para a versão nova.
  - **Voo em parábola**: y(x) = y₀ − tg θ·(x − x₀) + a·(x − x₀)², saindo do arco a 60° (a flecha no arco agora aponta nesse ângulo) e passando exatamente pelo CENTRO do alvo; x anda reto no tempo (vx ≈ 300 px do mundo/s), então y é quadrático no tempo: gravidade constante, sobe desacelerando, desce acelerando. Ápice em (2157, 464), aos 5,1 s. A conta não deixa o ápice ficar antes da barreira (com o alvo onde está, uma parábola alta tem o ápice perto do meio da praça), então **o sol e a nuvem branquinha foram para cima do ápice** (sol em (2700, 270); nuvem de 900 px centrada logo depois do ápice): a flecha entra na nuvem aos ~4,2 s e sai aos ~6,7 s, sem pausa artificial. A flecha aponta sempre na tangente; o rastro é a própria parábola nos últimos 0,5 s de voo, afinando para trás. A câmera é uma mola criticamente amortecida atrás de um alvo contínuo (folga na direção do voo, segura um pouco na nuvem, abre na descida para mostrar barreira e alvo, fecha no alvo no fim e termina de assentar depois do TUC), sem cortes de enquadramento. Conferido pelos quadros registrados: erro do ajuste de parábola 0 px (antes: 859 px), ângulo da flecha = tangente (erro 0°), maior salto de velocidade da câmera entre quadros 35 px/s.
  - **Para sincronizar com a narração regravada**: `RH2P7.linhaDoTempo()` dá, no passo normal, `entraNaNuvem` 4,25 s, `apice` 5,13 s, `saiDaNuvem` 6,68 s, `descidaFinal` 9,7 s e `crava` 11 s (do ZUP). Para mexer: `DUR` (duração), `ANG_SAIDA` (altura do ápice), `NUVEM_SOL` e `SOL` no começo de `RH2P7`.
- **Pontos para o autor olhar no tablet**: se o texto ainda pisca durante o voo (não deveria: a cena é uma camada só); a nitidez da arte no canvas (densidade limitada a 1,5×, de propósito); o sol e a nuvem no novo lugar, em cima da praça; a flecha saindo do arco a 60°; a barreira subindo como pop-up; a variante de Robin mirando para o céu (a troca de pose); a flecha sumindo na nuvem e voltando brilhando; o tempo do voo com a narração quando ela for gravada.
- **Textos provisórios a trocar** (marcados `// TEXTO PROVISÓRIO` em `robin-hood/parte-2.html`): título e texto dos Caps. 17 e 18. O Cap. 17 precisa de "fiuuu" no 3º parágrafo e de BARREIRA no 4º; o Cap. 18, de PUXOU e CÉU no 1º e de ZUP e TUC no 2º (`narracaoAcoes`). As palavras-chave provisórias (BARREIRA no 17; CÉU, SOL, CENTRO no 18) e os hotspots acompanham o texto final.

---

## 6. A fuga no meio da festa (Cap. 19, pág. 8; pedido do humano em 2026-11-28)

**Pedido**: o capítulo da fuga insistia em dizer que ninguém se machucou e que não houve violência; isso não deve ser dito, só acontecer. O foco é uma fuga divertida que feche o campeonato da Flecha de Ouro com chave de ouro, usando a **euforia da multidão** (o povo vai à loucura com o feito do arqueiro de Xervedo) para o bando se misturar ao povo e sumir, com o material que já levavam (fitas e farinha). Gravura **dupla**, que progride de uma para a outra conforme a fuga anda, com animações. API de imagens autorizada para essa gravura.

### 6.1 Texto
- Título: **"Sumiu no Meio da Festa!"** (era "Uma Fuga Colorida e Sem Briga"). Capítulo e palavras-chave mantidos: **FITA**, **FARINHA**, **FUGA** (já gravadas).
- O grito do guarda ("É Robin Hood!") vira lenha na fogueira: o nome corre a praça, o povo vai à loucura com o arqueiro de Xervedo ("Viva Robin Hood!") e os guardas nadam contra a correnteza. As fitas sobem por cima das cabeças, o povo acha que é parte da festa e dança com elas, e os guardas acabam embrulhados. O Xerife desce gritando pela flecha do rei (costura com o segredo do Cap. 17) e leva o PUF de farinha. "Quando esfregou os olhos, cadê Robin?": a praça virou uma roda de dança, Robin trocou de chapéu com um feirante (que piscou: o povo está do lado dele) e saiu dançando com o bando, uma "fuga de festa" até as árvores. Clara volta de mansinho à oficina (o gancho do Cap. 20 continua igual).
- Saíram "Ninguém se machucou: era só fita, farinha e risada" e o "Sem Briga" do título. No Cap. 14, a fala de Clara "É para fugir sem briga, se precisar!" virou "É para o caso de precisarmos sumir depressa!".
- Roteiro de vozes: guarda em `p8-s1`/`p8-s2`; Xerife em `p8-s16`/`p8-s17` ("A flecha do rei! Devolvam a flecha do rei!"). "Viva Robin Hood! Viva!" e "Cof, cof, cof!" ficam com a narradora (`TODO-NARRACAO.md` §11).

### 6.2 Arte (API, Batch, `tools/arte/robin-hood-parte-2-fuga.mjs`, US$ 0,1396)
- Duas edições da antiga `p8-real` (mesma praça e câmera), 2 variantes cada. Escolhidas: `p8-festa.webp` (a "b": o povo abraça Robin, que ergue a Flecha de Ouro, os dois guardas apontam e ninguém liga, o Xerife grita de braços erguidos, fitas e chapéus no ar) e `p8-fuga.webp` (a "b": o Xerife branco de farinha, os guardas embrulhados nas fitas junto da casa da esquerda, a praça numa roda de dança com tambor e flauta, Robin de chapéu de palha dançando no meio, um feirante com o chapéu largo de pena vermelha, Clara saindo pela direita com a cesta). A `p8-real.webp` saiu (está no histórico do Git), e com ela a camada `c-farinha-p8`.

### 6.3 Animação (`RH2P8`, mundo 1376 × 768 com a câmera `RH2Camera`; sem cartões, a narração conduz)
| Gatilho (`narracaoAcoes`) | Ação | O que acontece |
| :--- | :--- | :--- |
| ¶1 "loucura" | `festaPovo` | chapéus de papel jogados para o alto (2 vezes), confete, "uêêê" do povo e tambor sintetizados, a câmera dá um pulinho para perto de Robin com tremor e faíscas e volta |
| ¶2 FITA | `chuvaFitas` | quatro fitas vermelhas saem das mãos do bando, sobem até o céu, enrolam um cacho e ficam ondulando |
| ¶3 PUF | `farinhaPuf` | a câmera vai ao Xerife, a nuvem de farinha estoura e cobre a cena inteira de branco; quando baixa, a gravura já é a da fuga (névoa de farinha ao redor do Xerife, confete caindo sem parar) |
| ¶4 "cadê" | `cadeRobin` | um holofote procura no meio da dança (~5,8 s), acha Robin de chapéu de palha (anel dourado girando, fanfarra: "Achou!") e a câmera segue o bando até o carvalho e abre de novo |

- 🔄 Recomeçar (`aoReiniciar`) volta à festa. `prefers-reduced-motion`: sem viagem nem chapéus; o PUF troca a gravura na hora e o "cadê" mostra o anel parado.
- Testado no Chromium (paisagem e retrato, com e sem movimento reduzido), sem erros. Pontos para o autor olhar no tablet: a troca pela nuvem de farinha e o tempo do "cadê Robin?" com a narração (na voz do aparelho até a regravação).

### 6.4 🛑 Pendências
- As gravações das **págs. 3 e 8** saíram (o texto mudou); leem na voz do aparelho até a regravação da Parte 2 inteira (§4.5).

---

## 7. Animações sincronizadas com a minutagem e palavras de ação no texto (2026-11-29)

**Pedido do autor**: "revisar as animações das páginas recém-narradas como um todo, sincronizando-as com as minutagens". **Decisão do coordenador**: na leitura sem ouvir, as palavras do texto que disparam as cenas viram palavras de ação tocáveis. Texto e áudio não mudaram.

### 7.1 Motor
- `minutagem.json` da parte (`TODO-NARRACAO.md` §12) carregada como o `paginas.json`, só para as partes em `minutagem: [2]` no `robin-hood/audio/vozes.js`; ações e gravuras disparam no tempo exato da palavra. Ações recebem `ctx.tempoAte(ref)` (segundos até outra palavra da fala) para a animação **terminar** na palavra certa. Voz do aparelho: estimativa pelas letras, corrigida pelo ritmo medido nas frases já ditas. Detalhes: `AGENTS.md` §2.2.1.
- Palavras de ação (`narracaoAcoes[n].tocavel`): sublinhado pontilhado vermelho-cereja + ▶ pequenino; sem toque durante a narração (acendem quando a voz chega nelas); ordem da história com `ctx.instantaneo`.

### 7.2 Âncoras, durações e o que cada momento espera (tempos da gravação, s dentro do `pN.mp3`)
| Pág. | Disparo (`em`) | Momento visual | Palavra falada | Medido no Chromium |
| :--- | :--- | :--- | :--- | :--- |
| 3 | etapas na palavra: CHAPÉU / MANTO / BARBA | gravuras 1, 2, 3 | 30,20 / 34,56 / 39,88 | 30,25 / 34,59 / 39,91 |
| 5 | ZUP → `atirarFlecha` | voo medido até o CRAC (≈3,2 s; era 1,26 s) | ZUP 52,62 · CRAC 55,80 | 52,66 · impacto 55,79 |
| 6 | fiuuu → `tiroGuarda` | voo até o "cravou" (≈4,5 s; era 3,4 s) | fiuuu 66,34 · cravou 71,26 | 66,39 · crava 71,33 |
| 6 | BARREIRA → `ergueBarreira` | subida medida para o BUM (era 1,1 s antes da fala) | BARREIRA 98,04 · BUM 101,70 | 98,06 · BUM 101,79 |
| 7 | PUXOU → `puxar` | corda estica | 8,64 | 8,64 |
| 7 | MIROU → `mirarCeu` (era CÉU) | arco sobe já (sem a câmera repetir o caminho) | 14,20 | 14,23 |
| 7 | ZUP → `soltarCeu` | o voo começa | 30,94 | 30,95 |
| 7 | marco ENTROU | a flecha entra na nuvem | 39,32 | 39,32 |
| 7 | marco CADÊ | escondida; legenda "Cadê a Flecha?" | 44,20 | 44,21 |
| 7 | marco REPENTE | sai da nuvem brilhando | 46,00 | 45,98 |
| 7 | marco DESCEU | começa a descida | 49,12 | 49,06 |
| 7 | TUC → `tucCeu` | crava no centro | 54,59 | 54,56 |
| 7 | GRITARIA → `festaCeu` (novo) | fanfarra e confete (antes vinham no TUC, no "silêncio de boca aberta") | 64,36 | 64,41 |
| 7 | CHAPÉUS → `chapeusCeu` (novo) | os chapéus da plateia voam | 67,80 | 67,85 |
| 8 | LOUCURA → `festaPovo` | 2º voo dos chapéus no "jogava chapéus" | 25,12 · jogava 28,00 | 25,13 |
| 8 | FITA → `chuvaFitas` | fitas sobem e se desenrolam | 43,70 | 43,73 |
| 8 | ASSOPROU → `farinhaPuf` (era PUF) | câmera vai ao Xerife; estouro no PUF; branco baixa no "cobriu"; legenda tosse no "Cof" | 72,06 · PUF 74,18 · cobriu 76,80 · Cof 78,14 | 72,11 · 74,20 · 76,82 · 78,15 |
| 8 | CADÊ → `cadeRobin` | procura; acha Robin quando ela volta a falar dele; segue o bando no "Saiu" até as árvores | 89,30 · Robin 97,38 · Saiu 104,36 · árvores 111,68 | 89,32 · 97,41 · 104,39 |
| 11 | etapas: PEGADA / CERCA / APARECEU | gravuras 1, 2, 3 | 17,08 / 43,02 / 83,96 | 17,12 / 43,07 / 84,00 |
| 13 | etapas: CORDA / CAPA / SAÍRAM | gravuras 1, 2, 3 | 40,74 / 56,50 / 67,40 | 40,80 / 56,53 / 67,48 |

- **O voo da pág. 7** (23,6 s do ZUP ao TUC; 11 s no passo normal): só o relógio muda, de marco em marco (`MARCOS_DA_FALA`). Passo medido: ~0,47 na subida (sai rápido no ZUP e desacelera no primeiro segundo), ~0,35 escondida na nuvem (a câmera fica com a nuvem e o sol durante "pertinho do sol. Cadê a flecha?"), ~0,4 na volta brilhando, ~0,55 na descida. A parábola é a mesma de §5.4.1. A barreira fica antes do ápice (§5.4.1), então "passou por cima da barreira" na fala acontece com a câmera aberta mostrando barreira e alvo, não literalmente sobre ela.
- **Voz do aparelho** (testada com uma voz falsa a 15,5 letras/s, com e sem `onboundary`): todos os momentos ficaram a menos de ~0,4 s da palavra (cravou, BUM, PUF, TUC, entra/sai da nuvem).

### 7.3 Palavras de ação tocáveis
| Pág. | Palavras (passos, em ordem) | Observação |
| :--- | :--- | :--- |
| 5 | "ZUP!" | passo único |
| 6 | "fiuuu!", "BUM!" | BARREIRA é palavra-chave; a ação da barreira usa o "BUM!" |
| 7 | "Puxou", "mirou", "ZUP!" | CÉU é palavra-chave; as marcas do voo não são passos. Os cartões continuam |
| 8 | "foi à loucura", "jogou para o alto", "PUF!", "cadê Robin?" | FITA é palavra-chave |

Págs. 3, 11 e 13 (gravuras sequenciais): o controle sem som são os cartões; sem palavras de ação.

### 7.4 Para o autor conferir no tablet
- Se cada momento cai na palavra (sobretudo o voo da pág. 7, que agora é bem mais lento: é câmera lenta de propósito, para encher os 23,6 s; se parecer lento demais, dá para baixar o passo escondido na nuvem e subir o da subida).
- A festa da pág. 7 agora espera a "gritaria de alegria" (o TUC fica só com o estouro e o tremor, no "silêncio de boca aberta").
- As palavras de ação: se o sublinhado vermelho e o ▶ ficam discretos e se a criança entende que dá para tocar; tocar "cadê Robin?" sem ouvir a página monta a praça depois da farinha e só anima a procura.

## 8. Traduções

### Espanhol (es-ES) — 2026-12-30, publicado, só texto

- **Arquivo:** [`robin-hood/traducoes/parte-2.es.js`](../../robin-hood/traducoes/parte-2.es.js), montado de [`docs/traducao/robin-hood-es/parte-2/es/`](../traducao/robin-hood-es/parte-2/es/) por `node tools/traducao-capitulos.mjs montar robin-hood 2 es`. Equipe: [`EQUIPE-TRADUCAO.md`](../EQUIPE-TRADUCAO.md); nomes e termos: [glossário](../traducao/GLOSSARIO-ROBIN-HOOD-ES.md); decisões: `parte-2/mural/`.
- As legendas do voo da flecha, que o código escrevia só em português, passam pelo dicionário (`trCena`); o inglês ganhou o mesmo conserto.
- **O que a tradução achou no português** (`BACKLOG.md` M-25; nada foi mudado no original):
  - cap. 14: o bando vai "à feira", e até ali só se falou do campeonato;
  - caps. 18 e 19: o Xerife desce do palanque duas vezes; "os dois guardas" aparecem sem ter sido apresentados;
  - cap. 20: o Xerife "não quis ouvir Clara", que não está na praça;
  - cap. 23: o guarda "sempre cochilava", mas Clara só passou uma noite na torre;
  - cap. 17 × P3 cap. 39: a trapaça é decidida na hora, mas a carta já mandava montar a barreira.

### Inglês (en-GB) — 2026-12-17, publicado

- **Arquivo:** [`robin-hood/traducoes/parte-2.en.js`](../../robin-hood/traducoes/parte-2.en.js) (16 páginas, 119 textos), montado de [`docs/traducao/robin-hood-en/parte-2/en/`](../traducao/robin-hood-en/parte-2/en/) por `node tools/traducao-capitulos.mjs montar robin-hood 2 en`. Não edite o `.js`: edite as páginas e monte de novo. `npm run conferir:traducoes`: 0 erro, 0 aviso.
- **Como foi feito:** a mesma equipe da Parte 1 ([`EQUIPE-TRADUCAO-INGLES.md`](../EQUIPE-TRADUCAO-INGLES.md)), uma página por vez, da capa ao Cap. 26: tradutor literário → alfabetização e adaptação cultural (em paralelo, só notas) → revisor literário → revisor final. Decisões de cada página em `docs/traducao/robin-hood-en/parte-2/mural/pagina-NN.md`; termos novos no [glossário](../traducao/GLOSSARIO-ROBIN-HOOD-EN.md) com prefixo "P2".
- **Escolhas que valem para as próximas partes:** *Clara Escarlate* = **Clara Scarlet**; *feira* = **market** (nunca *fair*, que na saga é "justo"); *Torre Velha* = **the Old Tower**; *lenço* = **scarf**; *varais* = **washing lines**; *festa* com mesa = **feast** (festa em geral = *party*); *ideia maluca* = **a daft idea**; Parte 3 = **The Butcher** (botão "Read Part 3: The Butcher").
- **Dicionário único por Parte:** o `textos` da tradução é um só para a Parte inteira, então a mesma palavra portuguesa não pode ter duas traduções. A corda do arco (p05) e a corda da torre (p13) colidiam: a dica da cena da p05 passou a se chamar **"CORDA DO ARCO"** em `robin-hood/parte-2.html` (= STRING), e "CORDA" ficou **ROPE**. Só o rótulo da dica mudou em português.
- **Sincronia da cena:** as âncoras e as palavras de ação tocáveis também passam pelo dicionário (FIUUU = WHOOSH, BUM = BOOM, FOI À LOUCURA = WENT WILD, CADÊ ROBIN = WHERE WAS ROBIN etc.). O `conferir` do `tools/traducoes.mjs` passou a aceitar essas chaves sem acusar "texto que o original não usa".
- **Atividades em inglês:** p3 e p13 (pedido) com pegadinhas que se parecem com a resposta **em inglês** (CAT/CLOCK/BEAR; ROSE~ROPE, CLOCK~CLOAK, FEAST~FOREST); p7 e p11 (ordem) com `cartoes` em inglês e os mesmos `id`.
- **Não conferido no navegador:** esta sessão não tinha navegador; a conferência foi pelo `conferir` (frases por parágrafo, âncoras, palavras-chave, dicas) e pela leitura do `parte-2.en.js`. Vale abrir a pág. 7 (voo da flecha) e a pág. 8 (fuga na festa) em English no tablet.

**Narração inglesa (2026-12-22, autorizada pelo humano):** 16/16 páginas inteiras (`robin-hood/audio/narracao-en/parte-2/`), 45/45 palavras-chave e 22/22 falas das atividades, em lote (Batch), pelo repasse do Supabase. Gasto: US$ 0,23. Vozes novas em [`narracao-en/elenco.json`](../../robin-hood/audio/narracao-en/elenco.json) (Clara, o guarda da praça, a vizinha, a vovó, o menininho, o vizinho e o juiz). Conferência com `tools/alinhar.py` e pontos de escuta em [`qa-robin-hood-en.md`](../narracao/qa-robin-hood-en.md).

**Sons (2026-12-23)**: o humano comparou o som sintetizado com áudios reais e escolheu um a um; veja [`SONS-ROBIN-HOOD.md`](../estudos/SONS-ROBIN-HOOD.md).
