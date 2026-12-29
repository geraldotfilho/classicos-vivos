# 🎬 Receita: videoclipe com IA a partir de um clássico vivo

**Versão 1, de 2026-12-29: uma primeira sugestão**, pedida pelo humano. Nenhum clipe foi feito com ela ainda. Serve a qualquer obra da coleção que tenha uma canção gravada; o exemplo aplicado é *Esperançar*, de *Robin Hood* (§8). Nasceu de três estudos: a obra, a técnica (Google Flow com Three.js) e o cinema.

**Como ler as etiquetas.** Cada afirmação que pode falhar diz de onde veio:
**[oficial]** página do Google, lida em 2026-12-29 · **[testado]** feito aqui · **[relato]** terceiros, sem confirmação nossa · **[ofício]** prática de cinema · **[hipótese]** precisa de teste (§7).

## 1. A receita em um minuto

1. **A canção manda.** Ela já existe; tudo se mede nela.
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
| **Agente** (Claude ou Gemini) | mapa de tempos, lista de planos, rascunho 3D, pedidos prontos para copiar, montagem no FFmpeg, conferência |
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
| **B. Quadros** (o padrão) | o quadro inicial do rascunho vira ilustração; o Flow anima a partir dela, com a câmera descrita em texto. Quadro final também, se a câmera anda muito | quase todos os planos. É o caminho com menos dúvida |
| **A. Vídeo-guia** | envia-se o próprio rascunho em MP4, e o Omni troca os blocos pela aparência da ilustração | câmera difícil, **se passar no teste 2** |
| **C. Só texto e fichas** | descreve-se o plano em números (lente, altura, quem está onde, segundo a segundo), com as fichas | quando B "congela" o plano |

**Por que B é o padrão.** O Flow aceita o vídeo-guia [oficial], mas ninguém provou que o Omni troque bonecos de blocos por personagens sem perder a câmera [hipótese]. O autor do guia que inspirou esta receita não envia o MP4 do rascunho, porque o modelo copiava o boneco de blocos [relato, com outro gerador]. No caminho B, a aparência já está aprovada antes de gastar crédito. **A e B não se misturam no mesmo pedido** [relato].

### Crianças em cena: o maior risco do Flow
- **Está escrito** [oficial]: não se edita vídeo enviado de "menores identificáveis", e certos pedidos com menores podem ser recusados. **Não achamos** regra sobre criança desenhada.
- **Relatos**: bloqueios de crianças e até de personagens inventados, por engano.
- **Regra de trabalho**: o clipe tem de funcionar **sem nenhuma criança em destaque**. Criança aparece de costas, de longe ou no meio de adultos, em cena calma. Se o teste 5 passar, um ou outro plano ganha uma criança.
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

### Passo 1. Mapa de tempos (agente; o humano ouve)
- Parta do JSON da canção, com os tempos dos versos. Marque também o **silêncio**, a entrada de instrumentos, a mudança de tom e o primeiro tempo de cada compasso.
- **Meça o andamento na gravação**; não confie no que foi pedido ao Lyria. Canção gerada oscila: use os tempos marcados, e não um metrônomo fixo.
- Corte se conta em quadros, sempre desde o zero: `quadro = arredondar(segundos × 24)`. Somar durações arredondadas acumula erro.

### Passo 2. Ideia, motivo e cor (agente propõe; humano escolhe)
1. Complete a frase: "**esta canção é como ___, que ___**".
2. Tire dela **um motivo** que se desenhe em três tamanhos: detalhe, pessoa, multidão.
3. Escreva **a pergunta** que prende quem assiste. No trailer ela fica no ar, e o livro responde.
4. Dê a cada parte da canção **um verbo, uma cor, um tamanho de plano e uma energia de 0 a 5**. Partes vizinhas não podem ser iguais.

**Trailer ou clipe?** O trailer (45 a 60 s) tem um fio só e termina aberto. O clipe conta o arco inteiro, com respiros. **Comece pelo trailer**: custa menos da metade e ensina o mesmo.

### Passo 3. Lista de planos (agente)
Uma linha por plano, com: tempo na canção, verso, tamanho e lente, **uma** ação, câmera, luz, como corta para o próximo e se há criança. As regras de cinema estão no §5.
- Um verso, no máximo uma ideia visual.
- Desenhe o mapa do lugar e fixe os lados. Em *Esperançar*: palácio e cadeia à direita, aldeias à esquerda.
- Marque três **planos-âncora** (abertura, virada, final) e capriche neles primeiro.

### Passo 4. Rascunho 3D em Three.js (agente) 🛑
Blocos simples, sem textura, com a canção por cima. É aqui que se acerta o filme, de graça.
- **Uma cor forte por personagem**, sem repetir. O pedido ao Flow vai traduzir: "a figura vermelha é Robin".
- Lente, altura e distância de verdade, em metros. Ajuste em números: "câmera a 1,2 m", e não "mais baixa".
- **Duas saídas**: a versão de ver (com letra, número do plano e música) e a **limpa** (sem letreiro nem grade), que é a que vai para o Flow.
- Da versão limpa, um arquivo por plano com **12 quadros de sobra em cada ponta**, mais PNG do primeiro, do meio e do último quadro **desse arquivo** (com a sobra): é o PNG do primeiro que vira o quadro inicial.
- Multidão: 8 a 12 bonecos à frente; o resto, massa simples ao fundo.
- Renderiza na nuvem [testado]: §9.

🛑 **O humano assiste com som e depois sem som.** Pergunta única: "dá para entender a história?". Se puder, mostre a uma criança e peça que conte o que viu. Corte o que sobrar.

### Passo 5. Fichas e cenários (humano, no Flow; 0 crédito)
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
| Trailer de 60 s (§8) | 24 | **190 a 285** | 570 a 855 | 480 a 720 |
| Clipe de 164 s | cerca de 53 | **490 a 730** | 1.460 a 2.190 | 1.060 a 1.590 |

Em 360p, o trailer ou o clipe cabe num mês do plano Pro. Em 720p, o clipe inteiro não cabe nos 1.000 mensais.

## 8. Exemplo aplicado: *Esperançar*

Fontes: letra no [caderno da Parte 4](cadernos/robin-hood-parte-4.md) §1.3; tempos em `robin-hood/audio/cancoes/esperancar-master.json`; áudio em `robin-hood/audio/cancoes/esperancar-master.mp3` (164 s).

**Ideia**: *a canção é água: entra por qualquer fresta, e gota com gota vira mar.*
**Pergunta**: uma canção consegue atravessar um muro?
**Motivo**: o **círculo que se abre** (gota, tambor, roda de gente, sol).
**Cor**: azul da noite → ilhas de âmbar (janelas, lanternas) → ouro do amanhecer.

**Medido no áudio, sem ouvir** [testado]: andamento perto de **102 BPM**, com oscilação (o caderno fala em 96, de uma versão anterior); a voz entra em ~0,9 s; **silêncio de 85 a 89,5 s**; quatro tambores entre 89,6 e 91,4 s, os dois primeiros fracos; o tom parece subir em ~127,8 s, no verso do amanhecer; o som acaba em ~161,5 s.

### Elenco e referências
Caminhos dentro de `robin-hood/imagens/`.

| Quem | Como é | Use | Cuidado |
| :--- | :--- | :--- | :--- |
| **Cauã** | **adulto**, pouco mais de 20 anos, indígena, cabelo liso no ombro, túnica de linho cru | `parte-4/p0-real.webp`; na cela, `parte-5/p7-real.webp` | na cela, **sem alaúde**; nunca cocar nem pintura |
| **Seu Juca** | velhinho de bigode branco, com gaita | `parte-5/p7-real.webp` | na Parte 4 ele tem outro rosto: não usar |
| **Mariana** | jovem negra, tranças longas, túnica marrom, pano verde no braço, bolsinha de couro | `parte-5/p11-stage-2.webp` | **não está na cela**; de verde, só na mata |
| **Robin** | chapéu verde com pena vermelha | `parte-5/p7-real.webp` | na cela, sem arco |
| **João, Tomé, Clara, Marta** | os outros presos | `parte-5/p7-real.webp` | João sem bastão na cela |
| **Bastião** | guarda grisalho e simpático, túnica cinza, chave | `parte-6/p3-real.webp` | |
| **Dona Rosa** | cerca de 50 anos, lenço ocre, avental remendado | `parte-6/p10-real.webp` | |
| **Davi** | jovem guarda, elmo pontudo, rosto à vista | `parte-5/p5-real.webp` | lança sempre de pé |
| **Grilo** | menino de 11 a 12 anos, túnica **verde** | `parte-6/p9-real.webp` | criança (§2): nunca em destaque atrás da grade |

**Não use como referência de gente** as imagens `parte-4/p17-*`: Grilo está pequeno e de amarelo, Robin tem arco, e na praça há sósias de quem está preso. Elas servem para a **luz**.
**Imagem de estilo** (o papel aparece bem): `parte-1/p9-real.webp`; de noite, `parte-5/p11-stage-2.webp`.
**Lugares**: cela, `parte-5/p7-real.webp`; praça à noite, `parte-4/p17-stage-3.webp`; estrada de lanternas, `parte-5/p11-stage-2.webp`; portão, `parte-5/p12-real.webp` e, com sol, `parte-5/p12-amanhecer.webp`.
**Falta criar**: fichas em fundo liso, a gota, os cenários vazios e, para o clipe inteiro, o broto.

### Trailer de 60 segundos
O áudio usa quatro trechos: **A** 0 a 10,1 s · **B** 48,06 a 67,42 s · silêncio de 1,3 s · **C** 89,5 a 100,4 s · **D** 146,3 a 161,5 s. A emenda técnica funciona [testado]; **se soa bem, só o ouvido humano diz**, sobretudo a passagem de C para D, que sobe de tom. Comando no §9.

Câmera parada, salvo quando indicado. Os tempos são os do trailer.

| # | Tempo | Verso | Plano e lente | O que acontece | Luz | Corte |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | 0 a 3,05 | noite fica longa | detalhe do alto, 100 mm | uma gota cai na poça da cela; círculos se abrem | azul | ondas viram ondas |
| 2 | a 6,70 | vila calada, corre o rio | grande geral, 28 mm | o rio corre sob a lua; vila apagada; uma fresta âmbar na cadeia, à direita | azul | âmbar para âmbar |
| 3 | a 10,30 | terra bem molhada | rosto de perfil, 50 mm, avanço lento | Cauã, de olhos fechados, ergue o rosto | lamparina e lua | na respiração |
| 4 | a 12,75 | trancar a janela | detalhe de baixo, 35 mm | uma nuvem apaga a lua atrás da grade | azul fecha | escuro para escuro |
| 5 | a 15,10 | fechar o portão | geral de baixo, 28 mm | as duas folhas do portão se encostam | fria | no baque |
| 6 | a 17,10 | não há grade nem muro | rosto, 75 mm | Seu Juca levanta os olhos: ele ouviu | volta o âmbar | pelo olhar |
| 7 | a 19,75 | que segure uma canção | 24 mm, avanço | a câmera passa entre duas barras, para a noite | azul, um ponto âmbar | na barra escura |
| 8 | a 21,95 | (instrumentos) | geral da vila, 35 mm | três janelas se acendem, uma por vez | ilhas de âmbar | pouco antes da batida |
| 9 | a 23,70 | Esperançar | detalhe, 85 mm | a baqueta bate; gotas saltam da pele do tambor em círculo | âmbar | rima com o 1 |
| 10 | a 25,60 | não é sentar | médio, 40 mm | Dona Rosa, sentada na soleira, se levanta | porta às costas | no gesto |
| 11 | a 28,10 | dar a mão | silhuetas de costas, 50 mm | duas pessoas, já de mãos dadas, dão um passo | contraluz | no passo |
| 12 | a 29,66 | caminhar | rente ao chão, 35 mm, lateral para a direita | botas cruzam poças | reflexos | **seco, no silêncio** |
| 13 | a 32,27 | silêncio e tambor | rosto, 85 mm | Cauã abre os olhos: ouve algo longe | uma chama | no 3º tambor |
| 14 | a 34,89 | sem ter medo | grande geral, 28 mm, **mesma câmera do 2** | no lugar do rio de água, um rio de lanternas | azul e âmbar | na frase |
| 15 | a 37,23 | gente de cada aldeia | médio, 50 mm, lateral para a direita | três caminhantes, lanternas fechadas, pano verde no braço | âmbar | no passo |
| 16 | a 39,47 | a verdade na frente | americano, 40 mm, câmera recua | Mariana vem com a bolsinha das provas | recorte frio | olhar, e o que ela vê |
| 17 | a 41,89 | estrada cheia | por cima dos ombros, 28 mm | ao fundo, o portão **fechado** | âmbar e pedra | cheio para vazio |
| 18 | a 45,19 | uma gotinha | detalhe, 100 mm | uma gota incha na barra da janela e cai | nasce o ouro | na queda |
| 19 | a 47,33 | força de mar | grande geral do alto, 24 mm, sobe | a luz do sol avança sobre a colina cheia de gente | ouro | no impacto |
| 20 | a 49,10 | Esperançar | detalhe, 60 mm | a bota de Bastião marca o ritmo (humor) | ouro de lado | fora da batida |
| 21 | a 50,79 | Esperançar | rosto de baixo, 75 mm | Davi, de elmo, reconhece alguém e sorri | sol atrás | na frase |
| 22 | a 53,73 | Esperançar | costas, 40 mm, avanço lento | Cauã à janela; os amigos se juntam | silhueta | luz para luz |
| 23 | a 56,10 | acorde final | geral de frente, 35 mm | portão fechado; a linha de luz entre as folhas fica mais forte | ouro | segura |
| 24 | a 60,00 | (água) | a mesma poça do 1, agora dourada | a última gota; do círculo surge o título | ouro calmo | fim |

- **Nenhum plano depende de criança.** Se o teste 5 passar, bons lugares são o 10 (uma menina se levanta), o 11 (avó e neto) e o 21 (menino nos ombros do pai).
- **Faltou plano?** Saem primeiro o 15, o 21 e o 10, e o vizinho se alonga.
- Os planos 2 e 14, 1 e 24, 9 e 1 são **rimas**: renderize os pares com a mesma câmera.
- Média de 2,5 s por plano: é rápido. Se uma criança se perder no rascunho, tire planos.

🛑 **Duas escolhas do humano**, já preenchidas com a sugestão:
1. **O portão termina fechado**, como na Parte 5. Quem quiser vê-lo abrir vai ao livro. Alternativa: abri-lo, revelando a Parte 6.
2. **Mariana de marrom**, com o pano verde no braço, como na estrada da Parte 5. Alternativa: de verde.

### Esboço do clipe inteiro (164 s, cerca de 53 planos)

| Canção | Parte | O que se vê | Energia |
| :--- | :--- | :--- | :--- |
| 0 a 10,4 | estrofe 1 | gota, rio, Cauã | 1 |
| 10,4 a 21,6 | estrofe 2 | Seu Juca e a gaita; o broto na fresta da pedra; sair pela janela | 2 |
| 21,6 a 38,2 | refrão 1 | os presos se levantam um a um; a primeira janela acende | 3 |
| 38,8 a 48,2 | estrofe 3 | feira e moinho: a mesma canção passa de gesto em gesto | 3 |
| 48,2 a 59,7 | estrofe 4 | tudo se tranca; a luz escapa pelas frestas | 2 |
| 59,7 a 75,8 | refrão 2 | a roda na praça, vista do alto: o círculo | 4 |
| 75,8 a 85 | ponte | as luzes se apagam; volta à cela; o pé de Bastião | 1 |
| 85 a 89,5 | **silêncio** | uma lanterna se ergue no escuro | 0 |
| 89,5 a 109,3 | estrofes 5 e 6 | rio de lanternas; os muros; mães e guardas se reconhecem | 4 |
| 109,3 a 126,5 | refrão 3 | panos verdes; as lanças ficam de pé; a Rainha à janela | 4 |
| 127,8 a 137,5 | estrofe 7 | o sol nasce junto com a subida do tom, em planos longos | 5 |
| 137,5 a 164,3 | refrão 4 | mar de gente; os rostos de volta; portão, luz, gota | 5 |

### O que mudar no primeiro rascunho 3D
O rascunho de 2026-12-29 (21,75 s, 4 planos, de 10,4 a 32,15 s da canção) mostrou que o método funciona. O humano achou "interessante".
- **Manter**: a saída pela janela da cela, o azul contra o âmbar, a lateral baixa pelos músicos.
- **Mudar**: não há nenhum rosto de perto; a vila já aparece cheia aos 7 s e gasta a surpresa; o plano 4 repete o fim do 2; as quatro câmeras se movem; aos 6 s Cauã sai do quadro. Grilo deve vestir verde, Robin e João ficam sem arco nem bastão, e cada personagem precisa da sua cor.

## 9. Notas técnicas [testado na nuvem]

**Renderizar o rascunho.** Pacotes `three`, `@sparticuz/chromium` e `playwright-core`, instalados **fora do repositório** (`playwright install` falha na nuvem). Cerca de 0,2 s por quadro em 1080p, sem placa de vídeo; divida os quadros entre 4 processos.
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

**Áudio do trailer de *Esperançar*** (60 s, 1 dB mais baixo para não estourar):
```bash
ffmpeg -i robin-hood/audio/cancoes/esperancar-master.mp3 -filter_complex "[0]asplit=4[a][b][c][d];
[a]atrim=0:10.1,asetpts=PTS-STARTPTS,afade=t=out:st=9.8:d=0.3[A];
[b]atrim=48.06:67.42,asetpts=PTS-STARTPTS,afade=t=in:d=0.02,afade=t=out:st=19.18:d=0.18,adelay=10300:all=1[B];
[c]atrim=89.5:100.4,asetpts=PTS-STARTPTS,adelay=30990:all=1[C];
[d]atrim=146.3:161.5,asetpts=PTS-STARTPTS,adelay=41890:all=1[D];
[A][B][C][D]amix=inputs=4:normalize=0,volume=-1dB,apad=whole_dur=60,atrim=0:60[o]" -map "[o]" -b:a 256k trailer.mp3
```

**Montar dois planos**, tirando a sobra de 12 quadros, com o áudio original. Para mais planos, repita o padrão:
```bash
ffmpeg -i p01.mp4 -i p02.mp4 -i trailer.mp3 -filter_complex "
[0:v]scale=1920:1080,fps=24,trim=start_frame=12:end_frame=85,setpts=PTS-STARTPTS[a];
[1:v]scale=1920:1080,fps=24,trim=start_frame=12:end_frame=100,setpts=PTS-STARTPTS[b];
[a][b]concat=n=2:v=1:a=0,format=yuv420p[v]" -map "[v]" -map 2:a -shortest -c:v libx264 -crf 16 -c:a aac -b:a 256k corte.mp4
```

**Nomes**: `esp_p03_guia_v1.mp4`, `esp_p03_ini.png`, `esp_p03_ilustra_v2.png`, `esp_p03_t1_360.mp4`, `esp_p03_ok_1080.mp4`. Vídeo e imagem de trabalho **não entram no repositório**; lista de planos, pedidos e decisões, sim.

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
- [ ] As emendas do áudio foram ouvidas, no fone e no celular?
- [ ] Menos de 3 clarões por segundo?
- [ ] O título se lê no celular por 3 s?
- [ ] Antes de publicar: termos do Flow e do Lyria e regras do YouTube para conteúdo infantil e de IA, **na data**. A política de uso de IA do Google muda em 2027-01-05 ([página](https://policies.google.com/terms/generative-ai/use-policy)).

## 11. O que ainda não sabemos
- Se o Omni segue um guia de blocos, se 360p ampliado basta e se há recusa de criança desenhada: testes 2, 4 e 5.
- Se a emenda do áudio soa bem.
- Os limites que só vimos em sites de terceiros, como o número de referências no vídeo.
- Os direitos de uso da canção gerada no Lyria e dos clipes do Flow, antes de qualquer uso comercial.

**Depois de cada teste ou clipe, corrija esta receita**: troque a [hipótese] pelo resultado, com a data, e anote a lição na lista abaixo.

### Lições
- **2026-12-29**: um rascunho só com planos abertos mostra um lugar, mas não faz sentir ninguém. Todo rascunho precisa de rosto e de detalhe desde a primeira versão.
- **2026-12-29**: recorte 2D das ilustrações em camadas foi recusado pelo humano ("animação de colagem, completamente estática").
- **2026-12-25**: nos três clipes feitos pela API para *Viagem*, funcionou bem um personagem só, em fundo liso, com a mesma imagem no começo e no fim.
