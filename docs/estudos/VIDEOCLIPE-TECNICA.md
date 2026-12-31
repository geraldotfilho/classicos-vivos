# Estudo 2 · Técnica: do rascunho 3D ao videoclipe no Google Flow

> Estudo de 2026-12-29, base da [receita de videoclipe](../RECEITA-VIDEOCLIPE.md). **Onde diferir, vale a receita**: o humano reprovou a emenda da canção e o trailer de 60 s que este estudo supõe, e o Flow já foi testado.
29/12/2026. Etiquetas: **[oficial]** página do Google · **[testado aqui]** · **[terceiros]** · **[hipótese]** a testar. Fontes numeradas no fim.

## Em cinco linhas
1. **O Flow aceita o rascunho em vídeo**: a edição de vídeo enviado com o Omni Flash 1.2 [oficial 1,2]. Que ele troque blocos por ilustração sem perder a câmera é [hipótese], e é o teste nº 1.
2. O gargalo não é crédito, é **recusa de cena com criança** e **consistência**. Faça primeiro os planos sem criança.
3. **Imagens custam 0 crédito** no Flow [oficial 5]: gaste tentativas em quadros ilustrados, não em vídeo.
4. Tente em **360p (1 crédito/s) e amplie até 1080p por 0 crédito** [oficial 3]. O clipe de 164 s cabe no mês.
5. O Flow não aceita a nossa canção como guia de boca. A sincronia vem do **corte no tempo certo**, na montagem.

## a. O Flow aceita o rascunho em vídeo?
**Sim, por dois caminhos diferentes:**

| | Editar vídeo enviado (**use este**) | Vídeo como "ingrediente" |
|---|---|---|
| Para quê | o clipe é a base; pede-se só o que muda | pessoa ou objeto do vídeo entra numa cena nova |
| Limite | .mov .mp4 .avi .wmv, até 60 s e 1 GB; acima de 30 s, aparar; trecho de até **15 s** no Pro [oficial 1] | até 3 clipes de 3 s na API; "funciona melhor com aparência de pessoas"; som ignorado [oficial 6] |
| Modelo e custo | só Omni Flash 1.2; igual ao de gerar: 3 créditos/s em 720p, 1 em 360p [oficial 3,4]; até 3 ajustes seguidos [oficial 1] | Omni Flash 1.2, mesmo custo |

- **Brasil e AI Pro**: o Brasil está na lista de países; a edição de vídeo enviado só é excluída no EEE, Suíça e Reino Unido [oficial 2]. Outra página diz "disponível em certos países" [oficial 1]: confirmar na conta dele.
- **Serve para rascunho?** O Google mostra os dois usos vizinhos: "transforme em filmagem realista, usando o desenho só como guia de movimento" e "aplique a pose e o movimento do vídeo ao personagem desta imagem" [oficial 7]. Não achei exemplo oficial, nem relato confiável, de blocos 3D no Omni.
- **A favor**: um apartamento virou noite no Omni 1.2 mantendo câmera, móveis e duração (8 s, 24 créditos) [terceiros 12]. Com **outro** modelo (Seedance 2.5), blocos coloridos + 2 quadros de estilo mantiveram o enquadramento, com texturas tremendo [terceiros 13].
- **Contra**: pedidos para mudar a câmera no Omni 1.2 falharam duas vezes [terceiros 14]. A câmera deve nascer certa no rascunho.
- **Não combina** com quadro inicial/final no mesmo pedido; aceita até 5 imagens de referência [terceiros 15].
- Proibido em qualquer região: editar vídeo enviado de "menores identificáveis" e editar ou gerar **o que as pessoas dizem** nele [oficial 2]. Envie o guia **sem áudio** e não peça fala nem letra.

**Se falhar**: quadro inicial (e final) do rascunho → ilustrar no Nano Banana → "Frames" no Omni ou no Veo Lite, câmera descrita em texto. É oficial e certo de existir [oficial 4].

## b. Modelos de vídeo no Flow hoje
O Omni 1.1 e os Veo 3.1 Fast/Quality saíram em 05/12/2026 [terceiros 16; o quadro oficial 4 já não os lista].

| | Omni Flash 1.2 | Veo 3.1 Lite |
|---|---|---|
| Duração | 3 a 15 s, de 1 em 1 | 4, 6 ou 8 s |
| Quadro inicial/final | sim, só na web | sim |
| Referências | sim; até 10 imagens [terceiros 15] | só em 8 s |
| Editar / estender | sim / sim, +3 a 10 s com até 3 imagens | não / não |
| Resolução | 360p ou 720p; ampliar até 1080p (4K só Ultra) | 720p |
| Créditos | 720p: 3/s até 10 s, **6/s do 11º ao 15º**; 360p: 1/s e 2/s | **10 por clipe**, qualquer duração |

[oficial 3,4]. Os dois fazem 16:9 e 9:16.
- **Áudio**: o Omni cria som por padrão; não há botão documentado para desligar. Peça "no dialogue, no music" e **descarte a faixa** na montagem.
- **Marca visível**: botão "Visible watermarking" no menu do perfil; automática só para Índia, Coreia do Sul e Vietnã [oficial 8]. **SynthID** invisível fica sempre [oficial 8]; os metadados C2PA também [terceiros 17].
- **Uso comercial**: "o Google não reivindica propriedade"; valem os Termos de Serviço [oficial 8]. É proibido fingir que foi feito só por humano; a política muda em 05/01/2027 [oficial 9]: reler.
- **Falha ou filtro**: crédito devolvido em até uma hora [oficial 8].

### Crianças (crítico)
**O que está escrito**: Flow só para maiores de 18; sem edição de vídeo enviado de menores identificáveis; "outros recursos com menores identificáveis podem variar por região" [oficial 2]; "precauções para proteger menores… certos pedidos podem não ser gerados" [oficial 8]. **Não achei regra oficial sobre criança desenhada ou fictícia**, nem que libere, nem que proíba.
**O que se relata**: erro "não permitimos envio de menores", às vezes até com imagem criada no próprio Flow; um guia sugere estilo ilustrado [terceiros 18]. Na API, vídeo realista de menina foi barrado sempre, embora a imagem parada saísse (29/12) [terceiros 19]. Personagens fictícios também são barrados por engano, sem resposta do Google [terceiros 20].

**Regra de trabalho**
1. Separar planos **sem criança**, **com criança ao fundo ou de costas** e **com criança em destaque**. O filme deve funcionar só com os dois primeiros.
2. Deixar claro que é animação 3D estilizada de livro; roupa completa, cena calma, com adultos. Grilo **atrás das grades** soma dois gatilhos: não o ponha em destaque ali.
3. Nunca usar foto de criança real como referência.
4. Recusou: tirar o que não é essencial e tentar **uma** vez; depois trocar o plano (mãos, chapéu, sombra, multidão de longe) ou usar imagem parada com movimento leve de câmera na montagem. Enviar "feedback" se parecer engano.
5. **Não contornar**: não declarar a criança como adulta nem disfarçar o pedido.

## c. Imagens dentro do Flow
- **0 crédito**; cota diária no Pro: Nano Banana 3, 150 em 1K e 75 em 2K; Nano Banana 2.1 e 2 Lite, 1.000 somadas; ampliação 2K, 500 [oficial 5]. O Nano Banana Pro saiu em 22/12.
- Até **14 referências** no Nano Banana 3 [oficial 4]. Dê um papel a cada uma: "imagem 1 é a estrutura, imagem 2 é o estilo" [oficial 10].
- **Rascunho → ilustração**: o guia do Google faz exatamente isso com esboço ("como estrutura") [oficial 10]. No projeto, editar uma cena mantendo a câmera funcionou, mas às vezes muda pose ou surge objeto: repita o que não pode mudar (docs/ARTE-PELA-API.md §4).

## d. Recursos de consistência
- **Personagens** (Characters): imagem(ns) + voz + nome, chamados com `@Nome` no pedido [oficial 11]. Criar um por personagem adulto.
- **Coleções**: pastas, uma por cena. **Save frame**: guarda um quadro para ser início, fim ou ingrediente. **Scenebuilder**: ordena, apara e baixa a sequência [oficial 1]; serve para rever, a montagem final fica fora.
- **Agente**: planeja e gera em lote; conversa é grátis, geração gasta. Deixe em **pedir permissão** (o padrão) [oficial 11].
- **Novo agente de 60 s** (15/12): só Ultra por enquanto, trilha feita por Lyria [oficial 21]. Não contar com ele.

## e. Orçamento
**Oficial [3]**: Pro = 1.000 créditos/mês, sem acumular, **mais 50 por dia**, também sem acumular (os do dia seguinte são liberados pelo primeiro uso). Teto teórico: 1.000 + 30 × 50 = **2.500**. Confirmar no painel. Clipes por 1.000 créditos: 333 s em 720p · 1.000 s em 360p · 100 clipes (até 800 s) no Veo Lite.

**Estimativa minha**: plano médio de 4 s + 0,5 s de sobra em cada ponta = 5 s gerados.

| Créditos | Omni 720p | **Omni 360p + ampliar** | Veo Lite |
|---|---|---|---|
| 60 s = 15 planos = 75 s por rodada; 2 / 3 tentativas | 450 / 675 | **150 / 225** | 300 / 450 |
| 164 s = 41 planos = 205 s por rodada; 2 / 3 tentativas | 1.230 / 1.845 | **410 / 615** | 820 / 1.230 |

- Refazer em 720p **não** devolve a mesma tomada: cria outra. Para manter a escolhida, amplie-a. Se 360p ampliado basta numa ilustração é [hipótese] (teste 4).
- Nunca passar de 10 s por clipe (dobra o preço e a deriva).
- **Clipes de 25/12** (gastos.csv): 3 na API, US$ 0,98 (4 s, 5 s, 5 s, 720p). Dois viraram gestos do jogo. Funcionou: um personagem, fundo liso, **mesma imagem no início e no fim**. Clipes e pedidos exatos não estão no repositório. Não provam multidão nem câmera em movimento.

## f. Continuidade entre cortes
**No material**
1. **Ficha única por personagem**, sempre a mesma; nunca usar um quadro de vídeo como nova ficha (o erro acumula) [hipótese].
2. **Quadro ilustrado de cada plano aprovado antes do vídeo**, todos lado a lado. Aqui a continuidade se acerta de graça.
3. **Bloco fixo** de estilo, luz e roupa, colado sem mudar em cada pedido; repetir em toda edição "keep everything else the same" [oficial 6].
4. **Último quadro como primeiro** só em ação contínua (Save frame) ou "Extend", que lê até 10 s anteriores [oficial 6]. Em corte de verdade, mude o ângulo: igual demais vira pulo.

**Na cena**: mesma direção de tela e mesmo lado do eixo; cortar no meio de um gesto; alternar tamanho de plano; esconder a troca em grade, chapéu, bandeira ou escuridão.
**No fim**: igualar a cor plano a plano e pôr **um** acabamento só sobre tudo.

**Limites**: rosto e cabelo variam entre gerações; texto na tela sai instável [terceiros 22]; ação rápida e física complexa seguem fracas [oficial 23]. Mãos em instrumentos e multidão: supor problema e conferir quadro a quadro [hipótese]. Título e letra: só na montagem.

**Boca com a canção**: no Flow a referência de áudio é só de voz [oficial 24] e o Omni 1.2 não aceita áudio como entrada na página do Google Cloud [oficial 28]. O **Flow Music** cria videoclipe a partir de música própria [oficial 25], mas não documenta boca, duração nem créditos: experimento, não base. Contornos:
- quem canta aparece em plano aberto, de perfil, de olhos fechados, por trás da grade, ou por menos de 2 s;
- pedir "cantando com emoção, boca em vogais longas" e **deslizar o clipe** até um "a" ou "ão" cair na nota;
- nos versos, mostrar **quem ouve**, mãos, instrumentos, a semente, a vila.

## g. Sincronia com a música
**Não use 96 BPM.** O caderno pede 96, mas a gravação mediu **~101 a 102** nos refrões e oscila até ~105 em estrofes [testado aqui, análise simples de ataques; conferir de ouvido]. O boneco do rascunho dança a 100. Use um **mapa de tempos medido**.

1. Marcar, ouvindo, o 1º tempo de cada compasso (os versos já estão em `esperancar-master.json`). A ~101,5 BPM, compasso 4/4 ≈ 2,36 s ≈ 57 quadros.
2. Quadro de corte = `arredondar(tempo × 24)` contado **sempre do zero**; não somar durações arredondadas.
3. Plano = 1, 2 ou 4 compassos (≈ 2,4 / 4,7 / 9,5 s). Mais curto só no refrão.
4. Gerar com **12 quadros de sobra** em cada ponta, arredondando a duração para cima em segundos inteiros.
5. Ajustar primeiro **deslizando** o clipe; velocidade só entre 95% e 105% [hipótese]. Além disso, gere de novo.

**Montagem**: DaVinci Resolve gratuito (até 4K e 60 q/s [oficial 26]) ou FFmpeg. O corte por quadros abaixo reproduziu o rascunho com **522 quadros exatos** e 21,75 s de som [testado aqui]:
```bash
# guia de um plano: sem som, 24 q/s, 12 quadros de sobra
ffmpeg -i limpo.mp4 -vf "trim=start_frame=100:end_frame=281,setpts=PTS-STARTPTS" -an -r 24 -c:v libx264 -crf 14 -pix_fmt yuv420p p02_guia.mp4
# montagem: tira a sobra, junta, põe a canção original
ffmpeg -i p01.mp4 -i p02.mp4 -ss 10.4 -t 11.21 -i esperancar-master.mp3 -filter_complex \
"[0:v]scale=1920:1080,fps=24,trim=start_frame=0:end_frame=112,setpts=PTS-STARTPTS[a];
[1:v]scale=1920:1080,fps=24,trim=start_frame=12:end_frame=169,setpts=PTS-STARTPTS[b];
[a][b]concat=n=2:v=1:a=0,format=yuv420p[v]" -map "[v]" -map 2:a -c:v libx264 -crf 16 -c:a aac -b:a 256k corte.mp4
```

## h. O que o rascunho precisa ter
**Bom no v1**: 24 q/s, 720p, câmera e luz claras, 4 planos no tempo da letra.
**Falta para servir de guia**
1. **Versão limpa**: tarja, lente, tempo e letra estão queimados na imagem; a **grade** também aparece. Tirar os dois: passam para o resultado [terceiros 27]. Criar `?limpo=1` em `scene.js` (pular os textos; `grid.visible = g2.visible = false`).
2. **Um arquivo por plano, com sobra**, e PNG do primeiro, do meio e do último quadro.
3. **Plano 2 deve virar dois**: rosto de Cauã até a janela | janela até a vila. Uma só imagem de estilo não cobre os dois mundos.
4. **Corte 1→2 é pulo**: Cauã quase no mesmo enquadramento. Mudar ângulo ou tamanho, ou não cortar.
5. **Cores únicas**: Robin, João, Clara e Mestra Marta são todos verdes, e Grilo está de amarelo (o certo é verde-folha, ver estudo 1). No guia, uma cor forte por personagem; o pedido traduz ("bloco vermelho = Robin").
6. **Multidão**: mais de 60 bonecos convidam à deformação. Oito a doze à frente; o resto em massa simples ao fundo.
7. **Corpos**: pernas furam a saia, mãos são cubos, bocas abrem demais. Fechar a boca no guia e dar a mão certa a cada instrumento.
8. **Sem criança** no primeiro teste: hoje há flautista mirim e crianças na roda.
9. Dança no mapa medido, não a 100 BPM.

**Profundidade**: o Flow não documenta entrada para isso; não fazer. **Lente**: manter câmera com lente real no rascunho; no pedido, dizer "wide" ou "normal lens".
**Nomes**: `esp_c02_p03_guia_v1.mp4`, `…_ini.png`, `…_fim.png`, `…_ilustra_v2.png`, `…_t1_360.mp4`, `…_ok_1080.mp4`. `planos.json`: quadros, compasso, verso, lente, personagens, tem criança?, movimento.

## Fluxo recomendado
1. Mapa de tempos → lista de planos com quadros exatos.
2. Rascunho 3D → autor aprova ritmo e enquadramento → exportar guias limpos e PNGs.
3. Fichas (corpo inteiro, 3 vistas, fundo liso) e 1 imagem por cenário, a partir das artes que o estudo 1 aprova. Salvar em Personagens.
4. Quadro inicial de **todos** os planos ilustrado (0 crédito); folha de contato; autor aprova.
5. **Caminho A**: Omni 1.2, 360p, enviar o guia + quadro ilustrado + fichas; 2 tentativas; até 3 ajustes curtos.
6. **Caminho B** (A recusado ou infiel): Frames com quadro inicial ilustrado, e final se a câmera anda muito. Omni 360p, ou Veo Lite quando 8 s ajudam. Plano difícil: dividir em dois.
7. Ampliar os escolhidos; baixar; conferir mãos, rostos e número de personagens.
8. Montar por quadros, igualar cor, títulos, canção original.

## Pedidos prontos
O Google recomenda **inglês** para melhores resultados [oficial 2]. Em edição, pedidos simples: descrição demais causa mudanças indesejadas [oficial 6].

**Bloco fixo de estilo**: `Stylized 3D animated storybook look, soft rounded shapes, matte hand-painted textures, warm lantern light against deep blue moonlight, gentle family tone, 24 fps.`

**1. Ficha de personagem** (Nano Banana 3): mesma pessoa em três vistas e um rosto, fundo liso, sem texto.
> Using image 1 as the exact character design, create a character sheet: the same adult man full body in front, three-quarter and side view, plus one neutral head close-up. Same face, hair, skin tone, clothes and proportions in every view. Plain light grey background, even light, no text, no extra objects.

**2. Quadro do rascunho → quadro ilustrado**: imagem 1 = estrutura, 2 = estilo, 3 a 5 = personagens por cor.
> Image 1 is the structure: keep its camera, lens, horizon, framing, and the position, size and pose of every figure exactly. Image 2 is the style. Images 3–5 are the characters: the red block figure is image 3, the blue one is image 4, the yellow one is image 5. Repaint image 1 as a finished illustration in the style of image 2. Replace blocks and flat colours with real materials. Exactly [N] people. No grid, no text, no added objects.

**3A. Vídeo com guia**: troque só a aparência; câmera e tempo iguais.
> Restyle this block animation as a finished scene that looks like the reference image. Use the video only as a guide for camera movement, layout and timing. The red figure is @Robin, the blue one is @Joao. Replace all blocks with natural bodies, cloth, wood and stone. Same number of people. One continuous shot, no cuts. Keep the camera and timing exactly the same. No dialogue, no music, no text.

**3B. Vídeo por quadros**: um movimento de câmera, uma ação.
> One continuous shot, no cuts. Starting from the first frame, the camera [slowly pushes in / tracks left to right / cranes up] at constant speed. [One main action.] Background people sway gently. Characters, clothes, lighting and set stay unchanged. No dialogue, no music, no text. + bloco fixo

## Testes baratos, em ordem (≈ 65 créditos; cabem nos 50 diários de dois dias)
| # | Teste | Resolve | Créditos |
|---|---|---|---|
| 0 | Abrir a conta: Omni 1.2, envio de vídeo, custo mostrado, 50 por dia, botão da marca | (a), (e) | 0 |
| 1 | Ilustrar 4 quadros do rascunho com fichas; sobrepor ao original | a composição fica? | 0 |
| 2 | **Guia limpo de 5 s, só adultos, 2 tentativas em 360p** | a pergunta principal | 10 |
| 3 | O mesmo plano por quadros: Omni 360p (5) e Veo Lite (10) | A ou B? | 15 |
| 4 | Ampliar o vencedor para 1080p (0) e gerar um em 720p (15) | 360p basta? | 15 |
| 5 | Grilo: imagem (0), 3 s por quadros (3), 3 s com guia (3) | recusa de criança | 6 |
| 6 | Dois planos vizinhos de 5 s, mesmas fichas | continuidade | 10 |
| 7 | Grande coro, 5 s | multidão | 5 |
| 8 | Cauã cantando, 4 s; deslizar sobre a voz | boca | 4 |
| 9 | Opcional: Flow Music com a canção (ver o custo antes) | alternativa | ? |

**Decisão após o 2**: aprovado se a câmera acompanha o guia nos quadros inicial, meio e fim, o número de pessoas é igual e não sobra bloco. Se falhar duas vezes, caminho B sem insistir.

## Não conferido
A conta dele no Flow; limites 5, 10 e "quadros até 10 s" (a ajuda oficial diz 15 s para assinantes, a API de terceiros diz 10); créditos do Flow Music e se funciona no Brasil; tópico do fórum do Google sobre criança fictícia (abriu vazio); página técnica do Omni no Google Cloud (parcial); Flow Academy (vazia sem login); se vale no Flow o guia da DeepMind, que cita música como referência.

## Fontes (lidas em 29/12/2026; várias como cópia guardada entre 02/11 e 29/12)
1 support.google.com/flow/answer/16935718 · 2 …/16353544 · 3 …/16526234 · 4 …/16352836 · 5 …/16729550 · 6 ai.google.dev/gemini-api/docs/omni (cópia de 02/11, antes do 1.2) · 7 deepmind.google/models/gemini-omni · 8 support.google.com/flow/answer/16353333 · 9 policies.google.com/terms/generative-ai/use-policy · 10 cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-nano-banana-2026 · 11 support.google.com/flow/answer/16935308 e …/17093911 (agente) · 12 motionpromptlab.com/omni-edit-night-restyle (11/11) · 13 scenario.com/explorations/previs-to-picture · 14 aiformortals.co/blog/gemini-omni-flash-1-2-tested (05/11) · 15 useapi.net/docs/api-google-flow-v1/post-google-flow-videos (26/12) · 16 auto-flow.studio/blog/google-flow-omni-1-2-model-changes-december-2026 (13/11) · 17 gigazine.net/gsc_news/en/20260817-google-visible-watermarks · 18 apipass.dev/blogs/google-flow-errors-troubleshooting-guide (out.) · 19 discuss.ai.google.dev/t/…/219593 (29/12) · 20 discuss.ai.google.dev/t/…/216826 (23/12) e swapbiswas.com/blog/google-flow-prominent-people-error (23/12) · 21 blog.google/innovation-and-ai/models-and-research/google-labs/google-flow-agent-preview (15/12) · 22 aiunfiltered.beehiiv.com/p/gemini-omni-prompting-guide-what-every-other-guide-gets-wrong (04/06, versão anterior) · 23 blog.google/innovation-and-ai/technology/developers-tools/introducing-gemini-omni-1-2-flash (05/11) · 24 support.google.com/flow/answer/16353334 · 25 …/17084421 · 26 blackmagicdesign.com/products/davinciresolve/studio · 27 visionstory.ai/tutorials/how-to-control-ai-video-with-3d-previs (dez.) · 28 docs.cloud.google.com/gemini/platform/models/gemini/omni-1-2-flash
