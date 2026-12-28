# 📋 Backlog: o que falta

Só o que está **aberto**, por prioridade. O que foi feito está em [`HISTORICO.md`](HISTORICO.md); a frente atual, em [`RETOMADA.md`](RETOMADA.md). Como registrar: [`GOVERNANCA.md`](GOVERNANCA.md) §4. A versão anterior, com o detalhe dos itens fechados, está em [`arquivo/BACKLOG-ate-2026-12-22.md`](arquivo/BACKLOG-ate-2026-12-22.md).

🗣️ = depende de decisão ou escuta do humano. 💰 = precisa de autorização da API paga.

## 🔴 Prioridade alta

| ID | Item | Detalhes |
| :--- | :--- | :--- |
| A-12 | **Fim das páginas cortado na narração de *Dom Quixote*** 💰 | O filtro antigo apagou a última palavra de muitas páginas gravadas até 28/11/2026. *Robin Hood* está consertado (2026-12-23). Falta *Dom Quixote* pt P5–P8 e en/es/fr. Lista: [`narracao/fim-cortado-2026-11-28.md`](narracao/fim-cortado-2026-11-28.md). Conserto: remontar do cache na máquina que gravou (`--remontar --so-cache`, sem custo) ou regravar com autorização; passo a passo em `TODO-NARRACAO.md` §10. |
| A-18 | **Issues atendidas, à espera do sim para fechar** 🗣️ | Entregues em 2026-12-23: #75, #76, #79, #100, #126, #128 (narração da Parte 1), #127 (Xerife) e #123 (mãos do guarda). Mais antigas: #80 (empate, desempate e narração da Parte 2) e #83 (fim cortado na Parte 2): resolvidas no texto, na animação e na regravação de 29/11/2026. Falta o humano confirmar para fechar. |
| A-20 | ***Viagem ao Centro da Terra***, o clássico | **Coleção completa (Partes 1, 2 e 3) publicada na estante principal** com narração PT-BR completa, Mini Enciclopédia narrada e 9 laboratórios (2026-12-27; [caderno P1](cadernos/viagem-classico-parte-1.md), [caderno P2](cadernos/viagem-classico-parte-2.md), [caderno P3](cadernos/viagem-classico-parte-3.md)). Pendências de acabamento: sons CC0 nos jogos 3, 5 e 9 (escolha do humano) e incluir os laboratórios no pré-cache (`tools/build-sw.mjs`). |
| A-21 | **Posfácio de *Viagem ao Centro da Terra*** (Parte 4) 🗣️ 💰 | Em rascunho desde 2026-12-28, à espera da leitura do humano. Depois: oito cenas novas de massinha, se ele quiser (lista pronta, US$ 0,165), narração, voz dos oito verbetes novos, publicação e `totalPartes` das Partes 1 a 3 ([caderno](cadernos/viagem-classico-parte-4.md) §7). Aprovado, vira modelo para *Dom Quixote* e *Robin Hood* (§9). |
| A-19 | **Fidelidade do segundo volume a Cervantes** 🗣️ | As correções simples entraram em 13/11/2026. Esperam decisão, com detalhe no §10 dos cadernos das Partes 5 a 8 e em [`revisao/FIDELIDADE-VOLUME-2.md`](revisao/FIDELIDADE-VOLUME-2.md): Sancho já sabe assinar em Cervantes (atividade do cap. 57, "aprende a ler" no cap. 69); a fala digna do derrotado (II-64); "vencedor de si mesmo" (II-73); o perdão de Alonso a Sancho e o final (II-74); o livro falso na oficina (II-62); Cide Hamete "Berenjena" (II-2); e o registro das adaptações ainda não declaradas. |

## 🟡 Prioridade média

| ID | Item | Detalhes |
| :--- | :--- | :--- |
| M-16 | **Respiro mínimo entre as frases da narração** 🗣️ | Proposta de 2026-11-14. O humano sentiu a narração menos natural depois da limpeza das rajadas; a medição mostrou a duração intacta. Se a escuta confirmar pausas curtas, dá para alongar sem API só as fronteiras curtas (≥ 450 ms entre frases, ≥ 750 ms entre parágrafos, ≥ 900 ms depois do título), ajustando as marcas do `paginas.json`. Pedir antes exemplos (parte, página, frase). |
| M-8 | **Teste automatizado do site** | Hoje cada sessão escreve o seu teste com Playwright (§5). Criar um `npm test` reutilizável: retrato e paisagem, todas as páginas de todas as partes, lentes, atividades, offline, capturas. |
| M-12 | **Revisão nativa das traduções** | Traduções feitas por agentes, inclusive *Robin Hood* em inglês. Pedir a leitores nativos, de preferência professores de alfabetização, que leiam em voz alta. Dúvidas abertas dos tradutores: Pandafilando "de la Fosca Vista" (en: *of the Gloomy Glare*; fr: mantido em espanhol); sílabas orais ou escritas no francês (ROS • SI • NANTE); no espanhol, pequenos acréscimos literais de Cervantes e a lança de **encina** em vez de carvalho. |
| M-17 | **Um som de *Robin Hood* Parte 4 por escolher** 🗣️ | O acorde da pág. 17 ("os amigos presos, mas as provas estão salvas"): nenhum dos três primeiros serviu. Há três novos na página de sons; depois da escolha, pôr em `GRAVADOS[4]` do `RH4P16`. Os demais: [`estudos/SONS-ROBIN-HOOD.md`](estudos/SONS-ROBIN-HOOD.md). |
| M-1 | **Pronúncia silábica com a voz do aparelho** | Sem gravação (palavra nova, idioma sem narração), a voz do aparelho fala só a palavra inteira. Proposta: falar as sílabas com pausas, destacando cada uma no cartão. Testar nas vozes do Android ("ÇÃO" sozinha soa estranho). |
| M-14 | **Acabamento das camadas da pousada (*Dom Quixote* P1)** | O estalajadeiro, os porquinhos e o pastor trazem um pedaço de chão claro sob os pés. Refazer sobre fundo **magenta** e recortar com `tools/recortar-camada.py`, mantendo tamanho, enquadramento e ponto de apoio. Arquivos: `p4-estalajadeiro-acenando`, `p4-estalajadeiro-sopa`, `p4-porquinhos`, `p4-pastor-parado`, `p4-pastor-tocando`. |
| M-13 | **Retoques da arte de *Dom Quixote* P2** | Sem urgência: fiapos rosados na poeira da pág. 4; na pág. 5 (Realidade), Dom Quixote mais alegre que "abatido"; na pág. 6 da Imaginação, o cavaleiro em pé. |
| M-10 | **Páginas 1 e 2 de *Dom Quixote* P1 gravadas inteiras** 🗣️ 💰 | Foram gravadas frase por frase. Regravar deixaria o livro uniforme (cerca de US$ 0,03). Só se o humano quiser. |
| M-18 | **Páginas próprias por obra para o Google** 🗣️ | `robin-hood/` e `dom-quixote/` só redirecionam para a estante. Páginas de verdade poderiam aparecer em buscas como "Robin Hood para crianças". Endereços em francês e espanhol: `AGENTS.md` §2.11. |
| M-20 | ***Viagem*, Partes 2 e 3: o que as noites deixaram** | Hans fala com a voz antiga (`pt-br-podcaster-7`) nos laboratórios 3 a 6 e com a nova, grave e rouca, no livro e nos laboratórios 7 a 9: regravar as poucas falas dele, com autorização 💰; som de areia caindo no laboratório 5 e de vento, pano e cordão no 3 (CC0, escolha dele) 🗣️; `VG` e `Laboratorio` repetidos nas três partes: juntar num arquivo da obra, o que mexe também nas ferramentas de `tools/noite/`, no build dos laboratórios e no modo offline; no laboratório 9, um sino gravado (o de hoje é improvisado; CC0, escolha dele) 🗣️; na Parte 3, imagem de prévia de link ao publicar; no laboratório 4, um teste automático parou uma vez na cena do escuro e não repetiu em mais de dez tentativas. |
| M-19 | ***Uma Nova Viagem ao Centro da Terra*** (a transposição; antigo A-11) | Pausada até o clássico sair (decisão do humano, 2026-12-24). Título provisório. O argumento da Parte 1 está em [`cadernos/viagem-parte-1.md`](cadernos/viagem-parte-1.md) e o plano em [`PLANO-VIAGEM-AO-CENTRO-DA-TERRA.md`](PLANO-VIAGEM-AO-CENTRO-DA-TERRA.md). |

## 🟢 Prioridade baixa

| ID | Item | Detalhes |
| :--- | :--- | :--- |
| B-1 | **Acessibilidade** | Cartões e pontos de toque são `<div>` sem `role="button"`, `tabindex` ou `aria-label`; botões só de ícone têm `title`, mas não `aria-label`; `maximum-scale=1, user-scalable=no` impede o zoom. |
| B-6 | **Indicador de páginas no retrato** | As bolinhas só aparecem em telas de 1024 px ou mais. |
| B-7 | **Imagens sem uso na Parte 6 de *Robin Hood*** | Depois das panorâmicas, o livro não cita mais `p12-antes`, `p14-acao-2`, `p14-acao-3` e `p15-danca-2` (`robin-hood/imagens/parte-6/`). Conferir e tirar, para o tablet baixar menos. |
| B-8 | **Regravar *Viagem* (Partes 1 a 3) com `--vozes-separadas`** 🗣️ 💰 | No modo 2 vozes da API `interactions`, o `gemini-3.8-flash-tts` ignora quase todo o `style`, deixando Axel mais adulto e o Tio menos velho/grave do que nos laboratórios. A opção `--vozes-separadas` já existe em `tools/gravar-narracao.mjs` e foi testada em P3 `p1.mp3` (vozes idênticas às dos laboratórios). Quando houver verba sobrando (~US$ 0,90–1,00 em Flex para as 3 partes), avaliar regravar ou buscar solução melhor. |
