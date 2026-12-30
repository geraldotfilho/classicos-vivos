# Caderno — Robin Hood, Parte 4: A Canção de Cauã

Arquivo: `robin-hood/parte-4.html` (publicada na estante principal) · Trecho de referência: Howard Pyle (1883), caps. 11, 14–15, 19–20 · *A Gest of Robyn Hode*, fyttes 1–4 · Nossos capítulos: **43 a 59** (Capa + 17 capítulos = 18 páginas)
Plano: [`../PLANO-ROBIN-HOOD.md`](../PLANO-ROBIN-HOOD.md) (§2.1 e §5) · Receita: [`../receitas/ROBIN-HOOD.md`](../receitas/ROBIN-HOOD.md) · Diretrizes: [`../DIRETRIZES_ROBIN_HOOD.md`](../DIRETRIZES_ROBIN_HOOD.md) · Pesquisa: [`../pesquisa/ROBIN-HOOD.md`](../pesquisa/ROBIN-HOOD.md) · Parte anterior: [`robin-hood-parte-3.md`](robin-hood-parte-3.md)

> ✅ **Parte publicada.** O que ela tem hoje (texto, narração, idiomas) está na tabela da [`RETOMADA.md`](../RETOMADA.md) §1. As fases e situações abaixo registram cada momento da produção.

| Fase | Situação | Data | Commit/PR | Gasto |
| :--- | :--- | :--- | :--- | :--- |
| 0/1a Escaleta **só de enredo** (receita geral §5) | ✅ aprovada pelo humano (17 capítulos, 43–59, e o mapa das canções §1.2) | 2026-12-05 | — | US$ 0,00 |
| 2 Atividades (`@alfabetizacao`, sobre a escaleta aprovada) e letras das canções (`@letrista`) | ✅ aprovadas pelo humano (4 atividades em progressão + 3 letras finais) | 2026-12-05 | — | US$ 0,00 |
| 2b Ficha musical (`@compositor-arranjador`) | ✅ aprovada pelo humano (Bônus 1, Bônus 2 e *Esperançar* Partes 1 + 2) | 2026-12-05 | — | US$ 0,00 |
| 2c Produção das canções no `lyria-3.5` / `lyria-3-clip-preview` (`@prompt-lyria`) | ✅ concluída (7 MP3s finais + minutagem JSON + guia em `docs/estudos/LYRIA-CANCOES.md`) | 2026-12-05 | `24dff99` | US$ 1,68 |
| 1b Redação dos capítulos (`@escritor-hydrogen` + `@revisor-literario` + `@diversidade-compliance` + auditor adversarial) | ✅ concluída (18 páginas revisadas, 3 *Você sabia?* checados on-line, 51 palavras-chave silabadas) | 2026-12-06 | `feat/robin-hood-parte-4` | US$ 0,00 |
| 3–4b Ilustrações (35 WebPs Estilo C via API Batch/Standard autorizada) + motor `silabas` + `parte-4.html` + animações + QA Playwright & adversarial | ✅ concluída e entregue na `main` como rascunho (`rascunho: true`) | 2026-12-06 | `26e7023` | US$ 2,04 |
| 4c Revisões do autor (`#90`–`#99`: Dona Rosa do Prado, cheia do rio, música fora da gravura + sing-along Whisper, estrada sem Carvalho, João forte em `p16-stage-1`) | ✅ concluída e entregue na `main` (issues `#90`–`#99` fechadas) | 2026-12-06 | `b76aefe` | US$ 0,49 |
| 5–6 Narração PT-BR (`gemini-3.8-flash-tts` Flex, voz de Cauã `pt-br-advisor-10` escolhida pelo humano) + QA (`qa-robin-hood-parte-4.md`) + `minutagem.json` + **publicação na estante principal** | ✅ publicada (`index.html`, `sobre.html`, `vozes.js`, `offline-manager.js` com as 5 canções) | 2026-12-06 | `1ad0eb8` | US$ 0,26 |
| 6b Ajuste final Cap. 58 (sincronia narração + trava da atividade + 4 marcadores `▶` no texto + `p16-stage-1..3` refeitas sem erro cronológico) | ✅ concluído e entregue na `main` | 2026-12-06 | `fix/robin-hood-p4-cap58` | US$ 0,21 |

---

## 1.0 Ponte com a Parte 3

- A P3 termina no Grande Carvalho com sete amigos (Mestra Marta é a 7ª), as provas reunidas na mesa (rascunho do cartaz com o carimbo roxo, carta da barreira, recibo de Mestra Helena) e **Mariana guardando tudo na bolsinha de couro da cintura** (pág. 16, ajustada em 2026-12-01). Grilo ouviu falar de um músico que canta as histórias do bando nas feiras.
- O Xerife **não sabe** ainda que "Reinaldo da Folha" era João Pequeno, nem viu os papéis sumirem: isso abre a P4.
- O bando nunca foi ao rei com as provas: a P4 explica por quê (o portão fechado do Cap. 44).

---

## 1. Escaleta de enredo (✅ aprovada pelo humano em 2026-12-05)

Só enredo (receita geral §5). As atividades vêm na fase 2, desenhadas pelo `@alfabetizacao` sobre esta escaleta. A coluna **Canção** diz onde entra música (detalhes no §1.2). Ajustes da revisão de 2026-12-05: §3, itens 14 a 20.

| Pág. | Cap. | Título provisório | O que acontece | Fonte | Fio | Canção |
| :---: | :---: | :--- | :--- | :--- | :--- | :--- |
| 0 | — | **Capa** | "Nesta parte…", sem estragar surpresas | — | — |  |
| 1 | 43 | **O Chapeuzinho na Gaveta Vazia** | O Xerife acha a despensa vazia, a cozinheira e o guarda "Reinaldo" sumidos e a gaveta sem os papéis, só com o chapeuzinho minúsculo ao lado. Apavorado: alguém tem provas contra ele. Manda procurar "um gigante de peruca laranja" (ainda não sabe que era João) | Adaptação | Flecha do Rei |  |
| 2 | 44 | **O Portão que Não Abre** | Mariana vai ao palácio sem levar as provas; os guardas: "O rei não recebe gente da vila. Ordens do Xerife." O bando guarda as provas e espera a hora certa | Adaptação | Por que não vão logo ao rei (plano §3.1) |  |
| 3 | 45 | **O Cantor da Feira** | **Cauã** estreia na praça, só voz e alaúde, cantando **quem é o Bando Verde**: o imposto desigual, Mestre Tomé preso sem prova, as roupas verdes, a defesa de quem tem menos e o "**devolver não é roubar**". A praça canta junto. Ninguém do bando aparece | Pyle 11 | Canção do povo; resume a obra para quem chega agora | 🎵 **Bônus 1: *A Canção do Bando Verde*** |
| 4 | 46 | **Um Cantor que Escuta** | Só Cauã: anda de aldeia em aldeia, aprende as histórias ouvindo o povo, os riachos e os passarinhos. À noite, à luz da vela, tenta escrever uma poesia sobre **esperançar**: escreve, risca, amassa, recomeça. Fica no papel um verso pela metade ("esperançar não é…") | Adaptação | A escuta dele volta no Cap. 57; o hino nasce aqui | ✍️ *Esperançar* no papel, **sem música** |
| 5 | 47 | **A Festa em Suaves Prestações** | O rei quer outra festa e o cofre está vazio: decide cobrar mais imposto do **Barão** (o da P1, dos cinquenta sacos). O Barão ameaça levar celeiros, moinhos e trabalhadores para outro reino. Meio-termo cochichado pelo Xerife: o Barão **empresta** ao rei, "em suaves prestações… com um pouquinho a mais". Estreia da **Rainha Leonor**: "E os saquinhos das prestações, de onde vão sair?" O imposto das vilas sobe. Última imagem: um saco sai do moinho e vai parar no casarão do Barão | Adaptação | Imposto desigual: o rico, em vez de pagar, passa a **receber** do reino; Rainha |  |
| 6 | 48 | **A Pergunta da Verdade** | O Barão viaja pela estrada da mata (motivo provisório, §2). Robin apresenta a regra da mata: quem diz a verdade segue com tudo; quem mente perde o que escondeu. "Estou pobre! Emprestei tudo ao rei, só tenho dez moedas!" João acha **um saco de moedas** escondido. O Barão segue com as dez moedas; o bando guarda o saco **inteiro, sem gastar** | *Gest* fyttes 1 e 4 (a pergunta da verdade) | Verdade × mentira |  |
| 7 | 49 | **O Cavaleiro de Bolso Vazio** | Na estrada, o cavaleiro de armadura remendada responde à mesma pergunta: "Uma moedinha só." João confere: é verdade. Robin o convida para comer na clareira | *Gest* fytte 1 · Pyle 14 | A regra pelo contraste |  |
| 8 | 50 | **Terras Penhoradas** | O granizo destruiu a colheita; para os lavradores não perderem as casas por não pagar o imposto, ele pagou por todos, com dinheiro emprestado do **Barão**, e deixou as terras como garantia. A dívida é **um saco de moedas**; as terras, perto do rio, valem muito mais. Se o Barão esperasse a próxima colheita, ele pagaria tudo, mas o Barão nega qualquer prazo: quer as terras do rio. Vence em três dias. O bando se olha: **um saco** é justamente o que pegaram do Barão. Emprestam | Pyle 14 (motivo adaptado) | O rico quer a terra, não o dinheiro |  |
| 9 | 51 | **O Papel da Quitação** | O cavaleiro chega ao casarão do Barão de roupa velha, com João de escudeiro; os **lavradores das terras do rio** vão atrás, porque as casas deles dependem dessa conversa. À mesa, o Barão resmunga que foi "roubado na mata"; o Xerife come; o contador anota. O cavaleiro pede prazo uma última vez: "Prazo nenhum! Amanhã as terras do rio são minhas." Então despeja o saco; o contador conta e confere: a soma exata. **A mesma soma volta ao Barão**, que só perde as terras que queria tomar. O cavaleiro pede a quitação assinada ali, **diante dos lavradores** (sem o papel, o Barão poderia dizer amanhã que nunca recebeu). Na saída, o Xerife reconhece o escudeiro: "**Reinaldo da Folha!**" João: "Bom dia, Xerife! Ouvi tudinho." Agora o Xerife sabe que os papéis estão com o bando. Na despedida, o cavaleiro a João: "Diga ao Robin que minha casa é de vocês, se um dia precisarem" | Pyle 15 ("Reynold Greenleaf!") · *Gest* fytte 2 | Valor da prova; o rico quer a terra; gancho da caçada; o cavaleiro planta a P5 (marco 3) |  |
| 10 | 52 | **A Canção da Flecha de Ouro** | Numa feira, um pregoeiro lê o cartaz do Xerife: "Procura-se o bando que **roubou a Flecha de Ouro do rei**!" A praça cai na risada: "Roubou? Eu estava no torneio!" Um conta da barreira, outro da flecha que foi às nuvens. Cauã escuta e, dias depois, canta de aldeia em aldeia a canção que zomba do Xerife: pegou a flecha do rei sem avisar, trapaceou, perdeu assim mesmo e agora diz que foi roubada | Pyle 11 (adaptado) | Arco da Flecha do Rei (plano §3.1); a canção desmente a mentira da P3 (Cap. 27) | 🎵 **Bônus 2: *A Flecha de Ouro*** |
| 11 | 53 | **A Rainha Pergunta** | Uma criada canta no palácio e a **Rainha Leonor acaba cantarolando junto**. Para: "Flecha de Ouro? A do tesouro do rei? A canção diz que foi prêmio de torneio, e o Xerife disse que foi roubada." O Xerife: "Invenção de cantor de feira." O rei prefere as almofadas, mas a Rainha fica pensando | Adaptação | Rainha contraponto; o que se canta ainda não é prova (quem decide é o julgamento da P6) | 🎵 trecho da bônus 2, cantarolado pela Rainha |
| 12 | 54 | **A Canção Proibida** | O bando já era caçado; agora o alvo é **o cantor**. Se o rei acreditar na canção, o Xerife perde o cargo (ele mesmo confessou isso ao mordomo, P3 Cap. 36). Convence o rei de que a canção "desrespeita a Coroa", e sai o decreto: **é proibido cantar a canção da Flecha de Ouro**. Guardas tomam alaúdes nas feiras, um pregoeiro manda calar uma roda de crianças, cartazes mostram o rosto de Cauã com um alaúde. Mas o povo passa a cantarolar baixinho, de boca fechada, assobiando no trabalho. **A censura**, do jeito que a criança entende: quando quem manda proíbe uma canção, é porque ela diz algo que ele não quer que se saiba | Pyle 19 (*The Chase*, adaptado) | Censura; o rei alienado assina | 🎵 trecho da bônus 2, assobiado e cantarolado baixinho |
| 13 | 55 | **Gisberto, o Rastreador** | O Xerife contrata Gisberto, que lê pegadas, galhos quebrados e restos de fogueira, para achar **o cantor** e, por ele, o bando. O olhar de perito de Mariana e Grilo na P2, **usado para o lado errado** | Pyle 20 (*Guy of Gisborne*, sem morte) | Prisões sem prova × olhar de perito |  |
| 14 | 56 | **O Cantor Procurado** | Guardas cercam Cauã no meio da feira. Grilo puxa-o por um beco e o leva pela mata até o Grande Carvalho. **É aí que Cauã encontra o bando**: "Então vocês existem mesmo!" Robin: "E você canta melhor do que a gente luta." Na lama da trilha ficam dois pares de pegadas, e Gisberto as encontra | Adaptação | Cauã chega ao bando (gancho de Grilo na P3); o rastro leva ao esconderijo |  |
| 15 | 57 | **Os Passarinhos Avisam** | De madrugada, Cauã acorda com os passarinhos **agitados**, gritando de galho em galho, e de repente **uma revoada inteira sai da copa do Grande Carvalho**. Cauã, que aprendeu a escutar a mata: "Passarinho não acorda assim à toa. Tem gente chegando!" Robin toca a corneta, mas a guarda já fecha o círculo. Tarde demais para todos, a tempo para Mariana | Adaptação (gritos de alarme e revoada são o comportamento real das aves diante de gente ou predador) | A escuta de Cauã (Cap. 46) volta; corneta. Animação: revoada a partir dos passarinhos de papel da capa da P1 (`.rh1-passaros`) |  |
| 16 | 58 | **O Grande Carvalho Cercado** | Cauã mostra a Mariana o caminho pelo riacho: "A água apaga as pegadas." Ela foge com as provas na bolsinha de couro; Gisberto perde o rastro na margem. O bando distrai a guarda e é preso sem violência, com humor (João esbarra em três guardas; Grilo pergunta se na cela tem janta). Cauã vai junto | Adaptação | Pior momento da obra; Mariana salva as provas |  |
| 17 | 59 | **Esperançar** | **Só o bando preso** (Mariana fica fora desta página). Na cela, todos abatidos; Cauã, sem o alaúde (ficou com os guardas): "Tem uma canção que eu acabei de terminar. Comecei a cantar nas feiras faz poucos dias, e o povo já estava aprendendo o refrão." Começa **só na voz** (Estrofe 1); na **Estrofe 2**, um **outro preso** (que já estava lá, preso sem prova — planta o marco 1 da P5) entra acompanhando com uma **gaita**; no refrão entram Grilo, João, todos. **A progressão**: a cada instrumento que entra, a imagem sai pela janela da cela e passa de feira em feira, onde músicos que já tinham ouvido Cauã pegam a canção (rabeca, flauta, tambores, pandeiro, uma criança cantando). **Grande coro**: o reino inteiro canta. Última imagem, de volta à cela: o carcereiro, sem perceber, bate o pé no ritmo | Adaptação | **Canção-hino** da P5; o preso na gaita e o carcereiro plantam o marco 1 da P5 | 🎵 **Parte 1 do hino *Esperançar*** (recorte da faixa única de ~3 min; Parte 2 só na P5) |

**Cap. 59 é a página em que mais vamos investir** (ideia do humano, 2026-12-02): na **letra**, na **música** (a capela → progressão com muitos instrumentos → coro) e na **animação** (a mais longa da obra, com os vilarejos e os músicos entrando sincronizados com os tempos da faixa, como na minutagem da narração).

### 1.2 As canções da Parte 4 (letras finais aprovadas em 2026-12-05)

| Cap. | Canção | Tema | Formato |
| :---: | :--- | :--- | :--- |
| 45 | 🎵 **Bônus 1: *A Canção do Bando Verde*** | A canção-"capa": as origens do bando, imposto desigual, Mestre Tomé preso sem prova, Mariana/João/Grilo, defesa de quem tem menos, "devolver não é roubar" | **20 versos** (E1 → Refrão → E2 → E3 → Refrão), voz e alaúde, ritmo ágil de feira |
| 46 | ✍️ *Esperançar* começa no papel | — | Sem música: Cauã rascunha versos à luz da vela (atividade de rima) |
| 52 | 🎵 **Bônus 2: *A Flecha de Ouro*** | Zombeteira com graça: o Xerife pegou a flecha do rei sem avisar, pôs barreira, perdeu para a flecha nas nuvens, tomou banho de farinha e diz que foi "roubada" | **20 versos** (E1 → Refrão chiclete *lê, lê, lê / lá, lá, lá* → E2 → Refrão), voz e alaúde |
| 53–54 | 🎵 trechos da bônus 2 | A Rainha cantarola o refrão; o decreto proíbe; o povo assobia baixinho | **A mesma faixa** do Cap. 52, recortada (sem gerar de novo) |
| 59 | 🎵 **O hino *Esperançar*** | Esperançar, a força do povo, resistência | **Faixa única longa (~2 min 45 s – 3 min no Lyria)** em **2 partes contínuas**: **Parte 1** (recortada no Cap. 59: Cauã voz → outro preso na gaita na E2 → bando no Refrão 1 → instrumentos feira por feira → Refrão 2) + **Parte 2** (só no Livro 5: 2 ciclos de marcha e coro em torno do palácio → Refrão final + coda) |

**Regras que vêm da conversa com o humano**:
- **O Lyria não consegue fazer a mesma canção duas vezes** (não fixa melodia entre gerações nem edita faixa pronta). Por isso cada canção é **uma faixa só**, e toda reaparição é **recorte dessa faixa**.
- ***Esperançar* só é ouvida pelo leitor no Cap. 59 (Parte 1 recortada)**; a **Parte 2** da mesma faixa fica guardada para a marcha do povo e o cerco ao palácio no **Livro 5**.
- **A história do cavaleiro e do Barão fica fora das canções** (simplifica; o torneio, ponto alto da série, merece a canção).
- **O feito do açougueiro (P3) não vira canção**: a bônus 1 é a canção-"capa" das origens.

### 1.3 Letras finais aprovadas (2026-12-05, `@letrista` + `@revisor-literario` + `@diversidade-compliance`)

#### Bônus 1 — *A Canção do Bando Verde* (Cap. 45 · 20 versos · redondilha maior)

> **(Estrofe 1)**
> Cobraram de quem tem pouco,
> prenderam Mestre Tomé,
> sem prova, só na mentira,
> o Bando ficou de pé!
>
> **(Refrão — a praça canta junto)**
> De roupa verde em Xervedo,
> sem deixar o pão faltar,
> defendendo quem tem menos:
> devolver não é roubar!
>
> **(Estrofe 2)**
> Mariana deu o verde,
> trouxe a corneta na mão,
> o gigante lá da ponte
> se juntou com seu bastão!
>
> **(Estrofe 3)**
> Grilo foi pela janela,
> tirou seu pai de mansinho,
> a farinha foi voltando
> pro pão de cada vizinho!
>
> **(Refrão final)**
> De roupa verde em Xervedo,
> sem deixar o pão faltar,
> defendendo quem tem menos:
> devolver não é roubar!

#### Bônus 2 — *A Flecha de Ouro* (Cap. 52 · 20 versos · redondilha maior · recortes nos Caps. 53–54 · v2 aprovada)

> **(Estrofe 1)**
> Sem pedir, pegou do rei,
> pôs barreira pra tampar;
> mas a flecha foi às nuvens,
> mergulhou pra não errar!
>
> **(Refrão chiclete — Rainha no Cap. 53 / povo no Cap. 54)**
> Flecha de Ouro do rei,
> quem ganhou foi no torneio!
> Ô, Xerife, perdeu feio!
> Diz pra todos: "Foi roubada!"
> Que trapaça mais furada!
> Só rendeu foi gargalhada!
>
> **(Estrofe 2)**
> Cai farinha no chapéu,
> feito neve ele ficou;
> dois guardas presos na fita,
> o campeão escapou!
>
> **(Refrão final)**
> Flecha de Ouro do rei,
> quem ganhou foi no torneio!
> Ô, Xerife, perdeu feio!
> Diz pra todos: "Foi roubada!"
> Que trapaça mais furada!
> Só rendeu foi gargalhada!
>
> *(+ Bloco extra final na mesma geração, após pausa limpa de ~3 s: última repetição do refrão **a capela em voz feminina suave e distraída**, na mesma melodia, para recortar para a **Rainha Leonor no Cap. 53**.)*

#### O Hino — *Esperançar* (faixa única longa ~3 min em 2 partes contínuas · estrofes de 7 sílabas + refrão de 8 sílabas em marcha 4+4)

**PARTE 1 *(recortada no Livro 4, Cap. 59)***

> **(Estrofe 1 — só voz, Cauã na cela)**
> Quando a noite fica longa,
> toda a vila tão calada,
> corre o rio bem baixinho,
> deixa a terra bem molhada.
>
> **(Estrofe 2 — entra outro preso acompanhando na gaita)**
> Nessa terra, sem ter pressa,
> sementinha lá no escuro,
> com a força que desperta,
> brota até no chão mais duro!
>
> **(Refrão 1 — entra o bando inteiro na cela)**
> Esperançar, esperançar,
> não é sentar pra esperar:
> é levantar, é dar a mão,
> é semear e caminhar!
> Sozinho eu sou uma gotinha,
> juntos temos força de mar!
> Esperançar, esperançar!
>
> **(Estrofe 3 — entram os instrumentos, feira por feira)**
> Um já canta lá na feira,
> outro canta no moinho:
> quem canta junto do povo
> nunca mais canta sozinho.
>
> **(Estrofe 4 — todos os instrumentos crescendo)**
> Podem trancar a janela,
> podem fechar o portão,
> mas não há grade nem muro
> que segure uma canção.
>
> **(Refrão 2 — grande coro, clímax e ponto de corte da Parte 4)**
> Esperançar, esperançar,
> não é sentar pra esperar:
> é levantar, é dar a mão,
> é semear e caminhar!
> Sozinho eu sou uma gotinha,
> juntos temos força de mar!
> Esperançar, esperançar!

`--- [PONTO DE CORTE P4 / INÍCIO P5] ---`

**PARTE 2 *(mais energia, percussão e multidão — só no Livro 5, na marcha e em torno do palácio)***

> **(Estrofe 5 — Ciclo 1: percussão forte, aldeia chamando aldeia)**
> Sai o povo sem ter medo,
> vem gente de cada aldeia,
> a verdade vai na frente,
> nossa estrada fica cheia!
>
> **(Estrofe 6 — Ciclo 1: chegada aos muros e portões do palácio)**
> Lá nos muros do palácio,
> o portão vai ter que abrir:
> quando o povo canta junto,
> até o rei vai nos ouvir!
>
> **(Refrão 3 — Ciclo 1: coro forte da marcha)**
> Esperançar, esperançar,
> não é sentar pra esperar:
> é levantar, é dar a mão,
> é semear e caminhar!
> Sozinho eu sou uma gotinha,
> juntos temos força de mar!
> Esperançar, esperançar!
>
> **(Estrofe 7 — Ciclo 2: o sol nascendo sobre a multidão)**
> Quem tem justiça no peito
> marcha junto em alegria:
> o sol brilha pra nós todos,
> vai nascer um novo dia!
>
> **(Refrão final — Ciclo 2: grande multidão em coro aberto + coda)**
> Esperançar, esperançar,
> não é sentar pra esperar:
> é levantar, é dar a mão,
> é semear e caminhar!
> Sozinho eu sou uma gotinha,
> juntos temos força de mar!
> Esperançar, esperançar!
> *(coda)* Esperançar, esperançar!

### 1.4 Atividades de alfabetização aprovadas (2026-12-05, `@alfabetizacao` + `@diversidade-compliance`)

Caps. 45, 52, 53–54 e 59 ficam livres para escuta das canções. Progressão completa em 4 atividades (1 tipo novo no motor: `silabas`, de `ALFABETIZACAO-RECOMENDACOES.md` §8):

| # | Cap. (Pág.) | Habilidade única (BNCC) | Tipo | Conteúdo e gravura progressiva |
| :---: | :---: | :--- | :--- | :--- |
| **1** | **Cap. 46** (Pág. 4) *Um Cantor que Escuta* | **Rima** (EF01LP09, EF12LP19) | `escolha` *(versinho com lacuna + rima colorida)* | Versinhos de rascunho de Cauã à luz da vela: `VELA`/`JANELA` (× `MESA`, `PORTA`), `PASSARINHO`/`CAMINHO` (× `MATO`, `RIO`), `CHÃO`/`CANÇÃO` (× `FLOR`, `FOLHA`). Base + 3 etapas até o pergaminho com *"esperançar não é…"* |
| **2** | **Cap. 51** (Pág. 9) *O Papel da Quitação* | **Síntese silábica** com trocas típicas (EF01LP06/08) | `silabas` *(novo no motor)* | Montar palavras do recibo nas casinhas (sem emoji): `CON•TA` (× `DA`), `PA•GA` (× `BA`), `RE•CI•BO` (× `LE`). `narracaoEtapas: false`. Base + 3 etapas (multidão plural de lavradores ao fundo). |
| **3** | **Cap. 56** (Pág. 14) *O Cantor Procurado* | **Decodificação atenta — pares mínimos** (EF01LP08/13) | `escolha` *(3 palavras quase iguais)* | Rota de fuga de Grilo e Cauã até a mata verde de **Xervedo** (feira plural ao fundo): `BECO` (× `BICO`, `BOCA`), `MATA` (× `MALA`, `MAPA`), `LAMA` (× `LATA`, `CAMA`). Base + 3 etapas até as pegadas na lama. |
| **4** | **Cap. 58** (Pág. 16) *O Grande Carvalho Cercado* | **Ordem de frase + compreensão** (EF01LP12, EF12LP01, EF15LP03) | `ordem` *(com distratora)* | **`MARIANA FOGE PELO RIACHO`** (distratora: `TRILHA`, que deixaria pegadas para Gisberto). Base + 4 etapas até Mariana escapar pela outra margem e Gisberto perder o rastro na água. |

### 1.5 Fichas musicais aprovadas (2026-12-05, `@compositor-arranjador`)

- **Perfil vocal fixo de Cauã (constante nas 3 faixas)**: tenor jovem-adulto acolhedor (**C3–C4**, pico suave D4), 1 oitava abaixo da zona de conforto das crianças de 5–8 anos (**C4–C5**, núcleo D4–B4). Bloco positivo para o Lyria: `Warm, gentle young adult male tenor, clear Brazilian Portuguese diction, friendly storyteller phrasing, clean smooth acoustic vocal, bright natural timbre.` + `Sing the Brazilian Portuguese lyrics exactly as written, clear syllable articulation for children.`
- **Bônus 1 — *A Canção do Bando Verde*** (Cap. 45 · ~1 min 09 s): **Sol Maior (G major)** · **4/4** · **108 BPM** · folk medieval lúdico de feira. Estrofes (`G–D–Em–C`): Cauã + alaúde em dedilhado rítmico; Refrões (`G–C–D–G`): entram palmas suaves e pequeno coro da praça. Forma: Intro `[0:00–0:04]` → E1 `[0:04–0:16]` → Refrão `[0:16–0:28]` → E2 `[0:28–0:40]` → E3 `[0:40–0:52]` → Refrão final `[0:52–1:05]` → Outro `[1:05–1:09]`.
- **Bônus 2 — *A Flecha de Ouro*** (Cap. 52 · ~1 min 04 s + bloco extra da Rainha ~20 s = ~1 min 24 s total na geração; cortes Caps. 52, 53 e 54): **Fá Maior (F major)** · **`2/4` saltitante** · **136 BPM** · polka/ciranda-giga cômica de teatro de feira (Arranjo A — contraste forte com a Bônus 1). Estrofes (`F–C–Bb–C–F`): Cauã + alaúde percussivo rápido + pandeiro vivo + flauta de madeira travessa; Refrão (`F–Bb–C–F`): entra rabeca saltitante + palmas rápidas no contratempo + coro risonho da feira. Forma: Intro `[0:00–0:04]` → E1 `[0:04–0:15]` → Refrão 1 `[0:15–0:31]` → **`[Interlude]` `[0:31–0:33]`** (2 s limpo para corte Cap. 54) → E2 `[0:33–0:44]` → Refrão 2 `[0:44–1:00]` → `[Outro]` `[1:00–1:04]` (corte limpo da faixa completa de Cauã no Cap. 52) → **Pausa limpa `[1:04–1:07]`** → **`[Solo Female A Cappella]` `[1:07–1:24]`** (última repetição do refrão a capela em voz feminina suave e distraída na mesma melodia, para recorte da Rainha Leonor no Cap. 53).
- **O Hino — *Esperançar*** (faixa única longa ~2 min 54 s · 2 partes contínuas): **Dó Maior (C major)** (estrofes começam em `Am`: `Am–F–C–G | Am–F–G–C`; refrões em `C`: `C–G–Am–F | C–G–C | F–C–G–C`) · **4/4** · **96 BPM fixos**.
  - **Parte 1 — Livro 4, Cap. 59 (`[0:00–1:34.5]`)**:
    - `[0:00–0:13]` E1: só voz de Cauã a capela na cela.
    - `[0:13–0:26]` E2: entra o outro preso na **gaita de boca** (segura tom e 96 BPM).
    - `[0:26–0:45]` Refrão 1: entra o bando inteiro na cela (~6 vozes) + gaita + palmas/madeira.
    - `[0:45–0:58]` E3 (sai pela janela, feira por feira): `0:45` **rabeca** (Feira 1) → `0:49` **flauta de madeira** (Vila do Moinho) → `0:53` **pandeiro + alaúde/violão** + primeiras vozes (Praça da aldeia com criança cantando).
    - `[0:58–1:11]` E4: entram **tambores de mão** em pulso de marcha + crescendo geral.
    - `[1:11–1:32]` Refrão 2: grande coro (adultos e crianças) + conjunto completo (nos 4 s finais volta à cela e o carcereiro bate o pé).
    - `[1:32–1:36]` **Ponte de virada / ponto de corte**: `1:32–1:34` acorde sustentado limpo em Dó Maior (`esperancar-p4.mp3` corta em `1:34.5` com *fade-out* de 1,0 s); `1:34–1:36` **4 batidas firmes de tambores graves de marcha + palmas** puxam a Parte 2 (`esperancar-p5.mp3` entra em `1:34.0`).
  - **Parte 2 — Livro 5 (`[1:34–2:54]`)**:
    - `[1:36–1:48]` E5 (Ciclo 1): Cauã + grande coro popular em uníssono decidido; tambores graves (1 e 3), pandeiro e palmas (2 e 4), rabecas em dobra, alaúde/violões em rasgueado cheio, gaita.
    - `[1:48–2:00]` E6 (Ciclo 1 — muros do palácio): entram flautas de madeira na oitava aguda, tambor médio de marcha e trompas/cornetas folclóricas calorosas.
    - `[2:00–2:19]` Refrão 3 (Ciclo 1): grande coro em oitavas e terças naturais (crianças C4–C5), palmas coletivas bem audíveis, conjunto pleno.
    - `[2:19–2:31]` E7 (Ciclo 2 — o sol nascendo): `2:19–2:25` respiro luminoso (tambores recuam só ao tempo 1; entram **sinos suaves/carrilhão**, vozes infantis em destaque cristalino, flautas doces e rabecas em notas longas); `2:25–2:31` rufo crescente de tambores puxa o clímax.
    - `[2:31–2:54]` Refrão Final + Coda: clímax radiante com grande coro aberto e todos os instrumentos; coda `"Esperançar, esperançar!"` (`2:48–2:54`) com leve *ritardando*, acorde aberto sustentado em Dó Maior (~3 s) + 1 batida final de tambor grave + toque claro de sino, fechando em *decay* acústico natural.

---


---

## 2. Pendências (não bloqueiam a produção)

- **Motivo da viagem do Barão no Cap. 48: pode melhorar** (nota do humano, 2026-12-01). Provisório: pão-duro e desconfiado, ele não larga o dinheiro nem quando sai de casa.
- **Nome do cavaleiro** (homem, como no original; *Sir Richard at the Lee*). Provisório: *Dom Ramiro do Prado*. Não usar *Ricardo*.
- **Nome do rastreador**: *Gisberto* (provisório).
- **Letras das bônus 1 e 2** (por escrever) e **letra final de *Esperançar*** (rascunho no §1.3): fase de letras, com o `@letrista`.
- **Gerar as canções no Lyria**: API paga, só com autorização do humano (`AGENTS.md` §2.7; estudo em [`../estudos/LYRIA-CANCOES.md`](../estudos/LYRIA-CANCOES.md)).

## 3. Decisões do humano nesta escaleta (2026-12-01 a 2026-12-05)

1. **Só enredo**; as atividades vêm depois, com o especialista em alfabetização.
2. **O cavaleiro é homem**, como no original (uma mulher seria uma amazona, não uma cavaleira).
3. **Cauã não encontra o bando antes da hora**: os capítulos de estreia são só dele; ele busca refúgio com o bando apenas quando é procurado pelo Xerife.
4. **O Barão da P1 no lugar do Abade** (a palavra "abade" não diz nada a uma criança de hoje).
5. **Como o rico se livra do imposto**: o rei tenta cobrar mais do Barão, o Barão ameaça ir embora e o acordo vira um empréstimo do Barão ao rei em suaves prestações: em vez de pagar, o rico passa a receber renda do reino, paga com o imposto das vilas. Nada de "cestas de presentes".
6. **O dinheiro do cavaleiro sai de uma façanha do bando**, não do povo: a pergunta da verdade (*Gest*) feita ao Barão.
7. **O Barão aparece antes do cavaleiro**, para o bando já ter o dinheiro na mão e a criança já conhecer o Barão.
8. **O bando pega do Barão exatamente a soma da dívida** (um saco), e a mesma soma volta a ele no pagamento: o Barão não perde nada, só perde a chance de ficar com as terras.
9. **As terras valem muito mais que a dívida**, ficam perto do rio, e o cavaleiro pagaria se tivesse prazo: o que o Barão quer são as terras.
10. **Sai a "denúncia" do Abade** na cena do pagamento; o fecho é o Xerife reconhecendo "Reinaldo da Folha".
11. **(2026-12-02) Cauã não é contratado para cantar no banquete**: os antigos Caps. 51 e 52 viram um só (*O Papel da Quitação*); os lavradores são as testemunhas, e a história chega a Cauã pela escuta.
12. **(2026-12-02) O Cap. 59 mostra só o bando preso** e Cauã cantando, para animar todos, uma canção sobre **esperançar** que ele cantava nas feiras: começa a capela e cresce com muitos instrumentos enquanto as imagens mostram outros músicos tocando-a pelas feiras. É **a canção-hino** do que vem na P5 e a página com mais investimento em letra, música e animação.
13. **(2026-12-02) Caps. 52–59 e a letra do hino**: primeiro rascunho aprovado como ponto de partida; o humano vai pensar mais antes de fechar.
14. **(2026-12-05) Canções**: a bônus 1 (Cap. 45) é a canção-"capa" das **origens do bando** (injustiça, defesa de quem tem menos, "devolver não é roubar"), no lugar do açougueiro; a bônus 2 (Cap. 52) é a **zombeteira da Flecha de Ouro** (o torneio, ponto alto da série), e é ela que a Rainha cantarola no Cap. 53; **a história do cavaleiro e do Barão fica fora das canções**. As bônus são curtas (só refrão, menos de 1 min, harmonia simples).
15. **(2026-12-05) O cavaleiro planta a P5** no Cap. 51: "Diga ao Robin que minha casa é de vocês, se um dia precisarem."
16. **(2026-12-05) Cap. 46**: Cauã aparece **só tentando compor** a poesia, rascunhando num papel; nada é cantado.
17. **(2026-12-05) Cap. 54 vira censura**: o bando já era caçado; o Xerife convence o rei a **proibir a canção e caçar o cantor**. Retrata a censura de um regime ditatorial, no nível da criança.
18. **(2026-12-05) Cap. 57**: os passarinhos ficam **agitados** e saem em revoada do Grande Carvalho (o "silêncio da mata" do rascunho era imagem literária sem base firme; gritos de alarme e revoada são o comportamento real). Reaproveitar a animação dos passarinhos de papel da capa da P1.
19. **(2026-12-05) *Esperançar* só é ouvida no Cap. 59**: Cauã acabou de terminá-la e ela começava a fazer sucesso nas feiras **fora das páginas** (por isso se espalha com ele preso). Nenhuma página anterior a canta, porque **o Lyria não consegue fazer a mesma canção duas vezes**: cada canção é uma faixa só, e toda reaparição é recorte dela.
20. **(2026-12-05) Na P5, o povo marcha cantando o mesmo hino** (a gravação do Cap. 59, recortada), em vez de uma nova progressão. **Caps. 57 e 58 ficam separados.** **Escaleta aprovada**; próximo passo: produção no Swarm do Antigravity, com quatro papéis novos (`docs/EQUIPE-SWARM.md`).

## 4. Traduções

### Espanhol (es-ES) — 2026-12-30, publicado, só texto

- **Arquivo:** [`robin-hood/traducoes/parte-4.es.js`](../../robin-hood/traducoes/parte-4.es.js), montado de [`docs/traducao/robin-hood-es/parte-4/es/`](../traducao/robin-hood-es/parte-4/es/) por `node tools/traducao-capitulos.mjs montar robin-hood 4 es`. Equipe: [`EQUIPE-TRADUCAO.md`](../EQUIPE-TRADUCAO.md); nomes e termos: [glossário](../traducao/GLOSSARIO-ROBIN-HOOD-ES.md); decisões: `parte-4/mural/`.
- Cap. 46: rima nova VENTANA/MAÑANA. As canções tocam a gravação em português, com a letra em espanhol na tela ([`CANCOES.md`](../traducao/robin-hood-es/CANCOES.md)) e o aviso "(en portugués)" no botão.
- **O que a tradução achou no português** (`BACKLOG.md` M-25; nada foi mudado no original):
  - cap. 43: "abriram o portão e ainda deram tchau" pede "tinham aberto… tinham dado";
  - cap. 47: "aos pouquinhos, só com um pouquinho a mais" repete a palavra;
  - cap. 49: Dona Rosa "puxando uma mula mansa e uma carroça" (quem puxa a carroça é a mula);
  - cap. 51: "O mesmo ouro voltava ao Barão, ficando sem as terras" (parece que o ouro ficou sem as terras);
  - cap. 58 × P5 cap. 60: Mariana some entre as árvores ao amanhecer, e na Parte 5 passa o dia dentro do riacho.

### Inglês (en-GB) — 2026-12-22, publicado (texto); canções inglesas pendentes

- **Arquivo:** [`robin-hood/traducoes/parte-4.en.js`](../../robin-hood/traducoes/parte-4.en.js) (18 páginas, 118 textos), montado de [`docs/traducao/robin-hood-en/parte-4/en/`](../traducao/robin-hood-en/parte-4/en/) por `node tools/traducao-capitulos.mjs montar robin-hood 4 en`. Não edite o `.js`: edite as páginas e monte de novo. `npm run conferir:traducoes`: 0 erro, 0 aviso.
- **Como foi feito:** a equipe de [`EQUIPE-TRADUCAO-INGLES.md`](../EQUIPE-TRADUCAO-INGLES.md), uma página por vez, da capa ao Cap. 59 (tradutor literário → alfabetização e adaptação cultural em paralelo → revisor literário → revisor final). Decisões em `docs/traducao/robin-hood-en/parte-4/mural/pagina-NN.md`; termos novos no [glossário](../traducao/GLOSSARIO-ROBIN-HOOD-EN.md) com prefixo "P4".
- **Escolhas que valem para as próximas partes:** *Esperançar* = **Hope is a doing word** (o hino é *Hope Is a Doing Word*; *esperançar não é sentar pra esperar* = *hope isn’t sit-and-wait*; na p17 a palavra-chave ESPERANÇAR = **HOPE**); *alaúde* = **lute**; *cantor* = **singer**; *lavrador(a)* = **farmer**; *Dona Rosa do Prado* = **Mrs Rosa Meadows** (depois *Mrs Rosa*); *casarão* = **manor house**; *dívida* = **debt** (nunca *loan*); *conta* (de somar) = **sum**; *pregoeiro* = **town crier**; *perdeu feio* = **lost badly** (*fair and square* só para quem vence limpo); *rastreador* = **tracker** e *rastro* = **trail**; *bolsa* (das provas) = **pouch**; *as três provas* = **the three pieces of proof**; *cadeia* = **jail**, *carcereiro* = **jailer**; *gaita* = **harmonica** (liga ao *Blues da Gaita* da Parte 5); *fruuu* (revoada) = **whirr!**; assobio das crianças *fiu, fiu, fiu* = **fweet, fweet, fweet!** (o de João segue *fweeet!*). Parte 5 = **The Power of the Song** (botão "Read Part 5: The Power of the Song").
- **Atividades em inglês:** p04 (escolha de rimas) com versinhos novos BRIGHT/NIGHT, SONG/ALONG, GROUND/FOUND; p09 (`silabas`, a primeira traduzida na saga) com HUNDRED, PAYMENT e RECEIPT (pegadinhas TRED, BAY, WE); p14 (escolha de uma letra) com ALLEY/VALLEY/BELLY, WOODS/HOODS/WORDS, MUD/MUG/BUD; p16 (ordem) com MARIAN · ESCAPES · BY · WATER e a pegadinha ROAD (a estrada guarda as pegadas, como TRILHA).
- **Canções:** o `@letrista-en` escreveu letras inglesas novas e fichas musicais em [`docs/traducao/robin-hood-en/parte-4/cancoes-en.md`](../traducao/robin-hood-en/parte-4/cancoes-en.md) (*The Green Band Song*, *The Golden Arrow* com os recortes das págs. 11 e 12, e *Hope Is a Doing Word*, Partes 1 e 2), passadas para o Claude Doc "Robin Hood em inglês: canções do Livro 4" para o humano aprovar. **Nada foi gerado.** Até a gravação inglesa existir, a página em inglês toca a canção em português com os versos em português, e o botão diz *(in Portuguese)*.
- **Código mexido:**
  - `robin-hood/parte-4.html`: o controlador `RH4` ganhou `IDIOMAS_CANCAO` (rótulo do botão e de pausa por idioma) e o lugar da gravação inglesa (`src`, `versos` e, no hino, `etapas`); o botão acompanha a troca de idioma (observa `<html lang>`). Quando a música inglesa existir, basta preencher `IDIOMAS_CANCAO.en[pagina]`.
  - `assets/js/livro.js`: `api.falar` passa pelo dicionário do idioma (a comemoração da p16 era falada em português); `cartoesDe` faz cada cartão traduzido herdar do original, pelo `id`, os campos que não são texto (`acao`, `figura`…). Isso corrige também a **Parte 2 em inglês**, pág. 7, onde a flecha não voava ao tocar os cartões.
  - `tools/traducoes.mjs`: exporta também `const LEGENDAS = [...]` (Partes 4 e 5) e as falas `api.falar('...')` (Partes 4 a 6).
- **Português:** nenhuma mudança no texto em português.
- **Não conferido no navegador:** sem navegador do site nesta sessão. Vale abrir em English no tablet: pág. 3 (botão da canção, *(in Portuguese)*), pág. 9 (`silabas`), pág. 16 (sincronia da fuga, legendas das etapas, ordem e a fala final) e a pág. 7 da **Parte 2** (a flecha agora deve voar em inglês).

**Canções inglesas:** gravadas em 2026-12-22 (ver [`CANCOES.md`](../traducao/robin-hood-en/CANCOES.md)).

**Narração inglesa (2026-12-22, autorizada pelo humano):** 18/18 páginas inteiras (`robin-hood/audio/narracao-en/parte-4/`), 51/51 palavras-chave e 48/48 falas das atividades, em lote (Batch), pelo repasse do Supabase. Gasto: US$ 0,27. Vozes novas em [`narracao-en/elenco.json`](../../robin-hood/audio/narracao-en/elenco.json): Cauã, a Rainha Eleanor, o Barão, Mrs Rosa, o pregoeiro, a feirante e o rapaz. Conferência com `tools/alinhar.py` e pontos de escuta em [`qa-robin-hood-en.md`](../narracao/qa-robin-hood-en.md).

**Canções inglesas gravadas (2026-12-22).** O humano aprovou as letras (com o refrão de *The Golden Arrow* trocado: *Now he shouts: “A thief!” A lie! / What a fib, it won’t get by! / And we laugh until we cry!*) e autorizou uma tomada de cada. No ar em inglês: *The Green Band Song* (p3), *The Golden Arrow* (p10; Rainha na p11, em clipe próprio; recorte do refrão na p12) e a Parte 1 de *Hope Is a Doing Word* (p17, etapas nos tempos novos). `IDIOMAS_CANCAO.en` preenchido em `parte-4.html`. Não conferido de ouvido nem no navegador.

**Sons (2026-12-23)**: o humano comparou o som sintetizado com áudios reais e escolheu um a um; veja [`SONS-ROBIN-HOOD.md`](../estudos/SONS-ROBIN-HOOD.md).
