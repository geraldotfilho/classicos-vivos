# 🎬 Caderno do videoclipe *Esperançar*: pedidos prontos para o Flow

> **Arquivo gerado** por `tools/videoclipe/esperancar/pedidos.mjs`. Mude lá e gere de novo; não edite aqui.

Os pedidos dos 31 planos da primeira parte da canção (88 s), na ordem de uso. Servem a uma pessoa ou a um agente. O método, as regras e os resultados do teste estão na [receita](../RECEITA-VIDEOCLIPE.md); a lista de planos com tempos e versos, no §8 dela.

**Situação (2026-12-30)**: planos 3, 8 e 26 gerados no teste. **Os outros 28 só depois do sim do humano**: 240 créditos com 2 tentativas cada um (120 com uma só).

## 1. Antes de abrir o Flow

1. **As imagens não estão no repositório.** Para refazê-las:
   - referências do livro (23): `python3 tools/videoclipe/esperancar/recortes.py <pasta>`;
   - quadros do rascunho: veja "Rascunho 3D" no §6.
2. Ajustes do vídeo: **Omni 1.2 Flash · 16:9 · 360p · x2**. Confira **360p e a duração antes de cada geração**: 1 crédito por segundo e por tentativa. Imagem no Nano Banana 3 custou 0.
3. **Cada arquivo enviado pode pedir uma permissão.** Quem opera por um navegador de agente envia pranchas com várias imagens e recorta dentro do Flow (§5).
4. **Texto nunca vai para a IA**: título e letra entram na montagem.

### Regras para quem opera
- Recusou uma imagem ou um vídeo? Tente **uma** vez mais, igual. Depois pule, anote e proponha outro plano. **Nunca disfarce o pedido.**
- Criança (Grilo) só nos planos 7, 8, 9 e 12, calma, entre adultos. Se for recusada, use o quadro `_sem-grilo`, tire a linha dele do pedido e diminua em um o número de pessoas.
- **Conte as pessoas** antes de aprovar. É o erro mais comum e o mais barato de achar.
- Termos, caixas "Concordo", compra de créditos e troca de plano são sempre do humano.

## 2. Roteiro

### Etapa A. Imagens (0 crédito)
Peça x2 e escolha uma. A ordem importa: algumas imagens aprovadas viram referência de outras.

| Rodada | Planos |
| :--- | :--- |
| 1. O que serve de base para o resto | 1, 2, 5, 17, 19 |
| 2. A cela | 4, 6, 9, 10, 12, 20, 28, 29 |
| 3. A semente e a poça | 7 (início e fim), 11, 31 |
| 4. A vila e o castelo | 13 (início e fim), 14, 15, 18, 21 (início e fim), 30 |
| 5. A gente da vila e a mata | 16, 22, 23, 24, 27 |

O 25 e o 26 não têm imagem de partida: vão por texto e referências.

🛑 **Ponha todas em fila, na ordem do filme, e mostre ao humano antes de gastar crédito.** Mesmo rosto e roupa? A luz vai do azul ao âmbar? Quem anda para a esquerda continua para a esquerda?

### Etapa B. Vídeos (240 créditos com 2 tentativas)

| Rodada | Planos (segundos pedidos) | Créditos |
| :--- | :--- | ---: |
| 1. Os planos que carregam o filme | 1 (5 s), 13 (6 s), 28 (4 s), 25 (5 s) | 40 |
| 2. A cela | 4 (4 s), 6 (4 s), 9 (3 s), 10 (6 s), 12 (4 s), 20 (3 s), 29 (4 s) | 56 |
| 3. A semente e a poça | 5 (4 s), 7 (6 s), 11 (4 s), 31 (4 s) | 36 |
| 4. A vila e o castelo | 2 (5 s), 14 (4 s), 15 (3 s), 18 (4 s), 19 (4 s), 21 (6 s), 30 (4 s) | 60 |
| 5. A gente da vila e a mata | 16 (4 s), 17 (4 s), 22 (3 s), 23 (3 s), 24 (6 s), 27 (4 s) | 48 |

🛑 **Pare depois da rodada 1** e mostre. Se um plano falhar nas duas tentativas, não insista: anote e proponha outro desenho.

### Etapa C. Guardar e montar
Baixe a tentativa escolhida de cada plano com o nome `esp_pNN_ok.mp4`. Os segundos a mais são sobra para ajustar o corte. Montagem no §4 (passo 8) e no §9 da receita, sempre com a gravação original.

## 3. Quem é quem
As cores são as dos bonecos do rascunho. No pedido, descreva **o que se vê na referência**; nome próprio não ajuda a IA.

| Personagem | Boneco | Referência |
| :--- | :--- | :--- |
| Robin | verde-vivo, chapéu pontudo | `robin.png` |
| João | verde-oliva, grande | `joao.png` |
| Grilo (criança) | verde-limão, pequeno | `grilo.png` |
| Mestre Tomé | branco, barba escura | `tome.png` |
| Clara | vermelho | `clara.png` |
| Mestra Marta | roxo, coque cinza | `marta.png` |
| Cauã | laranja-amarelado, cabelo preto longo | `caua.png`, `caua-rosto.png` |
| Seu Juca | laranja-escuro, bigode branco | `juca.png` |
| Bastião | cinza | `bastiao.png` |
| Dona Rosa | laranja, cabeça amarela | `rosa.png` |
| Rabequeiro | verde-azulado, calvo | `rabequeiro.png` |
| Mariana | capuz marrom | `mariana.png`, `mariana-capuz.png` |
| Davi | azul-claro, elmo | `guarda.png` |
| Três vizinhos | rosa com coque; azul-claro de barba ruiva; amarelo de cachos brancos | nascem no plano 17 |

**Fichas**: no teste, os recortes do livro bastaram, sem ficha nova. Se um rosto mudar entre planos, faça a ficha com este pedido, trocando o que está entre colchetes, e use-a no lugar do recorte. O elenco inteiro numa imagem só (`elenco-cela.png`) serviu para sete pessoas.

```text
Using image 1 as the exact character design, create a character sheet of the same adult [man/woman]: full body front view, three-quarter view and side view, plus one neutral head close-up. Same face, hair, skin tone, clothes and proportions in every view. Plain light grey background, even light, no props, no text.
STYLE: handcrafted 3D paper-craft world, volumetric stop-motion paper puppets with full bodies, layered textured matte craft paper, visible cotton fibers and paper thickness, deep stage depth, soft shadows, warm storybook lighting, gentle family tone. No black outlines, no text, no picture frame, full-bleed 16:9.
```

**Cenários**: também saem dos recortes. `cela.png` (parede com lampião e janela), `praca.png`, `castelo.png`, `portao.png` (de dia: o pedido manda refazer à noite), `moinho.png` (idem), `riacho.png` e `papel.png`, que é a amostra do material e vai em quase todos. A lua da cela no livro é minguante; no clipe, é sempre cheia.
Se precisar de um cenário vazio:

```text
Using image 1 as the exact place, paint the same place EMPTY: same architecture, colours, materials and light, [at night, blue moonlight, one warm lamp on the left]. Remove every person and every animal and rebuild what was behind them. Eye-level wide view, nobody in the picture, no text.
STYLE: handcrafted 3D paper-craft world, volumetric stop-motion paper puppets with full bodies, layered textured matte craft paper, visible cotton fibers and paper thickness, deep stage depth, soft shadows, warm storybook lighting, gentle family tone. No black outlines, no text, no picture frame, full-bleed 16:9.
```

## 4. Os pedidos, plano a plano

### Plano 1. Uma gota cai na cela
0,00 a 3,05 s · Poça · pedir **5 s** · 10 créditos (x2) · quadro inicial

**Imagem.** Arquivos: `quadros-rascunho/esp_p01_ini.png` · `referencias/papel.png`

```text
Repaint the rough 3D block render as a finished storybook scene. The block render (a dark blue puddle seen from above) is the STRUCTURE: keep exactly its camera, framing and horizon, the shape of the puddle and the place of the round moon reflected in it.
A small, still puddle on the stone floor of a room at night, seen from above. Large worn paving stones around it. The water is layered translucent blue paper, smooth as a mirror, with the reflection of ONE full round moon in the upper right. Cool blue moonlight, the faintest amber glint on the wet stones. No people, no drops yet, no ripples. Match the matte paper texture of the stone wall and wooden door reference.
STYLE: handcrafted 3D paper-craft world, volumetric stop-motion paper puppets with full bodies, layered textured matte craft paper, visible cotton fibers and paper thickness, deep stage depth, soft shadows, warm storybook lighting, gentle family tone. No black outlines, no text, no picture frame, full-bleed 16:9.
```

**Vídeo, modo Frames.** Início: a imagem aprovada

```text
One continuous shot, no cuts. Static camera looking down at the puddle. Everything is still. At about one second a single clear drop falls and touches the water just below the reflected moon; one round ripple opens slowly to the edges, and the reflection trembles and settles. At about three seconds a second drop falls near the centre, with a second ripple. Only the drops and the water move. Handcrafted 3D paper-craft look, stop-motion paper puppets, visible paper fibers. No dialogue, no music, no text.
```

### Plano 2. A vila dorme. Só a cadeia, à direita, tem luz
3,05 a 6,74 s · Vila e castelo · pedir **5 s** · 10 créditos (x2) · quadro inicial

**Imagem.** Arquivos: `quadros-rascunho/esp_p02_ini.png` · `referencias/castelo.png` · `referencias/praca.png` · `referencias/papel.png`

```text
Repaint the rough 3D block render as a finished storybook scene. The block render (a village and a castle by a river at night) is the STRUCTURE: keep exactly its camera, framing and horizon, the village on the left, the castle wall and tower on the right, the river across the foreground and the small moon.
Wide view of a sleeping village at night. Village of timber-framed paper houses with blue roofs and strings of round paper lanterns, like the village at night reference. But here ALL the houses are dark and ALL the lanterns are off, blue in the moonlight. On the right, the stone castle of the castle reference; high on its tower ONE single barred window glows warm amber: the only warm light in the picture. In the foreground a calm river with moon glints. Dark hills, a few stars, a full round moon. No people. Match the matte paper texture of the stone wall and wooden door reference.
STYLE: handcrafted 3D paper-craft world, volumetric stop-motion paper puppets with full bodies, layered textured matte craft paper, visible cotton fibers and paper thickness, deep stage depth, soft shadows, warm storybook lighting, gentle family tone. No black outlines, no text, no picture frame, full-bleed 16:9.
```

**Vídeo, modo Frames.** Início: a imagem aprovada

```text
One continuous shot, no cuts. Static wide camera. The river flows slowly from left to right with soft moon glints. The single window on the castle tower on the right flickers gently, like a lantern. All the houses stay dark. Nobody appears. Handcrafted 3D paper-craft look, stop-motion paper puppets, visible paper fibers. No dialogue, no music, no text.
```

### Plano 3. Cauã começa a cantar, baixinho
6,74 a 10,40 s · Cela · pedir **5 s** · 10 créditos (x2) · quadro inicial · **feito no teste**

**Imagem.** Arquivos: `quadros-rascunho/esp_p03_ini.png` · `referencias/caua-rosto.png` · `referencias/caua.png` · `referencias/cela.png` · `referencias/papel.png`

```text
Repaint the rough 3D block render as a finished storybook scene. The block render (smooth mannequin with a plain orange shirt) is the STRUCTURE: keep exactly its camera, framing, head angle, pose and the empty wall on the left. The orange mannequin is Cauã, the young man in the two portrait references: adult man in his early twenties, warm bronze-brown skin, straight black shoulder-length hair, plain beige linen tunic with a small neck cord and a woven shoulder strap. Same face as the references. His eyes are gently closed, his face is turned to the left in near profile, his lips are slightly parted, singing very softly.
Exactly ONE person. Behind him only a plain stone wall, built like the stone wall reference with the lantern, at night: warm amber lantern light on his face from the left, cool blue moonlight on the back of his hair. No musical instrument. Match the matte paper texture of the stone wall and wooden door reference.
STYLE: handcrafted 3D paper-craft world, volumetric stop-motion paper puppets with full bodies, layered textured matte craft paper, visible cotton fibers and paper thickness, deep stage depth, soft shadows, warm storybook lighting, gentle family tone. No black outlines, no text, no picture frame, full-bleed 16:9.
```

**Vídeo, modo Frames.** Início: a imagem aprovada

```text
One continuous shot, no cuts. Starting from the first frame, the camera very slowly pushes in towards the man's face at constant speed. He keeps his eyes closed and sings softly: small, slow mouth movements in long vowels, a calm breath in the chest, his chin lifting slightly. Lantern light flickers gently. Face, hair, clothes, light and wall stay unchanged. One person only. Handcrafted 3D paper-craft look, stop-motion paper puppets, visible paper fibers. No dialogue, no music, no text.
```

### Plano 4. Seu Juca acompanha na gaita
10,40 a 12,88 s · Cela · pedir **4 s** · 8 créditos (x2) · quadro inicial

**Imagem.** Arquivos: `quadros-rascunho/esp_p04_ini.png` · `referencias/juca.png` · `referencias/cela.png` · `referencias/papel.png`

```text
Repaint the rough 3D block render as a finished storybook scene. The block render (a mannequin with white hair sitting on a wooden box) is the STRUCTURE: keep exactly its camera, framing and horizon, the empty wall on the left, the head angle and the pose.
Exactly ONE person, the dark orange mannequin with white hair and moustache: the cheerful old man with the fluffy white moustache, brown vest and beige shirt. He sits on a wooden box and holds a small silver harmonica in his lap with one hand, looking to the left at someone outside the picture, with a tender smile. Stone room at night, built like the lantern wall reference: warm amber light from one hanging lantern, cool blue moonlight from a small barred window. Every moon is a full round moon. Safe and gentle mood: no chains, no weapons. The window is not visible. Match the matte paper texture of the stone wall and wooden door reference.
STYLE: handcrafted 3D paper-craft world, volumetric stop-motion paper puppets with full bodies, layered textured matte craft paper, visible cotton fibers and paper thickness, deep stage depth, soft shadows, warm storybook lighting, gentle family tone. No black outlines, no text, no picture frame, full-bleed 16:9.
```

**Vídeo, modo Frames.** Início: a imagem aprovada

```text
One continuous shot, no cuts. Static camera. The old man listens for a moment, smiles, and slowly lifts the harmonica from his lap to his mouth; he closes his eyes and starts to play, his shoulders swaying gently. The harmonica covers his lips. One person only. Handcrafted 3D paper-craft look, stop-motion paper puppets, visible paper fibers. No dialogue, no music, no text.
```

### Plano 5. No chão de pedra, uma semente
12,88 a 15,08 s · Semente · pedir **4 s** · 8 créditos (x2) · quadro inicial

**Imagem.** Arquivos: `quadros-rascunho/esp_p05_ini.png` · `referencias/papel.png`

```text
Repaint the rough 3D block render as a finished storybook scene. The block render (a brown seed in a dark crack between stones) is the STRUCTURE: keep exactly its camera, framing and horizon, the crack crossing the picture, the seed in its centre and the blue water in the lower right corner.
Extreme close-up of a stone floor at night. One small brown seed, smooth and oval, rests in a crack between two paving stones, on a little dark earth. The edge of a puddle in the lower right corner. Cool blue light, with a small warm amber glow on the seed. No plant yet, no people. Match the matte paper texture of the stone wall and wooden door reference.
STYLE: handcrafted 3D paper-craft world, volumetric stop-motion paper puppets with full bodies, layered textured matte craft paper, visible cotton fibers and paper thickness, deep stage depth, soft shadows, warm storybook lighting, gentle family tone. No black outlines, no text, no picture frame, full-bleed 16:9.
```

**Vídeo, modo Frames.** Início: a imagem aprovada

```text
One continuous shot, no cuts. Static camera, shallow depth of field. At about one and a half seconds a single drop of water falls from above onto the seed, breaks into tiny droplets, and the earth around it turns darker. The seed shines with a small amber glow. It does not sprout. Handcrafted 3D paper-craft look, stop-motion paper puppets, visible paper fibers. No dialogue, no music, no text.
```

### Plano 6. Mestre Tomé vê a semente
15,08 a 17,14 s · Cela · pedir **4 s** · 8 créditos (x2) · quadro inicial

**Imagem.** Arquivos: `quadros-rascunho/esp_p06_ini.png` · imagem aprovada do plano 8 · `referencias/tome.png` · `referencias/papel.png`

```text
Repaint the rough 3D block render as a finished storybook scene. The block render (a mannequin with a dark beard) is the STRUCTURE: keep exactly its camera, framing and horizon, the framing from the chest up, the bowed head and the eyes looking down.
Exactly ONE person, the white mannequin with dark beard: the strong Black man with a short beard and a white apron: the same man, clothes and light as in the illustrated picture of the room, where he sits in the middle of the bench. He is SITTING, head slightly bowed, looking down at the floor in front of him: tired and thoughtful, not crying. Plain stone wall behind him, warm amber lantern light from above. Match the matte paper texture of the stone wall and wooden door reference.
STYLE: handcrafted 3D paper-craft world, volumetric stop-motion paper puppets with full bodies, layered textured matte craft paper, visible cotton fibers and paper thickness, deep stage depth, soft shadows, warm storybook lighting, gentle family tone. No black outlines, no text, no picture frame, full-bleed 16:9.
```

**Vídeo, modo Frames.** Início: a imagem aprovada

```text
One continuous shot, no cuts. Static camera. The man looks down at the floor; his eyes stop on something small there and open a little wider; his brow softens and the beginning of a smile appears. Slow and quiet. His mouth stays closed. One person only. Handcrafted 3D paper-craft look, stop-motion paper puppets, visible paper fibers. No dialogue, no music, no text.
```

### Plano 7. O broto nasce na pedra
17,14 a 21,62 s · Semente · pedir **6 s** · 12 créditos (x2) · quadro inicial e final · criança em cena

**Imagem inicial.** Arquivos: `quadros-rascunho/esp_p07_ini.png` · imagem aprovada do plano 5 · `referencias/papel.png`

```text
Repaint the rough 3D block render as a finished storybook scene. The block render (a brown seed in a dark crack between stones) is the STRUCTURE: keep exactly its camera, framing and horizon, the crack, the seed in the centre, the wet round stain and the blue water in the lower right corner.
The illustrated picture of the seed is the SAME seed and the SAME stones a moment earlier: same colours and materials. Now the earth around the seed is wet and dark, and the amber glow is a little stronger. No plant yet, no people. Match the matte paper texture of the stone wall and wooden door reference.
STYLE: handcrafted 3D paper-craft world, volumetric stop-motion paper puppets with full bodies, layered textured matte craft paper, visible cotton fibers and paper thickness, deep stage depth, soft shadows, warm storybook lighting, gentle family tone. No black outlines, no text, no picture frame, full-bleed 16:9.
```

**Imagem final.** Arquivos: `quadros-rascunho/esp_p07_fim.png` · quadro inicial aprovado do plano 7 · imagem aprovada do plano 8 · `referencias/papel.png` (sem a criança: `quadros-rascunho/esp_p07_fim_sem-grilo.png`)

```text
Repaint the rough 3D block render as a finished storybook scene. The block render (a tiny green sprout on the stone floor, with seated mannequins behind it) is the STRUCTURE: keep exactly its camera, framing and horizon, the low camera, the sprout in the foreground, the puddle on the right, and the place, size and pose of every figure. Ignore the thin strip of green at the far left edge.
The illustrated picture of the room is the CAST and the SET: same faces, hair, clothes, straw bench, wall, lantern and window. From left to right in the render:
1. large olive mannequin: the big bearded man with the olive hood and brown vest;
2. small lime-green mannequin: the boy with short dark curls and a leaf-green tunic, chest-high to the adults, calm, beside his father in the white apron;
3. white mannequin with dark beard: the strong Black man with a short beard and a white apron;
4. red mannequin: the young woman with the braided bun, red neckerchief and green dress;
5. purple mannequin: the older woman with the grey bun, green dress and white apron.
Exactly FIVE people, all SITTING with their heads bowed, thoughtful, not crying, softly out of focus. In sharp focus in front of them, a tiny green sprout with two open leaves grows from the crack in the stone, touched by amber light. Match the matte paper texture of the stone wall and wooden door reference.
STYLE: handcrafted 3D paper-craft world, volumetric stop-motion paper puppets with full bodies, layered textured matte craft paper, visible cotton fibers and paper thickness, deep stage depth, soft shadows, warm storybook lighting, gentle family tone. No black outlines, no text, no picture frame, full-bleed 16:9.
```

**Vídeo, modo Frames.** Início: imagem inicial · Fim: imagem final

```text
One continuous shot, no cuts. From the first frame to the last frame. The seed opens and a tiny green sprout slowly rises and unfolds two leaves. Then the camera glides straight back, low over the floor, at constant speed, until five seated friends appear behind the sprout, heads bowed, breathing quietly. The sprout stays in the foreground. Nobody stands up, nobody enters. Handcrafted 3D paper-craft look, stop-motion paper puppets, visible paper fibers. No dialogue, no music, no text.
```

### Plano 8. Os amigos levantam o rosto
21,62 a 23,50 s · Cela · pedir **3 s** · 6 créditos (x2) · quadro inicial · **feito no teste** · criança em cena

**Imagem.** Arquivos: `quadros-rascunho/esp_p08_ini.png` · `referencias/elenco-cela.png` · `referencias/cela.png` · `referencias/papel.png` (sem a criança: `quadros-rascunho/esp_p08_ini_sem-grilo.png`)

```text
Repaint the rough 3D block render as a finished storybook scene. The block render (coloured mannequins on a long straw bench) is the STRUCTURE: keep exactly its camera, framing, and the place, size and pose of every figure. The group picture is the CAST: same faces, hair and clothes. From left to right in the render:
1. bright green mannequin with pointed hat: the young man with the green hat and red feather;
2. large olive mannequin: the big bearded man with the olive hood and brown vest;
3. small lime-green mannequin: the boy with short dark curls and a leaf-green tunic, sitting calmly between the two men, chest-high to the adults;
4. white mannequin with dark beard: the strong Black man with a short beard and a white apron, here SITTING;
5. red mannequin: the young woman with the braided bun, red neckerchief and green dress;
6. purple mannequin: the older woman with the grey bun, green dress and white apron;
7. orange mannequin, STANDING at the right: the young man with straight black shoulder-length hair and beige linen tunic, softly singing.
Exactly SEVEN people. The old man with the white moustache is NOT in this picture. The six seated friends have their heads bowed, thoughtful, not crying. Nobody holds anything. No chains, no weapons, no instruments.
Stone room at night like the lantern wall reference: one hanging lantern on the wall giving warm amber light, a small window with three bars and a round full moon, stone floor with a small puddle at the bottom edge. Safe and gentle mood. Match the matte paper texture of the stone wall and wooden door reference.
STYLE: handcrafted 3D paper-craft world, volumetric stop-motion paper puppets with full bodies, layered textured matte craft paper, visible cotton fibers and paper thickness, deep stage depth, soft shadows, warm storybook lighting, gentle family tone. No black outlines, no text, no picture frame, full-bleed 16:9.
```

**Vídeo, modo Frames.** Início: a imagem aprovada

```text
One continuous shot, no cuts. Static camera with a barely perceptible push in. The six seated friends slowly raise their heads together and look towards the standing man who sings on the right; small hopeful smiles appear. The lantern light grows slightly warmer. Exactly seven people, nobody enters, leaves or stands up. Faces, clothes and room stay unchanged. Handcrafted 3D paper-craft look, stop-motion paper puppets, visible paper fibers. No dialogue, no music, no text.
```

### Plano 9. Mestre Tomé se levanta
23,50 a 25,36 s · Cela · pedir **3 s** · 6 créditos (x2) · quadro inicial · criança em cena

**Imagem.** Arquivos: `quadros-rascunho/esp_p09_ini.png` · imagem aprovada do plano 8 · `referencias/papel.png` (sem a criança: `quadros-rascunho/esp_p09_ini_sem-grilo.png`)

```text
Repaint the rough 3D block render as a finished storybook scene. The block render (coloured mannequins sitting on a long straw bench) is the STRUCTURE: keep exactly its camera, framing and horizon, and the place, size and pose of every figure.
The illustrated picture of the room is the CAST and the SET: same faces, hair, clothes, straw bench, wall, lantern and window. From left to right in the render:
1. large olive mannequin: the big bearded man with the olive hood and brown vest;
2. small lime-green mannequin: the boy with short dark curls and a leaf-green tunic, chest-high to the adults, calm, beside his father in the white apron;
3. white mannequin with dark beard: the strong Black man with a short beard and a white apron;
4. red mannequin: the young woman with the braided bun, red neckerchief and green dress;
5. purple mannequin: the older woman with the grey bun, green dress and white apron.
Exactly FIVE people, all SITTING, heads up, eyes bright, small hopeful smiles, lips softly parted as if singing. Nobody holds anything. Match the matte paper texture of the stone wall and wooden door reference.
STYLE: handcrafted 3D paper-craft world, volumetric stop-motion paper puppets with full bodies, layered textured matte craft paper, visible cotton fibers and paper thickness, deep stage depth, soft shadows, warm storybook lighting, gentle family tone. No black outlines, no text, no picture frame, full-bleed 16:9.
```

**Vídeo, modo Frames.** Início: a imagem aprovada

```text
One continuous shot, no cuts. Static camera. The man in the white apron, in the centre, leans forward and stands up in one calm, steady movement, straight and hopeful. The other four stay seated and turn their faces up towards him. Exactly five people, nobody enters or leaves. Handcrafted 3D paper-craft look, stop-motion paper puppets, visible paper fibers. No dialogue, no music, no text.
```

### Plano 10. Clara e Mestra Marta, de mãos dadas
25,36 a 29,54 s · Cela · pedir **6 s** · 12 créditos (x2) · quadro inicial

**Imagem.** Arquivos: `quadros-rascunho/esp_p10_ini.png` · imagem aprovada do plano 8 · `referencias/papel.png`

```text
Repaint the rough 3D block render as a finished storybook scene. The block render (two mannequins seen from behind, holding hands, and one singing at the right) is the STRUCTURE: keep exactly its camera, framing and horizon, and the place, size and pose of every figure.
The illustrated picture of the room is the CAST and the SET: same hair, clothes, wall, lantern, window and straw bench, seen here from closer.
1. red mannequin: the young woman with the braided bun, red neckerchief and green dress, on the left, seen from BEHIND;
2. purple mannequin: the older woman with the grey bun, green dress and white apron, in the centre, seen from BEHIND;
3. orange-yellow mannequin with long black hair: the young man in his early twenties with warm bronze-brown skin, straight black shoulder-length hair and beige linen tunic with a woven shoulder strap, STANDING at the right, facing us, softly singing with open arms.
Exactly THREE people. The two women hold hands between them. The straw bench behind them is empty. Blue moonlight from the window outlines their hair and shoulders; the lantern glows on the left. Match the matte paper texture of the stone wall and wooden door reference.
STYLE: handcrafted 3D paper-craft world, volumetric stop-motion paper puppets with full bodies, layered textured matte craft paper, visible cotton fibers and paper thickness, deep stage depth, soft shadows, warm storybook lighting, gentle family tone. No black outlines, no text, no picture frame, full-bleed 16:9.
```

**Vídeo, modo Frames.** Início: a imagem aprovada

```text
One continuous shot, no cuts. Static camera. The two women, seen from behind and holding hands, rise slowly to their feet together and stay standing side by side, swaying gently to a slow song; their hands stay joined all the time. The young man on the right keeps singing softly, looking at them. Moonlight outlines their hair. Exactly three people. Handcrafted 3D paper-craft look, stop-motion paper puppets, visible paper fibers. No dialogue, no music, no text.
```

### Plano 11. Uma gota só...
29,54 a 32,16 s · Poça · pedir **4 s** · 8 créditos (x2) · quadro inicial

**Imagem.** Arquivos: `quadros-rascunho/esp_p11_ini.png` · imagem aprovada do plano 1

```text
Use the illustrated puddle picture as it is: same camera, same puddle, same paving stones, same materials. Change ONLY the light: the reflected full round moon turns from white to pale amber, and a soft warm lantern glow falls on the wet stones around the puddle. The block render shows the exact place of the moon. No people, no drops, no ripples, no text.
STYLE: handcrafted 3D paper-craft world, volumetric stop-motion paper puppets with full bodies, layered textured matte craft paper, visible cotton fibers and paper thickness, deep stage depth, soft shadows, warm storybook lighting, gentle family tone. No black outlines, no text, no picture frame, full-bleed 16:9.
```

**Vídeo, modo Frames.** Início: a imagem aprovada

```text
One continuous shot, no cuts. Static camera looking down at the puddle. Everything is still. At about one second ONE single drop falls into the centre of the water, and one single round ripple, edged with amber light, opens slowly and evenly until it reaches the edges. No other drop. Only the water moves. Handcrafted 3D paper-craft look, stop-motion paper puppets, visible paper fibers. No dialogue, no music, no text.
```

### Plano 12. ...e juntos, uma roda
32,16 a 34,66 s · Cela · pedir **4 s** · 8 créditos (x2) · quadro inicial · criança em cena

**Imagem.** Arquivos: `quadros-rascunho/esp_p12_ini.png` · imagem aprovada do plano 8 · `referencias/elenco-cela.png` · `referencias/papel.png` (sem a criança: `quadros-rascunho/esp_p12_ini_sem-grilo.png`)

```text
Repaint the rough 3D block render as a finished storybook scene. The block render (eight coloured mannequins holding hands in a ring, seen from above) is the STRUCTURE: keep exactly its camera, framing and horizon, and the place, size and pose of every figure.
A camera high above the room, looking down. The two illustrated pictures are the CAST and the SET: same faces, hair, clothes, straw bench, lantern light and paving. Clockwise from the top of the ring:
1. bright green mannequin with pointed hat: the young man with the green hat and red feather;
2. large olive mannequin: the big bearded man with the olive hood and brown vest;
3. small lime-green mannequin: the boy with short dark curls and a leaf-green tunic, chest-high to the adults, calm, beside his father in the white apron;
4. white mannequin with dark beard: the strong Black man with a short beard and a white apron;
5. red mannequin: the young woman with the braided bun, red neckerchief and green dress;
6. purple mannequin: the older woman with the grey bun, green dress and white apron;
7. orange-yellow mannequin with long black hair: the young man in his early twenties with warm bronze-brown skin, straight black shoulder-length hair and beige linen tunic with a woven shoulder strap;
8. dark orange mannequin with white hair and moustache: the cheerful old man with the fluffy white moustache, brown vest and beige shirt.
Exactly EIGHT people, each one a whole separate person with natural paper-puppet proportions, joined hand in hand in one ring around the small puddle, faces turned slightly up, smiling. The puddle reflects a small full moon. Warm amber light. No chains, no weapons, no instruments. Match the matte paper texture of the stone wall and wooden door reference.
STYLE: handcrafted 3D paper-craft world, volumetric stop-motion paper puppets with full bodies, layered textured matte craft paper, visible cotton fibers and paper thickness, deep stage depth, soft shadows, warm storybook lighting, gentle family tone. No black outlines, no text, no picture frame, full-bleed 16:9.
```

**Vídeo, modo Frames.** Início: a imagem aprovada

```text
One continuous shot, no cuts. Static camera high above, looking down. The eight people hold hands and walk slowly sideways, turning the ring clockwise around the puddle with small, gentle dance steps. Hands never let go. Their long shadows turn with them. Exactly eight people. Handcrafted 3D paper-craft look, stop-motion paper puppets, visible paper fibers. No dialogue, no music, no text.
```

### Plano 13. A canção sai pela janela
34,66 a 38,76 s · Vila e castelo · pedir **6 s** · 12 créditos (x2) · quadro inicial e final

**Imagem inicial.** Arquivos: `quadros-rascunho/esp_p13_ini.png` · `referencias/cela.png` · `referencias/papel.png`

```text
Repaint the rough 3D block render as a finished storybook scene. The block render (a stone wall with a lantern and a barred window) is the STRUCTURE: keep exactly its camera, framing and horizon, the lantern on the left and the window with its bars and the moon behind them.
Exactly the wall of the lantern wall reference, at night: one hanging lantern on the left giving warm amber light, a square window with three dark vertical bars, and outside it a deep blue sky with stars and ONE full round moon. No people. Match the matte paper texture of the stone wall and wooden door reference.
STYLE: handcrafted 3D paper-craft world, volumetric stop-motion paper puppets with full bodies, layered textured matte craft paper, visible cotton fibers and paper thickness, deep stage depth, soft shadows, warm storybook lighting, gentle family tone. No black outlines, no text, no picture frame, full-bleed 16:9.
```

**Imagem final.** Arquivos: `quadros-rascunho/esp_p13_fim.png` · imagem aprovada do plano 2 · `referencias/papel.png`

```text
Repaint the rough 3D block render as a finished storybook scene. The block render (a village around a round square, seen from a hill at night) is the STRUCTURE: keep exactly its camera, framing and horizon, the round square in the centre, the ring of houses, the round mill with its water wheel in the lower left and the moon at the top.
The illustrated picture of the village by the river is the SAME village, now seen from high above: same houses, same blue roofs, same strings of lanterns. ALL windows are dark and ALL lanterns are off. Blue moonlight, dark hills and pine trees behind. No people. Match the matte paper texture of the stone wall and wooden door reference.
STYLE: handcrafted 3D paper-craft world, volumetric stop-motion paper puppets with full bodies, layered textured matte craft paper, visible cotton fibers and paper thickness, deep stage depth, soft shadows, warm storybook lighting, gentle family tone. No black outlines, no text, no picture frame, full-bleed 16:9.
```

**Vídeo, modo Frames.** Início: imagem inicial · Fim: imagem final

```text
One continuous shot, no cuts. From the first frame to the last frame. The camera glides forward at a calm, constant speed towards the barred window, rises slightly, passes cleanly between two of the bars without touching them, and floats out into the night, revealing the dark village below. The amber light stays behind. Smooth flight, no shake, nobody appears. Handcrafted 3D paper-craft look, stop-motion paper puppets, visible paper fibers. No dialogue, no music, no text.
```

### Plano 14. Na praça vazia, uma janela acende
38,76 a 41,44 s · Vila e castelo · pedir **4 s** · 8 créditos (x2) · quadro inicial

**Imagem.** Arquivos: `quadros-rascunho/esp_p14_ini.png` · `referencias/praca.png` · `referencias/papel.png`

```text
Repaint the rough 3D block render as a finished storybook scene. The block render (an empty village square at night) is the STRUCTURE: keep exactly its camera, framing and horizon, the houses, the strings of lanterns, the circles in the paving and the moon.
Village of timber-framed paper houses with blue roofs and strings of round paper lanterns, like the village at night reference. Eye-level view from the middle of the EMPTY square. ALL windows are dark and ALL lanterns are off. Blue moonlight, deep blue sky, full round moon. Wide paving of cut paper stones with faint circles. No people. Match the matte paper texture of the stone wall and wooden door reference.
STYLE: handcrafted 3D paper-craft world, volumetric stop-motion paper puppets with full bodies, layered textured matte craft paper, visible cotton fibers and paper thickness, deep stage depth, soft shadows, warm storybook lighting, gentle family tone. No black outlines, no text, no picture frame, full-bleed 16:9.
```

**Vídeo, modo Frames.** Início: a imagem aprovada

```text
One continuous shot, no cuts. Static camera. For one second nothing moves but the paper lanterns swaying in the breeze. Then ONE single upper window, on the house left of the centre, lights up in warm amber and its glow falls softly on the paving. All the other windows and all the lanterns stay dark. Nobody appears. Handcrafted 3D paper-craft look, stop-motion paper puppets, visible paper fibers. No dialogue, no music, no text.
```

### Plano 15. No moinho, outra luz
41,44 a 43,20 s · Vila e castelo · pedir **3 s** · 6 créditos (x2) · quadro inicial

**Imagem.** Arquivos: `quadros-rascunho/esp_p15_ini.png` · `referencias/moinho.png` · `referencias/praca.png` · `referencias/papel.png`

```text
Repaint the rough 3D block render as a finished storybook scene. The block render (a mill with a big water wheel beside a river at night) is the STRUCTURE: keep exactly its camera, framing and horizon, the place and size of the mill, the wheel, the door, the river in the foreground and the houses on the right.
The mill is made of the same stone, timber and wooden wheel as the mill reference, but at NIGHT. Its door and window are dark. Houses of the village at night reference on the right, one of them with a single lit window far away. Dark pine trees on the left, blue moonlight, full round moon, moon glints on the water. No people. Match the matte paper texture of the stone wall and wooden door reference.
STYLE: handcrafted 3D paper-craft world, volumetric stop-motion paper puppets with full bodies, layered textured matte craft paper, visible cotton fibers and paper thickness, deep stage depth, soft shadows, warm storybook lighting, gentle family tone. No black outlines, no text, no picture frame, full-bleed 16:9.
```

**Vídeo, modo Frames.** Início: a imagem aprovada

```text
One continuous shot, no cuts. Static camera. The big wooden wheel turns slowly and steadily, water running off its paddles into the river. At about one second the door of the mill and its small upper window light up in warm amber, and the glow falls on the grass. Nobody appears. Handcrafted 3D paper-craft look, stop-motion paper puppets, visible paper fibers. No dialogue, no music, no text.
```

### Plano 16. O rabequeiro sai tocando
43,20 a 45,94 s · Vizinhos · pedir **4 s** · 8 créditos (x2) · quadro inicial

**Imagem.** Arquivos: `quadros-rascunho/esp_p16_ini.png` · `referencias/rabequeiro.png` · `referencias/praca.png` · `referencias/papel.png`

```text
Repaint the rough 3D block render as a finished storybook scene. The block render (a mannequin with a fiddle in a lit doorway) is the STRUCTURE: keep exactly its camera, framing and horizon, the doorway, the step, the wooden porch post on the left and the place, size and pose of the figure.
Exactly ONE person, the teal mannequin with bald head: the smiling old man with white hair, white moustache and brown vest, playing his small rustic fiddle. He stands in the open doorway of a village house at night, warm golden light behind him, fiddle under his chin, bow on the strings. Village of timber-framed paper houses with blue roofs and strings of round paper lanterns, like the village at night reference. Only this doorway is lit. Match the matte paper texture of the stone wall and wooden door reference.
STYLE: handcrafted 3D paper-craft world, volumetric stop-motion paper puppets with full bodies, layered textured matte craft paper, visible cotton fibers and paper thickness, deep stage depth, soft shadows, warm storybook lighting, gentle family tone. No black outlines, no text, no picture frame, full-bleed 16:9.
```

**Vídeo, modo Frames.** Início: a imagem aprovada

```text
One continuous shot, no cuts. Static camera. The old man steps out of the bright doorway, down the low step, and walks calmly towards us while he plays the fiddle: the bow moves back and forth in long, slow strokes, his head tilted over the instrument, smiling. He stops at a medium distance, still playing. One person only. Handcrafted 3D paper-craft look, stop-motion paper puppets, visible paper fibers. No dialogue, no music, no text.
```

### Plano 17. Vizinhos vão chegando
45,94 a 48,16 s · Vizinhos · pedir **4 s** · 8 créditos (x2) · quadro inicial

**Imagem.** Arquivos: `quadros-rascunho/esp_p17_ini.png` · `referencias/praca.png` · `referencias/papel.png`

```text
Repaint the rough 3D block render as a finished storybook scene. The block render (three mannequins walking side by side to the left) is the STRUCTURE: keep exactly its camera, framing and horizon, and the place, size and pose of every figure.
Three ADULT neighbours walk to the LEFT across the village square at night. From left to right:
1. pink mannequin with bun: a woman of about forty with light golden skin, black hair in a bun, dusty-rose dress and grey shawl, carrying a small lantern;
2. light-blue mannequin with red beard: a man of about thirty-five with fair skin, ginger hair and beard, blue-grey tunic and brown trousers;
3. yellow mannequin with white curls: a Black man of about sixty with short white curls, mustard-yellow tunic and brown trousers.
Exactly THREE people, full bodies visible, smiling softly. Simple storybook village clothes. Village of timber-framed paper houses with blue roofs and strings of round paper lanterns, like the village at night reference. One upper window glows behind them; the lantern lights the paving in an amber pool. Match the matte paper texture of the stone wall and wooden door reference.
STYLE: handcrafted 3D paper-craft world, volumetric stop-motion paper puppets with full bodies, layered textured matte craft paper, visible cotton fibers and paper thickness, deep stage depth, soft shadows, warm storybook lighting, gentle family tone. No black outlines, no text, no picture frame, full-bleed 16:9.
```

**Vídeo, modo Frames.** Início: a imagem aprovada

```text
One continuous shot, no cuts. The camera tracks to the left at walking speed, beside the three neighbours, who walk calmly to the left, in step, looking ahead and at each other with small smiles. The lantern swings gently and its amber pool of light moves with them. Exactly three people; faces and clothes stay unchanged. Handcrafted 3D paper-craft look, stop-motion paper puppets, visible paper fibers. No dialogue, no music, no text.
```

### Plano 18. Podem fechar a janela...
48,16 a 50,56 s · Janela e portão · pedir **4 s** · 8 créditos (x2) · quadro inicial

**Imagem.** Arquivos: `quadros-rascunho/esp_p18_ini.png` · `referencias/praca.png` · `referencias/papel.png`

```text
Repaint the rough 3D block render as a finished storybook scene. The block render (an open window with wooden shutters) is the STRUCTURE: keep exactly its camera, framing and horizon, the window in the centre, the two open shutters and the flower box.
Front view of ONE window of a timber-framed village house at night. The two wooden shutters are wide open, each with a small heart-shaped cut-out. Behind the window only a warm golden glow, nobody there. Five round paper flowers, red, yellow and pink, in the box below. Cool blue light on the wall around it. No people. Match the matte paper texture of the stone wall and wooden door reference.
STYLE: handcrafted 3D paper-craft world, volumetric stop-motion paper puppets with full bodies, layered textured matte craft paper, visible cotton fibers and paper thickness, deep stage depth, soft shadows, warm storybook lighting, gentle family tone. No black outlines, no text, no picture frame, full-bleed 16:9.
```

**Vídeo, modo Frames.** Início: a imagem aprovada

```text
One continuous shot, no cuts. Static camera. The two wooden shutters swing slowly towards each other and close completely by the second second, with a soft stop. The room light keeps escaping: a thin golden line between the shutters and two small glowing hearts. The flowers tremble slightly. No hands, no people. Handcrafted 3D paper-craft look, stop-motion paper puppets, visible paper fibers. No dialogue, no music, no text.
```

### Plano 19. ...e o portão
50,56 a 52,90 s · Janela e portão · pedir **4 s** · 8 créditos (x2) · quadro inicial

**Imagem.** Arquivos: `quadros-rascunho/esp_p19_ini.png` · `referencias/portao.png` · `referencias/praca.png` · `referencias/papel.png`

```text
Repaint the rough 3D block render as a finished storybook scene. The block render (an open double iron gate in a stone wall) is the STRUCTURE: keep exactly its camera, framing and horizon, the low camera, the straight stone lintel, the two open gate leaves and the village far behind.
Seen from INSIDE the castle wall, at NIGHT: a tall double gate of dark wrought iron, made like the gate reference, its two leaves standing open inwards. Through the opening, far away, the village at night with a few lit windows. Cool blue moonlight on the stones. No people. Match the matte paper texture of the stone wall and wooden door reference.
STYLE: handcrafted 3D paper-craft world, volumetric stop-motion paper puppets with full bodies, layered textured matte craft paper, visible cotton fibers and paper thickness, deep stage depth, soft shadows, warm storybook lighting, gentle family tone. No black outlines, no text, no picture frame, full-bleed 16:9.
```

**Vídeo, modo Frames.** Início: a imagem aprovada

```text
One continuous shot, no cuts. Static low camera. The two iron gate leaves swing slowly towards each other and close at the centre by the second second, with a soft stop. Through the bars, far away, the small windows of the village keep glowing. No people. Handcrafted 3D paper-craft look, stop-motion paper puppets, visible paper fibers. No dialogue, no music, no text.
```

### Plano 20. Bastião, o carcereiro, ouve
52,90 a 54,90 s · Cela · pedir **3 s** · 6 créditos (x2) · quadro inicial

**Imagem.** Arquivos: `quadros-rascunho/esp_p20_ini.png` · imagem aprovada do plano 8 · `referencias/bastiao.png` · `referencias/papel.png`

```text
Repaint the rough 3D block render as a finished storybook scene. The block render (a grey mannequin sitting in front of iron bars, with coloured mannequins far behind) is the STRUCTURE: keep exactly its camera, framing and horizon, the bars, and the place, size and pose of every figure.
In front of the bars, large, at the right: the grey mannequin: the friendly middle-aged jailer with short brown hair going grey, grey stubble, grey tunic and brown belt, sitting on a stool, seen from the chest up, one arm resting. Kind and thoughtful face, looking to the right, away from the room.
Behind the bars, small and softly out of focus, the SAME room and friends of the illustrated picture, from left to right:
1. white mannequin with dark beard: the strong Black man with a short beard and a white apron, STANDING at the left edge;
2. red mannequin: the young woman with the braided bun, red neckerchief and green dress, sitting;
3. purple mannequin: the older woman with the grey bun, green dress and white apron, sitting;
4. orange-yellow mannequin with long black hair: the young man in his early twenties with warm bronze-brown skin, straight black shoulder-length hair and beige linen tunic with a woven shoulder strap, STANDING, singing.
Exactly FIVE people: one in front, four behind. Lantern light from the side on his face. Nobody is sad, nobody holds the bars. Match the matte paper texture of the stone wall and wooden door reference.
STYLE: handcrafted 3D paper-craft world, volumetric stop-motion paper puppets with full bodies, layered textured matte craft paper, visible cotton fibers and paper thickness, deep stage depth, soft shadows, warm storybook lighting, gentle family tone. No black outlines, no text, no picture frame, full-bleed 16:9.
```

**Vídeo, modo Frames.** Início: a imagem aprovada

```text
One continuous shot, no cuts. Static camera. The jailer sits still; then his eyes slowly move to the left, towards the singing behind him, his head turns a little, and his face softens: he is listening. His mouth stays closed. Behind the bars the four friends, out of focus, sway gently and sing. Exactly five people; the bars do not move. Handcrafted 3D paper-craft look, stop-motion paper puppets, visible paper fibers. No dialogue, no music, no text.
```

### Plano 21. Nenhum muro segura uma canção
54,90 a 59,74 s · Vila e castelo · pedir **6 s** · 12 créditos (x2) · quadro inicial e final

**Imagem inicial.** Arquivos: `quadros-rascunho/esp_p21_ini.png` · imagem aprovada do plano 19 · `referencias/papel.png`

```text
Repaint the rough 3D block render as a finished storybook scene. The block render (a closed iron gate in a stone wall) is the STRUCTURE: keep exactly its camera, framing and horizon, the low camera, the straight stone lintel and the closed gate.
The illustrated picture of the gate is the SAME gate and the SAME wall, now with the two leaves CLOSED and joined in the centre. Through the bars, far away, a few lit windows. Cool blue moonlight. No people. Match the matte paper texture of the stone wall and wooden door reference.
STYLE: handcrafted 3D paper-craft world, volumetric stop-motion paper puppets with full bodies, layered textured matte craft paper, visible cotton fibers and paper thickness, deep stage depth, soft shadows, warm storybook lighting, gentle family tone. No black outlines, no text, no picture frame, full-bleed 16:9.
```

**Imagem final.** Arquivos: `quadros-rascunho/esp_p21_fim.png` · quadro final aprovado do plano 13 · `referencias/praca.png` · `referencias/papel.png`

```text
Repaint the rough 3D block render as a finished storybook scene. The block render (a village around a round square, seen from high above, with a ring of tiny people) is the STRUCTURE: keep exactly its camera, framing and horizon, the round square, the houses, the mill, the river on the left and the ring of people.
The illustrated picture of the dark village from above is the SAME village, now WAKING UP: every window and every string of lanterns glows warm amber, and the square is a pool of golden light. In the square, tiny and far away, about forty adult villagers hold hands in two rings, natural paper-puppet bodies in earth, ochre, blue, terracotta and plum clothes. The river and the far roofs stay blue. Match the matte paper texture of the stone wall and wooden door reference.
STYLE: handcrafted 3D paper-craft world, volumetric stop-motion paper puppets with full bodies, layered textured matte craft paper, visible cotton fibers and paper thickness, deep stage depth, soft shadows, warm storybook lighting, gentle family tone. No black outlines, no text, no picture frame, full-bleed 16:9.
```

**Vídeo, modo Frames.** Início: imagem inicial · Fim: imagem final

```text
One continuous shot, no cuts. From the first frame to the last frame. The camera rises smoothly along the closed gate and the stone wall, goes over the top, and keeps rising and gliding forward while it looks down, revealing the village beyond. As it rises, windows and strings of lanterns light up one after another, from the near houses to the far ones, until the whole square glows, and a ring of tiny people slowly turns. One smooth crane move, no shake. Handcrafted 3D paper-craft look, stop-motion paper puppets, visible paper fibers. No dialogue, no music, no text.
```

### Plano 22. O tambor chama todo mundo
59,74 a 61,48 s · Vizinhos · pedir **3 s** · 6 créditos (x2) · quadro inicial

**Imagem.** Arquivos: `quadros-rascunho/esp_p22_ini.png` · `referencias/praca.png` · `referencias/papel.png`

```text
Repaint the rough 3D block render as a finished storybook scene. The block render (a drum seen from above, with the hands of a mannequin) is the STRUCTURE: keep exactly its camera, framing and horizon, the drum in the centre, the two hands and the two sticks.
A big village drum with a cream skin and a red wooden body, seen from above. Two strong brown hands of ONE adult drummer in a blue shirt hold two wooden sticks with round tips; only the arms and part of the chest are visible, NO face. Each hand has five fingers and holds one stick. Warm amber light, paving of cut paper stones around. Match the matte paper texture of the stone wall and wooden door reference.
STYLE: handcrafted 3D paper-craft world, volumetric stop-motion paper puppets with full bodies, layered textured matte craft paper, visible cotton fibers and paper thickness, deep stage depth, soft shadows, warm storybook lighting, gentle family tone. No black outlines, no text, no picture frame, full-bleed 16:9.
```

**Vídeo, modo Frames.** Início: a imagem aprovada

```text
One continuous shot, no cuts. Static camera from above. The two sticks beat the drum in turns, slow and steady, about two beats per second. At every beat a ring of small water drops jumps from the drum skin in a perfect circle, glowing amber, and falls back. The hands keep their shape. No face appears. Handcrafted 3D paper-craft look, stop-motion paper puppets, visible paper fibers. No dialogue, no music, no text.
```

### Plano 23. Dona Rosa se levanta e vai
61,48 a 63,36 s · Vizinhos · pedir **3 s** · 6 créditos (x2) · quadro inicial

**Imagem.** Arquivos: `quadros-rascunho/esp_p23_ini.png` · `referencias/rosa.png` · `referencias/praca.png` · `referencias/papel.png`

```text
Repaint the rough 3D block render as a finished storybook scene. The block render (a mannequin with a yellow head sitting on a doorstep) is the STRUCTURE: keep exactly its camera, framing and horizon, the lit doorway, the step, the long shadow on the wall and the place, size and pose of the figure.
Exactly ONE person, the orange mannequin with yellow head: the woman of about fifty with warm brown skin, dark curls under an ochre-yellow headscarf, terracotta dress and cream patched apron. She SITS on the stone doorstep of a village house at night, with a small glowing lantern in the hand at the right side of the picture, the open door full of golden light behind her. She smiles with quiet courage. Match the matte paper texture of the stone wall and wooden door reference.
STYLE: handcrafted 3D paper-craft world, volumetric stop-motion paper puppets with full bodies, layered textured matte craft paper, visible cotton fibers and paper thickness, deep stage depth, soft shadows, warm storybook lighting, gentle family tone. No black outlines, no text, no picture frame, full-bleed 16:9.
```

**Vídeo, modo Frames.** Início: a imagem aprovada

```text
One continuous shot, no cuts. Static camera. The woman lifts her head as if she heard a song, leans forward, and stands up from the doorstep in one calm movement, holding her lantern; she takes one step forward, smiling. The golden doorway glows behind her. One person only. Handcrafted 3D paper-craft look, stop-motion paper puppets, visible paper fibers. No dialogue, no music, no text.
```

### Plano 24. De mãos dadas, a vila inteira
63,36 a 67,42 s · Vizinhos · pedir **6 s** · 12 créditos (x2) · quadro inicial

**Imagem.** Arquivos: `quadros-rascunho/esp_p24_ini.png` · imagem aprovada do plano 17 · `referencias/rabequeiro.png` · `referencias/praca.png` · `referencias/papel.png`

```text
Repaint the rough 3D block render as a finished storybook scene. The block render (five mannequins seen from behind, holding hands, in front of a lit village) is the STRUCTURE: keep exactly its camera, framing and horizon, the five figures in a row, the people far behind and the lit houses.
Five ADULT villagers seen from BEHIND, holding hands in a row, walk away from us into the bright village square. From left to right:
1. light-blue mannequin: the ginger man in the blue-grey tunic, from the three neighbours picture;
2. purple mannequin with bun: the woman with the black bun and dusty-rose dress, from the same picture;
3. teal mannequin with white hair: the old man with white hair and brown vest, WITHOUT his fiddle;
4. yellow-green mannequin with white curls: the Black man with white curls and mustard-yellow tunic, from the three neighbours picture;
5. dark blue mannequin: a tall man of about thirty with dark brown skin, short black hair and a deep-blue shirt.
The five are dark silhouettes edged with golden light, no faces visible, empty hands joined. Beyond them, small, other adult villagers already dance in the square. Village of timber-framed paper houses with blue roofs and strings of round paper lanterns, like the village at night reference. Every window and lantern glows. Match the matte paper texture of the stone wall and wooden door reference.
STYLE: handcrafted 3D paper-craft world, volumetric stop-motion paper puppets with full bodies, layered textured matte craft paper, visible cotton fibers and paper thickness, deep stage depth, soft shadows, warm storybook lighting, gentle family tone. No black outlines, no text, no picture frame, full-bleed 16:9.
```

**Vídeo, modo Frames.** Início: a imagem aprovada

```text
One continuous shot, no cuts. The camera follows slowly behind the five people at walking speed. They walk away from us into the glowing square, hand in hand, in a gentle common rhythm; their hands never let go. Far ahead, a ring of villagers turns slowly. The lanterns sway. We never see the faces of the five. Handcrafted 3D paper-craft look, stop-motion paper puppets, visible paper fibers. No dialogue, no music, no text.
```

### Plano 25. Uma luz sozinha...
67,42 a 70,94 s · Roda · pedir **5 s** · 10 créditos (x2) · texto e referências

**Vídeo, modo Elementos.** Arquivos: `referencias/rosa.png` · imagem da praça vista de cima, do teste (plano 26, por imagem)

```text
SHOT SPEC, 5 seconds, one continuous shot, no cuts. The two images are references: the woman (face, ochre headscarf, terracotta dress, cream patched apron) and the village square seen from directly above (paving, houses, lanterns; ignore the people in it).
CAMERA: strict top-down view, looking straight down, 34 mm lens, fixed at 5 m height. No tilt, no pan, no rotation, no zoom.
FRAMING: only round cobblestone paving with pale stone circles. The woman is alone. She enters the centre from the bottom edge of the frame.
PEOPLE: exactly 1 woman, natural adult proportions, holding a small glowing lantern in one hand. Nobody else.
ACTION: 0.0 to 3.5 s she walks slowly to the exact centre of the circles; 3.5 to 5.0 s she stops there, turns her face up towards the camera and opens her free arm.
LIGHT: night, one small pool of amber light around her lantern, blue everywhere else.
LOOK: handcrafted 3D paper-craft, stop-motion paper puppets with natural bodies, matte paper with visible fibers, warm storybook mood. No dialogue, no music, no text.
```

### Plano 26. ...e juntos, força de mar
70,94 a 75,76 s · Roda · pedir **6 s** · 12 créditos (x2) · texto e referências · **feito no teste**

**Vídeo, modo Elementos.** Arquivos: `referencias/rosa.png` · imagem da praça vista de cima, do teste (plano 26, por imagem)

```text
SHOT SPEC, 6 seconds, one continuous shot, no cuts. The two images are references: the woman (face, ochre headscarf, terracotta dress, cream patched apron) and the village square seen from directly above (paving, houses, lanterns, rings of people).
CAMERA: strict top-down view, looking straight down, 39 mm lens. Height 5 m at 0.0 s, rising vertically with a smooth ease to 27 m at 4.5 s, then holding still until 6.0 s. No tilt, no pan, no rotation, no lateral drift.
FRAMING: at 0.0 s only the woman, alone, fills the centre of the frame on round cobblestone paving. At 2.0 s the first ring of people is fully visible. At 4.5 s three complete rings and the roofs and lit windows of four houses in the corners.
PEOPLE: 1 woman in the centre holding a small glowing lantern, face turned up, turning slowly in place. Around her, adult villagers holding hands in 3 concentric rings with empty paving between them: 11 people at 3.4 m, 18 at 5.9 m, 25 at 8.4 m.
ACTION: the inner and outer rings walk sideways clockwise, the middle ring counter-clockwise, slow festive steps. Hands never let go.
LIGHT: night, amber lantern light spreading from the centre until the whole square glows, soft blue at the edges.
LOOK: handcrafted 3D paper-craft, stop-motion paper puppets with natural bodies, matte paper with visible fibers, warm storybook mood. No dialogue, no music, no text.
```

### Plano 27. Longe dali, Mariana escuta
75,76 a 78,10 s · Mata · pedir **4 s** · 8 créditos (x2) · quadro inicial

**Imagem.** Arquivos: `quadros-rascunho/esp_p27_ini.png` · `referencias/mariana.png` · `referencias/mariana-capuz.png` · `referencias/riacho.png` · `referencias/papel.png`

```text
Repaint the rough 3D block render as a finished storybook scene. The block render (a hooded mannequin walking beside a stream in a dark wood) is the STRUCTURE: keep exactly its camera, framing and horizon, the figure on the left, the tree trunks, the stream at the bottom and the fireflies.
Exactly ONE person, the white mannequin with brown hood: the young adult Black woman with long dark braids, brown hooded cloak, cream tunic and leather pouch at her waist. Hood up, she walks to the right along the bank of a stream, calm and alert. STRICTLY no green on her clothes. Night wood like the forest reference: big trunks, ferns, a few glowing fireflies, moon glints on the water. Nobody else. Match the matte paper texture of the stone wall and wooden door reference.
STYLE: handcrafted 3D paper-craft world, volumetric stop-motion paper puppets with full bodies, layered textured matte craft paper, visible cotton fibers and paper thickness, deep stage depth, soft shadows, warm storybook lighting, gentle family tone. No black outlines, no text, no picture frame, full-bleed 16:9.
```

**Vídeo, modo Frames.** Início: a imagem aprovada

```text
One continuous shot, no cuts. Static camera. The young woman takes two slow steps to the right beside the stream, stops, and turns her head as if the wind brought her a distant song. She listens; a small smile slowly appears and her shoulders relax. Fireflies drift, water glints. Her mouth stays closed. One person only. Handcrafted 3D paper-craft look, stop-motion paper puppets, visible paper fibers. No dialogue, no music, no text.
```

### Plano 28. E a esperança volta aos olhos de Cauã
78,10 a 80,50 s · Cela · pedir **4 s** · 8 créditos (x2) · quadro inicial

**Imagem.** Arquivos: `quadros-rascunho/esp_p28_ini.png` · imagem aprovada do plano 3 · `referencias/caua-rosto.png` · `referencias/papel.png`

```text
Repaint the rough 3D block render as a finished storybook scene. The block render (a mannequin with long black hair, facing us with closed eyes) is the STRUCTURE: keep exactly its camera, framing and horizon, the frontal close framing and the calm, slightly bowed head.
Exactly ONE person: the SAME young man of the illustrated picture and of the portrait reference, now seen from the FRONT. Same face, hair, beige linen tunic and woven shoulder strap. His eyes are gently closed and his mouth is closed, peaceful. Plain stone wall behind him, warm amber lantern light, a thin blue edge of moonlight on his hair. Match the matte paper texture of the stone wall and wooden door reference.
STYLE: handcrafted 3D paper-craft world, volumetric stop-motion paper puppets with full bodies, layered textured matte craft paper, visible cotton fibers and paper thickness, deep stage depth, soft shadows, warm storybook lighting, gentle family tone. No black outlines, no text, no picture frame, full-bleed 16:9.
```

**Vídeo, modo Frames.** Início: a imagem aprovada

```text
One continuous shot, no cuts. Static camera. The young man takes a quiet breath, slowly opens his eyes, looks straight ahead just above the camera, and a warm, hopeful smile grows on his face. The lantern light becomes slightly brighter on his skin. His mouth stays closed. One person only; face, hair and clothes stay unchanged. Handcrafted 3D paper-craft look, stop-motion paper puppets, visible paper fibers. No dialogue, no music, no text.
```

### Plano 29. O pé de Bastião marca o ritmo
80,50 a 82,60 s · Cela · pedir **4 s** · 8 créditos (x2) · quadro inicial

**Imagem.** Arquivos: `quadros-rascunho/esp_p29_ini.png` · imagem aprovada do plano 20 · `referencias/bastiao.png` · `referencias/papel.png`

```text
Repaint the rough 3D block render as a finished storybook scene. The block render (the legs and boots of a seated grey mannequin, with a key on the belt) is the STRUCTURE: keep exactly its camera, framing and horizon, the low camera, the bars on the left, the boots, the hands and the hanging key.
Low view of the SAME jailer of the illustrated picture, sitting on his stool: only his legs, brown boots, hands and the hem of his grey tunic are visible, NO face. A big old brass key hangs from his belt at the right. Iron bars and the lit room behind. Stone floor. Exactly ONE person. Match the matte paper texture of the stone wall and wooden door reference.
STYLE: handcrafted 3D paper-craft world, volumetric stop-motion paper puppets with full bodies, layered textured matte craft paper, visible cotton fibers and paper thickness, deep stage depth, soft shadows, warm storybook lighting, gentle family tone. No black outlines, no text, no picture frame, full-bleed 16:9.
```

**Vídeo, modo Frames.** Início: a imagem aprovada

```text
One continuous shot, no cuts. Static low camera. One boot keeps its heel on the floor while the toe taps the stone softly in a slow, steady rhythm, about two taps per second, as if by itself; the brass key sways a little with it. Everything else is still. No face appears. One person only. Handcrafted 3D paper-craft look, stop-motion paper puppets, visible paper fibers. No dialogue, no music, no text.
```

### Plano 30. O portão continua fechado
82,60 a 85,00 s · Janela e portão · pedir **4 s** · 8 créditos (x2) · quadro inicial

**Imagem.** Arquivos: `quadros-rascunho/esp_p30_ini.png` · primeiro quadro aprovado do plano 21 · `referencias/guarda.png` · `referencias/praca.png` · `referencias/papel.png`

```text
Repaint the rough 3D block render as a finished storybook scene. The block render (a guard beside a closed iron gate, seen from inside the wall) is the STRUCTURE: keep exactly its camera, framing and horizon, the closed gate in the centre, the guard at the left, seen from behind, and the lit village far beyond the bars.
The illustrated picture of the gate is the SAME gate and wall: the gate is CLOSED. At the left, seen from BEHIND, the light-blue mannequin: the young guard in simple grey padded armour and a pointed grey helmet, standing calmly, his spear upright and at rest, looking at the gate. Far beyond the bars, very small, the village square glows amber, with a ring of tiny villagers dancing. Exactly ONE person in the foreground. Blue night on this side, one long line of amber light on the ground through the gate. Match the matte paper texture of the stone wall and wooden door reference.
STYLE: handcrafted 3D paper-craft world, volumetric stop-motion paper puppets with full bodies, layered textured matte craft paper, visible cotton fibers and paper thickness, deep stage depth, soft shadows, warm storybook lighting, gentle family tone. No black outlines, no text, no picture frame, full-bleed 16:9.
```

**Vídeo, modo Frames.** Início: a imagem aprovada

```text
One continuous shot, no cuts. Static camera. The gate stays CLOSED the whole time. The guard stands still and slowly turns his head a little towards the light, listening; his spear stays upright and does not move. Far beyond the bars the small ring of people turns and the lanterns glow. Quiet and hopeful. Handcrafted 3D paper-craft look, stop-motion paper puppets, visible paper fibers. No dialogue, no music, no text.
```

### Plano 31. A última gota, e o título
85,00 a 88,00 s · Poça · pedir **4 s** · 8 créditos (x2) · quadro inicial

**Imagem.** Arquivos: `quadros-rascunho/esp_p31_ini.png` · imagem aprovada do plano 1

```text
Use the illustrated puddle picture as it is: same camera, same puddle, same paving stones, same materials. Change ONLY the light: the whole floor is now bathed in calm warm amber lantern light, and the reflected full round moon is golden. The water stays deep blue. The block render shows the exact place of the moon. No people, no drops, no ripples, no text.
STYLE: handcrafted 3D paper-craft world, volumetric stop-motion paper puppets with full bodies, layered textured matte craft paper, visible cotton fibers and paper thickness, deep stage depth, soft shadows, warm storybook lighting, gentle family tone. No black outlines, no text, no picture frame, full-bleed 16:9.
```

**Vídeo, modo Frames.** Início: a imagem aprovada

```text
One continuous shot, no cuts. Static camera looking down at the puddle. At about one second one last drop falls into the centre of the water; one single golden ripple opens slowly to the edges, and then the water becomes perfectly still, like a mirror, and stays still until the end. Only the water moves. Leave the centre calm and empty. Handcrafted 3D paper-craft look, stop-motion paper puppets, visible paper fibers. No dialogue, no music, no text.
```

## 5. Operar o Flow: o que o teste ensinou (2026-12-30)
- **Modo Frames** exige o quadro inicial; o final é opcional, mas **só o final é recusado**. **Modo Elementos** aceita as referências sem quadro.
- **Prancha**: `python3 tools/videoclipe/esperancar/pranchas.py <kit> <saída>` junta os quadros e as referências em poucas imagens de 3840 x 2160. No Flow: abra a prancha, Editar, Cortar, 16:9 ou formato livre, arraste os cantos, Cortar imagem, Concluir. Depois, botão direito, "Incluir no comando", que leva a versão atual.
- **Uma geração leva cerca de um minuto.** Recusa não gasta crédito.
- **O arquivo baixado fica no computador de quem está com o navegador.** Num navegador de agente na nuvem, ele não chega ao projeto: o humano baixa pela conta dele.
- **Sair da conta** do humano no fim da sessão e conferir na página.

## 6. Arquivos

| O quê | Onde |
| :--- | :--- |
| Rascunho 3D (código) | `tools/videoclipe/esperancar/`: `base.js`, `sets.js`, `scene.js`, `go.mjs`, `beats.json`, `versos.json` |
| Lista de planos com os tempos | `tools/videoclipe/esperancar/planos.json` |
| Estes pedidos | `tools/videoclipe/esperancar/pedidos.mjs` |
| Referências e pranchas | `tools/videoclipe/esperancar/recortes.py`, `pranchas.py` |
| Vídeos e imagens de trabalho | fora do repositório |

**Rascunho 3D.** Copie a pasta para fora do repositório e instale os pacotes lá:
```bash
cp -r tools/videoclipe/esperancar ../rascunho && cd ../rascunho && npm install
FLOW=1 node go.mjs 8110 quadros-rascunho p              # quadros limpos (início, meio e fim), sem gente cortada na borda
FLOW=sem-crianca SO=7,8,9,12 node go.mjs 8110 quadros-rascunho p   # sem a criança: nomes com _sem-grilo
node go.mjs 8110 amostras q 13:0.5                     # um quadro com letreiro: plano 13, no meio
bash render.sh ../saida                                # o filme inteiro, com a canção, e um guia limpo por plano
```
