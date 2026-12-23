# AGENTS.md — Memória de Arquitetura, UX e Protocolos Operacionais

> 🗄️ **Arquivado em 2026-12-23. Não siga: é registro.** Substituído pelo [`AGENTS.md`](../../AGENTS.md) curto e por [`docs/arquitetura/`](../arquitetura/). Guardado inteiro, como estava.
## Coleção Clássicos Vivos: Livros Interativos Infantis para Tablet

Este documento consolida a memória arquitetural, os princípios pedagógicos, as regras de design de interface, o fluxo de ativos visuais e os protocolos de automação do projeto **Clássicos Vivos**. Ele serve como guia definitivo para agentes de IA (Claude, Gemini, Codex, Cursor ou qualquer outro) e desenvolvedores que assumirem o projeto em sessões futuras.

---

## 0. Como trabalhar neste projeto (leia primeiro, vale para qualquer agente)

### 0.1 Filosofia em cinco linhas
1. **Para quem**: crianças de 5 a 8 anos, lendo no tablet com um adulto. O leitor de referência é uma criança de **6 anos** (§3.5).
2. **O quê**: clássicos da literatura adaptados com fidelidade ao espírito e **proteção da infância**, com ilustração em aquarela, narração e interações que **nascem da história e alfabetizam** (§3.3).
3. **Como**: livros como configuração de um **motor único**, offline, sem build para quem lê (§2).
4. **Ritmo**: **uma parte por vez**, com **paradas para o humano** ler com o filho e aprovar. Nada é publicado sem esse "aprovado".
5. **Economia**: a API paga só com autorização do humano no prompt da sessão, sempre no modo mais barato e com o gasto registrado (§2.7).

### 0.2 Ordem de leitura numa sessão nova
1. `docs/RETOMADA.md`: onde o trabalho parou e qual é a próxima sessão.
2. Este `AGENTS.md`: arquitetura e regras.
3. `docs/RECEITA-CLASSICO-VIVO.md`: a **receita geral** (fases, paradas, crivos, modelos), que vale para qualquer obra.
4. A **receita específica** da obra (`docs/receitas/<OBRA>.md`, ex.: `docs/receitas/DOM-QUIXOTE.md`): o que vale só para aquela obra ou tipo de adaptação.
5. O **plano** do livro (`docs/PLANO-*.md`) e o **caderno** da parte em produção (`docs/cadernos/<livro>-parte-N.md`).
   - **Vai escrever uma parte nova de uma obra que já tem partes publicadas?** Então é **obrigatório** ler antes o texto final de todas as partes publicadas, com atenção especial ao **final da parte imediatamente anterior**, para seguir o estilo literário já adotado e continuar a obra sem quebras, saltos, repetições ou incoerências (receita geral, fase 1.0).
6. Só então, os documentos da frente de trabalho: `ARTE-PELA-API.md`, `TODO-NARRACAO.md`, `docs/fila/` etc.
- **Pedidos de revisão deixados pelo site**: quando o humano pedir para tratar as observações/pedidos de revisão do site, rode **`npm run revisoes`** (ou `gh issue list --label revisao-autor`). As Issues **`revisao-autor`** são pedidos diretos do autor; **`sugestao-leitor`** são sugestões opcionais de terceiros (§2.10). Feche a Issue no GitHub após concluir (ou pergunte se houver dúvida).

### 0.3 Papéis e agentes
O humano (responsável pelo projeto, que lê os livros com o filho) aprova as paradas 🛑, autoriza a API paga e define o teto de gasto. **Qualquer agente pode receber qualquer tarefa** (adaptação, texto, código, testes, arte, narração, tradução, revisão): quem decide é o humano, sessão a sessão. Não há mais papéis fixos de "escritor" e "artista". O que muda de um agente para outro é **como ele produz a arte**:

| Agente | Arte | Narração (vozes) |
| :--- | :--- | :--- |
| **Claude** (Claude Code) | **só pela API paga** (`npm run gerar:imagens`, Nano Banana 3 em Batch), sempre com autorização expressa do humano no prompt da sessão, porque custa dinheiro | pela API paga, com autorização (`npm run gravar:narracao`) |
| **Gemini** (Google Antigravity) | **direto no Antigravity**, enquanto a cota do plano Pro do humano permitir (sem custo extra); ou pela API paga, só quando o humano autorizar expressamente **e** fornecer a chave no ambiente dele | pela API paga, nas mesmas condições |
| Outro agente (Codex, Cursor…) | pela API paga, nas mesmas condições do Gemini | idem |

Agentes podem estar trabalhando **em paralelo** no mesmo repositório, cada um na sua branch. Por isso a entrega sempre começa trazendo a `main` do remoto para a branch (§0.4, §6). As regras da API paga (§2.7) valem para todos. Em documentos antigos, "o Claude" e "o Gemini" aparecem nos papéis que tinham na época (escritor e artista); isso é histórico, não regra.

**Método de equipe (Swarm)**: hoje o trabalho pesado das obras roda no Swarm do Antigravity (coordenador + trabalhadores por papel, `docs/DIRETRIZES_ROBIN_HOOD.md` §10–12), e o Claude atua na nuvem, sobretudo em bugs e Issues (decisão do humano, 2026-11-27). Se o humano chamar um **coordenador no Claude** para repetir esse método, a receita é `docs/RECEITA-COORDENADOR-CLAUDE.md` (subagentes por papel, sem comandar o Antigravity). A ideia de um app próprio para coordenar agentes dos dois lados está guardada em `docs/estudos/EDITORA-CLASSICOS-VIVOS.md`.

### 0.4 Regras de convivência
- **Português do Brasil** em tudo (código comentado, documentos, commits).
- **Nunca quebre o que está publicado**: obra nova ou versão nova nasce como **rascunho** (§2.5, §3.4).
- **Trabalhe numa branch** (a que o ambiente da sessão definir) e **sempre entregue na `main`, por merge, ao fim de cada entrega** (regra do humano, 2026-11-12: é pelo site que ele lê, inclusive os rascunhos; não espere ele pedir e não deixe o trabalho parado só na branch ou num PR aberto). Como outro agente pode estar trabalhando em paralelo, a `main` do remoto pode ter andado: **antes de entregar, mescle a `main` do remoto na sua branch** e resolva os conflitos; só então mande para a `main` (§6). Se um conflito não tiver solução que preserve o trabalho dos dois lados, **pergunte ao humano**.
- **Feche a sessão** com o `npm run build` (se mexeu em HTML, classes, ícones ou imagens), os testes, o PR, o caderno e a `docs/RETOMADA.md` atualizados e, se houve gasto, quanto foi.
- **Documente o que aprendeu**: regra geral → receita geral; regra de uma obra → receita específica; arquitetura → este arquivo; pendência → `docs/BACKLOG.md`; entrega → `docs/HISTORICO.md`.

---

## 1. Visão Geral e Propósito

- **Público-Alvo**: Crianças em fase de alfabetização e letramento (5 a 8 anos). **Uma obra pode ter faixa própria**, decidida pelo humano e registrada na receita dela: *Viagem ao Centro da Terra no Século XXI* vai de ~6 a ~10 anos, com leitura em camadas (`docs/receitas/VIAGEM-AO-CENTRO-DA-TERRA.md` §5).
- **Proposta Pedagógica**: Aproximar as crianças das maiores obras-primas da literatura universal através de uma experiência interativa, sensorial, visualmente rica e de toque acolhedor.
- **Tipos de adaptação** (receita geral §2): **condensação** de obras longas (resumir e escolher, como em Dom Quixote) e **adequação/ampliação** de obras curtas (atualizar para hoje e para a idade, às vezes ficando maior que o original; receita ainda a escrever). As decisões de cada obra ficam na receita específica dela, em `docs/receitas/`.
- **Obra Piloto**: *Dom Quixote de La Mancha*, adaptado diretamente da obra de Miguel de Cervantes, em **dois volumes, como o original**:
  - **Primeiro volume (1605), Partes 1 a 4**, na prateleira de cima (capítulos numerados em sequência: 1–7, 8–15, 16–22 e 23–33 na nova Parte 4; Parte 2 com 9 páginas ao abrir com o tombo nos moinhos). Parte 1: *O Cavaleiro da Super Imaginação*; Parte 2: *Exércitos de Lã e o Elmo Encantado*; Parte 3: *Serra Morena e a Princesa Micomicona*; Parte 4: *O Elmo, a Bacia e a Jaula Encantada* (publicada em 2026-10-26, ainda só em português). Decisões de adaptação e o mapa de interações das Partes 2–3 estão em `docs/PLANO-PARTES-2-4.md`.
  - **Correção de rumo (2026-10-25)**: a Parte 4 antiga (*A Jaula Encantada e a Ilha de Sancho*) resumia 81 capítulos em 7 páginas e ficou apressada. Foi **refeita para fechar o primeiro volume** (a antiga está em `docs/arquivo/dom-quixote-parte-4-v1/`), e o **segundo volume (1615)** virou **quatro partes novas (5 a 8)**, na prateleira de baixo, todas agora **ilustradas e publicadas na estante** (Partes 5 e 6 já com narração em português; Partes 7 e 8 ainda só em português com voz do aparelho e sem traduções; Parte 5: *O Livro Famoso e o Cavaleiro dos Leões*; 6: *O Teatrinho, o Barco e o Cavalo Voador*; 7: *Sancho, Governador da Ilha*; 8: *O Cavaleiro da Branca Lua*). Plano e andamento: `docs/PLANO-DOM-QUIXOTE-VOLUME-2.md`; regras em uma página: `docs/DIRETRIZES_VOL2.md`; o plano antigo (`docs/PLANO-DOM-QUIXOTE-PARTES-4-7.md`) vale só para a Parte 4. O que vale só para Dom Quixote (a condensação e as lentes): `docs/receitas/DOM-QUIXOTE.md`.
- **Próximas Obras na Fila** (anotadas em 2026-10-27, com prateleiras e cadeado na estante):
  - *Robin Hood* (lendas medievais e Howard Pyle): a floresta de Sherwood, o arco e a flecha, o senso de justiça, a partilha e as aventuras lúdicas ao ar livre.
  - *Viagem ao Centro da Terra* (Júlio Verne): proposta de **transposição** para a Antártida, algumas décadas no futuro (o enigma num caderno de campo, a descida pelo gelo como máquina do tempo, um lago subglacial que brilha e uma "Antártida Verde" escondida). Decididos (2026-11-08): título *Viagem ao Centro da Terra no Século XXI*, prólogo, desembarque na Estação Comandante Ferraz, ilustrações da obra + Lente da Realidade com fotos reais e pop-ups de ciência; enredo em conversa (fase 0): `docs/PLANO-VIAGEM-AO-CENTRO-DA-TERRA.md` e `docs/receitas/VIAGEM-AO-CENTRO-DA-TERRA.md`.
- **Diretriz de Dispositivo**: **Tablet-First** (iPad, Samsung Galaxy Tab). Dimensões alvo prioritárias:
  - **Tablet Retrato (Portrait)**: 800 × 1280 px
  - **Tablet Paisagem (Landscape)**: 1280 × 800 px
  - Áreas mínimas de toque (touch targets): **≥ 48 × 48 px** (idealmente 56–64 px com cantos arredondados).

---

## 2. Arquitetura Técnica & Frontend

O projeto adota uma filosofia **Zero-Build para o leitor**: cada livro é um HTML autocontido que abre direto no navegador, sem servidor, e **funciona 100% offline**. Não existe nenhuma dependência de CDN. Os poucos arquivos gerados (CSS, fontes, ícones, service worker) ficam **versionados no repositório**. O `npm` é só ferramenta de desenvolvimento, nunca é exigido de quem lê.

### 2.1 Tecnologias Utilizadas
- **HTML5 & CSS3 Moderno**: Estrutura semântica e layouts fluidos com CSS Grid e Flexbox.
- **Tailwind CSS compilado** (`assets/css/tailwind.css`): contém só as classes usadas nos HTMLs. **Proibido voltar ao `cdn.tailwindcss.com`**, que exige internet e é feito para protótipo, não para produção.
- **Fontes locais** (`assets/fonts/`, `assets/css/fonts.css`): Fredoka (títulos) e Nunito (texto), subconjunto latin (cobre todo o português).
- **Ícones Phosphor locais** (`assets/css/icons.css`): cada ícone usado vira uma máscara SVG embutida, com as mesmas classes (`ph-bold ph-arrow-left`, `ph-fill ...`). O JS pode trocar `className` normalmente.
- **Ilustrações em WebP** (1376 × 768, qualidade 80, ~150–230 KB cada). Panorâmicas (mais de 2:1, ex.: a 4:1 do desempate de Robin Hood P2) ficam com até 1024 px de **altura** em vez de 1376 de largura (`tools/otimizar-imagens.py`).
- **PWA**: `manifest.webmanifest` + `sw.js` na raiz. O service worker baixa todos os livros na primeira visita via HTTPS (GitHub Pages). HTML segue a estratégia rede-primeiro; o resto, cache-primeiro. **O cache-primeiro procura só no cache da versão atual** (`caches.open(CACHE).match`), nunca em todos (`caches.match`): os volumes do botão "Baixar" (`cv-volume-quixote-N`) guardam o `livro.js`/`livro.css` da época e, por serem mais antigos, ganhavam da versão nova (bug de 2026-11-14: o tablet que baixou partes ficou preso no motor velho; o celular, não). Eles servem só de reserva sem internet. A instalação baixa com `cache: 'reload'`, para não guardar um arquivo velho do cache HTTP (10 min no GitHub Pages).
- **Web Audio API Procedural**: Restrita **exclusivamente** aos micro-feedbacks de interface do motor de leitura (cliques táteis de cartões, avisos de dica, celebração do motor). **Proibido usar sons robóticos/sintetizados (`createOscillator`, ruído procedural etc.) em animações de cena**: todo efeito sonoro de animação deve ser **áudio real** obtido em bancos públicos de efeitos sonoros (CC0 / domínio público, como Freesound CC0, BigSoundBank, Wikimedia Commons), salvo em `<livro>/audio/efeitos/*.mp3` (cacheado offline automaticamente por `tools/build-sw.mjs`), conferido de ouvido via `read_file` antes de integrar e sem fallback robótico (se o som estiver desligado ou indisponível, falha em silêncio).
- **Narração**: gravada (vozes neurais da API de voz do Gemini, produzidas por um agente com autorização do humano, um MP3 por página com o tempo de cada frase) com a **Web Speech API** do aparelho como reserva automática. Ver §2.6.
- **Contador anônimo** (`assets/js/contador.js`, decisões do humano, 2026-10-27 e 2026-12-22): GoatCounter, sem cookies, sem dados pessoais e sem identificador de leitor; painel em `classicosvivos.goatcounter.com`. Conta visitas (também as feitas sem internet), instalações e o avanço em cada parte: **o que cada número quer dizer está no §2.12**. Só funciona no site oficial (`geraldotfilho.github.io`): testes locais e cópias não contam, e se ele falhar o livro segue normal. Fora ele, a única conversa com outro servidor é a das estrelas e sugestões (§2.10). A estante e o `sobre.html` têm a tag; os livros o carregam pelo motor (rascunhos não). Nunca troque por um rastreador com cookies ou perfil (ex.: Google Analytics): o público é infantil, e o aviso aos pais promete isso.
- **Pointer Events**: Eventos unificados (`pointerdown`, `pointermove`, `pointerup`) para drag-and-drop fluido compatível tanto com touchscreen/caneta quanto com mouse. O swipe de troca de página ignora toques iniciados em `.draggable-card`.

### 2.1.1 Ferramentas de Desenvolvimento (`npm run build`)
```bash
npm install          # uma vez (Tailwind, fontes e ícones como devDependencies)
npm run build        # fontes + ícones + Tailwind + service worker
npm run build:images # converte novos JPG/PNG de <livro>/imagens/ para WebP
npm run build:audio  # converte a narração WAV/PCM de <livro>/audio/ para MP3 (corta silêncios)
npm run exportar:frases # lista de frases e palavras-chave para gravar (docs/narracao/, já incluso no build)
npm run exportar:traducoes # o que traduzir, parte por parte (docs/traducao/, já incluso no build)
npm run build:enderecos # títulos, descrições, endereços em inglês e sitemap.xml (§2.11; já incluso no build:sw e no build)
npm run build:previas   # imagem de prévia de link de cada parte nova, recortada da capa (assets/icones/compartilhar/)
npm run conferir:traducoes # confere as traduções (páginas, palavras-chave, sílabas, textos soltos, páginas desatualizadas)
npm run gravar:narracao -- --voz narracao --parte 1 --pagina-inteira --autorizado # grava pela API de voz do Gemini (§2.7: só com autorização do humano)
npm run gerar:imagens -- --lista tools/arte/dom-quixote-parte-2.mjs --seco   # ilustrações pela API (Batch), só com autorização pontual (§2.7, docs/ARTE-PELA-API.md)
```
**Rode `npm run build` sempre que** usar uma classe Tailwind nova, um ícone Phosphor novo, ou adicionar/alterar qualquer HTML ou imagem. O `sw.js` precisa da lista atualizada e de uma nova versão de cache, senão os tablets não recebem a mudança. Os scripts ficam em `tools/`, e `sw.js` é gerado a partir de `tools/sw.template.js` (nunca edite `sw.js` à mão).

### 2.2 Isolamento de Páginas e Navegação
- **Eliminação de Ghosting/Bleed-Through**: Para alternar entre as páginas do livro, as páginas inativas devem **obrigatoriamente** receber a regra:
  ```css
  .page-hidden {
      display: none !important;
  }
  ```
  *Nota*: O uso exclusivo de `opacity: 0` ou transições com `position: absolute` causa sangramento visual em capturas de tela e acionamento acidental de elementos ocultos.
- **Parâmetros de URL para Testes e Navegação**:
  O aplicativo suporta parâmetros de query na URL para inicialização direta em qualquer página e modo de lente:
  ```text
  ?page=N&imag=1
  ```
  - `page`: índice da página, de `0` (a capa) ao número de páginas menos 1 (ex.: na Parte 1, `?page=3` para o Capítulo 3, `?page=6` para Sancho Pança, `?page=7` para os Moinhos).
  - `imag=1` ou `imag=true`: Ativa imediatamente a **Lente da Imaginação** daquela página.
- **Convenção de nomes das ilustrações**: `pN` = **índice da página** (`?page=N`). Exemplos: `p2-real-stage-3.webp`, `p6-imag.webp` (Sancho), `p7-real.webp` (Moinhos).

### 2.2.1 Motor de Cenas (estado → ilustração)
- A ilustração de cada página é **derivada do estado** (lente + progresso) por `sceneFor(pageIdx)` / `realSceneFor(pageIdx)` e desenhada por `renderScene(pageIdx)`. Nunca atribua `img.src` direto num handler: altere o estado e chame `renderScene`.
- **Toda troca de ilustração passa por `setSceneImage`**, que:
  1. mostra **na hora** o spinner sobre a cena (`.scene-loading`) e trava os cartões e o botão da lente da página (`.page-busy`);
  2. só troca a imagem depois de decodificada (`img.decode()`, limite de 8 s) e com no mínimo 280 ms, entrando com *fade* (`.scene-enter`);
  3. ignora toques repetidos enquanto `sceneBusy[pageIdx]` estiver ativo.
  Isso evita que a criança toque duas vezes achando que a tela travou.
- `goToPage` pré-carrega todas as ilustrações da página atual e da seguinte (`allSceneSrcs`).
- **O pedido mais novo vence** (`pedidoDeCena`): com trocas seguidas, uma imagem que demorou a decodificar nunca cobre a que foi pedida depois; pedir de volta a imagem que já está na tela cancela a troca a caminho.
- **Gravuras conduzidas pela narração** (pedido do autor, Issue #78, regra geral para todos os livros): numa página com **várias gravuras em sequência** ligadas aos passos de uma atividade (`progressivo`, `ordem`, `pedido`, `contagem`; ex.: o tombo no riacho de Robin Hood P1 cap. 6, vestir o cavaleiro de Dom Quixote P1), a narração da página (gravada ou voz do aparelho) **conduz a cena**: cada gravura aparece quando a leitura chega ao trecho da história que ela mostra.
  - **Como funciona** (seção "GRAVURAS CONDUZIDAS PELA NARRAÇÃO" em `livro.js`): `lerPagina` chama `iniciarNarracaoDaCena`; enquanto `narracaoCena` está ativa, `estadoDaCena(i)` entrega a `realSceneFor`/`camadaVisivel` um **estado simulado** (`estadoSimulado(i, n)`: "como se os n primeiros passos da atividade tivessem sido feitos", inclusive `completo` no último), e a troca passa pelo fluxo de sempre (`renderScene` → `setSceneImage`). O progresso de verdade (`pageState`) nunca é tocado. A posição da leitura vem de `falaEmCurso`: na página gravada inteira, do `currentTime` comparado ao **tempo exato da palavra** na `minutagem.json` da parte (veja "Minutagem" abaixo) ou, sem ela, às marcas `ini`/`fim` do `paginas.json` (posição proporcional dentro da frase); na frase gravada, do tempo dentro do MP3; na voz do aparelho, do `onboundary` (palavra dita) ou, sem ele, de uma estimativa pelo tempo (`LETRAS_POR_SEGUNDO`, corrigida pelo ritmo medido nas frases já ditas, `medirRitmoDoAparelho`). Um `requestAnimationFrame` só troca a cena quando a etapa muda; durante a narração a troca não espera os 280 ms mínimos do spinner (a gravura cai na palavra).
  - **Minutagem palavra a palavra** (2026-11-29, `docs/TODO-NARRACAO.md` §12): quando a página toca a gravação inteira e existe `<voz>/parte-N/minutagem.json` (mesmo `arquivo` e `hash` do `paginas.json`), o motor a carrega como o `paginas.json` (`minutagemDaVoz`: busca preguiçosa, uma vez por voz, `{}` se faltar; só para as partes listadas em `minutagem: [2]` na voz do `<livro>/audio/vozes.js`, para nenhuma outra parte pedir um arquivo que não existe e sujar o console com 404) e `tempoDaAncora` dá o segundo exato em que a voz diz a palavra de um ponto `{ frase|paragrafo, palavra }` (as palavras são contadas como o `tools/minutagem.py` conta: `PALAVRA_FALADA`, sem acento e sem pontuação; se a contagem não bater, vale a mesma palavra pela ordem em que aparece). Ações e etapas disparam nesse tempo (`chegouEm` compara tempos). Sem o arquivo (traduções, partes antigas) ou na voz do aparelho, tudo segue como antes. O service worker já guarda o arquivo como os outros `.json` de `audio/` (rede primeiro, cache `cv-narracao`); o `build-sw.mjs` não precisa listá-lo.
  - **A atividade espera**: com a página em `.page-narrando`, os cartões ficam esmaecidos e sem toque (`livro.css`; `triggerCardInteraction` também recusa), sem o brilho de "próximo", e um aviso gentil aparece sobre eles (`ouvindoHistoria` em `IDIOMAS`: "🎧 Ouvindo a história…"). Durante a narração as gravuras trocam sem o spinner (já estão pré-carregadas).
  - **No fim** (fim natural, ⏸ de pausa, "Parar Voz", troca de página ou de idioma, fala de um cartão; tudo passa por `setReadingPageUI(false)` → `encerrarNarracaoDaCena`), a cena volta ao **estado da atividade** e **só depois** de a imagem trocar os cartões se soltam. Antes de a criança começar, esse estado é a **primeira gravura da sequência** (a cena inicial). **Atividade já feita ou começada**: a narração passa por todas as gravuras desde a inicial e, no fim, a página volta exatamente como a criança deixou (decisão de 2026-11-28: o progresso dela nunca se perde). Retomar com ▶ recomeça já na etapa da frase.
  - **Lente da Imaginação**: a sequência é da Realidade. Com a Imaginação aberta (só depois da atividade, ou `?imag=1`), a narração não mexe na lente; voltar à Realidade no meio da leitura mostra a etapa do momento.
  - **Configuração** (`cena.narracaoEtapas`, uma entrada por etapa n = 1…N; a etapa 0 é a cena inicial, que acompanha o título e o começo do texto): `'p6-s5'` (ou `'s5'`): a etapa começa nessa frase; `4`: no 4º parágrafo do texto; `{ frase: 'p3-s4', palavra: 'CENOURA' }`: dentro da frase, quando a fala chega à palavra (posição proporcional no texto falado; a palavra passa por `t()`, então vale nas traduções); `{ paragrafo: 2, palavra: 'FIO' }`: a palavra procurada no parágrafo; `null`: a narração não mostra essa etapa. `narracaoEtapas: false` desliga a página. Os ids de frase são os de `docs/narracao/frases-*.json`/`paginas.json` (`Texto.frasesDaPagina`) e valem nas traduções quando elas têm as mesmas frases (hoje, todas as páginas configuradas); se uma tradução dividir as frases de outro jeito, o id que não existir vale como o começo do mesmo parágrafo.
  - **Sem o campo** (padrão automático): a página entra sozinha quando as etapas mostram **pelo menos 3 gravuras diferentes** (a inicial e mais duas; uma gravura só de recompensa no fim, como a assinatura da Parte 3, não é sequência), e cada etapa começa na palavra do cartão daquele passo, procurada depois da etapa anterior (sem achar: na frase seguinte). Serve de rascunho; **toda página publicada leva o campo explícito**, escrito lendo o texto com as gravuras na mão (o cartão PONTE do cap. 6 de Robin Hood nem aparece no texto, e AMIGO só vem na última frase).
  - **Páginas configuradas (2026-11-28)**: Robin Hood P1 p4, p6, p9; Robin Hood P2 p3, p11, p13 (eram p9 e p11 antes dos dois capítulos novos do desempate, Caps. 17 e 18); Dom Quixote P1 p2, p3 (palavra a palavra: três etapas na mesma frase), P5 p9, P7 p10 (as de Dom Quixote valem nos 4 idiomas).
- **Ações disparadas pela narração** (pedido do autor, Issue #80, 2026-11-28: "a animação deveria ser disparada sincronizada com a narração"): `cena.narracaoAcoes: [{ em, acao, item?, tocavel?, ...campos da página }]` liga um ponto da leitura a uma ação da página (`LIVRO.acoes[acao]`). Quando a narração (gravada ou voz do aparelho) chega ao ponto `em`, o motor chama a ação como se fosse o cartão, com `{ narracao: true, card, item, ponto, tempoAte }` no contexto (ex.: a flecha voa sozinha no "ZUP!"). `ponto` é a própria entrada da lista (a ação pode ler campos dela, como `marca` em `marcaCeu` da P2 p7).
  - `em` aceita as **mesmas formas** de `narracaoEtapas` (`'p5-s15'`, `3` = 3º parágrafo, `{ frase, palavra }`, `{ paragrafo: 3, palavra: 'ZUP' }`; a palavra passa por `t()`). A resolução de um ponto é uma função só, `ancoraDaReferencia`, usada pelas etapas e pelas ações.
  - Mesma máquina das gravuras conduzidas (`narracaoCena`, agora com `sequencia` e `disparos`): a página entra em `.page-narrando` (cartões esperando, "🎧 Ouvindo a história…"), `acompanharNarracaoDaCena` dispara cada ação uma vez (`chegouEm`), e no fim os cartões se soltam. **O progresso da criança não muda**: depois da história ela pode repetir a ação (a do livro decide o que fazer quando já foi feita; a flecha volta para o arco e voa de novo). Uma página pode ter ações sem gravuras sequenciais (sem `narracaoEtapas`, ou com `false`).
  - Leitura começada **depois** do ponto (🔊 de um parágrafo seguinte): a ação não dispara (`d.a.k < inicio`); se ela é um **passo** (`tocavel`, abaixo), entra sem animar (`ctx.instantaneo`), para a cena estar no ponto da história em que a leitura começa. Antes do salto da gravação para a frase do parágrafo, nada dispara (`posicaoDaNarracao` espera).
  - **`ctx.tempoAte(ref)`** (2026-11-29): quantos segundos (relógio de verdade) faltam para a narração chegar a outro ponto `ref` (as formas de `em`). Exato na gravação com minutagem (dividido pela velocidade do áudio, 🐢 incluída); proporcional na gravação sem minutagem; estimado pelas letras que faltam na voz do aparelho e na frase gravada; negativo se já passou; `null` sem narração na página (pelo cartão ou pela palavra de ação, a ação usa a duração normal). É assim que uma animação **termina** na palavra certa: a flecha da P2 p5 crava no "CRAC" falado, a do capitão (p6) no "cravou", a barreira bate no chão no "BUM!", a farinha (p8) estoura no "PUF!", o holofote acha Robin quando a narradora volta a falar dele. Sempre com limites (`RH2.limitar`) para uma voz estranha não esticar a cena demais.
  - Configurado em Robin Hood P2 p5 (`ZUP` → `atirarFlecha`), p6 (`fiuuu` → `tiroGuarda`; `BARREIRA` → `ergueBarreira`), p7 (`PUXOU` → `puxar`, `MIROU` → `mirarCeu`, `ZUP` → `soltarCeu`, marcas `ENTROU`/`CADÊ`/`REPENTE`/`DESCEU` → `marcaCeu`, `TUC` → `tucCeu`, `GRITARIA` → `festaCeu`, `CHAPÉUS` → `chapeusCeu`) e p8 (`LOUCURA` → `festaPovo`, `FITA` → `chuvaFitas`, `ASSOPROU` → `farinhaPuf`, `CADÊ` → `cadeRobin`). Tempos medidos contra a minutagem: caderno da P2 §7.
  - **Animação longa que tem de passar por vários pontos da fala** (P2 p7: do "ZUP!" ao "TUC!" são 23,6 s na gravação, e o voo no passo normal dura 11 s): a animação muda **só o próprio relógio** (a geometria nunca muda) e acerta o passo **de marco em marco** (`MARCOS_DA_FALA` em `RH2P7`: entra na nuvem no "entrou", sai brilhando no "De repente", começa a descida no "Desceu", crava no "TUC!"). Com `ctx.tempoAte`, relido a cada 0,5 s, o passo de cada quadro é o que leva ao próximo marco exatamente quando a voz chega nele (suavizado, sem trancos: o ZUP sai rápido e vai ao passo da fala no primeiro segundo). Sem tempo da fala, cada marco tem uma ação que só marca que a fala chegou (`marcaCeu`, `tucCeu`): a animação espera em câmera lenta perto do marco (teto ~4 s) ou acelera se a fala chegou antes. Pelo cartão, a duração é a normal. Padrão para qualquer "viagem" sincronizada com a voz.
  - **Palavras de ação no texto** (leitura tradicional, sem ouvir; decisão do coordenador, 2026-11-29): `tocavel` numa entrada de `narracaoAcoes` faz a palavra do texto que dispara a cena virar um **botão no próprio texto** (`<span class="palavra-acao" role="button" tabindex="0" aria-label="Toque para ver a cena: ZUP!">`, sublinhado pontilhado vermelho-cereja e um ▶ pequenino em `::after`, fora do texto falado). `tocavel: true` marca a palavra da âncora `em`; `tocavel: 'BUM'` (ou `{ paragrafo?, frase?, palavra }`) marca outra palavra ou expressão ("FOI À LOUCURA", "CADÊ ROBIN"), procurada no parágrafo da âncora. O texto não muda: `marcarPalavrasDeAcao` acha a 1ª ocorrência (sem diferença de acento e caixa, palavra inteira, com o "!"/"?" colado) na montagem e a cada troca de idioma (a palavra passa por `t()`; numa tradução sem ela, não há botão e nada quebra). **Palavra-chave `{{...}}` nunca vira palavra de ação** (BARREIRA, FITA e CÉU têm o seu cartão de alfabetização; a ação usa outra palavra da frase).
    - **Os passos da história**: as entradas com `tocavel` são os passos da página, na ordem da lista. Tocar num passo adiante sem ter visto os anteriores leva a cena ao estado deles **sem animar** (a ação recebe `ctx.instantaneo` e só monta o estado final: a flecha do capitão já cravada, as fitas já no alto, a praça já depois da farinha) e anima só o tocado; tocar de novo o último visto repete a animação (a ação decide, como no cartão); tocar num passo de antes, depois de ver os seguintes, recomeça a cena (`cena.aoReiniciar`) e refaz os anteriores sem animar. A narração também conta como "visto" e, ao recomeçar do título depois de a criança ter tocado adiante, a cena volta ao começo antes. O 🔄 zera os passos. Toda ação marcada como passo tem de tratar `ctx.instantaneo`; o contexto do toque tem `palavra: true` (sem `narracao`, então a duração é a normal).
    - **Durante a narração** da página, as palavras de ação ficam à vista mas sem toque (`.page-narrando .palavra-acao`: `pointer-events: none`, `aria-disabled`, fora do Tab, ▶ apagado; `tocarPalavraDeAcao` também recusa) e **acendem** quando a voz chega nelas (`.acao-agora`). Depois da narração, voltam a funcionar. Enter e Espaço tocam (teclado). `prefers-reduced-motion`: sem transição nem animação no destaque (as ações já cortam para o resultado).
    - **Páginas com gravuras sequenciais** (`narracaoEtapas`): o controle sem som é a própria atividade (os cartões); não se põe `tocavel` nelas.
    - Configurado em Robin Hood P2: p5 "ZUP!"; p6 "fiuuu!" e "BUM!"; p7 "Puxou", "mirou", "ZUP!" (as marcas do voo não são passos); p8 "foi à loucura", "jogou para o alto", "PUF!", "cadê Robin?".
- **Item de `ordem` com `acao`**: o acerto do cartão também chama `LIVRO.acoes[acao]` (P2 p7: PUXA estica a corda, MIRA NO CÉU ergue o arco para o alto, SOLTA dispara a flecha; MIRA NO ALVO é a pegadinha, fora da `ordem`). Se o último item tem ação, o motor não toca a fanfarra (quem celebra é a ação).
- **`cena.aoReiniciar(api)`**: chamado pelo 🔄 Recomeçar e pelo "Ler de Novo" (`reiniciarPagina`), para a página desfazer o que a ação dela montou fora do estado (a câmera, as flechas e a barreira das págs. 5, 6 e 7 de Robin Hood P2). Substitui o antigo ouvinte de clique em `[data-reiniciar-pagina]` no HTML da página.
- **Cena panorâmica com câmera** (Robin Hood P2 p6, Issue #81): ilustração bem mais larga que 16:9 (4:1, 4128 × 1024) num `extra` com um "mundo" do tamanho da imagem em pixels (imagem + SVG das flechas), escalado e deslocado por JS (`transform`, `transform-origin: 0 0`) com uma câmera `{ cx, cy, z }` em pixels da imagem, presa às bordas; um `ResizeObserver` refaz o enquadramento no retrato e na paisagem. A `cena.real` aponta para a mesma imagem (pré-carga) e a `.scene-img` fica invisível. Com `prefers-reduced-motion`, nada viaja: a flecha aparece cravada e a câmera corta. Modelo para outras cenas de "travelling": `RH2Camera` + `RH2P6`/`RH2P7` em `robin-hood/parte-2.html`.
  - **`RH2Camera(o)`** (no script da página; pode virar motor se outra obra precisar): `{ palco, mundo, W, H, HREF, inicio, aoAplicar }` → `aplicar`, `tocar({ dur, passo(t), fim })` (uma cena por vez, `requestAnimationFrame`), `parar`, `deslizar(alvo, ms, depois)`, `tremer(ms, força)`, `naTela(x, y)` (ponto do mundo → tela, para as faíscas do motor) e `observar` (`ResizeObserver`). `z = 1` é a altura `HREF` enchendo a cena; a escala nunca deixa aparecer fora do mundo. Com `prefers-reduced-motion`, `deslizar` corta e `tremer` não faz nada.
  - **Mundo ampliado para cima** (P2 p7, pedido do humano: "aumentar nosso cenário para cima"): o mundo vira 4128 × 2600, com a panorâmica embaixo (`y = OY = 1576`) e um céu em cima: `p7-ceu.webp`, um degradê montado sem custo por `tools/arte/montar-ceu.py` cuja última linha copia, coluna a coluna, a primeira linha do céu pintado (as colunas de mastros e bandeirinhas recebem o céu vizinho), com textura leve de papel; **sem emenda visível**. O que a panorâmica cortava na borda de cima (pontas dos mastros, cordões das bandeirinhas, a ponta do telhado da esquerda) é completado logo acima da emenda (SVG que vira bitmap). Nuvens de papel (SVG sem filtros: sombra, espessura e face em três cópias de círculos; cada uma vira um bitmap pequeno) em três planos com **paralaxe** (cada plano desloca `(1 − f)` × o que a câmera andou; f = 0,55 longe, 0,78 meio, 1,18 na frente da flecha), o sol com raios que giram devagar e um **reflexo de lente** desenhado por cima, em coordenadas de tela (gradientes radiais no sol e na diagonal oposta, mais fortes quando a flecha passa perto).
  - **Personagem que muda de pose numa panorâmica**: uma **edição** do trecho da panorâmica pela API ("Repaint EXACTLY … only ONE change: the pose"), na mesma escala, posta no mundo exatamente sobre o trecho original e mostrada só sobre o personagem com `mask-image: radial-gradient(...)` (borda suave). Fora do personagem as duas imagens são iguais, então a troca (opacidade 0,6 s) não aparece. P2 p7: `p7-robin-ceu.webp`, Robin com o arco para o alto. Peça o ângulo com o corpo, não com números: "60 degrees" saiu com ~20°; "his fist holding the bow is clearly HIGHER than the top of his hat … looks straight up" saiu certo.
  - **Voo balístico** (P2 p7, `soltarCeu`, desde 2026-11-29): parábola de verdade (sai do arco no ângulo da flecha, passa pelo centro do alvo; x linear no tempo, y quadrático), flecha na tangente, rastro desenhado sobre a própria curva; a nuvem do sol fica no ápice e a flecha a atravessa sem parar. O acerto de passo com o TUC muda só o relógio do voo (a curva não muda). A câmera é uma mola criticamente amortecida atrás de um alvo contínuo (sem cortes). Detalhes e medidas: caderno da P2 §5.4.1.
  - **Cena grande animada num tablet: use um `<canvas>`** (P2 p7, lição do "pisca-pisca" de 2026-11-29): um mundo de milhares de px em DOM/SVG com `will-change`, paralaxe por atributo e animações dentro vira dezenas de camadas gigantes e repinta tudo a cada quadro; no tablet a memória de GPU estoura e até o texto pisca. `RH2P7` desenha tudo num canvas do tamanho da cena (≤ 1,5× a densidade, ≤ 1,5 Mpx), com bitmaps preparados uma vez (imagens > 4096 px em pedaços), sem filtros por quadro, laço único de `requestAnimationFrame` parado quando a página some, palco com `contain: strict`. `RH2Camera({ desenhar })` entrega a vista em vez de mexer em `transform`.
  - **Retrato**: a `.cena-caixa` é sempre 16:9 (§2.4), então a câmera é a mesma nas duas orientações (o retrato só vê menor). Por isso a flecha fica 1,4× maior no céu e o voo usa zoom de 0,72 a 0,95 (nunca menor), para a flecha continuar legível num quadro de ~720 × 405.
  - **Plateia**: a panorâmica tem a plateia pintada, e recortar pedaço do fundo para animar é proibido (`DIRETRIZES_ROBIN_HOOD.md` §11); a reação dela vem em camadas novas por cima (chapéus de papel jogados para o alto e devolvidos à cabeça, confete e fitas saindo do alvo).

### 2.2.2 Leitura Guiada Frase a Frase
- A divisão em frases é **canônica** e fica em `assets/js/texto.js`, usado pelo motor e pela exportação (`tools/exportar-frases.mjs`). Cada frase vira `<span class="sentence" data-frase="pN-sK">` (página N, frase K), e esse ID é o nome do arquivo da narração gravada. Não há quebra antes de minúscula, então falas com travessão ("bravura! — pensou o fidalgo") ficam numa frase só. **Mudou a regra de corte ou o texto?** Rode `npm run exportar:frases`: o `hash` de cada frase mostra o que precisa ser regravado.
- **O título também é lido**: capítulo + título (na capa, obra + título da parte) são a "frase 0" da página, `pN-s0` (`Texto.tituloDaPagina`), no cabeçalho com `class="sentence"`. A leitura guiada começa por ele.
- "Ouvir Página" narra frase por frase (`.sentence-reading` destaca e rola até a frase). **Tocar numa frase não faz nada** (decisão do humano, 2026-10-26: causava leituras acidentais). A narração pelo texto é comandada por um **autofalante 🔊 pequeno no início de cada parágrafo** (`.btn-par-falar`, `botaoParagrafo` / `comandarParagrafo`): toca a leitura a partir do parágrafo até o fim da página e vira ⏸ no parágrafo em leitura; pausar e tocar de novo retoma da frase em que parou. O toque numa palavra-chave continua abrindo o cartão de alfabetização. **Autofalante do título** (pedido do humano, 2026-11-13): junto ao título de cada página, inclusive a capa, há um autofalante **maior e diferente** (`.btn-titulo-falar`, `botaoTitulo` / `comandarTitulo`: redondo, 52 px, laranja-dourado, com um halo que pulsa de leve; sem pulso com `prefers-reduced-motion`). Ele lê a página inteira **desde o título** (`pN-s0`) com a mesma máquina (`lerPagina`): 🔊 começa, ⏸ pausa (guarda a frase em `pausaDaLeitura`) e ▶ retoma de onde parou. `sincronizarBotoesTitulo` (chamado por `setReadingPageUI`) mantém o estado igual ao dos outros comandos: ⏸ enquanto qualquer leitura da página toca (também a do 🔊 de parágrafo e a do "Ouvir Página"), ▶ com uma pausa guardada, 🔊 no resto. Rótulos `ouvirDoTitulo` e `retomarLeitura` nos 4 idiomas de `IDIOMAS`. Uma leitura nova e a troca de página desfazem a pausa guardada. Com a página gravada inteira, o MP3 vira um blob na memória (`audioComSalto`) para poder pular no tempo da frase.
- **Botão Aa / AA** (topo): o texto da folha todo em MAIÚSCULAS (`body.texto-maiusculo`, só CSS `text-transform`; a fala não muda). Lembrado em `localStorage` (`cv-maiusculas`). Frases curtas também evitam o corte de falas longas do Chrome Android.
- **Páginas com gravuras sequenciais**: a leitura guiada também conduz a cena (cada gravura no seu trecho) e segura a atividade até o fim da narração (§2.2.1, `narracaoEtapas`).
- O texto falado (`prepararFala`) converte as palavras-chave para minúsculas (a voz não soletra "IMAGINAÇÃO" como sigla), tira o travessão que abre a fala, troca o travessão do meio por uma pausa curta e lê onomatopeias ("TAC-TAC" → "tac, tac"). Para interromper a leitura, use sempre `stopReadingPage()` (cala a gravação e a voz do aparelho).

### 2.3 Responsividade & Regras de Layout do Reader Frame
Para garantir que o texto narrativo nunca seja cortado ou coberto pela barra de navegação inferior:
- **Tablet Retrato**:
  ```css
  .storybook-frame {
      height: calc(100vh - 10px);
      height: calc(100dvh - 10px);
      max-height: 100%; /* Permite expansão vertical no formato retrato */
  }
  ```
- **Tablet Paisagem**:
  ```css
  @media (min-width: 1024px) and (orientation: landscape) {
      .storybook-frame {
          max-height: 900px; /* Mantém proporção harmônica no formato paisagem */
      }
  }
  ```
- **Nunca centralize verticalmente um contêiner rolável com `align-items: center`**: quando o conteúdo é mais alto que a área, o topo fica cortado e inalcançável. Para centralizar conteúdo que pode crescer, use um filho com `min-height: 100%` + `justify-content: center` (como `.page-text-inner`).

### 2.4 Layout de Livro Aberto (spread)
Cada `section.page-slide.spread` é um **livro aberto** com duas folhas de papel sobre a capa de couro (`.book-viewport`):
- **`.page-art`**: ilustração (com lente, bandeja de cartões e badge). **`.page-text`**: capítulo, título e texto.
- **Paisagem** (`orientation: landscape`): folhas **lado a lado**, lombada vertical no meio. **Retrato**: folhas **empilhadas** (ilustração em cima, texto embaixo), lombada horizontal. As sombras da lombada e as bordas das folhas empilhadas são só CSS.
- **Só o texto rola** (`.page-text-scroll`, `overscroll-behavior: contain`): a ilustração fica sempre à vista durante a leitura. O `#pages-viewport` **não rola** (`overflow: clip`). Quando há mais texto abaixo, aparecem um esmaecido e a seta ⬇ "Continuar lendo" (`updateScrollHint`). A leitura guiada rola só a coluna de texto (`scrollTextToSentence`); não use `scrollIntoView`, que pode deslocar contêineres com `overflow: hidden`.
- **A ilustração é maximizada** (pedido do humano, 2026-10-25): na folha da arte, a cena (`.cena-caixa`, `container-type: size`) fica com todo o espaço que sobra, sempre em 16:9. Embaixo dela vêm só a **barra estreita da lente** (`.barra-lente`: chave deslizante 👓 Realidade ↔ ✨ Imaginação, a legenda da cena sem o nome da lente e o 🔄 Recomeçar só com o ícone) e a bandeja de cartões (`.cartoes-area`), com **altura máxima** (34% da folha na paisagem, 24% da tela no retrato; rola por dentro se precisar). Cartões numa fileira só até 5 itens.
- **Paisagem**: a folha da arte fica mais larga (de 50% até 60%) quando sobra altura (`.spread` com `clamp` sobre `100cqh` da `.book-viewport`). A virada de página dá ao verso da folha que gira a largura da folha onde ela pousa.
- **Barras compactas e que se escondem**: botões de 40 px no topo e na base. O 👁 do topo liga o modo "esconder os botões" (`body.barras-auto`, lembrado em `cv-barras-auto`): as barras flutuam sobre o livro (sem empurrar a cena e o texto), somem sozinhas depois de 4 s sem uso e voltam com um toque nos controles dos cantinhos (`#alca-topo`, em cima à direita; `#alca-base`, embaixo à esquerda). Virar a página continua pelo deslizar do dedo, **de acordo com o desenho do livro**: na paisagem, arrastar para os lados; no retrato (lombada horizontal), arrastar **para cima avança e para baixo volta** (decisão do humano, 2026-10-26; se o gesto começa numa área que ainda rola, como o texto, ele rola em vez de virar; a folha acompanha o dedo, ver "Virada de página" abaixo) e, com as barras escondidas, por duas **setas flutuantes pequenas** (`.nav-flutuante`, ‹ ›) no centro da borda de baixo. Com a barra de baixo escondida, um contador discreto no cantinho inferior direito (`#contador-canto`, sobre o couro) mostra a página e quanto do livro já foi lido (`4/11 · 30%`; capa = 0%, última = 100%).
- **Virada de página que acompanha o dedo** (`prepararVirada` + `initViradaPeloDedo`, pedido do humano, 2026-11-13): uma camada `.turn-layer` de **cópias inertes** (`inertClone`: sem `id`, com `inert` e `aria-hidden`, `pointer-events: none`) cobre o livro (fica direto no `<body>`, `position: fixed` sobre o `#pages-viewport`, para a folha levantada poder passar da borda do livro): embaixo, a metade da página nova que a folha vai revelando e a metade da antiga que fica parada (com uma sombra que a folha levantada joga); em cima, a folha que gira em torno da lombada (frente: a antiga; verso: a nova, posicionado para pousar exatamente sobre a folha correspondente da página nova, mesmo que ela tenha outro tamanho). Só `transform`/`opacity`, um `requestAnimationFrame` por quadro, medição só no começo do gesto.
  - **Paisagem** (lombada vertical, `rotateY`): avançar vira a folha do texto (direita) para a esquerda; voltar, a da ilustração para a direita.
  - **Retrato** (lombada horizontal, `rotateX`, **na vertical**): avançar levanta a folha do texto (de baixo) pela borda de cima e ela pousa sobre a ilustração; voltar baixa a folha da ilustração pela borda de baixo.
  - **Progresso** = deslocamento do dedo ÷ tamanho da folha que gira (largura na paisagem, altura no retrato); o ângulo da ponta da folha é 180° × progresso. **Limiar: 50%** (`LIMIAR_VIRADA`, a folha em pé; era 20% até 2026-11-14, pedido do humano). Soltar antes disso: a folha volta (curva de saída, 160–480 ms) e **nada muda** (página, lente, cartões, rolagem e **áudio**: o gesto nunca chama `stopReadingPage`, nem pausa a gravação ou a voz do aparelho). Soltar depois do limiar, ou um **peteleco** (≥ 0,6 px/ms nos últimos ~100 ms, com pelo menos 4% andados) no sentido certo: a folha termina a virada de onde está e `goToPage(destino, { virada })` troca a página, e só aí a leitura para, como sempre. Passou do limiar mas voltou o dedo depressa (≤ −0,6 px/ms): desiste. Um segundo dedo cancela.
  - **A folha se curva** (pedido do humano, 2026-11-14): ela é cortada em 8 tiras paralelas à lombada (`FATIAS`, `.turn-fatia`, cada uma com a sua cópia da frente e do verso, recortada por `clip-path`), e cada tira gira um pouco mais que a anterior: a ponta, que o dedo puxa, vai na frente, e a lombada vem até 50° atrás no meio da virada (`CURVA_FOLHA` × sen(π·progresso); zero com a folha pousada). Cada tira escurece conforme se inclina (`.turn-shade`), e a folha joga sombra na página que aparece e, depois do meio, na que fica. Lições do Chrome: divisas das tiras em **pixels inteiros** e 1 px de sobra para dentro das vizinhas (senão aparece um risco claro em cada dobra); recorte das tiras por `clip-path`, não `overflow: hidden`; e **nenhum ancestral com recorte** (`overflow`) em volta da camada, senão as tiras inclinadas saem serrilhadas (por isso a camada fica no `<body>`); as cópias paradas (`.turn-static`) têm `isolation: isolate`, para os botões de dentro delas não passarem na frente da folha.
  - O gesto é "pego" no primeiro movimento de 10 px: precisa estar no eixo do livro (1,2× mais que no outro eixo); no retrato, se começou numa área que ainda rola naquele sentido, é rolagem e não virada. Toque usa *touch events* (o `touchmove` só chama `preventDefault` depois de pegar o gesto, para o texto continuar rolando); mouse e caneta usam *pointer events* com `setPointerCapture` (e o clique que vem depois de arrastar é engolido). Cartões (`.draggable-card`) nunca viram a página.
  - Primeira/última página: só um **elástico** (a página real escorrega até ~36 px e volta).
  - Botões ‹ ›, setas e "Continuar da página X" usam a mesma folha, animada de 0 a 1 em 750 ms (`TURN_MS`).
  - A página real só troca na confirmação (`.page-hidden` continua obrigatório); durante o gesto e a animação, `isTurning` ignora novos comandos de navegação. Com `prefers-reduced-motion`, não há dobra: a troca é instantânea, e só se o gesto confirmar. Abrir por `?page=N` não anima. Teste de toque no Playwright: `Input.dispatchTouchEvent` pelo CDP (cada passo leva ~70 ms; para o peteleco, dispare `TouchEvent` sintéticos dentro da página).

### 2.5 Motor Único e Livros como Configuração (`assets/js/livro.js`)
Todas as partes usam **o mesmo motor** (`assets/js/livro.js` + `assets/css/livro.css`). Cada `parte-N.html` só tem o `<head>` padrão, um `<script>` com `window.LIVRO = {...}` e `<script src="../assets/js/livro.js">`. O motor monta a moldura, o livro aberto, as lentes, os cartões, as camadas, a leitura guiada, o cartão de alfabetização e a virada de página. **Nunca copie o motor para dentro de um livro**: melhorias no motor valem para todas as partes de uma vez.
```js
window.LIVRO = {
  obra, autor, parte, totalPartes,
  rascunho?: true,                        // obra em produção (ver abaixo); some ao publicar
  imagens: './imagens/parte-2/',          // nomes simples de imagem são relativos a esta pasta
  fim: { mensagem, proxima: './parte-3.html', proximaRotulo },   // bloco final da última página
  paginas: [{
    capa: true | capitulo: '🌳 Capítulo 8 • ...', corCapitulo: 'text-emerald-700',
    titulo: '...',
    comandoAtividade?: '...',             // instrução da atividade num quadro destacado (.quadro-atividade); lida só pelo 🔊 próprio
    texto: `Parágrafos separados por linha em branco. Palavras-chave: {{CARVALHO|CAR • VA • LHO|🌳}}`,
    cena: {
      real, imag? /* sem imag, a página não tem a chave das lentes */, alt, emoji /* do aviso "ilustração a caminho" */, legendaReal, legendaImag?,
      hotspots: [{ x, y, w, h, palavra, emoji, emojiImag?, lente?: 'real'|'imag', acao? }],
      camadas: [{ id, src | fundo /* véu CSS */, x, y, w, h?, z?, anim?, lente?, item?, ate?, emoji }],
      cartoes: { tipo, itens: [{ id, palavra, emoji, icone?, borda?, som?, animar?, efeito?, acao?, domId?, figura?, pegadinha? }], ... },
      realCena?: (estado) => ({ src, legenda }) | null,   // variação da Realidade calculada pelo estado
      narracaoEtapas?: ['p6-s5', 4, { frase: 'p3-s4', palavra: 'CENOURA' }, null] | false,   // gravuras sequenciais: onde cada etapa começa na narração (§2.2.1)
      narracaoAcoes?: [{ em: { paragrafo: 3, palavra: 'ZUP' }, acao: 'atirarFlecha', item?: 'atirar', tocavel?: true | 'BUM' | { paragrafo?, frase?, palavra } }],   // ações que a narração dispara; `tocavel`: a palavra vira botão no texto (§2.2.1)
      extra?, precarregar?, aoTrocarLente?, aoReiniciar?: (api) => {},   // aoReiniciar: 🔄 Recomeçar / Ler de Novo
      lenteInicial?: 'imag'   // abre a página já na Imaginação (só sem cartões; ex.: a cabeça encantada da Parte 8)
    }
  }],
  acoes: { nome: (api, ctx) => {} }   // ações personalizadas (ex.: o VENTO da Parte 1); ctx: { card, item, ponto?, narracao?, tempoAte?, palavra?, instantaneo? } (§2.2.1)
};
```
- **Tipos de cartão** (`cena.cartoes.tipo`):
  | Tipo | Comportamento | Exemplo |
  | :--- | :--- | :--- |
  | `progressivo` | ilustrações **cumulativas** (`etapas`, `legendas`) numa **ordem fixa** (`ordem`) | vestir o cavaleiro |
  | `variante` | itens independentes: a cena mostra a variante do último (`variantes`, `legendaTodas`) | pousada da Parte 1 |
  | `camadas` | cada item mostra/esconde camadas (`item`/`ate`) e pode disparar um `efeito`; qualquer ordem | mesa dos pastores, bengala |
  | `contagem` | um cartão; cada toque revela a próxima camada de `sequencia` e fala `falas[n]` | cabras no barco |
  | `ordem` | palavras na ordem certa, escritas numa faixa e lidas em voz alta. Itens fora de `ordem` são **distratoras** (ex.: CAI, que João não fez); um item com `dica` (uma fala) a diz quando é tocado fora da hora, em vez de só balançar | assinatura da carta; FIRMA, GIRA, SALTA (+ CAI) |
  | `pedido` | a faixa mostra a **figura** do que o personagem quer (`pedidos`, na ordem; `figura` de cada item); os cartões têm só a palavra. Acerto: a camada do item aparece e a palavra é lida; item certo fora da vez: dica. Itens com `pegadinha` (uma fala) fazem uma bagunça engraçada e a brincadeira recomeça. **Use com parcimônia** (2026-11-29): a figura precisa nomear a palavra sem dúvida (🍗 não é "assado", 🌭 não é "linguiça"); quando não nomeia, prefira a `escolha` (`docs/ALFABETIZACAO-RECOMENDACOES.md`) | o lanche de Sancho (PÃO × PIÃO, QUEIJO × QUEIXO, ÁGUA × ÁGUIA) |
  | `escolha` | **escolha guiada**, em rodadas numa ordem fixa (gravuras cumulativas por `realCena` com `st.usados.size`). Item = rodada: `{ id, frase, opcoes: [{ texto, certa?: true, dica? }], rima?, fala?, pista?, emoji? }`. A faixa mostra a pista **escrita** (`frase`: versinho com lacuna `___` ou pergunta), com um 🔊 que a lê (`pista`, ou a frase com a lacuna em suspense); a bandeja, as opções (palavras ou frases curtas, **sem emoji**, na ordem escrita; frases ficam uma por linha). Acerto: a resposta entra na faixa (na lacuna, com o finalzinho comum de `rima` colorido nas duas palavras; ou embaixo da pergunta), a voz lê `fala` (ou a frase completa), a gravura avança e, quando a fala acaba, vem a próxima rodada, com a pista lida. Erro: sem castigo e sem recomeçar, a voz diz a `dica` da opção (o porquê, apontando o som ou a letra que muda); depois de 2 erros, a opção certa brilha de leve. Serve para rima, leitura de frase, compreensão, par mínimo. Regras do texto em `texto.js` (`pistaDaEscolha`, `acertoDaEscolha`, `dicaDaEscolha`), as mesmas da exportação das falas (tipos `pista`, `acerto`, `dica`) | versinhos de feirante que rimam (Robin Hood, Parte 3, cap. 30: COSTELA · BELA); conferir a carroça (cap. 40: TEM BOLO × TEM BOLA NO CESTO) |
  | `completar` | completar a letra (ou sílaba) que falta, palavra por palavra, numa **ordem fixa** (`ordem`, gravuras cumulativas por `realCena` com `st.usados.size`). Item: `{ id, palavra, falta, posicao?, silabas?, emoji \| figura, opcoes, dicas? }`. A faixa mostra a palavra da vez com a lacuna (`T Ú _ I C A`) e as figuras das palavras; a bandeja, as letras de `opcoes` (embaralhadas de modo estável). Acerto: a letra voa até a lacuna, a voz lê a palavra (sílabas + palavra, `palavras/<slug>.mp3` ou a voz do aparelho), a gravura avança e, depois de uma pausa, vem a próxima palavra. Erro: som de dica, a letra balança e a voz fala `dicas[letra]` (ou a padrão: "Com L, fica túlica! Escute de novo: tú... ni... ca... túnica!"); depois de 2 erros, a lacuna mostra a letra certa bem de leve. `rotulo` opcional. A narração só conduz as gravuras com `narracaoEtapas` em lista | o disfarce de João (Robin Hood, Parte 3, cap. 34: TÚNICA, PERUCA, BIGODE, CHAPÉU) |
  | `acao` | chama `LIVRO.acoes[item.acao]` com a API da página | vento nos moinhos |
  | `livre` | só celebra. **Evite** (§3.3) | (provisório) |
- **A Imaginação é a recompensa** (regra do humano, 2026-10-25, vale para todos os livros): numa página com cartões, a chave da lente fica **trancada** (🔒, `.lente-trancada`) até a atividade terminar (`atividadeConcluida`: cada tipo tem o seu "acertou"; no `acao`, quando a ação chama `definirLente(true)` ou o cartão é usado). Um toque na chave trancada só dá uma dica (a legenda avisa e o próximo cartão balança). Voltar para a Realidade nunca é bloqueado; `?imag=1` (testes) abre direto; o 🔄 Recomeçar tranca de novo.
- **Página sem Imaginação**: sem `imag` na cena, a chave não aparece (ex.: uma história contada por um personagem, já desenhada dentro do balão; uma página da vida real).
- **Arte ausente não quebra nada**: cena sem arquivo mostra "🎨 Ilustração a caminho"; camada sem arquivo mostra o `emoji` dela. Assim o texto e as interações podem ser escritos e testados **antes** da arte do Nano-Banana.
- **Rascunho** (`rascunho: true`): o livro mostra o selo "📝 Rascunho", lê só com a voz do aparelho em português (a narração gravada e as traduções seriam de outro texto; `?narracao=1` libera a gravação para a escuta da fase 6), não carrega traduções e guarda o progresso numa chave à parte (`cv-progresso-…-rascunho`), sem mexer no "Continuar lendo" da estante. A obra em produção também tem uma entrada em `assets/js/acervo.js` (§3.4). Uma versão nova de uma parte já publicada nasce num arquivo à parte (ex.: `parte-4-rascunho.html`), com `pastaAudio: 'parte-4-rascunho'` para a narração dela ficar em `<voz>/parte-4-rascunho/` (o `exportar:frases` gera `frases-<livro>-parte-4-rascunho.json` e a gravação usa `--parte 4-rascunho`), sem tocar na da parte que está no ar.
- **Eventos delegados** (sem `onclick` no HTML): palavras-chave (`data-palavra`), lente (`data-lente`), hotspots (`data-hotspot`) e navegação (`data-nav`).

### 2.6 Vozes e Narração Gravada
- **Painel "Voz"** (botão 🗣️ no topo do livro): lista as **narrações gravadas** (`<livro>/audio/vozes.js`) e as **vozes em português do aparelho**, ordenadas da mais natural para a menos (neurais/"Natural" > aprimoradas > Google > demais; pt-BR antes de pt-PT). Cada uma tem um ▶ de amostra e as etiquetas "funciona offline"/"precisa de internet". Também tem **velocidade** 🐇 normal / 🐢 devagar. A escolha fica no `localStorage` (com `try/catch`).
- **Narração gravada**: **uma voz por vez** no livro (decisão do humano): a pasta `narracao`, com a narradora e vozes próprias para as falas dos personagens. Arquivos em `<livro>/audio/<voz>/parte-N/<id-da-frase>.mp3`; palavras-chave em `<livro>/audio/palavras/<slug>.mp3` (sílabas pausadas + palavra inteira). A voz só aparece como completa quando o número da parte está em `partes` no `vozes.js` (as Partes 1 a 4 de Dom Quixote já estão).
- **Reserva em cascata, nunca silêncio**: frase sem gravação → voz do aparelho; voz "online" sem internet → melhor voz offline do aparelho (até recarregar a página). Na primeira visita, se houver narração gravada pronta para a parte, ela vira a voz padrão.
- **Offline**: o service worker **não** pré-baixa os áudios (são grandes). Os MP3 seguem **rede primeiro** (uma frase regravada com o mesmo nome chega ao tablet) e ficam num cache próprio (`cv-narracao`, que sobrevive às novas versões), para tocar offline depois da primeira vez. O SW pede o arquivo inteiro (200) em vez do trecho (Range/206) que o `<audio>` pede, senão nada seria guardado. O `vozes.js` também é buscado na rede primeiro.
- **Página inteira** (o padrão): `<voz>/parte-N/paginas.json` lista as páginas gravadas num áudio só (`pN.mp3`) e o tempo de cada frase (`ini`/`fim`). "Ouvir Página" toca esse MP3 e destaca a frase pelo `currentTime` (`lerPaginaInteira`). As páginas fora dele seguem frase a frase. O áudio que vem do service worker **não aceita salto no tempo** (`seekable` vazio); por isso, para começar numa frase do meio, o MP3 da página vira um blob na memória (`audioComSalto`, §2.2.2).
- **Falas das atividades** (2026-11-23): o comando 🎮 (🔊 do quadro), a palavra do cartão nos tipos `ordem` e `pedido` (inclusive as sílabas e letras das assinaturas), as `pegadinha`s e as falas da `contagem` passam por `falar()`, que toca a gravação da narradora em `<livro>/audio/falas/` (português) ou `falas-<idioma>/` e, sem ela, a voz do aparelho como antes. O `indice.json` da pasta liga o **texto exato** que o motor fala ao arquivo (`textos: { "<texto>": "<id>" }`, `frases: { "<id>": "<hash>" }`); texto fora dele (perguntas dos desafios 🧩, texto mudado depois da gravação) vai direto para a voz do aparelho, sem esperar a rede. Só procura a gravação quando o idioma tem narração ativa na parte (`partes`/`previa` do `vozes.js`, como as palavras-chave). As falas da página aberta são pré-carregadas (`aquecerFalas`, em `goToPage`, na troca de idioma e quando o `vozes.js` chega). A lista do que pode ser falado é uma só, `Texto.falasDaAtividade` (`assets/js/texto.js`), usada pelo motor e pelo `tools/exportar-frases.mjs` (seção `falas` de `docs/narracao/frases-*.json`, com `id`, `chave`, `texto`, `fala` e `hash`). **Letra isolada** (todos os cartões da `ordem` com uma letra só: `Texto.cartoesSaoLetras`) é procurada como `letra:<x>` e falada pelo nome (`Texto.nomeDaLetra`: "agá", "aitch", "hache"), na gravação e na voz do aparelho. Gravar: `AUTORIZADO=1 bash tools/gravar-lote.sh --voz falas [--idioma X] --parte 1,2,3,4,5,6,7,8` (grupos de um tipo só, cortados pelo Whisper local como as páginas; estilo próprio por tipo em `ESTILO_FALAS`). Texto de comando, cartão ou pegadinha mudou? `npm run exportar:frases` e grave de novo: só o que mudou é pedido. Pontos de escuta: `docs/narracao/qa-falas.md`. **Completar a letra** (`completar`): as **dicas** das letras erradas são falas do tipo `dica` (gravadas no estilo `brincadeira`), e a palavra completa com sílabas entra na lista `palavras` do `frases-*.json` (marcada `completar: true`) e é gravada em `palavras/<slug>.mp3`, como as palavras-chave; sem `silabas` (nem palavra-chave igual no texto), ela é um `cartao`. As regras do tipo (lacuna, opções, sílabas, dica padrão) ficam em `assets/js/texto.js` (`lacunaDoCompletar`, `dicaDoCompletar`, `palavrasDoCompletar`...), as mesmas para o motor e a exportação.
- **Vozes dos personagens**: o roteiro (`narracao/parte-N/roteiro.json`) diz quem fala cada trecho, e o elenco fica em `ELENCO` (`tools/gravar-narracao.mjs`). **Interjeição ou som curto de personagem** (espirro, tosse, "Aaa…") fica com a NARRADORA: sozinho num bloco longo de narradora, ele fez o TTS ler a página quase toda na voz do personagem (Issue #80; regra em `docs/TODO-NARRACAO.md` §11). **Economia** (limite de R$ 30/mês do humano): a API paga só produz vozes; a conferência é local (`tools/transcrever.py`, Whisper).
- **Prévia**: uma voz com a parte em `previa` (no `vozes.js`) aparece no painel com só algumas frases gravadas (as demais usam a voz do aparelho) e nunca vira a voz padrão. Serve para o humano ouvir no livro antes de a produção seguir.
- Produção das gravações: `docs/TODO-NARRACAO.md` e `npm run gravar:narracao` (qualquer agente com autorização, via API do Gemini `gemini-3.8-flash-tts`; no ambiente do Claude, a chave é um segredo de rede injetado pelo proxy; ela **nunca** é impressa nem versionada). **Regras de uso da API: §2.7.** Lista do que gravar: `docs/narracao/frases-<livro>-parte-N.json`.
- **Prevenção de chiados, estalos, ruído branco e rajadas ao desligar**: no player (`assets/js/livro.js`), sempre chamar `pararGravacao()` (com `narrador.pause()`) ao término de cada frase (`onended`) e antes de esperar o silêncio entre frases (150–250 ms), evitando que o buffer de áudio do navegador permaneça aberto gerando ruído de fundo. Nas ferramentas de corte e montagem (`tools/otimizar-audio.mjs`, `tools/gravar-narracao.mjs`), nunca emendar blocos em degrau: aplicar rampa Hann de 10 ms de fade-in e fade-out em cortes de silêncio e junções de fala neural. Além disso, o piso de ruído estático de alta frequência gerado pela síntese neural (Gemini TTS) nas pausas internas e a rajada anômala nos últimos 150 ms de cada página (`tail burst`) devem ser filtrados pelo gate espectral (`tools/audio_gate.py`), que zera o ruído nas pausas e no fim do arquivo sem alterar a contagem total de amostras (`preserve_length: true`) e preserva 100% da integridade da fala. **Atenção (2026-11-28)**: o detector da rajada final antigo cortava a **última palavra** de muitas páginas (Issues #75, #76, #79; `docs/TODO-NARRACAO.md` §10). Nenhum filtro pode zerar um trecho sem confirmar que não é fala, e toda narração nova só é entregue depois de `node tools/conferir-narracao.mjs --fim` (Whisper no MP3 final) e de `npm run testar:audio` se o gate mudou.
- **O "arranhão de agulha" entre frases (2026-11-12)**: não era o player (na página inteira ele não salta nem pausa entre as frases; só acompanha o `currentTime`). Era o áudio: a página gravada é a emenda de vários pedidos à API (blocos: narradora + um personagem, `juntarBlocos` em `tools/gravar-narracao.mjs`), e **cada pedido** termina com a rajada do Gemini (~150–230 ms de ruído quase branco, RMS ~0,4 do fundo de escala, picos estourando), que ficava na pausa entre blocos, logo antes da frase seguinte. O `audio_gate.py` agora tira também essas rajadas internas (janelas de 30 ms altas e com planura espectral > 0,06 por ≥ 50 ms; a fala alta tem planura < 0,01), zerando com rampa Hann de 10 ms e sem mudar a duração. Para conferir um acervo sem mexer no resto: `python3 tools/audio_gate.py --so-rajadas <arquivos>` (só recodifica o arquivo que tiver rajada). O `otimizar-audio.mjs` roda o gate com `python3` ou `python` e **dá erro** se ele não rodar (antes, a falta do `imageio_ffmpeg` o fazia ser pulado em silêncio; agora o gate usa o `ffmpeg` do sistema como reserva), e o `gravar-narracao.mjs` mostra esse erro e para. **Para não voltar, em qualquer sessão e qualquer agente**: toda narração nova só é entregue depois de `node tools/conferir-narracao.mjs` terminar com "✅ Sem rajadas de ruído" (ele roda `python3 tools/audio_gate.py --verificar` em todos os `pN.mp3` e sai com erro se achar alguma); `docs/TODO-NARRACAO.md` §6.

### 2.7 Uso da API paga do Gemini (regra do humano, 2026-10-24)
A API é paga pelo humano, num projeto de hobby com **limite de R$ 30/mês** (era R$ 10 até 2026-10-24), e a verba precisa render para **muitos livros e, quem sabe, novas vozes**. Por isso:
1. **Só para produzir as vozes da leitura** (narração e palavras-chave) e, quando autorizado, **as ilustrações** (item 5). **Nada mais**: nem testes de acesso, nem transcrição, nem avaliação de áudio, nem texto, nem listar ou criar vozes "para ver".
2. **Só com autorização explícita do humano no prompt inicial da sessão.** Sem ela, a API não é chamada (nem para "um teste rápido"). O `tools/gravar-narracao.mjs` recusa sem `--autorizado`; passe a opção só quando o humano tiver autorizado aquela produção.
3. **Sempre do jeito mais econômico**: planeje com `--seco` (de graça), grave a página inteira num pedido só, não regrave o que já está bom (o `hash` evita), no máximo 2 tentativas, a conferência é **local e gratuita** (Whisper, `tools/transcrever.py`), e prefira o nível mais barato aprovado pelo humano (opções e preços em `docs/TODO-NARRACAO.md` §8.4).
4. **Registre o gasto**: cada rodada vai para `docs/narracao/gastos.csv` (o script faz isso). Ao fim do trabalho, diga ao humano quanto foi gasto.
5. **Imagens pela API só com autorização expressa do humano**, e só o que ele autorizou (§0.3): é o único caminho de arte do Claude, e o caminho alternativo do Gemini quando a cota do plano Pro acaba (com a chave fornecida pelo humano no ambiente dele). Sem custo extra, só a arte feita direto no Antigravity, dentro da cota. Pela API: `npm run gerar:imagens` (**Nano Banana 3**, `gemini-nano-banana-3`, **Batch**, ~US$ 0,017–0,019 por imagem aceita — metade do antigo Nano Banana 2), com o gasto em `docs/arte/gastos.csv`. Método, preços e lições (inclusive edição cirúrgica, sprites multi-quadro, RGBA nativo na API vs. `#FF00FF` no Antigravity e panorâmicas por ponte): `docs/ARTE-PELA-API.md` (§4.1 e §4.4).

### 2.8 Idiomas (bandeirinhas no topo do livro)
- O **português é o original** (`window.LIVRO` em `parte-N.html`). Cada tradução fica em `<livro>/traducoes/parte-N.<idioma>.js` (`en`, `fr`, `es`) e é carregada por `<script>` só quando o idioma é escolhido (funciona em `file://` e offline: o SW pré-baixa as traduções).
  ```js
  (window.TRADUCOES = window.TRADUCOES || {})['en'] = {
    obra: 'Don Quixote of La Mancha',
    paginas: [{ hash, capitulo?, titulo, texto, cartoes?: { ordem, itens } }],  // uma por página, na mesma ordem
    textos: { '👓 Lente da Realidade: ...': '👓 Reality Lens: ...', 'ARMADURA': 'ARMOUR' }  // dicionário pt → idioma
  };
  ```
  - `paginas[i]`: capítulo, título e texto (com as palavras-chave `{{WORD|SYL • LA • BLES|emoji}}` silabadas no idioma). `cartoes` só para os cartões do tipo `ordem` (a assinatura tem outra quantidade de palavras em cada idioma; palavras repetidas valem em qualquer um dos cartões iguais). Também para os do tipo `pedido` (as pegadinhas de cada idioma) e `completar` (`cartoes: { ordem, itens: [{ id, palavra, silabas, falta, posicao, emoji, opcoes, dicas }] }`: cada idioma escolhe as suas palavras, a letra que falta e as distratoras; o `exportar:traducoes` já põe esse bloco na fonte, e o `conferir:traducoes` confere se a `falta` está na `palavra`).
  - `textos`: legendas da cena, palavras dos cartões, falas da contagem, dicas dos hotspots, mensagem do fim. O motor traduz qualquer texto solto por `t(texto)`; o que faltar fica em português.
  - `hash`: copiado de `docs/traducao/fonte-<livro>-parte-N.json` (`npm run exportar:traducoes`). Mudou o português? `npm run conferir:traducoes` avisa quais páginas traduzir de novo.
- A **interface** (botões, painel de voz, dicas) fica em `IDIOMAS` no motor, com a bandeira (`assets/icones/bandeiras/*.svg`) e a variante de voz preferida (`pt-BR`, `en-GB`, `fr-FR`, `es-ES`). Idioma novo: uma entrada em `IDIOMAS` + os arquivos de tradução.
- Trocar de idioma refaz só os textos (`traduzirPagina`): a página, a lente e o progresso dos cartões continuam. A escolha fica em `cv-idioma` e vale para todas as partes; `?lang=en` abre direto num idioma (testes).
- **Narração**: cada idioma pode ter a sua narração gravada, com o mesmo fluxo do português (`npm run gravar:narracao -- --idioma en ...`, só com autorização do humano, §2.7):
  - pastas `<livro>/audio/narracao-<idioma>/` (com `elenco.json`: vozes, estilo, frase de amostra e nomes para o Whisper; e `parte-N/roteiro.json`) e `palavras-<idioma>/`;
  - frases em `docs/narracao/frases-<livro>-parte-N-<idioma>.json` (`npm run exportar:frases` exporta também as traduções);
  - no `vozes.js`, a voz leva `idioma: 'en'` (sem ele, é português); o painel só mostra as gravações do idioma atual;
  - sem gravação, a voz do aparelho naquele idioma (a escolha de voz é guardada por idioma: `cv-voz-en` etc.), inclusive nas palavras-chave.
- **Parte ainda sem tradução** (ex.: a Parte 4 de Dom Quixote, publicada só em português): o livro abre em português e mostra um aviso no idioma escolhido (`avisarSemTraducao`, texto `semTraducao` em `IDIOMAS`), ao abrir e ao tocar na bandeirinha. A escolha do idioma continua guardada, e as outras partes abrem traduzidas (decisão do humano, 2026-10-26).
- A segmentação de frases (`texto.js`) aceita o « » francês com espaço antes do fecho. Nas traduções, evite abreviações com ponto (Mr., Sr.), que cortariam a frase.
- **Portal e Menus Multilíngues**: `assets/js/i18n-site.js` estende o funcionamento multilíngue para fora dos livros (estante da biblioteca `index.html` e página explicativa `sobre.html`), com seletor de bandeiras sincronizado via `cv-idioma`.

### 2.9 Modo Desafio (segunda camada)
Atividades para quem **já lê sozinho** (~8 a 10 anos), opcionais e fora do caminho de quem está aprendendo a ler (pedido do humano, 2026-11-14). **Especificação, formato dos dados e regras de conteúdo: `docs/DESAFIOS.md`.**
- **Ganchos em `livro.js`** (seção "MODO DESAFIO", mínimos): o botão 🧩 `#btn-nivel` (junto do Aa, `aria-pressed`), a preferência `cv-nivel` (`'1'` desligado, `'2'` ligado), `body.modo-desafio`, `quadroDesafio(i)` (chamado por `montarConteudoDoTexto`, depois do `.quadro-atividade`, por isso sobrevive a idioma e maiúsculas), `fecharDesafio()` (troca de página, de idioma, Esc) e o carregamento **sob demanda** (`carregarRecurso`, como o contador). Com o modo desligado, nada da camada é baixado e o livro é exatamente o de antes.
- **Motor da camada**: `assets/js/desafios.js` + `assets/css/desafios.css` (CSS próprio, sem classes Tailwind novas). Expõe `window.CamadaDesafios` (`ligar`, `desligar`, `quadro`, `abrir`, `fechar`, `aoTrocarIdioma`). Monta o **quadro** índigo no fim da folha de texto (não tem `.sentence`: a leitura guiada não o lê) e o **caderno** (`#caderno-desafio`, uma `.phonics-backdrop`: bloqueia a virada e as setas como o cartão de alfabetização; fecha com ✕, toque fora, Esc ou troca de página). Os 7 tipos de etapa (`quiz`, `ordenar`, `classificar`, `lacunas`, `ligar`, `enigma`, `erro`) são todos por toque, com botões ≥ 48 px; errar só balança, e a dica aparece depois de 2 erros na etapa. Sem relógio, pontos ou vidas.
- **Dados**: `<livro>/desafios/<nome do HTML>.js` (`parte-5.html` → `desafios/parte-5.js`; `LIVRO.desafios` troca o caminho), com `window.DESAFIOS`. Sem o arquivo, ou fora do português, o 🧩 fica ligado sem quadros e um aviso curto explica (`desafiosPreparando`, `desafiosSoPortugues`). Textos da interface em `IDIOMAS` (`nivelLigar`, `abrirDesafio`, `conferir`, `voceSabia`...).
- **Progresso** (selos ganhos): `cv-desafios-<livro>-<parte-N>` (lista de índices de página; rascunhos com `-rascunho`). Na última página, a tela de conquista mostra os selos da parte.
- **Testes**: `?nivel=2` liga (sem gravar a preferência), `?nivel=1` desliga, `?desafio=1` abre o caderno da página de `?page=N`. `npm run conferir:desafios` valida todos os `*/desafios/parte-*.js` (erros saem com código 1). O `build:sw` põe os desafios no pré-cache e no "Baixar" de cada parte publicada.

### 2.10 Revisões do Autor, Sugestões e Avaliações (`assets/js/colaboracao.js` + `backend/`)
- **Anotação por página**: botão discreto `#btn-anotar` na barra inferior (`#barra-base`), disponível em livros publicados e rascunhos. Para leitores comuns, exige 2 toques seguidos ou segurar ~750 ms (trava infantil). Com o **Modo Autor** ativado (`cv-autor-chave` validada e salva no `localStorage`, via modal ou `sobre.html`), abre em 1 toque e funciona até offline (enfileira em `cv-revisoes-fila` e sincroniza ao reconectar).
- **Ponte serverless (`backend/` na Vercel + Supabase + GitHub Issues)**:
  - `POST /api/revisoes` cria Issues no GitHub com a referência exata da página (`?page=N`, lente, idioma e arquivo-fonte): etiqueta **`revisao-autor`** (quando autenticado com `AUTHOR_KEY`) ou **`sugestao-leitor`** (terceiros).
  - `GET/POST /api/avaliacoes` grava notas de **0 a 5 estrelas** por parte (`cv_avaliacoes`, 1 voto por `deviceId`) e comentários opcionais (`cv_comentarios` nascem como `pendente`; `email` opcional fica privado no Supabase e nunca vai para o repositório público).
  - `GET/POST /api/admin` + `backend/public/index.html` (`/admin`) formam o mini-painel de moderação protegido pela mesma `AUTHOR_KEY`.
- **Fluxo para agentes**: quando o humano pedir para tratar as observações do site, rode **`npm run revisoes`** (`tools/revisoes.mjs`) para listar as Issues abertas separadas entre `revisao-autor` (prioritárias) e `sugestao-leitor`.

### 2.11 Google, prévias de link e endereços em inglês (`tools/build-enderecos.mjs`)
Pedido do humano em 2026-12-22 ("Arrumar para o Google"). Tudo sai do build; nada disso se edita à mão.
- **Textos** (título da estante, descrições): `tools/enderecos-textos.mjs`. O título de cada parte vem da capa do livro (`LIVRO.obra` + título da página 0, e a tradução), na mesma fórmula de `tituloDaAba()` do motor. Parte sem descrição: o build avisa.
- **`<head>`**: em cada parte publicada, na estante e no `sobre.html`, o trecho entre `enderecos:inicio` e `enderecos:fim` (título, descrição, `canonical`, `hreflang`, Open Graph) é gerado. O bloco `sem-script` do `<body>` (um `<noscript>` com título, descrição e capítulos) também.
- **Endereços em inglês**: `parte-N.en.html`, `index.en.html` e `sobre.en.html` são **cópias geradas** da página em português, na mesma pasta, só com o `<head>` em inglês. O livro é o mesmo: o texto vem de `<livro>/traducoes/parte-N.en.js`, e o motor lê o idioma do endereço. **Nunca edite um `.en.html`**: edite o original e rode o build.
  - Ordem do idioma ao abrir: `?lang=`, o do endereço, o guardado no aparelho (`cv-idioma`), português. O endereço em inglês só grava `cv-idioma` se nada estava escolhido.
  - Ao tocar na bandeirinha, a barra de endereço acompanha (`sincronizarEndereco`, sem recarregar). Links entre páginas passam por `enderecoNoIdioma`. O endereço antigo (`parte-N.html`, com ou sem `?lang=en`) continua valendo, e o "Continuar lendo" guarda sempre o endereço em português.
  - **Offline**: os `.en.html` não entram no pré-cache (dobrariam os HTML no tablet). Sem internet, o service worker entrega a página em português guardada, e o motor a mostra em inglês por causa do endereço.
  - Scripts que varrem `parte-*.html` têm de pular os `.en.html` (`/\.[a-z]{2}\.html$/`).
  - **Francês e espanhol**: a mesma máquina serve (só *Dom Quixote* tem as traduções). Falta escrever os textos deles em `enderecos-textos.mjs` e pôr o código em `IDIOMAS_COM_ENDERECO` (`livro.js`, `i18n-site.js`) e nas expressões `(?:en)` desses dois e do `sw.template.js`. Não foi pedido.
- **Por que assim**: o Google recomenda [um endereço por idioma](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites), e não trocar o idioma por cookie ou preferência do navegador, e as versões ligadas por [`hreflang`](https://developers.google.com/search/docs/specialty/international/localized-versions) nos dois sentidos. O `?lang=en` já era outro endereço, mas o HTML chegava com título e descrição em português, e o Google [desaconselha trocar o `canonical` por JavaScript](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics). O corpo do livro segue montado por JavaScript, que o Google executa. Ficar na mesma pasta mantém todos os caminhos relativos.
- **`sitemap.xml`**: todas as páginas públicas nos dois idiomas. O `lastmod` só muda quando o conteúdo muda (hash no comentário ao lado). `dom-quixote/`, `dom-quixote/volume-2/` e `robin-hood/` **não entram**: são redirecionamentos imediatos para a estante, que o Google [trata como permanentes](https://developers.google.com/search/docs/crawling-indexing/301-redirects); servem para a prévia do link compartilhado.
- **Rascunhos** (`rascunho: true`): `noindex`, sem endereço em inglês e fora do `sitemap.xml`. A Parte 4 antiga (`docs/arquivo/`) e o painel de moderação também têm `noindex`. Não há `robots.txt`: num projeto do GitHub Pages ele não ficaria na raiz do domínio, único lugar em que vale.
- **Contador**: o GoatCounter usa o `canonical` como caminho. Por isso `?page=3` e afins contam na própria parte, `index.html` conta como a estante, e as visitas aos endereços em inglês aparecem separadas (quem lê em inglês pelo endereço em português conta no português). Ver §2.12.

### 2.12 O que o contador conta (`assets/js/contador.js`)
Pedido do humano em 2026-12-22: contar as leituras sem internet, as instalações e se os leitores avançam pelos livros. Os números novos valem **a partir da publicação dessa versão, em cada aparelho quando ele se atualiza**; o que foi lido offline antes não se recupera.

| No painel | O que quer dizer |
| :--- | :--- |
| `/classicos-vivos/robin-hood/parte-1.html` (e `parte-1.en.html`) | **Visitas** à página: o mesmo aparelho conta uma vez a cada 8 horas, com ou sem internet. |
| Ao tocar nessa linha, a origem **"Lido sem internet"** | Quantas dessas visitas foram feitas offline e chegaram depois. Aparecem **no dia do envio**: o GoatCounter não aceita a data da leitura. |
| Evento `Robin Hood, Parte 1: começou` | Leituras que saíram da capa. |
| Evento `Robin Hood, Parte 1: metade` | Leituras que chegaram à metade das páginas. |
| Evento `Robin Hood, Parte 1: fim` | Leituras que chegaram à última página. |
| Evento `Instalou o site` | Aparelhos com o site instalado, uma vez cada. Não desconta quem desinstala. |

- **Idioma do avanço**: o da leitura naquele momento: `Robin Hood, Parte 1 (inglês): começou`, `(francês)`, `(espanhol)`; sem nada, português. O das visitas é o do endereço (§2.11), por isso os dois podem diferir um pouco.
- **Uma leitura**: cada marca conta uma vez por aparelho até a criança chegar ao fim e sair da capa de novo. Contar uma marca conta as anteriores que faltarem (quem abre pelo "Continuar"), para "começou" nunca ser menor que "fim". A página precisa ficar aberta por 5 segundos, à vista e sem o aviso do adulto na frente. Mede **páginas abertas**, não prova que o texto foi lido.
- **"Começou" pode passar das visitas**: o GoatCounter junta numa visita só aparelhos iguais na mesma rede (os tablets da escola, por exemplo); os eventos e as visitas offline não passam por essa junção.
- **Total do painel**: os eventos entram no "Totais" e o fazem subir. Para ver só visitas, marque *Desconsiderar eventos* (*Exclude events*) na configuração do painel.
- **Instalação**: Chrome, Edge e Samsung Internet avisam (`appinstalled`). Safari (iPhone e iPad) e Firefox não avisam: conta na primeira vez que o site abre como aplicativo. Quem já tinha instalado antes entra da mesma forma.
- **Fila offline** (`cv-contador`, no `localStorage`): até 80 itens, por até 60 dias, com a página ou o evento e a hora. O item sai da fila antes do envio, e assim nada conta duas vezes; se a página fechar no meio, perde-se um. A hora e o código interno do item nunca são enviados, nem o `?page=N`.
- **Bloqueadores de anúncio** (combinado com o humano, 2026-12-22): se há internet e o contador não passa, nada é enviado nem guardado. Nunca contornar (domínio próprio, servidor intermediário, outro caminho).
- **Tirar um aparelho da conta** (o do autor, por exemplo): abrir nele o site uma vez com `#toggle-goatcounter` no fim do endereço. Repetir volta a contar.
- **Mudou o que é contado ou guardado?** Atualize o aviso aos pais (`avisoPaisTexto`, 4 idiomas em `i18n-site.js`, e o texto em português do `sobre.html`).
- **Testar**: o arquivo só age no endereço oficial. Use um navegador automático com `--host-resolver-rules` apontando tudo para um servidor local, com cópias do `count.js` e do `/count`: assim nada chega ao painel de verdade.

---

## 3. Diretrizes Pedagógicas, UX e Crítica à Gamificação

### 3.1 A Dupla Lente da Imaginação (recurso próprio de Dom Quixote)
> O motor oferece as duas lentes a qualquer livro, mas elas nasceram do tema de *Dom Quixote* (o choque entre o real e o imaginado). Um livro novo só usa esse recurso, ou cria o seu, se o mapa da obra pedir (receita geral §3). Regras da Imaginação em Dom Quixote: `docs/receitas/DOM-QUIXOTE.md` §3.

- Cada página oferece dois pontos de vista alternáveis pela chave da lente (barra estreita logo abaixo da ilustração, §2.4):
  1. **Lente da Realidade**: O mundo como ele é (Alonso Quixano idoso em sua poltrona; bacia de latão na cabeça; camponesa Aldonza; moinhos de vento na colina).
  2. **Lente da Imaginação**: Como Dom Quixote enxerga com seus olhos poéticos (O rei em seu trono com dragões e o **leão guardião**; armadura dourada reluzente; Princesa Dulcineia do Toboso; gigantes descomunais agitando braços de vento).
- **Consistência Textual**: O texto literário principal **não** é alterado ao trocar de lente; a cena visual é que se metamorfoseia, ensinando à criança a magia de ler e imaginar.

### 3.2 Fronteira Rígida da Pronúncia Silábica (`speakWord`)
- **Regra de Ouro**: A pronúncia silábica pausada (ex: `I-MA-GI-NA-ÇÃO`, `CA-VA-LEI-ROS`, `DRAGÕES`) aplica-se **exclusivamente** às palavras destacadas em caixa alta dentro do bloco de texto narrativo.
- **Proibição de Poluição Visual**: **NUNCA** adicionar cartões com leitura silábica ou balões de fala extensos dentro do quadro da cena interativa ou nas áreas de drop. O quadro da cena deve permanecer limpo, focado na arte e na atmosfera visual.
- **Cartão de Alfabetização** (`#phonics-modal`): ao tocar numa palavra-chave, abre-se um cartão **centralizado na tela** (vertical e horizontal), sobre um fundo escurecido, com o emoji, a palavra e as **sílabas em blocos de cores alternadas** (rosa, azul, amarelo, verde), para a criança ver onde cada sílaba começa e termina. O cartão **permanece aberto até um toque fora dele** (ou Esc), sem temporizador: a criança lê no próprio ritmo. Tocar no cartão repete a pronúncia. Ele fecha sozinho ao trocar de página. É uma camada sobre o livro inteiro, nunca um elemento dentro do quadro da cena.

### 3.3 Postura Crítica contra o Excesso de Gamificação
- **Aviso Mandatório**: Os agentes devem ser **sempre rigorosamente críticos** quanto a possíveis excessos de gamificação ao longo da narrativa.
- A interatividade **nunca deve competir com a leitura nem quebrar o ritmo poético do livro**.
- **Regra Prática**: Botões ou cartões arrastáveis que não geram transformação tangível e divertida na cena são ruído pedagógico e devem ser banidos.
  - *Exemplo real (Página 6)*: Na cena da sagração de cavaleiro, havia cartões para arrastar "LUA CHEIA" e "ESPADA" que apenas faziam a imagem tremer sem alterar a ilustração. Foram eliminados para manter o quadro limpo, preservando a interatividade das palavras apenas no texto da história.
  - *Exemplo de boa interatividade (Página 8, `?page=7`)*: O botão "VENTO" não é decorativo; ele dispara fisicamente a rotação acelerada das pás dos moinhos com som sintetizado de rajada e partículas `💨`, até culminar na transformação mágica dos moinhos nos gigantes de Cervantes.
- **Padrão ouro** (nota 10 do humano): a assinatura da carta (Dom Quixote, Parte 3, cap. 18), em que a criança ajuda Sancho a lembrar as palavras na ordem certa. O crivo de seis perguntas e o cardápio de atividades alfabetizadoras estão na receita geral (`docs/RECEITA-CLASSICO-VIVO.md` §6.2).

### 3.4 Biblioteca para Crianças, Detalhes para Adultos
- `index.html` é uma **estante lúdica**: livros como capas grandes e tocáveis numa prateleira de madeira, com botão ▶. **Quanto menos texto, melhor**: nada de descrições, pilares, faixas etárias ou títulos de capítulos.
  - **Prateleira de cima**: as 4 partes do primeiro volume de Dom Quixote, publicadas (a capa de cada uma é o `p0-real` da parte, fixa no HTML).
  - **Segundo volume** de Dom Quixote (Partes 5–8): boxset próprio ao lado do primeiro (`#boxset-quixote-2`), que abre (`#colecao-expandida-2`) com as partes publicadas e as que faltam como capas com cadeado 🔒 (`.parte-trancada`, `data-em-producao`: um toque dá o aviso gentil de que ainda está sendo feita). As **Partes 5 e 6 estão publicadas**; as Partes 7 e 8 seguem em rascunho. A lista do botão "Baixar" de cada parte publicada (`ARQUIVOS_PARTE` em `offline-manager.js`) é refeita pelo `npm run build:sw` (rascunhos ficam de fora).
- **Obras em produção** (`assets/js/acervo.js`, lista única lida pela estante e pela página dos adultos): cada entrada tem `situacao` (`'fila'` ou `'rascunho'`), a `estante` onde aparece a capa-teaser (ou `null`, para uma versão nova de uma parte já publicada) e o `href` do rascunho. **Só entra ali o que já é rascunho ou está na fila para virar rascunho em breve** (decisão do humano, 2026-10-25): nada de cadeados de "próximos clássicos" sem obra definida.
- Tudo que é informação para adultos (proposta pedagógica, acervo detalhado, instruções de instalação e voz, licença) fica em `sobre.html`, acessível por um botão discreto "Para adultos" (ícone ⓘ). Lá fica também a seção **Livros em produção**, com a chave **"Mostrar os rascunhos"** (lembrada no aparelho em `cv-rascunhos`): ligada, lista as obras do `acervo.js`, e os rascunhos se abrem por ali. Na estante, nunca.
- **Publicar uma obra**: tirar `rascunho` do `window.LIVRO`, tirar a entrada do `acervo.js`, pôr a capa fixa na prateleira certa do `index.html` e a descrição no "Acervo" de `sobre.html` (textos traduzidos em `assets/js/i18n-site.js`). Livro novo: uma prateleira nova para ele. Escrever a descrição da parte em `tools/enderecos-textos.mjs` e rodar `npm run build:previas` e o build: o endereço em inglês e o `sitemap.xml` saem sozinhos (§2.11).
- **Fluxos de Leitura ("Continuar", "Ler de Novo" e "Recomeçar Página")**:
  - `Continuar de onde parou`: guarda o progresso da leitura em `localStorage` (`cv-progresso-<livro>` e `cv-ultimo-livro`), oferecendo atalho destacado "Continuar da Página X" tanto na capa do livro quanto na estante da biblioteca (`index.html`).
  - `Ler de Novo`: na última página, limpa e reinicia o estado de todas as páginas (cartões, lentes, camadas) e retorna à capa.
  - `Botão 🔄 Recomeçar`: presente nas páginas de leitura ao lado do botão de lente, permite à criança reiniciar apenas as interações daquela página atual de volta ao estado inicial para brincar de novo à vontade.
- **Aviso do adulto** (`abrirPortao` no motor, decisão do humano, 2026-10-26): na primeira abertura de uma obra no aparelho, um aviso no idioma pedido pede que um adulto leia o livro antes ou junto, conta os cuidados da adaptação e o uso de IA (traduções ainda não revisadas por nativos) e traz o e-mail de contato. O adulto libera com uma conta de duas operações que muda a cada vez e escolhe **só o português** ou **todos os idiomas**; uma bandeirinha ainda não liberada abre o aviso de novo. Guardado por obra em `cv-adulto-v<VERSAO_PORTAO>-<obra>` (`'pt'` ou `'todos'`); para todos lerem de novo um texto novo, suba `VERSAO_PORTAO`. Rascunhos não pedem, e os testes abrem com `?adulto=1`. É ciência informada, não segurança: o texto não promete que só adultos passam.
- **Notificação de Atualização do PWA**: Quando o service worker detecta uma nova versão em cache, um aviso sutil (`✨ Nova versão disponível`) convida o usuário a atualizar com um toque. O navegador só confere o `sw.js` ao abrir uma página, e o app no tablet volta do segundo plano sem abrir nenhuma: por isso a estante e os livros pedem `reg.update()` ao voltar à tela (`visibilitychange`, no máximo a cada 5 min) e mostram o aviso também no `controllerchange` (versão ativada por outra aba). **Botão "Buscar a versão mais nova"** (🔄 verde no topo da estante, `#btn-buscar-versao`; pedido do humano, 2026-11-14). **A lógica dele fica num `<script>` dentro do próprio `index.html`, com textos nos 4 idiomas e estilos próprios**: a estante sempre vem da rede, mas os `.js`/`.css` podem estar velhos no aparelho, e é justamente aí que o botão precisa responder (no tablet preso na versão antiga, o botão aparecia e não fazia nada, porque o `i18n-site.js` era o velho): força a busca; se houver versão nova, espera ela baixar e ativar (com aviso "Baixando…") e recarrega; se não houver, avisa "Você já tem a versão mais nova ✓ (versão xxxxxx)" por 2,5 s e recarrega do mesmo jeito; sem internet, só avisa.

### 3.5 Linguagem: simples sem perder a beleza
- **Leitor de referência: uma criança de 6 anos ouvindo (ou lendo junto com) um adulto.** Retorno do humano (2026-10-25): o texto das Partes 2–4 estava rebuscado demais, com construções complexas e palavras arcaicas, longe da realidade brasileira.
- **Faça**: frases curtas (uma ideia por frase), ordem direta, palavras do dia a dia do Brasil (pousada, moça, "o senhor", estilingue, "tremendo que nem gelatina"), verbos concretos e imagens vivas (o vinho "como um rio vermelho"). Diminutivos e expressões afetivas cabem.
- **Evite**: "vossa mercê", "donzela", "estalagem", "aposento", "desventurada", "sonâmbulo", "carmesim", ênclises e mesóclises rebuscadas, adjetivos empilhados ("vívido", "colossal", "engenhoso" na mesma frase) e palavras que só aparecem em livro antigo.
- **Palavras difíceis que fazem parte da história** (odre, elmo, bolota, fole, fidalgo) podem ficar, com uma explicação curta no próprio texto: "os odres: grandes sacos de couro, cheios de vinho". Nomes de Cervantes (Pandafilando da Fosca Vista, Alifanfarrão) ficam: são divertidos.
- Vale também para as traduções (§2.8), cada uma no dia a dia de uma criança daquele idioma.

### 3.6 Proteção da infância
- Muitos clássicos foram escritos quando a ideia de proteger a criança não existia como hoje. Adaptar é também trazer a obra para os valores de agora: sem violência como eixo, sem humilhação como piada, sem conteúdo adulto, sem medo gratuito, sem preconceito, sem castigo cruel apresentado como justo. O conflito, o perigo e a emoção que a história precisa ficam; muda a forma.
- Cada decisão é registrada com o motivo (no mapa da obra, receita geral §3). Exemplo: os cortes de Dom Quixote em `docs/receitas/DOM-QUIXOTE.md` §1.3.

## 4. Pipeline de Ilustração: Nano-Banana, Desacoplamento e Banco de Referências

### 4.1 Uso Obrigatório do Nano-Banana (padrão: Nano Banana 3)
- **Regra Indiscutível**: Todas as ilustrações, cenários, personagens e adereços visuais do projeto devem ser produzidos **exclusivamente através do Nano Banana 3** (`image-generator` nativo no Antigravity ou `gemini-nano-banana-3` via API Batch, `docs/ARTE-PELA-API.md` §4.4). Sempre ancore os prompts nas referências aprovadas da obra e reforce textura artesanal orgânica (aquarela/lápis de cor ou papel recortado fosco) para evitar acabamento liso/artificial.
- **Edição Cirúrgica e Multi-Quadro**: o Nano Banana 3 permite editar objetos específicos sem deslocar câmera, luz ou `hotspots`, além de gerar quadros intermediários alinhados pixel a pixel para animações naturais (ex.: `repouso → meio → coachando`). No Antigravity nativo (que vai até `16:9` e salva `.jpg`), panorâmicas largas podem ser feitas sem emenda por **ponte de inpainting entre âncoras** (`docs/ARTE-PELA-API.md` §4.4).
- **Proibição de Gambiarras Gráficas**: É terminantemente proibido tentar montar ilustrações por colagem vetorial SVG externa ou composições manuais quando o usuário pedir arte. O Nano-Banana possui sensibilidade única para aquarela infantil, guache caloroso e contornos suaves de lápis de cor.
- **Camada ≠ colagem achatada.** A distinção é importante:
  - ✅ **Permitido e incentivado (§4.2)**: o Nano-Banana gera o cenário limpo e, separadamente, personagens e adereços com fundo transparente, que o **livro** sobrepõe no HTML. Cada camada continua independente, animável e reutilizável.
  - ❌ **Proibido**: abrir uma ilustração pronta (com personagens) num editor, colar um recorte por cima e salvar o resultado como uma nova cena "achatada". Exemplo real: a antiga `p6-imag` era a capa (`p0-imag`) com Sancho na ilha colado dentro do arquivo. Perde-se a vantagem das camadas (nada se move), o fundo não é um cenário limpo e a cena não corresponde à da Lente da Realidade. Se a cena precisa de um elemento a mais, ele vira uma **camada no DOM** ou a cena é **gerada de novo inteira** pelo Nano-Banana.

### 4.2 Arquitetura Desacoplada: Cenário Separado de Personagens (Layered Scene)
Para possibilitar ricas experiências interativas sem perder a fidelidade artística do livro ilustrado:
1. **Cenário de Fundo (Background)**:
   - Produzido **limpo**, em proporção 16:9 (`aspect-[16/9]`, `object-contain`), sem personagens fixados diretamente no desenho.
   - Serve como palco imersivo permanente.
2. **Personagens e Adereços em Camadas (Transparent Sprites)**:
   - Produzidos com **fundo transparente (PNG com canal alfa)** ou fundo branco puro isolado para recorte de precisão.
   - Sobrepostos ao cenário através de posicionamento absoluto/relativo no DOM.
   - **Transparência e recorte**: pela **API (`gemini-nano-banana-3`)**, é possível pedir PNG RGBA com transparência nativa ou decomposição em camadas. No **Antigravity nativo** (que entrega `.jpg` sem alfa) ou quando precisar de recorte garantido, peça **fundo magenta puro `#FF00FF`, nunca branco** (o branco come as partes claras e deixa "chão"; ver P-003/P-005) e recorte com `tools/recortar-camada.py`. Para **sprites multi-quadro** (animação em 2–3 quadros), recorte todos os quadros pela **mesma caixa delimitadora unificada (união)** para não "pular" na troca.
   - Camadas que o livro carrega ficam em `<livro>/imagens/camadas/` (WebP com alfa, gerado por `npm run build:images`). No `parte-N.html`, o `src` da camada aponta para o **`.webp`** (o motor não troca a extensão; um `.png` no código não carrega e cai no emoji). Recortes usados só como referência de prompt ficam em `biblioteca/referencias/`.
   - **Quando usar camada × ilustração inteira** (modelo híbrido):
     | Use **camada** quando o elemento… | Use **ilustração inteira** quando… |
     | :--- | :--- |
     | se move ou é animado (pás girando, porquinhos dançando, burrico andando, notas musicais) | é a grande transformação da **Lente da Imaginação** (a pintura integrada pesa mais que a animação) |
     | aparece/some com uma interação **independente** das outras (flauta, sopa): aceita **qualquer ordem** e combinações sem gerar uma imagem por combinação | personagens se **tocam ou interagem fisicamente** (escudo na mão, lança no punho, abraço): recortes separados não casam com a pose |
     | se repete em várias cenas (o mesmo Sancho, o mesmo Rocinante) | a luz, sombra ou atmosfera da cena inteira muda |
   - **Regras de integração das camadas** (para não parecer "colado"):
     1. Mesma **direção de luz**, paleta e espessura de traço do cenário. Gere a camada usando o cenário como imagem de referência.
     2. **Sombra de contato pintada no próprio sprite** (uma mancha suave sob os pés/cascos), para o personagem "pisar" no chão.
     3. Mesma **escala e perspectiva**: posicione e dimensione em `%` do quadro 16:9, ancorando pela base (pés), e confira nas duas orientações.
     4. Recorte limpo, **sem halo branco** nas bordas. Se o Nano-Banana entregar fundo branco, faça o recorte antes de versionar.
     5. Cada variação de pose (pastor parado × tocando) é um sprite próprio com **o mesmo enquadramento e tamanho de tela**, para trocar sem "pular".
   - **Motor de camadas implementado** (§2.5): `cena.camadas` com posição em % (`x`, `y` = base, `w`), visibilidade pelo estado (`item`: aparece depois que o item é usado; `ate`: some quando o item é usado), animação contínua (`anim`: `balanco`, `flutuar`, `girar`, `pulsar`, `martelar`) e efeitos de um toque (`efeito`: `cambalhota`, `pulo`, `estouro`, `atravessar`). Véus sem arte (ex.: a escuridão da noite) usam `fundo` com um gradiente CSS. Todas as partes de Dom Quixote já usam camadas (na Parte 1, as pás dos moinhos e a pousada).
3. **Mecânica Progressiva (Páginas 3, 4 e 5)**:
   - **Página 3 (`?page=2`, Capítulo 2 - A Armadura do Bisavô)**: Cada clique ou drop de um item da bandeja (`ARMADURA`, `BACIA`, `ESCUDO`, `LANÇA`) revela uma nova ilustração do personagem se vestindo progressivamente (`p2-real-stage-1.webp` a `p2-real-stage-4.webp`).
   - **Página 4 (`?page=3`, Capítulo 3 - O Cuidado com Rocinante)**: Cada clique ou drop de carinho (`MAÇÃ`, `CENOURA`, `ESCOVA`) revela uma nova ilustração do cavalo se alimentando alegremente, ganhando energia e com as crinas penteadas com esmero (`p3-real-stage-1.webp` a `p3-real-stage-3.webp`).
   - **Página 5 (`?page=4`, Capítulo 4 - O Acolhimento na Pousada)**: Os botões de `TROMBETA` e `SOPA` mostram, em camadas independentes e em qualquer ordem, o pastor tocando flauta com os porquinhos dançando e o estalajadeiro servindo a sopa (`camadas/p4-*.webp`; as antigas ilustrações inteiras `p4-real-flauta`/`p4-real-sopa` foram aposentadas).
   - **Regra das ilustrações cumulativas**: quando cada etapa **contém** as anteriores (a etapa 2 já mostra o peitoral da etapa 1), os itens **precisam seguir uma ordem fixa**, a mesma do texto, declarada em `cena.cartoes.ordem` (tipo `progressivo`). O próximo item brilha (`.card-next`), os seguintes ficam esmaecidos (`.card-waiting`) e um toque fora de ordem só dá uma dica gentil (som `hint` + balanço do cartão certo), **sem trocar a cena**. Nunca escolha a etapa pela *quantidade* de itens usados: esse foi o bug "toco na bacia e ele veste o peitoral". Se a interação precisar aceitar qualquer ordem, use **camadas independentes** por item (ver acima) ou ilustrações independentes por item (não cumulativas).
   - Usar um item com a Lente da Imaginação ativa volta para a Lente da Realidade (vestir e cuidar acontecem no mundo real).
   - **Tempo de Contemplação do Leitor**: É terminantemente proibido forçar auto-toggle, transições automáticas precipitadas ou piscamentos relâmpagos para a imaginação. O leitor infantil deve contemplar a cena real concluída pelo tempo que desejar. O botão da Lente da Imaginação apenas pulsa suavemente para convidar a criança à transformação deliberada.

### 4.3 Estrutura de Ativos (sem duplicatas) e Banco de Referências
```text
classicos-vivos/
├── assets/                              # Compartilhado por todos os livros
│   ├── js/  livro.js                    # O MOTOR dos livros (editado à mão)
│   ├── js/  texto.js                    # frases, HTML e texto falado (motor + exportação)
│   ├── js/  acervo.js                   # obras em produção (fila/rascunho): teasers da estante e lista para adultos
│   ├── js/  i18n-site.js                # idiomas e interações da estante (index) e de sobre.html
│   ├── css/ livro.css                   # estilo dos livros (editado à mão)
│   ├── css/  tailwind.css · fonts.css · icons.css
│   ├── fonts/                           # woff2 locais
│   └── icones/                          # ícones do app (PWA)
├── tools/                               # scripts de build (fontes, ícones, Tailwind, WebP, service worker)
├── docs/  RETOMADA.md (comece por aqui numa sessão nova) · RECEITA-CLASSICO-VIVO.md (receita geral) · PLANO-DOM-QUIXOTE-PARTES-4-7.md · BACKLOG.md (pendências) · HISTORICO.md (entregas) · TODO-NANO-BANANA.md · TODO-NANO-BANANA-PARTES-2-4.md · PLANO-PARTES-2-4.md · TODO-NARRACAO.md · ARTE-PELA-API.md
│   ├── receitas/                        # receitas específicas por obra ou tipo de adaptação (DOM-QUIXOTE.md)
│   ├── cadernos/                        # um caderno por parte em produção (fases, decisões, notas do humano)
│   ├── arquivo/                         # versões aposentadas guardadas para reaproveitar (ex.: traduções antigas)
│   ├── fila/                            # antiga fila Claude ↔ Gemini (encerrada em 2026-10-25; registro)
│   ├── narracao/                        # frases e palavras-chave a gravar (gerado)
│   └── traducao/                        # o que traduzir, parte por parte (gerado)
├── index.html                           # Biblioteca das crianças (estante de livros, quase sem texto)
├── sobre.html                           # Detalhes para adultos (proposta, acervo, uso no tablet, licença)
├── sw.js · manifest.webmanifest
└── dom-quixote/
    ├── parte-1.html … parte-N.html      # só conteúdo (window.LIVRO), ver §2.5; rascunhos com `rascunho: true`
    ├── audio/                           # narração gravada: vozes.js, <voz>/parte-N/<id>.mp3, palavras/
    ├── traducoes/                       # parte-N.<idioma>.js (en, fr, es), ver §2.8
    ├── imagens/                         # FONTE ÚNICA do que o livro carrega (cenas pN-*.webp)
    │   ├── parte-2/ parte-3/ parte-4/   # cenas de cada parte (a Parte 1 fica na raiz de imagens/)
    │   │   └── camadas/                 # sprites com alfa daquela parte (WebP)
    │   ├── camadas/                     # sprites com alfa da Parte 1
    │   └── objetos/                     # ícones SVG das bandejas
    └── biblioteca/
        ├── CATALOGO.md
        └── referencias/                 # NÃO carregado pelo livro: contexto para o Nano-Banana
            ├── personagens/             # Sprites com canal alfa (Alonso simples, armadurado, dourado, etc.)
            ├── cenarios/                # Cenários vazios 16:9 (sótão, etc.)
            └── itens/                   # Adereços isolados (bacia, escudo, cocho...)
```
- **Nunca copie** uma ilustração de `imagens/` para `biblioteca/`. Cenas finalizadas já servem de referência: aponte o caminho original.
- Ilustração nova: salve o PNG/JPG em `imagens/`, rode `npm run build:images` (converte para WebP e apaga o original) e depois `npm run build:sw`.
- **Uso como Contexto**: Ao solicitar novas cenas ao Nano-Banana, os caminhos desses ativos de referência devem ser informados no prompt para que a IA mantenha total continuidade de design, proporção, tons de pele e vestimentas ao longo de toda a coleção.

### 4.4 Coerência Mitológica e Literária dos Monstros e Transformações
- **Proibição de Monstros Estilo Alien / Cartoon Genérico**: As transformações imaginárias devem respeitar a atmosfera clássica da literatura de Cervantes.
- *Caso dos Moinhos (Página 8 / `?page=7` / Capítulo 7)*: Os gigantes não podem ser aliens ou "blobs" coloridos sem nexo. Devem ser titãs mitológicos de pedra, terra e musgo cujos braços giratórios são as próprias vigas dos moinhos girando no vendaval, com Dom Quixote investindo heroicamente de lança em punho e Sancho Pança abismado sobre o burrico.

---

## 5. Como testar no tablet (sem tablet)

Antes de entregar, o livro é aberto num **navegador automático** (sem janela), nos dois tamanhos de tablet: **retrato 800 × 1280** e **paisagem 1280 × 800**. Confira que o texto aparece inteiro, as duas lentes, cada atividade até o fim, o botão 🔄 Recomeçar e a virada de página, e tire capturas de tela das páginas mexidas.

- **Agentes**: usam o **Chromium com o Playwright** (nos contêineres na nuvem do Claude Code, já vêm instalados; em outro ambiente, como o do Antigravity, instale o Playwright ou use o navegador que o agente controla). Sirva a pasta do projeto com `python3 -m http.server 8765` e abra `http://localhost:8765/dom-quixote/parte-N.html?page=P&adulto=1` (`adulto=1` pula o aviso do adulto; `&imag=1` abre a Imaginação). Clique nas atividades com `locator.click()`: o motor usa *pointer events*, e um `element.click()` dentro de `evaluate` não aciona os cartões. Pelo `http://` o service worker também funciona; pelo `file://`, não.
- **Na máquina do humano** (Windows, com o Google Chrome): os comandos abaixo tiram as mesmas duas capturas pela linha de comando.

Um `npm test` pronto, que qualquer agente rode igual, está no backlog (M-8).

### 5.1 Teste em Tablet Retrato (Portrait: 800 × 1280)
```powershell
cmd /c '"C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --screenshot="C:\Users\geral\Projetos\classicos_infantis_para_tablet\test-portrait.png" --window-size=800,1280 --hide-scrollbars "file:///C:/Users/geral/Projetos/classicos_infantis_para_tablet/classicos-vivos/dom-quixote/parte-1.html?page=1&imag=1"'
```

### 5.2 Teste em Tablet Paisagem (Landscape: 1280 × 800)
```powershell
cmd /c '"C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --screenshot="C:\Users\geral\Projetos\classicos_infantis_para_tablet\test-landscape.png" --window-size=1280,800 --hide-scrollbars "file:///C:/Users/geral/Projetos/classicos_infantis_para_tablet/classicos-vivos/dom-quixote/parte-1.html?page=1&imag=1"'
```

---

## 6. Procedimento Operacional de Entrega (Git & Deploy)

O repositório oficial é hospedado em:
`https://github.com/geraldotfilho/classicos-vivos.git` (Branch: `main`, publicada no GitHub Pages).

O trabalho é feito numa **branch** (a que o ambiente da sessão definir) e, ao fim de cada entrega, **sempre** mesclado na **`main`** (regra do humano, 2026-11-12: ele lê pelo site, inclusive os rascunhos; não é preciso ele pedir). **Outro agente pode estar trabalhando em paralelo**, então a `main` do remoto pode ter andado desde que a sua branch começou. Por isso, a entrega é sempre:
1. `git fetch origin main` e **mesclar a `main` do remoto na sua branch** (merge, sem reescrever o histórico de ninguém);
2. **resolver os conflitos** preservando o trabalho dos dois lados. Arquivos gerados não se resolvem à mão: rode o gerador de novo (`npm run build:sw` para o `sw.js`, `npm run build` para o resto). **Se um conflito não tiver solução que não destrua o trabalho de alguém, pare e pergunte ao humano**;
3. rodar o `npm run build` e os testes (§5) já com tudo mesclado;
4. só então mandar para a `main` (PR com merge, ou push direto, como o humano preferir), já consolidado e sem conflitos.
Se a branch da sessão já foi mesclada antes, recomece-a a partir da `main` atual.

Ao finalizar qualquer ciclo de desenvolvimento:
1. **Regenerar os arquivos gerados**: `npm run build` (obrigatório se mudou HTML, classes, ícones ou imagens).
   > A antiga cópia avulsa `dom_quixote_parte_1_livro_interativo_infantil.html` foi descontinuada: o livro depende de `assets/` e `imagens/`, então distribua a pasta do repositório inteira (ou o link do GitHub Pages).
2. **Atualizar `AGENTS.md`** caso novos padrões arquiteturais tenham sido introduzidos, e **`docs/BACKLOG.md`** (o que falta; o que foi entregue vai para **`docs/HISTORICO.md`**). Ao fechar uma parte, a retrospectiva leva as lições novas para o diário da receita geral (`docs/RECEITA-CLASSICO-VIVO.md` §8) ou da receita específica (`docs/receitas/`). Pedidos de arte ficam no caderno da parte (fase 2 da receita), com arquivo, referências, prompt e critério de aceite, para qualquer agente executar.
   > **Trabalho em paralelo**: a coordenação entre agentes é feita pelo próprio Git (cada um na sua branch, mesclando a `main` antes de entregar) e pelos cadernos das partes. A antiga fila Claude ↔ Gemini (`docs/fila/`) foi **encerrada** em 2026-10-25 e fica só como registro.
3. **Verificar Estado no Diretório Git**:
   ```powershell
   cd classicos-vivos
   git status
   ```
4. **Commitar, trazer a `main` e entregar**:
   ```bash
   git add .
   git commit -m "feat/fix/docs/arte/narração: descrição clara e concisa"
   git fetch origin main && git merge origin/main   # resolva os conflitos (passo 2 acima)
   npm run build                                    # e os testes (§5)
   git push -u origin <branch>
   ```
   Depois, a entrega na `main` (PR com merge ou push direto). Mensagens de commit em português, com o tipo na frente (`feat`, `fix`, `docs`, `texto`, `arte`, `narração`, `traducao`, `chore`).
