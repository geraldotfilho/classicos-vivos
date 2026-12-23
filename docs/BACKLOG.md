# 📋 Backlog: o que falta

Só o que está **aberto**, por prioridade. O que foi feito está em [`HISTORICO.md`](HISTORICO.md); a frente atual, em [`RETOMADA.md`](RETOMADA.md). Como registrar: [`GOVERNANCA.md`](GOVERNANCA.md) §4. A versão anterior, com o detalhe dos itens fechados, está em [`arquivo/BACKLOG-ate-2026-12-22.md`](arquivo/BACKLOG-ate-2026-12-22.md).

🗣️ = depende de decisão ou escuta do humano. 💰 = precisa de autorização da API paga.

## 🔴 Prioridade alta

| ID | Item | Detalhes |
| :--- | :--- | :--- |
| A-12 | **Fim das páginas cortado na narração** (Issues #75, #76, #79, #100, #126, #128) 💰 | O filtro antigo apagou a última palavra de muitas páginas gravadas até 28/11/2026. Ainda por consertar: *Robin Hood* pt Parte 1, págs. `p1`, `p4` e `p7`, e *Dom Quixote* pt P5–P8 e en/es/fr. Lista: [`narracao/fim-cortado-2026-11-28.md`](narracao/fim-cortado-2026-11-28.md). Conserto: remontar do cache na máquina que gravou (`--remontar --so-cache`, sem custo) ou regravar com autorização; passo a passo em `TODO-NARRACAO.md` §10. A Parte 2 de *Robin Hood* já foi regravada. |
| A-16 | **Pág. 16 da Parte 3 de *Robin Hood* com narração antiga** 💰 | O texto mudou em 2026-12-01 (o músico das feiras, a bolsinha de Mariana, a fala final de Robin) e o `p16.mp3` diz as frases antigas. Só essa página; centavos de dólar. Caderno da Parte 3 §5. |
| A-17 | **Issues de arte abertas em *Robin Hood*** 💰 | #127: na Parte 1, pág. 4 (`p3`), o Xerife foi desenhado gordo, mas é magro. #123: na Parte 6, pág. 8 (`p7`), a mão do guarda que abre a cortina está grande demais. Pela API, com autorização, ou no Antigravity. |
| A-18 | **Issues que parecem atendidas e seguem abertas** 🗣️ | #80 (empate, desempate e narração da Parte 2) e #83 (fim cortado na Parte 2): resolvidas no texto, na animação e na regravação de 29/11/2026. Falta o humano confirmar para fechar. |
| A-11 | ***Viagem ao Centro da Terra no Século XXI*** 🗣️ | Fase 0: o argumento da Parte 1 está em [`cadernos/viagem-parte-1.md`](cadernos/viagem-parte-1.md), à espera da leitura do humano. Plano: [`PLANO-VIAGEM-AO-CENTRO-DA-TERRA.md`](PLANO-VIAGEM-AO-CENTRO-DA-TERRA.md). Depois do sim, atualizar `acervo.js` (o título lá ainda é o antigo, *A Descida ao Vulcão*) e `i18n-site.js`. |
| A-19 | **Fidelidade do segundo volume a Cervantes** 🗣️ | As correções simples entraram em 13/11/2026. Esperam decisão, com detalhe no §10 dos cadernos das Partes 5 a 8 e em [`revisao/FIDELIDADE-VOLUME-2.md`](revisao/FIDELIDADE-VOLUME-2.md): Sancho já sabe assinar em Cervantes (atividade do cap. 57, "aprende a ler" no cap. 69); a fala digna do derrotado (II-64); "vencedor de si mesmo" (II-73); o perdão de Alonso a Sancho e o final (II-74); o livro falso na oficina (II-62); Cide Hamete "Berenjena" (II-2); e o registro das adaptações ainda não declaradas. |

## 🟡 Prioridade média

| ID | Item | Detalhes |
| :--- | :--- | :--- |
| M-16 | **Respiro mínimo entre as frases da narração** 🗣️ | Proposta de 2026-11-14. O humano sentiu a narração menos natural depois da limpeza das rajadas; a medição mostrou a duração intacta. Se a escuta confirmar pausas curtas, dá para alongar sem API só as fronteiras curtas (≥ 450 ms entre frases, ≥ 750 ms entre parágrafos, ≥ 900 ms depois do título), ajustando as marcas do `paginas.json`. Pedir antes exemplos (parte, página, frase). |
| M-8 | **Teste automatizado do site** | Hoje cada sessão escreve o seu teste com Playwright (§5). Criar um `npm test` reutilizável: retrato e paisagem, todas as páginas de todas as partes, lentes, atividades, offline, capturas. As entregas de 17 a 22/12 (inglês de *Robin Hood*, canções) não passaram por navegador. |
| M-12 | **Revisão nativa das traduções** | Traduções feitas por agentes, inclusive *Robin Hood* em inglês. Pedir a leitores nativos, de preferência professores de alfabetização, que leiam em voz alta. Dúvidas abertas dos tradutores: Pandafilando "de la Fosca Vista" (en: *of the Gloomy Glare*; fr: mantido em espanhol); sílabas orais ou escritas no francês (ROS • SI • NANTE); no espanhol, pequenos acréscimos literais de Cervantes e a lança de **encina** em vez de carvalho. |
| M-17 | **Sons sintetizados em *Robin Hood* Parte 2** | A regra de 2026-12-14 (§2.1) proíbe som sintetizado em animação de cena. A Parte 6 foi trocada por áudio real; `robin-hood/parte-2.html` ainda cria sons com `createOscillator` e ruído. Conferir e trocar por efeitos CC0. |
| M-1 | **Pronúncia silábica com a voz do aparelho** | Sem gravação (palavra nova, idioma sem narração), a voz do aparelho fala só a palavra inteira. Proposta: falar as sílabas com pausas, destacando cada uma no cartão. Testar nas vozes do Android ("ÇÃO" sozinha soa estranho). |
| M-14 | **Acabamento das camadas da pousada (*Dom Quixote* P1)** | O estalajadeiro, os porquinhos e o pastor trazem um pedaço de chão claro sob os pés. Refazer sobre fundo **magenta** e recortar com `tools/recortar-camada.py`, mantendo tamanho, enquadramento e ponto de apoio. Arquivos: `p4-estalajadeiro-acenando`, `p4-estalajadeiro-sopa`, `p4-porquinhos`, `p4-pastor-parado`, `p4-pastor-tocando`. |
| M-13 | **Retoques da arte de *Dom Quixote* P2** | Sem urgência: fiapos rosados na poeira da pág. 4; na pág. 5 (Realidade), Dom Quixote mais alegre que "abatido"; na pág. 6 da Imaginação, o cavaleiro em pé. |
| M-10 | **Páginas 1 e 2 de *Dom Quixote* P1 gravadas inteiras** 🗣️ 💰 | Foram gravadas frase por frase. Regravar deixaria o livro uniforme (cerca de US$ 0,03). Só se o humano quiser. |
| M-18 | **Páginas próprias por obra para o Google** 🗣️ | `robin-hood/` e `dom-quixote/` só redirecionam para a estante. Páginas de verdade poderiam aparecer em buscas como "Robin Hood para crianças". Endereços em francês e espanhol: `AGENTS.md` §2.11. |

## 🟢 Prioridade baixa

| ID | Item | Detalhes |
| :--- | :--- | :--- |
| B-1 | **Acessibilidade** | Cartões e pontos de toque são `<div>` sem `role="button"`, `tabindex` ou `aria-label`; botões só de ícone têm `title`, mas não `aria-label`; `maximum-scale=1, user-scalable=no` impede o zoom. |
| B-6 | **Indicador de páginas no retrato** | As bolinhas só aparecem em telas de 1024 px ou mais. |
| B-7 | **Imagens sem uso na Parte 6 de *Robin Hood*** | Depois das panorâmicas, o livro não cita mais `p12-antes`, `p14-acao-2`, `p14-acao-3` e `p15-danca-2` (`robin-hood/imagens/parte-6/`). Conferir e tirar, para o tablet baixar menos. |
