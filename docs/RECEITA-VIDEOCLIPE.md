# 🎬 Receita: videoclipe com IA a partir de um clássico vivo

**Versão 5, de 2026-12-30**: a primeira sugestão, pedida pelo humano, com as respostas dele à versão 1, a lista de planos corrigida pelo rascunho 3D (aprovado por ele) e o resultado do **primeiro teste no Flow**, com três planos (§7). O humano viu os vídeos e **não aprovou o visual**; o próximo passo usa o rascunho 3D como guia. **Para continuar o clipe, comece pelo [estado](cadernos/videoclipe-esperancar-estado.md)**; os pedidos dos 31 planos estão no [caderno](cadernos/videoclipe-esperancar.md). Serve a qualquer obra da coleção que tenha uma canção gravada; o exemplo aplicado é *Esperançar*, de *Robin Hood* (§8). Nasceu de três estudos: a obra, a técnica (Google Flow com Three.js) e o cinema.

**Como ler as etiquetas.** Cada afirmação que pode falhar diz de onde veio:
**[oficial]** página do Google, lida em 2026-12-29 · **[testado]** feito aqui · **[relato]** terceiros, sem confirmação nossa · **[ofício]** prática de cinema · **[hipótese]** precisa de teste (§7).

## 1. A receita em um minuto

1. **A canção manda, e não se corta.** O vídeo usa um trecho contínuo da gravação original, sem emenda; tudo se mede nele.
2. **Uma ideia, um motivo, um caminho de cor.** Sem isso, sai uma fila de cenas bonitas.
3. **O rascunho 3D decide a câmera e o ritmo**, com blocos coloridos, de graça, antes de gastar crédito.
4. **A continuidade se acerta em imagem parada.** Imagem custa 0 crédito no Flow, vídeo não: todos os quadros iniciais ilustrados são aprovados lado a lado antes do primeiro vídeo.
5. **Um plano, uma ação, um clipe curto.** A sincronia vem do corte, na montagem, e não da IA.

```
canção → mapa de tempos → ideia e cor → lista de planos → rascunho 3D 🛑
       → fichas e cenários → quadros ilustrados 🛑 → vídeo no Flow → montagem 🛑
```

**Quem faz o quê**

| Quem | Faz |
| :--- | :--- |
| **Agente** (Claude ou Gemini) | mapa de tempos, lista de planos, rascunho 3D, pedidos prontos para copiar, montagem no FFmpeg, conferência. Com autorização do humano e teto de créditos, também opera o Flow pelo navegador (§7) |
| **Humano** | escolhas 🛑, ouvir, e tudo o que acontece **dentro do Flow**, na conta dele |
| **Google Flow** | fichas, quadros ilustrados e clipes |

O Flow usa os créditos da assinatura. **Chamar a API paga é outra coisa** e segue proibido sem autorização na sessão (`AGENTS.md` §2.7).

## 2. O que o Flow faz hoje

Muda depressa: confira na conta antes de cada clipe.

| | Omni Flash 1.2 | Veo 3.1 Lite |
| :--- | :--- | :--- |
| Duração de um clipe | 3 a 15 s; **fique até 10 s**, porque dali em diante cada segundo custa o dobro | 4, 6 ou 8 s |
| Créditos | 360p: **1 por segundo** · 720p: 3 por segundo | 10 por clipe |
| Quadro inicial e final | sim, na web | sim |
| Editar um vídeo enviado | sim: até 60 s e 1 GB, em trechos de até 15 s no plano Pro | não |
| Ampliar até 1080p | 0 crédito, até 10 s | não apurado |

Tudo [oficial: [créditos](https://support.google.com/flow/answer/16526234), [modelos](https://support.google.com/flow/answer/16352836), [edição de vídeo](https://support.google.com/flow/answer/16935718)].

- **Saldo do plano AI Pro** [oficial]: 1.000 créditos por mês, mais 50 por dia. Nenhum dos dois acumula.
- **Imagens** custam 0 crédito, com cota diária [[oficial](https://support.google.com/flow/answer/16729550)]. Use o **Nano Banana 3**, como manda o `AGENTS.md` §3; aceita até 14 referências.
- **Brasil** está na lista de países, e a edição de vídeo enviado só é excluída no Espaço Econômico Europeu, na Suíça e no Reino Unido [[oficial](https://support.google.com/flow/answer/16353544)].
- **Pedidos em inglês** funcionam melhor [oficial]. Por isso os modelos do §6 estão em inglês.
- **Som**: o Omni inventa um. Peça "no dialogue, no music" e jogue a faixa fora na montagem.
- **Marca**: o SynthID, invisível, fica sempre. A marca visível tem um botão no menu do perfil [[oficial](https://support.google.com/flow/answer/16353333)].
- **Clipe recusado ou com falha**: o crédito volta em até uma hora [oficial].

### Os três caminhos do rascunho ao vídeo

| Caminho | Como | Quando |
| :--- | :--- | :--- |
| **B. Quadros** (o padrão) | o quadro inicial do rascunho vira ilustração; o Flow anima a partir dela, com a câmera descrita em texto. Quadro final também, se a câmera anda muito | quase todos os planos: rostos conhecidos, grupo de número certo [testado] |
| **A. Vídeo-guia** | envia-se o próprio rascunho em MP4, e o Omni troca os blocos pela aparência da ilustração | **próximo teste**, nos planos 1 a 4 (pedido do humano, 2026-12-30, depois de ver o primeiro teste) |
| **C. Só texto e referências** | descreve-se o plano em números (lente, altura, quem está onde, segundo a segundo), com as imagens de referência | multidão que se move e câmera que viaja, ou quando B "congela" o plano [testado] |

**Por que B é o padrão, e quando trocar por C.** No teste, B manteve rostos, roupas e o número de pessoas. Na praça vista de cima, porém, B animou a pose do boneco: a gente ficou dura e quase não girou. O mesmo plano por C saiu natural. C é o método do guia que inspirou esta receita. Em troca, C não acerta contagem exata (deu 2 rodas de gente em vez de 3) e **copia o ângulo da referência**: use uma imagem do lugar vista do mesmo ângulo da câmera pedida. Uma vila de frente num plano do alto fez a cidade tombar no chão, o defeito que mais incomodou o humano. O Flow aceita o vídeo-guia [oficial], mas ninguém provou que o Omni troque bonecos de blocos por personagens sem perder a câmera [hipótese]. O autor do guia que inspirou esta receita não envia o MP4 do rascunho, porque o modelo copiava o boneco de blocos [relato, com outro gerador]. No caminho B, a aparência já está aprovada antes de gastar crédito. **A e B não se misturam no mesmo pedido** [relato].

### Crianças em cena: o maior risco do Flow
- **Está escrito** [oficial]: não se edita vídeo enviado de "menores identificáveis", e certos pedidos com menores podem ser recusados. **Não achamos** regra sobre criança desenhada.
- **Relatos**: bloqueios de crianças e até de personagens inventados, por engano.
- **Regra de trabalho**: o clipe tem de funcionar **sem nenhuma criança em destaque**. Criança aparece de costas, de longe ou no meio de adultos, em cena calma. No teste, Grilo entre adultos passou, em imagem e em vídeo (plano 8).
- **Recusou?** Simplifique e tente **uma** vez. Depois troque o plano: mãos, sombra, quem escuta. **Nunca disfarce o pedido**, nem chame criança de adulto.
- Nunca use foto de criança de verdade como referência.

## 3. Antes de começar: o inventário da obra

Um caderno do clipe, em `docs/cadernos/`, com estes itens. Sem eles, a IA inventa.

1. **Canção**: áudio final, letra e tempo de cada verso.
2. **Lugar dela na história**, e o que o clipe **não pode revelar**.
3. **Elenco por cena**: quem está ali, com que roupa e com que objeto. Pela história, e não pela imagem mais bonita.
4. **Imagem canônica** de cada personagem (corpo inteiro, rosto limpo), com idade e altura comparadas.
5. **Imagens proibidas** como referência, com o motivo. As ilustrações do livro divergem entre si.
6. **Cenários**: o que é fixo, a hora e a luz. De preferência, uma versão vazia de cada um.
7. **Texto-mestre de estilo** da obra. Já existe, em inglês, no campo `estilo` de `tools/arte/<livro>-parte-N.mjs`.
8. **De três a cinco motivos** da letra: quais já foram desenhados, quais faltam.
9. **Pontos sensíveis** para a criança e como o livro os resolve (`docs/arquitetura/PEDAGOGIA-E-ARTE.md` §3.6).

## 4. O passo a passo

**No primeiro clipe, os testes do §7 vêm antes do passo 5.** Eles dizem qual caminho usar e se 360p basta.

### Passo 1. O trecho e o mapa de tempos (agente; o humano ouve)
- **Escolha um trecho contínuo da gravação original.** Nunca emende pedaços, nem mude volume, tom ou andamento (decisão do humano, 2026-12-29). Comece no começo da canção ou de uma parte dela e termine onde **ela mesma** respira: um silêncio, um acorde final. Se a história não cabe no trecho, muda a história ou se alonga o vídeo; a música fica.
- Parta do JSON da canção, com os tempos dos versos. Marque também o **silêncio**, a entrada de instrumentos, a mudança de tom e o primeiro tempo de cada compasso.
- **Meça o andamento na gravação**; não confie no que foi pedido ao Lyria. Canção gerada oscila: use os tempos marcados, e não um metrônomo fixo.
- Corte se conta em quadros, sempre desde o zero: `quadro = arredondar(segundos × 24)`. Somar durações arredondadas acumula erro.

### Passo 2. Ideia, motivo e cor (agente propõe; humano escolhe)
1. Complete a frase: "**esta canção é como ___, que ___**".
2. Tire dela **um motivo** que se desenhe em três tamanhos: detalhe, pessoa, multidão.
3. Escreva **a pergunta** que prende quem assiste. No fim do vídeo ela pode ficar no ar, e o livro responde.
4. Dê a cada parte da canção **um verbo, uma cor, um tamanho de plano e uma energia de 0 a 5**. Partes vizinhas não podem ser iguais.

**Que tamanho?** O de uma parte inteira da canção, com começo, crescimento e fim. Em *Esperançar*, a primeira parte dá 88 segundos. A canção toda fica para depois: custa quase o dobro e ensina o mesmo.

### Passo 3. Lista de planos (agente)
Uma linha por plano, com: tempo na canção, verso, tamanho e lente, **uma** ação, câmera, luz, como corta para o próximo e se há criança. As regras de cinema estão no §5.
- Um verso, no máximo uma ideia visual.
- Desenhe o mapa do lugar e fixe os lados. Em *Esperançar*: cadeia, muro e portão à direita, vila à esquerda; a canção viaja da direita para a esquerda.
- Marque três **planos-âncora** (abertura, virada, final) e capriche neles primeiro.

### Passo 4. Rascunho 3D em Three.js (agente) 🛑
Blocos simples, sem textura, com a canção por cima. É aqui que se acerta o filme, de graça.
- **Uma cor forte por personagem**, sem repetir. O pedido ao Flow vai traduzir: "a figura vermelha é Robin".
- Lente, altura e distância de verdade, em metros. Ajuste em números: "câmera a 1,2 m", e não "mais baixa".
- **Duas saídas**: a versão de ver (com letra, número do plano e música) e a **limpa** (sem letreiro nem grade), que é a que vai para o Flow.
- Da versão limpa, um arquivo por plano com **12 quadros de sobra em cada ponta**, mais PNG do primeiro, do meio e do último quadro **desse arquivo** (com a sobra): é o PNG do primeiro que vira o quadro inicial.
- Multidão: 8 a 12 bonecos à frente; o resto, massa simples ao fundo.
- Renderiza na nuvem [testado]: §9. O código do rascunho de *Esperançar* serve de ponto de partida: `tools/videoclipe/esperancar/`.

🛑 **O humano assiste com som e depois sem som.** Pergunta única: "dá para entender a história?". Se puder, mostre a uma criança e peça que conte o que viu. Corte o que sobrar.

### Passo 5. Fichas e cenários (humano, no Flow; 0 crédito)
- **Comece pelos recortes do livro.** No teste, bastaram para manter sete pessoas iguais, sem ficha nova [testado]. Faça ficha só para quem mudar de cara.
- Para cada personagem: corpo inteiro de frente, em três quartos e de lado, mais o rosto, em fundo liso. Parta da **imagem canônica**; se nela há várias pessoas, corte antes só a que interessa. Da segunda ficha em diante, envie a primeira junto.
- Salve cada adulto em **Personagens** (Characters), para chamar com `@Nome` no pedido.
- Uma imagem por cenário, sem gente. Uma coleção por cena.
- A ficha aprovada não muda mais. **Nunca use um quadro de vídeo como ficha nova**: o erro se acumula.

### Passo 6. Quadros ilustrados (humano, no Flow; 0 crédito) 🛑
- Para cada plano: PNG do rascunho (estrutura) + imagem de estilo + fichas, com o pedido 2 do §6.
- Monte a **folha de contato** com todos na ordem.

🛑 **Aprove a fila inteira, não cada imagem.** Confira: mesmo rosto e roupa? A luz anda de uma cor à outra? Vizinhos têm tamanhos diferentes? O lado da tela se mantém? Corrigir aqui é de graça.

### Passo 7. Vídeo (humano, no Flow; gasta créditos)
- **Omni em 360p** (se o teste 4 aprovar), **duas tentativas por plano**, começando pelos planos-âncora.
- Duração pedida = duração do plano + 1 s, arredondada para cima, no mínimo 3 s.
- Amplie para 1080p **a tentativa escolhida**. Gerar de novo em 720p cria outra cena, e não a mesma melhor.
- Falhou duas vezes? Não insista: **redesenhe o plano** (mais simples, mais perto, dividido em dois).

### Passo 8. Montagem (agente ou humano) 🛑
- FFmpeg (§9) ou DaVinci Resolve gratuito. **O áudio é sempre a gravação original**; o som do Flow sai.
- Ajuste a sincronia **deslizando** o clipe dentro da sobra. Mudar a velocidade, só entre 95% e 105%.
- Iguale a cor plano a plano e depois ponha **um acabamento só** por cima de tudo.
- Título e letra entram aqui, com fonte de verdade. **Nunca peça texto à IA.**
- Ambiente bem baixo (água, grilos, passos), de áudio real CC0, só onde a canção respira.

🛑 **Lista final** no §10. Publicar em canal ou rede é passo do humano.

## 5. As regras de cinema

**Planos** [ofício]
1. **Um plano, uma ação, um ponto para olhar.** Se a descrição tem "e depois", são dois planos.
2. **Alterne tamanhos**: geral, médio, rosto, detalhe. Do detalhe direto ao geral dá impacto.
3. **Lente é distância emocional**: 24 a 28 mm para lugar e multidão; 35 a 50 mm para convívio; 75 a 100 mm para intimidade.
4. **Fique de um lado do eixo.** Quem anda para a direita continua andando para a direita no plano seguinte.
5. Entre dois planos da mesma pessoa, mude o tamanho ou pelo menos 30° de ângulo; senão, parece um pulo.
6. **Câmera na altura da criança** (0,9 a 1,2 m). Do alto, só para revelar o todo.
7. **Metade dos planos com a câmera parada.** Movimento tem motivo: revelar, aproximar, acompanhar.

**Corte e música**
8. **Corte pela letra e pela emoção; a batida é tempero.** Numa análise de 548 videoclipes, muitos cortes caem logo antes do tempo forte ([estudo](https://arxiv.org/pdf/2108.00970)).
9. **Não corte** enquanto um rosto ainda muda, um gesto não acabou ou a nota está sustentada.
10. **Duração** [ofício]: verso calmo, 3 a 5 s; estrofe, 2 a 3,5 s; refrão, 1,6 a 2,8 s; no auge, um plano longo depois de três curtos. Nunca menos de 1,5 s.
11. **Rima visual**: repita uma composição com outro sentido (rio de água, depois rio de lanternas).
12. **O silêncio é o melhor efeito especial.** Não preencha.

**Luz e emoção** [ofício]
13. Frente escura, meio iluminado, fundo claro. Contraluz dá beleza e esconde mãos e bocas, onde a IA erra.
14. **A emoção mora em quem reage.** Mostre quem escuta tanto quanto quem canta.
15. **Cantar sem boca**: costas, perfil, peito que respira, sombra na parede, pele do tambor, janela que acende. Não há no Flow recurso documentado para sincronizar boca com a nossa canção.

**Crianças pequenas**
16. Apresente o personagem de corpo inteiro antes do rosto de perto, e ligue os lugares por luz e som.
17. Não está provado que corte rápido faça mal: os estudos se contradizem ([revisão](https://pmc.ncbi.nlm.nih.gov/articles/PMC11044375)). Mas a criança pode se perder: teste com uma.
18. O que assusta nessa idade é a **aparência**: nada de rosto ameaçador na sombra. Escuro sempre com um ponto quente, e alívio em até 10 s.
19. **No máximo 3 clarões por segundo** ([WCAG](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html)). Cuidado com grades passando depressa diante da luz.

**Costuma dar certo com IA** [hipótese]: gota e círculos na água · luar no rio · rosto quieto com avanço lento · silhueta à janela · pés no chão molhado · janelas que se acendem · fila de lanternas do alto · lateral com 1 a 3 pessoas nítidas · sombra na parede · pano ao vento · céu clareando.
**Evite**: dedos tocando de perto · abraço ou entrega de objeto · mais de 3 rostos nítidos · canto de frente em rosto fechado · giro completo · dois lugares no mesmo clipe · espelho · texto.

## 6. Pedidos prontos

Troque o que está entre colchetes. **O bloco de estilo é o da obra**, copiado igual em todos os pedidos. Este é o de *Robin Hood*, resumido e adaptado a vídeo:

```
STYLE: handcrafted 3D paper-craft world, volumetric stop-motion paper puppets with full bodies, layered textured matte craft paper, visible cotton fibers and paper thickness, deep stage depth, soft shadows, warm storybook lighting, gentle family tone. NO black outlines, NO text, NO picture frame, full-bleed 16:9.
```

> O papel é o **material** do mundo, com volume e corpo inteiro que se mexe. Não é animação de recortes chapados em camadas, que o humano já recusou (2026-12-29).

**1. Ficha de personagem** (imagem)
```
Using image 1 as the exact character design, create a character sheet of the same adult [man/woman]: full body front view, three-quarter view and side view, plus one neutral head close-up. Same face, hair, skin tone, clothes and proportions in every view. Plain light grey background, even light, no props, no text.
[STYLE]
```

**2. Do rascunho ao quadro ilustrado** (imagem 1 = quadro do rascunho; 2 = estilo; 3 em diante = fichas)
```
Image 1 is the structure: keep exactly its camera, lens, horizon, framing, and the position, size and pose of every figure. Image 2 is the style. The red block figure is the character of image 3; the blue one is image 4.
Repaint image 1 as a finished scene in the style of image 2. Replace blocks and flat colours with real paper materials. Exactly [N] people. Light: [moonlight from the window on the right, one warm lamp on the left]. No grid, no text, no added objects.
[STYLE]
```

**3. Vídeo por quadros, caminho B** (quadro inicial ilustrado e, se preciso, o final)
```
One continuous shot, no cuts. Starting from the first frame, the camera [holds still / slowly pushes in / tracks left to right] at constant speed. [One single action.] Everyone else only breathes and sways gently. Characters, clothes, light and set stay unchanged. No dialogue, no music, no text.
[STYLE]
```

**4. Vídeo-guia, caminho A** (o MP4 limpo e sem som, a ilustração e as fichas)
```
Restyle this block animation as a finished scene that looks like the reference image. Use the video only as a guide for camera movement, layout and timing. The red figure is @[Nome1], the blue one is @[Nome2]. Replace every block with natural bodies, cloth, wood and stone made of paper. Same number of people. One continuous shot. Keep the camera and timing exactly the same. Keep everything else the same. No dialogue, no music, no text.
```

**5. Rascunho 3D** (ao agente, em português)
```
Leia docs/RECEITA-VIDEOCLIPE.md e a lista de planos do caderno. Faça o rascunho em Three.js dos planos [1 a 8]: formas simples, uma cor por personagem, lente e altura como na lista, 24 quadros por segundo, com a canção. Entregue a versão de ver e a versão limpa, um arquivo por plano com 12 quadros de sobra em cada ponta, e o PNG do primeiro, do meio e do último quadro.
```

## 7. Testes antes do primeiro clipe

### O que já foi testado (2026-12-30)
Três planos de *Esperançar*, operados por um agente no navegador da nuvem, na conta do humano, com autorização dele e teto de 65 créditos. **Gasto: 40.** Omni 1.2 Flash, 360p, duas tentativas cada.

| Plano | Caminho | Resultado | Créditos |
| :--- | :--- | :--- | ---: |
| 3, Cauã canta | B | 2 de 2 bons: rosto firme, boca suave, câmera que aproxima como pedido | 10 |
| 8, sete amigos na cela | B | 2 de 2 ótimos: sempre sete pessoas; todos erguem a cabeça e olham para Cauã | 6 |
| 26, a praça de cima | B | câmera perfeita, mas gente dura, com cara de boneco de bloco | 12 |
| 26, a praça de cima | C | 1 de 2 muito bom: subida exata, gente natural, roda que gira; 2 rodas em vez de 3. O outro entortou a perspectiva, porque a referência da vila era de frente | 12 |

- **Imagens** (Nano Banana 3): custo zero. Uma recusa no plano 3, que passou na outra tentativa, e três no quadro de Dona Rosa vista de cima ("políticas de fornecedores de conteúdo terceirizados"). Não insistimos nem reescrevemos; o plano saiu pelo caminho C.
- **Quadro final sozinho é recusado**: é preciso dar também o inicial.
- **Falta saber**: se 360p ampliado basta na tela grande, quanto custa ampliar nesta conta e se o rosto se mantém entre planos vizinhos. 
- **O humano não aprovou** (2026-12-30): "Os primeiros vídeos não ficaram tão bons". O que mais incomodou foi o plano 26: ela não gira, a cidade tomba no chão e Dona Rosa parece menina. Causas e pedidos corrigidos no [estado do clipe](cadernos/videoclipe-esperancar-estado.md) §5. Os "bons" da tabela são a avaliação do agente, e não a dele.

### A lista de testes
Cerca de **65 créditos**, que cabem nos créditos diários de dois dias. Faça na ordem e pare para decidir depois do 3.

| # | Teste | Responde | Créditos |
| :--- | :--- | :--- | :--- |
| 0 | Abrir o Flow e olhar: Omni 1.2 na lista? Aceita enviar vídeo? Que custo mostra? Os 50 diários aparecem? | o que vale nesta conta | 0 |
| 1 | Ilustrar 4 quadros do rascunho com as fichas | a composição se mantém? | 0 |
| 2 | **Vídeo-guia** de 5 s, só adultos, 2 tentativas em 360p | o caminho A funciona? | 10 |
| 3 | O mesmo plano por quadros: Omni 360p (5) e Veo Lite (10) | A ou B? qual modelo? | 15 |
| 4 | Ampliar o melhor para 1080p (0) e gerar um em 720p (15) | 360p ampliado basta? | 15 |
| 5 | Personagem criança: imagem (0), 3 s por quadros (3), 3 s com guia (3) | há recusa? | 6 |
| 6 | Dois planos vizinhos de 5 s, mesmas fichas | o rosto se mantém no corte? | 10 |
| 7 | Grande coro, 5 s | a multidão se deforma? | 5 |
| 8 | Adulto cantando, 4 s, deslizado sobre a voz | dá para mostrar a boca? | 4 |

**O caminho A passa** se a câmera acompanha o guia no começo, no meio e no fim, o número de pessoas é o mesmo e não sobra nenhum bloco. Se falhar nas duas tentativas, siga só com B.

### Quanto custa um clipe
Estimativa nossa: soma da duração de cada plano + 1 s, arredondada, com 2 ou 3 tentativas.

| | Planos | Omni 360p e ampliar | Omni 720p | Veo Lite (clipes de 4 s) |
| :--- | :--- | :--- | :--- | :--- |
| Primeira parte de *Esperançar*, 88 s (§8) | 31 | **270 a 400** | 800 a 1.200 | 620 a 930 |
| Canção inteira, 164 s | cerca de 54 | **475 a 715** | 1.430 a 2.140 | 1.080 a 1.620 |

Em 360p, as duas opções cabem num mês do plano Pro. Em 720p, a canção inteira não cabe nos 1.000 mensais.

## 8. Exemplo aplicado: *Esperançar*

Fontes: letra no [caderno da Parte 4](cadernos/robin-hood-parte-4.md) §1.3; tempos em `robin-hood/audio/cancoes/esperancar-master.json`; áudio em `robin-hood/audio/cancoes/esperancar-master.mp3` (164 s).

**Pedidos prontos**, plano a plano, com roteiro e custo: [caderno do clipe](cadernos/videoclipe-esperancar.md).

**Ideia**: *a canção é água: entra por qualquer fresta, e gota com gota vira mar.*
**Pergunta**: uma canção consegue atravessar um muro?
**Motivo**: o **círculo que se abre** (gota, tambor, roda de gente).
**Cor**: azul da noite → ilhas de âmbar (lampião, janelas, lanternas de papel) → praça toda acesa → azul com um ponto quente. Não amanhece: o sol é da segunda parte.

**O trecho**: a **primeira parte inteira**, de 0 a **85 s**, onde a própria gravação cai em silêncio [testado], e mais 3 s desse silêncio, que também é da gravação, para o título. Total: **88 s**, sem emenda, sem corte e sem ajuste de volume. É a mesma divisão que o livro usa: a Parte 1 da letra, cantada no Cap. 59 (`robin-hood/audio/cancoes/esperancar-p4.json`).
**Medido no áudio, sem ouvir** [testado]: andamento perto de **102 BPM**, com oscilação (o caderno fala em 96, de uma versão anterior); a voz entra em ~0,9 s.

### Elenco e referências
Caminhos dentro de `robin-hood/imagens/`.

| Quem | Como é | Use | Cuidado |
| :--- | :--- | :--- | :--- |
| **Cauã** | **adulto**, pouco mais de 20 anos, indígena, cabelo liso no ombro, túnica de linho cru | `parte-4/p0-real.webp`; na cela, `parte-5/p7-real.webp` | na cela, **sem alaúde**; nunca cocar nem pintura |
| **Seu Juca** | velhinho de bigode branco, com gaita | `parte-5/p7-real.webp` | na Parte 4 ele tem outro rosto: não usar |
| **Mariana** | jovem negra, tranças longas, **capa e capuz marrons**, bolsinha de couro | `parte-5/p1-real.webp` | **não está na cela**: foge pelo riacho. O pano verde no braço só vem depois |
| **Robin** | chapéu verde com pena vermelha | `parte-5/p7-real.webp` | na cela, sem arco |
| **João, Tomé, Clara, Marta** | os outros presos | `parte-5/p7-real.webp` | João sem bastão na cela |
| **O rabequeiro** | senhor de cabelo branco e colete marrom, com rabeca | `parte-4/p17-stage-3.webp` | é a exceção à regra abaixo sobre as `p17-*` |
| **Bastião** | guarda grisalho e simpático, túnica cinza, chave | `parte-6/p3-real.webp` | |
| **Dona Rosa** | cerca de 50 anos, lenço ocre, avental remendado | `parte-6/p10-real.webp` | |
| **Davi** | jovem guarda, elmo pontudo, rosto à vista | `parte-5/p5-real.webp` | lança de pé, nunca apontada |
| **Grilo** | menino de 11 a 12 anos, túnica **verde** | `parte-6/p9-real.webp` | criança (§2): nunca em destaque atrás da grade |

**Não use como referência de gente** as imagens `parte-4/p17-*`: Grilo está pequeno e de amarelo, Robin tem arco, e na praça há sósias de quem está preso. Elas servem para a **luz**.
**Imagem de estilo** (o papel aparece bem): `parte-1/p9-real.webp`; de noite, `parte-5/p11-stage-2.webp`.
**Lugares**: cela, `parte-5/p7-real.webp`; praça à noite, `parte-4/p17-stage-3.webp`; riacho na mata, `parte-5/p1-real.webp`; portão, `parte-5/p12-real.webp`, refeito à noite.
**Falta criar**: fichas em fundo liso, a gota, a semente e o broto, a roda d'água à noite, o portão à noite e os cenários vazios.

### O vídeo de 88 segundos: a primeira parte inteira
A história do trecho é a do Cap. 59: **uma voz sozinha na cela vira a vila inteira cantando, e o portão continua fechado.** Câmera parada, salvo quando indicado. Os tempos são os da gravação.

| # | Tempo | Verso | Plano e lente | O que acontece | Luz | Corte |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | 0 a 3,05 | noite fica longa | detalhe do alto, 62 mm | uma gota cai na poça da cela; círculos se abrem | azul | ondas viram ondas |
| 2 | a 6,74 | vila calada, corre o rio | grande geral, 27 mm | o rio corre sob a lua, ao lado da vila apagada; na cadeia, à direita, uma janela acesa | azul | da janela para o lampião |
| 3 | a 10,40 | terra bem molhada | **rosto**, quase de perfil, 72 mm, avanço lento | Cauã, de olhos fechados, canta baixinho | lampião e lua | na respiração |
| 4 | a 12,88 | nessa terra, sem ter pressa | médio, 60 mm | Seu Juca, com a gaita na mão, sorri e a leva à boca | lampião | no gesto |
| 5 | a 15,08 | sementinha lá no escuro | detalhe, 85 mm | uma gota molha a semente na fresta da pedra | azul, brilho âmbar | a gota para o olhar |
| 6 | a 17,14 | com a força que desperta | **rosto**, 62 mm | Mestre Tomé, triste, vê a semente e quase sorri | âmbar | do olhar para a semente |
| 7 | a 21,62 | brota no chão mais duro | detalhe, 58 mm, que recua até 34 mm | o broto se abre; a câmera recua e mostra os amigos, de cabeça baixa, atrás dele | âmbar encosta no verde | depois da nota |
| 8 | a 23,50 | Esperançar | geral da cela, 28 mm | os amigos erguem o rosto juntos | lampião mais quente | na batida |
| 9 | a 25,36 | não é sentar pra esperar | médio, 36 mm | Mestre Tomé se levanta | âmbar | no gesto |
| 10 | a 29,54 | levantar, dar a mão, caminhar | costas, 40 mm | Clara e Mestra Marta, de mãos dadas, se põem de pé | contraluz da janela | na frase |
| 11 | a 32,16 | uma gotinha | **a mesma poça do 1** | uma gota só, um círculo só | azul e âmbar | círculo vira roda |
| 12 | a 34,66 | força de mar | do alto, 30 mm | os presos formam uma roda na cela | âmbar | na frase |
| 13 | a 38,76 | Esperançar | 28 mm, avanço | a câmera passa entre duas barras da janela, para a noite, e vê a vila apagada | âmbar fica para trás | na barra escura |
| 14 | a 41,44 | lá na feira | geral da praça vazia, 33 mm | uma janela se acende | azul, um ponto âmbar | luz para luz |
| 15 | a 43,20 | canta no moinho | geral, 29 mm | a roda d'água gira; a porta do moinho se ilumina | luar e uma porta âmbar | giro para giro |
| 16 | a 45,94 | quem canta junto do povo | americano, 50 mm | o rabequeiro sai pela porta acesa, tocando | porta acesa às costas | no passo |
| 17 | a 48,16 | nunca mais canta sozinho | americano, 42 mm, lateral para a esquerda | três vizinhos caminham lado a lado para a praça | ilhas de âmbar | cheio para vazio |
| 18 | a 50,56 | trancar a janela | detalhe, 44 mm | as folhas de madeira de uma janela se fecham; a luz escapa pela fresta | azul fecha | no baque |
| 19 | a 52,90 | fechar o portão | geral de baixo, 28 mm | as duas folhas do portão se encostam | fria | no baque |
| 20 | a 54,90 | não há grade nem muro | **rosto**, 52 mm | Bastião, sentado do lado de fora da grade, vira os olhos: ele ouviu | lampião de lado | pelo olhar |
| 21 | a 59,74 | que segure uma canção | grande geral, 28 mm, sobe | a câmera sobe pelo muro e revela a vila que se acende | azul vira âmbar | no tambor |
| 22 | a 61,48 | Esperançar | detalhe, 46 mm | a baqueta bate; gotas saltam da pele do tambor em círculo | âmbar | rima com o 1 |
| 23 | a 63,36 | não é sentar pra esperar | geral, 50 mm | Dona Rosa, sentada na soleira com uma lanterna, se levanta | porta acesa às costas | no gesto |
| 24 | a 67,42 | levantar, dar a mão, caminhar | silhuetas de costas, 36 mm | uma fila de mãos dadas entra na praça | contraluz das lanternas | na frase |
| 25 | a 70,94 | uma gotinha | do alto, 34 mm | Dona Rosa sozinha no meio da praça, com a lanterna na mão | um ponto âmbar | mesma câmera |
| 26 | a 75,76 | força de mar | **a mesma câmera do 25**, que sobe | as rodas de gente se fecham em volta dela; a praça toda acesa | âmbar em tudo | quando a voz acaba |
| 27 | a 78,10 | (instrumentos) | americano, 46 mm | longe, no riacho, Mariana de capuz marrom para, escuta e sorri | azul, luar na água | pelo som |
| 28 | a 80,50 | (instrumentos) | **rosto** de frente, 78 mm | Cauã abre os olhos e sorri | lampião | rima com o 3 |
| 29 | a 82,60 | (instrumentos) | detalhe, 42 mm | a bota de Bastião bate no chão, sem ele notar | lampião | fora da batida |
| 30 | a 85,00 | (último acorde) | geral, 34 mm | Davi, de guarda, olha para o portão **fechado**; do outro lado, a vila acesa | azul, uma linha âmbar | no silêncio |
| 31 | a 88,00 | (silêncio da gravação) | **a mesma poça do 1** | a última gota cai, agora com reflexo âmbar; do círculo surge o título | âmbar calmo | fim |

- **Está no livro**: quase tudo vem do Cap. 59, na ordem dele. O plano 27 é o Cap. 60 (o vento traz as vozes, e Mariana sorri no escuro), e o 30 é o Cap. 65 (Davi, no portão fechado, ouve o canto que sobe da vila).
- **Mariana aparece uma vez só**, e **a marcha não aparece**: o povo só sobe a colina na segunda parte da canção.
- **Nenhum plano depende de criança.** No 6, no 7, no 8, no 9 e no 12, Grilo fica ao lado do pai, entre os adultos. Outro bom lugar seria o 24 (crianças na fila).
- **Faltou plano?** Saem primeiro o 17, o 15 e o 29, e o vizinho se alonga.
- **Rimas**: 1, 11 e 31 usam a mesma câmera; 25 e 26 também; o rosto de Cauã abre (3) e fecha (28). Renderize juntos.
- Média de 2,8 s por plano. Os mais longos (7, 10, 13, 21 e 26) são os respiros.

**Escolhas do humano** (2026-12-29): o portão termina **fechado**; Mariana de **marrom**; música original, sem emenda, com a primeira parte inteira.

### A segunda parte, se um dia houver outro vídeo
De 89,5 s ao fim, também num trecho só (cerca de 24 planos). É a história da Parte 5 do livro.

| Canção | Parte | O que se vê | Energia |
| :--- | :--- | :--- | :--- |
| 89,5 a 109,3 | estrofes 5 e 6 | rio de lanternas na colina; Mariana de marrom, com o pano verde no braço; os muros; mães e guardas se reconhecem | 4 |
| 109,3 a 126,5 | refrão 3 | panos verdes; as lanças ficam de pé; a Rainha à janela | 4 |
| 127,8 a 137,5 | estrofe 7 | o sol nasce, em planos longos; o tom da música parece subir | 5 |
| 137,5 a 164,3 | refrão 4 | mar de gente; os rostos de volta; o sol no portão | 5 |

### O rascunho 3D dos 88 segundos (2026-12-30)
Pronto, com a canção original e os 31 planos, e **aprovado pelo humano** ("sim, ficou muito bom"). O código está em `tools/videoclipe/esperancar/`; uma cópia comprimida do vídeo e as imagens de trabalho também, em `kit/`. O que mudou da versão 2, e por quê:
- **O começo tinha 9 segundos sem ninguém** (semente e broto). Entrou o rosto de Mestre Tomé (6), e a câmera do broto agora recua até os amigos (7).
- **Cauã sumia depois do plano 3.** O rosto dele volta no 28, de olhos abertos: é a resposta ao começo.
- **A lanterna sozinha virou uma pessoa sozinha** (25): Dona Rosa, que se levanta no 23. A roda do 26 se fecha em volta de alguém que já conhecemos.
- **Lentes mais curtas nos detalhes.** Nas medidas do rascunho, 100 mm cortava a poça e a semente.

## 9. Notas técnicas [testado na nuvem]

**Renderizar o rascunho.** O código de *Esperançar* está em `tools/videoclipe/esperancar/` e serve de modelo; `npm install` ali dentro, com `node_modules` fora do Git. Na nuvem, o navegador é o do pacote `@sparticuz/chromium` (`playwright install` falha); no Windows, o Chrome instalado (não testado). Sem placa de vídeo: cerca de 0,2 s por quadro com blocos simples, e de 1,5 a 2 s com sombra, multidão e 17 personagens (os 88 s levaram 17 minutos). Divida os quadros entre 4 processos e veja amostras de **todos** os planos antes do render inteiro.
```js
const b = await chromium.launch({ // chromium vem de playwright-core; sparticuz, de @sparticuz/chromium
  executablePath: await sparticuz.executablePath(),
  args: [...sparticuz.args, '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  headless: true });
// a página expõe window.F(n): posiciona tudo pelo número do quadro, desenha e devolve o canvas em JPEG
```
A cena é função **só do número do quadro** (nada de relógio nem sorteio): assim qualquer processo faz qualquer quadro. Use `preserveDrawingBuffer: true`.

**Guia limpo de um plano**, sem som:
```bash
ffmpeg -i limpo.mp4 -vf "trim=start_frame=100:end_frame=281,setpts=PTS-STARTPTS" -an -r 24 -c:v libx264 -crf 14 -pix_fmt yuv420p p02_guia.mp4
```

**Áudio do vídeo de *Esperançar***: os primeiros 88 s da gravação, copiados sem recodificar:
```bash
ffmpeg -i robin-hood/audio/cancoes/esperancar-master.mp3 -t 88 -c copy primeira-parte.mp3
```

**Montar dois planos**, tirando a sobra de 12 quadros, com o áudio original. Para mais planos, repita o padrão:
```bash
ffmpeg -i p01.mp4 -i p02.mp4 -i primeira-parte.mp3 -filter_complex "
[0:v]scale=1920:1080,fps=24,trim=start_frame=12:end_frame=85,setpts=PTS-STARTPTS[a];
[1:v]scale=1920:1080,fps=24,trim=start_frame=12:end_frame=101,setpts=PTS-STARTPTS[b];
[a][b]concat=n=2:v=1:a=0,format=yuv420p[v]" -map "[v]" -map 2:a -shortest -c:v libx264 -crf 16 -c:a aac -b:a 256k corte.mp4
```

**Nomes**: `esp_p03_guia_v1.mp4`, `esp_p03_ini.png`, `esp_p03_ilustra_v2.png`, `esp_p03_t1_360.mp4`, `esp_p03_ok_1080.mp4`. No repositório entram a lista de planos, os pedidos, o código, as decisões e um kit leve de trabalho (o humano pediu tudo aqui, 2026-12-30). Clipes baixados e saídas da montagem ficam em `clipes/` e `saida/`, fora do Git.

**Versão em pé (9:16)**: não é recorte. Uma faixa vertical pega só um terço da largura, então os planos largos pedem segunda câmera no rascunho e clipe próprio.

## 10. Lista de checagem

**Cada plano** (um "não" nas cinco primeiras: refaça)
- [ ] Digo a ação numa frase, e ela acontece?
- [ ] O olho sabe para onde ir em meio segundo?
- [ ] Rosto, idade, roupa e objetos batem com a ficha?
- [ ] Lado da tela, luz e cor batem com a parte da canção?
- [ ] Mãos, pés, bocas e fundo sem deformação, quadro a quadro?
- [ ] Sobra pelo menos 1,5 s aproveitável?
- [ ] Nada assusta; ninguém é humilhado?

**O filme**
- [ ] Sem som, dá para contar a história? E uma criança conta?
- [ ] O motivo volta pelo menos três vezes, mudado?
- [ ] Há um respiro de verdade? Nem todo corte cai na batida?
- [ ] As miniaturas em fila mostram o caminho de cor?
- [ ] A música é a gravação original, num trecho só, do começo ao fim?
- [ ] Menos de 3 clarões por segundo?
- [ ] O título se lê no celular por 3 s?
- [ ] Antes de publicar: termos do Flow e do Lyria e regras do YouTube para conteúdo infantil e de IA, **na data**. A política de uso de IA do Google muda em 2027-01-05 ([página](https://policies.google.com/terms/generative-ai/use-policy)).

## 11. O que ainda não sabemos
- Se o Omni segue um guia de blocos e se 360p ampliado basta: testes 2 e 4.
- Os limites que só vimos em sites de terceiros, como o número de referências no vídeo.
- Os direitos de uso da canção gerada no Lyria e dos clipes do Flow, antes de qualquer uso comercial.

**Depois de cada teste ou clipe, corrija esta receita**: troque a [hipótese] pelo resultado, com a data, e anote a lição na lista abaixo.

### Lições
- **2026-12-30** (depois do primeiro teste): **teste na ordem do filme e mostre montado com a canção.** Escolhi as três cenas mais difíceis, soltas, e o humano não teve como julgar o clipe. E "girar devagar" não basta: diga quantas voltas, em quantos segundos e o que se vê em cada lado.
- **2026-12-30** (teste no Flow): imagem para rosto e grupo, texto para multidão e câmera que viaja. Cada arquivo enviado pedia uma permissão ao humano: junte tudo em pranchas e recorte dentro do Flow. O vídeo baixado fica no computador de quem está com o navegador; de um navegador na nuvem ele não chega ao agente.
- **2026-12-30**: a lista parecia boa no papel, mas o rascunho mostrou dois buracos: tempo demais sem gente e o cantor esquecido. Antes do Flow, conte em que planos aparece um rosto e quanto tempo o filme passa sem nenhum.
- **2026-12-29**: a versão 1 emendava quatro trechos da canção para caber em 60 s, e o humano reprovou: "Ficou horrível. Tem que usar a música original." O tempo do vídeo nasce da música, e não o contrário.
- **2026-12-29**: um rascunho só com planos abertos mostra um lugar, mas não faz sentir ninguém. Todo rascunho precisa de rosto e de detalhe desde a primeira versão.
- **2026-12-29**: recorte 2D das ilustrações em camadas foi recusado pelo humano ("animação de colagem, completamente estática").
- **2026-12-25**: nos três clipes feitos pela API para *Viagem*, funcionou bem um personagem só, em fundo liso, com a mesma imagem no começo e no fim.
