# 🗂️ Histórico de entregas

O que foi entregue, **do mais novo para o mais antigo**. Toda entrega ganha uma entrada no topo, no mesmo envio da mudança (modelo em [`GOVERNANCA.md`](GOVERNANCA.md) §4). O que falta está em [`BACKLOG.md`](BACKLOG.md); o estado atual, em [`RETOMADA.md`](RETOMADA.md).

**Mais antigo**: outubro e novembro de 2026 em [`arquivo/HISTORICO-2026-10-a-11.md`](arquivo/HISTORICO-2026-10-a-11.md); 1 a 6 de dezembro em [`arquivo/HISTORICO-2026-12-01-a-06.md`](arquivo/HISTORICO-2026-12-01-a-06.md); 7 a 15 de dezembro em [`arquivo/HISTORICO-2026-12-07-a-15.md`](arquivo/HISTORICO-2026-12-07-a-15.md); 16 a 23 de dezembro em [`arquivo/HISTORICO-2026-12-16-a-23.md`](arquivo/HISTORICO-2026-12-16-a-23.md); 24 e 25 de dezembro em [`arquivo/HISTORICO-2026-12-24-a-25.md`](arquivo/HISTORICO-2026-12-24-a-25.md).

---

## 2027-01-02 — Domínio classicosvivos.com: plano e configuração para a Cloudflare
- O humano comprou o domínio. Decisões dele, estado e passo a passo em [`DOMINIO-PROPRIO.md`](DOMINIO-PROPRIO.md): e-mail grátis, site novo em paralelo e migração do progresso, com o endereço antigo mantido por um período longo.
- **Configuração** para publicar na Cloudflare sem mudar os endereços: `wrangler.jsonc`, `.assetsignore` e `tools/cloudflare/pastas.mjs`. O GitHub Pages não usa nenhum deles, e nenhum livro mudou.
- **Conferido** num servidor local: endereços, arquivos que não vão ao ar e seis páginas sem internet. Achado: `/` não abre offline, e já era assim (`BACKLOG.md` B-10).
- **Não conferido**: nada foi publicado na Cloudflare; o áudio em pedaços, que o iPad pede, só dá para conferir lá. Gasto em API: zero.

## 2026-12-30 — Videoclipe de Esperançar: tudo no repositório, para continuar em qualquer ferramenta
- Pedido do humano (2026-12-30): "quero que você deixe tudo no repositório bem documentado de forma que eu possa continuar de onde você parou pelo google antigravity ou pelo claude code".
- **Ponto de partida**: [estado do clipe](cadernos/videoclipe-esperancar-estado.md), com as decisões dele, o próximo passo, os defeitos do primeiro teste e as lições do Flow. Os três estudos de origem entraram em `docs/estudos/`.
- **Kit de trabalho** em `tools/videoclipe/esperancar/kit/` (cerca de 17 MB): rascunho 3D aprovado, guia e prancha dos planos 1 a 4, quadros e referências.
- **Programas** refeitos para Linux e Windows: `guia.mjs` (vídeo-guia para o Flow), `montar.mjs` (clipes com a canção, e lado a lado com o 3D), `render.mjs`; `go.mjs` usa o Chrome instalado no Windows.
- **Pedidos**: todos os planos ganharam a versão "com o rascunho 3D como guia"; 25 e 26 corrigidos (giro explícito, praça vista de cima, idade adulta).
- **O visual do primeiro teste não foi aprovado.** Os planos 1 a 4 não foram gerados: ele mandou parar.
- **Conferido** num clone novo, no Linux, seguindo só os documentos. **Não conferido**: nada rodou no Windows; o vídeo-guia nunca foi enviado ao Flow. Gasto em API: zero.

## 2026-12-30 — Videoclipe de Esperançar: teste no Flow, pedidos dos 31 planos e código do rascunho
- Pedidos do humano (2026-12-30): "o que mais há a fazer para termos o material completo para enviar os prompts no flow?"; e "Pode fazer as duas", sobre guardar aqui o código e os pedidos e sobre o agente operar o Flow no navegador.
- **Rascunho 3D aprovado** por ele: "sim, ficou muito bom". O código entrou em `tools/videoclipe/esperancar/`, sem vídeo nem imagem.
- **Teste de três planos** (3, 8 e 26), na conta dele: 40 dos 65 créditos autorizados. Por imagem, rostos e grupos ficam firmes; multidão e câmera que viaja saem melhor por texto e referências. O vídeo-guia não foi testado, por escolha dele. Resultados na [receita](RECEITA-VIDEOCLIPE.md) §7, agora na versão 4.
- **[Caderno do clipe](cadernos/videoclipe-esperancar.md)**: pedidos em inglês dos 31 planos (imagem e vídeo), arquivos, duração, créditos e ordem de trabalho. É gerado por `pedidos.mjs`; `recortes.py` e `pranchas.py` refazem as referências a partir do livro.
- **Conferido**: os 31 quadros iniciais refeitos numa cópia limpa do código e comparados com os usados no teste; cor do boneco, personagem e número de pessoas lidos quadro a quadro.
- **Não conferido**: os pedidos dos outros 28 planos nunca rodaram no Flow; o visual espera a aprovação do humano. Gasto em API: zero.

## 2026-12-30 — Receita de videoclipe, versão 3: a lista de planos corrigida pelo rascunho 3D
- Pedido do humano (2026-12-30): "vou confiar em você. leia para mim e me diga se temos um bom plano / se afirmativo, eu quero sim o rascunho 3d".
- **Rascunho 3D** dos 88 segundos de *Esperançar*, com a gravação original. O vídeo, os arquivos limpos por plano e o código ficam **fora do repositório**, como manda a [receita](RECEITA-VIDEOCLIPE.md) §9.
- **Lista de planos** (§8): de 30 para 31. Entrou o rosto de Mestre Tomé diante da semente; a câmera recua do broto até os amigos; o rosto de Cauã volta perto do fim; Dona Rosa sozinha com a lanterna abre a roda final. Custo estimado refeito (§7).
- **Não conferido**: ninguém ouviu o vídeo; a sincronia foi medida pela minutagem da canção e pelas batidas. Nada foi testado no Flow. Gasto: zero.

## 2026-12-30 — Aviso do adulto: só o ano de nascimento, no lugar da conta de cabeça
- Pedido do humano (2026-12-30): "essa história de fazer conta de cabeça está cansando as pessoas e afastando leitores, peça apenas para informar a data de nascimento de quem autoriza"; depois, sobre a data completa ou não: "Só o ano".
- **Aviso** (`livro.js`, `abrirPortao`): um campo de quatro números, nos quatro idiomas. Diferença de 18 ou mais para o ano atual libera; ano de menor de 18, futuro, incompleto ou de mais de 120 anos atrás recebe uma mensagem gentil. Quem já tinha liberado um livro não vê o aviso de novo (`VERSAO_PORTAO` não mudou).
- **Privacidade**: o ano é conferido no aparelho e esquecido na hora. Continua salvo só que a obra foi liberada, e se em português ou em todos os idiomas. A página para adultos explica isso (`aviso2` e `priv4` novo).
- **Conferido** em navegador automático, em 800 × 1280, 1280 × 800 e 360 × 740, nos quatro idiomas: anos que dão 17 e 18, futuro, impossível, incompleto e vazio; reabertura e outra parte sem novo aviso; só o português e depois outro idioma; "Agora não"; botão Voltar do navegador; sem internet. O ano não apareceu no armazenamento, na rede, no endereço nem no console.
- **Não conferido**: tablet de verdade (teclado numérico e preenchimento automático do aparelho) e leitura das frases novas por falantes nativos. Gasto: zero.

## 2026-12-30 — Cinco deslizes corrigidos no português de Viagem e de Robin Hood
- Pedido do humano (2026-12-30): "pode, mas não terá repercussão em imagens tb? e conseguirá regravar apenas frases?", em resposta a uma lista de seis deslizes achados pelas traduções.
- ***Viagem***, Parte 1, página 9: esconder na caixa "uma coisa que não quebra". **Posfácio**: "quase ninguém tinha televisão" (página 3), "eu perguntei" (página 9), "no meio dos troncos? Eu fui embora sem ver direito" (página 10).
- ***Robin Hood***, Parte 5, cap. 65: no jogo do COFRE, a sílaba CA, que formava palavra ofensiva, deu lugar a TO.
- **Fora, por causa das gravuras**: a bússola na caixa de ferro (Parte 3 de *Viagem*, página 7). As duas gravuras a mostram ali.
- **Voz**: seis frases regravadas e emendadas; o resto de cada página é a gravação que já estava lá. Inglês, francês e espanhol já diziam o certo: só o `hash` mudou.
- **Não conferido**: ouvido humano (não havia reconhecedor de fala; a conferência foi por comparação com a gravação antiga e espectrograma) e tablet de verdade. Gasto: menos de US$ 0,01.

## 2026-12-30 — Viagem ao Centro da Terra em inglês: 3 partes, posfácio e Mini Enciclopédia
- Pedido do humano (2026-12-29), o último dos três da fila: "trabalhe na tradução apenas dos textos. (...) viagem ao centro da terra em inglês."
- **Textos**: 56 páginas, legendas, botões, palavras dos desenhos e os 41 verbetes, em inglês britânico, com [glossário](traducao/GLOSSARIO-VIAGEM-EN.md) próprio. Equipe do [`EQUIPE-TRADUCAO.md`](EQUIPE-TRADUCAO.md): tradutor, professor e conferidor de ciência, ouvido nativo, revisor literário e revisor final (frase a frase com o português); depois, as quatro partes em sequência por um leitor só do inglês e por outro atrás de contradição.
- **O bilhete em código** é inglês de verdade, também no desenho: FOLLOW THE SHADOW TO THE CENTRE OF THE EARTH. I DARED. NOW YOU. O tio acha WONDER por engano, e Axel lê SHADOW contra a luz. `tools/bilhete-viagem.mjs --conferir en` prova que as letras do papel dão a frase (serve para qualquer idioma).
- **Site**: o título passa a *Journey to the Centre of the Earth*, com a grafia britânica do resto do site; descrições para o Google, estante e aba Acervo atualizadas; os endereços `parte-N.en.html` agora abrem o livro em inglês.
- **Em português**: os 9 laboratórios (jogo e voz); o botão avisa. **Voz**: a do aparelho, em inglês.
- O português não mudou; o que a leitura achou nele está no [caderno P1](cadernos/viagem-classico-parte-1.md) §12 e §13 (`BACKLOG.md` M-23).
- **Conferido no site publicado**, deitado (e em pé, por amostra): bilhete dos dois lados, lista QUENTE/FRIO, página dobrada, os desenhos do posfácio, botão dos laboratórios, enciclopédia, estante e Acervo. Consertado depois dessa olhada: o "WHUMP!" do posfácio (pág. 6), que saía da estrela, ficou menor por `trocas`.
- **Não conferido**: leitura por um falante nativo, tablet de verdade e voz do aparelho. Gasto: zero.

## 2026-12-30 — Robin Hood em espanhol: os seis livros, só texto
- Pedido do humano (2026-12-29): "trabalhe na tradução apenas dos textos. (...) robin hood em espanhol (...) se esforce para que as traduções fiquem bem feitas."
- **Textos**: 92 páginas, atividades refeitas para o espanhol, legendas, botões, mapa e mensagens de fim, com [glossário](traducao/GLOSSARIO-ROBIN-HOOD-ES.md) próprio. Equipe do [`EQUIPE-TRADUCAO.md`](EQUIPE-TRADUCAO.md): tradutor, professor, leitor nativo, revisor literário e final; depois, um leitor só do espanhol, outro que comparou com o português, e um que leu os seis em sequência.
- **Nomes da lenda**: Sherwood, Nottingham, lady Marian; a Casa do Povo é *la Casa de Todos*.
- **Canções**: a gravação continua em português; a letra na tela está em espanhol ([letras](traducao/robin-hood-es/CANCOES.md)) e o botão avisa.
- **Consertado junto**: 52 legendas e botões das Partes 2, 3 e 5 que apareciam em português também na versão inglesa.
- **Achado ao conferir no site, e consertado para todos os idiomas**: as cenas panorâmicas da Parte 6 ficavam escuras fora do português, também em inglês, porque se ligavam antes de o livro traduzido existir (mesma causa no mapa e no rastro da Parte 5); e a caixa de estrelas do fim de cada parte aparecia em português nos outros idiomas (`colaboracao.js`).
- **Voz**: a do aparelho, em espanhol. O português não mudou; o que a leitura achou nele está no `BACKLOG.md` M-25.
- **Conferido no site publicado**, em pé e deitado, por amostra: páginas das seis partes, uma atividade inteira, as canções das Partes 4 e 6 com a letra no tempo, o mapa da Parte 5 e a aba Acervo.
- **Não conferido**: leitura por um falante nativo, tablet de verdade, voz do aparelho e as canções da Parte 5. Gasto: zero.

## 2026-12-30 — Viagem ao Centro da Terra em francês: 3 partes, posfácio e Mini Enciclopédia
- Pedido do humano: "Quero que você trabalhe na tradução apenas dos textos. (...) viagem ao centro da terra em francês, robin hood em espanhol, viagem ao centro da terra em inglês. Trabalhe de forma autônoma ao longo da noite, se esforce para que as traduções fiquem bem feitas."
- **Textos**: 56 páginas, atividades, legendas, palavras dos desenhos e os 41 verbetes da enciclopédia, por equipe com tradutor, professor e conferidor de ciência, leitor nativo, revisor literário, revisor final e um último leitor que só leu o francês. Nomes e frases de Verne conferidos na edição de 1867 ([pesquisa](pesquisa/VIAGEM-CLASSICO-FRANCES.md)). O bilhete em código foi refeito em francês, inclusive o desenho.
- **Motor**: a cena, a enciclopédia e o desenho do bilhete passam a ter tradução (`arquitetura/IDIOMAS-E-SITE.md` §2.8). O português do livro não mudou.
- **Método para qualquer idioma**: [`EQUIPE-TRADUCAO.md`](EQUIPE-TRADUCAO.md), com [glossário](traducao/GLOSSARIO-VIAGEM-FR.md). A ferramenta do inglês continua funcionando igual.
- Site: aba Acervo e títulos da estante em francês. O histórico de 24 e 25 de dezembro foi para o arquivo.
- **Em português**: os 9 laboratórios (jogo e voz); o botão avisa. **Voz**: a do aparelho, em francês.
- **Conferido no site publicado**, em pé e deitado: páginas das 3 partes e do posfácio, bilhete dos dois lados, enciclopédia, palavras dos desenhos, a volta ao português e uma página de *Dom Quixote*. Consertados depois dessa olhada: o nome "Jules Verne" no topo e o apóstrofo antes de palavra-chave.
- O que a leitura achou no original está no `BACKLOG.md` M-23. **Não conferido**: leitura por um francês de verdade, tablet de verdade, voz do aparelho. Gasto: zero.

## 2026-12-29 — Receita de videoclipe, versão 2: a música original, sem emenda
- O humano ouviu o áudio emendado da versão 1 e reprovou: "Ficou horrível. Tem que usar a música original. A primeira parte dela inteira. Aumente a duração do vídeo clipe." Virou regra da receita: trecho contínuo da gravação, nunca emenda (§4, passo 1).
- O exemplo foi refeito: 88 s, 30 planos, de 0 ao silêncio da própria gravação em 85 s, contando o Cap. 59. A marcha e o amanhecer ficam para a segunda parte da canção.
- Decisões dele: o portão termina fechado e Mariana aparece de marrom.
- **Não conferido**: nada foi gerado no Flow. Gasto: zero.

## 2026-12-29 — Receita de videoclipe com IA a partir dos clássicos (versão 1)
- Pedido do humano: três especialistas (a obra, a técnica com Google Flow e Three.js, o cinema) e, do aprendizado dos três, "um documento único para registrar no repositório, como uma primeira sugestão de receita".
- Existe [`RECEITA-VIDEOCLIPE.md`](RECEITA-VIDEOCLIPE.md): passo a passo, regras de cinema, pedidos prontos, testes com custo em créditos e a decupagem de um trailer de 60 s de *Esperançar*, plano a plano. Entrou no mapa e na tabela do `AGENTS.md` §0.2.
- O estudo da obra mostrou que *Robin Hood* não tem fichas de personagem em fundo liso e que as imagens da cela na Parte 4 não servem de referência de gente (receita §8).
- **Não conferido**: nada foi gerado no Flow; a emenda do áudio não foi ouvida; se o Flow segue o rascunho em blocos é o teste 2. Gasto: zero.

## 2026-12-28 — Viagem ao Centro da Terra: a voz da Parte 3, página 11, e o abrigo da Parte 1, página 14 (Issues #138 e #137)
- Pedido do humano: "Resolver as duas".
- **Parte 3, página 11** (#138): narração inteira regravada, uma fala por pedido. No começo da página, a voz antiga de Axel descia a uns 80 Hz e saía rouca; agora fica na altura do resto do livro. Texto igual.
- **Parte 1, página 14** (#137): a história original decidiu pela gravura. Em Verne (cap. XVI), Hans constrói uma cabana com pedaços de lava. O texto agora conta as três paredes de pedra, o telhado de paus e pano e o pano de retalhos no fundo, e explica por que está escuro. Só o parágrafo do abrigo foi regravado. A gravura entra quando a voz diz "Cabíamos os três". Nenhuma arte mudou.
- Detalhes e pontos de escuta: [caderno P1](cadernos/viagem-classico-parte-1.md) §11 e [caderno P3](cadernos/viagem-classico-parte-3.md) §11.
- **Não conferido**: a voz por ouvido humano, tablet de verdade e a leitura com a internet desligada. Gasto: US$ 0,061 (voz).

## 2026-12-28 — Viagem ao Centro da Terra, posfácio: as três Issues do autor (#139, #140 e #141)
- Pedido do humano: "Eu abri algumas issues no posfacio. Resolva elas, pode usar api para novas gravuras, se for necessário, e narração. E entregue na biblioteca."
- **Página 7** (#140): o convite a quem lê foi reescrito em três parágrafos, com o porquê, e termina no jogo: "Criança inventa?". **Página 9** (#139): três cachorros imaginados a partir da mesma frase mostram que quem lê também cria a história. **Página 10** (#141): saiu o jantar na Islândia, que já está na Parte 1 (capítulo 9), e entraram as casas com capim no telhado, de Verne.
- Três desenhos novos no caderno de Axel, em SVG. Só as frases mudadas foram regravadas e emendadas. Detalhes e pontos de escuta: [caderno](cadernos/viagem-classico-parte-4.md) §10.
- **Não conferido**: tablet de verdade, a voz por ouvido humano e a leitura com a internet desligada. Gasto: US$ 0,028 (voz).

## 2026-12-28 — Viagem ao Centro da Terra: o posfácio na estante principal, e a adaptação fechada
- Pedido do humano: "Agora coloque o posfacio de viagem na prateleira principal, fechando a adaptação. Está aprovado." Texto, arte e vozes do posfácio entraram como estavam.
- **Contagem**: a obra tem **3 partes e um posfácio**. O topo do livro diz "Posfácio" (campo novo `posfacio: true`, `docs/arquitetura/MOTOR.md` §2.5), e as Partes 1 a 3 continuam "de 3".
- **Onde entrou**: quarta capa na coleção, com o botão de baixar; botão "Ler o posfácio" no fim da Parte 3; aba Acervo, selo da estante e "Continuar lendo" nos quatro idiomas; prévia do link feita da capa; `sitemap.xml`. O arquivo segue `parte-4.html`.
- **Consertado junto**: o "Continuar lendo" da estante chamava *Viagem* de *Dom Quixote*. Os avisos do botão de baixar também dizem "posfácio".
- **Conferido no site publicado**: estante, passagem da Parte 3 para o posfácio, páginas do livro e Acervo, em pé. **Não conferido**: tablet de verdade e a leitura com a internet desligada. Gasto: zero.

## 2026-12-28 — Página para adultos (Sobre): as quatro abas refeitas
- Pedido do humano: analisar, melhorar e atualizar todas as abas, com as lacunas de texto, a aparência e o uso.
- **Texto**: tudo reescrito mais curto e sem jargão, em português, inglês, francês e espanhol. Corrigido o que venceu: a Parte 2 de *Robin Hood* não aparecia, *Dom Quixote* 5 a 8 e *Robin Hood* 4 a 6 constavam "só em português", e a receita citava modelos, sons e tamanhos de parte antigos. Entraram laboratórios, Mini Enciclopédia, canções, Modo Desafio, download, instalação no iPad e a próxima adaptação.
- **Aparência e uso**: abas presas no alto; no Acervo, a capa das 17 partes, e cada uma abre o livro (no celular, em prateleiras que se arrastam); a receita virou linha do tempo com as duas paradas; privacidade num quadro que se abre; botão para a aba seguinte; zoom liberado.
- **Para não vencer de novo**: o português mora só no `sobre.html`, as traduções em `assets/js/sobre.js`, e `npm run conferir:sobre` (dentro do `conferir`) compara o acervo com os livros. Regras em `docs/arquitetura/IDIOMAS-E-SITE.md` §2.8.
- **Não conferido**: tablet de verdade, e as traduções por falantes nativos. Gasto: zero.

## 2026-12-28 — Estante reservada para Uma Nova Viagem ao Centro da Terra
- Pedido do humano: "criar uma estante nova para guardar o lugar onde será lançada a próxima adaptação, que será Uma Nova Viagem ao Centro da Terra". O título deixa de ser provisório; a escrita não começou.
- Quarta prateleira na página inicial, com cadeado e "Em breve", nos quatro idiomas, em tons de gelo e aurora para não se confundir com o clássico. O toque avisa que o livro ainda vai ser feito. Capa provisória só em CSS. Regras em `docs/arquitetura/IDIOMAS-E-SITE.md` §3.4.
- O aviso de "livro em produção" agora tem nome para leitor de tela e devolve o foco à capa ao fechar.
- Conferido no site publicado, em pé, deitado e na largura de celular, em português, inglês e francês. Lá apareceu o topo largo demais no celular (`BACKLOG.md` B-9).
- **Não conferido**: tablet de verdade. Gasto: zero.

## 2026-12-28 — Viagem ao Centro da Terra, Parte 3: a barbatana do bicho azul
- **Refeito no mesmo dia**: o humano apontou que as três partes, empilhadas, não cabiam num corpo só. O bicho azul agora passa de lado na frente da jangada, com cauda, barbatana e cabeça na mesma linha, nas distâncias do bicho inteiro da gravura "Os dois", e o corpo aparece de leve debaixo da água. Números, CAUDA e REMO acompanharam. O item seguinte descreve a primeira montagem, já trocada. Sem API.
- O humano notou que o bicho azul da página 5 só mostrava duas partes, cabeça e cauda, e sugeriu uma no meio. Montei a barbatana das costas com a da gravura seguinte, sem API, e subi a cabeça para abrir espaço. Os números 1 e 6 e a descrição acompanharam.
- **Pendente**: o texto e a voz contam "um olho" como sexto monstro, e a barbatana ficou sem número. Trocar por "uma barbatana" pede regravar duas frases, com autorização dele.
- Conferido no navegador, em pé e deitado: a página 5 e a contagem; `npm run conferir`. **Não conferido**: tablet de verdade. Gasto: zero.

## 2026-12-28 — Viagem ao Centro da Terra, Parte 3: 14 gravuras refeitas
- O humano leu e achou bichos que não encaixavam na página 5 e Hans sumindo da jangada. Revisei as 53 gravuras ao lado do texto, mandei a lista, e ele autorizou refazer 14, até US$ 0,70. O motivo de cada uma e a lição: [caderno](cadernos/viagem-classico-parte-3.md) §10.
- **Página 5**: agora são só dois bichos, o azul com cabeça e cauda e o verde com pescoço, casco e nadadeira; os números da contagem e o ponto da CAUDA mudaram de lugar com eles. Os três aparecem na jangada ao fundo, a briga aparece na cena das ondas, e a ilha não se entrega antes da hora.
- **Hans** voltou a quatro cenas em que faltava (páginas 5, 6, 7 e 13). O gêiser e o pagamento estão na ilha, a bússola está em cima da caixa de ferro, e a faca é uma faca.
- As descrições para leitor de tela acompanharam. Dois retoques sem API: a água atrás do pescoço verde e Axel ao lado do tio no pagamento.
- Conferido no navegador, em pé e deitado: as 14 gravuras e a contagem dos monstros; `npm run conferir`. **Não conferido**: tablet de verdade. Gasto na API: **US$ 0,47** (17 imagens, 3 delas segundas tentativas).

## 2026-12-28 — Viagem ao Centro da Terra: arte nova e narração do posfácio (Parte 4, ainda rascunho)
- Autorizado pelo humano ("Autorizo o uso da api"; depois, "Pode usar api no que for necessário para me entregar a melhor qualidade que você pensou"). A publicação na estante **não** foi aprovada: segue rascunho.
- **Arte**: oito cenas de massinha, entre elas Júlio Verne escrevendo, os três com o polegar no nariz e a touca de banho ([caderno](cadernos/viagem-classico-parte-4.md) §4). Duas refeitas por um detalhe.
- **Vozes**: as dez páginas (~29 min), com Axel, o tio, Grauben e Hans, cada fala gravada sozinha (`--vozes-separadas`), minutagem palavra a palavra, 15 cartões de sílabas e os oito verbetes da Mini Enciclopédia. O rascunho já abre com elas (`narracaoNoRascunho`).
- **Texto**: ajuste em quatro falas curtas (págs. 2, 4, 5 e 8), para a voz não tropeçar, e sílabas de nomes compostos separadas uma a uma nos cartões.
- **Ferramentas**: `gravar-narracao.mjs` manda todas as falas separadas num lote só, e o reparo no lote volta com áudio novo; `gravar-enciclopedia.mjs` ganhou `--lote`.
- Conferido: transcrição local de tudo (97% a 100% das palavras por página), sem rajadas, fim de página inteiro; no Chromium, nos dois formatos, os momentos novos; em 1280 × 800, "Ouvir Página" troca as cenas na ordem certa nas páginas 1 a 6, 8 e 9; `npm run conferir`. **Não conferido**: a entonação (o agente não escuta) e o tablet de verdade. Gasto na API: US$ 0,50 (imagens 0,264, vozes 0,235).

## 2026-12-28 — Viagem ao Centro da Terra: o posfácio, "Quem inventou a gente?", em rascunho (Parte 4)
- Pedido do humano: um posfácio lúdico, no estilo da obra, sobre Júlio Verne, o mundo e a ciência da época, o que o livro representou e a nossa adaptação, com o convite para ler o original mais tarde. Sessão autônoma de noite.
- **O livro**: `viagem-ao-centro-da-terra/parte-4.html`, dez páginas. Uma semana, um dia por capítulo: meu tio lê o livro de 1867 e não se reconhece; a escada em que cada degrau vale dez anos; a fuga do menino Júlio, verdade ou lenda; vinte mil papeizinhos; Mary Anning e o polegar no nariz; Santos-Dumont; a **cortina do tempo**, que passa da gravura de 1867 para a nossa cena; Hans, que cumpre o "Sábado"; e a página dobrada de quem lê.
- **Arte**: 20 gravuras e recortes da edição de 1867 (Riou) e fotos e pinturas da época, com crédito, por cima de cenas de massinha já prontas. Nenhuma imagem nova. Lista de oito cenas novas pronta em `tools/arte/viagem-classico-parte-4.mjs` (US$ 0,165 no `--seco`, não gerada).
- **Em volta**: oito verbetes novos na Mini Enciclopédia (com foto, sem voz gravada), entrada em `assets/js/acervo.js` (lista de rascunhos em `sobre.html`), descrição em `tools/enderecos-textos.mjs`, e `tools/build-sw.mjs` passa a pôr no pacote offline as cenas que uma parte empresta de outra. O motor não mudou.
- Conferido no Chromium em 1280 × 800 e 800 × 1280: as dez páginas e todos os momentos, as palavras tocáveis, a escada até o chão, a cortina com mouse, dedo e régua (sem virar a página), o Recomeçar, nenhum erro de JavaScript; `npm run conferir`. **Não conferido**: tablet de verdade, a voz do aparelho comandando as cenas, a leitura com criança, e as duas fontes fracas do caderno §3. Gasto na API: US$ 0,00.

## 2026-12-27 — Viagem ao Centro da Terra: faixa etária atualizada para 6 a 10 anos (estante, sobre, receita e cards de compartilhamento)
- Decisão do humano: ampliar a faixa etária alvo de *Viagem ao Centro da Terra* para **6 a 10 anos** (mantendo 5 a 8 anos em *Dom Quixote* e *Robin Hood*, que têm foco em alfabetização).
- **Onde entrou**: selo e `aria-label` da coleção em `index.html` (`3 Partes · 6 a 10 anos`), link de compartilhamento com `?v=2` em `index.html` (para furar o cache do WhatsApp), subtítulo no acervo de `sobre.html`, traduções nos 4 idiomas em `assets/js/i18n-site.js`, card de compartilhamento em `viagem-ao-centro-da-terra/index.html`, metadados/cards das Partes 1, 2 e 3 em `tools/enderecos-textos.mjs` e `docs/receitas/VIAGEM-CLASSICO.md`.
- Conferido: `npm run build` e `npm run conferir` (0 erros). Gasto na API: US$ 0,00.

## 2026-12-27 — Viagem ao Centro da Terra: Parte 3 publicada na estante principal (coleção completa!)
- Autorizado pelo humano: liberada a Parte 3 (*O que havia lá embaixo*) para a estante principal, completando a coleção de *Viagem ao Centro da Terra* (Partes 1, 2 e 3 publicadas com narração PT-BR, Mini Enciclopédia narrada e 9 laboratórios de ciências).
- **Publicação**: removidos `rascunho: true` e `narracaoNoRascunho: true` de `viagem-ao-centro-da-terra/parte-3.html`; Parte 2 (`parte-2.html`) agora liga para `./parte-3.html` no bloco final; Parte 3 destrancada no `#boxset-viagem` de `index.html` (selo "Coleção Completa · 3 Partes" e botão offline `vg-3`); removida de `assets/js/acervo.js`; descrições atualizadas em `sobre.html`, `assets/js/i18n-site.js` (4 idiomas) e `tools/enderecos-textos.mjs`; `minutagem.json` da pág. 1 sincronizada com o `p1.mp3` atual (100% das palavras ouvidas).
- **Backlog**: registrada em `docs/BACKLOG.md` (`B-8`) a ideia futura de regravar *Viagem* com `--vozes-separadas` quando houver verba sobrando.
- Conferido: `npm run build` (`sw.js`, `offline-manager.js`, `sitemap.xml` e `situacao.mjs`) e `npm run conferir` (0 erros). Gasto na API: US$ 0,00.

## 2026-12-27 — Rascunho com narração própria (`narracaoNoRascunho: true`) na Parte 3 de Viagem
- Retorno do humano: a Parte 3 continuava abrindo com voz do aparelho no tablet porque `rascunho: true` em `assets/js/livro.js` só liberava a narração gravada com `?narracao=1` na URL.
- **Mudança**: `assets/js/livro.js` agora aceita `LIVRO.narracaoNoRascunho: true` (além de `?narracao=1`), habilitado em `viagem-ao-centro-da-terra/parte-3.html` para o rascunho abrir direto com as vozes gravadas sem precisar mexer na URL.
- Conferido: `npm run build` e `npm run conferir` (0 erros). Gasto na API: US$ 0,00.

## 2026-12-27 — Teste `--vozes-separadas` em Viagem P3 p1 (vozes do livro idênticas às dos laboratórios)
- Retorno do humano ao ouvir o livro: Axel e o tio soavam mais adultos/diferentes dos laboratórios. Diagnóstico confirmado de ouvido: no modo multi-falante (2 vozes) da API `interactions`, o `gemini-3.8-flash-tts` quase ignora o `style` e nivela as vozes; no modo 1 voz (usado nos laboratórios e na `amostra.mp3`), o `style` é obedecido com fidelidade.
- **Mudança**: adicionada a opção `--vozes-separadas` em `tools/gravar-narracao.mjs` (usa a síntese de 1 voz por turno, já existente para vozes desenhadas, e emenda os turnos) e alinhado o `estilo` de Axel em `viagem-ao-centro-da-terra/audio/narracao/elenco.json`.
- **Teste de 1 página**: regravada apenas `viagem-ao-centro-da-terra/audio/narracao/parte-3/p1.mp3` (Capítulo 22, rascunho — tem Axel, Tio e Hans) para comparação A/B com `p2` no tablet antes de decidir regravar as 3 partes.
- Conferido: escuta direta de `p1.mp3` (Axel jovem/vivo, Tio velho/grave e Hans bem grave/rouco, idênticos aos laboratórios), `npm run build` e `npm run conferir` (0 erros). **Não conferido**: escuta humana no tablet. Gasto na API: **US$ 0,03** (US$ 0,0311 em 20 pedidos Flex).

## 2026-12-27 — Viagem ao Centro da Terra: narração PT-BR completa da Parte 3 (ainda em rascunho)
- Autorizado pelo humano para ler e ouvir a Parte 3 com o filho no tablet antes da aprovação final e publicação.
- **Roteiro e elenco**: criado `viagem-ao-centro-da-terra/audio/narracao/parte-3/roteiro.json` (149 falas de personagens entre Axel, Tio, Hans e Grauben) e atualizados os nomes de pronúncia em `elenco.json`; Parte 3 habilitada em `viagem-ao-centro-da-terra/audio/vozes.js` (`partes: [1, 2, 3]`, `minutagem: [1, 2, 3]`).
- **Áudio e qualidade**: todas as 17 páginas (`p0.mp3` a `p16.mp3`) gravadas em `gemini-3.8-flash-tts` (Flex), rajada em `p5.mp3` limpa com `audio_gate.py`, reparos pontuais em `p9-s54` e `p16-s29`, e `minutagem.json` gerada com Whisper GPU local (**96% a 100% das palavras ouvidas**; `p16` com 100%).
- Conferido: `conferir-narracao.mjs --fim` (**46/46 páginas inteiras, 0 cortes no fim, 0 rajadas** nas 3 partes), `npm run build` e `npm run conferir` (0 erros). **Não conferido**: escuta humana no tablet. Gasto na API: **US$ 0,37** (US$ 0,3734 em 59 pedidos Flex, 81.563 tokens, registrados em `docs/narracao/gastos.csv`).

## 2026-12-27 — Mini Enciclopédia: o verbete RAIO não entrega mais o mistério da bússola
- Aprovado pelo humano, texto e áudio. O exemplo dizia que uma descarga elétrica transforma ferro em ímã, e o verbete se abre no capítulo da tempestade da Parte 3: era a resposta que Axel só descobre no 33. Agora conta que o raio é umas cinco vezes mais quente do que a superfície do Sol e que, quando troveja, o melhor lugar é dentro de casa.
- Regravado só esse verbete, com a voz da Grauben. Aviso para a próxima vez: `tools/gravar-enciclopedia.mjs` precisa do `imageio-ffmpeg` (`pip install imageio-ffmpeg`); sem ele, o pedido é pago e o áudio se perde. Aconteceu uma vez aqui.
- Conferido: transcrição no Whisper local, nenhuma rajada, `npm run conferir`. **Não conferido**: a voz por ouvido humano. Gasto na API: US$ 0,006 (dois pedidos).

## 2026-12-27 — PWA: atualização automática sempre que online (estante, livros e volumes offline)
- Pedido do humano: baixar e aplicar automaticamente a versão mais nova sempre que o tablet estiver online, sem depender de clicar em 🔄 "Buscar a versão mais nova".
- **Service Worker sem atraso de cache HTTP**: `register('./sw.js', { updateViaCache: 'none' })` em `assets/js/i18n-site.js` e `assets/js/livro.js` (elimina a espera de até 10 min do cache HTTP do GitHub Pages), com checagem imediata ao abrir, ao reconectar (`online`) e ao voltar do segundo plano (intervalo reduzido de 5 min para 30 s).
- **Aplicação automática segura**: na estante (`i18n-site.js`), recarrega assim que a nova versão ativa (com trava de 10 s em `sessionStorage` contra loop); dentro do livro (`livro.js`), aplica na hora se estiver na capa ou nos primeiros 8 s sem leitura ativa, e se estiver no meio da leitura mostra o aviso e aplica ao voltar do segundo plano sem interromper a criança.
- **Volumes baixados offline** (`assets/js/offline-manager.js`): `atualizarVolumesDesatualizados()` atualiza silenciosamente em segundo plano os volumes já baixados sempre que estiver online (e corrige a detecção de cache para volumes `vg-` de *Viagem*).
- Conferido: sintaxe JS, `npm run build` e `npm run conferir` (0 erros). **Não conferido**: ciclo real de atualização automática no tablet após a primeira atualização para esta versão. Gasto na API: US$ 0,00.

## 2026-12-27 — Mini Enciclopédia: correção do idioma (`PT` = `'pt-BR'`) para tocar a voz da Grauben
- Causa raiz da voz robótica no tablet (reportada pelo humano após atualizar as fotos): `lerEnciclopedia()` e `aquecerEnciclopedia()` em `assets/js/livro.js` checavam `idioma === 'pt'`, mas no motor o português é a constante `PT` (`'pt-BR'`), então a condição dava sempre falso e caía direto na voz do aparelho.
- **Correção**: trocado `idioma === 'pt'` por `idioma === PT` nos dois pontos de `assets/js/livro.js`, e gerado novo `sw.js` (`66684c1f0a97`).
- Conferido: busca em `assets/js/*.js` sem outras comparações `'pt'`, `npm run build` e `npm run conferir` (0 erros). **Não conferido**: novo teste de áudio no tablet após atualizar a versão. Gasto na API: US$ 0,00.

## 2026-12-27 — Mini Enciclopédia: fotos mais leves e enquadradas, pré-carregamento e correção do áudio no tablet
- Retorno do humano testando no tablet: a Mini Enciclopédia abria com a voz do aparelho (por cache antigo de `enciclopedia.js` e fallback em `AbortError`), as fotos demoravam a aparecer e algumas estavam mal enquadradas (`lupa`, `geologo`, `termometro`).
- **Áudio e cache**: `enciclopedia.js` passou a *rede-primeiro* em `tools/sw.template.js` (como `vozes.js`); `lerEnciclopedia` em `assets/js/livro.js` não cai mais na voz do aparelho em `AbortError` nem com o modal fechado; `aquecerEnciclopedia(i)` pré-carrega as fotos e os MP3s da página atual e da próxima ao virar a folha.
- **Fotos**: substituídas `lupa.webp` (lupa clássica de cabo, sem régua), `geologo.webp` (geólogo com crianças em rocha estratificada) e `termometro.webp` (termômetro de vidro horizontal com estojo); todas as 33 fotos recortadas e otimizadas para 640×400 (16:10 exato, WebP q72), caindo de 2,90 MB para 1,20 MB (~36 KB em média). Removido `loading="lazy"` de `#enc-foto`.
- Conferido: visualização das fotos trocadas, `npm run build` e `npm run conferir` (0 erros). **Não conferido**: novo teste no tablet após atualizar a versão. Gasto na API: US$ 0,00.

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
- **Três laboratórios**, com arte, 133 falas gravadas e três degraus cada um: 7, "A mordida" (cada dente deixa um desenho); 8, "O fôlego do vulcão" (bolhas que se juntam e empurram); 9, "Qual delas mente?" (quando e onde a agulha virou). Fichas em `tools/laboratorios/`.
- **Mini Enciclopédia**: feita por outra sessão enquanto a parte era montada; juntada sem perda, e as 51 palavras destacadas da parte abrem um verbete.
- **Ferramentas**: `tools/noite/` ganhou os consertos da noite; o montador da parte ficou só no histórico do Git (`43e76e7`), porque o livro agora se edita direto.
- Conferido no navegador, em pé e deitado: todas as páginas e gravuras, as frases e os pontos tocáveis, Recomeçar, os verbetes, a porta dos três laboratórios e as partidas inteiras por toques, já com vozes; `npm run testar:laboratorios` e `npm run conferir`. As falas, com o Whisper local: 11 regravadas uma vez, e as 133 ficaram inteligíveis. **Não conferido**: tablet de verdade (fluidez, toque), vozes e sons por ouvido humano, a leitura em voz alta comandando as cenas, e nenhuma criança leu nem jogou. Gasto na API: **US$ 3,47** (imagens 3,40; vozes 0,08).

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
