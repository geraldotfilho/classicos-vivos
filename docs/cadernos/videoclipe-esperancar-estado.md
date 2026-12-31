# 🎬 Videoclipe de *Esperançar*: onde o trabalho parou e como continuar

**Comece por aqui**, pessoa ou agente (Claude Code, Antigravity ou outro). Este arquivo diz o estado, o que o humano já decidiu e o próximo passo. Escrito em 2026-12-30, quando ele pediu: "quero que você deixe tudo no repositório bem documentado de forma que eu possa continuar de onde você parou pelo google antigravity ou pelo claude code".

| Leia | Para |
| :--- | :--- |
| este arquivo | saber onde parou e o que fazer agora |
| [caderno dos pedidos](videoclipe-esperancar.md) | copiar os pedidos, plano a plano; quem é quem; programas (§6) |
| [receita](../RECEITA-VIDEOCLIPE.md) | método, regras de cinema, lista dos 31 planos (§8), notas técnicas (§9) |
| `docs/estudos/VIDEOCLIPE-OBRA.md`, `VIDEOCLIPE-TECNICA.md`, `VIDEOCLIPE-CINEMA.md` | só se precisar do porquê |

**Trabalho parado de propósito.** Gerar vídeo gasta créditos da conta do humano: só com um sim dele na sessão, com o total dito antes.

## 1. O estado em uma tabela

| Etapa | Situação |
| :--- | :--- |
| Canção | trecho de 0 a 88 s da gravação original, sem emenda, com os tempos de cada verso |
| Rascunho 3D | ✅ 31 planos, 88 s, **aprovado** ("sim, ficou muito bom"): `tools/videoclipe/esperancar/kit/rascunho-3d.mp4` |
| Pedidos para o Flow | ✅ escritos para os 31 planos; só os dos planos 3, 8 e 26 já rodaram |
| Primeiro teste no Flow | feito com os planos 3, 8 e 26: 40 créditos. **Visual não aprovado** (§5) |
| **Planos 1 a 4 com o 3D como guia** | 👈 **próximo passo**: tudo pronto, nada gerado (§4) |
| Montagem | programa pronto e testado com clipes de faz de conta |
| Os outros planos | esperam o humano aprovar os quatro primeiros |

Confira o saldo de créditos no Flow antes de gastar.

## 2. O que o humano decidiu
Palavras dele entre aspas. Não volte atrás sem perguntar.

- **A música é a gravação original, num trecho só** (2026-12-29): "Não entendi pq você emendou o áudio. Ficou horrível. Tem que usar a música original. A primeira parte dela inteira. Aumente a duração do vídeo clipe."
- **Nada de recorte 2D em camadas** (2026-12-29): "uma animação de colagem, completamente estática". O caminho é rascunho 3D, depois ilustração e IA de vídeo.
- **O portão termina fechado; Mariana usa marrom** (2026-12-29).
- **Testes na ordem do clipe** (2026-12-30): "não entendi pq não gerou o que seriam os primeiros vídeos na ordem"; "Queria ver os primeiros segundos do videoclipe completo, para ter como avaliar melhor comparando com o 3d".
- **O 3D entra como guia** (2026-12-30): "Os primeiros vídeos não ficaram tão bons, seria o caso de regerar enviando o vídeo 3d como referência". Isso substitui a escolha que ele tinha feito horas antes, de seguir sem o guia.
- **O que mais incomodou** (2026-12-30): "foi a cena da menina girando em que ela não gira e a cidade aparece tombada no chão". É o plano 26 (§5).
- **Sem API paga** (`AGENTS.md` §2.7). O Flow usa os créditos da assinatura dele.
- **Seja breve** com ele: só o essencial.

São sempre dele: entrar na conta, aceitar termos ("Concordo"), comprar créditos, mudar de plano, dizer que o visual está aprovado e publicar.

## 3. O que está pronto para usar
Tudo em `tools/videoclipe/esperancar/kit/`:

| Pasta ou arquivo | Uso |
| :--- | :--- |
| `enviar/guia-planos-1-a-4.mp4` | o rascunho dos quatro planos num arquivo só, sem letreiro nem som, com as roupas já na cor da ilustração |
| `enviar/prancha-planos-1-a-4.jpg` | as imagens dos quatro planos juntas, para um agente que precisa de autorização a cada envio |
| `quadros/`, `referencias/` | as mesmas imagens, soltas, e as dos outros planos |
| `rascunho-3d.mp4` | o rascunho aprovado, com a canção |
| `resultados/` | cenas do primeiro teste; a praça vista de cima, referência dos planos 25 e 26 |

## 4. Próximo passo: os planos 1 a 4, ao lado do 3D
**O que ele quer receber**: os quatro planos em sequência, com a canção de 0 a 12,88 s, e uma versão lado a lado com o rascunho. **Teto que ele viu: 40 créditos.** Ele ainda não respondeu sobre os passos dentro do Flow: confirme o total antes de gerar.

**1. Ilustrar os planos 1, 2 e 4** (0 crédito, Nano Banana 3, 16:9). Pedidos "Imagem" no [caderno](videoclipe-esperancar.md) §4, com os arquivos que cada um cita. A imagem do plano 3 já existe no projeto dele no Flow ("dez. 30 - 19:15"); se não achar, refaça com o pedido do plano 3. **Mostre as quatro lado a lado** antes de gastar.

**2. Enviar o guia** `enviar/guia-planos-1-a-4.mp4`. O Flow deve mostrar um termo sobre os direitos do vídeo enviado: é o humano que lê e aceita.

**3. Gerar uma tentativa de cada plano** (16 créditos), em **Omni 1.2 Flash, 360p, 4 s**. Para cada um, recorte o trecho do guia, junte a imagem aprovada daquele plano e cole o pedido "com o rascunho 3D como guia":

| Plano | Trecho do guia | Imagem | Número para a montagem |
| :--- | :--- | :--- | :--- |
| 1. A gota | de 1 s a 5 s | poça ilustrada | `1=12` |
| 2. A vila dorme | de 7 s a 11 s | vila ilustrada | `2=4` |
| 3. Cauã canta | de 13 s a 17 s | Cauã ilustrado | `3=4` |
| 4. Seu Juca e a gaita | de 19 s a 23 s | Seu Juca ilustrado | `4=19` |

**4. Repetir só o que falhou** (até 16 créditos). Restam 8 de reserva para refazer um ou dois planos pelo caminho por imagem, se o guia não funcionar neles.

**5. Baixar** a melhor tentativa de cada plano e salvar numa pasta `clipes` com os nomes `esp_p01_ok.mp4` a `esp_p04_ok.mp4`. Veja se o arquivo tem 4 s.

**6. Montar** (precisa do ffmpeg), dentro de `tools/videoclipe/esperancar`:
```bash
node montar.mjs clipes saida 1 4 1=12 2=4 3=4 4=19
```
Saem `planos-1-a-4.mp4` e `planos-1-a-4-lado-a-lado.mp4`, com o rascunho à esquerda. Se um plano chegar adiantado ou atrasado em relação ao 3D, mude o número dele: cada unidade é 1/24 de segundo. `clipes/` e `saida/` ficam fora do Git.

**7. 🛑 Mostrar ao humano e parar.** Perguntas: a câmera e o movimento seguem o 3D? Os rostos e o acabamento agradam? Só então os próximos planos.

**8. Registrar**: resultado e créditos na [receita](../RECEITA-VIDEOCLIPE.md) §7, este arquivo, `docs/HISTORICO.md` e `docs/RETOMADA.md`.

**O guia passou se** a câmera acompanha o 3D no começo, no meio e no fim, o número de pessoas é o mesmo e não sobrou nenhum bloco nem cor chapada.

### Depois disso
1. **Refazer o 26 e fazer o 25**, com os pedidos corrigidos (§5).
2. **Os outros planos, na ordem do filme**, em rodadas montadas com a canção ([caderno](videoclipe-esperancar.md) §2). Estimativas para tudo, com duas tentativas: 264 créditos com o guia, 268 pelo caminho por imagem.
3. **Montagem final** dos 88 s, com título e letra por cima (receita §4, passo 8). Nunca peça texto à IA.

## 5. O primeiro teste: o que deu errado e por quê
Cenas em `tools/videoclipe/esperancar/kit/resultados/teste-3-planos.jpg`. Os vídeos ficaram só no projeto dele no Flow. As causas são a minha leitura das cenas, e não medição.

| Defeito | Causa provável | O que foi mudado | O guia resolve? |
| :--- | :--- | :--- | :--- |
| **26**: ela não gira | o pedido dizia "turning slowly", sem dizer quanto; no próprio rascunho ela gira pouco | o pedido manda uma volta a cada 3 s, com frente, lado e costas à vista; no guia (`--roupa`) a boneca dá essa volta | deve ajudar |
| **26**: a cidade tomba no chão | a referência da vila era vista **de frente**, e a câmera estava no alto | referência trocada pela praça vista de cima; o pedido proíbe céu, horizonte e fachadas | deve ajudar |
| **26**: Dona Rosa parece menina | cabeça grande e corpo curto, vista do alto | o pedido diz mulher de cerca de 50 anos, rosto maduro, proporção de adulta | não: depende do pedido e da ilustração |
| **26**, por imagem: gente dura | a imagem de partida copiou a pose dos blocos | multidão vai por texto ou por guia | não se sabe |
| **8**: pouco movimento | plano de 3 s com seis pessoas paradas | nada ainda | em parte |
| **3**: rosto liso, boca sem ligação com a voz | estilo da ilustração; o Flow não ouve a nossa canção | nada ainda | a boca, em parte; o acabamento, não |

**Lição que vale para todos os planos**: a referência de um lugar precisa ter **o mesmo ponto de vista** do plano. Por isso, no vídeo, use só a ilustração do próprio plano, e não as fichas de cenário.

## 6. O que sabemos do Flow
**Testado aqui em 2026-12-30:**
- Omni 1.2 Flash em 360p: 1 crédito por segundo e por tentativa. Imagem no Nano Banana 3: 0. Recusa não gasta crédito.
- **Por imagem** (modo Frames): rostos, roupas e número de pessoas firmes. Exige o quadro inicial; só o final é recusado.
- **Por texto e referências** (modo Elementos): bom para multidão e câmera que viaja; erra contagens e copia o ângulo da referência.
- Uma geração leva cerca de um minuto.
- **Recusas**: uma no plano 3 (a outra tentativa passou) e três na imagem de Dona Rosa vista de cima, com a mensagem "políticas de fornecedores de conteúdo terceirizados". Tente uma vez mais, igual; depois mude de caminho. **Nunca disfarce o pedido.**
- Criança desenhada, calma e entre adultos (Grilo, plano 8), passou em imagem e em vídeo.
- O menu de baixar oferecia GIF 270p, original 360p e 720p melhorado. O vídeo baixa no computador de quem está com o navegador.

**Está na ajuda do Google, não testado aqui:**
- Editar um vídeo enviado: até 60 s e 1 GB; acima de 30 s, é preciso cortar; trechos de até 15 s no plano Pro; mesmo preço por segundo ([edição](https://support.google.com/flow/answer/16935718), [créditos](https://support.google.com/flow/answer/16526234)).
- Ampliar até 1080p por 0 crédito em clipes de até 10 s.
- Baixar o projeto inteiro de uma vez ([projetos](https://support.google.com/flow/answer/16935308)).

**Suposição:**
- Que o Omni troque os blocos pela ilustração sem perder a câmera: é o que os planos 1 a 4 vão dizer.
- Que as roupas na cor final ajudem o guia, e que 360p ampliado baste.

## 7. Preparar o computador (Windows)
**Nada disto foi testado em Windows**: só no Linux. Uma vez só, no PowerShell:
```powershell
winget install OpenJS.NodeJS.LTS
winget install Gyan.FFmpeg
# feche e abra o PowerShell, e entre na pasta do repositório
cd tools\videoclipe\esperancar
npm install
```
Para só gerar no Flow e montar, basta o Node e o ffmpeg; o `npm install` é para refazer o rascunho ou os guias. O rascunho abre o Chrome instalado, sem janela; se não o achar, diga onde está:
```powershell
$env:NAVEGADOR = "C:\Program Files\Google\Chrome\Application\chrome.exe"
node go.mjs 8110 saida\amostras q 13:0.5
```
Os comandos do [caderno](videoclipe-esperancar.md) §6 são os mesmos no Windows.

## 8. O que ficou fora do repositório

| O quê | Como ter de novo |
| :--- | :--- |
| Os 8 vídeos e as imagens do primeiro teste | no projeto dele no Flow, "dez. 30 - 19:15" |
| Um guia limpo por plano (31 arquivos) | `node render.mjs saida`, ou `node guia.mjs` só para os planos da vez |
| Quadros em PNG, no tamanho cheio | `node go.mjs 8110 saida/quadros p --limpo` |
| Pranchas dos outros planos | `python pranchas.py kit saida/pranchas` (precisa de Pillow) |
| Rascunho em qualidade maior | `node render.mjs saida`; o de `kit/` foi comprimido |
| Página de anotações da receita | era só para ele ler; o conteúdo está na receita |
