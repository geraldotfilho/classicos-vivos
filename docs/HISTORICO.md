# 🗂️ Histórico de entregas

O que foi entregue, **do mais novo para o mais antigo**. Toda entrega ganha uma entrada no topo, no mesmo envio da mudança (modelo em [`GOVERNANCA.md`](GOVERNANCA.md) §4). O que falta está em [`BACKLOG.md`](BACKLOG.md); o estado atual, em [`RETOMADA.md`](RETOMADA.md).

**Mais antigo**: outubro e novembro de 2026 em [`arquivo/HISTORICO-2026-10-a-11.md`](arquivo/HISTORICO-2026-10-a-11.md); 1 a 6 de dezembro em [`arquivo/HISTORICO-2026-12-01-a-06.md`](arquivo/HISTORICO-2026-12-01-a-06.md); 7 a 15 de dezembro em [`arquivo/HISTORICO-2026-12-07-a-15.md`](arquivo/HISTORICO-2026-12-07-a-15.md); 16 a 23 de dezembro em [`arquivo/HISTORICO-2026-12-16-a-23.md`](arquivo/HISTORICO-2026-12-16-a-23.md).

---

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
