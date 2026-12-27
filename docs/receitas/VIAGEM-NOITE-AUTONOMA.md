# 🌙 Receita da noite autônoma: uma parte inteira de *Viagem* numa sessão só

Como as **Partes 2 e 3** foram feitas, da escaleta às vozes dos laboratórios, sem paradas, com uma equipe de agentes no Claude Code. O humano achou que a Parte 2 "ficou muito boa" e pediu a mesma receita na 3 (decisão do humano, 2026-12-27). A obra terminou na Parte 3: o texto abaixo serve de molde para outra, trocando a obra e o número da parte.

Este arquivo é o **método**. O que escrever e o que não pode: [receita da obra](VIAGEM-CLASSICO.md) e [plano](../PLANO-VIAGEM-CLASSICO.md). O exemplo pronto, com escaleta, decisões e diário: cadernos da [Parte 2](../cadernos/viagem-classico-parte-2.md) e da [Parte 3](../cadernos/viagem-classico-parte-3.md).

## 1. A encomenda
O humano cola isto numa sessão nova, no Claude Code na nuvem, com este repositório:

> Faça a Parte 3 inteira de *Viagem ao Centro da Terra*, o clássico, seguindo `docs/receitas/VIAGEM-NOITE-AUTONOMA.md`: escaleta, texto, três laboratórios, imagens e a narração dos laboratórios. Trabalhe sozinho até o fim, sem paradas, e entregue o rascunho na `main`, para eu ler quando acordar. Coordene uma equipe mínima de subagentes em paralelo, com o modelo e o esforço que a receita indica, e agende retomadas para o caso de a cota acabar. Autorizo a API paga do Gemini até US$ 5, para as imagens e as vozes dos laboratórios.

**Cada pedaço autoriza uma coisa**: a API paga e o teto, os subagentes, o esforço de cada um, as retomadas agendadas e pular as paradas ✋ e 🛑 até a leitura final. O que faltar no pedido **não está autorizado**: nem este arquivo nem a autorização da Parte 2 valem no lugar dele (`AGENTS.md` §2.7). Sem a frase da API, faça escaleta, texto e laboratórios com arte provisória, e pare aí.

**Previsão para a Parte 3** (10 capítulos; a 2 teve 8): cerca de US$ 3 em imagens e vozes. A Parte 2 custou US$ 2,31: gravuras do livro 1,51, arte dos laboratórios 0,74, vozes 0,07. Levou 1h10 de relógio, e nenhuma das cinco retomadas chegou a ser usada.

**O que a Parte 3 custou** (12 capítulos): US$ 3,47, sendo 3,40 de imagens (três laboratórios, 53 gravuras e as refeitas) e 0,08 de vozes. Foram cerca de 1h30 de trabalho, mais 2h20 parados: a cota do Claude acabou com um laboratório por fechar. Nada se perdeu, porque cada agente salvava com `tools/salvar.sh`, e bastou mandar a oficina continuar.

## 2. O que fez dar certo
1. **Uma fonte única antes de lançar alguém.** O coordenador leu tudo e escreveu o caderno (escaleta, regras, equipe, conceito dos laboratórios). Todos partiram dele.
2. **Uma escritora só, do começo ao fim.** A voz não muda no meio.
3. **Uma cabeça por laboratório**: ciência, jogo, código, arte e teste com o mesmo agente.
4. **O laboratório responde ao que o personagem precisa saber agora.** Se não responde, mude o corte do capítulo, não o jogo.
5. **Crivo no papel antes de programar.**
6. **Arte e texto ao mesmo tempo**, os dois a partir da escaleta. O texto se ajusta à gravura bonita, ou a gravura se refaz.
7. **Dois olhares de fora, sem contexto**: um leitor para o texto, um crítico para as imagens. Acharam o que a equipe não via.
8. **Um dono por pasta, e tudo salvo a cada passo.**

## 3. Antes de lançar a equipe (o coordenador, sozinho)
1. **Notas do humano.** Procure entre os artefatos dele "Viagem ao Centro da Terra: a Parte 1 para ler" e "… a Parte 2 para ler" e leia a coleção `notas` de cada um. Em 2026-12-27 as duas estavam vazias. O que houver lá vale como correção para a parte nova. Vazias não impedem de começar.
2. **Leia**: `docs/RETOMADA.md`, a receita da obra, o plano, os cadernos das Partes 1 e 2, e o **texto final das duas partes** (os campos `texto:` dos `parte-N.html`; extraia com um script, para não ler o SVG).
3. **Ambiente**:
   ```bash
   npm install
   ```
   ```bash
   pip install faster-whisper
   ```
   Verne em francês: `https://www.gutenberg.org/cache/epub/4791/pg4791.txt`; recorte os capítulos da parte para a pasta de rascunho. A chave do Gemini entra pelo proxy do ambiente; não a procure nem a imprima.
4. **Assinatura dos commits**: grave em `.git/assinatura` as linhas finais que a sessão pede; `tools/salvar.sh` as acrescenta.
5. **Gasto do mês**: some os dois `gastos.csv` e confira o teto que vale (`AGENTS.md` §2.7 e `docs/RETOMADA.md` §5).
6. **Retomadas**: agende três a cinco mensagens para esta mesma sessão, uma logo depois de cada renovação da cota e outra antes de o humano acordar. Texto: *"Retomada da noite da Parte N. Leia o Diário da noite no caderno e o `git log` da branch. Se está andando, siga. Se parou, continue de onde parou, sem refazer o que está salvo; relance só o agente que falta. Se tudo foi entregue, apague os lembretes restantes."*
7. **Não junte `VG` e `Laboratorio` numa noite dessas.** Estão repetidos nas três partes ([backlog](../BACKLOG.md) M-20), e juntá-los mexe em sete ferramentas e no modo offline. O montador copia da parte anterior.
8. **O caderno da parte**, no molde do caderno da Parte 2: onde a anterior termina; escaleta (o que Axel quer, os acontecimentos, o assombro, a risada, a ciência, o que planta e colhe, a última imagem); o que mudou no plano e por quê; regras do texto; equipe; os três laboratórios em conceito; diário da noite com hora e gasto; decisões tomadas sem o humano.
9. Envie o caderno, com `HISTORICO.md` e `RETOMADA.md`. Só então lance a equipe.

## 4. A equipe
**Só o coordenador** mexe no `parte-N.html`, em `docs/`, no `package.json` e na `main`, e só ele grava vozes. Nenhum agente lança outro.

| Papel | Modelo e esforço | Quando | Arquivos dele |
| :--- | :--- | :--- | :--- |
| Coordenador (a sessão) | Opus, alto | sempre | o livro, os documentos, a arte do livro |
| Escritora | Opus, alto | no começo | `docs/cadernos/viagem-classico-parte-N-texto.md` |
| Três oficinas, uma por laboratório | Opus, alto | no começo, junto com a escritora | a pasta do jogo, a lista de arte dele |
| Leitor de fora | Sonnet, médio | texto completo | nenhum: só devolve notas |
| Crítico de imagem | Sonnet, médio | gravuras no livro | nenhum: só devolve notas |

Quatro agentes ao mesmo tempo no começo; depois, um de cada vez. Continue um agente com `SendMessage`, para ele não perder o que já leu.

## 5. A ordem da noite
As horas são as da Parte 2, contadas do pedido.

| Hora | O coordenador | Em paralelo |
| :--- | :--- | :--- |
| 0h00 | §3 inteiro | |
| 0h07 | lança a escritora e as três oficinas; escreve a lista de arte pela escaleta | texto; fichas dos jogos |
| 0h11 | cenários e três cenas de prova; olha; envia o resto em três lotes ao mesmo tempo | capítulos salvos de dois em dois |
| 0h14 | lê o texto e **as três fichas**; lança o leitor de fora; refaz as gravuras que não casam | jogos com arte provisória |
| 0h17 | manda à escritora, **numa mensagem só**, as notas do leitor, o que a arte mudou, o que cada oficina pede para plantar e as frases que as animações usam | última demão no texto |
| 0h20 | monta o `parte-N.html`, com gravuras, animações e palavras tocáveis; põe no `acervo.js` como rascunho; fotografa tudo; lança o crítico de imagem | jogos com arte |
| 0h25 | refaz o que o crítico reprovou; prepara a página de anotações | polimento dos jogos |
| 0h40 a 1h03 | a cada oficina que termina: grava as vozes, ouve no Whisper, monta, liga ao livro, testa a porta, **entrega na `main`** | |
| 1h10 | testes finais, registros, artefato publicado e testado, site no ar conferido, lembretes apagados | |

**Entregas intermediárias**: a `main` recebe o rascunho assim que o livro abre, e de novo a cada laboratório. Se tudo cair, o humano já tem o que ler.

## 6. As ferramentas
| Para | Comando |
| :--- | :--- |
| Salvar um passo na branch | `bash tools/salvar.sh "tipo: mensagem" caminhos` |
| Pintar | `npm run gerar:imagens -- --lista tools/arte/viagem-classico-parte-N.mjs --seco`; depois `--ids a,b --autorizado` |
| Olhar e aceitar gravuras | `python3 tools/noite/gravuras.py folha` e `aceitar` |
| Montar um jogo | `npm run build:laboratorios -- <jogo>` |
| Gravar as falas de um jogo | `NODE_USE_ENV_PROXY=1 node tools/laboratorios/gravar-falas.mjs <jogo> --seco`; depois `--autorizado --lote`; regravar: `--so id1,id2` |
| Ouvir as falas | `python3 tools/noite/ouvir-falas.py <jogo>` |
| Fotografar o livro e achar erros | `node tools/noite/fotografar-livro.cjs` |
| Testar a porta do laboratório | `node tools/noite/testar-porta.cjs` |
| Página de anotações | `python3 tools/noite/pagina-de-notas.py` |
| Entregar na `main` | `bash tools/noite/entregar.sh "tipo: mensagem"` |

- Cada uma explica o uso no topo do arquivo. Servidor para os testes: `python3 -m http.server 8123`, na raiz.
- **Montagem do livro**: na Parte 2, um programa juntava texto, gravuras e gatilhos, e saiu do repositório no fim. Para reaproveitar: `git fetch --deepen=300 origin main` e `git show <commit>:tools/arte/montar-viagem-parte-N.mjs` (o molde das animações é o `viagem-parte-N-molde.js`): Parte 2 no commit `121356f`; Parte 3, mais completa, no `43e76e7`. Vale a pena: refaz a página inteira a cada mudança do texto. No fim, tire-o de novo; depois disso o livro se edita direto.
- **Lista de arte**: parta de `tools/arte/viagem-classico-parte-2.mjs`, que já traz estilo, fichas e cenários.
- **`package.json`**: ponha o teste de cada jogo novo em `testar:laboratorios`. As oficinas não mexem nele.

## 7. Os briefings
São os da Parte 2, já com o que faltou neles. Troque o que está entre colchetes. O agente só sabe o que está no briefing.

### 7.1 Escritora
```text
Você é a ESCRITORA de um livro infantil interativo em português do Brasil: "Viagem ao Centro da Terra" (Júlio Verne), Parte [N], "[título]". Uma voz só, do primeiro ao último capítulo: Axel, uns 13 anos, conta em primeira pessoa, no passado, rindo dos próprios medos. O leitor tem 6 anos e ouve um adulto ler em voz alta. Repositório: [caminho].

PROIBIÇÕES: não use a API paga do Gemini; não mexa em nenhum arquivo além de `docs/cadernos/viagem-classico-parte-[N]-texto.md`; não lance outros agentes; git só pelo comando de salvar abaixo; nunca empurre para a main.

LEIA, NESTA ORDEM
1. `docs/cadernos/viagem-classico-parte-[N].md` inteiro: a escaleta manda no que acontece e em que ordem; as regras trazem o que o dono do livro já corrigiu.
2. O texto final das partes anteriores, obrigatório para a voz e a continuidade: os campos `texto:` de `viagem-ao-centro-da-terra/parte-1.html` e `parte-2.html` (extraia com um script pequeno, para não ler o SVG).
3. `docs/receitas/VIAGEM-CLASSICO.md` §2 a §4 e §6; `docs/PLANO-VIAGEM-CLASSICO.md` §5, §7 e §8; `docs/arquitetura/PEDAGOGIA-E-ARTE.md` §3.5 e §3.6.
4. Verne em francês, caps. [de tal a tal], pelo humor, pelos detalhes concretos e pela emoção: [caminho].

O QUE ESCREVER, em Markdown: capa (2 ou 3 parágrafos curtos, para quem já leu e para quem esqueceu, sem revelar o fim); um capítulo por seção, com título, subtítulo curto e engraçado e texto; as três páginas de laboratório (40 a 90 palavras: Axel chama a criança, faz a pergunta e dá um experimento de verdade para casa, seguro e com adulto), sem palavras marcadas; a mensagem do fim. Em cada capítulo, de 2 a 4 palavras-chave no formato `{{PALAVRA|SÍ • LA • BAS|emoji}}`.

COMO ESCREVER BEM (o que o dono mais cobra: "às vezes fico com a sensação que estamos escrevendo um resumo para quem já leu um texto completo")
- Cena inteira, com o motivo de cada gesto, onde estão, o que se vê e se ouve. 380 a 520 palavras por capítulo, 5 a 8 parágrafos. Frase curta e simples, com ritmo variado, para dar gosto na voz alta.
- Cada capítulo tem uma vontade de Axel, um assombro, uma risada com preparação e uma última imagem que faz virar a página. Nada de moral, nada de explicar o carinho.
- Comparações do mundo de uma criança brasileira de hoje. Uma palavra de ciência nova por página, explicada por uma comparação.
- Piada ou lembrança que depende de outra parte leva meia frase de lembrete: quem lê pode ter lido há semanas.
- Funciona para quem pula o laboratório: o capítulo seguinte usa a resposta numa frase, sem "você descobriu".
- A escaleta é o esqueleto, não o texto: não copie as frases dela. Detalhe seu que for melhor entra, desde que fatos, ordem, placar e fios continuem.
- Confira a lógica física: quem está onde, quem segura o quê, para que lado andam.
- Evite cacoetes de texto de máquina: trincas em toda frase, "não era X, era Y" repetido, comparações em cadeia, frase de efeito em todo fim de parágrafo.

PASSO A PASSO: escreva o primeiro capítulo de dois jeitos, só para você, e escolha o mais vivo; depois os outros em ordem, relendo o fim do anterior. Salve a cada dois capítulos: `bash tools/salvar.sh "texto: capítulos [x] e [y] da Parte [N] de Viagem" docs/cadernos/viagem-classico-parte-[N]-texto.md`. O arquivo abre com "**Onde parei**: ...", para outra pessoa continuar se você cair. No fim, releia como criança de 6 anos e como pai cansado, com atenção especial à segunda metade, e reescreva o que estiver chocho, confuso ou resumido.

DEVOLVA (curto): que está pronto, palavras por capítulo, fatos que mudou e dúvidas. Não cole o texto. Depois vêm notas de um leitor de fora para você aplicar.
```

### 7.2 Oficina de um laboratório
```text
Você é a OFICINA DO LABORATÓRIO [n] de um livro infantil interativo ("Viagem ao Centro da Terra", Parte [N]; repositório [caminho]): pesquisa a ciência, desenha o jogo, programa, faz a arte e testa. O jogo é para uma criança de 5 a 8 anos, num tablet de verdade e fraco (Redmi Pad 2), com um adulto ao lado. O dono do livro gosta dos laboratórios que nascem da história e têm espírito científico, e achou o 2 "posto à força". O seu tem de ser tão bom quanto os melhores.

LEIA ANTES
1. `docs/cadernos/viagem-classico-parte-[N].md`: os capítulos [x] e [y], as regras do texto e os conceitos dos laboratórios.
2. `docs/receitas/VIAGEM-CLASSICO.md` §4 e §5 inteiros: o crivo, a ponte com a história e a tecnologia.
3. As fichas prontas: `tools/laboratorios/calor/FICHA.md`, `camadas/FICHA.md`, `eco/FICHA.md`, e o §7 de `docs/cadernos/viagem-classico-parte-1.md`.
4. O código de `tools/laboratorios/eco/` e `tools/laboratorios/nucleo/`, modelos de organização e qualidade. [Outro jogo, se a técnica for parecida.]
5. Para a arte: `tools/arte/viagem-laboratorio-6.mjs`, `tools/arte/viagem-classico-parte-2.mjs` e `docs/ARTE-PELA-API.md` §4.

O CONCEITO (parta dele; pode melhorar, sem perder o coração): "[nome]"
- Por que os personagens precisam: [o que falta saber para dar o próximo passo]
- O verbo é [dois verbos]. [Etapas: brincar, palpite, prova, o assombro, a volta.]
- Degraus para jogar de novo: sobe o raciocínio, nunca a pressa. [ideias]
- NÃO PODE: [o que entregaria a história; o que é perigoso imitar]. "Meu tio", nunca "o tio"; QUENTE e FRIO, nunca "fresco". Hans fala uma palavra por vez.
- DIFERENTE DOS OUTROS: [gestos e objetos já usados]. Os laboratórios [a] e [b] estão sendo feitos ao lado por colegas: não invada.

REGRAS DO JOGO
- Tela inteira na moldura do livro, 800x1280 e 1280x800; botões de pelo menos 48 px; tudo jogável com o dedo, sem saber ler e no mudo. Sem pontos, relógio, vidas ou prêmio. Palpite que não se confirma vira surpresa. "Axel, faz você!" resolve qualquer passo. Fala curta (até ~14 palavras), com legenda; no máximo ~45 falas. 3 a 5 minutos, repetível.
- A física e as regras ficam num módulo sem tela, com testes no Node que provam a ciência certa (`testar.mjs`), e uma partida inteira por toques (`partida.cjs`): em pé e deitado, com erro de propósito, com a ajuda e com os degraus, falhando também se algum arquivo der 404.
- Poucas chamadas de desenho; use o `Palco`, que baixa a nitidez sozinho. Canvas 2D ou shader simples servem, com o mesmo acabamento de massinha.
- "Continuar a história" manda `parent.postMessage({acao:'seguir'}, ...)` e o ✕ manda `sair`, como nos outros.
- `dados.js` exporta `FALAS` ([quem, texto], quem = axel, tio ou hans). Crie `voz/indice.json` com `{}`. NÃO grave vozes: o coordenador grava no fim.
- `index.html` com barra de carregamento e "Tentar de novo", e a tela de carregamento com a arte do SEU jogo.

ARTE (autorizada pelo dono): depois do jogo funcionando com formas provisórias, escreva `tools/arte/viagem-laboratorio-[n].mjs` e gere em lote, com `--seco` antes e `--autorizado` depois. TETO SEU: US$ 0,45, no máximo 12 imagens aceitas e uma segunda tentativa por imagem. Sem vídeo. Olhe cada imagem. Massinha, com as fichas como referência; nada de texto pintado. Meu tio tende a sair triste: mande também `tio-feliz.webp`. Nenhum outro uso da API do Gemini. Sons: só os que já existem nos outros laboratórios, copiados para a sua pasta `som/`.

SEU TERRITÓRIO: `tools/laboratorios/[jogo]/`, `viagem-ao-centro-da-terra/laboratorios/[jogo]/` (gerado), `tools/arte/viagem-laboratorio-[n].mjs` e a linha que o gerador acrescenta em `docs/arte/gastos.csv`. Não mexa em `nucleo/`, em `package.json`, nos outros laboratórios, no livro nem em `docs/`. Monte só o seu: `node tools/build-laboratorios.mjs [jogo]`. Suba o seu servidor na porta [8124, 8125 ou 8126], guarde o número do processo e encerre só ele. Não lance outros agentes.

SALVE SEMPRE: a cada passo que funciona (no máximo a cada 20 minutos), atualize o "Onde parei" no topo da `FICHA.md` e rode `bash tools/salvar.sh "feat: laboratório [n] de Viagem, <o que funciona>" <os seus caminhos que já existem>`. Nunca use git de outro jeito nem empurre para a main.

ORDEM: 1) pesquisa curta (3 a 6 fontes) e ficha: a ideia em três linhas, roteiro, quando ela erra, ciência com fontes e simplificações assumidas, o que não pode e, em destaque, O QUE O TEXTO DOS CAPÍTULOS [x] E [y] PRECISA PLANTAR OU USAR; 2) passe o crivo da receita §5 com olhos de criança de 6 anos e corrija ANTES de programar; salve a ficha, porque o coordenador a lê nessa hora; 3) jogo do começo ao fim com arte provisória; 4) testes; 5) arte; 6) polimento: capturas nos dois tamanhos, olhadas uma a uma; 7) partida inteira de novo.

DEVOLVA (curto): o que ficou pronto, o que não foi conferido, gasto, atalhos de teste (`?fase=`) e o que observar no teste com a criança.
```

### 7.3 Leitor de fora
```text
Leia UM arquivo, inteiro e com calma: `[caminho]/docs/cadernos/viagem-classico-parte-[N]-texto.md`. É o texto da Parte [N] de um livro infantil interativo (adaptação de Júlio Verne), lido em voz alta por um adulto para uma criança brasileira de 6 anos. Não leia outros documentos do projeto, para não ganhar explicações que o leitor não terá. Não edite nada, não use git, não lance agentes. As marcações `{{PALAVRA|SÍ • LA • BA|emoji}}` são botões: leia só a palavra.

Leia três vezes, com três cabeças:
1. Criança de 6 anos: onde me perco? Que palavra ou passo não entendo? Quem está falando? Onde rio, onde fico com medo demais, onde canso?
2. Pai ou mãe lendo em voz alta à noite: frase que tropeça, fala confusa, piada que não chega, algo que eu não gostaria de ler para meu filho ou que ele poderia imitar com risco.
3. Revisor exigente: contradição de lógica, erro de ciência, erro de português, divisão silábica errada, placar QUENTE x FRIO (começa [placar]; confira cada mudança), trecho que parece resumo, cacoete repetido.

Devolva no máximo 20 notas, da mais importante para a menos: capítulo · trecho exato entre aspas · problema em uma frase · conserto já escrito. Se um capítulo está bom, não invente nota. No fim, em três linhas: o melhor momento, o capítulo mais fraco e por quê, e [se teria vontade de ler a próxima parte | se o fim da história satisfaz].
```

### 7.4 Crítico de imagem
```text
Você confere as ilustrações de um livro infantil (crianças de 5 a 8 anos), sem saber como foram feitas. Só leia; não edite, não use git, não lance agentes, não chame API.

Material em [caminho]: as gravuras, `viagem-ao-centro-da-terra/imagens/parte-[N]/*.webp` (abra cada uma com Read); o texto, os momentos e as legendas, no objeto `window.LIVRO` de `viagem-ao-centro-da-terra/parte-[N].html` (use grep e pule o SVG); as fichas dos personagens, `viagem-ao-centro-da-terra/biblioteca/referencias/personagens/`.

Regras: massinha, tudo com cara de massa; Axel e o tio são pardos, da mesma cor; Hans é ruivo, grande [e nunca sorri | e só sorri em ...]; nada de letra ou número pintado; ninguém triste demais, assustador, perigoso de imitar ou que lembre estereótipo; [o que só pode aparecer em tal gravura].

Para CADA imagem: quantas pessoas há; roupa, pele e cabelo; mãos e dedos; objetos que flutuam; letras espúrias; se a cena bate com o que o texto diz naquele momento; se ENSINA a ciência certa (ordem, tamanho, direção); se o rosto combina com a emoção; continuidade com as vizinhas.

Devolva só o que está errado, do mais grave ao menos: arquivo · problema · o que o texto diz · refazer ou tolerar, com o porquê. Máximo 15 itens. No fim, em uma linha, as imagens sem problema, a mais bonita e a que mais destoa. Não invente defeito para encher a lista.
```

## 8. Tropeços da Parte 2, para não repetir
| O que aconteceu | O que fazer |
| :--- | :--- |
| As oficinas disseram só no fim o que o texto precisava plantar | A ficha já traz isso, e o coordenador a lê antes das notas para a escritora |
| Uma gravura ensinava a ordem das camadas ao contrário | O pedido de arte de ciência descreve a posição de cada coisa; o crítico confere |
| 16 gravuras refeitas (~US$ 0,45) | Aceitável. Para mudar a forma, peça de novo **sem** a imagem antiga; para mudar um detalhe, edite a pronta |
| Imagens que faltavam (404) num jogo e a tela de carregamento de outro | A partida automática falha com 404, e a tela de carregamento é de cada jogo |
| Envio à `main` sem `HISTORICO.md` e `RETOMADA.md`: ❌ no GitHub | `tools/noite/entregar.sh` confere antes; deixe os dois em dia primeiro |
| Dois envios seguidos cancelaram a publicação do primeiro | Confira o site no ar só depois do último envio |
| Um agente encerrou o servidor do outro | Porta e processo próprios |
| "Zzz" e "Ronc" lidos ao pé da letra | `gravar-falas.mjs` já trata; fala de sono pede estilo próprio |
| O crítico reprovou 14 de 53 gravuras na Parte 3, quase tudo por falta de uma conta no pedido: quantos bichos, quantos pães, para que lado a água vai, quem está na jangada | Antes de pintar, releia cada pedido contra a escaleta com as perguntas do §7.4; o que o texto **conta**, a gravura mostra no mesmo número |
| Personagens muito pequenos numa cena aberta saíram outras pessoas | Ou grandes o bastante para ter rosto, com as fichas junto, ou sem gente |
| A API recusou (`PROHIBITED_CONTENT`) duas cenas inocentes: criança de pijama no chão e criança curvada com as mãos nos joelhos | Roupa de sempre e corpo em pé; não insista no mesmo pedido |
| Pedido de detalhe numa imagem pronta (`Repeat the FIRST reference image… ONE change`) | Funciona quase sempre, e custa o mesmo que uma nova |
| A oficina e o coordenador rodaram `--seco` ao mesmo tempo e criaram `voz/indice.json` | Inofensivo, mas espere a oficina terminar para gravar: a fala ainda muda |
| O Hugging Face recusou baixar o modelo do Whisper (429) | Baixe os arquivos do `faster-whisper-small` com `curl` para uma pasta e rode com `MODELO_WHISPER=<pasta>` |
| Outra sessão mexeu na mesma parte durante a noite (a Mini Enciclopédia trocou as palavras destacadas) | O montador apagaria o trabalho dela. Depois da 1ª entrega na `main`, edite o HTML direto e aposente o montador |
| Partidas de quatro ou cinco jogos ao mesmo tempo "travaram" | Sem placa de vídeo, o 3D desenha uns 2 quadros por segundo. Rode duas por vez e dê tempo; a do laboratório 7 passa de 2 minutos |
| O teste do laboratório 4 parou uma vez, sem repetir | Está no backlog (M-20); não perca a noite com isso |

## 9. Só da Parte 3
- **Termina a obra.** Leia no plano os fios do §5: todos se colhem aqui. O último capítulo já foi achado lotado por um leitor sem contexto.
- **Começo**: Axel sai da gruta de botas e cachecol, abre um olho, abre o outro: era um mar. O tio deixou escapar que amanhã embarcam.
- **Placar**: a Parte 2 acaba em FRIO 5 a 4. Pelo plano, o 22 dá ponto ao tio e o 24 a Axel, e o FRIO ainda estaria na frente quando o vulcão mostra que é QUENTE. A escaleta decide como o placar se resolve.
- **Lugar dos laboratórios**: o plano põe dois **dentro** de capítulos (no 23 e no 31), e a página da história não tem atividade. Mude o corte, como na Parte 2, para cada um ficar entre dois capítulos e responder ao que os personagens precisam.
- **Já usados nos seis primeiros**: lupa, ímã e potes com etiqueta (1); balança e caixa (2); lanterna em arco, sombra e cordão em roda (3); termômetro (4); camadas e fio de corte (5); batida, eco e cordão dobrado (6). O da bússola precisa de ímã: que o gesto seja outro. A "sombra de uma vara", ideia do plano, repete o 3.
- **A pista da bússola** é a mais difícil da obra: plante com clareza no 25 (a bola de luz passa rente a ela) e nas duas bússolas iguais da Parte 1, para a criança poder descobrir antes de Axel.
- **Cuidados**: a explosão sem material, preparo nem pavio, feita por Hans, com Axel longe; os monstros mergulham, nenhum morre; o vulto do 27 sem traço de bicho nem resposta; nada de crânio ou corpo humano; vulcão e tempestade com medida. Plano §6 a §8.
- **Hans sorri uma vez**, na despedida, em Stromboli. Avise o crítico de imagem.
- **Arte nova**: praia e mar de baixo, jangada, floresta de cogumelos, os dois répteis marinhos, a floresta sem sombra, Stromboli. Grauben volta no 31: a ficha `grauben.webp` já existe. Pinte os cenários primeiro, como referência das cenas.
- **"O que é de verdade?"**, o quadro que separa o real do inventado, entra no fim desta parte, e só dela (receita da obra §4).
- **A página dobrada fica fechada.** É decisão do plano.
- **Fatos e ciência**: só o que está ✅ na [pesquisa](../pesquisa/VIAGEM-AO-CENTRO-DA-TERRA.md); o que faltar, a oficina pesquisa e registra.

## 10. Pronto quer dizer
- [ ] Todas as páginas e gravuras abertas em 800 × 1280 e 1280 × 800, sem erro nem 404; palavras tocáveis e 🔄 Recomeçar funcionando.
- [ ] `npm run testar:laboratorios` e a partida inteira de cada jogo, já com as vozes, nos dois tamanhos.
- [ ] As três portas (abrir, sair, continuar) testadas no livro.
- [ ] Todas as falas transcritas pelo Whisper e as erradas regravadas, no máximo uma vez.
- [ ] `npm run conferir` sem erros; `HISTORICO.md`, `RETOMADA.md`, `BACKLOG.md`, plano e caderno em dia; gasto registrado.
- [ ] Rascunho (`rascunho: true`) na `main` e aberto **no site**, com os três jogos.
- [ ] Página de anotações publicada como artefato privado, com as decisões da noite no começo, salvar e recarregar testados, e o teste apagado. O link vai só no chat.
- [ ] Retomadas apagadas, servidores encerrados.
- [ ] Mensagem curta ao humano: o link do livro, o da página de notas, o que mudou no enredo, **o que não foi conferido** e quanto custou.

**Fica de fora**: a narração dos capítulos, que espera o texto aprovado, e publicar, que espera o "aprovado" dele.

**Depois da noite**: o que esta receita errou ou deixou de dizer se corrige aqui, no mesmo envio.
