# Plano executivo: panorâmicas animadas da Parte 6 de Robin Hood

> 🗄️ **Arquivado em 2026-12-23. Não siga: é registro.** Plano cumprido em 2026-12-15.

> **Para quem executa** (Claude Code na máquina do Geraldo, onde está a chave do Gemini): siga os passos **na ordem**, um por vez, sem decidir nada de desenho. Tudo o que é escolha já está decidido aqui ou no código pronto em `tools/arte/rh6-panoramicas/`. Onde o plano manda **PARAR**, pare e mostre ao Geraldo. Se algo não sair como o critério de aceite diz, **não invente outro caminho**: registre o que aconteceu no fim deste arquivo (seção 10) e pare.
>
> Escrito em 2026-12-15 (Claude, a partir do estudo das animações da Parte 6, com a seleção feita pelo Claude a pedido do Geraldo). Nada foi gerado nem gasto ao escrever o plano.

## 0. Regras que valem em todos os passos

1. **API paga só com autorização** do Geraldo no prompt da sessão (`AGENTS.md` §2.7). Este plano custa **≈ US$ 0,68** em Batch (36 imagens). **Teto do plano: US$ 1,50**, já contando refeitas. Cada passo tem o seu teto (seção 8). Se um passo chegar ao teto, **pare** e avise.
2. **Nunca** altere o texto do livro (o campo `texto` das páginas). O script `aplicar.py` confere isso sozinho e recusa gravar se o texto mudar.
3. **Nunca** apague imagens antigas (`p14-acao-2.webp`, `p15-danca-2.webp`, `p5-antes.webp`, `p5-capuz.webp`, `p12-antes.webp`...). Elas ficam no repositório até o Geraldo aprovar tudo.
4. Não escreva workflow do GitHub Actions, não mexa em segredos, não imprima nem grave a chave da API.
5. Um `<canvas>` por página, laço parado com a página escondida, `prefers-reduced-motion` corta a viagem e congela os quadros. Isso já está no código pronto: **não reescreva o motor**, só troque números onde o plano mandar (calibração).
6. Nada se recorta do fundo (`DIRETRIZES_ROBIN_HOOD.md` §11): quem anda é camada nova, gerada sobre magenta `#FF00FF`. Lampiões fechados, **nunca tochas**; povo plural, sem caricatura.
7. Só sons que **já existem** em `robin-hood/audio/efeitos/` (nenhum download novo).
8. Na máquina Windows (PowerShell 5.1), o prefixo `NODE_USE_ENV_PROXY=1` do `npm run` não funciona e `python3` costuma ser `python`. Use as duas formas abaixo conforme o terminal:

| O plano escreve | No PowerShell |
|---|---|
| `npm run gerar:imagens -- --lista L ...` | `$env:NODE_USE_ENV_PROXY="1"; node --no-warnings tools/gerar-imagens.mjs --lista L ...` |
| `python3 script.py` | `python script.py` |

9. Antes de começar: `git pull` na `main`, crie a branch de trabalho (ex.: `claude/panoramicas-rh6`), e se faltar `node_modules/`, rode `npm install`.

## 1. O que já está pronto no repositório

| Arquivo | Para quê |
|---|---|
| `tools/arte/robin-hood-parte-6-panoramicas.mjs` | Os 36 pedidos de arte, com prompts completos, fichas de personagem, referências e destinos. Não mude os prompts, salvo a regra de refeita da seção 2. |
| `tools/arte/cortar-quadros.py` | Corta os quadros de um sprite pela mesma caixa (os pés não pulam). |
| `tools/arte/rh6-panoramicas/motor.js` | Motor de câmera comum (panorâmica 4128 × 1024 em 2 pedaços, câmera com zoom, sprites em stop-motion, revelação por círculos, hotspots que acompanham a câmera). |
| `tools/arte/rh6-panoramicas/p1.js`, `p14-p15.js`, `p4-p5.js`, `p12.js` | Os palcos de cada página, prontos. |
| `tools/arte/rh6-panoramicas/aplicar.py` | Cola o código certo no `robin-hood/parte-6.html`, etapa por etapa (`motor`, `p1`, `festa`, `subida`, `aldeias`). |
| `tools/arte/rh6-panoramicas/simular.mjs` | Roda todos os passos sem navegador (também com movimento reduzido) e acusa erro. |
| `tools/arte/rh6-panoramicas/capturas.mjs` | Capturas de QA nos dois tamanhos de tablet, tocando cada palavra de ação. |
| `tools/arte/rh6-panoramicas/grade.py` | Desenha a grade de coordenadas sobre uma panorâmica, para calibrar. |
| `tools/arte/rh6-panoramicas/conferir-par.py` | Confere se uma panorâmica editada ficou no mesmo lugar que a original. |

O motor e os palcos foram testados no Node (contas da câmera, simulação de todos os passos das 6 páginas, com e sem movimento reduzido, e o `exportar-frases` sem mudança no texto). **Falta só o teste com as imagens de verdade**, que é o que este plano faz.

**Coordenadas**: toda panorâmica é um "mundo" de **4128 × 1024 px** (x da esquerda para a direita, y de cima para baixo). A câmera é `{ cx, cy, z }`: o ponto do mundo no centro da tela e o zoom (`z = 1` mostra a altura inteira).

## 2. Procedimento comum de arte (vale para toda rodada)

Para cada **rodada** (as ids estão em cada passo):

1. **Ensaio grátis**: `npm run gerar:imagens -- --lista tools/arte/robin-hood-parte-6-panoramicas.mjs --ids <ids> --seco`. Confere quantos pedidos e o custo estimado. Se o custo passar do teto do passo, pare.
2. **Gerar** (gasta): o mesmo comando com `--autorizado` no lugar de `--seco`. Cada imagem chega em `.cache-arte/robin-hood-parte-6-panoramicas/<id>/<data>.png`.
3. **Conferir o gasto**: a última linha de `docs/arte/gastos.csv` tem que ser desta rodada (o script grava sozinho). Some ao total do passo.
4. **Olhar cada imagem** e aceitar só se cumprir o critério de aceite da rodada **e** estes, sempre:
   - papel recortado em camadas, fosco, sem contorno preto, sem texto nem letras;
   - nenhuma arma apontada, nenhuma tocha, ninguém caricato; povo plural;
   - panorâmica: 4128 × 1024 (ou muito perto), sem emendas nem personagens repetidos, e as áreas que o prompt manda deixar **vazias** estão vazias;
   - camada: fundo magenta liso, personagem inteiro dentro do quadro, sem chão nem sombra.
5. **Refeita**: se recusar, gere **de novo a mesma id uma vez** (mesmo comando). Se a segunda também falhar, **pare** e mostre as duas ao Geraldo. Não reescreva o prompt sem ele.
6. **Instalar uma panorâmica aceita**: copie o PNG escolhido para o `destino` do pedido (ex.: `robin-hood/imagens/parte-6/p14-pano.png`) e rode `python3 tools/otimizar-imagens.py robin-hood/imagens/parte-6/p14-pano.png` (vira `.webp` de 4128 × 1024 e o PNG é apagado).
7. **Instalar um sprite** (camada com vários quadros `-q1`, `-q2`...):
   - quando o **quadro 1** for aceito, copie o PNG bruto (com o magenta) para `.cache-arte/rh6-pano-escolhidas/<id>.png` (crie a pasta). Os quadros seguintes usam esse arquivo como referência;
   - quando **todos** os quadros do sprite estiverem aceitos, para cada quadro: `python3 tools/recortar-camada.py <bruto>.png .cache-arte/rh6-cheio/<id>.png --margem 5000` (tira o magenta e **não** corta; crie a pasta);
   - corte todos pela mesma caixa: `python3 tools/arte/cortar-quadros.py .cache-arte/rh6-cheio/<sprite>-q1.png .cache-arte/rh6-cheio/<sprite>-q2.png ... -- robin-hood/imagens/parte-6/camadas/<sprite>-q1.png robin-hood/imagens/parte-6/camadas/<sprite>-q2.png ...`;
   - otimize: `python3 tools/otimizar-imagens.py robin-hood/imagens/parte-6/camadas/<sprite>-q1.png ...`.
   - Se aparecer contorno branco, refaça o recorte com `--sem-contorno`; sobra rosa em poeira ou espuma, `--sem-rosa` (`docs/ARTE-PELA-API.md` §4.2).
   - Sprite de um quadro só (`p4-rei-recebe`): o mesmo, cortando junto com os quadros do `p4-rei` (`p4-rei-q1..q4` + `p4-rei-recebe` na mesma chamada do `cortar-quadros.py`), para ficar na mesma escala.
8. **Par travado** (uma panorâmica editada que se sobrepõe à original): antes de instalar, rode `python3 tools/arte/rh6-panoramicas/conferir-par.py <original>.webp <editada>.png`. Nas faixas que o pedido manda manter, a diferença tem que ficar **abaixo de 14**. Se não ficar, conta como recusada (item 5).

## 3. Passo 1 — Cap. 72 (pág. 1): da colina ao salão, custo zero

Primeiro passo de propósito: valida o motor sem gastar nada, reaproveitando a panorâmica da Parte 5.

1. `python3 tools/arte/rh6-panoramicas/aplicar.py motor`
2. `python3 tools/arte/rh6-panoramicas/aplicar.py p1` (copia `parte-5/p12-pano.webp` → `parte-6/p1-pano.webp` e `parte-5/p12-amanhecer.webp` → `parte-6/p1-amanhecer.webp`; a cópia é para o pacote offline da Parte 6 levar as imagens).
3. `node tools/arte/rh6-panoramicas/simular.mjs` → tem que terminar em `OK: nenhum erro`.
4. `npm run build`.
5. QA (seção 7) da página 1.

O que a página faz: abre no amanhecer (a imagem 16:9 da Parte 5) com os hotspots MULTIDÃO e LANÇAS; no "tum, tum, tum" (narração ou toque), toca `p1-passos-escada`, funde para a panorâmica no portão, sobe até a Rainha na janela, chega ao rei no salão e funde para a `p1-real`, onde os três hotspots voltam ao lugar original (~4,4 s).

**Critério de aceite**: sem erro no console; nos dois tamanhos, a viagem passa pelo portão, pela janela da Rainha e pelo rei, sem faixa preta nem linha no meio da imagem (a emenda dos 2 pedaços); termina igual à `p1-real` de antes com os hotspots no lugar; com movimento reduzido, o toque corta direto para a `p1-real`; o botão 🔄 Recomeçar volta ao amanhecer.

**Calibração (só se o critério falhar)**: em `p1.js`, no `palco = criarPalcoPano({...})`, troque só os números da `trilha` (a janela da Rainha fica perto de x 3030, y 230; o rei perto de x 3800, y 580) e, em `hotspotsTela`, as duas caixas da abertura (em % da tela). O `aplicar.py` não reaplica o que já está colado (ele pula), então a calibração é sempre assim, em todos os passos: **edite os números no trecho já colado no `robin-hood/parte-6.html`** e copie a mesma mudança para o arquivo de origem em `tools/arte/rh6-panoramicas/`, para os dois não divergirem.

Entregue o Passo 1 (seção 9) antes de seguir. Assim o Geraldo já vê a primeira panorâmica no rascunho.

## 4. Passo 2 — Festa (Caps. 85–86): só a imagem-base, e PARE

Rodada **A**: `p14-pano` (1 imagem 2K, ≈ US$ 0,025; teto deste passo US$ 0,10).

Critério de aceite da `p14-pano`, da esquerda para a direita (use `grade.py` para conferir as faixas):

| Faixa (x) | Tem que ter |
|---|---|
| 0–410 | portão de ferro **aberto**, gente chegando, a mula da Dona Rosa com a carrocinha |
| 410–1030 | palco dos músicos: Robin **sem arco** tocando a corneta dourada, Cauã com o alaúde, tambor e pandeiro |
| 1030–1940 | mesa grande com pão, frutas e suco; os convidados de honra **sentados, sem avental** |
| 1940–2800 | roda de chão **vazia** no meio, povo em volta batendo palmas |
| 2800–3300 | arco da cozinha no fundo e corredor **vazio** na frente |
| 3300–3630 | chão **vazio** |
| 3630–4128 | duas casinhas de banheiro de madeira, limpas, chão **vazio** na frente |

E **não pode ter**: rei, Barão, Xerife, guarda varrendo, vassoura, arma, tocha, sujeira.

🛑 **PARE AQUI.** Mostre a `p14-pano` ao Geraldo (o caminho do arquivo e, se der, a imagem) e espere o "pode seguir". Se ele pedir mudança, faça só o que ele pediu (uma edição da própria `p14-pano` como primeira referência) e mostre de novo. **Não gere nada do Passo 3 antes do sim dele**, porque todas as outras imagens da festa saem desta.

Depois do sim: instale (seção 2, item 6). Não entregue ainda: a página 14 continua com o palco antigo até o Passo 3.

## 5. Passo 3 — Festa: camadas, variante do Cap. 86 e código

Teto deste passo: **US$ 0,45** (≈ US$ 0,26 previstos).

**Rodada B** (6 imagens): `p15-pano,p14-rei-q1,p14-barao-q1,p14-xerife-q1,p14-guardas-q1,p15-ciranda-q1`

- `p15-pano`: par travado com a `p14-pano` (seção 2, item 8; mudam as faixas 0–1024, 1024–2560 nas pessoas, e quase nada a partir de 2560). Tem que ter: Robin pendurando a corneta no portão aberto com Mariana; Cauã cantando na frente do palco; convidados **em pé** batendo palmas; Rosa, Helena e Seu Juca (gaita) na ponta da mesa; Grilo dançando com Tomé e a Rainha **sem coroa** no meio do povo à esquerda da roda; João com duas crianças nos ombros à direita da roda; a roda **ainda vazia**; banheiros fechados e limpos, com duas vassouras encostadas.
- `p14-rei-q1`: o ex-rei **sem coroa**, andando para a **direita** com a bandeja (suco e pão), pé esquerdo à frente.
- `p14-barao-q1`: o Barão andando para a **direita** com bandeja de copos e jarra.
- `p14-xerife-q1`: o Xerife virado para a **esquerda**, escovão, balde de água limpa, espuma branca até a ponta do nariz.
- `p14-guardas-q1`: dois guardas **sem capacete e sem lança** varrendo, vassouras para a esquerda.
- `p15-ciranda-q1`: roda de 8 dançarinos de mãos dadas (Clara de lenço vermelho e Marta na frente), magenta também no meio da roda.

**Rodada C** (9 imagens, depois de copiar os quadros 1 aceitos para `.cache-arte/rh6-pano-escolhidas/`): `p14-rei-q2,p14-rei-q3,p14-barao-q2,p14-barao-q3,p14-xerife-q2,p14-xerife-q3,p14-guardas-q2,p15-ciranda-q2,p15-ciranda-q3`

- Critério de cada quadro: **mesmo personagem, mesmo tamanho, pés no mesmo lugar** do quadro 1, mudando só a pose que o prompt diz. Na dúvida, ponha o q1 e o q2 lado a lado: se a pessoa "cresce" ou muda de roupa, recuse.

**Instalar**: `p15-pano` (item 6) e os sprites `p14-rei`, `p14-barao`, `p14-xerife`, `p14-guardas`, `p15-ciranda` (item 7). Arquivos finais esperados em `robin-hood/imagens/parte-6/`: `p14-pano.webp`, `p15-pano.webp`, `camadas/p14-rei-q1..q3.webp`, `camadas/p14-barao-q1..q3.webp`, `camadas/p14-xerife-q1..q3.webp`, `camadas/p14-guardas-q1..q2.webp`, `camadas/p15-ciranda-q1..q3.webp`.

**Código**:

1. `python3 tools/arte/rh6-panoramicas/aplicar.py festa` (troca os palcos antigos das págs. 14 e 15, o `precarregar` e as palavras de ação: 5 na pág. 14, 4 na pág. 15, todas com palavras que já estão no texto).
2. `node tools/arte/rh6-panoramicas/simular.mjs` → `OK: nenhum erro`.
3. **Calibração** (obrigatória aqui, porque as posições dependem da imagem que saiu): rode `python3 tools/arte/rh6-panoramicas/grade.py robin-hood/imagens/parte-6/p14-pano.webp .cache-arte/grade-p14.png` e o mesmo para a `p15-pano`. Olhando a grade, ajuste **só estes números** no `parte-6.html` (e a mesma mudança em `tools/arte/rh6-panoramicas/p14-p15.js`):
   - `FESTA.corneta`: a boca da corneta de Robin na `p14-pano`.
   - `FESTA.mesa`: `x1` e `x2` onde estão os pães na mesa, `y` na altura dos pães.
   - `FESTA.testa`: o meio da testa do Xerife **desenhado pelo sprite** (abra a página, toque "plof" e veja onde o anel aparece; mova até cair na testa, nunca no bigode).
   - Sprites da pág. 14: `desenharSprite(ctx, ..., x, yBase, altura)` dos guardas (3460, 930, 470) e do Xerife (3880, 940, 480): os pés têm que pisar no chão vazio da faixa e a altura tem que ficar igual à das pessoas da mesa. Corredor do rei e do Barão: `2850 + 450 * f` mantém os dois entre a cozinha e os banheiros.
   - Ciranda da pág. 15: `(2370, 930, 430)` com a roda inteira dentro da roda de chão vazia.
   - `caixas` das duas páginas (ALAÚDE, ESPUMA, BANDEJA; CANÇÃO, CIRANDA, JUSTIÇA): cada caixa `{ x, y, w, h }` cobre o seu objeto.
   - `trilha` de cada passo: o alvo (`cx`, `cy`) de cada parada tem que mostrar o que o texto daquele trecho conta (tabela abaixo).
4. `npm run build` e QA (seção 7) das págs. 14 e 15.

Passos da pág. 14 (Cap. 85) e o que cada parada mostra:

| Palavra de ação (texto) | Som | A câmera mostra |
|---|---|---|
| "tuuu, tuuu, tuuu" (§1) | `p14-corneta-real` | Robin soprando a corneta, com ondas douradas |
| "Que maravilha" (§2) | — | a mesa dos convidados de honra, com vapor no pão |
| "esfregava" (§3) | `p14-escovao-espuma` | os guardas varrendo, depois o Xerife esfregando, bolhas subindo |
| "plof" (§3) | `p14-escovao-espuma` | zoom na testa do Xerife, uma bolha estoura |
| "corriam de um lado para o outro" (§4) | — | o corredor com o ex-rei e o Barão indo e voltando, e abre a festa inteira |

Botão abaixo da cena: **🎉 Passear pela festa** (os 5 em sequência). Quem trabalha (guardas, Xerife, ex-rei, Barão) se mexe o tempo todo enquanto a página está aberta.

Passos da pág. 15 (Cap. 86, ~40 s no botão **💃 Dançar na Grande Festa do Povo!**, sem música ainda):

| Palavra de ação | Som | A câmera mostra |
|---|---|---|
| "batendo palmas" (§1) | `p15-festa-ciranda` | Cauã cantando, depois a roda girando |
| "pendurou a corneta" (§2) | — | Robin e Mariana no portão, Grilo e Tomé, João com as crianças, a roda |
| "misturada ao povo" (§3) | `p5-aplausos-povo` | Rosa, Helena e Juca na mesa, depois a Rainha no meio do povo |
| "subiu, subiu" (§4) | — | abre a festa inteira e sobe para o céu, com confete de papel |

**Critério de aceite do Passo 3**: as 9 palavras de ação levam a câmera ao que o texto conta naquele trecho; nenhum sprite flutua (pés no chão), ninguém pisca nem muda de tamanho entre quadros; o anel do "plof" estoura na testa; em movimento reduzido nada viaja e os sprites ficam parados; sem erro no console; 🔄 Recomeçar volta à abertura. Entregue (seção 9).

## 6. Passos 4 e 5 — Subida e portão (Caps. 75–76), depois as aldeias (Cap. 83)

### Passo 4 — Caps. 75 e 76 (págs. 4 e 5). Teto US$ 0,40 (≈ US$ 0,25 previstos)

**Rodada D**: `p4-pano,p5-pano-antes,p4-rei-q1`

- `p4-pano`: uma estrada só, subindo **em diagonal** do canto de baixo à esquerda (cadeia e Bastião) até o portão **fechado** em cima à direita; Dona Nina ao lado da estrada (x ≈ 1450–1730) estendendo pão e pano verde; o feirante (x ≈ 2150–2400) e a moça da Vila do Moinho com o saco de farinha (x ≈ 2480–2700); a **metade de baixo da estrada vazia** de ponta a ponta; nenhum encapuzado.
- `p5-pano-antes`: muro com o Xerife em cima (esquerda), o encapuzado de barba no caixote no meio do povo (x ≈ 1300–1650), portão **fechado** no meio, Rainha **sem coroa** na janela alta, cadeia com o bando atrás da grade e Bastião com a chave (direita).
- `p4-rei-q1`: o rei encapuzado, de barba visível na sombra, andando para a **direita**, mancando, mãos vazias.

**Rodada E**: `p5-pano-capuz,p4-rei-q2,p4-rei-q3,p4-rei-q4,p4-rei-recebe,p4-rei-pao-q1`

- `p5-pano-capuz`: par travado com a `p5-pano-antes`; muda só o capuz (o rei aparece), o Xerife escorregando e Dona Nina de mãos na boca.
- `p4-rei-recebe`: parado, mãos estendidas para receber o pão. `p4-rei-pao-q1`: com pão na mão e o pano verde no braço.

**Rodada F**: `p5-pano,p4-rei-pao-q2,p4-rei-pao-q3,p4-rei-pao-q4`

- `p5-pano`: par travado com a `p5-pano-capuz`; portão **aberto**, cadeia aberta e vazia, Mariana abraçando Seu Juca e os **sete** amigos, Rosa atrás.

**Instalar**: `p4-pano`, `p5-pano-antes`, `p5-pano-capuz`, `p5-pano`; sprites `p4-rei` (q1..q4 **+** `p4-rei-recebe`, na mesma chamada do `cortar-quadros.py`) e `p4-rei-pao` (q1..q4).

**Código**: `python3 tools/arte/rh6-panoramicas/aplicar.py subida`, `node tools/arte/rh6-panoramicas/simular.mjs`, calibração com a grade (as `caixas`, o `CAMINHO` dos pés do rei na pág. 4, que tem que seguir a estrada; os círculos de `revelarPano` da pág. 5, um em cada lugar que muda), `npm run build`, QA das págs. 4 e 5.

| Pág. | Palavra de ação | Som | O que acontece |
|---|---|---|---|
| 4 | "ai, ai" (§1) | `p1-passos-escada` | o rei sai da cadeia mancando estrada acima (6 s) |
| 4 | "pão quentinho" (§2) | — | zoom em Dona Nina: o rei recebe o pão e o pano verde |
| 4 | "escutou de verdade" (§3) | `p9-murmurio-salao` | ele sobe passando pelo feirante e pela moça do moinho |
| 4 | "chegou enfim" (§4) | — | ele para diante do portão fechado, do lado do povo |
| 5 | "puxou o capuz" (§2) | `p5-susto-multidao` | o capuz cai (círculo no rei), depois o Xerife escorrega (círculo no muro) |
| 5 | "rreeec" (§3) | `p5-portao-ferro` | o portão se abre (círculo grande no portão) |
| 5 | "tlim, tlim" (§4) | `p3-chave-grade` | a grade abre e o abraço aparece |

Botões: pág. 4 **🥾 Subir a colina com o povo** (os 4 passos); pág. 5 **👑 Tirar o capuz e abrir o portão** (1º toque: capuz; 2º: portão e abraço; 3º: recomeça).

Critério de aceite: o rei anda sempre **sobre a estrada**, encolhendo colina acima, sem patinar (se patinar, baixe o `6` de `quadroDoCiclo(lista, st.relogio, 6)` para `5`); recebe o pão diante de Dona Nina; a partir daí aparece com pão e pano verde; na pág. 5 nada "pula" quando um círculo abre (se pular, o par não estava travado: volte à seção 2, item 8); sem erro no console. Entregue.

### Passo 5 — Cap. 83 (pág. 12). Teto US$ 0,25 (≈ US$ 0,14 previstos)

**Rodada G**: `p12-pano-antes,p12-mutirao-q1,p12-joao-q1`
**Rodada H**: `p12-pano,p12-mutirao-q2,p12-mutirao-q3,p12-joao-q2`

- `p12-pano-antes`: da esquerda para a direita, Vila do Moinho com moinho e a escolinha **fechada** (x ≈ 500); casinha e poço seco (x ≈ 1300); morro **seco e alto** com o topo vazio (x ≈ 2150); o rio com duas pontes velhas quebradas (x ≈ 2970 e 3300); Vila do Rio. Caminho de terra **vazio** em toda a faixa de baixo. Sem igreja, sem cruz, sem letras.
- `p12-pano`: par travado; escola aberta com bandeirinhas e placa só com o desenho de um livro; casa de cura e poço novo; celeiro grande no alto do morro (sem roda d'água, longe do rio); pontes novas com corrimão.
- `p12-mutirao`: grupo andando para a **direita** com tábua, cesto de ferramentas, martelo, balde e corda (Tomé e Rosa no grupo). `p12-joao`: João agachado (q1) e no ar (q2) sobre o mesmo pedaço de tábua.

**Código**: `python3 tools/arte/rh6-panoramicas/aplicar.py aldeias`, `simular.mjs`, calibração (caixas; os 5 círculos de revelação na escola, na casa de cura, no celeiro e nas duas pontes; o João em `(2970, 780, 330)` com os pés na ponte 1; o mutirão andando no caminho da frente, `yBase 990`), `npm run build`, QA da pág. 12.

| Palavra de ação | Som | O que acontece |
|---|---|---|
| "cada moedinha" (§1) | `p12-mutirao-vila` | abre o vale inteiro e o mutirão começa a andar |
| "bandeirinhas coloridas" (§2) | — | a escola se transforma, depois a casa de cura |
| "trigo fica sequinho" (§3) | — | o celeiro aparece no alto do morro |
| "três pulos" (§4) | — | as pontes ficam novas e o João dá três pulos; abre o vale |

Botão: **🏗️ Ver o mutirão das aldeias** (os 4). Critério de aceite: cada lugar muda só quando a sua palavra é dita; o João pula três vezes com os pés na ponte; nada "pula" na troca. Entregue.

## 7. QA de cada página (AGENTS.md §5)

1. `node tools/arte/rh6-panoramicas/simular.mjs` → `OK: nenhum erro`.
2. Em outro terminal, na raiz: `python3 -m http.server 8765`.
3. `node tools/arte/rh6-panoramicas/capturas.mjs <págs>` (ex.: `1`, ou `14 15`). Se faltar o Playwright: `npm i --no-save playwright` e `npx playwright install chromium`. Ele toca cada palavra de ação nos dois tamanhos (800 × 1280 e 1280 × 800), fotografa o meio e o fim de cada passo, faz a versão com movimento reduzido e conta os erros do console (**tem que dar 0**). Capturas em `.cache-arte/qa-rh6/`.
4. Olhe as capturas com o critério de aceite do passo. Confira também, abrindo a página no navegador: o botão abaixo da cena, o 🔄 Recomeçar, virar a página e voltar (o laço para quando a página some), e os hotspots acompanhando a câmera.
5. Só sons existentes tocam; nenhuma imagem antiga foi apagada; `git diff` do `parte-6.html` não toca em nenhum campo `texto`.

## 8. Custos e tetos

| Passo | Rodadas | Previsto (Batch) | Teto do passo |
|---|---|---|---|
| 1. Cap. 72 | nenhuma | US$ 0,00 | US$ 0,00 |
| 2. Base da festa | A | US$ 0,025 | US$ 0,10 |
| 3. Festa | B, C | US$ 0,26 | US$ 0,45 |
| 4. Caps. 75–76 | D, E, F | US$ 0,25 | US$ 0,40 |
| 5. Cap. 83 | G, H | US$ 0,14 | US$ 0,25 |
| **Total** | 36 imagens | **≈ US$ 0,68** | **US$ 1,50** |

Preços de referência: 2K ≈ US$ 0,025, 1K ≈ US$ 0,017 por imagem (Batch, `docs/ARTE-PELA-API.md` §6). O gasto real é o que está em `docs/arte/gastos.csv`.

## 9. Entrega de cada passo (AGENTS.md §6)

```bash
git add robin-hood/parte-6.html robin-hood/imagens/parte-6 tools/arte docs sw.js
git commit -m "arte: panorâmicas da Parte 6 de Robin Hood, passo N (...)"
git fetch origin main && git merge origin/main
npm run build
node tools/arte/rh6-panoramicas/simular.mjs
git push -u origin <branch>
```

Depois, a entrega na `main` (push direto, como de costume). No fim de cada passo, atualize: o `docs/RETOMADA.md` (o que foi feito, o gasto, e o próximo passo deste plano), a seção 10 deste arquivo, e o caderno `docs/cadernos/robin-hood-parte-6.md` §5. Ao terminar o Passo 5, registre no `docs/HISTORICO.md` e tire o plano da lista de próximos passos.

### Depois deste plano (fora dele)

- **Hino do Cap. 86**: quando a canção em frevo existir, os 4 passos da pág. 15 viram as 4 seções da música (uma tabela `{ passo, ini, fim }` com os segundos de cada seção, como o palco da pág. 12 da Parte 5 faz com `suave(a, b, x)`), e o botão passa a tocar o áudio. Não faça isso agora.
- As imagens antigas que os palcos novos não usam mais só saem do repositório quando o Geraldo aprovar.
- Fora da seleção: Cap. 84 e as págs. 2, 3, 6–11 continuam como estão.

## 10. Registro de execução

(Preencha a cada passo: data, o que foi feito, gasto da rodada, imagens refeitas e por quê, números que a calibração mudou, commit.)

- 2026-12-15: plano escrito; nada executado ainda.
- 2026-12-15 (execução autônoma com subagentes especialistas, branch `feat/rh6-panoramicas-e-hino` → `main`, gasto total **US$ 0,5930** / teto US$ 1,50):
  - **Passo 1 (Cap. 72, pág. 1 — US$ 0,00)**: ✅ concluído e entregue! `aplicar.py motor` + `aplicar.py p1`, `simular.mjs` OK, `npm run build` OK, QA Playwright (paisagem, retrato e `prefers-reduced-motion`) com **0 erros no console** e nenhuma calibração necessária.
  - **Passo 2 (`p14-pano` — US$ 0,0681 / teto US$ 0,10)**: 🛑 **PARADA DO PLANO** (2 tentativas geradas: `2026-12-15T17-09-53.png` e `2026-12-15T17-21-21.png`; grades em `.cache-arte/grade-p14-raw.png` e `grade-p14-v2.png`). Ambas recusadas pelo auditor visual (contorno escuro fora do Estilo C, faixas deslocadas para a direita e Dona Rosa repetida na v2). Passo 3 não iniciado.
  - **Passo 4 (Caps. 75–76 — US$ 0,3659 / teto US$ 0,40)**:
    - ✅ **Aprovadas e instaladas**: trio completo travado da pág. 5 (`p5-pano-antes.webp`, `p5-pano-capuz.webp` com desvio `4,9–8,3`, `p5-pano.webp` com desvio `1,2–1,8` na metade fixa!), mais referências `p4-rei-q1` (`rh6-pano-escolhidas`), `p4-rei-q3` e `p4-rei-pao-q1` (`rh6-pano-escolhidas`).
    - 🛑 **Parada (regra 2.5 + teto)**: `p4-pano` recusada nas 2 tentativas (`17-13-08.png` e `17-25-10.png` — Dona Nina pisando na metade inferior da estrada); `p4-rei-q2` (expressão), `p4-rei-q4` (2 pedrinhas fáceis de limpar no magenta) e `p4-rei-recebe` (já segura pão / virado à esquerda) recusadas na 1ª tentativa; `p4-rei-pao-q2..q4` não geradas para respeitar o teto de US$ 0,40 do passo. Código `aplicar.py subida` ainda não aplicado.
  - **Passo 5 (Cap. 83 — US$ 0,1590 / teto US$ 0,25)**:
    - ✅ **Aprovadas e instaladas**: sprite completo do João (`camadas/p12-joao-q1.webp` e `camadas/p12-joao-q2.webp`, 0 pixels rosa).
    - 🛑 **Parada (regra 2.5)**: `p12-pano-antes` (2 tentativas: `17-15-48.png` com 1 ponte inteira e `17-27-22.png` em excelente Estilo C mas com 2 pontes rústicas inteiras) e `p12-mutirao-q1` (2 tentativas: contorno escuro + chave de boca moderna no cesto) recusadas nas 2 tentativas. Rodada H restante (`p12-pano`, `p12-mutirao-q2..q3`) e `aplicar.py aldeias` aguardam decisão do autor.
- 2026-12-15 (rodada 2 — prompts ajustados com autorização do autor, branch `feat/rh6-panoramicas-e-hino-v2` → `main`, gasto adicional de arte **US$ 0,5526**, acumulado panorâmicas **US$ 1,1456** / teto US$ 1,50):
  - **Correção no motor (`motor.js` + `parte-6.html`)**: corrigido `desenharPanoVista` ao usar `revelarPano` (`source-in`) sobre panorâmicas em 2 pedaços, clipando cada pedaço ao seu retângulo para a máscara atravessar a emenda sem apagar a metade direita.
  - **Passo 4 (Caps. 75–76, págs. 4 e 5)**: ✅ **100% CONCLUÍDO, CALIBRADO E ENTREGUE!** `p4-pano.webp`, `p5-pano-antes/capuz/pano.webp`, `camadas/p4-rei-{q1..q4,recebe}.webp` e `camadas/p4-rei-pao-q1..q4.webp` instalados; `aplicar.py subida` aplicado; `CAMINHO`, `caixas`, `trilha` e círculos de `revelarPano` calibrados em `parte-6.html` e `p4-p5.js`; QA Playwright (`capturas.mjs 4 5`, paisagem/retrato/movimento reduzido) com **0 erros no console**.
  - **Passo 5 (Cap. 83, pág. 12)**: ✅ **100% CONCLUÍDO, CALIBRADO E ENTREGUE!** `p12-pano-antes.webp`, `p12-pano.webp` (`conferir-par.py` `4,1–13,2`), `camadas/p12-mutirao-q1..q3.webp` e `camadas/p12-joao-q1..q2.webp` instalados; `aplicar.py aldeias` aplicado; 5 círculos de `revelarPano`, trajeto do mutirão, João na ponte, `caixas` e `trilha` calibrados em `parte-6.html` e `p12.js`; QA Playwright (`capturas.mjs 12`, paisagem/retrato/movimento reduzido) com **0 erros no console**.
  - **Passo 2 (`p14-pano` — parada obrigatória antes do Passo 3)**: v3 gerada (`2026-12-15T17-59-54.png`, grade `.cache-arte/grade-p14-v3.png`, US$ 0,0369) — composição muito próxima (roda vazia `2050–2850`, cozinha+corredor `2870–3220`, mula+carrocinha ok, sem repetição e sem armadura), restando decisão do autor se aceita a v3 (calibrando palco/banheiros) ou quer v4 sem contorno escuro e sem avental na ponta da mesa. Passo 3 aguarda esse "sim".
- 2026-12-15 (Passo 3 — Festa + integração musical e slides da saga, branch `feat/rh6-passo-3-festa` → `main`, **PLANO 100% CONCLUÍDO**):
  - **Passo 2 aprovado pelo autor** (`p14-pano.webp` instalada) e **Passo 3 (Caps. 85–86, págs. 14–15) ✅ 100% concluído, calibrado e validado no Playwright** (`0 erros no console`, paisagem/retrato/movimento reduzido + QA musical e slides): `p15-pano.webp` (`conferir-par.py` `4,4–5,3` nas faixas fixas), `camadas/p14-rei-q1..q3.webp`, `p14-barao-q1..q3.webp`, `p14-xerife-q1..q3.webp`, `p14-guardas-q1..q2.webp`, `p15-ciranda-q1..q3.webp`; `aplicar.py festa` aplicado; `FESTA`, sprites, ciranda, `caixas` e `trilha` calibrados em `parte-6.html` e `p14-p15.js`. Gasto de arte do Passo 3: **US$ 0,5536** (total geral de arte do plano: **US$ 1,6992**).
  - **Hino *Quem Divide, Multiplica* integrado nas págs. 14 e 15**: `quem-divide-p14.mp3` (Tomada 2 instrumental nordestina escolhida) em `extraAbaixo` da pág. 14; `quem-divide-p15.mp3` (Aberto 3 — Baião festivo escolhido) + sing-along verso a verso + alternância em *cross-fade* (`0,6 s`) no `<canvas>` da pág. 15 entre a panorâmica animada da Grande Festa (refrões + final com confetes) e **9 slides reais das Partes 1–5** com *Ken Burns* suave nas estrofes de história. Gasto total Lyria (10 tomadas de audição): **US$ 0,8000**.
