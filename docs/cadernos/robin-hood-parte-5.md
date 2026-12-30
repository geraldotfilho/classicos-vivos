# Caderno — Robin Hood, Parte 5: A Força da Canção

Arquivo: `robin-hood/parte-5.html` (**publicada** em 2026-12-06) · Trecho de referência: adaptação (pilar 3) · *A Gest of Robyn Hode* (a confiança retribuída) · Nossos capítulos: **60 a 71** (Capa + 12 capítulos = 13 páginas)
Plano: [`../PLANO-ROBIN-HOOD.md`](../PLANO-ROBIN-HOOD.md) (§2.2 e §5.1, item 15) · Receita: [`../receitas/ROBIN-HOOD.md`](../receitas/ROBIN-HOOD.md) · Diretrizes: [`../DIRETRIZES_ROBIN_HOOD.md`](../DIRETRIZES_ROBIN_HOOD.md) · Pesquisa: [`../pesquisa/ROBIN-HOOD.md`](../pesquisa/ROBIN-HOOD.md) · Parte anterior: [`robin-hood-parte-4.md`](robin-hood-parte-4.md)

> ✅ **Parte publicada.** O que ela tem hoje (texto, narração, idiomas) está na tabela da [`RETOMADA.md`](../RETOMADA.md) §1. As fases e situações abaixo registram cada momento da produção.

| Fase | Situação | Data | Commit/PR | Gasto |
| :--- | :--- | :--- | :--- | :--- |
| 0/1a Escaleta **só de enredo** (receita geral §5) | ✅ primeira versão aprovada pelo humano para seguir (12 capítulos, 60–71) | 2026-12-06 | — | US$ 0,00 |
| 2 Atividades (`@alfabetizacao`, sobre a escaleta aprovada) | ✅ **4/4 programadas** (Caps. 62, 65, 67 e **Cap. 70 tipo novo `separar`** implementado em `texto.js`/`livro.js`/`livro.css`, + campo `inicio` na Atividade 1) | 2026-12-06 | ver §4 | US$ 0,00 |
| 2c Recortes da Parte 2 de *Esperançar* + **Bônus 3 (*O Blues da Gaita*, Cap. 66)** | ✅ `esperancar-p5.mp3` conferido no Whisper GPU + **nova canção bônus *O Blues da Gaita*** (`bonus-3-blues-gaita.mp3`, Issue `#104`: **Tomada 3 escolhida pelo autor e seu filho** entre 5 tomadas `lyria-3.5`, 63,11 s, com Bastião acompanhando no violão na história e em `p7-real.webp`, integrada com `extraAbaixo`) | 2026-12-06 | ver §4 | US$ 0,40 |
| 1b Redação dos capítulos + **revisões do autor (`#101–#106`)** | ✅ Capa + Caps. 60–71 revisados para atender às 6 issues `#101–#106` (Cap. 64 reescrito pelo `@revisor-literario` em 5 parágrafos sobre responsabilidade diante de ordens injustas; Cap. 62 sem comando no texto; Cap. 65 explicando testemunhas; Cap. 66 abrindo o blues; Cap. 67 sem culpa do mordomo + perda de apoio/moral do Xerife + ajuste de 2 palavras no Cap. 68; Cap. 70 sem violência/ouvidos e respeitados) | 2026-12-06 | ver §4 | US$ 0,00 |
| 3–4b Ilustrações, animações e QA visual + adversarial | ✅ **29/29 WebPs Estilo C** auditados por `@diversidade-compliance` (+ cirúrgicas finais em `p12-amanhecer`, `p11-stage-1` e `p7-real` com Bastião no violão) + palco `<canvas>` 4:1 do Cap. 71 + mapa verde Cap. 63 + marcadores `▶` Cap. 67 + 39 hotspots + QA adversarial e Playwright 1280×800 / 800×1280 (0 erros) | 2026-12-06 | ver §4 | US$ 1,71 |
| 5 Leitura do rascunho em família + 6 Narração PT-BR e publicação na estante | ✅ **publicada na estante principal** (`index.html`, `sobre.html`, `i18n-site.js`, `vozes.js`, ponte P4→P5, pacote offline `rh-5` com as 2 canções): 13/13 páginas, 37/37 palavras-chave, 49/49 falas de atividades, `minutagem.json`, 0 rajadas, 13/13 fins inteiros ([`qa-robin-hood-parte-5.md`](../narracao/qa-robin-hood-parte-5.md)) | 2026-12-06 | `feat/robin-hood-p5-publicacao` | US$ 0,21 |

---

## 1.0 Ponte com a Parte 4

- A P4 termina com os **sete amigos presos** (Robin, João Pequeno, Grilo, Mestre Tomé, Clara, Mestra Marta e Cauã, sem o alaúde) e o hino ***Esperançar*** saindo pela janela da cela e ganhando o reino (Cap. 59). Na cela há **outro preso, trancado sem prova, que toca gaita**; o **guarda da cadeia** bate o pé no ritmo.
- **Mariana escapou pelo Riacho Fundo** com as três provas na bolsinha de couro (rascunho do cartaz, carta da barreira, recibo de Mestra Helena); **Gisberto** perdeu o rastro na água (Cap. 58).
- **A prisão do bando já foi contada** (antigo marco 1 da trilha) e o hino **já começou a mobilização**: a P5 começa com Mariana, sem a "primeira roda" em que poucos escutam.
- Outros fios abertos: a **Rainha** com uma dúvida grande e sabendo que "uma cantiga sozinha ainda não é prova" (Cap. 53); a **criada** que canta no palácio; o **decreto** que proíbe a canção da Flecha de Ouro (Cap. 54); **Dona Rosa do Prado** e os lavradores da Vila do Rio com o recibo do Barão assinado e o convite de abrigo seguro nas suas terras e casas (Cap. 51, revisões `#92`/`#94`); o **portão** onde Mariana ouviu "O rei não recebe gente da vila" (Cap. 44).

---

## 1. Escaleta de enredo (✅ primeira versão aprovada pelo humano em 2026-12-06)

Só enredo (receita geral §5); as atividades vêm na fase 2, com o `@alfabetizacao`. A parte corre em **duas linhas paralelas** que se encontram no portão: **F** = fora, Mariana mobiliza o povo; **D** = dentro, o palácio também é do povo; **C** = interlúdio na cela.

| Pág. | Cap. | Título provisório | O que acontece | Linha | Canção |
| :---: | :---: | :--- | :--- | :---: | :--- |
| 0 | — | **Capa** | "Nesta parte…", sem estragar surpresas | — | |
| 1 | 60 | **A Outra Margem** | Mariana sai molhada do riacho, sozinha, com a bolsinha. De longe ouve o refrão de *Esperançar* vindo das aldeias, na mesma noite do Cap. 59, e percebe que não está sozinha. Gisberto procura a trilha do outro lado; ela usa o olhar de perita ao contrário: pisa nas pedras e deixa pegadas falsas para o lado oposto. Gisberto segue a pista errada (humor) | F | |
| 2 | 61 | **As Terras do Rio** | A comunidade das terras do rio (**Dona Rosa do Prado** e os lavradores da Vila do Rio, honrando o convite do Cap. 51) esconde Mariana. Ela mostra as três provas e diz o plano: "O rei não recebe uma pessoa da vila, mas não vai conseguir deixar de ouvir o povo inteiro." Uma lavradora rasga um pano verde e amarra no braço: o **primeiro sinal** (fio das roupas verdes). As terras do rio são as primeiras a aderir | F | |
| 3 | 62 | **Quem Acorda Antes do Rei** | Madrugada no palácio. Antes do rei acordar, já trabalham o padeiro, as cozinheiras, as lavadeiras, o cavalariço, a criada e os guardas, **todos vindos das aldeias**; sem eles não há café, nem roupa limpa, nem portão vigiado. Na cozinha, alguém cantarola o refrão. A Rainha passa e para para ouvir, como sempre faz; o rei ronca nas almofadas. O Xerife também mora no palácio desde o decreto da P4 (implícito, sem explicação no texto; pesquisa §2) | D | |
| 4 | 63 | **Aldeia Chama Aldeia** | Mariana e os lavradores vão de feira em feira e de moinho em moinho, onde o povo já cantava o refrão baixinho. Ela conta o que há na bolsinha, cada aldeia manda alguém chamar a seguinte e os panos verdes aparecem nas portas. Animação: o mapa do reino ficando verde | F | |
| 5 | 64 | **O Guarda do Portão** | O guarda que barrou Mariana no Cap. 44 recebe na folga a visita da mãe, que vem da aldeia de pano verde no braço e conta a verdade sobre a Flecha. Ele: "Ordens do Xerife, mãe." Mas fica pensando | D | |
| 6 | 65 | **As Testemunhas** | Numa só página, cada testemunha diz o que sabe e promete ir junto: Mestra Helena (o recibo e a flecha guardada no cofre), o juiz do torneio e os dois guardas que ficaram presos na fita na P2 | F | |
| 7 | 66 | **O Preso da Gaita** | Interlúdio na cela. O preso da gaita ganha nome e história: foi preso só por reclamar do imposto na feira, sem prova nenhuma. O guarda da cadeia comenta, meio sem querer, que lá fora andam amarrando pano verde em tudo. O bando sorri | C | |
| 8 | 67 | **A Verdade Corre Pelos Corredores** | O refrão e a notícia passam da cozinha para a lavanderia, da estrebaria para o quartel. O mordomo do Xerife, que ouviu a confissão na P3 (Cap. 36), conta à cozinheira o que ouviu. Daí em diante, **as ordens do Xerife são cumpridas do jeito do povo**: o café chega com sal no lugar do açúcar, o suco vem salgado e o bife vem doce, a capa roxa volta da lavanderia com cheiro de cavalo molhado, a bota aparece com um ninho de passarinho dentro, os cartazes de "Procura-se Mariana" são pregados de cabeça para baixo e a ronda marcha tão devagar que um caracol passa na frente. Ninguém confessa nada: "Deve ter sido o vento, senhor Xerife!" **As peças são só com o Xerife**: o rei e a Rainha comem normal (nas monarquias resta respeito ao rei e à rainha) | D | |
| 9 | 68 | **A Rainha Escuta** | A Rainha, que tem o hábito de ouvir (o rei não), ouve a criada, a cozinheira e o guarda cujo pai paga o imposto dobrado; a dúvida do Cap. 53 vira convicção. Tenta contar ao rei, que boceja: "Depois da festa, querida." Da janela, vê pontinhos verdes nas colinas | D | |
| 10 | 69 | **O Decreto que Ninguém Cumpre** | O Xerife vê verde por toda parte e faz o rei proibir *Esperançar* e os panos verdes. O carimbo aparece sem tinta, o pregoeiro lê o decreto tão baixinho que ninguém ouve, e os guardas não vão prender as próprias mães. O povo canta mais alto, e o decreto vira piada | D/F | |
| 11 | 70 | **Lanternas na Estrada** | À noite, as aldeias se reúnem com lanternas e panos verdes; Mariana vai na frente, com os lavradores e as testemunhas. Da janela da cela, o bando vê a fila de luzes passando, e o guarda da cadeia acena para a própria família na multidão | F/C | |
| 12 | 71 | **Esperançar: o Portão** | Página cinematográfica, como o Cap. 59. Ao amanhecer, uma tomada inicial reaproveita o portão do Cap. 44, com Mariana diante dos mesmos dois guardas; depois, uma **panorâmica nova**: a multidão enche a colina atrás dela. Os guardas reconhecem mães e filhos, a Rainha olha da janela e o rei acorda com o canto. Última estrofe: o sol nascendo ("vai nascer um novo dia"). **Gancho**: o portão ainda está fechado | todas | 🎵 **Parte 2 de *Esperançar*** inteira (marcha → muros → sol nascendo), com animação sincronizada |

**Cap. 71 é a página de maior investimento**, espelho do Cap. 59 da P4: a animação acompanha a Parte 2 da faixa (estrofe 5, a marcha; estrofe 6, os muros do palácio; estrofe 7, o sol nascendo sobre a multidão; refrão final e coda).

### 1.2 Música da Parte 5

- **Canção bônus 3 — *O Blues da Gaita* (Cap. 66, Issue `#104`)**: improviso acústico de Cauã acompanhado pela gaita diatônica de Seu Juca, palmas do bando e o violãozinho do guarda Bastião (`robin-hood/audio/cancoes/bonus-3-blues-gaita.mp3`, `63,11 s`, `lyria-3.5`, **Tomada 3 escolhida pelo autor e seu filho** entre 5 tomadas; gasto total Lyria: **US$ 0,40** em `docs/narracao/gastos.csv`). Integrada no Cap. 66 com `extraAbaixo` (botão + sing-along fora da gravura, minutagem conferida no Whisper local GPU).
  - **Letra final aprovada** (`@letrista`, `@revisor-literario`, `@diversidade-compliance` — 16 versos em redondilha maior):
    - *Estrofe 1*: Sol entrou pela janela, / clareando nossa cela! / Seu Juca, mestre cesteiro, / toca gaita, companheiro!
    - *Refrão*: Toca, gaita, pra valer, / pro medo nunca crescer! / Bate palma sem parar, / a justiça vai ganhar!
    - *Estrofe 2*: Pano verde na barraca, / até no rabo da vaca! / Nosso bando já sorriu: / Mariana conseguiu!
    - *Refrão final*: Toca, gaita, pra valer, / pro medo nunca crescer! / Bate palma sem parar, / a justiça vai ganhar!
- **Parte 2 de *Esperançar* (Cap. 71)**: `esperancar-p5.mp3` (recorte da faixa única gravada na P4, a partir de **89,5 s** da master; tempos de versos conferidos no Whisper GPU local).
- Os refrões cantarolados nas outras páginas (cozinha do Cap. 62, aldeias do Cap. 63) ficam **no texto e na imagem, sem áudio**, como o assobio do Cap. 54: nenhuma página adianta a faixa do Cap. 71.

### 1.3 Arte: o que dá para reaproveitar

- **Portão do Cap. 44**: só na tomada inicial do Cap. 71. A cena da multidão pede **panorâmica nova** (pedido do humano, 2026-12-06).
- **Cela do Cap. 59**: base dos interlúdios dos Caps. 66 e 70.
- **Palácio por dentro (cozinha, lavanderia, corredores)**: cenários novos, que servem de palco-base para os Caps. 62, 67 e 68 (Estilo C, `DIRETRIZES_ROBIN_HOOD.md` §11).

### 1.4 Elenco novo e nomes (escolhidos pelo coordenador com o `@diversidade-compliance`, por delegação do humano, 2026-12-06)

Critério: nomear só quem fala ou volta; cruzar etnia e gênero com a função, para o palácio não virar "quem manda é branco, quem serve é negro"; funções de autoridade técnica com personagens negros, pardos, indígenas e asiáticos; nenhuma cor de pele dita no texto (só na arte).

| Personagem (caps.) | Nome | Ficha para a arte |
| :--- | :--- | :--- |
| Representante da Vila do Rio (61, 63, 65, 70, 71) | **Dona Rosa do Prado** (da P4 corrigida) | lenço simples, mãos calejadas, mula mansa e carroça remendada; líder escolhida pelas famílias |
| Guarda do portão (44, 64, 71) | **Davi** | o mesmo do Cap. 44 (branco, armadura cinza), certinho, fica vermelho fácil |
| Mãe dele (64, 71) | **Dona Nina** | branca, ~55 anos, trança grisalha, xale, faz queijo; estava no torneio |
| Preso da gaita (59, 66) | **Seu Juca** | o idoso do Cap. 59, cesteiro da feira, bigode branco |
| Guarda da cadeia (59, 66, 70) | **Bastião** | o do Cap. 59 (branco, chave de latão); esposa **Zezé** (negra) e dois filhos pardos |
| Cozinheira-chefe do palácio (62, 67, 68) | **Dona Celeste** | branca, ~60 anos, ruivo-grisalha, sardas, colher de pau de maestra |
| Padeiro (62) | **Seu Dito** | pardo, ~45 anos, alto, bigode fino |
| Lavanderia (62) | **Tonho** | negro, ~25 anos, avental azul, dobra capas em sete pregas |
| Chefe da estrebaria (62) | **Lu** | jovem de origem asiática, botas, conhece cada cavalo pelo passo |
| Guarda do palácio (68) | **Tainá** | indígena, ~25 anos, séria e justa; mostra o recibo do imposto do pai |
| Criada (53, 62, 68) | **Dona Filó** | a do Cap. 53 (branca, mais velha, touca) |
| Mordomo do Xerife (36, 67, 68) | **o mordomo** | o da P3; magoado com a culpa da gaveta vazia, conta a confissão e vira testemunha para a P6 |
| Mestra Helena (42, 65) | — | nunca desenhada: parda, ~65 anos, óculos redondos, cabelo crespo branco, avental de couro, lupa |

### 1.5 Atividades (detalhe no [anexo](robin-hood-parte-5-atividades.md))

| # | Pág. (Cap.) | Habilidade | Tipo | Situação |
| :---: | :--- | :--- | :--- | :--- |
| 1 | 3 (62) | aliteração: CAFÉ→CANECA, BANANA→BACIA, BOLO→BOCA | `escolha` | ✅ programada (**campo `inicio` implementado no motor**, destacando o começo igual) |
| 2 | 6 (65) | sílaba que falta: COFRE, FITA, TAMBOR | `completar` com sílaba | ✅ programada (**3 figuras recortadas `p6-fig-cofre/fita/tambor.webp` integradas**) |
| 3 | 8 (67) | ordem até o fim da palavra: CAFÉ → CAPA → CARTAZ (distratora COROA) | `ordem` | ✅ programada (**`narracaoEtapas` + `narracaoAcoes` com 3 marcadores `▶` e trava `.page-narrando` integrados**) |
| 4 | 11 (70) | separar as palavras: É DAR A MÃO, JUNTOS TEMOS FORÇA DE MAR | **`separar` (novo)** | ✅ **implementada no motor (`texto.js`, `livro.js`, `livro.css`, `traducoes.mjs`) e validada no Playwright em 1280×800 e 800×1280** |

### 1.6 Texto: como foi produzido e o que o crítico mudou

- Método do Swarm reduzido no Claude (`RECEITA-COORDENADOR-CLAUDE.md`): direção por capítulo do coordenador → 3 escritores Sonnet em paralelo (um por bloco) → 3 lapidadores Opus → passada de diversidade (Opus) → **crítico adversarial com contexto limpo no papel do autor** (Opus, lendo antes as Issues `revisao-autor` para imitar o rigor do humano). O humano, sem tempo, delegou ao crítico a aprovação dos blocos.
- Veredito do crítico: **aprovado com ajustes** (6 bloqueios + 45 ajustes, aplicados) e a diversidade, 10 ajustes (aplicados). Bloqueios corrigidos: o juiz não diz mais "foi tudo justo" (testemunha que a flecha acertou **mesmo com a barreira**); os guardas da fita vêm até Mariana por recado de Dona Rosa (ela, procurada, não vai atrás de guardas); Seu Juca foi preso "sem julgamento, sem me deixar explicar" (não mistura "sem prova" com a reclamação que ele admite); Robin ganha gestos na cela (Caps. 66 e 70); o Cap. 71 termina com o céu clareando e o tambor (a música é que traz o sol e o "novo dia").
- Outras escolhas: ninguém do povo mente nas pegadinhas (Dona Celeste: "O senhor não vive dizendo que não precisa de prova?"); o café salgado é "só uma pitadinha, e só naquela xícara", dito por quem "nunca brincava com comida"; a mãe do guarda no Cap. 69 diz "Filho, cantar não é crime"; a Rainha ouve o **próprio mordomo** (testemunha direta) e o recibo de Tainá; Mariana e Dona Rosa chegam **juntas** ao portão. Licenças mantidas da obra: café e gaita de boca (anacrônicos, já presentes na P4).
- Caixas *Você sabia?* (conferidas na web, `pesquisa/ROBIN-HOOD.md`): Cap. 60 (água corrente e rastros), Cap. 63 (notícias de boca em boca por mercadores e feiras), Cap. 70 (lanternas de vela e janelinhas de chifre). Uma sobre Leonor da Aquitânia (Cap. 68) foi descartada: ela era **mãe** de Ricardo, e a Rainha Leonor da história é a **esposa** do rei.

### 1.7 Pedidos para a arte (para o Antigravity; parecer do `@diversidade-compliance` sobre o texto final)

Arquivos esperados em `robin-hood/imagens/parte-5/` com os nomes que a página já usa: `pN-real.webp` (N = 0 a 12) e, nas atividades, `p3-stage-1..3`, `p6-stage-1..3`, `p8-stage-1..3` (+ `p6-fig-cofre/fita/tambor.webp` se a figura recortada for adotada; ver anexo §2.6) e `p11-stage-*` para a atividade nova. As etapas das gravuras de cada atividade estão no anexo (§1.7, §2.7, §3.7, §4.7). Reaproveitar: o portão do Cap. 44 (só a tomada inicial do Cap. 71, depois **panorâmica nova** da multidão), a cela do Cap. 59 (Caps. 66 e 70) e palcos-base novos do palácio por dentro (cozinha, lavanderia, corredores; Caps. 62, 67, 68). **Corrigir na cela do Cap. 59 antes de reaproveitar**: Grilo parece criança pequena e de túnica amarela, e Robin está com o arco dentro da cela.

Regras gerais: a multidão é plural em etnia (negros, pardos, indígenas, brancos, asiáticos), idade (bebês, crianças, idosos) e corpo (pessoa de bengala ou muleta, cadeira de rodas puxada à mão ou carroça adaptada, se couber). Todo pano verde é amarrado e nada é pintado no corpo. Nenhuma criança trabalha no palácio. Rei e Rainha sem caricatura de corpo. Os rostos já fixados mantêm a etnia da P4 (Davi, Bastião, Seu Juca, a criada Dona Filó, o mordomo, o juiz e os guardas da fita são brancos).

- **Capa:** Mariana de capa comum (sem verde) e bolsinha de couro. Gisberto ao fundo, sério e competente, sem cara de bobo. Fila de lanternas fechadas (nunca tochas).
- **P1 (Cap. 60):** riacho raso, água pela canela. Gisberto concentrado no brejo, com sapos olhando. O humor fica na situação.
- **P2 (Cap. 61):** **Dona Rosa como na P4**: lenço simples na cabeça, mãos calejadas, roupa de lavradora limpa e cuidada (não esfarrapada), mula mansa e carroça remendada à porta. A roda das famílias com muitas mãos levantadas tem homens, mulheres, idosos e jovens. A lavradora do pano verde é uma mulher idosa. Dona Rosa riscando a rota no chão no centro da cena, ao lado de Mariana (não atrás dela).
- **P3 (Cap. 62):** fichas da escaleta §2. Dona Celeste (branca, ruivo-grisalha, sardas) regendo com a colher de pau. Seu Dito (pardo, alto, bigode fino) no forno. Tonho (negro, avental azul) dobrando a capa roxa. Lu (asiática, botas, chefe da estrebaria) com um cavalo. Dona Filó nas flores. A "turma da cozinha" é mista (homens e mulheres de várias etnias), **só adultos**. A Rainha na porta, ouvindo e de pé, sem mandar. Ninguém de pele escura sozinho em função subalterna.
- **P4 (Cap. 63):** Dona Rosa **na mula**, à frente do grupo junto com Mariana, e lavradores de carroça e a pé. Menina na garupa da avó, moleiro, feirante. Pano verde no **cabresto** do burrinho (nada preso na orelha). Algumas portas sem pano, sem que isso seja destacado (o pano é escolha).
- **P5 (Cap. 64):** Dona Nina, branca, trança grisalha, xale marrom, queijo no pano. Davi, o mesmo do Cap. 44, branco e de armadura cinza. Gesto de carinho entre os dois, sem bronca.
- **P6 (Cap. 65):** Mestra Helena, parda, ~65 anos, óculos redondos, cabelo crespo curto e branco, avental de couro, lupa: segura a flecha com cuidado de perita. Os dois guardas da fita iguais aos da P2. O juiz baixinho de túnica marrom. Dona Rosa ao lado de Mariana na lista.
- **P7 (Cap. 66):** cela clara de manhã, sem correntes. Seu Juca como no Cap. 59. O bando sem armas, **Cauã sem alaúde**, Grilo de 11–12 anos e de verde (corrigir o erro da p17 antes de reaproveitar a cela). Bastião com a bandeja de café, simpático.
- **P8 (Cap. 67):** nada de close no sal sendo posto na xícara (não mostrar como se faz). Mostrar o efeito: careta do Xerife, capa cheirando com o cavalo ao fundo, cartaz de cabeça para baixo, caracol passando a ronda. Ninho só se for na bota esquecida na janela, com o passarinho chegando sozinho. Rei e Rainha fora da cena das peças.
- **P9 (Cap. 68):** Tainá, indígena, ~25 anos, armadura cinza, cabelo liso preso, mostrando o recibo à Rainha, olho no olho. O mordomo cochichando na cozinha, com Dona Celeste ao lado. O rei com os bolinhos **no colo**, sem exagero de corpo. A Rainha à janela, só olhando.
- **P10 (Cap. 69):** carimbo batendo em branco na mão do Xerife (o rei só cochila, sem caricatura). Guardas com lanças **de pé** diante das mães que cantam, e uma mãe ajeitando o capacete do filho. Pregoeiro no caixote. O chapéu de papel no burrinho é leve e não machuca.
- **P11 (Cap. 70):** **lanternas fechadas** (de vidro ou papel com proteção), nunca tochas. Na frente: Mariana, Dona Rosa (lenço, mula), Mestra Helena, o juiz e os guardas da fita, lado a lado. Crianças no colo e nos ombros, e as faixas carregadas por crianças *junto de adultos*, no meio do cortejo. Avós de bengala. Quem trabalha no palácio pode aparecer na fila, de roupa de trabalho. Bastião (branco) acenando para Zezé (negra) e os dois filhos pardos; a lanterna fica na mão de Zezé ou presa num bastão alto e não na mão das crianças pequenas.
- **P12 (Cap. 71):** **Mariana e Dona Rosa lado a lado** diante do portão. Os dois guardas são os do Cap. 44, e as lanças cruzam no começo e depois ficam **de pé, pontas para o céu**. Há uma distância visível entre o povo e o portão: ninguém encosta, empurra ou sobe no muro. Crianças **no meio e atrás**, nos ombros ou no colo, nunca na frente das lanças. Multidão plural, com Dona Nina (pano verde) e Davi a olhando. Quem trabalha no palácio (Celeste, Dito, Tonho, Lu, Filó) olha das janelas e da cozinha, de roupa de trabalho. A Rainha à janela alta, só olhando. A luz do sol nascendo cobre todos por igual.

---

## 2. Pendências (não bloqueiam a fase seguinte)

- ~~Dom Ramiro e as terras do rio~~: resolvido na P4 (Issues #92/#94: **Dona Rosa do Prado**, lavradora representante da Vila do Rio); a P5 já usa a versão publicada.
- **Grande Carvalho (Issue #91)**: o esconderijo é sagrado; a P5 não volta a ele.
- ~~Nomes provisórios~~: escolhidos (§1.4); o humano pode trocar qualquer um na leitura.
- **Para o Antigravity**: arte (§1.7), animações (mapa ficando verde no Cap. 63; palco sincronizado do Cap. 71 com `esperancar-p5.mp3`, como o Cap. 59), a atividade 4 (`separar`), o campo `inicio` (opcional), hotspots das palavras-chave em cada cena e, por último, a narração PT-BR (`docs/narracao/frases-robin-hood-parte-5.json` já exportado).
- **Propostas do agente sem objeção do humano, a confirmar na leitura**: o guarda do portão ser o mesmo do Cap. 44; o mordomo do Xerife levar a confissão para dentro do palácio; a Parte 2 inteira só no Cap. 71; se for preciso encurtar, os Caps. 66 e 70 viram um só interlúdio de cela.

## 3. Decisões do humano nesta escaleta (2026-12-06)

1. **A P5 começa com Mariana**: a prisão (antigo marco 1) já foi contada no Cap. 59.
2. **Mariana mobiliza o povo ativamente**, aldeia por aldeia, até a grande mobilização do fim; não basta ela se comunicar com a Rainha (Mariana **não** fala direto com a Rainha na P5).
3. **O palácio também é do povo**: quem o faz funcionar, guardas incluídos, vem das aldeias; os guardas são filhos e pais de aldeões, que tentam convencê-los da verdade.
4. **A verdade se espalha aos poucos dentro do palácio**, e a **Rainha, que tem o hábito de ouvir** (ao contrário do rei), vai se convencendo cada vez mais.
5. **O portão**: só uma tomada inicial reaproveita o do Cap. 44; depois, panorâmica nova com a grande multidão.
6. **Cortes para a parte correr em menos capítulos e com menos tensão**: a primeira roda em que poucos escutam (o hino já mobilizou), o julgamento às pressas marcado pelo Xerife e a redenção de Gisberto.
7. **Música**: só a Parte 2 de *Esperançar*; outra canção, só na P6.
8. **O cumprimento "do jeito do povo" das ordens do Xerife** aparece de forma concreta para a criança (sal no café, suco salgado, bife doce, capa com cheiro de cavalo molhado…), **só com o Xerife como alvo**: nas monarquias resta respeito ao rei e à rainha.
9. **O Xerife mora no palácio**, como os cortesãos dos grandes palácios (pesquisa §2); fica implícito, sem explicação no texto.

## 4. Registro da produção (coordenador Claude, 2026-12-06)

- Sessão na nuvem, branch `claude/vigilant-pasteur-orx4ys`, em paralelo ao Antigravity (que fazia as revisões e a narração da P4). Pausa das 11h54 às 14h40 por fim de cota, com retomada agendada.
- Entregue na `main` como **rascunho só de texto**: `robin-hood/parte-5.html` (`rascunho: true`, sem imagens: o motor mostra "Ilustração a caminho" com o emoji da cena), listado em `assets/js/acervo.js` (aparece em `sobre.html` → Rascunhos). Tocador da Parte 2 de *Esperançar* no Cap. 71 (botão 🎵, toca ao fim da leitura, faixa de versos sincronizada pela minutagem da master − 89,5 s), sem o palco animado.
- QA: Playwright em 1280×800 e 800×1280, as 13 páginas sem erro de console e as atividades 1–3 completadas até o fim. Gasto de API: **US$ 0,00**.

## 5. Traduções

### Espanhol (es-ES) — 2026-12-30, publicado, só texto

- **Arquivo:** [`robin-hood/traducoes/parte-5.es.js`](../../robin-hood/traducoes/parte-5.es.js), montado de [`docs/traducao/robin-hood-es/parte-5/es/`](../traducao/robin-hood-es/parte-5/es/) por `node tools/traducao-capitulos.mjs montar robin-hood 5 es`. Equipe: [`EQUIPE-TRADUCAO.md`](../EQUIPE-TRADUCAO.md); nomes e termos: [glossário](../traducao/GLOSSARIO-ROBIN-HOOD-ES.md); decisões: `parte-5/mural/`.
- Cap. 62: CAFÉ/CANELA, PLÁTANO/PLATO, PASTEL/PANZA. Mapa, placas e botões passam pelo dicionário (`trCena`, `data-tr`). Canções como na Parte 4.
- **Consertado para todos os idiomas**: o mapa (pág. 4) e o rastro (pág. 1) se ligavam em `DOMContentLoaded`, antes de o livro traduzido existir. Agora tentam de novo até o palco aparecer (`ligar`).
- **O que a tradução achou no português** (`BACKLOG.md` M-25):
  - cap. 61: a descrição da cena diz "perto do fogão", mas a cena é no terreiro;
  - ✅ cap. 65: a dica do COFRE formava uma palavra ofensiva. Desde 2026-12-30 (aprovado pelo humano), a opção CA deu lugar a **TO** ("tofre", que não existe), com a dica regravada; a voz pôs uma risadinha depois de "tofre!", que foi cortada. **Escutar** a dica: tocar em TO. Falta decidir: a outra dica chama "gofre" de palavra inventada, e ela existe;
  - o manto roxo do Xerife (P1 a P4) vira capa roxa (P5 e P6).

### Inglês (en-GB) — 2026-12-22, publicado (texto); canções inglesas pendentes

- **Arquivo:** [`robin-hood/traducoes/parte-5.en.js`](../../robin-hood/traducoes/parte-5.en.js) (13 páginas, 97 textos), montado de [`docs/traducao/robin-hood-en/parte-5/en/`](../traducao/robin-hood-en/parte-5/en/) por `node tools/traducao-capitulos.mjs montar robin-hood 5 en`. Não edite o `.js`: edite as páginas e monte de novo. `npm run conferir:traducoes`: 0 erro, 0 aviso.
- **Como foi feito:** a equipe de [`EQUIPE-TRADUCAO-INGLES.md`](../EQUIPE-TRADUCAO-INGLES.md), uma página por vez, da capa ao Cap. 71 (tradutor literário → alfabetização e adaptação cultural em paralelo → revisor literário → revisor final), com o `@letrista-en` antes da pág. 7 para a prosa ecoar a letra. Decisões em `docs/traducao/robin-hood-en/parte-5/mural/pagina-NN.md`; termos novos no [glossário](../traducao/GLOSSARIO-ROBIN-HOOD-EN.md) com prefixo "P5".
- **Escolhas que valem para a Parte 6:** *panos verdes* = **strip(s) of green cloth** (contável) ou **green cloth** (genérico), nunca *cloths/bits/rags/ribbons*; *fita verde* = **green ribbon**. *Café* = **warm milk** (`"CAFÉ": "MILK"`, ☕; o café é licença da obra portuguesa, mas é anacrônico na Inglaterra medieval, como o tomate) e *café da manhã* = **breakfast**; bananas ficam (a gravura mostra). *vermelho feito tomate* = **as red as a BEETROOT** (emoji 🔴, porque 🫜 não aparece em tablets antigos). *milharal* = **cornfield** (atenção à palavra-chave MILHO da Parte 6). *violão(zinho)* de Bastião = **(little) guitar**; *lute* só para o alaúde de Cauã. *brejo* = **marsh** (*bog* é gíria britânica para banheiro). *Bastião* = **Bastian**; *mordomo* = **butler**; *pregoeiro* = **town crier** (palavra-chave CRIER); *carimbo* = **seal**. Parte 6 = **The Hooded Guest and the New Laws** (botão "Read Part 6: …").
- **Atividades em inglês:** p03 (`escolha` de aliteração) com MILK→MUG, BANANA→BOWL, CAKE→COOK; p06 (`completar`) com STRONGBOX (falta BOX; pegadinhas FOX, BOB), RIBBON (falta RIB; WIB, ROB) e DRUM (falta DR; TR, D); p08 (`ordem`) MILK → CLOAK → NOTICE com a pegadinha CROWN (sem trio de mesmo começo possível com o leite; o "ler até o fim" fica no par CLOAK × CROWN); p11 (`separar`, a primeira traduzida na saga) com as faixas HOPE IS HOLDING HANDS e TOGETHER WE ARE THE SEA (versos do refrão proposto, sem contração, porque o motor faz do apóstrofo uma letra tocável; as chaves das `dicas` foram recalculadas). Regra nova para dicas faladas: nunca o nome da letra solta (a voz lê "c" como *see*); som alongado (*mmm*) ou palavra-âncora.
- **Textos fora do lugar na fonte:** as três legendas das etapas do Cap. 67 (`LEGENDAS` do `RH5P8`) caem em `pt/geral.json` e a fala da comemoração (`api.falar`) cai em `pt/pagina-12.json`; todas foram traduzidas na p08; a p12 repete a fala com o mesmo valor e o `en/geral.json` não repete as legendas.
- **Canções:** o `@letrista-en` escreveu a letra nova de **The Harmonica Blues** (16 versos) e a ficha musical, e conferiu a Parte 2 de *Hope Is a Doing Word* (a mesma letra proposta com o Livro 4, sem mudança), em [`docs/traducao/robin-hood-en/parte-5/cancoes-en.md`](../traducao/robin-hood-en/parte-5/cancoes-en.md), passadas para o Claude Doc "Robin Hood em inglês: canções do Livro 5" (https://claude.ai/artifact/JduVX4LpkgJ7amTNwGvK35) para o humano aprovar. **Nada foi gerado.** As citações do refrão na prosa (págs. 1, 3, 5 e 11) seguem a letra proposta e estão listadas em `CANCOES.md`.
- **Código mexido:** `robin-hood/parte-5.html`: o controlador `RH5` ganhou o molde `IDIOMAS_CANCAO` da Parte 4 (botões *Listen to the Harmonica Blues (in Portuguese)* e *Listen to the Hope Song (in Portuguese)*, *Pause the Song*, observando `<html lang>`). Quando a música inglesa existir, preencha `IDIOMAS_CANCAO.en[pagina]` (`src`, `versos`); no hino, o palco `<canvas>` anda pelo tempo da faixa portuguesa (`desenharP12`), então a nova minutagem também pede o mapa de tempos do palco. `assets/js/i18n-site.js`: `rh5Desc` em inglês sem "in Portuguese for now", com *Mrs Rosa Meadows* e *strips of green cloth*.
- **Português:** nenhuma mudança no texto em português.
- **Não conferido no navegador:** sem navegador do site nesta sessão. Vale abrir em English no tablet: pág. 3 (`escolha`), pág. 6 (`completar`), pág. 8 (sincronia das três etapas, legendas, `ordem` e a fala final), pág. 11 (`separar`, primeira em inglês) e os botões das canções das págs. 7 e 12.

**Canções inglesas:** gravadas em 2026-12-22 (ver [`CANCOES.md`](../traducao/robin-hood-en/CANCOES.md)).

**Narração inglesa (2026-12-22, autorizada pelo humano):** 13/13 páginas inteiras (`robin-hood/audio/narracao-en/parte-5/`), 37/37 palavras-chave e 60/60 falas das atividades, em lote (Batch), pelo repasse do Supabase. Gasto: US$ 0,24. Vozes novas em [`narracao-en/elenco.json`](../../robin-hood/audio/narracao-en/elenco.json): Mrs Nina, Davi, a ourives Mistress Helena, os guardas da fita, Mr Juca, Bastian, Mrs Celeste, Tainá e a mãe da praça. Conferência com `tools/alinhar.py` e pontos de escuta em [`qa-robin-hood-en.md`](../narracao/qa-robin-hood-en.md).

**Canções inglesas gravadas (2026-12-22).** *The Harmonica Blues* (p7) e a Parte 2 de *Hope Is a Doing Word* (p12, recorte da mesma faixa do Livro 4, começando nos tambores). `IDIOMAS_CANCAO.en` preenchido em `parte-5.html`; na p12, `mapaPalco` converte o tempo da faixa inglesa no tempo do palco. Não conferido de ouvido nem no navegador.

**Sons (2026-12-23)**: o humano comparou o som sintetizado com áudios reais e escolheu um a um; veja [`SONS-ROBIN-HOOD.md`](../estudos/SONS-ROBIN-HOOD.md).
