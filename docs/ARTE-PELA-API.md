# 🖼️ Arte pela API do Gemini (Nano Banana 3, modo Batch)

> Regras gerais de ilustração (valem para qualquer obra e qualquer agente): receita geral, `docs/RECEITA-CLASSICO-VIVO.md` §6.3. As regras da Imaginação de Dom Quixote (§4.1 abaixo) estão resumidas em `docs/receitas/DOM-QUIXOTE.md` §3.

**Modelo padrão do projeto (adotado em 2026-12-13)**: **Nano Banana 3 (`gemini-nano-banana-3`, lançado em 2026-12-08)** — tanto na geração nativa do Antigravity (`image-generator`, sem custo extra dentro da cota do plano Pro) quanto pela API paga (`npm run gerar:imagens`, modo Batch, **metade do preço** do antigo Nano Banana 2). **A API paga só é usada com autorização do humano no prompt inicial da sessão** (`AGENTS.md` §2.7) e só para o que ele autorizou.

*Registro histórico (Nano Banana 2)*: Primeiro uso em 2026-10-24, Parte 2, páginas 4 a 8 (10 cenas + 5 camadas), **US$ 0,57**; 9 Imaginações refeitas: **US$ 0,42** (total P2: **US$ 0,99**); Partes 3 e 4 inteiras: **US$ 1,60** (§5); nova Parte 4: **US$ 0,90** + **US$ 0,38**; Robin Hood P1–P5 também foram ilustradas originalmente no Nano Banana 2. Em **2026-12-13**, o Nano Banana 3 foi validado na reconstrução panorâmica completa do Cap. 60 de Robin Hood P5 (edição cirúrgica, ponte panorâmica sem emenda 3,2:1 e sprites de animação em 3 quadros) e passou a ser o padrão oficial.

## 1. Modelo e preço (atualizado em 2026-12-13)
| Modelo | ID | Imagem 1K Standard | **1K Batch (-50%)** | **2K Batch** | Observação |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Nano Banana 3 (PADRÃO — Antigravity e API)** | `gemini-nano-banana-3` | ~US$ 0,034 | **~US$ 0,017** | ~US$ 0,025 | Edição por objeto, RGBA nativo, decomposição em camadas, até 8K |
| Nano Banana 2 (legado, usado em DQ e RH P1–P5) | `gemini-3.1-flash-image` | US$ 0,067 | US$ 0,034 | US$ 0,050 | Mantido em `PRECO` para listas antigas |
| Nano Banana 2.1 (legado) | `gemini-nano-banana-2.1` | US$ 0,034 | US$ 0,017 | — | Superado pelo Nano Banana 3 pelo mesmo custo |
| Nano Banana Pro | `gemini-3-pro-image` | US$ 0,134 | US$ 0,067 | — | Só para casos excepcionais |

- **Batch = metade do preço** (~US$ 0,017 por imagem 1K no Nano Banana 3; entrada US$ 0,75/M, texto/raciocínio US$ 3,75/M, imagem US$ 15/M no Batch), e na prática cada lote volta em **2 a 4 minutos** (a meta oficial é 24 h). Use Standard (`--standard`, ~US$ 0,034/img) só para uma edição cirúrgica isolada ou se o Batch travar.
- Em 16:9, 1K gera `1376 × 768` pela API (e `1344 × 756` no Antigravity nativo, também 16:9 exato — ambos otimizados por `tools/otimizar-imagens.py`). Não peça 2K em cenas 16:9 comuns; reserve 2K para panorâmicas largas (`4:1`).
- As imagens de referência continuam muito baratas (~US$ 0,0008 por imagem no Batch): mande 1 a 3 referências da própria obra sem medo para travar estilo, luz e personagens.
- **Uso já aprovado em obras em andamento (ex.: Robin Hood Parte 6)**: testado em 2026-12-13 usando fundos prontos e fichas de personagens de Robin Hood, o Nano Banana 3 manteve fielmente o Estilo C (diorama de papel recortado 3D). Não é preciso esperar um livro novo para adotá-lo — basta ancorar os prompts nas referências da obra.

## 2. Como rodar
```bash
npm run gerar:imagens -- --lista tools/arte/dom-quixote-parte-2.mjs --seco                 # pedidos e custo, sem chamar a API
npm run gerar:imagens -- --lista tools/arte/dom-quixote-parte-2.mjs --ids p4-real,p5-real --autorizado
npm run gerar:imagens -- --lista ... --lote batches/<id>                                   # retoma um lote enviado
python3 tools/recortar-camada.py .cache-arte/<id>/<data>.png dom-quixote/imagens/parte-2/camadas/<id>.png [--sem-rosa]
npm run build:images && npm run build
```
- A lista (`tools/arte/<livro>-parte-N.mjs`) tem o estilo-mestre, as fichas dos personagens (`[QUIXOTE]`, `[SANCHO]`…, inseridas só quando o prompt as cita) e os pedidos (`id`, `destino`, `refs`, `proporcao`, `tamanho`, `camada`, `prompt`).
- As imagens recebidas ficam em `.cache-arte/<id>/` (fora do Git). O Claude olha cada uma e copia a escolhida para o `destino`. O gasto vai para `docs/arte/gastos.csv`.

## 3. Fluxo em rodadas (o que funcionou)
1. **Rodada 1**: todas as cenas `-real` + as camadas que não dependem de cena (no exemplo, o balão e a cabra), num lote só.
2. Olhar, aceitar, converter (`.webp`), **medir as posições reais** (personagens, áreas livres) na arte entregue.
3. **Rodada 2**: as `-imag` como **edição** da `-real` aceita (a `-real` é a 1ª referência; "keep the camera… exactly") + as camadas que usam a cena como referência.
4. **Rodada 3**: só o que falhou, com o prompt corrigido. Foram 2 refeitas em 15 (13%).
5. Posicionar as camadas no `parte-N.html` **pela arte**, e não pelo plano: o modelo segue a composição pedida só aproximadamente (a poeira, o balão e as cabras mudaram de lugar em relação ao TODO).

## 4. Lições aprendidas

### 4.1 A Lente da Imaginação precisa TRANSFORMAR (a lição mais importante)
- ❌ **Errado** (primeira rodada): "Edit the reference image keeping everything exactly, only change X". O modelo obedece demais: Dom Quixote continua de armadura enferrujada e bacia de latão, Rocinante continua marrom, e só um detalhe muda. O humano reprovou: "mantiveram os elementos da realidade, sem verdadeiramente transformar a cena e os personagens".
- ✅ **Certo**: a lista tem uma **bíblia da Imaginação** (`imaginacao` em `tools/arte/<livro>-parte-N.mjs`), que entra em todo pedido com `imaginacao: true`:
  1. "Da Realidade, mantenha **só** a câmera, o layout e o lugar, o tamanho e a pose de cada personagem. **Transforme todo o resto.**"
  2. As transformações obrigatórias dos personagens fixos: Dom Quixote → **cavaleiro dourado** (armadura de ouro com filigrana, elmo de viseira aberta e pluma vermelha, capa carmim, lança de ouro com flâmula, o mesmo rosto); Rocinante → **corcel branco** (crina prateada, manta carmim e ouro); Sancho → **escudeiro orgulhoso**, reconhecível (túnica azul-celeste com ouro, escudinho nas costas), e o burrico com manta de festa.
  3. O que **não pode sobrar** ("NO rusty armour, NO brass basin, NO skinny brown horse").
  4. O mundo vira conto de fadas (ouro, violeta, rosa, turquesa, brilhos), e cada página diz **as suas** transformações, tiradas do texto de Cervantes (o barbeiro → cavaleiro em fuga, e o burrinho dele → corcel malhado; as cordas de Rocinante → fitas encantadas; os cabreiros → pastores da Idade de Ouro).
- **Referências da Imaginação**, nesta ordem: (1) a `-real` da página (layout); (2) uma Imaginação aprovada com o cavaleiro dourado e Sancho (`imagens/p7-imag.webp`, da Parte 1); (3) uma ficha do banco (`biblioteca/referencias/personagens/don-quixote-cavaleiro-dourado.png`, `dom-quixote-heroi-dourado.png`, `rocinante-corcel-branco.png`); (4) a Imaginação anterior da página, quando tinha elementos bons (gigante, mago, sábio, exércitos), citada no prompt como "like the last reference image". Não use `gigantes-moinhos.png` (estilo cartoon vetado, AGENTS §4.4).
- **Escala e lugar**: o corcel branco com manta tende a sair **maior** e a ir para o centro. Quando o lugar importa (troca de lente sem "pulo"), diga o tamanho em relação à Realidade ("no taller than half the picture height, exactly the size of the brown horse in the reality version, standing still") e troque a ficha do cavaleiro grande por uma cena com cavaleiros pequenos.
- **Objetos nas mãos**: "gripping its rim firmly with BOTH hands (his hands touch the helmet; it does not float)". Sem isso, o objeto mágico flutua.
- **Animais a mais**: o modelo acrescenta o burrico de Sancho em toda cena. Quando ele não está na página, diga "it is the ONLY animal on the road".

### 4.2 Camadas e demais lições
- **Camadas sobre magenta puro (#FF00FF), nunca sobre branco.** O modelo não entrega transparência. Recortar fundo branco come as partes claras (o avental da pousada) e deixa "chão" claro (P-003/P-005). O magenta saiu uniforme e o `recortar-camada.py` tira o fundo, desmistura as bordas (sem halo rosa) e corta justo.
- **Poeira, fumaça e fiapos**: o modelo pinta fiapos rosados misturados ao magenta. Para desenhos sem rosa nenhum (poeira, madeira), use `--sem-rosa`.
- **Diga o que NÃO pintar quando há camada por cima**: "Do NOT paint the hammers… the space stays clear" funcionou (galpão vazio + camada de martelos). Áreas livres pedidas em % ("the upper right part… must be EMPTY") também.
- **A edição da `-real` mantém câmera e personagens**, mas pode mudar poses e acrescentar objetos. Repita no prompt o que não pode mudar ("Keep his pose EXACTLY: both arms raised…", "single oak-branch lance, do not add any other lance").
- **Monstros**: "never monstrous" não bastou (veio um gigante de olhos em brasa e rachaduras de lava). Descreva o rosto: "gentle bearded face, kind ordinary eyes, no glowing eyes, no frown", e mande um gigante já aprovado como referência.
- **Referências**: uma cena da mesma parte com Dom Quixote e Sancho de perto (`parte-2/p3-real`) segura rosto, roupa e traço; uma segunda dá a luz ou o cenário.
- **Sem texto legível**: "only golden swirls, absolutely no letters or words" funcionou no livro do sábio.

- **Contorno branco de "adesivo"**: às vezes o modelo pinta um contorno branco em volta da camada (o Clavilenho veio assim duas vezes, mesmo com "NO white outline" no pedido). Não pague outra geração: `recortar-camada.py --sem-contorno` descasca, a partir do fundo, os pixels claros (pela cor já desmisturada do magenta) até o traço de lápis do desenho.
- **Objeto que pendura**: em vez de depender de ganchos pintados no cenário (o modelo os pôs num cabideiro fora do lugar), a camada traz **o próprio gancho** no alto (`p6-odre` da Parte 3) e pendura em qualquer ponto da parede.
- **Fantasias com lençol branco: nunca capuz pontudo.** Na nova Parte 4, "dois homens de lençol branco com máscara pontuda" (os magos de mentira da jaula) veio como capuz branco pontudo com furos nos olhos: a imagem da Ku Klux Klan. Peça o lençol "só dos ombros para baixo", um **chapéu de mago de papelão colorido** e uma meia-máscara, e escreva "NO white pointed hoods, NO hoods covering the head". Olhe toda imagem também por esse lado: símbolos de ódio, de violência ou de grupos reais nunca passam, por mais engraçada que a cena seja.
- **Arte antiga que casa com o texto novo pode ser reaproveitada por caminho** (`real: './imagens/acervo/parte-4-v1/p2-real.webp'`), sem copiar o arquivo; a que não casa serve de referência para a nova (a carruagem de cristal da v1 virou a referência da nova pág. 4).
- **Teste das interações**: o motor usa *pointer events*; no Playwright, clique com `locator.click()` (um `element.click()` dentro de `evaluate` não aciona os cartões).

### 4.3 Continuidade entre páginas: recorte e "copie" (o jeito com maior taxa de acerto)
Lição da revisão da nova Parte 4 (2026-10-25): a gravura do cap. 26 trouxe os "magos" com outra fantasia e mestre Nicolau montado em Rocinante, porque o pedido **descrevia** a fantasia em palavras e passava a cena inteira da página anterior como referência. Refeita assim, as 9 imagens da revisão vieram com 7 acertos de primeira:
1. **Recorte o personagem (ou a dupla) da arte já aprovada** e salve em `biblioteca/referencias/personagens/` (ex.: `magos-de-mentira-padre-e-nicolau.png`, recortado da p3-real; `magos-celestes-padre-e-nicolau.png`, da p3-imag). Um recorte justo pesa mais que uma cena cheia, onde o modelo não sabe o que olhar.
2. **Cite a referência pela posição e mande copiar**: "wear EXACTLY the same costumes as in the SECOND reference image (copy them)". Descrever de novo com outras palavras convida o modelo a reinventar.
3. **Para consertar uma imagem quase boa, peça uma edição dela** (ela como 1ª referência): "Repaint the FIRST reference image EXACTLY as it is ... ADD ONLY ONE CHARACTER: ..." ou "Only TWO changes: 1. ... 2. ...". Funcionou para pôr o padre que faltava, refazer a santa do andor e trocar só o miolo do balão da história, mantendo o resto igual.
4. **Diga quem monta o quê e o que diferencia os animais**: "NOBODY rides Rocinante", "the two horses must look clearly different from Rocinante (a grey one and a black one)". Fichas para as montarias novas (`CAVALO_PADRE`, `CAVALO_NICOLAU`).
5. **Uma Imaginação antiga como referência impõe a composição dela.** A chegada à aldeia com a `p2-imag` da v1 como referência voltou com a composição antiga e perdeu a piada (Teresa abraçando o burrico). Para a Imaginação de uma cena nova, use só a `-real` nova + uma Imaginação de **outra** cena (para o estilo), e abra o prompt com "KEEP THE COMPOSITION OF THE FIRST REFERENCE IMAGE EXACTLY" e a piada da cena descrita.
6. **Personagem duplicado e distância**: na romaria vista de longe, a Imaginação pôs dois Sanchos e trouxe a procissão para perto. Resolveu: "Sancho ONCE (only one Sancho in the whole picture)" e "as SMALL as in the reality version (no taller than one tenth of the picture height)".

### 4.4 Ganhos, técnicas e cuidados do Nano Banana 3 (validados em 2026-12-13)
Testado na prática em Robin Hood Parte 5 (Cap. 60 — `p1-real.webp`, `p1-pano.webp` e sprites do sapo), o **Nano Banana 3** trouxe quatro saltos práticos e alguns cuidados importantes:

1. **Edição cirúrgica por objeto (Object-Level Editing)**: ao pedir alteração pontual numa cena pronta (ex.: trocar pegadas na lama mantendo todo o resto idêntico), o modelo preserva **95%–99% da cena pixel a pixel**, sem deslocar câmera, personagens ou `hotspots`. Ideal para revisões de autor, cenas progressivas (`stage-*`) e Lente da Imaginação.
2. **Sprites multi-quadro alinhados pixel a pixel para animações orgânicas**:
   - Gere o **Quadro 1** (repouso) → faça edição cirúrgica dele para o **Quadro 3** (ação cheia, ex.: sapo com papo inflado) → gere o **Quadro 2** (intermediário 50%) passando os Quadros 1 e 3 juntos como referência.
   - **Regra de recorte para multi-quadro**: nunca recorte cada quadro isoladamente pela sua própria borda (isso desloca o centro quando um elemento cresce, como o papo do sapo). Calcule a **caixa delimitadora unificada (união dos 3 quadros)** antes de recortar para WebP — assim o morfismo em `requestAnimationFrame` (`repouso → meio → coachando`) fica 100% imóvel nos pés e fluido no movimento.
3. **Transparência alfa nativa (PNG RGBA) e decomposição em camadas (3–6 camadas)**:
   - Pela **API (`gemini-nano-banana-3`)**, o modelo suporta saída **RGBA PNG transparente nativa**, decomposição de cena em camadas (fundo + sujeitos + primeiro plano), máscaras binárias, cores por HEX e até SVG em camadas — eliminando halos de recorte em poeira, fumaça e papéis claros.
   - **Atenção no Antigravity nativo (`image-generator`)**: a ferramenta nativa do Antigravity salva a saída em **`.jpg`** (que não carrega canal alfa). Portanto, ao gerar sprites **pelo Antigravity nativo**, **continue pedindo fundo magenta puro `#FF00FF`** (sem sombra no chão, sem contorno branco) e recorte com `tools/recortar-camada.py` (ou caixa unificada para multi-quadros).
4. **Panorâmicas largas — Antigravity nativo vs. API**:
   - Pela **API**, `proporcao: '4:1'` (`2K`, ex.: `4128 × 1024`) sai pronta num único pedido.
   - No **Antigravity nativo**, o `generate_image` vai só até **`16:9`**. **Técnica comprovada com custo zero**: gere uma cena `16:9` com os dois polos bem definidos (esquerda e direita), monte uma tela `16:9` de ponte colocando uma faixa-âncora da esquerda (ex.: 200 px) na borda esquerda, uma faixa-âncora da direita (ex.: 100 px) na borda direita e **magenta puro `#FF00FF` no meio**, peça ao Nano Banana 3 o *inpainting* contínuo apenas do miolo magenta (ele preserva as âncoras com desvio médio ~1,2/255!) e costure com *feather* cosseno. Resultado real em Robin Hood P5 Cap. 60: `p1-pano.webp` (`2408 × 756`, 3,19:1) sem nenhuma emenda visível.
5. **Cuidados e pontos negativos do Nano Banana 3**:
   - **Acabamento "polido/ceroso" sem reforço de textura**: avaliações iniciais mostram que, em prompts pouco específicos, o Nano Banana 3 pode deixar peles ou superfícies lisas/comerciais demais. Sempre reforce textura artesanal orgânica (*textured matte craft paper, cotton fibers, soft drop shadows* em Robin Hood; *warm handmade watercolor, cotton paper grain, soft colored pencil* em Dom Quixote) e ancore com referências aprovadas da obra.
   - **Custos incrementais na API**: decomposição em camadas, *grounding* de busca e níveis altos de *Thinking* somam tokens extras à fatura — use só quando realmente necessário; para cenas normais, o pedido enxuto padrão continua em ~US$ 0,017 (Batch 1K).
   - **Cota do Antigravity**: a geração nativa continua gratuita dentro do plano Pro, mas sujeita à cota e ao limite de proporção `16:9` + saída `.jpg`.

## 5. Partes 3 e 4 (2026-10-24, noite): o que mudou no método
- **Módulo comum** `tools/arte/dom-quixote-comum.mjs`: estilo, fichas de todos os personagens (Realidade) e a bíblia da Imaginação, importados por `dom-quixote-parte-3.mjs` e `-parte-4.mjs`. O cache fica separado por lista (`.cache-arte/<lista>/<id>/`), porque os ids (`p0-real`...) se repetem entre as partes.
- **A bíblia ganhou uma regra**: "só aparecem os personagens e animais que estão na Realidade". Sem ela, o modelo punha o burrico de Sancho dentro do salão do castelo e o cavaleiro dourado em cenas em que ele não estava.
- **Exceções por página** ("EXCEPTION for this page: ..."): nas páginas do governo, Sancho é o governador sábio (não o escudeiro); na liberdade, ele é ele mesmo e o cenário muda inteiro; no final, Alonso continua o velho contador de histórias, e a imaginação é a das crianças.
- **Personagens novos em cadeia**: o padre e o barbeiro nascem na P3 p4 e servem de referência para a P3 p5 e p7 e para a P4 p1; Doroteia nasce na P3 p5. Isso define as rodadas: (1) Realidades sem dependência + camadas soltas; (2) Realidades com personagens já criados, Imaginações e camadas da cena; (3) refeitas; (4) o que depende da rodada 3.
- **Resultado**: 47 imagens geradas, 43 aceitas (4 refeitas: 3 Imaginações que acrescentavam personagens ou não mudavam o cenário e o Clavilenho), **US$ 1,60** para as duas partes (~US$ 0,037 por imagem aceita). Cada lote voltou em 2 a 4 minutos.

## 6. Custo de referência para um livro novo (Nano Banana 3, Batch)
- **Nano Banana 3 (padrão atual, desde 2026-12-13)**: custo médio estimado de **~US$ 0,019 por imagem aceita** (já contando ~10–13% de refeitas; ~US$ 0,017 bruto em 1K Batch). Um livro de 4 partes (~85 imagens entre cenas e camadas) sai por cerca de **US$ 1,60** — metade do custo anterior — e com **custo zero** enquanto couber na cota nativa do Antigravity.
- *Referência histórica (Nano Banana 2)*: ~US$ 0,037 por imagem aceita (~US$ 3,20 para um livro de 4 partes).
