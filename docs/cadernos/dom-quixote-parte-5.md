# Caderno — Dom Quixote, Parte 5: O Livro Famoso e o Cavaleiro dos Leões
Arquivo: `dom-quixote/parte-5.html` (**publicada** em 2026-11-12) · Trecho do original: 1615, caps. 1–17 · Nossos capítulos: 34–42 (capa + 9 páginas)
Plano do volume: [`../PLANO-DOM-QUIXOTE-VOLUME-2.md`](../PLANO-DOM-QUIXOTE-VOLUME-2.md) · Regras em uma página: [`../DIRETRIZES_VOL2.md`](../DIRETRIZES_VOL2.md)

> ✅ **Parte publicada.** O que ela tem hoje (texto, narração, idiomas) está na tabela da [`RETOMADA.md`](../RETOMADA.md) §1. As fases e situações abaixo registram cada momento da produção.

| Fase | Situação | Data | Commit/PR | Gasto |
| :--- | :--- | :--- | :--- | :--- |
| 1 Adaptação e texto | ✅ | 2026-11-10 | branch `claude/sharp-brown-0enu6o` | — |
| 2 Interações e visual | ✅ (lista de arte `.mjs` fica para a sessão da fase 4, depois da aprovação) | 2026-11-10 | idem | — |
| Crítica adversarial (subagente de contexto limpo) + polimento | ✅ | 2026-11-10 | idem | — |
| 3 Revisão humana 🛑 | 🟡 1ª nota aplicada (mais humor e mistério); **esperando a releitura** | 2026-11-12 | | — |
| 4 Ilustrações e atividades | ✅ 22 imagens, 3 subagentes em paralelo (§6) | 2026-11-12 | branch `ccr-88e0ed1a-ujumbz` | US$ 1,11 |
| 5 Revisão final 🛑 | ⏭️ pulada a pedido do humano (publicar já); notas virão da leitura no site | 2026-11-12 | | — |
| 6 Narração (pt) + escuta 🛑 | ⬜ | | | US$ |
| Publicação | ✅ estante principal, no boxset do segundo volume (só pt, voz do aparelho) | 2026-11-12 | | — |
| 7 Idiomas (en, fr, es) | ✅ traduções publicadas · 🟡 narração (palavras quase todas; páginas por gravar) | 2026-11-22 | `main` | US$ 0,04 |
| 8 Retrospectiva | ⬜ | | | — |

> Sessão autônoma (pedido do humano, 2026-11-10): sem API paga, sem baixar o original, a escaleta **não** passou pela pergunta ✋ antes do texto. Se a estrutura mudar na fase 3, o custo é só reescrever texto (ainda não há arte, narração nem tradução).

## 0. Onde a parte anterior termina (fase 1.0)
- **Partes lidas**: 1 a 4 (texto final).
- **Como a Parte 4 termina** (cap. 33): Dom Quixote em casa, de camisolão, cuidado pela sobrinha Antônia e pela governanta; o gatinho aos pés da cama; "Boa noite, Dulcineia"; as aventuras correm **de boca em boca** até as cidades grandes e ele "já começava a ser um cavaleiro famoso". Sancho, no cap. 32, prometeu à família ser governador da ilha.
- **A Parte 5 começa daí**: quase um mês depois, no mesmo quarto. O "de boca em boca" vira "alguém escreveu tudinho" (cap. 35).
- **Estilo a seguir**: o da Parte 4 depois da fase 5 (parágrafos curtos, uma piada por cena, sem moral pendurada).
- **O que não repetir**: atividade de sílabas (BACIELMO), palavra secreta por letras (AMIGO), o lanche com PÃO × PIÃO, a frase SANCHO GOVERNADOR DA ILHA, a assinatura da carta. Os tipos `ordem` e `pedido` voltam com brincadeiras novas.
- **Palavras-chave repetidas de propósito**: LIVRO(S), CAVALEIROS, ILHA, ESTRADA, FAMOSO, ELMO, BACIELMO, JAULA, LEÃO, CORAGEM, ESCUDEIRO(S).

## 1. Escaleta
| Pág. | Cap. | Título | Original | O que acontece | Fio (planta 🌱 / colhe 🌾) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 0 | — | capa | — | "Nesta parte…": o livro, a terceira saída, o leão | — |
| 1 | 34 | Um Mês de Sossego | II-1–2 | O padre e Nicolau visitam; ele parece sossegado até falarem do rei; a governanta barra Sancho com a vassoura; Sancho traz uma notícia | 🌾 fim da P4 · 🌱 a notícia |
| 2 | 35 | Viramos Livro! | II-3–4 | Sansão Carrasco conta do livro (12 mil exemplares); Sancho pergunta por si e pelo burrico · **atividade 1** | 🌾 "de boca em boca" · 🌱 Sansão, o livro famoso |
| 3 | 36 | A Terceira Saída | II-5–7 | Teresa e Sancho; o "plano secreto" de Sansão com o padre; ciúme de Sancho; a partida ao cair da tarde | 🌱 o plano de Sansão · 🌾 ilha, Teresa |
| 4 | 37 | A Carroça dos Atores | II-11 | Atores fantasiados; Dom Quixote vê as coisas como são; o palhaço dos guizos assusta Rocinante e "pega emprestado" o burrico | (tema do volume: o mundo fantasiado) |
| 5 | 38 | A Noite no Bosque | II-12–14 | O outro cavaleiro; os escudeiros dividem a empada; a aposta "quem perder obedece"; o narigão ao amanhecer | 🌱 a regra do vencedor (colhe na P8) |
| 6 | 39 | O Cavaleiro dos Espelhos | II-14 | O duelo: Rocinante galopa, o outro cavalo empaca · **atividade 2** (quem está debaixo do elmo?) | — |
| 7 | 40 | O Cavaleiro do Casaco Verde | II-15–17 | Era Sansão (e Tomé); o plano é revelado ao leitor e Sansão promete tentar de novo; Dom Diego; o requeijão no bacielmo | 🌾 o plano · 🌱 "vou tentar de novo" (P8), Dom Diego (P6) |
| 8 | 41 | Um Leão de Verdade | II-17 | A carroça das bandeiras; Sancho e Dom Diego tentam impedir; todos se afastam; a porta abre | 🌾 a jaula (P4), "o medo avisa" (P4) |
| 9 | 42 | O Leão que Bocejou | II-17 | O leão se espreguiça, boceja, lava a cara "que nem gato" e deita de costas · **atividade 3**; o apelido novo; o convite de Dom Diego | 🌾 apelidos (P2), o gatinho-leão (P1) · 🌱 a casa de Dom Diego (P6) |

## 2. O que ficou de fora (ou mudou) e por quê
- **El Toboso e a Dulcineia "encantada"** (II-8–10): mentira e zombaria de Sancho com uma camponesa; decisão antiga do projeto. A dedicatória à estrela ("Esta saída é para você, Dulcineia") guarda o ideal.
- **A figura da Morte** na carroça (II-11): saiu o esqueleto; ficaram diabinho, anjo, rei, rainha, guerreiro e o palhaço. Saiu também a ameaça de pedradas.
- **O duelo** (II-14): no original Dom Quixote derruba o outro com força e ele fica desacordado; aqui é um "empurrãozinho" e um tombo sentado. Saiu a exigência de ir a El Toboso.
- **Tomé Cecial** ficou só "Tomé, vizinho de Sancho"; a história pessoal de **Dom Diego** e do filho poeta (II-16, 18) fica para a abertura da Parte 6.
- **O livro nas mãos**: em Cervantes, Sansão só conta do livro; aqui ele **traz** um exemplar (dá a cena e a atividade). Sancho não saber ler é de Cervantes.
- **O elmo com requeijão** virou o **bacielmo** (continuidade nossa).
- **O leão**: a cena é de Cervantes (inclusive "ainda não comeu hoje" e o traseiro). Acrescentado, por proteção da infância: Dom Diego diz que coragem não é isso; o tratador abre a jaula do alto da carroça, com todos longe; no fim, Dom Quixote admite que "exagerou um tiquinho".
- **A mentirinha de Sancho** sobre o requeijão ("devem ter sido os magos") é de Cervantes e ficou como humor; o humano pode vetar.

## 3. Atividades (crivo da receita §6.2)
| # | Pág. | O que a criança faz | Nasce da história? Ajuda quem? | Treina | Tipo | Como a cena muda | Por que só acerta lendo |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | 2 (cap. 35) | Junta as sílabas do nome que Sansão aponta no livro: SAN · CHO · PAN · ÇA | Sancho não sabe ler e quer achar o próprio nome ("E eu? Eu estou aí dentro?") | consciência silábica | `ordem` (sílabas) | a faixa escreve o nome, sílaba por sílaba; libera a Imaginação (as aventuras saem do livro) | os 4 cartões têm o mesmo emoji 📖; o comando não diz o nome. **Alternativa pronta** (1ª versão): ordenar o título DOM · QUIXOTE · DE · LA · MANCHA; trocada porque repetia a brincadeira da assinatura da carta |
| 2 | 6 (cap. 39) | Vê a figura do que Sancho quer tirar e escolhe a palavra: ELMO (× REMO), NARIZ (× RAIZ) | Descobrir quem são os dois disfarçados | leitura atenta de palavras quase iguais | `pedido` | o elmo e o narigão (camadas) saem e aparecem Sansão e Tomé; libera a Imaginação | pegadinhas com as mesmas letras em outra ordem; cartões sem figura |
| 3 | 9 (cap. 42) | Toca no que o leão fez, na ordem do texto: ESPREGUIÇOU → BOCEJOU → LAVOU → DEITOU | O tratador precisa contar ao rei o que viu | compreensão da sequência, leitura de verbos | `ordem` + `realCena` | **a cada acerto a ilustração muda** (4 etapas do leão); no fim, libera a Imaginação | 4 cartões com o mesmo emoji 🦁; é preciso reler (ou ouvir) o primeiro parágrafo |

- Páginas calmas entre elas: 1, 3, 4, 5, 7, 8. Páginas sem lente: 1, 3, 4, 7.
- **Motor**: uma mudança pequena em `assets/js/livro.js` (`handleOrdemPalavra`): quando a página define `realCena`, a cena é redesenhada a cada acerto do tipo `ordem`. Não afeta as partes publicadas (nenhuma página `ordem` delas tem `realCena`).
- Fase 4: trocar os emojis provisórios das figuras do pedido (🪖, 👃) por `figura: 'camadas/p6-…webp'` (já anotado no arquivo).

## 4. Visual de cada página (Realidade × Imaginação)
No segundo volume, quem engana é o mundo (gente fantasiada): a Realidade mostra o disfarce; a Imaginação, o que os heróis acreditam ver.

| Pág. | Arquivos | Realidade | Imaginação | Camadas / observações |
| :--- | :--- | :--- | :--- | :--- |
| 0 | `p0-real`, `p0-imag` | Dom Quixote e Sancho, na estrada, olham espantados um livro aberto com os dois desenhados | os moinhos-gigantes, as ovelhas-exércitos e o leão saltam das páginas em luz dourada | capa da estante |
| 1 | `p1-real` | o quarto: Dom Quixote na cama, colete verde e touca vermelha; o padre e Nicolau sentados; ao fundo, na porta, a governanta de vassoura barra Sancho; o gatinho na cama | **sem lente** (vida real) | — |
| 2 | `p2-real`, `p2-imag` | Sansão (baixinho, cara redonda, nariz achatado, roupa de estudante) mostra o livro aberto no colo de Dom Quixote; Sancho com o nariz na página; **sem texto legível** | do livro aberto saem gigantes de pedra e musgo, exércitos, o elmo dourado; Dom Quixote como cavaleiro dourado na cama-trono | recompensa da atividade 1 |
| 3 | `p3-real` | entardecer na saída da aldeia; os dois partindo; a governanta na janela; primeira estrela; **bem longe, atrás, duas sombras a cavalo** (um brilho de espelho) | **sem lente** | — |
| 4 | `p4-real` | carroça aberta com atores: diabinho de chifres de papelão guiando as mulas, anjo de asas de pano, rei de coroa de lata, rainha, guerreiro; o palhaço de guizos com a vara das três bolas | **sem lente**: é a página em que Dom Quixote vê as coisas como são | sem a Morte; fantasias visivelmente caseiras |
| 5 | `p5-real`, `p5-imag` | amanhecer no bosque: Sancho tentando subir na árvore; o escudeiro com o narigão roxo de papelão (preso por um cordão); ao fundo, os dois cavaleiros | **o medo de Sancho**: o nariz do tamanho de um tronco, o escudeiro como ogro bonachão | a legenda diz que a imaginação é de Sancho |
| 6 | `p6-real`, `p6-imag` + camadas `p6-elmo`, `p6-narigao` | **arte-base sem disfarce**: Sansão sentado na grama, de armadura de espelhinhos e **cabeça descoberta**, e Tomé de nariz normal; Dom Quixote ao lado; Sancho descendo da árvore | o Cavaleiro das Mil Luas vencido saúda o cavaleiro dourado | o elmo e o narigão são **camadas** que saem (`ate`); deixar limpo o rosto dos dois na base |
| 7 | `p7-real` | estrada: o requeijão escorre do bacielmo; Sancho olha as nuvens; Dom Diego (casaco verde, égua cinzenta) segura o riso; lá longe, a carroça das bandeiras | **sem lente** | — |
| 8 | `p8-real`, `p8-imag` | a carroça com bandeiras do rei e a jaula; leão grande e **sonolento**; o tratador no alto com a tranca; Dom Quixote de espada; ao longe, poeira de Sancho e Dom Diego | fera majestosa de juba de fogo e olhos de brasa (imponente, não aterrorizante) | — |
| 9 | `p9-real` + `p9-real-stage-1…4`, `p9-imag` | base: o leão abre os olhos na porta aberta; etapas: 1 espreguiça · 2 boceja · 3 lava a cara com a pata/língua · 4 de costas, dormindo | o **leão guardião** (o da Parte 1) faz reverência ao Cavaleiro dos Leões | 4 etapas como **edições** da base (mesma câmera); alternativa mais barata: o leão como 5 camadas sobre a jaula vazia |

- **Personagens novos** (fichas na fase 4): Sansão Carrasco, Tomé, Dom Diego, o tratador, os atores e o palhaço. Sansão e Dom Diego voltam em outras partes: recortar da arte aprovada.
- **Hotspots**: ficam para a fase 4 (a posição depende da arte).
- **Estimativa de arte** (para a autorização futura): 10 cenas-base + 6 Imaginações + 4 etapas + 2 camadas = **22 imagens**, ~US$ 0,85 no Batch.

## 5. Notas do humano e o que mudou
- **2026-11-12 (fase 3, 1ª leitura do humano)**: "No geral, o texto ficou bom, porém senti falta de mais momentos com humor de fazer rir e/ou mistério para realmente prender o público." O que mudou (as dez páginas foram reescritas; estrutura, atividades e lentes iguais):
  1. **Um mistério que atravessa a parte** (três perguntas, cada uma respondida algumas páginas depois):
     - *Como gente desconhecida sabe o nome de Sancho e do burrico?* (cap. 34; a palavra-chave NOTÍCIA virou SEGREDO) → o livro (cap. 35).
     - *Quem escreveu o livro e como sabia até das conversas na estrada?* (cap. 35: "só pode ser um mago invisível"; Sancho olha debaixo da cama) → fica aberto de propósito, para as Partes 6 a 8.
     - *O que Sansão e Tomé estão aprontando?* (cap. 36: o saco que faz tlim-tlim e brilha, a "coisa comprida" diante do espelho) → **as duas sombras a cavalo** e o **tlim... tlim...** que seguem os heróis (fim dos caps. 36 e 37, começo do 38) → a voz fanhosa do escudeiro que não sai da sombra e "lembra alguém da aldeia" (cap. 38) → a armadura de espelhinhos e o nariz "no bolso" (cap. 40).
  2. **Humor de rir, uma ou duas cenas por página**, quase tudo de Cervantes: a vassoura (direita, esquerda, por baixo, a barriga entala, ATCHIM!); o gatinho tapa os olhos; "as cambalhotas o escritor podia ter pulado"; o chinelo debaixo da cama; o berreiro de ciúme, "feito carrapato"; Sancho escondido atrás do burrico "mais baixo que ele" e o "diabo tão educado"; Sancho falando de boca cheia ("o beu abo..."); "Para aquele nariz não me alcançar!"; Rocinante que "galopou de verdade — quer dizer: trotou um pouquinho mais depressa" e o cavalo que empaca para comer capim; "E o seu narigão? — Está aqui, no bolso"; "Se o leão comer o senhor, quem é que vai me dar a minha ilha?"; "Leão dormindo ninguém cutuca!"; "Dois braços, duas pernas, um nariz... Está inteiro!".
  3. **Tamanho**: os caps. 36, 37 e 40 ficaram com 6 parágrafos (curtos). Se cansar na leitura, o 40 é o candidato a virar dois (a revelação / o requeijão).
  4. **Para a narração (fase 6)**: a fala de boca cheia do cap. 38 precisa de teste de pronúncia; se a voz tropeçar, volta ao texto normal.
  5. **Arte**: o cap. 36 não mostra mais Sansão acenando, e sim as duas sombras ao longe; o cap. 39 pede o escudeiro segurando o nariz com a mão.
- **2026-11-12 (fase 3, três notas do humano sobre a versão anterior; conferidas contra a versão do humor e do mistério)**:
  1. *A governanta deve chamar Dom Quixote pelo nome, não de "patrão"*: ainda valia → "É você que leva o **senhor Alonso** para o meio do mundo!". Sansão também o chama de "senhor Alonso".
  2. *Sansão entrou de supetão*: valia em parte (a versão nova só tinha a pista do "segredo"). Agora ele é **construído em três passos**: o padre conta, na visita do cap. 34, que "o Sansãozinho" voltou formado, e Dom Quixote lembra que ele vivia pedindo livros emprestados; o cap. 35 o apresenta com história (o menino brincalhão que escondia os óculos do padre e aprendeu a gostar de histórias nos livros do vizinho) e com afeto ("queria muito bem ao velho vizinho"); no cap. 36 ele diz o motivo do plano ("gosto demais do senhor Alonso para deixar que ele se machuque"). **Acréscimo nosso** (não está em Cervantes): os livros emprestados e os óculos do padre.
  3. *O duelo estava improvável (Dom Quixote debilitado vence)*: valia em parte (o cavalo já empacava). Agora: no cap. 36, um mês de caldinho o deixou "firme nas pernas compridas"; no cap. 39 o duelo é contado **passo a passo, como em Cervantes (II-14)**: o Cavaleiro dos Espelhos, moço e forte, sai na frente, para ao ver Dom Quixote ajudando Sancho a subir na árvore, o cavalo aproveita para comer capim e não anda mais, a lança enrosca nos espelhinhos, e a lança de Dom Quixote "só encostou no escudo". O narrador diz: "Não tinha sido a força de Dom Quixote: tinha sido a gula de um cavalo". No cap. 40, Sansão, "que entendia muito de livros e nada de cavalos", resmunga: "Perdi para um cavalo guloso!".

- **2026-11-12 (depois da publicação, nota do humano)**: no cap. 36, "três dias depois" e "um mês de caldinho" no mesmo parágrafo confundiam o tempo, e o caldinho parecia surgir do nada (estava plantado no 1º parágrafo do cap. 34, duas páginas antes, longe demais para ser lembrado). Agora a frase separa as duas medidas e aponta para trás: "Dom Quixote continuava magrinho, mas **aquele mês de descanso, com o caldinho quente e os ovos da governanta**, tinha deixado o cavaleiro firme nas pernas compridas." Lição: um detalhe plantado longe precisa ser re-apresentado quando é colhido ("aquele…", e quem fez), não só citado.

### 5.1 Crítica adversarial (subagente Opus, contexto limpo, 2026-11-10)
O crítico leu só as diretrizes e o texto exportado. Notas por página: 5 a 8 (as mais fracas: a 7, com dois episódios, e as 1, 3, 4 e 6). O que foi aceito e mudou:
1. **A regra "quem perder obedece" não era cobrada** → no cap. 40, Dom Quixote cobra: "nunca mais saia por aí dizendo que venceu Dom Quixote!" — "Eu obedeço". A criança vê a regra funcionar antes da Parte 8.
2. **A mentirinha de Sancho dava certo** → agora Dom Quixote desconfia ("Magos que compram requeijão?") e Sancho confessa, vermelho.
3. **Tomé surgia do nada** → plantado no cap. 36 (Sansão cochicha com ele). **Sancho mudava de casa sem aviso** no cap. 36 → "que vinha chegando bem nessa hora".
4. **Cap. 37, a lente contradizia o texto** → a página ficou **sem lente**. O palhaço não ri mais do tombo ("de pura farra").
5. **Cap. 41, o tratador cedia sem motivo e Rocinante sumia** → Dom Quixote desce do cavalo e para no meio da estrada; Rocinante é levado pela rédea. A legenda "Leão Sonolento" entregava o fim → "Um Leão de Verdade".
6. **Atividade 1** trocada (título do livro → o nome de Sancho em sílabas), por repetir a assinatura da Parte 3 e por haver outra `ordem` de palavras no cap. 42.
7. **Cap. 34**: o teste do padre ganhou motivo ("para ver se o amigo tinha mesmo sossegado"); entrou o gatinho. **Cap. 39**: a pista de Sancho ("aquela voz... lá na aldeia"); pegadinha do REMO refeita. **Cap. 40**: saiu uma frase de Dom Diego e entrou o apelido "Cavaleiro do Casaco Verde".
8. **Bordões**: "Lá vai ele de novo!" (a governanta, cap. 36) e a "janelinha" (cap. 42).
9. **Palavras trocadas**: espantosa, "palito de camisolão", cerimônia, recém-chegado, adversário, apalpou, "mordeu a boca", Bartolomeu.

Não aceito: a ordem a Sansão de ir a El Toboso (traria de volta o fio cortado da Dulcineia). O crítico julgou que a cena do leão não mudava a cada acerto; muda (`realCena`), só não aparece sem a arte.
Marcado pelo crítico como "não mexer": "Então o livro é verdadeiro", "coração de criança", "Leõezinhos para cima de mim?", a coreografia do leão e o "nhéééc...", "volte inteiro. E o burrico também!" e "Lá tem requeijão?".

## 6. Arte · 7. Narração · 8. Traduções

### 6.A Arte, grupo A (págs. 0, 1, 3, 4; 2026-11-12) · US$ 0,28
- Lista: `tools/arte/dom-quixote-parte-5-a.mjs`. Aceitas: `p0-real`, `p0-imag` (edição da real), `p1-real`, `p4-real` (de primeira) e `p3-real` (na 4ª geração).
- **`p3-real` (lição)**: o modelo pôs Sancho **a pé** nas três primeiras (as referências `parte-1/p0-real` e `parte-4/p10-real` mostram Sancho a pé, e ele copiou; nas edições, manteve o Sancho a pé e acrescentou outro no burrico). Funcionou: **sem edição**, com uma referência em que Sancho já vai montado (`parte-4/p3-real`), "exactly TWO heroes, BOTH RIDING, nobody walks on foot, ONE Sancho". Passou do limite de 2 tentativas (gasto extra ~US$ 0,07).
- A Imaginação da capa pegou de primeira: moinhos de pedra e musgo, ovelhas-exércitos e o leão saltam do livro (sem letras, nem dentro do livro).
### 6.B Arte, grupo B (págs. 2, 5, 6, 7; 2026-11-12) · US$ 0,38
Lista: `tools/arte/dom-quixote-parte-5-b.mjs`. 9 imagens no livro (7 cenas + 2 camadas), todas aceitas; 3 geradas a mais (duas refeitas, uma recortada à mão). Teto US$ 0,60.
- **Rodada 1** (`p2-real`, `p5-real`, `p7-real`, sem dependência): as três de primeira. Daqui nasceram os **recortes de referência** (retângulos justos da arte aprovada): `sansao-carrasco.png` (da p2), `tome-cecial.png` (da p5, com o narigão) e `dom-diego-casaco-verde.png` (da p7), em `biblioteca/referencias/personagens/`. Sansão e Dom Diego voltam nas Partes 6 a 8 (Sansão com armadura de espelhos: `p6-real`).
- **Rodada 2**: `p6-real` (refs: p5-real como cenário + recortes de Sansão e Tomé) saiu com os rostos limpos e iguais, mas com armadura de prata **lisa** (sem espelhinhos) e a bacia de Dom Quixote parecendo chapéu de palha. Refeita como **edição** ("só duas mudanças: espelhinhos na armadura, bacia de latão brilhante"): aceita. `p2-imag` (gigante de pedra e musgo, ovelhas e elmo dourado saem do livro, sem letras) e `p5-imag` (Tomé ogre bonachão, nariz enorme, árvores de olhos, Dom Quixote dourado ao fundo) de primeira.
- **Rodada 3**: `p6-imag` veio linda, mas com **um burrico a mais** (Sancho em pé nele). Refeita como edição "só tire o burrico": aceita. Camada `p6-elmo` de primeira. `p6-narigao` na 1ª veio com uma tira de papelão atravessando a testa (cobriria os olhos de Tomé); refeita pedindo "só o nariz e dois cordões" com o recorte de Tomé como referência.
- **Lição técnica**: `recortar-camada.py` **come um objeto roxo** (o roxo do narigão tem excesso de magenta e saiu meio transparente e esverdeado). Para peça roxa/rosa, recorte pela **distância ao magenta puro** (alfa = (d−80)/60 sobre a distância euclidiana a #FF00FF, desmisturando a borda), feito à mão com PIL/numpy. Vale um `--por-distancia` na ferramenta (backlog).
- **Lição de continuidade**: o recorte de Tomé com o narigão serviu de referência para o rosto, mas o modelo precisa ouvir "mesmo rosto, SEM o nariz falso, nariz comum" explicitamente (funcionou). O mesmo vale para o elmo: "cabeça descoberta" na base.
- **Integração (`parte-5.html`, pág. 6)**: `figura` nos itens ELMO e NARIZ; camadas medidas na p6-real (cabeça de Sansão: centro x 34,3%, base y 66,3%, w 12%; nariz de Tomé: x 74%, y 51,8%, w 9,1%). As camadas só aparecem na Realidade (padrão do motor, `lente: 'real'`), então não há desencontro na Imaginação. Teste em 800x1280 e 1280x800: RAIZ e REMO reiniciam, ELMO e NARIZ fazem as camadas sumirem, rostos de Sansão e Tomé aparecem no mesmo lugar, a Imaginação destrava ao fim.
- Gasto: US$ 0,3809 (0,104 + 0,104 + 0,035 + 0,081 + 0,058).

### 6.C Arte, grupo C (págs. 8 e 9, o leão; 2026-11-12) · US$ 0,45
Lista: `tools/arte/dom-quixote-parte-5-c.mjs`. 9 imagens geradas (8 no livro), 9 aceitas, nenhuma falhou; 3 refeitas ou geradas de novo por motivo claro:
- **p8-real** (aceita a 1ª tentativa, uma de 3 variantes do mesmo pedido): leão, tratador no alto, Dom Quixote a pé, Sancho e Dom Diego pequenos ao fundo. O modelo pôs escudos reais na carroça em vez de bandeiras em mastros; aceito (heráldica do rei). Rocinante levado pela rédea não aparece.
- **p9-real**: a 1ª versão (pedido independente) veio com outra carroça, sem bois, e Dom Quixote com lança e espada ao mesmo tempo, e foi descartada. Refeita como **edição da p8-real** ("o momento seguinte": porta aberta, leão de olhos abertos, sem Sancho e Dom Diego): câmera e carroça idênticas.
- **p8-imag**: a 1ª (com a Imaginação da Parte 4 como referência) trouxe de lá um rei, uma carruagem e um castelo com gente. Refeita sem essa referência e com "exatamente dois grupos ao longe, sem carruagem nem rei": aceita.
- **p9-real-stage-1 a 4** (edições da p9-real, "só a pose do leão muda"): 1 a 3 de primeira; a 4 ("deitou de costas") veio de frente, dormindo, e foi refeita pedindo cabeça para dentro da jaula e o traseiro para Dom Quixote.
- **p9-imag**: leão guardião coroado fazendo reverência ao cavaleiro dourado, aceita.
Lições: (1) a cena da página seguinte deve nascer como **edição da anterior** (mesma carroça, mesmos bois); (2) uma Imaginação antiga como referência de estilo traz **personagens dela** para a cena: use só fichas de personagem recortadas; (3) para "de costas", descreva a direção da cabeça e do traseiro, não só "de costas". Teste (Playwright 800x1280 e 1280x800): cada acerto da atividade troca a cena (`p9-real-stage-1..4`) e a chave da Imaginação destrava ao fim. Gasto: US$ 0,448 (teto US$ 0,50).

## 9. Lições (candidatas à receita)
- Um resumo de uma página (`DIRETRIZES_VOL2.md`) + o texto limpo exportado bastam para um crítico de contexto limpo: ele não precisa ler o repositório.
- `ordem` + `realCena` dá uma atividade de sequência em que a cena muda a cada acerto, sem tipo de cartão novo.

## 10. Revisão de fidelidade a Cervantes (2026-11-13, nota 9,0)
Relatório: [`../revisao/FIDELIDADE-VOLUME-2.md`](../revisao/FIDELIDADE-VOLUME-2.md). Nada aplicado nesta parte. **Pendente (decisão do humano):**
- Cap. 35: citar o autor "Cide Hamete Berenjena" numa frase de Sancho ("Berinjela?"), ligando ao nariz roxo "de berinjela" do cap. 38 (sugestão 13).
- **Registrar como adaptação nossa** (não estava declarado): o cavalo dos Espelhos que para para comer capim (cap. 39; em II-14 ele só empaca) e o apelido "Cavaleiro do Casaco Verde" dado por Dom Quixote (cap. 40; em II-17 é o narrador quem o chama assim).

## 8. Traduções (fase 7, 2026-11-21/22)
Arquivos: `dom-quixote/traducoes/parte-5.en.js`, `.es.js`, `.fr.js`. `npm run conferir:traducoes`: 0 erros, 0 avisos. Testadas no Chromium (troca pela bandeirinha, as 10 páginas e as 3 atividades, retrato e paisagem, sem erro no console). Os desafios 🧩 seguem só em português (o formato de tradução não os cobre; o motor avisa).

| | Inglês (en-GB) | Espanhol (es-ES) | Francês (fr-FR) |
| :--- | :--- | :--- | :--- |
| Sansão / bacharel | Sansón Carrasco, *bachelor* | Sansón Carrasco, *bachiller* | Sansón Carrasco, *bachelier* |
| Os cavaleiros | Knight of the Mirrors · of the Green Coat · of the Lions | Caballero de los Espejos · del Verde Gabán · de los Leones | Chevalier aux Miroirs · au Manteau Vert · aux Lions |
| Requeijão · empada · guizos | curd cheese · pie · bells | requesón · empanada · cascabeles (de Cervantes) | fromage frais · pâté en croûte · grelots |
| Bacielmo | BASIN-HELMET | BACIELMO | BACIELMO |
| Atividade 1 (nome) | SAN · CHO · PAN · ZA | SAN · CHO · PAN · ZA | SAN · CHO · PAN · ÇA |
| Atividade 2 (pedido) | HELMET, NOSE; pegadinhas HAMLET, ROSE | YELMO, NARIZ; OLMO, RAÍZ | HEAUME, NEZ; PAUME, NID |
| Atividade 3 (o leão) | STRETCHED → YAWNED → WASHED → LAY DOWN | DESPEREZÓ → BOSTEZÓ → LAVÓ → ACOSTÓ | ÉTIRA → BÂILLA → LAVA → COUCHA |
| Tlim-tlim · boca cheia | clink-clink · "By baster ody gives be…" | tlin-tlin · "Bi abo solo be da…" | cling-cling · "Bon baître de be dodde…" |

- **Ferramenta**: as legendas das 4 etapas do leão (`legenda: [...][n]` dentro de `realCena`) não eram exportadas e ficavam em português; `tools/traducoes.mjs` agora as exporta.
- **Para a narração**, três frases foram reescritas para a divisão em frases bater com o português (o segmentador não corta depois de `?’`): en "How is your donkey?’ ... How did he know?"; es "tlin... tlin... tlan."; fr "« Moi, jamais ! »".
- **Para o humano / leitor nativo conferir**: en *bachelor* (título de Cervantes, explicado no texto) e a pegadinha HAMLET (palavra rara, explicada na fala); fr *Sansón* com acento, como na estante do site (as traduções francesas clássicas dizem *Samson*). Na estante (`assets/js/i18n-site.js`), a descrição da Parte 5 diz *baciyelmo* (es) e *bassin-heaume* (fr), enquanto os livros usam *bacielmo* desde a Parte 4: vale unificar.

### 8.1 Narração en/es/fr (começada em 2026-11-22, API autorizada, Flex)
- Roteiros derivados do português por `tools/derivar-roteiro.mjs` (`narracao-<idioma>/parte-5/roteiro.json`), 146 trechos com fala em cada idioma; no francês, 5 falas divididas à mão (fala + "dit-il" sem fechar as aspas).
- Elenco novo (`narracao-<idioma>/elenco.json`, mesmos estilos do português): governanta (en `concierge-7`, es `csagent-6`, fr `csagent-11`), Sansón e o Cavaleiro dos Espelhos (en `assistant-10`, es `csagent-3`, fr `concierge-2`), Tomé e o narigudo (en `podcaster-4`, es `training-9`, fr `tutor-3`), diabinho (en `csagent-7`, es `concierge-4`, fr `assistant-10`), tratador (en `advisor-8`, es `training-11`, fr `concierge-8`), Don Diego (en `tutor-8`, es `assistant-4`, fr `concierge-4`). Escolha por idade e persona da lista (`docs/narracao/VOZES-*.md`), **sem escuta**: o humano confere.
- **Palavras-chave**: en 36/36; es 35/36 (falta `leones`); fr 31/36 (faltam `lion`, `balai`, `secret`, `nez`, `coucha`). Ouvir: en `bachelor`; es `obedece`; fr `besace`, `grelots`, `ecuyers`, `obeit`, `bailla`.
- **Páginas**: 0/10 nos três idiomas (67 pedidos por idioma, `--seco` conferido). A cota diária de 100 pedidos acabou nas duas chaves (outros agentes gravavam a Parte 8 em português). Comandos para continuar: `docs/RETOMADA.md`.
- Gasto: 8 pedidos, US$ 0,0435.

- **Concluída em 2026-11-23 pelo modo lote** (`tools/gravar-lote.sh`, Batch): as palavras que faltavam (es `leones`; fr `lion`, `balai`, `secret`, `nez`, `coucha`, uma por pedido) e as 10 páginas nos três idiomas, ~226 pedidos, ~US$ 0,61. Páginas 10/10 e palavras 36/36 em en, es e fr, sem rajadas; **ativada** (`partes: [1, …, 5]` nas três vozes do `vozes.js`). A `p6` em inglês saiu sem as 10 primeiras frases e foi refeita (`docs/narracao/qa-parte-5-en.md`). 🛑 Escuta do humano: [`qa-parte-5-en.md`](../narracao/qa-parte-5-en.md), [`qa-parte-5-es.md`](../narracao/qa-parte-5-es.md), [`qa-parte-5-fr.md`](../narracao/qa-parte-5-fr.md).
