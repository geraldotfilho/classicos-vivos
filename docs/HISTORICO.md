# 🗂️ Histórico de entregas

O que foi entregue, **do mais novo para o mais antigo**. Toda entrega ganha uma entrada no topo, no mesmo envio da mudança (modelo em [`GOVERNANCA.md`](GOVERNANCA.md) §4). O que falta está em [`BACKLOG.md`](BACKLOG.md); o estado atual, em [`RETOMADA.md`](RETOMADA.md).

**Mais antigo**: outubro e novembro de 2026 em [`arquivo/HISTORICO-2026-10-a-11.md`](arquivo/HISTORICO-2026-10-a-11.md).

---

## 2026-12-27 — Viagem ao Centro da Terra: narração da Mini Enciclopédia com a voz da Grauben
- Pedido e autorização do humano: gravar os 33 verbetes da Mini Enciclopédia de *Viagem ao Centro da Terra* com a voz da **Grauben** (`pt-br-concierge-6`), usando `gemini-3.8-flash-tts` em Flex (`tools/gravar-enciclopedia.mjs`).
- **Áudio e qualidade**: 33 MP3s em `viagem-ao-centro-da-terra/audio/enciclopedia/` (com 120 ms de respiro no fim + `audio_gate.py`). Conferidos no `audio_gate.py --verificar` (**0 rajadas em 33 arquivos**) e no Whisper GPU (**33/33 inteiros, 0 cortes no final**).
- **Motor e offline**: `assets/js/livro.js` toca a gravação da Grauben automaticamente ao abrir o verbete e ao tocar em 🔊 "Ouvir explicação" (com reserva automática na voz do aparelho); `tools/build-sw.mjs` inclui os 33 MP3s no pacote offline das partes de *Viagem*.
- Conferido: Whisper GPU nos 33 arquivos finais, `npm run build` e `npm run conferir` (0 erros). **Não conferido**: escuta humana no tablet. Gasto na API: **US$ 0,08** (US$ 0,0788 em 33 pedidos Flex, 17.504 tokens, em `docs/narracao/gastos.csv`).

## 2026-12-27 — Viagem ao Centro da Terra: Mini Enciclopédia ilustrada nas Partes 1, 2 e 3
- Pedido do humano: como a obra tem enfoque científico (e não de alfabetização), substituir o cartão de sílabas por uma **Mini Enciclopédia** simplificada para crianças ao tocar nas palavras destacadas, com curadoria de termos científicos, geográficos e técnicos e fotografias reais de bancos públicos.
- **Motor único** (`assets/js/livro.js`, `assets/css/livro.css`): quando o livro carrega `window.ENCICLOPEDIA`, tocar numa palavra destacada abre o modal da Mini Enciclopédia (título, fotografia real em WebP com crédito, explicação simples para 5–8 anos, curiosidade/exemplo concreto e botão 🔊 "Ouvir explicação" pela voz do aparelho). *Dom Quixote* e *Robin Hood* seguem intactos com o cartão de sílabas. Etiqueta do topo adaptada nos 4 idiomas.
- **Curadoria e verbetes** (`viagem-ao-centro-da-terra/enciclopedia.js`, compartilhado pelas 3 partes): 33 verbetes científicos/geográficos/técnicos (com aliases) e 33 fotografias reais em domínio público / Creative Commons baixadas do Wikimedia Commons e convertidas em WebP (`viagem-ao-centro-da-terra/imagens/enciclopedia/`, 100% offline, incluídas no `sw.js` e `offline-manager.js` via `tools/build-sw.mjs`).
- **Destaques atualizados**: Partes 1 (14 termos), 2 (15 termos) e 3 em rascunho (26 termos), preservando 100% dos hashes da narração já gravada nas Partes 1 e 2 (`conferir-narracao.mjs` verde).
- Conferido: existência de verbete e foto para 100% dos termos destacados nas 3 partes, `conferir-narracao.mjs` (17/17 e 12/12 sem rajadas), `npm run build` e `npm run conferir` (0 erros). **Não conferido**: visualização e leitura em voz alta do modal no tablet de verdade. Gasto na API: US$ 0,00.

## 2026-12-27 — Viagem ao Centro da Terra: a Parte 3 inteira em rascunho
- Pedido do humano: a Parte 3, que termina a obra, numa noite autônoma, pela [receita](receitas/VIAGEM-NOITE-AUTONOMA.md), com API paga até US$ 5. Escaleta, equipe, diário e decisões: [caderno](cadernos/viagem-classico-parte-3.md).
- **O livro**: capa, capítulos 22 a 33, "O que é de verdade?", 53 gravuras em massinha e doze animações (a câmera que sobe pelos cogumelos, as agulhas da bússola, os seis monstros que viram dois, a bola de fogo, a contagem, o caminho que se desdobra no mapa).
- **Laboratório 9**, "Qual delas mente?", jogável e com voz (47 falas). Os laboratórios 7 e 8 estão em acabamento.

## 2026-12-27 — Viagem ao Centro da Terra: narração PT-BR e publicação das Partes 1 e 2 na estante principal
- Autorizado e aprovado pelo humano (API autorizada mesmo com o teto de dezembro estourado).
- **Narração gravada (PT-BR)**: todas as 17 páginas da Parte 1, todas as 12 páginas da Parte 2, a amostra (`amostra.mp3`) e todas as 59 palavras-chave (`palavras/`), usando `gemini-3.8-flash-tts` em Flex.
- **Elenco** (`viagem-ao-centro-da-terra/audio/narracao/elenco.json`): Axel (`pt-br-training-6`), Tio (`pt-br-concierge-3`), **Hans** (`pt-br-podcaster-5`, voz bem grave e encorpada, com estilo rouco e pausado, distinta das outras duas, conforme pedido do humano), Grauben (`pt-br-concierge-6`) e Professora (`pt-br-tutor-4`). Roteiros em `parte-1/roteiro.json` e `parte-2/roteiro.json`.
- **Qualidade e garantia contra cortes no fim**: `audio_gate.py --so-rajadas` limpou 1 rajada em `parte-1/p5.mp3`; `conferir-narracao.mjs --fim` confirmou **29/29 páginas inteiras (0 cortes no final)** e **0 rajadas**; `minutagem.py` gerou `minutagem.json` das duas partes com 95%–100% das palavras ouvidas (`páginas para ouvir: nenhuma`). `vozes.js` ligado para Partes 1 e 2 com minutagem.
- **Publicação na prateleira principal**: removido `rascunho: true` de `parte-1.html` (com link para a Parte 2 no fim) e `parte-2.html`; removidas as entradas de `assets/js/acervo.js` (mantendo a Parte 3 em rascunho); boxset de *Viagem ao Centro da Terra* destravado na prateleira 3 de `index.html` (com Partes 1 e 2 abertas, botão de download offline `vg-1`/`vg-2` via `tools/build-sw.mjs`, compartilhamento em `viagem-ao-centro-da-terra/index.html` e Parte 3 com cadeado "Em breve"); acervo atualizado em `sobre.html`, `assets/js/i18n-site.js` (4 idiomas) e `tools/enderecos-textos.mjs`; prévias de link (`compartilhar/viagem-ao-centro-da-terra-parte-1.jpg` e `parte-2.jpg`) e `npm run build` gerados.
- **Não conferido**: escuta humana da nova voz de Hans e das páginas com avisos leves do Whisper (ex.: pronúncia de "Saknussemm" e "toc, toc, toc" transcrito como "toque toque toque") e leitura no tablet de verdade.
- Gasto na API: **US$ 0,54** (US$ 0,5358 em 73 pedidos de voz Flex, registrado em `docs/narracao/gastos.csv`).

## 2026-12-27 — Viagem ao Centro da Terra: a receita da Parte 2, para encomendar a Parte 3
- O humano achou que a Parte 2 "ficou muito boa" e pediu a receita, para repetir o trabalho numa sessão nova. Está em [`receitas/VIAGEM-NOITE-AUTONOMA.md`](receitas/VIAGEM-NOITE-AUTONOMA.md): a frase da encomenda, a preparação, a equipe, a ordem, os briefings, os tropeços e o que é próprio da Parte 3.
- Os programas de apoio daquela noite, que só existiam na máquina da sessão, entraram em `tools/noite/`: ver e aceitar gravuras, fotografar o livro, testar a porta dos laboratórios, ouvir as falas, montar a página de notas e entregar.
- Conferido com a Parte 2: todos rodaram, menos a entrega, usada neste envio. Gasto na API: US$ 0,00.

## 2026-12-26 — Viagem ao Centro da Terra: a Parte 2 inteira em rascunho
- Pedido do humano: a Parte 2, da escaleta à narração das atividades, numa noite autônoma, com uma equipe mínima em paralelo. Equipe, decisões, diário e lições: [caderno](cadernos/viagem-classico-parte-2.md).
- **O livro**: capa, capítulos 14 a 21, 35 gravuras em massinha e seis animações (paredes que acendem, a câmera que sobe até as baleias, a luz que cresce, o olho que se abre).
- **Três laboratórios novos**, com arte e 143 falas gravadas: 4, "Está quente, está frio" (o calor passa de uma coisa para a outra); 5, "O bolo de pedra" (despejar camadas e cortar); 6, "A voz que viaja" (contar o eco e dobrar o cordão). Cada um com três degraus. Fichas em `tools/laboratorios/`.
- **Corrigido no laboratório 3**: duas falas regravadas em 2026-12-25 não tinham entrado na versão do site.
- Ferramentas: `tools/salvar.sh` guarda o andamento de cada agente; `npm run build:laboratorios -- <nome>` monta um jogo só.
- Conferido no navegador, em pé e deitado: todas as páginas, os momentos, as palavras tocáveis, a porta dos três laboratórios e as partidas inteiras por toques. As falas, com o Whisper local. **Não conferido**: tablet de verdade, a leitura em voz alta comandando as cenas, as vozes e os sons por ouvido humano, e nenhuma criança leu nem jogou. Gasto na API: US$ 2,31.

## 2026-12-26 — Teto da API de dezembro aumentado
- Decisão do humano: R$ 50 livres a contar de hoje, além do já gasto no mês. Registrado em `RETOMADA.md` §5. Gasto na API: US$ 0,00.

## 2026-12-25 — Viagem ao Centro da Terra: gravura do abrigo no capítulo 11
- Autorizada pelo humano. Terceiro momento da página 13 ("O abrigo"), que a leitura também aciona. O modelo pintou a cena sem a sombra do nariz; ela foi posta depois, de graça, com a mesma silhueta do laboratório 3 (`tools/arte/montar-gravura-abrigo.py`).
- Conferido no navegador, em pé e deitado: botão, palavra tocável e recomeçar. Não conferido: tablet. Gasto na API: US$ 0,02.

## 2026-12-25 — Viagem ao Centro da Terra: laboratório 3 com arte e vozes
- O humano testou no tablet e autorizou a arte e as vozes. O teatro de sombras ficou: o pano e o chão são pintados em massinha, as sombras saem do perfil dos bonecos, a do tio fala, e a mão de Hans pousa as pedrinhas. A página 14 ganhou gravura nova, dentro do abrigo.
- As 46 falas gravadas, com voz nova para Hans. Conferidas com o Whisper local: todas dizem o texto; duas foram regravadas.
- Conferido no navegador: a história em pé e deitado, a ajuda e os três jogos extras. **Não conferido**: as vozes por ouvido humano e a versão com arte no tablet. Os sons ainda são emprestados do laboratório 2.
- Gasto na API: US$ 0,20 (arte US$ 0,18; vozes US$ 0,02), do teto de US$ 1.

## 2026-12-25 — Viagem ao Centro da Terra: laboratório 3, o relógio de sombra, no rascunho
- O humano aprovou a ficha inteira, com até US$ 1 de API. Quatro agentes a revisaram (ciências, ensino, jogo e um crítico sem contexto); o que mudou está no [caderno](cadernos/viagem-classico-parte-1.md) §7.
- **O jogo** abre em `?page=14`: a criança leva a lanterna pelo cordão, marca as sombras da manhã, dá o palpite da tarde, aperta a roda até dois cruzamentos virarem um e muda o mês. Para jogar de novo: o par da tarde, as pedrinhas misturadas e o recado para outra pessoa. Código em `tools/laboratorios/sombra/`; a sombra sai da conta do sol no Sneffels (`sol.js`), testada no Node.
- **O livro**: frases novas no fim do 6, no 7, no fim do 11 e no começo do 12, e na página do laboratório. O abrigo de Hans passou do 12 para o 11.
- Conferido no navegador, em pé e deitado, só com toques: a história inteira com um palpite errado, os três jogos extras e tudo pela ajuda; e o jogo dentro do livro. **Não conferido**: tablet de verdade, e nenhuma criança jogou. Arte e sons são provisórios, e a voz é a do aparelho, até ele testar. Gasto na API: US$ 0,00.

## 2026-12-25 — Viagem ao Centro da Terra: ficha do laboratório 3, para o humano aprovar
- Ele achou o laboratório 1 bem encaixado na história e o 2 posto à força, e pediu o 3 "ainda melhor que o primeiro". A ficha de "O relógio de sombra" está no [caderno](cadernos/viagem-classico-parte-1.md) §7 e numa página de anotações privada: a cratera em miniatura, e o cordão que mostra que só a sombra mais curta aparece uma vez no dia.
- Propõe frases novas para os capítulos 11 e 12 e, para o laboratório 2 nascer da conversa, para o 6 e o 7. **Nenhuma entrou no livro**, e nada foi programado.
- Conferido: as medidas de sombra, por conta nossa; a página, em três tamanhos de tela. **Não conferido**: as páginas citadas na ficha foram vistas só no resumo da busca, e a equipe ainda não revisou. Gasto na API: US$ 0,00.

## 2026-12-25 — Viagem ao Centro da Terra: as 11 falas novas do laboratório 2 gravadas
- Autorizado pelo humano. As falas dos degraus, de girar uma caixa de cada vez e de inclinar o aparelho, com as mesmas vozes de Axel e do tio, num lote só. O laboratório 2 está todo gravado (59 falas).
- Conferidas com o Whisper local, sem rajadas de ruído. Em `separa`, `convite` e `qualCaixa`, a voz parece dizer "Começa", "Toca" e "inclina" em vez de "Comece", "Toque" e "incline"; em `semSensor`, "Não deu" soa como pergunta. O sentido não muda; não foram regravadas.
- Não conferido: de ouvido, pelo humano; o tablet. Gasto na API: US$ 0,0071.

## 2026-12-25 — Viagem ao Centro da Terra: laboratório 2 sem colisão, com degraus e inclinando o tablet
- Pedido do humano. **Corrigido**: ao girar, o canto da caixa entrava no prato e no papel; agora ela sobe o que o canto desce, e um teste mede isso em todos os ângulos.
- **Mais desafiador** (ideia dele: uma caixa de cada vez): a terceira caixa da história já é assim, e "Uma caixa mais difícil" abre quatro degraus, até "uma coisa ou duas?". Regras no [caderno](cadernos/viagem-classico-parte-1.md) §7.
- **Inclinar o aparelho** move a caixa (botão 📱), em `tools/laboratorios/nucleo/inclinar.js`, comum aos laboratórios.
- No primeiro engano, a mãozinha não entrega mais a resposta.
- Conferido no navegador, em pé e deitado: a partida inteira e os quatro degraus, com sensor simulado. **Não conferido**: tablet e giroscópio de verdade, a licença do iPad, e nenhuma criança jogou. As 11 falas novas saem na voz do aparelho até ele autorizar a gravação (~US$ 0,01). Gasto na API: US$ 0,00.

## 2026-12-25 — Viagem ao Centro da Terra: o laboratório 2 com voz gravada
- Pedido do humano. As 48 falas de "A caixa que não abre" gravadas com as mesmas vozes de Axel e do tio, e ligadas ao jogo. O 🔁 agora espera a gravação acabar.
- `gravar-falas.mjs` ganhou `--lote`: um pedido só, pelo mesmo preço, fora dos limites de 10 por minuto e 100 por dia.
- Conferidas com o Whisper local. A partida inteira passou, em pé e deitado.
- Não conferido: de ouvido, pelo humano; o tablet. Gasto na API: US$ 0,03 (narração de *Viagem*: US$ 0,09 do teto de US$ 0,50).

## 2026-12-25 — Viagem ao Centro da Terra: o laboratório 1 com voz gravada
- Vozes escolhidas pelo humano, de ouvido: **Axel** `pt-br-training-6` (que também vai narrar o livro) e o **tio** `pt-br-concierge-3`, "mais velha e mais grave", com humor (a mesma voz de Dom Quixote, com outro jeito). A primeira voz do tio, `pt-br-podcaster-1`, foi trocada a pedido dele.
- As 45 falas do laboratório 1 gravadas, por `tools/laboratorios/gravar-falas.mjs`. O jogo procura a gravação pelo texto: fala mudada volta à voz do aparelho até ser regravada, e o mesmo vale se o arquivo não tocar.
- Conferidas com o Whisper local: todas dizem o texto; a transcrição só tropeçou em interjeições e numa fala ("um monte pula no ímã"). A partida inteira passou, em pé e deitado.
- Não conferido: de ouvido, pelo humano; o tablet. Gasto na API: US$ 0,07 com as amostras (teto de US$ 0,50).

## 2026-12-25 — Viagem ao Centro da Terra: laboratório 1, pausa no fim de cada viagem
- Pedido do humano: ao terminar, a viagem não volta sozinha para a mesa; espera a criança repetir o experimento ou olhar o resultado. Agora ela mexe nos grãos, usa a lanterna e o ímã, e escolhe "De novo" ou "Guardar".
- Corrigido: desligar a voz durante a fala final podia travar a viagem. As falas não mudaram.
- Conferido no navegador, em pé e deitado, com uma viagem repetida; falta o tablet. Gasto na API: US$ 0,00.

## 2026-12-25 — Viagem ao Centro da Terra: laboratório 2, a caixa que não abre, no rascunho
- O humano disse sim às quatro decisões da ficha e pediu a equipe na revisão, uma experiência distinta do laboratório 1, educativa e divertida. Designer, ensino, ciências e um crítico de contexto limpo lapidaram a ficha; os três primeiros propuseram, separados, a **caixa gêmea**. O que mudou: [caderno](cadernos/viagem-classico-parte-1.md) §7.
- O jogo está em `?page=8` do rascunho: balançar duas caixas ligadas, comparar o papel que anota as batidas, puxar o cordão; a de Grauben não abre. Código em `tools/laboratorios/caixa/`; a física própria (`fisica.js`) dispensa o Rapier, e o jogo baixa bem menos que o primeiro.
- Conferido no navegador, em pé e deitado: a partida inteira com toques (`partida.cjs`), com um erro de propósito, e a física no Node. **Não conferido**: tablet de verdade, os sons por ouvido humano e nenhuma criança jogou.
- Gasto na API: US$ 0,46 (5 pinturas US$ 0,11; clipe de Axel US$ 0,35), do teto de US$ 0,70.

## 2026-12-25 — Viagem ao Centro da Terra: amostras de voz de Axel e do tio
- Pedido do humano: narrar pela API, começando pelos laboratórios, e ouvir amostras antes. Cinco vozes para Axel, que também narra o livro, e cinco para o tio, com falas do jogo e do livro, no artefato privado "Vozes de Axel e do tio". A escolha é dele.
- Issues #129 a #136 fechadas, com o sim dele.
- Não conferido: a naturalidade, que só o ouvido dele julga. Nada mudou no site. Gasto na API: US$ 0,02.

## 2026-12-25 — Viagem ao Centro da Terra: barra de carregamento e a ficha do laboratório 2
- O humano confirmou que a viagem do rio funciona. A pedido dele, a tela "Arrumando a mesa" ganhou uma barra de progresso: um tubo que se enche de areia conforme os bytes chegam, com aviso e "Tentar de novo" se faltar internet. O que se baixa na abertura está em `tools/laboratorios/areias/abertura.json`.
- Ficha do laboratório 2, "A caixa que não abre", no [caderno](cadernos/viagem-classico-parte-1.md) §7, à espera do sim dele numa página de anotações com uma amostra que já se inclina. Nada foi programado. `tools/anotacoes/gerar-ficha.mjs` monta a página a partir do caderno e serve aos próximos laboratórios.
- As narrações ficam com outra sessão. Onde estão as falas do laboratório 1: caderno §10.
- Não conferido: a barra no tablet. Gasto na API: US$ 0,00.

## 2026-12-25 — Viagem ao Centro da Terra: laboratório 1, a viagem do rio corrigida
- O humano jogou no tablet: "ficou ótimo", mas no rio o fundo sumia e a lupa parava de reagir. O primeiro arrasto gerava um número inválido na correnteza; no computador de teste a tela saía normal, e na placa de vídeo do tablet, preta.
- Corrigido. `partida.cjs` agora procura números inválidos no desenho depois de cada gesto, nas cinco viagens; reprovou a versão com defeito e aprovou a corrigida, em pé e deitado.
- Não conferido: o tablet dele. Gasto na API: US$ 0,00.

## 2026-12-25 — Viagem ao Centro da Terra: laboratório 1 pronto para o teste com a criança
- Decisões do humano: **combinar as técnicas** (cenário em tempo real, atuação do tio pelo Gemini Omni) e gastar **até US$ 1 por laboratório**. Pedido: o jogo pronto no rascunho, para jogar com o filho.
- As cinco viagens são pinturas vivas: a areia sobe a duna e pula da crista, anda aos pulos no deserto, o rio escorre e desvia das pedras, o vulcão fuma e solta lava. O tio explica e cava com movimento contínuo: um clipe de 5 s virou 48 quadros recortados, que o jogo comanda. As maquetes em 3D saíram.
- Som de ondas (CC0, [freesound 376796](https://freesound.org/s/376796/), amholma), provisório até ele ouvir. A partida inteira passou no navegador, em pé e deitado.
- Não conferido: tablet de verdade; nenhuma criança jogou. Faltam som de vento, voz gravada e a primeira abertura sem internet. Gasto na API: US$ 0,45 (pinturas US$ 0,10, vídeo US$ 0,35); **o laboratório 1 soma US$ 0,91**. Dezembro soma ~US$ 16,31.

## 2026-12-25 — Viagem ao Centro da Terra: laboratório 1, a pintura que se mexe
- Pedido do humano: gráficos melhores com o Nano Banana 3, mas **animados**. Ele autorizou as 7 imagens (até US$ 0,30) e um teste do Gemini Omni comparado com a alternativa sem ele.
- A praia agora é pintada e tem profundidade: a câmera anda dentro da ilustração, o mar responde ao dedo, coqueiros e nuvens são camadas soltas. O tio pintado virou **boneco de stop-motion** (cinco poses, quatro caras) e aparece em todas as cenas; o tio em 3D saiu. Como se faz: [receita da obra](receitas/VIAGEM-CLASSICO.md) §5.
- Omni (`tools/gerar-video.mjs`): um clipe de 4 s em 720p a partir da mesma cena. Fica fora do jogo; a comparação está no artefato privado "Praia viva: duas técnicas". A escolha é dele.
- Os outros quatro lugares seguem em maquete 3D, à espera do sim dele. Uma entrega de hoje foi para a `main` sem `RETOMADA.md` (a checagem do GitHub acusou por e-mail); corrigida em seguida.
- Não conferido: tablet de verdade (fluidez da pintura, inclinar para espiar). Gasto na API: US$ 0,46 (imagens US$ 0,18, vídeo US$ 0,28). Dezembro soma ~US$ 15,86.

## 2026-12-25 — Viagem ao Centro da Terra: laboratório 1, a assinatura de cada areia
- Pedido do humano: manter os grãos redondos, mas chamar um especialista em geologia para destacar outras características. O parecer, com fontes, está na [pesquisa](pesquisa/VIAGEM-AO-CENTRO-DA-TERRA.md) §11 e na ficha do [caderno](cadernos/viagem-classico-parte-1.md) §7.
- Na lupa: concha e espinho de ouriço na praia, grãos miúdos e iguais na duna, marcas de batida com ferrugem no deserto, mica e várias pedras no rio, furos de verdade no vulcão. No pote, de longe, as cores ficaram ainda mais próximas.
- Ferramenta nova: a **lanterna**, que faz a mica piscar e mostra quem tem brilho. Falas corrigidas (não eram "riscos", são batidas; quem gruda no ímã é a magnetita).
- Não conferido: tablet de verdade. Gasto na API: US$ 0,00.

## 2026-12-25 — Viagem ao Centro da Terra: laboratório 1, os potes que não abriam
- O humano jogou no Redmi Pad 2: 57 quadros por segundo, e gostou das viagens. Depois delas, tocar nos potes não fazia nada: a última viagem deixava o jogo marcado como resolvido. Corrigido.
- O defeito passou porque cada fase tinha sido testada em separado. Agora `tools/laboratorios/areias/partida.cjs` joga a partida inteira, em sequência, só com toques; passou em pé e deitado.
- Com os botões do livro escondidos, o jogo se afasta das alças e das setas. A nitidez volta a subir quando o tablet tem folga (antes, o engasgo da abertura a rebaixava para sempre).
- Não conferido: a nitidez nova no tablet dele. Gasto na API: US$ 0,00.

## 2026-12-25 — Viagem ao Centro da Terra: o primeiro laboratório, em teste
- Pedido do humano: laboratórios como jogos de verdade, com física e gráficos bonitos, em vez de páginas do livro. Ele aprovou testar **Three.js com Rapier** e pediu três coisas: abrir dentro da moldura do livro, areias que não se distingam pela cor e, antes, o tio colhendo e explicando cada amostra.
- "A mesa das areias" está no rascunho da Parte 1 (`?page=3`, botão "Entrar no laboratório"): cinco viagens, as etiquetas que voaram e a areia do livro. Ficha e o que observar no teste: [caderno](cadernos/viagem-classico-parte-1.md) §7.
- Código em `tools/laboratorios/`, montado por `npm run build:laboratorios`; `npm run testar:laboratorios` confere no Node se a física conta a ciência certa. Nada mudou em `assets/js/livro.js` nem no texto dos capítulos.
- A ilustração da página 🔬 agora é uma imagem do próprio jogo; a antiga foi para `viagem-ao-centro-da-terra/imagens/acervo/`.
- Conferido no navegador, em retrato e paisagem, com toques do começo ao fim. **Não conferido**: tablet de verdade (fluidez, voz, som) e nenhuma criança jogou. Faltam sons de onda e de vento, voz gravada e abrir sem internet antes da primeira visita. Gasto na API: US$ 0,00.

## 2026-12-25 — Viagem ao Centro da Terra: divisão do trabalho entre duas sessões
- Pedido do humano: os laboratórios serão planejados em outra sessão, em paralelo com o texto. Quem cuida de quê, o que o texto não pode perder e como entregar: [caderno](cadernos/viagem-classico-parte-1.md) §10.
- Nada mudou no site. Gasto na API: US$ 0,00.

## 2026-12-25 — Viagem ao Centro da Terra: o texto da Parte 1 reescrito a partir da leitura do autor
- O humano leu a capa e o capítulo 1, deixou oito Issues (#129 a #136) e pediu a revisão do livro todo com base nelas. A maior: "parece um resumo para quem já leu o texto completo"; qualidade literária vale mais que concisão.
- Os treze capítulos foram reescritos, com o motivo de cada gesto e a preparação de cada piada, e dobraram de tamanho (~450 palavras). "Meu tio" no lugar de "o tio", QUENTE e FRIO, geólogo explicado, Islândia perto do Polo Norte. Nenhum acontecimento da escaleta mudou. Quadro no [caderno](cadernos/viagem-classico-parte-1.md) §9; regras novas na [receita da obra](receitas/VIAGEM-CLASSICO.md) §6 e na [geral](RECEITA-CLASSICO-VIVO.md) §6.1.
- Gravura do capítulo 1 refeita: Axel de pijama no domingo. Um leitor sem contexto leu a versão nova e apontou furos de lógica, já corrigidos.
- Não conferido: tablet de verdade; nenhuma criança leu. As Issues seguem abertas até o sim do humano. Gasto na API: US$ 0,02 (Parte 1: US$ 1,51 do teto de US$ 2).

## 2026-12-25 — Viagem ao Centro da Terra: a noite autônoma da Parte 1 
- Pedido do humano: uma sessão trabalha sozinha durante a noite e entrega o rascunho completo da Parte 1, com texto e ilustração em massinha.
- O rascunho está completo em `viagem-ao-centro-da-terra/parte-1.html`: capa, 13 capítulos e três páginas de laboratório, com texto, ilustração, letras em HTML e três animações. Diário e decisões no [caderno](cadernos/viagem-classico-parte-1.md) §6.
- Equipe: escritora e poeta em conversas únicas, críticos de Verne e ciência, de proteção e de arte, e um leitor sem contexto. Nenhum veto no texto nem nas imagens.
- O gerador `tools/anotacoes/gerar-texto.mjs` monta a página em que o humano anota ao lado de cada parágrafo e gravura.
- Uma entrega da noite foi para a `main` sem o registro (a checagem do GitHub acusou); corrigida no envio seguinte.
- Não conferido: tablet de verdade, a voz de um aparelho de verdade (só simulada) e nenhuma criança leu. Gasto na API: US$ 1,49: 54 imagens geradas, 34 no livro (teto: US$ 2). Dezembro soma ~US$ 15,40.

## 2026-12-25 — Viagem ao Centro da Terra: provas de estilo e o plano da noite autônoma
- Nove provas no Nano Banana 3, as mesmas três cenas em xilogravura, giz e massinha, em `viagem-ao-centro-da-terra/biblioteca/referencias/provas-de-estilo/` (só referência, fora do livro). O humano autorizou na sessão, mesmo com o teto de dezembro passado, e **escolheu a massinha**.
- Outras decisões dele: um poeta na equipe da noite, no lugar do crítico que o imitaria; teto de US$ 2; laboratórios depois; Axel e o tio são pardos na ilustração.
- A pedido dele, os três laboratórios da Parte 1 ganharam conceito e página no livro (caderno §7); os jogos vêm depois. A caixa de Grauben, que liga o 6 ao 7, é nova.
- [Caderno](cadernos/viagem-classico-parte-1.md) §6: o roteiro de uma sessão que trabalha sozinha à noite e entrega de manhã o rascunho ilustrado, com equipe, etapas, arte, limites e como retomar.
- Não conferido: a noite ainda não rodou. Gasto na API: US$ 0,24 (previsto: US$ 0,17). Dezembro soma ~US$ 13,90.

## 2026-12-25 — Viagem ao Centro da Terra: escaleta aprovada, pronta para o texto
- O humano aprovou a escaleta da Parte 1 e as três decisões ("Sim para tudo. Aprovado."). O [plano](PLANO-VIAGEM-CLASSICO.md) foi atualizado: 31 capítulos (13 + 8 + 10), com as Partes 2 e 3 renumeradas.
- O [caderno](cadernos/viagem-classico-parte-1.md) §3 diz como escrever: leituras, passos, a voz de Axel e os cuidados. Começa pelo capítulo 1, que ele lê antes dos outros.
- Estilo de arte: três propostas numa página de anotações, com esboços em código. Espera a escolha dele.
- Não conferido: nenhuma arte de verdade foi gerada. Nada mudou no site. Gasto na API: US$ 0,00.

## 2026-12-25 — Viagem ao Centro da Terra: escaleta da Parte 1, versão 2
- O humano deixou seis notas na página de anotações. Resposta a cada uma, e a escaleta reescrita, no [caderno](cadernos/viagem-classico-parte-1.md) §1: a fome sem contradição, a relação de Axel e do tio, a discussão do calor em três capítulos, um capítulo para o nome na pedra e outro humor na torre.
- De 8 para **13 capítulos** (proposta; espera o sim dele). O gerador da página aceita versões: as notas de cada uma ficam guardadas em separado.
- Não conferido: nenhuma criança leu. Nada mudou no site. Gasto na API: US$ 0,00.

## 2026-12-25 — Página de anotações: o novo jeito de o humano revisar
- Decisão do humano: em vez de um `.md`, ele recebe um artefato em que anota ao lado de cada trecho, e isso é padrão do projeto ([receita geral](RECEITA-CLASSICO-VIVO.md) §7.4; citado no `AGENTS.md` §0.4 e no `CLAUDE.md`).
- A primeira é a da escaleta da Parte 1 de *Viagem*. O gerador e o modelo ficam em `tools/anotacoes/`.
- Testado no Chromium com um banco de teste, em três tamanhos: salvar, recarregar no meio do salvamento e abrir em outro aparelho. Não conferido: o tablet de verdade e a gravação dentro do claude.ai. Nada mudou no site. Gasto na API: US$ 0,00.

## 2026-12-24 — Viagem ao Centro da Terra: a escaleta da Parte 1
- Os 8 capítulos da Parte 1, só com o que acontece, no [caderno](cadernos/viagem-classico-parte-1.md) §1, por uma equipe de cinco agentes: Verne, dramaturga, proteção, ciência e um leitor de fora. Espera o sim do humano; o texto do livro não foi começado.
- O bilhete está resolvido: SIGA A SOMBRA ATÉ O CENTRO DA TERRA. EU FUI. Lê-se de trás para a frente e pelo avesso, contra a luz.
- Fatos novos na [pesquisa](pesquisa/VIAGEM-AO-CENTRO-DA-TERRA.md) §11 (sombra, noite clara, bússola na Islândia, fumaça de vulcão). O plano só muda depois do sim (caderno §2).
- Não conferido: nenhuma criança leu; parte das fontes foi vista só no resultado da busca. Nada mudou no site. Gasto na API: US$ 0,00.

## 2026-12-24 — Viagem ao Centro da Terra: o enredo inteiro, por uma equipe
- Pedido do humano: o enredo completo antes de qualquer escaleta, escrito por vários especialistas de forma adversarial e colaborativa.
- Três agentes (Verne; diversidade e proteção; beleza literária) propuseram, criticaram-se e assinaram; um quarto leu sem contexto. Resultado: 26 capítulos em três partes ([plano](PLANO-VIAGEM-CLASSICO.md) §3), que substituem o mapa anterior, e o [romance capítulo a capítulo](pesquisa/VIAGEM-CLASSICO-ORIGINAL.md).
- Decisão do humano depois de ler: a **explosão volta** no capítulo 23, feita por Hans, com Axel longe (a equipe a tinha trocado por uma corda).
- A escaleta da Parte 1 fica para uma sessão nova; [caderno](cadernos/viagem-classico-parte-1.md) aberto com a equipe e os pontos a resolver, e o [trabalho da equipe](arquivo/viagem-enredo-equipe-2026-12-24.md) guardado.
- Ressalva: o agente de Verne abriu sem querer o mapa anterior. Nada mudou no site. Gasto na API: US$ 0,00.

## 2026-12-24 — Viagem ao Centro da Terra: época solta e laboratórios
- Decisões do humano: a obra não fica presa em 1863 nem em hoje, e não ensina ciência ultrapassada; **capítulos de texto separados de capítulos de atividade**, que viram minijogos imersivos. A história leva ao jogo, e o jogo devolve à história.
- [Receita da obra](receitas/VIAGEM-CLASSICO.md) reescrita e [mapa](PLANO-VIAGEM-CLASSICO.md) refeito, com nove laboratórios propostos. As notas "Hoje a gente sabe" saíram.
- Decisão dele, no mesmo dia: **manter o mistério da obra original** (dá para chegar ao centro? é quente ou não?), sem entregar a resposta, porque a criança ainda não a sabe.
- Decisão dele: os laboratórios ficam como **marcadores de lugar**. Com o texto pronto, uma equipe de agentes (ciência, ensino para a idade, design de jogos e crítica) pesquisa e desenha um por vez.
- Nada mudou no site nem no motor. Não conferido: nenhum jogo foi testado com criança. Gasto: US$ 0,00.

## 2026-12-24 — Viagem ao Centro da Terra: a ciência no centro
- Decisões do humano: três partes; Axel narra; **foco em ciências da Terra e matemática, não em alfabetização**, com a ficção científica dura de Verne trazida para hoje.
- Nova [receita da obra](receitas/VIAGEM-CLASSICO.md) (o pacto da ciência, o caderno de Axel, o crivo das atividades, a BNCC) e mapa refeito com a ciência de cada capítulo ([plano](PLANO-VIAGEM-CLASSICO.md) §5).
- `AGENTS.md` e a receita geral passam a prever obra com outro foco. Nada mudou no site.
- Não conferido: o texto oficial da BNCC (usado um site de terceiros) e a direção da sombra ao meio-dia no Brasil. Gasto: US$ 0,00.

## 2026-12-24 — Viagem ao Centro da Terra: primeiro o clássico
- Decisão do humano: adaptar antes o clássico de Verne, na obra mais curta da coleção; a transposição vira *Uma Nova Viagem ao Centro da Terra* (título provisório) e fica pausada, com aviso nos três documentos dela.
- Mapa proposto em [`PLANO-VIAGEM-CLASSICO.md`](PLANO-VIAGEM-CLASSICO.md): três partes, 27 capítulos, ~30 páginas. Fontes no §11 da [pesquisa](pesquisa/VIAGEM-AO-CENTRO-DA-TERRA.md).
- Nada mudou no site. Não conferido: se o pico Scartaris existe e se um raio inverte uma bússola. Gasto: US$ 0,00.

## 2026-12-23 — Robin Hood: sons escolhidos pelo humano
- Das 23 cenas com som sintetizado, 14 passaram a tocar áudio real CC0, 8 ficaram como estavam por escolha dele e 1 (acorde da Parte 4) espera nova escolha. Lista: [`estudos/SONS-ROBIN-HOOD.md`](estudos/SONS-ROBIN-HOOD.md).
- `livro.js` ganhou `tocarEfeitoGravado` e `prepararEfeitos`. Saiu a reserva sintetizada do sapo da Parte 5.
- Os três anéis da corneta (Parte 3) agora saem a cada 0,8 s, junto dos sopros.
- Conferido no navegador, em português e inglês: cada palavra dispara o som certo. Não conferido: volume junto da narração e num tablet. Gasto: US$ 0,00.

## 2026-12-23 — Robin Hood: página para escolher os sons reais
- Pedido do humano. Página privada com 23 momentos das Partes 2 a 5 e três sons CC0 para cada um, ao lado do som atual (pedido dele, para comparar); lista em [`estudos/SONS-ROBIN-HOOD.md`](estudos/SONS-ROBIN-HOOD.md).
- Nada mudou no livro: os sons entram depois da escolha. Ninguém escutou os candidatos ainda. Gasto: US$ 0,00.

## 2026-12-23 — Robin Hood: narração, duas gravuras e inglês conferido
- Pedido do humano: deixar *Robin Hood* redondo antes da próxima obra. Ele autorizou a API e passar do teto de dezembro em até US$ 0,30.
- **Narração** (Issues #75, #76, #79, #100, #126, #128): regravadas a Parte 1 `p1`, `p4` e `p7`, que perdiam as últimas palavras, e a Parte 3 `p16`, que dizia o texto antigo.
- **Arte**: o Xerife ficou magro na Parte 1 `p3` (#127); as luvas do guarda da Parte 6 `p7` diminuíram (#123), coladas a partir de um recorte ampliado, porque a edição da cena inteira não mudou nada.
- **Inglês**: as 92 páginas abriram sem erro em retrato e paisagem, e as 24 atividades se completam. Corrigido o crédito do autor, que aparecia em português no cabeçalho (`livro.js`, `tools/traducoes.mjs`, traduções).
- **Não conferido**: a naturalidade e as vozes da narração nova (só o Whisper ouviu) e as canções inglesas tocando. Os sons sintetizados das Partes 2 a 5 continuam (M-17). As Issues seguem abertas até o sim do humano.
- **Gasto**: US$ 0,18 (voz US$ 0,09; imagens US$ 0,09). Cerca de US$ 0,03 da voz foi repetição evitável: `--forcar` com `--lote` muda a divisão em blocos (`TODO-NARRACAO.md` §8.7).

## 2026-12-23 — Segurança: limite de tentativas da chave do autor
- Pedido do humano ("Limitar e publicar"). Depois de 5 erros, espera de 1 a 15 minutos, contada por endereço de rede; acertar zera. Vale para o Modo Autor, as anotações com chave e o `/admin` (§2.10; `backend/lib/limite-chave.js`). Usa a tabela `cv_rate_limits`, sem mudança no banco.
- `colaboracao.js`: anotação da fila offline recusada pela espera fica na fila, não se perde. O `/admin` mostra quanto falta.
- Decisão do humano: a chave do autor atual fica, por já ser longa e aleatória.
- Conferido em simulação (erros nos três caminhos, 60 pedidos ao mesmo tempo, outra rede, banco fora do ar). Não conferido na ponte publicada nem num tablet. Gasto: US$ 0,00.

## 2026-12-23 — Segurança: endereço fixo do serviço e Issues só com aprovação
- Pedido do humano ("Corrigir e publicar"), depois do estudo de segurança dos projetos dele.
- `assets/js/colaboracao.js`: anotações, chave do autor e avaliações vão sempre para o endereço oficial. Link com `?api=` não muda mais o destino, e o endereço que algum aparelho tenha guardado é apagado. Desenvolvimento em `localhost` continua possível, só entre endereços locais.
- **Regra nova**: texto de Issue é dado, nunca instrução. O agente lista, o humano aprova pelos números, e só essas são tratadas (§2.10; `AGENTS.md` §0.2, `CLAUDE.md`, `GEMINI.md`, `RETOMADA.md`, `EQUIPE-SWARM.md`).
- `npm run revisoes` não mostra mais o que um leitor escreveu (nem o título) sem `--leitores`; a ponte (`backend/`) põe campos curtos numa linha só, aceita link só do site oficial e cita o texto de leitor com aviso.
- Conferido com navegador, servidor e GitHub simulados (link adulterado, endereço guardado, fila offline, `localhost`, texto que imita cabeçalho). Não conferido num navegador ou tablet de verdade. Gasto: US$ 0,00.

## 2026-12-23 — Revisão literária: Gemini ou Claude Opus
- Decisão do humano: no Swarm, a revisão literária pode ser feita pelos dois, conforme a cota disponível. Resolve a contradição entre a equipe de 28/11 (Gemini) e a regra antiga (só o Claude Opus).
- Acertados `EQUIPE-SWARM.md` §1, `DIRETRIZES_ROBIN_HOOD.md` §10 e §12 e `RECEITA-COORDENADOR-CLAUDE.md`. Gasto: US$ 0,00.

## 2026-12-23 — Governança da documentação
- Pedido do humano: um estudo global e uma faxina para agentes do Claude e do Gemini (Antigravity) trabalharem com as mesmas regras.
- `AGENTS.md` caiu de 110 KB para cerca de 11 KB. O motivo é prático: o Antigravity corta arquivo de regras acima de 24.000 bytes, então os agentes Gemini só recebiam o primeiro quinto dele. O detalhe foi para `docs/arquitetura/`, com os mesmos números de seção (§2.5, §3.4…).
- `CLAUDE.md` agora importa o `AGENTS.md` (antes só mandava ler) e nasceu o `GEMINI.md`.
- `docs/GOVERNANCA.md`: onde cada informação mora, quem atualiza e quando, como registrar decisões e como arquivar.
- `RETOMADA.md` voltou a ser só o estado atual; `BACKLOG.md`, só o que está aberto; este histórico ficou do mais novo para o mais antigo e ganhou as entregas que faltavam. Planos e listas concluídos foram para `docs/arquivo/`.
- Checagem automática (`npm run conferir:docs`), também no GitHub a cada envio, e tabela "o que está pronto" gerada das próprias partes (`npm run situacao`).
- Nada mudou nos livros nem no site. Gasto: US$ 0,00.

## 2026-12-22 — Contador: leituras sem internet, instalações e avanço nos livros
- `assets/js/contador.js` refeito (510a530): fila offline com envio quando a conexão volta, evento "Instalou o site" e eventos "começou", "metade" e "fim" de cada parte, por idioma. Bloqueador de anúncios é respeitado. Aviso aos pais atualizado nos 4 idiomas. O que cada número quer dizer: `AGENTS.md` §2.12.
- Conferido num Chromium com site e contador simulados. Não conferido: painel real, instalação num tablet de verdade e Safari. Gasto: US$ 0,00.
- Antes, no mesmo dia: o "Continuar lendo" da estante em inglês voltou a abrir o livro em inglês (49b5c7f).

## 2026-12-22 — Site preparado para o Google e endereços próprios em inglês
- `sitemap.xml` completo (32 páginas; antes, 9), gerado com `lastmod` verdadeiro; título, descrição, `canonical`, `hreflang` e prévia de link em cada parte; `noindex` nos rascunhos, na Parte 4 antiga e no painel de moderação.
- Inglês com endereço próprio: `parte-N.en.html`, `index.en.html`, `sobre.en.html`, gerados no build a partir das páginas em português e das traduções que já existem. Endereços antigos e leitura offline seguem iguais. Regras e porquês: `AGENTS.md` §2.11.

## 2026-12-22 — *Robin Hood* narrado em inglês (Livros 2 a 6)
- Autorizada pelo humano. Um livro por vez, no padrão do Livro 1: páginas inteiras, palavras-chave e falas das atividades (27d50da a 8369a70). A saga inteira tem narração britânica, com `minutagem` nas 6 partes. Gasto: US$ 1,23, em lote.
- Conferência nova sem Whisper: `tools/alinhar.py` e `--alinhador sphinx` (`TODO-NARRACAO.md` §13). Com ela, o Livro 1 teve as marcas das frases e três títulos cortados corrigidos, sem regravar.
- Não conferido de ouvido: pontos de escuta em `narracao/qa-robin-hood-en.md`.

## 2026-12-22 — Canções de *Robin Hood* em inglês
- Letras aprovadas pelo humano (com a troca no refrão de *The Golden Arrow*) e **uma tomada de cada** no Lyria, como ele pediu: *The Green Band Song*, *The Golden Arrow*, a Rainha a capela, *Hope Is a Doing Word*, *The Harmonica Blues* e *When We Share, It Multiplies* (494fc61). Gasto: US$ 0,44.
- As páginas em inglês tocam a gravação inglesa com os versos ingleses; o português não mudou. Situação em `traducao/robin-hood-en/CANCOES.md`.
- Não conferido de ouvido nem no navegador. Ponto de dúvida: a última estrofe de *When We Share* (P6 p15), que parece encurtada.

## 2026-12-22 — *Robin Hood* em inglês: Livros 4, 5 e 6
- Texto publicado: *Cauã's Song* (5cb7ca6, 18 páginas), *The Power of the Song* (da695c5, 13) e *The Hooded Guest and the New Laws* (17f468b, 16). A saga inteira está em inglês britânico. Decisões de cada página nos murais de `traducao/robin-hood-en/parte-N/`.
- Motor (4e0ff2c): o cartão traduzido herda do original os campos que não são texto; antes, a flecha da Parte 2 em inglês não voava ao tocar os cartões.
- O exportador passou a pegar legendas em lista, falas de `api.falar` e selos dos controladores. Não conferido no navegador. Gasto: US$ 0,00.

## 2026-12-17 — *Robin Hood* em inglês: equipe de tradução e Livros 1, 2 e 3
- A pedido do humano, uma equipe de especialistas, capítulo a capítulo, um livro por tarefa: `EQUIPE-TRADUCAO-INGLES.md`, glossário único e `tools/traducao-capitulos.mjs` (197c487).
- Livro 1 (ecdd045), Livro 2 (c8b047c) e Livro 3 (f8cc5d6) publicados. O dicionário de textos passou a ser um só por parte, e o `completar` encolhe palavras longas no celular em pé.
- Narração inglesa do Livro 1 (4761a06), autorizada para ele ouvir antes das outras: US$ 0,16.

## 2026-12-16 — *Robin Hood* Parte 6: revisões do autor `#121`, `#122`, `#124` e `#125`
- `#121` e `#122`: págs. 1 e 6 regravadas sem corte no final (4057d4b). Gasto: US$ 0,02.
- `#124`: a música das págs. 15 e 16 baixa quando a narração fala e sobe entre os parágrafos (71985b8, 2af1725, 688c98c).
- `#125`: sanfoneiro no palco e pares dançando forró nas págs. 15 e 16 (18123a1, 500fab5); roda de ciranda maior (6a472c6).
- Ficou aberta a `#123` (mão do guarda na pág. 8), ver `BACKLOG.md`.

## 2026-12-15 — *Robin Hood* Parte 6 narrada e publicada: a saga completa em português
- 16 páginas, 35 palavras-chave novas e 44 falas gravadas, com minutagem; capa na estante, offline e ponte da Parte 5 (afa6ef3). Gasto da narração: US$ 0,26.
- Perspectiva do rei calibrada na pág. 4 (4da58a5). Botão de compartilhar por obra, com prévia de link (308920c).
- Experimentos de baião para o hino: 7 tomadas, US$ 0,56 (642d8e3); três finalistas em `narracao/experimentos-baiao-quem-divide.md`. O livro ficou com a gravação já escolhida.

## 2026-12-15 — Robin Hood Parte 6: todas as panorâmicas animadas concluídas (Caps. 72, 75–76, 83, 85–86) + hino *Quem Divide, Multiplica* com slides da saga
- **Panorâmicas animadas 100% concluídas (`docs/arquivo/PLANO-PANORAMICAS-ROBIN-HOOD-PARTE-6.md`)**: aplicados, calibrados e validados no Playwright (paisagem `1280×800`, retrato `800×1280` e `prefers-reduced-motion`, **0 erros no console**) todos os 5 passos em `robin-hood/parte-6.html` (`rascunho: true`, zero alteração em campos `texto`): Cap. 72 (reaproveitando panorâmica da P5), Caps. 75–76 (subida do rei + trio travado `p5-pano-antes/capuz/pano`), Cap. 83 (mutirão + João na ponte + revelação por 5 círculos em `p12-pano-antes/pano`) e Caps. 85–86 (Grande Festa `p14-pano`/`p15-pano` + 5 sprites animados: ex-Rei, Barão, Xerife, guardas e ciranda). Corrigido bug de `source-in` em panorâmicas 2 pedaços em `motor.js`. Gasto total de arte (Nano Banana 3 Batch autorizado): **US$ 1,6992** (`docs/arte/gastos.csv`).
- **Hino *Quem Divide, Multiplica* integrado (Caps. 85–86)**: ficha musical, 10 tomadas geradas no `lyria-3.5` (painel de audição comparativo, gasto total **US$ 0,80** em `docs/narracao/gastos.csv`); integradas `quem-divide-p14.mp3` (Tomada 2 instrumental nordestina) em `extraAbaixo` da pág. 14 e `quem-divide-p15.mp3` (Aberto 3 — Baião festivo) na pág. 15 com sing-along calibrado no Whisper e alternância em *cross-fade* (`0,6 s`) no `<canvas>` entre a Grande Festa panorâmica animada (refrões + confetes) e **9 slides reais das Partes 1–5** com *Ken Burns* suave nas estrofes de história.

## 2026-12-15 — *Robin Hood* Parte 6: refino do texto, letra do hino e plano das panorâmicas
- Refino literário autônomo dos Caps. 72 a 86, sem mudar enredo nem arte (1910b55). O que entrou e o que ficou de fora está no fim do caderno da parte.
- Letra e arranjo de *Quem Divide, Multiplica* aprovados pelo humano (9da3e18), no caderno da parte §1.4.
- Plano executivo das panorâmicas (50d37d3), hoje em `arquivo/PLANO-PANORAMICAS-ROBIN-HOOD-PARTE-6.md`. Gasto: US$ 0,00.

## 2026-12-14 — Robin Hood Parte 6: resolução das issues `#107`–`#120`, revisão das págs. 10–15, novas animações Nano Banana 3 e regra de áudios reais CC0
- **Regra permanente contra sons robóticos em animações**: proibida a síntese sonora (`createOscillator`) para efeitos de animação em `AGENTS.md` (§2.1), `docs/RECEITA-CLASSICO-VIVO.md` (§6.2 e §8), `docs/DIRETRIZES_ROBIN_HOOD.md` (§11.1) e `docs/EQUIPE-SWARM.md` (§3); efeitos devem ser MP3 reais CC0/domínio público em `<livro>/audio/efeitos/`.
- **Limpeza e novas animações em `robin-hood/parte-6.html` (`rascunho: true`)**: removidos todos os overlays SVG estáticos (`c-*`), classes `.rh6-fx-*` e osciladores; criados controladores `RH6` (`P3`, `P5`, `P6`, `P7`, `P8` com queixo do Xerife calibrado, `P9`, `P10`, `P11` lupa em `<canvas>`, `P12` mutirão em `<canvas>`, `P13` 5 etapas + hotspot `LIVRO`, `P14` 3 quadros em `<canvas>` + bolhas, `P15` 2 quadros em `<canvas>` + passarinhos) sincronizados com **19 MP3s reais CC0** do Freesound em `robin-hood/audio/efeitos/`.
- **Issues `#107`–`#120` e revisão págs. 10–15**: corrigidos textos, falas e coerência visual (20 gravuras Nano Banana 3 `.webp`: 9 gratuitas no Antigravity + 11 via Batch API autorizada = **US$ 0,3067** em `docs/arte/gastos.csv`). Validado com `npm run build`, `conferir:traducoes`, `conferir:desafios` e Playwright (1280×800 e 800×1280, 0 erros).

## 2026-12-14 — *Robin Hood* Parte 6 ilustrada e animada em rascunho
- 31 ilustrações, 48 pontos de toque e animações (94541e5), sobre o texto e as 4 atividades de 13/12 (7545219) e a escaleta aprovada pelo humano no mesmo dia (18b19d7). Gasto da arte: US$ 0,76.

## 2026-12-13 — Adoção do Nano Banana 3 como modelo padrão + cena panorâmica e sapo animado no Cap. 60 (Robin Hood Parte 5)
- **Nano Banana 3 (`gemini-nano-banana-3`) como padrão do projeto**: cadastrado em `tools/gerar-imagens.mjs` (padrão, ~US$ 0,017/img no Batch 1K — metade do custo do antigo Nano Banana 2) e documentados todos os ganhos, técnicas e cuidados em `docs/ARTE-PELA-API.md` (§1, §4.4, §6), `AGENTS.md`, `docs/RECEITA-CLASSICO-VIVO.md`, `docs/DIRETRIZES_ROBIN_HOOD.md`, `docs/EQUIPE-SWARM.md`, `tools/recortar-camada.py`, `sobre.html` e `assets/js/i18n-site.js` (edição cirúrgica por objeto, sprites multi-quadro alinhados com recorte por caixa unificada, transparência RGBA / decomposição em camadas na API vs. `#FF00FF` no Antigravity `.jpg`, ponte de inpainting para panorâmicas sem emenda no Antigravity e reforço de textura artesanal).
- **Robin Hood Parte 5 — Cap. 60 (*Pegadas de Trás para a Frente*, `robin-hood/parte-5.html`)**: cena totalmente refeita em **panorâmica contínua `2408×756` (`p1-pano.webp`)** com Lady Mariana fugindo pelas pedras à esquerda e pegadas de bota apontando todas na direção oposta até o brejo à direita, onde Gisberto (de costas para o rio) ilumina um **sapo gordo animado em 3 quadros alinhados** (`p1-sapo-repouso/meio/coachando.webp`) com morfismo contínuo sincronizado ao **coacho real CC0** (`robin-hood/audio/efeitos/p1-sapo-croac.mp3`, Freesound `egomassive`, 10 KB, tocando 2×, com reserva Web Audio), controles fora da gravura, marcadores `▶` (`Seguiu` e `croac`) e hotspots dinâmicos. `tools/build-sw.mjs` atualizado para incluir `audio/efeitos/*.mp3` no service worker e no pacote offline.
- **Robin Hood Parte 5 — Cap. 63 (*O Reino Vai Ficando Verde*, `robin-hood/parte-5.html`)**: antigo mapa SVG substituído por **maquete topográfica 3D em papel recortado** em `<canvas>` único (`p4-mapa-antes.webp` → `p4-mapa-verde.webp`, par travado pixel a pixel com desvio `0,63/255`, campo já verde desde o início e panos/toldos/bandeirinhas verdes brotando nas 4 vilas + espantalho + roda d'água com som *chuá, chuá*), sincronizada à **marcha sequencial de ~84 aldeões saltitantes** que chegam fisicamente em cada vila antes de novos moradores vestirem verde e sobem as curvas da colina diminuindo em perspectiva até formar multidão diante do portão do palácio. Contemplação livre + botões *Voltar para a estrada* e *Ver de novo*. **Gasto total: US$ 0,00.**

## 2026-12-06 — (noite) Robin Hood Parte 5 (*A Força da Canção*): narração PT-BR gravada e publicação na estante principal
- **Narração PT-BR (`gemini-3.8-flash-tts` Flex, API autorizada)**: 9 novas vozes adicionadas ao `robin-hood/audio/narracao/elenco.json`, `parte-5/roteiro.json` validado 100%, **13/13 páginas inteiras**, **37/37 palavras-chave**, **49/49 falas de atividade**, `minutagem.json` palavra a palavra (98%–100% ouvidas), 0 rajadas e 13/13 fins inteiros (`docs/narracao/qa-robin-hood-parte-5.md`). Gasto: **US$ 0,2053** (`docs/narracao/gastos.csv`).
- **Publicação na estante principal**: removido `rascunho: true` de `robin-hood/parte-5.html` e a entrada em `assets/js/acervo.js`, liberada capa fixa da Parte 5 em `index.html` (`Partes 1 a 5 · Disponíveis`, Parte 6 com cadeado), ligada ponte P4 → P5 (`robin-hood/parte-4.html`), descrição em `sobre.html` e `assets/js/i18n-site.js` (pt/en/fr/es), `vozes.js` (`partes: [1..5]`, `minutagem: [2..5]`) e pacote offline `rh-5` com *O Blues da Gaita* e *Esperançar* Parte 2 via `npm run build`.

## 2026-12-06 — (final da tarde) Robin Hood Parte 5 (*A Força da Canção*): revisões `#101–#106`, *O Blues da Gaita*, motor `separar`, 29 artes Estilo C e animações em rascunho na `main`
- **Revisões do autor (`#101–#106`)**: reescrito Cap. 64 pelo `@revisor-literario` (5 parágrafos sobre responsabilidade diante de ordens injustas), retirado comando de atividade do texto do Cap. 62, explicadas testemunhas no Cap. 65, aberto o blues improvisado no Cap. 66, removida a culpa do mordomo no Cap. 67 com foco na perda de apoio/moral do Xerife (+ continuidade Cap. 68) e ajustado o Cap. 70 ("ninguém ia querendo violência, mas apenas serem ouvidos e respeitados").
- **Música**: produzida a faixa bônus *O Blues da Gaita* (Cap. 66, Issue `#104`, 5 tomadas no `lyria-3.5` = US$ 0,40 em `docs/narracao/gastos.csv`, **Tomada 3 escolhida pelo autor e seu filho**, integrada com `extraAbaixo` e minutagem Whisper GPU, com Bastião acompanhando no violãozinho no texto e em `p7-real.webp`) e conferida a minutagem de `esperancar-p5.mp3` (Cap. 71).
- **Engenharia**: implementado o tipo novo `separar` (`assets/js/texto.js`, `assets/js/livro.js`, `assets/css/livro.css`, `tools/traducoes.mjs`) + campo `inicio` em `escolha`, e ativada a Atividade 4 no Cap. 70 (`É DAR A MÃO`, `JUNTOS TEMOS FORÇA DE MAR`).
- **Arte e animações**: 29 `.webp` Estilo C (13 bases, 11 `stage-*`, 3 recortes `p6-fig-*`, panorâmica 4:1 `p12-pano.webp` e `p12-amanhecer.webp`, gasto total **US$ 1,71** em `docs/arte/gastos.csv`), palco `<canvas>` sincronizado no Cap. 71, mapa verde no Cap. 63, `narracaoEtapas` + marcadores `▶` no Cap. 67, 39 hotspots calibrados, QA adversarial (3 bloqueios + 7 ajustes corrigidos) e Playwright 1280×800 e 800×1280 (0 erros). Mantido `rascunho: true` para leitura em família antes da narração PT-BR.

## 2026-12-06 — (ajuste final Cap. 58) Robin Hood Parte 4: sincronia da fuga/prisão com a narração, marcadores `▶` no texto e continuidade cronológica das gravuras
- **Sincronia + trava + marcadores (`robin-hood/parte-4.html`, módulo `RH4P16`)**: Cap. 58 (pág. 16) ganhou `narracaoEtapas` + `narracaoAcoes` com 4 marcadores tocáveis no texto (`pof ▶`, `tchibum, tchibum! ▶`, `se agachou e franziu a testa ▶`, `ergueram as mãos ▶`) e efeitos sonoros sutis; durante a narração a atividade `MARIANA FOGE PELO RIACHO` fica bloqueada (`.page-narrando`) enquanto as gravuras trocam na palavra exata da `minutagem.json`, e ao terminar libera a atividade.
- **Ilustrações refeitas (`p16-stage-1..3`, API autorizada)**: corrigida a direção da corrida de Mariana para a esquerda rumo ao riacho (`p16-stage-1`), mantidos todos os 7 amigos restantes inclusive Cauã durante o mergulho no riacho (`p16-stage-2`) e refeita `p16-stage-3` com Gisberto sozinho agachado à beira d'água enquanto os guardas cercam os 7 amigos na clareira ao fundo (sem Cauã ao lado dele nem clareira vazia). Gasto adicional: **US$ 0,2087** (`docs/arte/gastos.csv`).

## 2026-12-06 — (tarde) Robin Hood Parte 5 (*A Força da Canção*): rascunho só de texto (coordenador Claude)
- **Texto**: Capa + Caps. 60–71 pelo Swarm reduzido no Claude (escritores Sonnet, lapidadores Opus, diversidade Opus, crítico adversarial Opus no papel do autor), sobre a escaleta aprovada; elenco novo nomeado; 3 caixas *Você sabia?* com fontes (`pesquisa/ROBIN-HOOD.md`).
- **Atividades**: 3 programadas (`escolha` de aliteração, `completar` com sílaba, `ordem` com distratora); a 4ª (`separar`, tipo novo) especificada para o Antigravity.
- **Página**: `robin-hood/parte-5.html` (`rascunho: true`), sem imagens, com o tocador da Parte 2 de *Esperançar* no Cap. 71; QA Playwright nos dois tamanhos. Gasto: US$ 0,00. Caderno: [`cadernos/robin-hood-parte-5.md`](cadernos/robin-hood-parte-5.md).

## 2026-12-06 — Robin Hood Parte 4 (*A Canção de Cauã*): narração PT-BR gravada e publicação na estante principal
- **Narração PT-BR (`gemini-3.8-flash-tts` Flex, API autorizada)**: voz de **Cauã** escolhida de ouvido pelo humano entre 5 candidatas (`pt-br-advisor-10`) e elenco novo da Parte 4 adicionado em `robin-hood/audio/narracao/elenco.json` (Barão, Rainha Leonor, Dona Rosa do Prado, Pregoeiro, Feirante, Rapaz). Gravadas **18/18 páginas inteiras**, **51/51 palavras-chave** (37 novas), **48/48 falas de atividade** e `minutagem.json` palavra a palavra (0 rajadas, 18/18 fins inteiros, 95–100% ouvidas; QA em `docs/narracao/qa-robin-hood-parte-4.md`). Gasto: **US$ 0,2624** (`docs/narracao/gastos.csv`).
- **Publicação na estante principal**: removido `rascunho: true` de `robin-hood/parte-4.html` e da lista de produção (`assets/js/acervo.js`), liberada a capa fixa da Parte 4 em `index.html` (`Partes 1 a 4 · Disponíveis`), adicionada descrição em `sobre.html` e traduções de UI em `assets/js/i18n-site.js` (pt/en/fr/es), ligada a ponte final da Parte 3 → Parte 4 (`robin-hood/parte-3.html`), ligada a Parte 4 em `robin-hood/audio/vozes.js` (`partes` e `minutagem`) e incluídas as 5 canções da Parte 4 no pacote offline `rh-4` via `tools/build-sw.mjs`.

## 2026-12-06 — (manhã) Robin Hood Parte 4: revisões do autor `#90`–`#99`
- **Texto e representatividade**: substituído Dom Ramiro por **Dona Rosa do Prado** (lavradora representante da Vila do Rio) + **grande cheia do rio** (`#92`), explicitada a injustiça do empréstimo no Cap. 47 (`#90`), Xerife convidado e oferta comunitária das terras/casas no Cap. 51 (`#93`, `#94`), fala do Xerife corrigida no Cap. 55 (`#97`) e piada de Grilo removida no Cap. 58 (`#99`).
- **Música e UI**: controles e sing-along movidos **para fora da gravura** via `cena.extraAbaixo` (`livro.js`) nas 5 páginas musicais (`#95`), com letras e minutagem exatas via Whisper local nos Caps. 45, 52, 53 e 54 (`#96`).
- **Arte**: refeitas `p6-real` e `p7-real` em estrada aberta à margem da floresta sem o Grande Carvalho (`#91`), `p7-real`, `p8-real`, `p9-real` e `p9-stage-1..3` com Dona Rosa (`#92`), e `p16-stage-1` com João Pequeno forte atrás da árvore enquanto Mariana escapa (`#98`). Gasto adicional: **US$ 0,485** (API autorizada, `docs/arte/gastos.csv`).

## 2026-12-06 — Robin Hood Parte 4 (*A Canção de Cauã*): rascunho ilustrado, musical e animado entregue na `main`
- Produzido `robin-hood/parte-4.html` (`rascunho: true`, registrado em `assets/js/acervo.js`) com 18 páginas (Capa + Caps. 43–59), 35 ilustrações WebP Estilo C, 4 atividades de alfabetização (incluindo o novo tipo `silabas` no motor `assets/js/texto.js` + `assets/js/livro.js` + `assets/css/livro.css`), 3 canções inéditas produzidas no Lyria (5 tocadores em cena + sequência sincronizada do Hino *Esperançar* no Cap. 59) e animações orgânicas (revoada de 5 passarinhos no Cap. 57, vela no Cap. 46, riacho no Cap. 58).
- Passou por auditoria adversarial de texto, auditoria visual `@diversidade-compliance`, auditoria adversarial final de QA/UI/Animações e bateria Playwright em tablet paisagem (1280×800) e retrato (800×1280).
- Gastos de API autorizada: **US$ 1,68** (Lyria, 7 MP3s finais + Parte 2 do hino reservada para a P5) + **US$ 2,04** (arte `gemini-3.1-flash-image`, 35 WebPs finais) = **US$ 3,72**. Narração falada (TTS) adiada para após a leitura em família. Caderno: `docs/cadernos/robin-hood-parte-4.md`.

## 2026-12-05 — *Robin Hood* Parte 4: escaleta aprovada, canções e equipe ampliada
- Escaleta de 17 capítulos (43 a 59) e mapa das canções aprovados pelo humano; atividades, letras finais e 7 faixas gravadas no Lyria (24dff99). Gasto: US$ 1,68.
- Papéis novos no Swarm: alfabetização, letrista, compositor-arranjador e prompts do Lyria (`EQUIPE-SWARM.md`).

## 2026-12-01 — Estante: botões offline nas Partes 2 e 3 de Robin Hood
- Só a Parte 1 mostrava "Atualizar" e a lixeira: a lista de volumes em `renderTodosControlesOffline()` (`index.html`) tinha só `'rh-1'`. Agora a lista é lida das barras `offline-ctrl-*` presentes na página, e cada parte nova ganha os botões sozinha.

## 2026-12-01 — *Robin Hood*: trilha das Partes 4 a 6
- Trilha macro aprovada com o humano (`PLANO-ROBIN-HOOD.md` §2 e §5): Cauã no lugar de Frei Tuco, a canção como fio e o final institucional. Só a última página da Parte 3 mudou de texto; a gravação dela ficou com as frases antigas (`BACKLOG.md` A-16).
- Regra nova na receita geral §5: a escaleta é só de enredo; as atividades vêm depois, por um especialista em alfabetização.
