# 📖 Receita de um Clássico Vivo (receita geral)

Como transformar uma obra-prima da literatura num livro interativo para crianças de 5 a 8 anos. Esta é a **receita geral**: vale para **qualquer** clássico, **qualquer** tipo de adaptação e **qualquer** agente (Claude, Gemini, Codex ou uma pessoa).

> **Receita geral × receitas específicas.** Cada obra exige decisões próprias. O que serve só para um tipo de adaptação ou para uma obra fica numa **receita específica** em `docs/receitas/`. Exemplo: *Dom Quixote* é uma obra enorme que precisou ser **muito resumida**, e tem um recurso visual próprio (as lentes da Realidade e da Imaginação). Essas regras estão em [`receitas/DOM-QUIXOTE.md`](receitas/DOM-QUIXOTE.md), **não** aqui. Na dúvida, a regra só entra nesta receita se valer para um conto de fadas de 10 páginas tanto quanto para um romance de 1.000.
>
> **Documento vivo.** Toda parte entregue termina com uma retrospectiva (fase 8). Cada lição nova entra no **Diário de lições** (§8) desta receita, se for geral, ou no da receita específica, se não for. Arquitetura e regras técnicas ficam no `AGENTS.md`; aqui fica o **processo**.

---

## 1. Princípios (valem para toda obra)

1. **Leitor de referência: uma criança de 6 anos ouvindo, ou lendo junto com um adulto** (`AGENTS.md` §3.5). Frases curtas, ordem direta, palavras do dia a dia, sem perder a beleza e o humor do original.
2. **Proteção da infância.** Muitos clássicos foram escritos quando a ideia de proteger a criança não existia como hoje. Adaptar é também trazer a obra para os valores de agora: sem violência como eixo, sem humilhação como piada, sem conteúdo adulto, sem medo gratuito, sem preconceito de raça, gênero, origem, religião ou deficiência, sem castigo cruel apresentado como justo. Mantenha o conflito, o perigo e a emoção que a história precisa; mude a forma. Registre cada decisão e o motivo.
3. **Fiel ao espírito, não à letra.** Cortar, fundir, simplificar e (em obras curtas) **acrescentar** cenas é permitido. Deixar a história sem pé nem cabeça, não: cada evento precisa de **motivo** e de **consequência** que a criança entenda.
4. **A interação nasce da história**, transforma a cena e, sempre que der, **alfabetiza**. Nada de placar, estrela, tempo-limite ou "errou" em vermelho (`AGENTS.md` §3.3).
5. **Ler vem primeiro.** Páginas calmas (só texto e toques na cena) são parte do ritmo, não falta de ideia.
6. **Uma parte por vez, do começo ao fim**, com paradas para o humano ler e aprovar.
7. **Economia**: a API paga só é usada com autorização do humano no prompt da sessão, no modo mais barato, com o gasto registrado (`AGENTS.md` §2.7). Vale para qualquer agente.
8. **Nunca quebrar o que está publicado.** O livro novo nasce como rascunho e só substitui o antigo depois de aprovado (§4).

---

## 2. Tipos de adaptação

Antes de tudo, diga **que tipo de adaptação** a obra pede. O tipo muda a fase 0 e boa parte da fase 1.

| Tipo | Quando | O desafio principal | Receita específica |
| :--- | :--- | :--- | :--- |
| **Condensação** | A obra é muito maior que um livro infantil (romances, epopeias) | **Escolher e resumir** sem perder o fio: o que entra, o que sai, como dividir em partes | [`receitas/DOM-QUIXOTE.md`](receitas/DOM-QUIXOTE.md) (o primeiro caso; serve de ponto de partida para outras obras longas) |
| **Adequação / ampliação** | A obra é curta (fábulas, contos de fadas, poemas) e a adaptação pode ficar **maior que o original** | **Atualizar** a obra para hoje e para a idade (§1.2) e, quando preciso, **desenvolver** cenas que o original só sugere, sem trair a moral, o tom e a estrutura | ainda não existe: escrever quando o primeiro livro desse tipo começar |
| **Transposição** | A obra muda de **lugar, época e personagens**, e fica com a **estrutura e o espírito** do original | Mapear cada episódio para um equivalente que faça sentido no mundo novo, sem perder o que torna o clássico venerado, e manter o original **presente dentro da história** para a criança chegar a ele | [`receitas/VIAGEM-AO-CENTRO-DA-TERRA.md`](receitas/VIAGEM-AO-CENTRO-DA-TERRA.md) (proposta, 2026-11-07: Verne na Antártida do futuro) |

Uma obra pode misturar os dois tipos (resumir uma parte, desenvolver outra). O que for decidido entra na receita específica dela.

---

## 3. Fase 0: o Mapa da Obra (uma vez por livro ou volume)

Antes da primeira página, escreva o mapa da obra (na receita específica ou no plano do livro, `docs/PLANO-<livro>.md`). Ele tem sempre:

1. **Fonte e tipo**: edição ou tradução de referência, domínio público, tipo de adaptação (§2).
2. **Mapa do original**: os capítulos, cenas ou estrofes, cada um com o episódio em uma linha e a decisão (**usar**, **fundir**, **cortar**, **desenvolver**) e o motivo.
3. **Divisão em partes**:
   - **7 a 9 páginas por parte** (capa + 6 a 8 capítulos nossos); **cada página conta um episódio**;
   - **uma parte = um arco**, com começo, meio e fim, de preferência num lugar ou numa situação;
   - as regras de **proporção** (quanto do original cabe numa página) dependem do tipo e ficam na receita específica.
4. **Fios da história (plantar e colher)**: cada personagem, promessa, objeto ou apelido que atravessa as partes, com **onde é plantado** e **onde é colhido**.
   - Ninguém resolve a história sem ter sido apresentado antes.
   - Nenhum fio fica solto.
   - A última página de uma parte e a primeira da seguinte precisam conversar (onde estão, por que estão ali, o que querem agora).
   - Fios bons rendem as melhores páginas e atividades: a criança se reconhece quando algo volta.
5. **Proteção da infância**: lista do que a obra traz de problemático (§1.2) e como cada ponto será tratado.
6. **Pesquisa com fontes** (regra do humano, 2026-11-08): todo fato (histórico, científico, sobre o original ou sobre traduções) é **conferido na internet** e anotado com a fonte em `docs/pesquisa/<OBRA>.md`, marcado como confirmado, corrigido ou ainda não confirmado. A memória do agente serve para ter ideias, nunca como fonte. Nada entra no texto do livro sem estar confirmado ali.
7. **Bíblias, antes da primeira imagem**: estilo da coleção (aquarela, guache, lápis de cor), fichas dos personagens e, se a obra tiver, o **recurso visual próprio** (em *Dom Quixote*, as lentes) com as regras dele.

🛑 O humano aprova o mapa antes da fase 1 da primeira parte.

---

## 4. Rascunho e publicação

- **Toda obra em produção** tem uma entrada em `assets/js/acervo.js` (`situacao: 'fila'` → `'rascunho'`). Na estante (`index.html`) ela aparece só como **capa-teaser com cadeado**; ao tocar, um aviso diz que o livro está sendo feito. Só entra no acervo o que já é rascunho ou vai virar rascunho em breve: nada de "próximos clássicos" vagos (regra do humano, 2026-10-25).
- **O rascunho é o próprio arquivo do livro** com `rascunho: true` no `window.LIVRO`: mostra o selo "Rascunho", lê só com a voz do aparelho em português (`?narracao=1` libera a narração gravada para a escuta da fase 6), não carrega traduções e guarda o progresso à parte.
- **O humano abre os rascunhos** em `sobre.html` (Para adultos → Livros em produção → chave "Mostrar os rascunhos", lembrada no aparelho).
- **Uma versão nova de uma parte já publicada** nasce num arquivo à parte (ex.: `parte-4-rascunho.html`, com `estante: null` no acervo) e a publicada continua no ar até a troca. A narração dela fica numa pasta própria (`pastaAudio: 'parte-4-rascunho'` no `window.LIVRO`; grava-se com `--parte 4-rascunho`). Na troca: arquivar a pasta `parte-N` antiga, renomear `parte-N-rascunho` para `parte-N` e tirar o `pastaAudio`.
- **Publicar antes das traduções** é possível (fase 7 depois): nos outros idiomas, o livro abre em português com um aviso (`AGENTS.md` §2.8).
- **Publicar** = tirar o `rascunho`, tirar a entrada do `acervo.js`, pôr a capa fixa na estante do `index.html` e a descrição no "Acervo" de `sobre.html`, e (com a narração pronta) pôr a parte em `partes` no `vozes.js`.

---

## 5. As fases de cada parte

```text
 1 Adaptação e texto ─► 2 Interações e visual ─► 🛑 3 Revisão humana ─► 4 Ilustrações e atividades
   (1a escaleta ✋)                                   (congela a estrutura)
 ─► 🛑 5 Revisão final ─► 6 Narração (API) 🛑 escuta ─► publicação ─► 7 Idiomas (API) ─► 8 Retrospectiva
    (congela o texto)
```
🛑 = parada: o trabalho só continua com o "aprovado" do humano. ✋ = pergunta rápida na mesma sessão.

Cada parte tem um **caderno** (`docs/cadernos/<livro>-parte-N.md`, modelo no §7.1) com o quadro das fases, as decisões e as notas do humano. **Comece toda sessão lendo o caderno da parte** e termine atualizando-o.

### Fase 1: Adaptação e texto em português
**1.0. Leitura obrigatória das partes já publicadas** (quando a obra já tem alguma parte publicada). Antes da escaleta, leia o **texto final** de todas as partes publicadas da obra (o português do `window.LIVRO` em `<livro>/parte-N.html`, ou o export limpo em `docs/traducao/fonte-<livro>-parte-N.json`), com **atenção especial ao final da parte imediatamente anterior**. O objetivo é que a parte nova continue a obra sem quebras, saltos, repetições ou incoerências:
- **estilo**: o tom do narrador, o tamanho das frases, o jeito de abrir capítulos e de convidar a criança para as atividades, as falas e os bordões dos personagens;
- **continuidade**: onde, quando e com quem a parte anterior termina; o que cada personagem sabe, quer e carrega; o que já foi explicado (não explique de novo) e o que ficou prometido (não esqueça);
- **repetições a evitar**: episódios, piadas, imagens e atividades já usados (a mesma mecânica de atividade pode voltar, mas não a mesma brincadeira);
- **palavras-chave já ensinadas**: quais repetir de propósito e quais seriam repetição sem motivo.
Registre no caderno, em poucas linhas, onde a parte anterior termina e as notas de estilo e continuidade que a parte nova precisa seguir. Na fase 3, o humano confere essa ponte.

**1a. Escaleta** (uma linha por página): página → episódio → trecho do original → o que acontece → que fio planta ou colhe. Mais a lista do que fica de fora (ou do que foi acrescentado) e por quê. **A escaleta é só de enredo: não proponha atividades nela** (regra do humano, 2026-12-01). As atividades são desenhadas numa segunda etapa por um agente especialista em alfabetização (fase 2).
✋ **Mostre a escaleta ao humano, numa página de anotações (§7.4), antes de escrever o texto.** Mudar a escaleta custa um minuto; mudar um texto pronto custa uma reescrita e, se já houver, tradução e narração de novo.

**1b. Texto**, direto no arquivo do livro, em rascunho (§4), e a entrada no `acervo.js` passa a `situacao: 'rascunho'`. O motor funciona sem arte ("Ilustração a caminho" e emojis nas camadas), então o humano já pode ler no tablet.
- **Capa**: obra + título da parte e um "Nesta parte da história…" de 3 parágrafos curtos, sem estragar surpresas.
- **Primeira página**: ponte com a parte anterior.
- **Cada página**: 2 a 4 parágrafos curtos; o título do capítulo também é lido (a "frase 0").
- **Palavras-chave**: 25 a 30 por parte, `{{PALAVRA|SÍ • LA • BAS|emoji}}`, sempre no texto (nunca na cena). Repita de propósito algumas das partes anteriores.
- **Palavras difíceis que fazem parte da história** ficam, explicadas no próprio texto ("os odres: grandes sacos de couro, cheios de vinho"). Nomes divertidos do autor ficam.
- **Falas** com travessão; evite abreviações com ponto (Sr., Mr.), que cortam a frase na leitura guiada.
- Se a página tem atividade, o texto **convida** a criança no ponto certo ("Ajude o bom Sancho a lembrar…").
- `npm run build` e conferência no Chromium (retrato e paisagem): texto inteiro visível, frases e palavras-chave funcionando.

### Fase 2: Interações e visual
**Atividades** (crivo no §6.2; uma obra pode ter outro foco e outro especialista, decididos pelo humano e escritos na receita dela, como os laboratórios de ciências e matemática de [*Viagem*](receitas/VIAGEM-CLASSICO.md) §5): **desenhadas por um agente especialista em alfabetização** (subagente de contexto limpo, com o olhar de alfabetizadora de [`ALFABETIZACAO-RECOMENDACOES.md`](ALFABETIZACAO-RECOMENDACOES.md)), numa etapa separada, **depois** da escaleta de enredo aprovada e sobre ela (regra do humano, 2026-12-01). O orquestrador não as propõe na escaleta. 3 ou 4 por parte, alternadas com páginas calmas (evite três páginas de atividade seguidas). Para cada uma: o que a criança faz, por que nasce da história, o que treina, o tipo no motor e como a cena muda. Um tipo de cartão novo é descrito aqui e programado na fase 4.

**Visual de cada página**: o que a ilustração mostra, os toques na cena (hotspots) e o que é **camada** × **ilustração inteira** (`AGENTS.md` §4.2). Se a obra tem um recurso visual próprio, planeje-o aqui seguindo a receita específica (em *Dom Quixote*, a tabela Realidade × Imaginação).

**Lista de arte**: cenas e camadas, referências e o que cada cena deve deixar livre para as camadas. Para a API, já escreva a lista `tools/arte/<livro>-parte-N.mjs` e rode `--seco` para saber o custo.

### 🛑 Fase 3: Revisão humana do texto e do plano
O humano lê o rascunho **no tablet, sozinho (sem a criança)**, na voz do aparelho, com o plano da fase 2 ao lado (no caderno), conferindo ritmo, clareza e interações. O filho só entra na obra já ilustrada (fase 5). Roteiro de observação no §7.3. As notas vêm pela página de anotações (§7.4), no prompt da sessão seguinte ou no chat, e o agente as registra no caderno.
- Depois dos ajustes, **a estrutura fica congelada**: número de páginas, ordem, numeração dos capítulos e nomes de arquivo. Mudar isso depois da arte gera renomeações em cadeia.

### Fase 4: Ilustrações e atividades
1. **Quem faz e com qual verba** (`AGENTS.md` §0.3): o humano escolhe o agente. Pela API paga (o único caminho do Claude; para o Gemini, quando a cota do plano Pro acabar), só com autorização expressa no prompt da sessão; antes, some o gasto do mês (`docs/arte/gastos.csv` + `docs/narracao/gastos.csv`) e confira o teto. O Gemini no Antigravity pode gerar direto, sem custo extra, enquanto a cota permitir. A lista de arte da fase 2, no caderno, serve para qualquer um dos caminhos.
2. **Rodadas** (`ARTE-PELA-API.md` §3 e §5):
   - rodada 1: as cenas sem dependência e as camadas soltas;
   - rodada 2: as variações (no caso de *Dom Quixote*, as Imaginações) e as camadas que usam a cena como referência;
   - rodada 3: só o que falhou, com o prompt corrigido.
   Olhe **cada** imagem antes de aceitar.
3. **Integração**: posicione as camadas **pela arte entregue**, não pelo plano; personagens em escala proporcional à perspectiva; camadas sempre em `.webp`.
4. **Programe** as atividades e os tipos de cartão novos.
5. **Teste** no Chromium/Playwright em 800 × 1280 e 1280 × 800, cada atividade até o fim (clique com `locator.click()`), o botão 🔄 Recomeçar e a virada de página. Mande ao humano capturas das páginas com atividade. Nas páginas de **gravuras sequenciais**, ouça também a página inteira: as gravuras trocam na ordem, no trecho certo, e no fim voltam à primeira com os cartões liberados (§6.2).

### 🛑 Fase 5: Revisão final
O humano lê o livro ilustrado (ainda rascunho) **com seu filho de 6 anos** no tablet. É aqui que a criança entra no processo: o pai observa as reações reais, o humor, o encantamento e a resposta ao toque. Ajustes pequenos entram na mesma sessão.
- Depois do "aprovado", **o texto fica congelado**: qualquer mudança custa regravar a narração e refazer as traduções.

### Fase 6: Narração em português (API)
Só com autorização no prompt da sessão (`TODO-NARRACAO.md`):
1. `npm run exportar:frases`, o **roteiro** (quem fala cada trecho) e o **elenco** (as mesmas vozes para os mesmos personagens em todo o livro).
2. Planeje com `--seco`. Grave com `--pagina-inteira` no Flex, as palavras-chave em grupos, e confira tudo no Whisper local (no máximo 2 tentativas).
3. Escreva `docs/narracao/qa-parte-N.md` com o que vale o humano ouvir (no rascunho, com `?narracao=1`).

🛑 **Escuta do humano.** Depois, a **publicação** (§4) e o `fim.proxima` da parte anterior apontando para esta.

### Fase 7: Outros idiomas (só com o português aprovado e autorização do humano)
1. **Traduções** (`AGENTS.md` §2.8): um agente por idioma, cada um no dia a dia de uma criança daquele idioma, com as palavras-chave silabadas no idioma e os cartões do tipo `ordem` adaptados. `npm run conferir:traducoes` sem avisos.
2. **Narração** de cada idioma, depois do "ok" do humano às traduções, com o mesmo fluxo da fase 6 (`--idioma`).
3. Sempre que der, a revisão de um leitor nativo (BACKLOG M-12).

### Fase 8: Fechamento e retrospectiva
- `npm run build`, os testes e a entrega na `main`: antes, **mescle a `main` do remoto na sua branch** (outro agente pode ter entregado algo em paralelo) e resolva os conflitos; se algum não tiver solução que preserve o trabalho dos dois lados, pergunte ao humano (`AGENTS.md` §6).
- Atualize o `docs/BACKLOG.md`, o `docs/HISTORICO.md`, o `docs/RETOMADA.md`, o caderno e o quadro do plano do livro.
- Some o que foi gasto na parte e informe ao humano.
- **Pergunte: o que aprendemos?** Toda lição nova entra no §8 (geral) ou no diário da receita específica.

---

## 6. Regras de ouro por área

### 6.1 Texto
- Uma ideia por frase. Verbos concretos, imagens vivas ("como um rio vermelho"), diminutivos e humor cabem.
- Evite arcaísmos e palavras de livro antigo (vossa mercê, donzela, estalagem, desventurada, carmesim), ênclises e mesóclises rebuscadas e adjetivos empilhados.
- **Qualidade literária antes da concisão** (decisão do humano, 2026-12-25): o texto não pode parecer um resumo para quem já conhece a história. Se o motivo de um gesto ou a graça de uma piada só existe na cabeça de quem escreveu, falta texto.
- Todo evento responde a três perguntas da criança: **por que** aconteceu, **o que** aconteceu e **o que mudou** depois.
- Histórias dentro da história quase sempre saem; quando ficam, saem resumidas numa fala curta e **com o conteúdo do autor** (se no original ela é fantasia, continua fantasia: nada de explicações "realistas" inventadas).
- **A segunda metade da parte merece o mesmo cuidado da primeira.** Na nova Parte 4 de Dom Quixote, o humano sentiu a qualidade cair do meio para o fim ("cansativa"). Antes de entregar, releia as últimas páginas como se fossem as primeiras: cada uma com uma graça própria, sem lição de moral pendurada no fim, sem explicar o que a cena já mostra. Uma página que passa de 5 parágrafos provavelmente são **duas** (e ganha uma ilustração a mais).
- **Mensagens sobre emoções, com cuidado**: a história não pode ensinar a "pular no medo". O medo **protege** e deve ser escutado quando o perigo é real; a lição boa é sobre o medo **exagerado**, que inventa monstros: parar, respirar e olhar com calma para descobrir o que é de verdade (o Cavaleiro do Lago, Dom Quixote, Parte 4). Coragem com motivo bom (ajudar alguém), nunca por riquezas.
- **Não explique o óbvio**: a criança sabe o que é uma ilha; um personagem adulto estranhando uma palavra banal soa falso (o "Ilha se come?" de Teresa saiu).
- **Tratamentos carinhosos**: personagens que se gostam se chamam com carinho ("minha Teresinha", "meu bem"). Um vocativo seco repetido ("mulher!") soa ríspido ou machista para o leitor de hoje.
- **Comando da atividade em quadro separado (regra mandatória, 2026-10-25)**: o convite ou instrução da atividade (ex.: "Descubra as letras...") **nunca** deve entrar no meio dos parágrafos da narrativa. Ele fica num campo próprio da página (`comandoAtividade: '...'`), exibido num quadro destacado (`.quadro-atividade`), de leitura opcional, com um botão de alto-falante (🔊) exclusivo que só fala ao ser tocado. A narração automática da página ("Ouvir Página") **nunca** lê o comando da atividade.

### 6.2 Atividades: o crivo e o padrão ouro
**O crivo** (todas as respostas precisam ser "sim"):
1. Nasce de algo que **acontece na história** naquela página?
2. A criança **ajuda um personagem** a fazer algo que a história precisa?
3. A cena **muda de verdade** quando ela termina?
4. Treina alguma coisa: **leitura, sílabas, letras, contagem** ou, no mínimo, observação de causa e efeito?
5. É **curta** (até 5 toques, cerca de 1 minuto) e o erro gera só uma **dica gentil**? (Exceção decidida pelo humano: as **pegadinhas** do tipo `pedido` recomeçam a brincadeira, sempre com uma fala engraçada que explica o porquê.)
6. **A criança precisa ler (ou contar, ou observar) para acertar?** Se tocar em qualquer cartão já funciona, não há aprendizado (o 1º piquenique da nova Parte 4 de Dom Quixote foi reprovado por isso). Cartões de leitura vão **sem emoji**, que entregaria a resposta.

**Contagem**: só quando contar é algo que um personagem **precisa** fazer na história (as cabras atravessando o rio uma a uma), nunca "conte os tesouros" decorativo. Confira na arte se a quantidade desenhada é **exatamente** a que a voz diz.

**A recompensa**: nas páginas com atividade, a variação mágica da cena (em Dom Quixote, a Lente da Imaginação) fica **trancada até a criança acertar** (regra do humano, 2026-10-25; o motor faz sozinho, `AGENTS.md` §2.5).

**Padrão ouro: a assinatura da carta** (*Dom Quixote*, Parte 3, cap. 18, nota 10 do humano). Sancho esqueceu a carta e não lembra como Dom Quixote assina; a criança toca nas palavras na ordem certa: O CAVALEIRO DA TRISTE FIGURA.
- O problema vem da história; a criança ajuda um personagem.
- O que ela manipula são palavras de verdade, que ela lê.
- Retoma algo que ela já conhece (o apelido de uma parte anterior): reconhecimento e orgulho.
- Cada palavra é falada ao ser colocada (ouvir + ver = ler).
- Ao completar, a cena muda ("Sancho lembrou!") e a história segue.
- Funciona em todos os idiomas (a tradução pode ter outra quantidade de palavras).

**Cardápio de mecânicas**:
| Mecânica | O que treina | Tipo no motor | Exemplo |
| :--- | :--- | :--- | :--- |
| Ordenar as palavras de uma frase curta (até 5) | leitura de palavras, ordem da frase | `ordem` | assinatura da carta ⭐ |
| Juntar sílabas para formar uma palavra | consciência silábica | `ordem` com sílabas (testar) | (ideia) uma palavra que um personagem inventa |
| Contar com a voz | números | `contagem` | as cabras no barco |
| Revelar o que está escondido | observação, causa e efeito | `camadas` com `ate` | o sopro na poeira, o sol na noite, a bengala |
| Montar a cena com as palavras do texto | vocabulário (palavra ↔ coisa) | `camadas` | a mesa dos pastores, a mala |
| Achar a palavra da figura entre pegadinhas quase iguais | leitura atenta (PÃO × PIÃO, QUEIJO × QUEIXO) | `pedido` | o lanche de Sancho (Dom Quixote, Parte 4) |
| Montar uma palavra letra por letra | letra e som | **tipo novo** (a criar) | (ideia) uma gráfica, um bilhete |
| Disparar um efeito físico da história | causa e efeito | `acao` / `camadas` + efeito | o VENTO nos moinhos, a cambalhota |

Varie as mecânicas dentro da parte.
- **Antes de desenhar as atividades de uma parte, leia [`ALFABETIZACAO-RECOMENDACOES.md`](ALFABETIZACAO-RECOMENDACOES.md)**: diagnóstico das atividades da coleção, princípios (pista inequívoca, uma habilidade por atividade, erro que ensina, progressão), cardápio por habilidade com exemplos no motor (inclusive a `escolha` guiada) e checklist.
- **Banido**: cartões que só fazem a cena tremer e celebrações soltas (tipo `livre`).
- **Ilustrações cumulativas** pedem ordem fixa (`progressivo`). Escolher a etapa pela **quantidade** de itens usados troca a cena errada. Se a ordem for livre, use camadas independentes.
- **Gravuras sequenciais seguem a narração** (pedido do autor, Issue #78, vale para toda obra): numa página com **várias gravuras em sequência** (as etapas de uma atividade `progressivo`, `ordem` ou `pedido`, cada uma com a sua ilustração), a narração da página conduz a cena. Cada gravura aparece quando a leitura chega ao trecho da história que ela mostra; a atividade fica esperando (cartões esmaecidos, "🎧 Ouvindo a história…") e, no fim da narração, a cena volta à **primeira gravura** e só então os cartões se soltam. Ao programar a página, **leia o texto olhando as gravuras** e declare onde cada etapa começa em `cena.narracaoEtapas` (uma entrada por etapa: o id da frase, `'p6-s5'`; o número do parágrafo; ou `{ frase, palavra }` quando várias etapas cabem na mesma frase). Prefira a frase em que a ação da gravura **acontece** (o "Plof!" do tombo), não a primeira vez que a palavra do cartão aparece. Sem o campo, o motor procura a palavra de cada cartão no texto, o que serve de rascunho mas erra quando a palavra não está no texto ou vem cedo demais. Detalhes: `AGENTS.md` §2.2.1. Teste ouvindo a página inteira (Fase 4, item 5).
- **Animação que a história anuncia dispara com a narração** (pedido do autor, Issue #80, vale para toda obra): se o texto diz o momento da ação (o "ZUP!" da flecha, o "PLOF!" do tombo) e a página tem uma animação para ela, a narração dispara a animação nesse ponto, com a atividade esperando, como nas gravuras sequenciais. Declare em `cena.narracaoAcoes` (`{ em: { paragrafo: 3, palavra: 'ZUP' }, acao: 'atirarFlecha' }`) e calibre a duração da animação pelo tempo da frase seguinte (o acerto deve cair perto do "TUC!" do texto). Depois da história, a criança pode repetir a ação. Detalhes: `AGENTS.md` §2.2.1.
- **Proibido sons robóticos em animações**: nunca sintetize efeitos auditivos de cena (`createOscillator`, ruído procedural) para animações. Todo efeito sonoro de animação deve ser **áudio real** buscado em bancos públicos CC0 / domínio público, salvo em `<livro>/audio/efeitos/*.mp3`, cortado limpo (zero estalo) e conferido de ouvido via `read_file`.

### 6.3 Ilustração
- **Modelo padrão (desde 2026-12-13)**: **Nano Banana 3** (`image-generator` nativo no Antigravity sem custo extra dentro da cota do plano Pro, ou `gemini-nano-banana-3` via API Batch a ~US$ 0,017/img — metade do antigo Nano Banana 2; detalhes completos e cuidados em [`ARTE-PELA-API.md`](ARTE-PELA-API.md) §4.4).
- O estilo visual segue a receita de cada obra (aquarela/guache com lápis de cor em Dom Quixote; diorama de papel recortado 3D em Robin Hood; `AGENTS.md` §4.1). **Sempre reforce textura artesanal orgânica** nos prompts e ancore nas referências prontas da obra para evitar acabamento liso/artificial.
- Gere primeiro a cena-base e depois as variações e ajustes como **edição cirúrgica por objeto** dela (preserva 95%–99% da câmera, luz e `hotspots`), passando as fichas e cenas aprovadas como referência.
- **Camadas e sprites multi-quadro**: pela API do Nano Banana 3 há suporte a PNG RGBA transparente nativo e decomposição em camadas; no **Antigravity nativo** (saída `.jpg` sem alfa), continue pedindo **fundo magenta puro `#FF00FF`**, nunca branco, e recorte com `tools/recortar-camada.py` (`--sem-rosa`, `--sem-contorno`). Para animações orgânicas em 2–3 quadros (`repouso → meio → ação`), gere os quadros por edição cirúrgica alinhada e recorte todos pela **caixa delimitadora unificada (união)** para não "pular". No código, a camada sempre aponta para o **`.webp`**.
- **Panorâmicas largas**: pela API use `proporcao: '4:1'` (`2K`); no Antigravity nativo (limite `16:9`), use a técnica de **ponte de inpainting entre faixas-âncora** (`ARTE-PELA-API.md` §4.4) com costura *feather* cosseno — custo zero e emenda invisível.
- Diga o que **não** pintar onde vai uma camada; peça objetos **seguros nas mãos** (senão flutuam); diga quais animais e pessoas estão na cena (o modelo acrescenta personagens recorrentes).
- Sem texto legível na imagem. Nunca achatar recortes numa cena pronta.
- Personagens novos nascem numa página e servem de referência para as seguintes; isso define a ordem das rodadas.
- **Continuidade (fantasias, montarias, objetos)**: recorte o personagem da arte aprovada, passe o recorte como referência e mande **copiar** ("EXACTLY as in the second reference image (copy them)"); para consertar uma imagem quase boa, peça uma **edição** dela ("Repaint the first reference image EXACTLY ... ADD ONLY ..."). Detalhes e o que deu errado: `ARTE-PELA-API.md` §4.3.
- **Quem está na cena da história está na ilustração** (o padre que acompanha a viagem não pode sumir de uma página), e cada um com a sua montaria.
- **Olhe cada imagem também como um adulto atento**: nada que lembre símbolo de ódio, violência ou grupo real (o lençol branco com capuz pontudo dos "magos" da Parte 4 de Dom Quixote veio parecendo a Ku Klux Klan e foi refeito). Fantasia caseira = chapéu de papelão e cabeça descoberta.
- Monstros e seres mágicos com a atmosfera da obra; descreva o rosto ("gentle face, kind ordinary eyes"), nunca assustador para a idade.

### 6.4 Narração
- **Página inteira** num pedido só, com a narradora e uma voz por personagem, a mesma em todas as partes do livro.
- **Voz de criança por descrição é bloqueada** pela API: use a voz mais jovem da biblioteca. Não tente contornar.
- **Poupar o limite de 100 pedidos por dia** (o dia vira às 07:00 UTC; cada pedido conta igual, curto ou longo, então prefira poucos pedidos grandes):
  - **Palavras-chave**: até 25 por pedido, de **várias partes juntas** (`--parte 2,3,4`); o corte é por script, com o Whisper local. Quatro pedidos cobrem ~90 palavras. As que o crivo recusar (corte errado) sobram para **um** pedido de repescagem por idioma; `--so-cache` refaz só o corte de um grupo já pago, sem pedido novo.
  - **Narração**: os blocos (narradora + no máximo 1 personagem, limite da API) **atravessam as páginas** (`--max-letras`, padrão 3500): a página só é montada e salva quando todos os blocos que a tocam estão prontos. O que força um bloco novo é a entrada de um segundo personagem; peças curtas de personagens que se alternam (Sancho × Dom Quixote) são o que mais custa.
  - **Regravação só com defeito de verdade** (`--retentar-acima`, padrão 2 palavras diferentes numa frase): uma palavra fora do lugar vai para a escuta do humano, não para um pedido a mais.
  - Cache de blocos (`.cache-narracao/`, fora do git): nada pago é pedido de novo. Cota diária esgotada → o script termina com **código 75** e `COTA_DIARIA_ESGOTADA`; é só rodar o mesmo comando depois das 07:00 UTC (`tools/gravar-fila-traducoes.sh` reúne a fila das traduções).
  - Antes de começar, conte os pedidos no `--seco` e compare com o que resta da cota do dia.
- A conferência é **local** (Whisper). A API paga só produz vozes.
- Nomes estrangeiros com pronúncia anotada (`TODO-NARRACAO.md` §5).
- **Prevenção de chiados e estalos (clicks/pops) entre frases e páginas**:
  - No motor (`livro.js`): o elemento `<audio>` da narração precisa ser explicitamente pausado (`narrador.pause()`, `src = ''`, `load()`) no evento `onended` e durante o intervalo de silêncio entre frases (150–250 ms). Deixar o áudio sem pausar mantém o DAC do dispositivo aberto gerando chiado de fundo; a troca abrupta de `src` provoca estalo (transiente DC).
  - Nas ferramentas de áudio (`tools/otimizar-audio.mjs`, `tools/gravar-narracao.mjs`): **nunca cortar ou concatenar em degrau reto**. Aplicar obrigatoriamente janela de suavização (rampa Hann de fade-in e fade-out de 10 ms) nas bordas de cortes por limiar de silêncio e nas junções de blocos gerados por TTS, evitando degraus bruscos entre o piso de ruído da síntese neural e o silêncio digital absoluto.
  - **Eliminação de ruído branco (hiss) e rajadas finais de cauda (`tools/audio_gate.py`)**: a síntese neural (Gemini TTS) produz ruído estático de alta frequência (4 kHz a 12 kHz) nos silêncios intermediários e, frequentemente, um pacote de ruído anômalo de volume máximo (pico 32.768, RMS > 10.000) nos últimos 150–200 ms após a fala terminar (soando ao ouvido humano como se o player estalasse/chiasse ao desligar). A ferramenta `tools/audio_gate.py` detecta e zera essa cauda espúria com rampa Hann suave (30 ms) e silencia pausas internas > 70 ms, mantendo 100% intacta a energia da fala e preservando rigorosamente a duração original (`preserve_length: true`) para não desalinhar a marcação de frases em `paginas.json`.

### 6.5 Traduções
- Só depois do português aprovado.
- O `hash` de cada página mostra o que ficou desatualizado (`npm run conferir:traducoes`).

### 6.6 Engenharia
- Um motor só (`assets/js/livro.js`); cada parte é só configuração. Melhoria no motor vale para todos os livros.
- `npm run build` depois de mudar HTML, classes, ícones ou imagens; nunca edite `sw.js` à mão.
- Conteúdo antigo é arquivado (`docs/arquivo/`, `imagens/acervo/` ou o histórico do Git), nunca apagado sem substituto.

### 6.7 Custos de referência (out/2026)
| Item | Custo real | Observação |
| :--- | :--- | :--- |
| Arte de uma parte pela API (~22 imagens, Batch) | ~US$ 0,80 | ~US$ 0,037 por imagem aceita, já com as refeitas |
| Narração em português de uma parte (Flex) | ~US$ 0,08 | páginas inteiras + palavras-chave |
| Narração de uma parte em outro idioma | ~US$ 0,08 por idioma | |
| Traduções (agentes) | US$ 0 | sem API paga |
| **Parte completa em 4 idiomas** | **~US$ 1,20** (≈ R$ 7) | teto do humano: `AGENTS.md` §2.7 |

---

## 7. Modelos

### 7.1 Caderno da parte (`docs/cadernos/<livro>-parte-N.md`)
```markdown
# Caderno — <Livro>, Parte N: <título>
Arquivo: <livro>/parte-N.html (rascunho: sim/não) · Trecho do original: … · Nossos capítulos: …

| Fase | Situação | Data | Commit/PR | Gasto |
| :--- | :--- | :--- | :--- | :--- |
| 1 Adaptação e texto | ⬜ / 🟡 / ✅ | | | — |
| 2 Interações e visual | | | | — |
| 3 Revisão humana 🛑 | | | | — |
| 4 Ilustrações e atividades | | | | US$ |
| 5 Revisão final 🛑 | | | | — |
| 6 Narração (pt) + escuta 🛑 | | | | US$ |
| Publicação | | | | — |
| 7 Idiomas (en, fr, es) | | | | US$ |
| 8 Retrospectiva | | | | — |

## 0. Onde a parte anterior termina (leitura obrigatória da fase 1.0)
Partes lidas: … · Como a anterior termina: … · Notas de estilo e continuidade: … · O que não repetir: …
## 1. Escaleta
| Pág. | Capítulo nosso | Episódio | Original | O que acontece | Fio (planta/colhe) |
## 2. O que ficou de fora (ou foi acrescentado) e por quê
## 3. Atividades (crivo do §6.2)
## 4. Visual de cada página (e o recurso próprio da obra, se houver)
## 5. Notas do humano e o que mudou
## 6. Arte (lista, rodadas, refeitas, gasto)
## 7. Narração (elenco, QA, gasto)
## 8. Traduções
## 9. Lições (para a receita geral ou a específica)
```

### 7.2 Prompt para abrir uma sessão (qualquer agente)
```text
Leia AGENTS.md, docs/RETOMADA.md e o caderno docs/cadernos/<livro>-parte-N.md.
Faça a(s) fase(s) <X> da Parte N, seguindo docs/RECEITA-CLASSICO-VIVO.md, a receita específica
docs/receitas/<LIVRO>.md e o plano docs/PLANO-<…>.md.
Minhas notas da revisão: <…>            (quando houver)
Autorizo a API paga do Gemini para <produzir X da Parte N>, até US$ <teto>.   (só se for usar a API: fases 4, 6 e 7)
Ao terminar, mescle a main do remoto, resolva os conflitos e entregue na main.
Pare na próxima parada 🛑 e me diga o que ler.
```

### 7.3 Roteiro de observação para o humano (fases 3 e 5)
- Ao fim de cada página, peça à criança para **recontar** com as palavras dela. Onde ela travou?
- Alguma pergunta do tipo **"por que ele fez isso?"** ou **"quem é esse?"** Isso indica evento sem motivo ou personagem não apresentado.
- Alguma **palavra** fez a leitura parar? Algo assustou ou incomodou a criança (ou você)?
- Alguma página **longa demais** (a criança se dispersou)?
- Na atividade: ela **quis** fazer? Entendeu **sem ajuda**? Ficou **frustrada**? Pediu para **repetir**?
- A ligação com a parte anterior faz sentido? O estilo é o mesmo das partes já lidas? Algo se repetiu ou ficou incoerente? O fim dá vontade de ler a próxima?
- Fase 5: as ilustrações **surpreendem**? Alguma imagem contradiz o texto?

---

### 7.4 Página de anotações: como o humano revisa (decisão do humano, 2026-12-25)
**O que espera a leitura dele não é entregue como `.md`.** O Claude entrega um **artefato** em que ele anota ao lado de cada trecho. Vale para escaleta, texto em rascunho, plano de laboratório ou de arte e qualquer outra parada ✋ ou 🛑 de leitura. O caderno continua sendo o registro; a página é onde ele lê e responde.

**A página tem**:
- um campo de anotação em **cada** trecho que se possa mudar, e um por capítulo inteiro;
- as decisões que esperam por ele no começo, com botões de resposta e a recomendação;
- "Aprovo" por capítulo e uma anotação geral;
- notas salvas sozinhas **no servidor do artefato** (capacidade `db`, coleção `notas`), nunca só no navegador: ele troca de aparelho sem perder nada;
- letra grande e botões de 48 px, em celular, tablet e computador.

**O caminho**:
1. Escreva o conteúdo no caderno. Para escaleta, `python3 tools/anotacoes/gerar-escaleta.py <caderno> <saida.html>` monta a página; para uma parte com texto e gravuras, `node tools/anotacoes/gerar-texto.mjs`; para a ficha de um laboratório, `node tools/anotacoes/gerar-ficha.mjs`; para outro material, parta do mesmo `tools/anotacoes/modelo-escaleta.html`.
2. Crie o artefato **privado**, declare `db` e teste salvar e recarregar.
3. Entregue o link no chat, com as decisões em uma linha cada. **O link não vai para o repositório**, que é público; para achar a página depois, procure pelo título entre os artefatos dele.
4. Quando ele disser "anotei", leia **todas** as notas (`db_list` da coleção `notas`), diga o que entendeu, aplique no caderno e registre lá o que mudou.
5. Versão nova da página: mesmo artefato e mesmo link, com a resposta a **cada** nota no começo ("Suas notas e o que mudou"). As notas novas vão para outra coleção (`notas-v2`, `notas-v3`…; o gerador recebe o número da versão), para as antigas não caírem no trecho errado. **Nunca apague nota dele.**

Agente sem artefatos (o Gemini no Antigravity, por exemplo) usa o melhor meio que tiver para ele anotar por trecho e avisa que faltou a página.

---

## 8. Diário de lições gerais (mais recente primeiro)

As lições que só valem para *Dom Quixote* ou para a condensação de obras longas estão no diário de [`receitas/DOM-QUIXOTE.md`](receitas/DOM-QUIXOTE.md).

| Data | Lição | Origem | Virou regra em |
| :--- | :--- | :--- | :--- |
| 2026-12-14 | **Proibido sons robóticos/sintetizados em animações de cena**: efeitos auditivos de animações devem ser sempre **áudios reais** de bancos públicos CC0/domínio público em `<livro>/audio/efeitos/*.mp3`, conferidos de ouvido com `read_file` | humano (Robin Hood, Parte 6) | §6.2; `AGENTS.md` §2.1; `DIRETRIZES_ROBIN_HOOD.md` §11.1; `EQUIPE-SWARM.md` §3 |
| 2026-12-01 | **Escaleta é só enredo; atividades são de um especialista em alfabetização, numa segunda etapa**: a primeira escaleta da P4 de Robin Hood veio com atividades propostas pelo orquestrador, e o humano pediu para separar: primeiro o enredo aprovado, depois o especialista desenha as atividades sobre ele | humano (Robin Hood, P4) | §5 (fases 1a e 2) |
| 2026-11-28 | **A animação anunciada no texto dispara com a narração, e interjeição curta de personagem fica com a narradora**: a flecha da pág. 5 de Robin Hood P2 só voava no toque do cartão, enquanto a narração dizia "ZUP!" sem nada acontecer; e o "Aaa… aaa…" dado a Robin no roteiro fez o TTS ler a página quase toda na voz dele. | Issue #80 (autor) | §6 (item acima); `AGENTS.md` §2.2.1 e §2.6; `TODO-NARRACAO.md` §11 |
| 2026-11-28 | **A narração conduz as gravuras sequenciais**: numa página com várias gravuras em sequência ligadas a uma atividade, a criança que só ouvia a história via a primeira gravura o tempo todo (as outras só apareciam tocando nos cartões). Agora cada gravura entra no trecho narrado que ela mostra, a atividade espera a narração e, no fim, a cena volta à primeira gravura antes de soltar os cartões. Toda página nova desse tipo declara `cena.narracaoEtapas` lendo o texto com as gravuras na mão | autor (Issue #78, Robin Hood P1 cap. 6) | §6.2, `AGENTS.md` §2.2.1 |
| 2026-11-22 | **Proibição absoluta de recorte pulsante do background e velocidade natural de `.anim-girar` (12s)**: nunca recortar um pedaço da própria imagem de fundo (`pN-real.webp`) para animá-lo com `anim-pulsar` (cria distorção artificial de vinheta sobre o fundo); toda camada animada deve ser um sprite independente gerado em fundo magenta `#FF00FF`, sobreposto ao cenário sem duplicação por baixo e com movimento físico real (`girar`, `balanco`, `flutuar`). Rodas d'água giram em `12s` (e não `3s`) | humano (Robin Hood, Parte 1 v2) | `assets/css/livro.css`, `DIRETRIZES_ROBIN_HOOD.md` §11 |
| 2026-11-22 | **Especificidade CSS de `.camada-entrou` bloqueava animações contínuas (`.anim-*`) e Jekyll/Liquid quebrava o deploy do GitHub Pages ao encontrar `{{PALAVRA|` em `.md`**: em `assets/css/livro.css`, `.camada.camada-visivel.camada-entrou > .camada-arte` (4 classes) vencia `.anim-girar > .camada-arte` (2 classes) e travava a roda d'água e o pergaminho após 0,45s; corrigida a especificidade para `.camada.anim-* > .camada-arte` vencer e não aplicar `camada-entrou` quando a camada já tem `anim`. Na raiz do repo, `.nojekyll` é obrigatório para o GitHub Pages publicar direto sem o Liquid falhar nas tags `{{...}}` dos docs | humano + `@engenheiro-ci-animacao` (Robin Hood, Parte 1 v2) | `assets/css/livro.css`, `assets/js/livro.js`, `.nojekyll`, `DIRETRIZES_ROBIN_HOOD.md` §11–12 |
| 2026-11-21 | **Geometria 2D/3D em camadas animadas e porte etário dos jovens do bando**: camadas que giram em 2D no plano da tela (`anim-girar`, como a roda d'água do moinho) exigem que a parede de encaixe no cenário seja desenhada 100% frontal (paralela à tela, nunca em perspectiva oblíqua 3D) e com contato físico real (pás mergulhando na água); personagens jovens que participam de missões (como Grilo) devem ter porte de ~11–12 anos (altura no peito do pai), nunca aparência de criancinha pequena. Pipeline de arte estruturada com 3 especialistas (`@ilustrador-hydrogen` + `@animador-hydrogen` + `@critico-arte-hydrogen`) | humano (Robin Hood, Parte 1 v2 — PoC do Diorama de Papel) | `DIRETRIZES_ROBIN_HOOD.md` §11 |
| 2026-11-21 | **Produção literária em 3 camadas (Diretor Estratégico + Redator Hydrogen + Lapidador Claude Opus 5.5, 1 capítulo por vez)**: separar a direção dramática/estrutural (Jornada do Herói, causalidade física, trava de 4 parágrafos curtos de ~180 palavras) da redação inicial rápida (Hydrogen/`flash`) e da lapidação poética/sensorial exclusiva (Claude Opus 5.5) elevou drasticamente a beleza literária para 6 anos sem deixar os capítulos longos nem perder a coerência | humano (Robin Hood, Parte 1 v2) | `DIRETRIZES_ROBIN_HOOD.md` §10 |
| 2026-11-21 | **Diversidade sem rotulagem racial assimétrica no texto**: num livro infantil ilustrado, não descrever a cor da pele no texto apenas para a personagem negra enquanto personagens brancos ficam sem marcação racial; a representatividade brilha nas ilustrações e o texto apresenta todos pelo estilo, presença e ação | humano (Robin Hood, Parte 1 v2) | `DIRETRIZES_ROBIN_HOOD.md` §2 |
| 2026-11-08 | Fatos citados de memória pelo agente tinham erros e lacunas (a causa da bússola em Verne, a Estação Vostok "desativada" que acabou de ganhar prédio novo, as licenças das fotos do USAP que proíbem cortar a imagem). Toda afirmação é conferida na internet e registrada com a fonte | humano (Viagem ao Centro da Terra, fase 0) | §3 item 6, `docs/pesquisa/` |
| 2026-10-26 | Ruído branco / hiss persistente e estalo ao desligar o áudio vinham do piso estático do sintetizador neural (4–12 kHz) nas pausas internas e de uma rajada anômala de volume máximo deixada pelo TTS nos últimos 150 ms de cada página (`tail burst`). Criada/aprimorada ferramenta `tools/audio_gate.py` com atenuação espectral e zeramento de cauda espúria com rampa Hann suave | escuta do humano (Parte 2, p2) | §6.4, `AGENTS.md` §2.6 |
| 2026-10-26 | Chiado e estalos entre frases na narração eram provocados por falta de `narrador.pause()` no `onended` (mantendo o DAC ligado) e cortes secos sem rampa de fade de 10 ms (Hann window) nas ferramentas de áudio | escuta do humano (Dom Quixote, Parte 4) | §6.4, `AGENTS.md` §2.6 |
| 2026-10-26 | Uma parte grande (220 frases, ~50 blocos) não coube na cota de 100 pedidos por dia, já gasta em parte na véspera; o cache de blocos salvou o que foi pago. Palavras curtas se cortam mal em grupo | narração (Dom Quixote, Parte 4 nova) | §6.4 |
| 2026-10-26 | A moral "quem pula no meio do medo encontra maravilhas" incentivaria a enfrentar um medo real: o medo protege; a lição é sobre o medo exagerado e olhar com calma | humano (Dom Quixote, Parte 4 nova) | §6.1 |
| 2026-10-25 | Contagem que não nasce de uma necessidade da história ("conte os tesouros") é bestinha; e a arte precisa ter exatamente a quantidade que a voz conta (vieram 4 peixes para "três peixinhos"). Atividade que não acrescenta sai: página calma também é boa | humano (Dom Quixote, Parte 4 nova) | §6.2 |
| 2026-10-25 | A qualidade do texto caiu na segunda metade da parte e uma página longa cansou: revisar o fim com o cuidado do começo e dividir páginas longas | humano (Dom Quixote, Parte 4 nova, fase 5) | §6.1 |
| 2026-10-25 | Atividade em que qualquer toque funciona não ensina: a criança precisa ler para acertar; a variação mágica da cena vira recompensa, trancada até o acerto | humano | §6.2, `AGENTS.md` §2.5 |
| 2026-10-25 | Continuidade de personagens entre páginas: recortar da arte aprovada e mandar copiar; consertar por edição | arte (Parte 4 nova, fase 5) | §6.3, `ARTE-PELA-API.md` §4.3 |
| 2026-10-25 | "Mulher!" como vocativo soou ríspido: tratamentos carinhosos entre quem se gosta | humano | §6.1 |
| 2026-10-25 | Lençol branco + capuz pontudo saiu com cara de Ku Klux Klan: toda imagem é olhada também atrás de símbolos de ódio e violência | Dom Quixote, Parte 4 nova (arte) | §6.3 |
| 2026-10-25 | O comando das atividades não deve poluir a narrativa nem ser lido automaticamente; fica num quadro destacado de leitura opcional com botão 🔊 próprio | humano | §6.1, §6.2, AGENTS §2.5 |
| 2026-10-25 | Quem escreve a parte seguinte precisa ler o texto final das partes publicadas, sobretudo o final da anterior, para não quebrar estilo nem continuidade (a Parte 4 antiga começava contradizendo o fim da Parte 3) | humano | §5 fase 1.0 |
| 2026-10-25 | A receita precisa separar o que é geral do que é próprio de uma obra ou de um tipo de adaptação | humano | §2, `receitas/` |
| 2026-10-25 | Obras em produção aparecem na estante só como teaser com cadeado; o adulto abre os rascunhos pela página "Para adultos". Nada de "próximos clássicos" vagos | humano | §4 |
| 2026-10-25 | A atividade nota 10 ajuda um personagem com palavras do próprio texto e retoma algo já conhecido | humano | §6.2 |
| 2026-10-25 | Texto rebuscado demais para 6 anos obrigou a reescrever três partes e a refazer traduções e narração | humano | §1, §5 fase 1, `AGENTS.md` §3.5 |
| 2026-10-25 | Traduzir e narrar antes de o português estar aprovado gera retrabalho em cascata | histórico | §5 fases 5 a 7 |
| 2026-10-24 | Acrescentar uma página depois da arte começada obrigou a renomear arquivos em cadeia | Dom Quixote, Parte 2 (P-007) | §5 fase 3 |
| 2026-10-24 | Camadas apontando para `.png` não carregavam | Dom Quixote, Partes 2 a 4 | §6.3 |
| 2026-10-24 | Página inteira num pedido só soa muito melhor que frase por frase | escuta do humano | §6.4 |
| 2026-10-24 | Voz de criança por descrição é bloqueada pela API; limite de 100 pedidos por dia | narração | §6.4 |
| 2026-10-24 | O modelo de imagem acrescenta personagens recorrentes onde não estão | arte | §6.3 |
| 2026-10-23 | Camadas recortadas de fundo branco perdem as partes claras e ficam com "chão" e halo; magenta resolve | P-003/P-005 | §6.3 |
| 2026-10-23 | Camadas pequenas demais parecem coladas: escala proporcional à perspectiva | humano | §5 fase 4 |
| 2026-10 | Etapas cumulativas escolhidas pela quantidade de itens trocavam a cena errada | sprint 1 | §6.2 |
| 2026-10 | Cartões que só fazem a cena tremer são ruído | sprint 1 | §6.2 |
