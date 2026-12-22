# 🗂️ Histórico de entregas

O que já foi entregue, sprint a sprint, em ordem cronológica (o mais antigo primeiro). As pendências ficam em [`BACKLOG.md`](BACKLOG.md); o estado atual e a próxima sessão, em [`RETOMADA.md`](RETOMADA.md). Nos sprints antigos, o Claude escrevia e o Gemini desenhava; hoje qualquer agente pode receber qualquer tarefa (`AGENTS.md` §0.3).

---

## 2026-12-22 — Site preparado para o Google e endereços próprios em inglês
- `sitemap.xml` completo (32 páginas; antes, 9), gerado com `lastmod` verdadeiro; título, descrição, `canonical`, `hreflang` e prévia de link em cada parte; `noindex` nos rascunhos, na Parte 4 antiga e no painel de moderação.
- Inglês com endereço próprio: `parte-N.en.html`, `index.en.html`, `sobre.en.html`, gerados no build a partir das páginas em português e das traduções que já existem. Endereços antigos e leitura offline seguem iguais. Regras e porquês: `AGENTS.md` §2.11.

## 2026-12-15 — Robin Hood Parte 6: todas as panorâmicas animadas concluídas (Caps. 72, 75–76, 83, 85–86) + hino *Quem Divide, Multiplica* com slides da saga
- **Panorâmicas animadas 100% concluídas (`PLANO-PANORAMICAS-ROBIN-HOOD-PARTE-6.md`)**: aplicados, calibrados e validados no Playwright (paisagem `1280×800`, retrato `800×1280` e `prefers-reduced-motion`, **0 erros no console**) todos os 5 passos em `robin-hood/parte-6.html` (`rascunho: true`, zero alteração em campos `texto`): Cap. 72 (reaproveitando panorâmica da P5), Caps. 75–76 (subida do rei + trio travado `p5-pano-antes/capuz/pano`), Cap. 83 (mutirão + João na ponte + revelação por 5 círculos em `p12-pano-antes/pano`) e Caps. 85–86 (Grande Festa `p14-pano`/`p15-pano` + 5 sprites animados: ex-Rei, Barão, Xerife, guardas e ciranda). Corrigido bug de `source-in` em panorâmicas 2 pedaços em `motor.js`. Gasto total de arte (Nano Banana 3 Batch autorizado): **US$ 1,6992** (`docs/arte/gastos.csv`).
- **Hino *Quem Divide, Multiplica* integrado (Caps. 85–86)**: ficha musical, 10 tomadas geradas no `lyria-3.5` (painel de audição comparativo, gasto total **US$ 0,80** em `docs/narracao/gastos.csv`); integradas `quem-divide-p14.mp3` (Tomada 2 instrumental nordestina) em `extraAbaixo` da pág. 14 e `quem-divide-p15.mp3` (Aberto 3 — Baião festivo) na pág. 15 com sing-along calibrado no Whisper e alternância em *cross-fade* (`0,6 s`) no `<canvas>` entre a Grande Festa panorâmica animada (refrões + confetes) e **9 slides reais das Partes 1–5** com *Ken Burns* suave nas estrofes de história.

## 2026-12-14 — Robin Hood Parte 6: resolução das issues `#107`–`#120`, revisão das págs. 10–15, novas animações Nano Banana 3 e regra de áudios reais CC0
- **Regra permanente contra sons robóticos em animações**: proibida a síntese sonora (`createOscillator`) para efeitos de animação em `AGENTS.md` (§2.1), `docs/RECEITA-CLASSICO-VIVO.md` (§6.2 e §8), `docs/DIRETRIZES_ROBIN_HOOD.md` (§11.1) e `docs/EQUIPE-SWARM.md` (§3); efeitos devem ser MP3 reais CC0/domínio público em `<livro>/audio/efeitos/`.
- **Limpeza e novas animações em `robin-hood/parte-6.html` (`rascunho: true`)**: removidos todos os overlays SVG estáticos (`c-*`), classes `.rh6-fx-*` e osciladores; criados controladores `RH6` (`P3`, `P5`, `P6`, `P7`, `P8` com queixo do Xerife calibrado, `P9`, `P10`, `P11` lupa em `<canvas>`, `P12` mutirão em `<canvas>`, `P13` 5 etapas + hotspot `LIVRO`, `P14` 3 quadros em `<canvas>` + bolhas, `P15` 2 quadros em `<canvas>` + passarinhos) sincronizados com **19 MP3s reais CC0** do Freesound em `robin-hood/audio/efeitos/`.
- **Issues `#107`–`#120` e revisão págs. 10–15**: corrigidos textos, falas e coerência visual (20 gravuras Nano Banana 3 `.webp`: 9 gratuitas no Antigravity + 11 via Batch API autorizada = **US$ 0,3067** em `docs/arte/gastos.csv`). Validado com `npm run build`, `conferir:traducoes`, `conferir:desafios` e Playwright (1280×800 e 800×1280, 0 erros).

## 2026-12-13 — Adoção do Nano Banana 3 como modelo padrão + cena panorâmica e sapo animado no Cap. 60 (Robin Hood Parte 5)
- **Nano Banana 3 (`gemini-nano-banana-3`) como padrão do projeto**: cadastrado em `tools/gerar-imagens.mjs` (padrão, ~US$ 0,017/img no Batch 1K — metade do custo do antigo Nano Banana 2) e documentados todos os ganhos, técnicas e cuidados em `docs/ARTE-PELA-API.md` (§1, §4.4, §6), `AGENTS.md`, `docs/RECEITA-CLASSICO-VIVO.md`, `docs/DIRETRIZES_ROBIN_HOOD.md`, `docs/EQUIPE-SWARM.md`, `tools/recortar-camada.py`, `sobre.html` e `assets/js/i18n-site.js` (edição cirúrgica por objeto, sprites multi-quadro alinhados com recorte por caixa unificada, transparência RGBA / decomposição em camadas na API vs. `#FF00FF` no Antigravity `.jpg`, ponte de inpainting para panorâmicas sem emenda no Antigravity e reforço de textura artesanal).
- **Robin Hood Parte 5 — Cap. 60 (*Pegadas de Trás para a Frente*, `robin-hood/parte-5.html`)**: cena totalmente refeita em **panorâmica contínua `2408×756` (`p1-pano.webp`)** com Lady Mariana fugindo pelas pedras à esquerda e pegadas de bota apontando todas na direção oposta até o brejo à direita, onde Gisberto (de costas para o rio) ilumina um **sapo gordo animado em 3 quadros alinhados** (`p1-sapo-repouso/meio/coachando.webp`) com morfismo contínuo sincronizado ao **coacho real CC0** (`robin-hood/audio/efeitos/p1-sapo-croac.mp3`, Freesound `egomassive`, 10 KB, tocando 2×, com reserva Web Audio), controles fora da gravura, marcadores `▶` (`Seguiu` e `croac`) e hotspots dinâmicos. `tools/build-sw.mjs` atualizado para incluir `audio/efeitos/*.mp3` no service worker e no pacote offline.
- **Robin Hood Parte 5 — Cap. 63 (*O Reino Vai Ficando Verde*, `robin-hood/parte-5.html`)**: antigo mapa SVG substituído por **maquete topográfica 3D em papel recortado** em `<canvas>` único (`p4-mapa-antes.webp` → `p4-mapa-verde.webp`, par travado pixel a pixel com desvio `0,63/255`, campo já verde desde o início e panos/toldos/bandeirinhas verdes brotando nas 4 vilas + espantalho + roda d'água com som *chuá, chuá*), sincronizada à **marcha sequencial de ~84 aldeões saltitantes** que chegam fisicamente em cada vila antes de novos moradores vestirem verde e sobem as curvas da colina diminuindo em perspectiva até formar multidão diante do portão do palácio. Contemplação livre + botões *Voltar para a estrada* e *Ver de novo*. **Gasto total: US$ 0,00.**

## 2026-12-06 (noite) — Robin Hood Parte 5 (*A Força da Canção*): narração PT-BR gravada e publicação na estante principal
- **Narração PT-BR (`gemini-3.8-flash-tts` Flex, API autorizada)**: 9 novas vozes adicionadas ao `robin-hood/audio/narracao/elenco.json`, `parte-5/roteiro.json` validado 100%, **13/13 páginas inteiras**, **37/37 palavras-chave**, **49/49 falas de atividade**, `minutagem.json` palavra a palavra (98%–100% ouvidas), 0 rajadas e 13/13 fins inteiros (`docs/narracao/qa-robin-hood-parte-5.md`). Gasto: **US$ 0,2053** (`docs/narracao/gastos.csv`).
- **Publicação na estante principal**: removido `rascunho: true` de `robin-hood/parte-5.html` e a entrada em `assets/js/acervo.js`, liberada capa fixa da Parte 5 em `index.html` (`Partes 1 a 5 · Disponíveis`, Parte 6 com cadeado), ligada ponte P4 → P5 (`robin-hood/parte-4.html`), descrição em `sobre.html` e `assets/js/i18n-site.js` (pt/en/fr/es), `vozes.js` (`partes: [1..5]`, `minutagem: [2..5]`) e pacote offline `rh-5` com *O Blues da Gaita* e *Esperançar* Parte 2 via `npm run build`.

## 2026-12-06 (final da tarde) — Robin Hood Parte 5 (*A Força da Canção*): revisões `#101–#106`, *O Blues da Gaita*, motor `separar`, 29 artes Estilo C e animações em rascunho na `main`
- **Revisões do autor (`#101–#106`)**: reescrito Cap. 64 pelo `@revisor-literario` (5 parágrafos sobre responsabilidade diante de ordens injustas), retirado comando de atividade do texto do Cap. 62, explicadas testemunhas no Cap. 65, aberto o blues improvisado no Cap. 66, removida a culpa do mordomo no Cap. 67 com foco na perda de apoio/moral do Xerife (+ continuidade Cap. 68) e ajustado o Cap. 70 ("ninguém ia querendo violência, mas apenas serem ouvidos e respeitados").
- **Música**: produzida a faixa bônus *O Blues da Gaita* (Cap. 66, Issue `#104`, 5 tomadas no `lyria-3.5` = US$ 0,40 em `docs/narracao/gastos.csv`, **Tomada 3 escolhida pelo autor e seu filho**, integrada com `extraAbaixo` e minutagem Whisper GPU, com Bastião acompanhando no violãozinho no texto e em `p7-real.webp`) e conferida a minutagem de `esperancar-p5.mp3` (Cap. 71).
- **Engenharia**: implementado o tipo novo `separar` (`assets/js/texto.js`, `assets/js/livro.js`, `assets/css/livro.css`, `tools/traducoes.mjs`) + campo `inicio` em `escolha`, e ativada a Atividade 4 no Cap. 70 (`É DAR A MÃO`, `JUNTOS TEMOS FORÇA DE MAR`).
- **Arte e animações**: 29 `.webp` Estilo C (13 bases, 11 `stage-*`, 3 recortes `p6-fig-*`, panorâmica 4:1 `p12-pano.webp` e `p12-amanhecer.webp`, gasto total **US$ 1,71** em `docs/arte/gastos.csv`), palco `<canvas>` sincronizado no Cap. 71, mapa verde no Cap. 63, `narracaoEtapas` + marcadores `▶` no Cap. 67, 39 hotspots calibrados, QA adversarial (3 bloqueios + 7 ajustes corrigidos) e Playwright 1280×800 e 800×1280 (0 erros). Mantido `rascunho: true` para leitura em família antes da narração PT-BR.

## 2026-12-06 (ajuste final Cap. 58) — Robin Hood Parte 4: sincronia da fuga/prisão com a narração, marcadores `▶` no texto e continuidade cronológica das gravuras
- **Sincronia + trava + marcadores (`robin-hood/parte-4.html`, módulo `RH4P16`)**: Cap. 58 (pág. 16) ganhou `narracaoEtapas` + `narracaoAcoes` com 4 marcadores tocáveis no texto (`pof ▶`, `tchibum, tchibum! ▶`, `se agachou e franziu a testa ▶`, `ergueram as mãos ▶`) e efeitos sonoros sutis; durante a narração a atividade `MARIANA FOGE PELO RIACHO` fica bloqueada (`.page-narrando`) enquanto as gravuras trocam na palavra exata da `minutagem.json`, e ao terminar libera a atividade.
- **Ilustrações refeitas (`p16-stage-1..3`, API autorizada)**: corrigida a direção da corrida de Mariana para a esquerda rumo ao riacho (`p16-stage-1`), mantidos todos os 7 amigos restantes inclusive Cauã durante o mergulho no riacho (`p16-stage-2`) e refeita `p16-stage-3` com Gisberto sozinho agachado à beira d'água enquanto os guardas cercam os 7 amigos na clareira ao fundo (sem Cauã ao lado dele nem clareira vazia). Gasto adicional: **US$ 0,2087** (`docs/arte/gastos.csv`).

## 2026-12-06 (tarde) — Robin Hood Parte 5 (*A Força da Canção*): rascunho só de texto (coordenador Claude)
- **Texto**: Capa + Caps. 60–71 pelo Swarm reduzido no Claude (escritores Sonnet, lapidadores Opus, diversidade Opus, crítico adversarial Opus no papel do autor), sobre a escaleta aprovada; elenco novo nomeado; 3 caixas *Você sabia?* com fontes (`pesquisa/ROBIN-HOOD.md`).
- **Atividades**: 3 programadas (`escolha` de aliteração, `completar` com sílaba, `ordem` com distratora); a 4ª (`separar`, tipo novo) especificada para o Antigravity.
- **Página**: `robin-hood/parte-5.html` (`rascunho: true`), sem imagens, com o tocador da Parte 2 de *Esperançar* no Cap. 71; QA Playwright nos dois tamanhos. Gasto: US$ 0,00. Caderno: [`cadernos/robin-hood-parte-5.md`](cadernos/robin-hood-parte-5.md).

## 2026-12-06 — Robin Hood Parte 4 (*A Canção de Cauã*): narração PT-BR gravada e publicação na estante principal
- **Narração PT-BR (`gemini-3.8-flash-tts` Flex, API autorizada)**: voz de **Cauã** escolhida de ouvido pelo humano entre 5 candidatas (`pt-br-advisor-10`) e elenco novo da Parte 4 adicionado em `robin-hood/audio/narracao/elenco.json` (Barão, Rainha Leonor, Dona Rosa do Prado, Pregoeiro, Feirante, Rapaz). Gravadas **18/18 páginas inteiras**, **51/51 palavras-chave** (37 novas), **48/48 falas de atividade** e `minutagem.json` palavra a palavra (0 rajadas, 18/18 fins inteiros, 95–100% ouvidas; QA em `docs/narracao/qa-robin-hood-parte-4.md`). Gasto: **US$ 0,2624** (`docs/narracao/gastos.csv`).
- **Publicação na estante principal**: removido `rascunho: true` de `robin-hood/parte-4.html` e da lista de produção (`assets/js/acervo.js`), liberada a capa fixa da Parte 4 em `index.html` (`Partes 1 a 4 · Disponíveis`), adicionada descrição em `sobre.html` e traduções de UI em `assets/js/i18n-site.js` (pt/en/fr/es), ligada a ponte final da Parte 3 → Parte 4 (`robin-hood/parte-3.html`), ligada a Parte 4 em `robin-hood/audio/vozes.js` (`partes` e `minutagem`) e incluídas as 5 canções da Parte 4 no pacote offline `rh-4` via `tools/build-sw.mjs`.

## 2026-12-06 (manhã) — Robin Hood Parte 4: revisões do autor `#90`–`#99`
- **Texto e representatividade**: substituído Dom Ramiro por **Dona Rosa do Prado** (lavradora representante da Vila do Rio) + **grande cheia do rio** (`#92`), explicitada a injustiça do empréstimo no Cap. 47 (`#90`), Xerife convidado e oferta comunitária das terras/casas no Cap. 51 (`#93`, `#94`), fala do Xerife corrigida no Cap. 55 (`#97`) e piada de Grilo removida no Cap. 58 (`#99`).
- **Música e UI**: controles e sing-along movidos **para fora da gravura** via `cena.extraAbaixo` (`livro.js`) nas 5 páginas musicais (`#95`), com letras e minutagem exatas via Whisper local nos Caps. 45, 52, 53 e 54 (`#96`).
- **Arte**: refeitas `p6-real` e `p7-real` em estrada aberta à margem da floresta sem o Grande Carvalho (`#91`), `p7-real`, `p8-real`, `p9-real` e `p9-stage-1..3` com Dona Rosa (`#92`), e `p16-stage-1` com João Pequeno forte atrás da árvore enquanto Mariana escapa (`#98`). Gasto adicional: **US$ 0,485** (API autorizada, `docs/arte/gastos.csv`).

## 2026-12-06 — Robin Hood Parte 4 (*A Canção de Cauã*): rascunho ilustrado, musical e animado entregue na `main`
- Produzido `robin-hood/parte-4.html` (`rascunho: true`, registrado em `assets/js/acervo.js`) com 18 páginas (Capa + Caps. 43–59), 35 ilustrações WebP Estilo C, 4 atividades de alfabetização (incluindo o novo tipo `silabas` no motor `assets/js/texto.js` + `assets/js/livro.js` + `assets/css/livro.css`), 3 canções inéditas produzidas no Lyria (5 tocadores em cena + sequência sincronizada do Hino *Esperançar* no Cap. 59) e animações orgânicas (revoada de 5 passarinhos no Cap. 57, vela no Cap. 46, riacho no Cap. 58).
- Passou por auditoria adversarial de texto, auditoria visual `@diversidade-compliance`, auditoria adversarial final de QA/UI/Animações e bateria Playwright em tablet paisagem (1280×800) e retrato (800×1280).
- Gastos de API autorizada: **US$ 1,68** (Lyria, 7 MP3s finais + Parte 2 do hino reservada para a P5) + **US$ 2,04** (arte `gemini-3.1-flash-image`, 35 WebPs finais) = **US$ 3,72**. Narração falada (TTS) adiada para após a leitura em família. Caderno: `docs/cadernos/robin-hood-parte-4.md`.

## 2026-12-01 — Estante: botões offline nas Partes 2 e 3 de Robin Hood
- Só a Parte 1 mostrava "Atualizar" e a lixeira: a lista de volumes em `renderTodosControlesOffline()` (`index.html`) tinha só `'rh-1'`. Agora a lista é lida das barras `offline-ctrl-*` presentes na página, e cada parte nova ganha os botões sozinha.

## 2026-11-30 — Estudo do Lyria para as canções de Robin Hood
- Pesquisa na documentação do Google sobre como musicar os poemas do enredo pelo app e pela API, controlar estilo e instrumentos e aproximar a voz cantada do Alan do Vale da falada: `docs/estudos/LYRIA-CANCOES.md`. Sem gasto.

## 2026-11-29 — Robin Hood Parte 3: revisões #84–#89 e publicação
- Revisões do autor tratadas (texto, gravura tripla com animação do queixo, otimização das camadas animadas, tipo de atividade `completar`, João gigante, mula na carroça) e a parte saiu do rascunho para a estante. Arte: US$ 0,9665 (Batch). Caderno da P3 §3.

## ✅ Sprint 1 (inspeção e offline, 2026-10)

- **Offline de verdade**: Tailwind compilado (`assets/css/tailwind.css`), fontes Fredoka e Nunito locais e ícones Phosphor como máscaras SVG (só os 12 usados). Nenhuma requisição externa.
- **Leveza**: ilustrações em WebP (22 MB → 4,9 MB) e fim das cópias duplicadas (`biblioteca/cenarios`, `biblioteca/objetos` e `referencias/itens` repetidos). O peso das imagens que o livro carrega caiu ~78%.
- **PWA**: `manifest.webmanifest` + `sw.js` (gerado com hash de versão) para instalar no tablet e ler sem internet.
- **Leitura guiada frase a frase**, com destaque sincronizado e rolagem automática até a frase. As palavras-chave passaram a ser faladas em minúsculas, para a voz não soletrar como sigla. A leitura em frases curtas também contorna o corte de falas longas no Chrome Android.
- **Bug da armadura (página 3)**: a imagem era escolhida pela *quantidade* de itens, não pelo item tocado. As ilustrações são cumulativas, então agora os itens seguem a ordem do texto (ARMADURA → BACIA → ESCUDO → LANÇA): o próximo item brilha, os seguintes ficam esmaecidos e um toque fora de ordem dá uma dica gentil, sem trocar a cena. O mesmo bug existia no Rocinante (página 4) e foi corrigido igual (MAÇÃ → CENOURA → ESCOVA).
- **Feedback instantâneo de carregamento**: ao tocar em item ou lente, a cena escurece com um spinner na hora. Os controles da página ficam travados até a nova ilustração estar decodificada e entram com um *fade*. Toques repetidos são ignorados. As imagens da página atual e da seguinte são pré-carregadas.
- **Lente coerente**: usar um item da bandeja com a Lente da Imaginação ativa volta corretamente para a realidade. A legenda da realidade passou a refletir o progresso (antes voltava ao texto genérico).
- **Layout paisagem**: o topo da coluna de texto (rótulo do capítulo) era cortado e inalcançável pela rolagem (`items-center` em contêiner rolável). No retrato, páginas com texto curto ganhavam um vão enorme entre a cena e o texto.
- **Arrastar × virar página**: arrastar um cartão na horizontal também disparava o swipe de troca de página.
- **Código morto removido**: `handleCeremonyDrop` e o estado da cerimônia (cartões banidos da página 6).
- Biblioteca: contagem corrigida para "8 Páginas Interativas" e descrição da Parte 1 completada.
- Imagens renomeadas para `pN = índice da página` (`p6a` → `p6`, `p6` → `p7`).

---

## ✅ Sprint 2 (biblioteca e cartão de alfabetização)

- **Biblioteca simplificada** (`index.html`): estante lúdica, só com a capa grande de Dom Quixote (▶ pulsando) e as Partes 2–4 com cadeado, quase sem texto. Os detalhes para adultos foram para a nova `sobre.html` (botão ⓘ "Para adultos").
- **Cartão de alfabetização**: abre **centralizado** na tela, com as sílabas em blocos coloridos, e **só fecha com um toque fora** (ou Esc). Tocar no cartão repete a pronúncia. Fecha ao trocar de página, e as setas do teclado não viram a página com ele aberto.
- **Camadas × colagem** esclarecido no `AGENTS.md` (§4.1 e §4.2: modelo híbrido, regras de integração, pasta `imagens/camadas/`). `TODO-NANO-BANANA.md` reescrito: NB-1, NB-2 e NB-6 agora usam camadas.

## ✅ Sprint 3 (livro aberto e virada de página)

- **Livro aberto**: ilustração numa folha e texto na outra, as duas sempre visíveis. Em paisagem ficam lado a lado; em retrato, empilhadas. Papel, lombada e bordas das folhas sobre capa de couro.
- **Rolagem independente do texto**: a ilustração não sai da tela durante a leitura. Esmaecido + seta ⬇ quando há mais texto, e a leitura guiada rola só o texto. Resolve o antigo A-4 (texto que não cabia em paisagem).
- **Virada de página animada** em 3D, em torno da lombada (paisagem) ou da borda (retrato), com sombreamento. Respeita `prefers-reduced-motion` e bloqueia cliques repetidos durante a virada.

## ✅ Sprint 4 (Partes 2–4 escritas e motor único)

- **Partes 2, 3 e 4 escritas** (8 páginas cada, caps. 8–28), com palavras-chave silábicas e 10 interações planejadas pelo crivo do §3.3. Decisões em `docs/PLANO-PARTES-2-4.md`.
- **Motor único** `assets/js/livro.js` + `assets/css/livro.css` (antigo A-5): cada parte virou só configuração (`window.LIVRO`). A Parte 1 foi convertida e passou em todos os testes.
- **Motor de camadas** (antigo A-6), com novos tipos de cartão: `camadas`, `contagem` e `ordem`.
- **Arte ausente não quebra o livro**: "Ilustração a caminho" nas cenas e emojis provisórios nas camadas.
- **Eventos delegados**, sem `onclick` embutido (antigo B-2).
- **Biblioteca** com as 4 partes na prateleira; `sobre.html` com o acervo completo.
- **Arte das Partes 2–4** detalhada para o Gemini em `docs/TODO-NANO-BANANA-PARTES-2-4.md`. O aviso de fim da Parte 1 foi alinhado com o conteúdo real da Parte 2 (antigo B-7).

## ✅ Sprint 5 (ciclo Claude ↔ Gemini, `docs/fila/`)

- **A-1, moinhos**: cenário sem pás (`p7-real-sem-pas`) + pás em aquarela (`camadas/p7-pas-moinho`) sobre os cubos, paradas na Realidade e girando com o VENTO. Fim das pás vetoriais duplicadas.
- **A-2, pousada em camadas**: fundo limpo + pastor (parado/tocando), porquinhos dançando, notas flutuando e estalajadeiro (acenando/servindo sopa). TROMBETA e SOPA funcionam em qualquer ordem, ou juntas, e a sopa agora aparece de verdade. Retoque das bordas das camadas pedido em P-003.

## ✅ Sprint 6 (vozes)

- **Painel "Voz"**: vozes pt do aparelho ordenadas da mais natural, com amostra, etiquetas offline/internet e velocidade normal/devagar (antigo M-3), lembradas no tablet. Aviso para instalar a voz pt-BR quando não houver nenhuma (antigo M-2).
- **Fala mais natural**: sem travessões lidos, pausas nos diálogos, onomatopeias ("tac, tac") e palavras-chave em minúsculas.
- **Narração gravada pronta para receber áudio**: tocador frase a frase com a voz do aparelho como reserva, voz offline quando a online falha, MP3 guardado sob demanda pelo service worker.
- **Segmentação canônica** (`assets/js/texto.js`) e exportação das 214 frases e 105 palavras-chave (`docs/narracao/`) para o Gemini gravar (P-006, agora com o Claude: `docs/TODO-NARRACAO.md`). Conversor WAV/PCM → MP3 sem dependências nativas (`npm run build:audio`).

## ✅ Sprint 7 (narração gravada da Parte 1, 2026-10-24)

- **Parte 1 completa com narração gravada** (`dom-quixote/audio/narracao/`): narradora `pt-br-storyteller-9`, **Dom Quixote** `pt-br-concierge-3` e **Sancho** `pt-br-storyteller-2`, mais as 30 palavras-chave. Na primeira visita, vira a voz padrão.
- **Página inteira num pedido só** (o padrão, aprovado de ouvido), com blocos de narradora + 1 personagem e marcação das frases pelos tempos das palavras (Whisper local). O motor toca um MP3 por página e destaca a frase pelo tempo.
- **Título do capítulo lido** antes do texto (a "frase 0", `pN-s0`).
- **Economia**: a API paga só produz as vozes. A conferência é local e gratuita (`tools/transcrever.py`), e o gasto fica registrado em `docs/narracao/gastos.csv`.
- **Livros da página 2 da Parte 1 com transformação** (antigo A-3): cada livro abre a sua cena (castelos, dragões, cavaleiros), em qualquer ordem. E a nuvem do sonho de Sancho flutua sobre ele na Imaginação (arte NB-6).
- **Service worker**: os MP3 e as marcas vêm da rede primeiro (regravações chegam ao tablet), inteiros (o 206 não podia ser guardado), num cache próprio.

## ✅ Sprint 8 (Partes 2–4 narradas, madrugada de 2026-10-24)

- **Narração gravada das Partes 2, 3 e 4** (antigo A-9): páginas inteiras com títulos, elenco de personagens (pastor, barbeiro, padre, Doroteia, estalajadeiro, Teresa, Sanchica, os velhos do tribunal) e todas as palavras-chave. Flex (metade do preço), cache de blocos e palavras em grupo por causa do limite de 100 pedidos/dia.
- **Textos das Partes 2–4 revisados** para a narração; Parte 2 com o capítulo novo do tombo nos moinhos (9 páginas).
- **Camadas das Partes 2–4 em `.webp`** (antes apontavam para `.png` e não carregavam).

## ✅ Sprint 9 (leitura autônoma e idiomas, 2026-10-24)

- **Botão Aa / AA** no topo: o texto todo em LETRAS MAIÚSCULAS (letra de forma, para a criança ler sozinha), lembrado no tablet. A dica da capa passa a falar das "palavras amarelas".
- **Tocar numa frase para ouvi-la** (antigo M-4): a narração começa pela frase tocada e segue até o fim da página. Com a página gravada inteira, o MP3 é guardado na memória (blob) e pula para o tempo da frase, o que funciona também com o service worker (que não responde trechos 206).
- **Quatro idiomas** (bandeirinhas 🇧🇷 🇬🇧 🇫🇷 🇪🇸): traduções literárias das quatro partes em `dom-quixote/traducoes/` (o espanhol com os nomes e fórmulas de Cervantes), interface traduzida, vozes do aparelho no idioma escolhido. Narração gravada só em português por enquanto (M-11). Ferramentas `npm run exportar:traducoes` e `npm run conferir:traducoes` (AGENTS.md §2.8).

## ✅ Sprint 10 (arte da Parte 2 pela API, tarde de 2026-10-24)

- **Parte 2 com toda a arte**: páginas 4 a 8 (`-real`, `-imag` e as camadas da poeira, do balão, da cabra e dos martelos) geradas pelo Claude com o Nano Banana 2 pela API, em modo Batch, por autorização pontual do humano. US$ 0,57. Ferramentas novas: `npm run gerar:imagens` e `tools/recortar-camada.py` (fundo magenta → alfa, sem halo). Método: `docs/ARTE-PELA-API.md`.
- **Animação `martelar`** (camada que gira em torno do eixo do alto): os martelos do amanhecer batem no pano.
- **As 9 Imaginações da Parte 2 refeitas** (pedido do humano): transformam de verdade a cena e os personagens (cavaleiro dourado, corcel branco, Sancho escudeiro), com a bíblia da Imaginação (`ARTE-PELA-API.md` §4.1). US$ 0,42. Total da Parte 2 pela API: US$ 0,99.

## ✅ Sprint 11 (arte das Partes 3 e 4 pela API, noite de 2026-10-24)

- **Dom Quixote todo ilustrado** (antigo A-7): as Partes 3 e 4 inteiras (33 cenas + 10 camadas) pelo Claude, pela API (Nano Banana 2, Batch), com a bíblia da Imaginação desde o início. US$ 1,60. Camadas posicionadas pela arte; todas as interações testadas (moedas, caderno, cambalhota, assinatura, espada, fole, tocha, bengala). A estante já mostra as quatro capas.
- `recortar-camada.py --sem-contorno` (tira o contorno branco de "adesivo"); cache das imagens separado por lista.

## ✅ Sprint 12 (fluxos de leitura, PWA e portal multilíngue, 2026-10-24)

- **Fluxos de Leitura ("Ler de Novo" e "Continuar")**:
  - **M-5**: "Ler de Novo" ao final do livro reinicia completamente todos os cartões, lentes, camadas e volta à capa inicial.
  - **M-6**: "Continuar de onde parou" lembra a última página lida (guardada em `localStorage`) e oferece o botão destacado "Continuar da Página X" tanto na capa do livro quanto na estante da biblioteca (`index.html`).
  - **Botão 🔄 Recomeçar (pedido do leitor)**: cada página de leitura inclui agora um botão direto ao lado da lente para reiniciar apenas a página atual de volta ao seu estado inicial (limpa cartões, zera progresso e restaura a Realidade).
- **Aviso de atualização do PWA (M-9)**:
  - Notificação sutil (`✨ Versão nova disponível`) ao detectar nova versão em cache pelo Service Worker nos livros e no portal, com botão "Atualizar" para recarregar instantaneamente.
- **Portal e menus multilíngues fora dos livros**:
  - `assets/js/i18n-site.js` adiciona seletor de bandeiras (🇧🇷 🇬🇧 🇫🇷 🇪🇸) no topo de `index.html` e `sobre.html`, sincronizado com a preferência dos livros (`cv-idioma`). Títulos, prateleiras, descrições do acervo e instruções traduzidos nos 4 idiomas.

## ✅ Sprint 13 (texto para 6 anos, 2026-10-25)

- **Partes 2, 3 e 4 reescritas em linguagem mais simples** (pedido do humano depois de ler a Parte 2 com o filho): frases mais curtas, palavras do dia a dia do Brasil (pousada, moça, "o senhor", estilingue) e menos arcaísmos (vossa mercê, estalagem, donzela, desventurada, sonâmbulo, carmesim, azinheiras, távola), sem perder as imagens e o humor. Palavras difíceis que fazem parte da história ficaram, com uma explicação curta no próprio texto (odres, bolotas, elmo, fole). Palavras-chave, cartões e interações sem mudança. Regra registrada em AGENTS.md §3.5.
- **Traduções (en, fr, es) das Partes 2–4 refeitas** no mesmo tom, por agentes, uma por idioma.
- Roteiros de vozes (`roteiro.json`) das Partes 2–4 refeitos para o texto novo e conferidos com `--seco`.
- **Narração em português das Partes 2–4 regravada** no texto novo (autorizado pelo humano): 25 páginas inteiras, com o mesmo elenco, conferidas no Whisper local (3 páginas precisaram de uma segunda tentativa). US$ 0,24 (Flex).

## ✅ Sprint 14 (correção de rumo, 2026-10-25)

- **Revisão humana das Partes 1–3 (antigo A-8)**: o humano leu a série inteira com o filho de 6 anos. As Partes 1, 2 e 3 foram aprovadas como estão; a assinatura da carta (`ordem`, Parte 3) foi a melhor atividade ("nota 10"). A Parte 4 foi reprovada: apressada, mal encadeada, com eventos mal explicados.
- **Paralelo com Cervantes e plano da correção de rumo**: [`PLANO-DOM-QUIXOTE-PARTES-4-7.md`](PLANO-DOM-QUIXOTE-PARTES-4-7.md) (nova Parte 4 fechando o volume de 1605; Partes 5–7 para o volume de 1615, na prateleira de baixo).
- **Receita de um clássico vivo**: [`RECEITA-CLASSICO-VIVO.md`](RECEITA-CLASSICO-VIVO.md), com as fases, as paradas para o humano, o crivo e o cardápio das atividades e o diário de lições.
- **Estante e rascunhos**: os cadeados de "próximos clássicos" saíram da estante (decisão do humano); a prateleira de baixo mostra o segundo volume de Dom Quixote (Partes 5–7) como capas-teaser com cadeado e um aviso gentil ao tocar. Lista única das obras em produção em `assets/js/acervo.js`. Em `sobre.html`, a seção "Livros em produção" com a chave "Mostrar os rascunhos". No motor, o modo rascunho (`rascunho: true`).
- **Receita geral × receitas específicas**: `RECEITA-CLASSICO-VIVO.md` passou a valer para qualquer obra e tipo de adaptação; o que só vale para Dom Quixote (condensação e lentes) foi para `receitas/DOM-QUIXOTE.md`. Revisão de todos os documentos e do `AGENTS.md` (nova §0: como trabalhar, para qualquer agente).
- **Concluídos de vez** (estavam no backlog): consistência das ilustrações da Parte 1 (antigo M-7: NB-4, NB-5, NB-6 aprovados), ícone definitivo do app (antigo B-3, NB-7) e Leão Guardião em aquarela (antigo B-4, NB-8).

## ✅ Sprint 15 (nova Parte 4 ilustrada, 2026-10-25)

- **Fase 3 aprovada** pelo humano e **fase 4 feita** pelo Claude pela API paga (autorizada no prompt): 23 ilustrações novas e 6 camadas para o rascunho da nova Parte 4 (`dom-quixote/parte-4-rascunho.html`, caps. 23 a 32), em 3 rodadas Batch, **US$ 0,90**. A chegada à aldeia reaproveita a arte da Parte 4 antiga.
- Atividades com arte: o piquenique (pão, queijo e moringa sobre a toalha) e a contagem dos tesouros do lago (concha, pérolas e peixinhos no balão da história). Áreas de toque medidas na arte de cada página.
- Lição de arte: lençol branco + capuz pontudo vira imagem de ódio (Ku Klux Klan); fantasia de "mago" pede chapéu de papelão e cabeça descoberta (`ARTE-PELA-API.md` §4.2, receita geral §6.3).

## ✅ Sprint 16 (fase 5 da nova Parte 4: notas da 1ª leitura, 2026-10-25)

- O humano leu o livro ilustrado com o filho e mandou 8 notas; todas aplicadas (caderno da Parte 4, §5). Texto dos caps. 27 a 33 reescrito; o cap. 30 virou dois (12 páginas, caps. 23 a 33); o cap. 28 conta a história de Cervantes (o Cavaleiro do Lago) dentro do balão; o fim troca o teaser pelo "de boca em boca".
- **Motor**: a Lente da Imaginação virou **recompensa** (trancada até a criança acertar a atividade, em todos os livros); tipo novo **`pedido`** com pegadinhas que recomeçam o jogo; páginas sem `imag` não mostram a chave. `conferir:traducoes` cobra as pegadinhas de cada idioma.
- Depois: saiu a contagem dos tesouros do cap. 28 ("muito bestinha"); o cap. 28 ganhou uma lição melhor sobre o medo (ele protege; o exagerado inventa monstros) e o cap. 32 perdeu o "Ilha se come?". **Fase 5 aprovada em 2026-10-26; texto congelado.**
- **Arte** (API Batch, autorizada): 9 imagens aceitas em 11, **US$ 0,38**. Método novo de continuidade (recortes da arte aprovada como referência + edições), registrado em `ARTE-PELA-API.md` §4.3.

## ✅ Sprint 17 (nova Parte 4: narração em português e publicação, 2026-10-26)

- **Narração gravada** pelo Claude pela API paga (autorizada no prompt, Flex): 12 páginas inteiras (220 frases, ~24 min) com a narradora e as vozes dos personagens, e 34 palavras-chave novas, conferidas no Whisper local. **US$ 0,20** (63 pedidos). QA: `docs/narracao/qa-parte-4-rascunho.md`.
- **Elenco novo**: mestre Nicolau (também fantasiado de mago), o barbeiro da bacia (a voz da Parte 2), o pastor Eugênio, o velhinho da romaria, a sobrinha Antônia e o povo em coro.
- **Motor e ferramentas**: `pastaAudio` no `window.LIVRO` deixa a versão nova de uma parte publicada gravar numa pasta própria (`narracao/parte-4-rascunho/`), sem mexer na narração que está no ar; o `exportar:frases` gera `frases-dom-quixote-parte-4-rascunho.json` (antes, o rascunho e a parte publicada escreviam o mesmo arquivo) e não exporta mais traduções de rascunho.
- A cota diária da API (100 pedidos) acabou no meio; a gravação foi retomada sozinha na manhã seguinte, com os blocos já pagos vindos do cache.
- **Publicação** (escuta aprovada pelo humano): a nova Parte 4 substituiu a antiga, que foi para `docs/arquivo/dom-quixote-parte-4-v1/`. Capa nova na estante, descrição nova em `sobre.html` (4 idiomas) e o fim da Parte 3 anunciando a nova Parte 4. **Aviso de parte sem tradução**: em inglês, francês ou espanhol, a Parte 4 abre em português com um aviso no idioma escolhido (as outras partes continuam traduzidas). A arte aposentada (`imagens/acervo/`) saiu do service worker. Traduções da Parte 4: na fila (fase 7).

---

## ✅ Interface: ilustração maior e botões que se escondem (2026-10-25)

- **Ilustração maximizada**: a cena fica com todo o espaço livre da folha (antes reservava 150 px fixos e era espremida quando a atividade tinha mais cartões). Selo da lente + botão grande + "Recomeçar" viraram **uma barra estreita** logo abaixo da cena: chave deslizante 👓 Realidade ↔ ✨ Imaginação, legenda curta e 🔄. Bandeja de cartões mais compacta, numa fileira só até 5 cartões e com altura máxima.
- **Paisagem**: a folha da arte cresce até 60% da largura quando sobra altura; a virada de página foi ajustada para folhas de larguras diferentes.
- **Barras compactas**: botões de 40 px; o "Ouvir Página" só mostra o texto a partir de 1024 px.
- **Modo "esconder os botões"** (👁 no topo, lembrado no aparelho): as barras somem sozinhas e voltam com um toque nos controles flutuantes dos cantinhos de cima e de baixo.
- **Contador no cantinho**: com os botões escondidos, o número da página e o % do livro lido aparecem discretos no canto inferior direito (pedido do humano).
- Testado no Playwright em 1280 × 800, 800 × 1280 e 1865 × 892 (Partes 1, 3 e rascunho da 4; português e inglês).


## ✅ Sprint 18 (Coleção expandida, abas e chiado de áudio resolvido, 2026-10-26)

- **Lente da Imaginação como recompensa nas Partes 1 a 3 (Tarefa 1)**:
  - Todas as páginas com atividades das Partes 1 a 3 ganharam o quadro com `comandoAtividade` e botão 🔊 para instrução audível da atividade.
  - No motor (`assets/js/livro.js`), o tipo `variante` agora toca `playSound('fanfare')` ao concluir todos os itens antes de convidar à Imaginação (`inviteImagination`).
  - As novas instruções foram traduzidas e validadas nos 9 arquivos de tradução (`traducoes/parte-{1,2,3}.{en,es,fr}.js`), passando com 0 erros no validador.
- **Home page (`index.html`) e Sobre (`sobre.html`) (Tarefa 2)**:
  - **Prateleira 1 com Coleção 3D Expandida**: substituída a antiga disparidade de livro gigante por uma caixa/boxset tridimensional elegante de Dom Quixote Volume 1 (1605). Ao tocar, expande-se suavemente em 4 capas com proporções 3/4 equilibradas, capas em aquarela, badges (Partes 1 a 4) e botão play, com botão para recolher e áudio procedural via Web Audio API.
  - **Página de Adultos (`sobre.html`) estruturada em 4 abas**: Proposta & Como Funciona, A Nossa Receita de Adaptação, Acervo & Em Produção, Quem Faz & Contato.
  - **Transparência de Adaptação e Idiomas**: receita generalista explicada; transparência de que os textos são criados em português, aprovados pelo autor e traduzidos com suporte de IA, com convite caloroso para leitura prévia por nativos e reporte de inconsistências.
  - **Apresentação e Contato**: perfil de Geraldo Travassos com canal preferencial no GitHub (Issues) e e-mail pessoal. `i18n-site.js` atualizado nos 4 idiomas.
- **Eliminação de Chiados e Estalos entre Frases (Tarefa 3)**:
  - Chamada rigorosa de `pararGravacao()` ao término de cada frase, durante a pausa de 150/250 ms e no final da leitura no motor (`assets/js/livro.js`), eliminando vazamentos de ruído de buffer e estalos de DAC.
  - Inclusão de rampas de atenuação Hann suaves (10 ms) em `tools/otimizar-audio.mjs` e `tools/gravar-narracao.mjs` nas bordas de corte e concatenação com silêncio.
  - Suavização de 62 arquivos MP3 com corte abrupto no acervo. **Nenhum texto narrado foi alterado e o custo foi de US$ 0,00**.

---

## ✅ Sprint 19 (Traduções da Parte 4, título localizado e lições de áudio, 2026-10-26)

- **Traduções da Parte 4 completas em 3 idiomas (Fase 7)**:
  - Criados os arquivos `dom-quixote/traducoes/parte-4.en.js` (Inglês Britânico), `parte-4.es.js` (Espanhol) e `parte-4.fr.js` (Francês).
  - 12 páginas em cada idioma, com hashes coincidentes, contagem idêntica de palavras-chave alfabetizadoras em MAIÚSCULAS com pontos medianos (`{{PALAVRA|SÍ • LA • BAS|emoji}}`).
  - Atividades interativas adaptadas culturalmente para cada idioma:
    - **Cap. 24 (pág. 2)**: ordenação silábica do *bacielmo* (*BASIN-HELMET*, *BACIELMO*).
    - **Cap. 25 (pág. 3)**: soletrar da palavra mágica de amizade (*FRIEND*, *AMIGO*, *AMI*).
    - **Cap. 27 (pág. 5)**: piquenique com pegadinhas sonoras/visuais próprias (*bread/thread/bees/chin*, *pan/flan/queso/hueso/águila*, *pain/bain/fromage/orage/menton*).
    - **Cap. 32 (pág. 10)**: ordenação do título sonhado por Sancho (*SANCHO GOVERNOR OF THE ISLAND*, *SANCHO GOBERNADOR DE LA ISLA*, *SANCHO GOUVERNEUR DE L'ÎLE*).
  - Validador oficial `tools/traducoes.mjs` executado: **0 erro(s), 0 aviso(s)** em todas as partes e idiomas.
- **Título do projeto localizado na Home Page (`index.html`)**:
  - Traduções refinadas para manter o sentido e as nuances de cada língua:
    - Português: **Clássicos Vivos**
    - Inglês: **Living Classics**
    - Espanhol: **Clásicos Vivos**
    - Francês: **Classiques Vivants**
  - Configurado `data-i18n="nomeApp"` no `<h1>` de `index.html` e integrado aos dicionários de `assets/js/i18n-site.js` juntamente com `tituloIndex`, `tituloSobre` e `sobreTituloPrincipal`.
- **Registro da Lição Aprendida sobre Áudio**:
  - Incorporada em `docs/RECEITA-CLASSICO-VIVO.md` (§6.4 e diário §8) e `AGENTS.md` (§2.6) a obrigatoriedade do ciclo de pausa do DAC via `pararGravacao()` e da atenuação com rampa Hann de 10 ms em cortes e uniões de blocos neurais em ferramentas de áudio.
- **PWA e Service Worker**:
  - `tools/build-sw.mjs` executado, atualizando `sw.js` com 160 arquivos cacheados offline.
- **Custo zero e respeito aos textos**: nenhum texto narrado em português alterado, custo financeiro US$ 0,00.


---

## ✅ Sprint 20 (Transparência do Fluxo de Criação com IA e Licença Livre Total, 2026-10-26)

- **Transparência Total na Receita de Adaptação (`sobre.html` e `assets/js/i18n-site.js`)**:
  - **Reenquadramento das Metas Pedagógicas**: Os 5 pilares fundamentais (Fidelidade ao espírito, Proteção da infância, Ritmo para 6 anos, Gamificação com propósito e Paradas de aprovação) foram clarificados como os objetivos inegociáveis e critérios de qualidade que cada livro deve cumprir.
  - **Fluxo de Trabalho Passo a Passo**: Detalhamento exato de como uma obra ganha vida (Fases 0 a 7), especificando para cada etapa:
    - *O que acontece* na narrativa e na tecnologia;
    - *Modelos de IA envolvidos*: Claude Opus 5.5 ou superior (arquitetura e mapeamento estrutural da obra), Claude / Gemini (assistência literária e código), Google Imagen 3 / Nano Banana 2 (pinturas em aquarela e camadas táteis), Gemini Voice TTS neural (`gemini-3.8-flash-tts` com vozes expressivas como Aoede, Puck, Fenrir e Kore) e Whisper local para conferência;
    - *Intervenções humanas & Paradas críticas*: Aprovação do mapa da obra, lapidação artesanal do texto em português, e especialmente as **duas paradas humanas inegociáveis**:
      - **Parada 1 (Fase 3)**: o autor lê o rascunho funcional no tablet **a solas (sem a criança)**, conferindo ritmo, clareza e mecânica antes de gerar imagens;
      - **Parada 2 (Fase 5)**: **o filho entra na obra já ilustrada!** O pai lê com a criança no tablet, conferindo encantamento, humor e reações reais antes de congelar o texto em português para gravação e tradução.
  - **Filosofia sobre o Uso de IA**: Inclusão de seção dedicada evidenciando que a IA atua como um estúdio de amplificação criativa, mas o discernimento pedagógico, a proteção infantil, a curadoria estética e o afeto pertencem exclusivamente à sensibilidade humana.
  - **Suporte Multilíngue Completo**: As novas seções foram traduzidas e integradas com rigor aos 4 idiomas suportados no portal (Português, Inglês, Francês e Espanhol) via `assets/js/i18n-site.js`.
- **Licença Livre Total — Livre como em Liberdade**:
  - Removida qualquer menção restritiva que limitava a liberação a "escolas" em `sobre.html`, `assets/js/i18n-site.js` (em pt-BR, en, fr, es) e no `README.md`.
  - O projeto explicita agora que textos e ilustrações sob CC BY 4.0 são **completamente livres para usar, reproduzir, copiar, compartilhar, distribuir e readaptar para qualquer fim (livre como em liberdade!)**, bastando citar o projeto Clássicos Vivos.
- **PWA & Validação**:
  - Service worker atualizado via `tools/build-sw.mjs` (versão `f67a1cc6719b`).
  - Sintaxe e testes de tradução validados (`tools/traducoes.mjs`: 0 erros, 0 avisos).
  - Testes visuais em tablet paisagem e retrato confirmados com sucesso via Playwright e Chrome.


---

## ✅ Sprint 21 (UX da Biblioteca na Home: Abertura Lateral na Prateleira e Gerenciador Offline por Volume, 2026-10-26)

- **Aprimoramento da UX da Biblioteca (`index.html`)**:
  - **Capa da Coleção Limpa e Elegante**: Removido o botão circular pulsante central que flutuava sobre o boxset. A capa da série brilha com a aquarela original de Dom Quixote e Sancho Pança, mantendo em destaque as 3 camadas em perspectiva 3D dos volumes empilhados atrás da capa frontal (`.boxset-layer-1`, `.boxset-layer-2`, `.boxset-layer-3`).
  - **Abertura Lateral na Prateleira (`#quixote-parts-shelf`)**: Ao clicar para abrir a coleção, os livros não explodem mais numa grade enorme vertical. Em vez disso, abrem-se **lateralmente ao longo da tábua de madeira da prateleira**, com proporção compacta (`w-36` a `w-44`, `aspect-[3/4]`), crescendo estritamente o suficiente para exibir o número da parte (`badge-parte-N`), a gravura e o título da parte (`titulo-parte-N`). Incluído botão compacto de "Recolher" (`btn-fechar-colecao`) no topo.
  - **Controle de Leitura Offline por Volume (`assets/js/offline-manager.js`)**:
    - **Botão explícito "Baixar"**: Cada volume que ainda não está salvo no tablet exibe um botão dourado claro com ícone `ph-download-simple` e rótulo "Baixar" (com alvos de toque $\ge$ 44-48px).
    - **Indicador "Offline" e Lixeira**: Nos volumes já armazenados no tablet, surge a etiqueta verde de confirmação "Offline" (`ph-check-circle`) acompanhada de um botão de lixeira discreto (`ph-trash`) para remover os arquivos locais e liberar espaço no dispositivo, com diálogo de confirmação.
    - **Notificação e Destaque de Atualização ("Atualizar")**: Caso uma nova edição ou correção do livro seja detectada (divergência entre a versão armazenada e a versão corrente do service worker), o volume exibe em destaque vibrante o botão "Atualizar" (`ph-arrows-clockwise`, gradiente solar e brilho pulsante) para baixar a versão revista com um único toque.
    - **Feedback tátil e sonoro procedural**: Síntese sonora via Web Audio API para início de download, fanfarra triunfal ao concluir, estalo suave na exclusão e toast flutuante (`#cv-toast`) confirmando o estado.
    - **Internacionalização completa**: Todos os rótulos, avisos, títulos e atributos `aria-label` dos controles offline integrados a `assets/js/i18n-site.js` em Português, Inglês, Francês e Espanhol, com atualização em tempo real ao alternar o seletor de idiomas.
  - **Automação do Service Worker (`tools/build-sw.mjs`)**:
    - `tools/build-sw.mjs` atualizado para injetar a versão calculada do cache diretamente em `assets/js/offline-manager.js` de forma determinística, mantendo `sw.js` e `CV_OFFLINE` perfeitamente sincronizados a cada build.
- **Validação e Testes**:
  - Testes visuais e de interação ponta a ponta executados com Playwright (Google Chrome) em modo tablet paisagem (1280 × 800) e retrato (800 × 1280), validando a remoção do ícone flutuante, abertura lateral contida, transição de estados offline, exclusão via lixeira, recolhimento da estante e troca de idiomas com 100% de aprovação.


---

## ✅ Sprint 22 (Honestidade Radical e Humildade: IA como Co-Autora, 2026-10-26)

- **Revisão Honesta e Humilde da Filosofia sobre Inteligência Artificial (`sobre.html` e `assets/js/i18n-site.js`)**:
  - **Humildade e despretensão**: Removida qualquer pretensão de equiparação ou comparação com grandes editoras profissionais. O projeto explicita com total simplicidade que nasce do esforço independente e artesanal de um pai dedicado a aproximar crianças das grandes histórias, sem qualquer pretensão comercial.
  - **Reconhecimento da IA como Co-Autora**: Ajustada a definição para reconhecer com honestidade cristalina a inteligência artificial como **co-autora**. O autor humano é o cérebro criativo por trás de tudo, com a sensibilidade pedagógica, a curadoria do afeto e a proteção inegociável da infância guiando cada linha; contudo, a IA é parceira e co-autora indispensável, sem a qual seria humanamente impossível encontrar tempo e fôlego para produzir tais obras em meio à rotina corrida do dia a dia.
  - **Tradução completa nos 4 idiomas**: Texto reformulado e integrado em Português (`pt-BR`), Inglês (`en`), Francês (`fr`) e Espanhol (`es`).

---

## ✅ Sprint 23 (Eliminação de Rajada de Fim de Arquivo e Limpeza Espectral em Todo o Acervo, 2026-10-26)

- **Investigação Cirúrgica a partir do Exemplo da Página 2 da Parte 2**:
  - **Identificação da causa-raiz real**: O ruído relatado pelo humano ("logo após a última frase, parece que o ruído surge na hora que o áudio desliga") foi isolado e comprovado no sinal de áudio. Não se tratava de falha do reprodutor web nem da navegação entre frases. O Gemini TTS deixava um pacote de dados espúrio nos últimos 150 a 200 ms dos arquivos MP3 de página inteira (`pN.mp3`), com **pico em 32.768** (saturação máxima em 16 bits) e RMS superior a 11.000.
  - **Por que parecia o áudio "desligando"**: Na página 2 da Parte 2 (`p2.mp3`), a narradora termina de falar a última frase em 83,95 s. Há 300 ms de silêncio, e nos últimos 150 ms (84,30 s a 84,47 s) ocorre uma explosão de ruído branco a volume máximo. Imediatamente após a explosão, o arquivo atinge o fim (`ended`), pausando o reprodutor e alternando o botão para verde ("Ouvir Página"). Ao ouvido humano, a rajada soava como se o próprio reprodutor estivesse estalando/chiando ao desligar.
  - **Por que ocorria "às vezes sim, às vezes não"**: O ruído ocorria de forma sistemática em todas as narrações de página inteira (`pN.mp3`, onde as páginas tocam um arquivo contínuo), mas não em palavras curtas ou páginas antigas com frases fragmentadas.
  - **Por que o gate inicial não pegou**: O gate espectral anterior usava limiar de amplitude para fala; como a rajada atingia RMS de até 16.000, o filtro a interpretava como voz alta.
- **Aprimoramento do `tools/audio_gate.py` (Filtro de Rajada / Tail Burst)**:
  - **Detecção de anomalia de cauda**: Analisa os últimos 800 ms do áudio. Se houver pico de energia nos últimos 250 ms precedido por intervalo de silêncio ($\ge 40$ ms), o pico é classificado como artefato e zerado com rampa Hann suave de 30 ms a partir do ponto onde a fala real terminou.
  - **Preservação de duração rigorosa (`preserve_length: True`)**: Para todas as páginas completas (`pN.mp3`), a duração e a contagem total de amostras foram mantidas 100% idênticas, preservando a validade milimétrica dos tempos de `paginas.json`.
  - **Gate espectral interno**: Mantida a filtragem de ruído estático (4–12 kHz) nas pausas intermediárias com margem de segurança de 50 ms para consoantes.
- **Resultados de Antes e Depois Comprovados**:
  - `dom-quixote/audio/narracao/parte-2/p2.mp3` (últimos 200 ms):
    - *Antes*: RMS = 11.043,1 \| Pico = 32.768 (estouro de volume)
    - *Depois*: **RMS = 0,0 \| Pico = 0 (silêncio digital cristalino)**
  - `dom-quixote/audio/narracao/parte-2/p1.mp3`: Antes RMS = 13.584,6 \| Depois RMS = 0,0
  - `dom-quixote/audio/narracao/parte-1/p2.mp3`: Antes RMS = 10.784,3 \| Depois RMS = 0,0
  - 100% das páginas narradas (`pN.mp3`) agora encerram em silêncio puro, sem nenhum clique, estalo ou chiado ao desligar.
- **Processamento de 100% do Acervo**:
  - 291 arquivos foram tratados e regravados com a nova lógica.
- **Custo zero e respeito aos textos**: Nenhum texto narrado em português foi alterado, US$ 0,00 de custo financeiro de API.


---

## ✅ Preparação para a divulgação (2026-10-26): aviso do adulto, aviso aos pais e contato

- **Aviso do adulto na primeira abertura** (`livro.js`, `abrirPortao`): na primeira vez que uma obra é aberta no aparelho, um aviso pede que um adulto leia a história antes (ou junto), fala dos cuidados da adaptação, do uso de IA e de que as traduções ainda não foram revisadas por falantes nativos. O adulto libera resolvendo uma conta que muda a cada vez (ex.: `14 × 6 − 29`) e escolhe **só o português** ou **todos os idiomas**. Um idioma não liberado pede o aviso de novo ao tocar na bandeirinha. Vale para todas as partes da obra (`cv-adulto-v1-<obra>`). É ciência informada, não segurança.
- **Aviso aos pais e responsáveis** em `sobre.html` (4 idiomas): leitura com adulto, IA e traduções não revisadas, projeto gratuito sem garantias, nenhum dado coletado, versão oficial no GitHub Pages.
- **Contato simples para famílias**: botão "Avisar sobre um problema" (e-mail com assunto pronto) em `sobre.html` e o e-mail no próprio aviso do livro; o GitHub ficou como alternativa.

- **Divulgação (2026-10-27)**: prévia do link no WhatsApp e nas redes (Open Graph, `assets/icones/compartilhar.jpg`), `sitemap.xml` e verificação no Google Search Console, e contador de visitas anônimo (GoatCounter, `assets/js/contador.js`). O aviso aos pais passou a dizer que só contamos visitas de forma anônima, sem cookies nem dados pessoais.

---

## ✅ Narração em en/fr/es das Partes 2–4 (2026-10-27)
- **Partes 2 e 3 narradas nos três idiomas** (elenco de personagens por idioma, palavras-chave), entregues na `main`; Parte 4 em andamento (BACKLOG M-11).
- **Menos pedidos por dia**: palavras-chave de várias partes juntas (25 por pedido), blocos de narração que atravessam as páginas, reparo cirúrgico (só a frase com defeito) em vez de regravar o bloco, e parada limpa quando a cota diária acaba (`tools/gravar-fila-traducoes.sh`, código 75).
- **Roteiros das traduções** derivados do roteiro em português (`tools/derivar-roteiro.mjs`); situação da narração: `tools/conferir-narracao.mjs`.

- **Ambiente Antigravity no Windows e palavras-chave (2026-10-27)**:
  - Suporte completo a geração de áudio no Windows: fallback do `imageio_ffmpeg` para ffmpeg em `tools/transcrever.py` e comunicação com Python via pipe unbuffered (`-u` e `readline()`) em `tools/gravar-narracao.mjs`.
  - Gravadas palavras-chave pendentes: `fr` Parte 2 (`armees`), `fr` Parte 4 (`heaume`) e `es` Parte 4 (`flores`). Todas as palavras de todas as partes em PT, EN e FR estão 100% completas; em ES concluída `cayado` (43/43), atingindo 100% das palavras-chave em todos os 4 idiomas. Confirmado empiricamente que a cota diária de 100 requisições do TTS é por projeto do Google AI Studio/Cloud, e não por conta. Gasto adicional: ~US$ 0,0021.

- **Narração da Parte 4 completa nos três idiomas: inglês, francês e espanhol (2026-10-27)**:
  - **Inglês (`en`)**: Gravada página pendente `p3` (3 blocos, discurso solene do Mago Mestre Nicolau e resposta de Dom Quixote). Parte 4 100% gravada (12/12 páginas e 43/43 palavras). Ativada em `dom-quixote/audio/vozes.js` (`partes: [1, 2, 3, 4]`).
  - **Francês (`fr`)**: Gravadas páginas `p3` a `p11` com alinhamento e reparos cirúrgicos de blocos emendados. Parte 4 100% gravada (12/12 páginas e 43/43 palavras). Ativada em `dom-quixote/audio/vozes.js` (`partes: [1, 2, 3, 4]`).
  - **Espanhol (`es`)**: Gravadas todas as 12 páginas (`p0` a `p11`) utilizando a nova chave `GEMINI_API_KEY_RESERVA` fornecida pelo usuário, completando a Parte 4 (12/12 páginas e 43/43 palavras). Ativada em `dom-quixote/audio/vozes.js` (`partes: [1, 2, 3, 4]`).
  - **Primeiro volume (Partes 1 a 4) 100% narrado em todos os 4 idiomas (pt, en, fr, es)**: Todas as vozes ativadas e disponíveis no seletor de áudio dos livros.
  - **Gasto total da produção da Parte 4 em traduções**: 161 pedidos de voz, 103.504 tokens de áudio, ~US$ 0,47 (~R$ 2,70) registrados em `docs/narracao/gastos.csv`.

- **Prateleiras das próximas adaptações na Home (2026-10-27)**:
  - Adicionadas prateleiras de madeira inferiores em `index.html` com capas em 3D e cadeado 🔒 para as duas próximas obras na fila: **Robin Hood** (verde-floresta Sherwood com arco e flecha 🏹) e **Viagem ao Centro da Terra** (tons de magma/caverna com vulcão 🌋).
  - Obras cadastradas na fonte única `assets/js/acervo.js` e internacionalizadas em 4 idiomas (pt, en, fr, es) em `assets/js/i18n-site.js`. Toque na capa abre o modal gentil explicativo.
  - Documentação atualizada em `AGENTS.md`, `docs/BACKLOG.md` (item A-11) e `docs/RETOMADA.md`.

## ✅ 2026-11-10 — Segundo volume de Dom Quixote: plano em quatro partes e Parte 5 em rascunho
- Plano do volume de 1615 em quatro partes (5 a 8): `PLANO-DOM-QUIXOTE-VOLUME-2.md`; regras em uma página: `DIRETRIZES_VOL2.md`.
- Parte 5 (*O Livro Famoso e o Cavaleiro dos Leões*, caps. 34–42) escrita em rascunho, com três atividades, auditada por um crítico de contexto limpo e polida. Sem ilustrações nem narração; nenhuma API paga usada.
- Motor: no tipo `ordem`, a cena acompanha cada acerto quando a página define `realCena`.

## ✅ 2026-11-12 — Segundo volume de Dom Quixote inteiro em rascunho de texto (Partes 5 a 8)
- Parte 5 revista com as notas do humano: mais humor e um mistério que atravessa a parte; Sansão construído em três passos; o duelo dos Espelhos contado passo a passo; a governanta diz "o senhor Alonso".
- Partes 6 (caps. 43–51), 7 (52–60) e 8 (61–69) escritas no mesmo método (orquestrador escreve; um crítico de contexto limpo audita cada parte; polimento; teste nos dois tamanhos de tablet), com três atividades cada. Nenhuma API paga.
- As Partes 6 a 8 reaproveitam cinco cenas da Parte 4 antiga (`imagens/acervo/parte-4-v1/`).
- Regra nova: entregar sempre na `main`, por merge (`AGENTS.md` §0.4 e §6). O selo da estante passou a "Partes 5 a 8".

## ✅ Parte 5 de Dom Quixote ilustrada e publicada; segundo volume aberto na estante (2026-11-12)

- **Arte pela API** (autorizada pelo humano, Nano Banana 2 em Batch): 22 imagens (10 cenas, 6 Imaginações, 4 etapas do leão, 2 camadas), produzidas por **três subagentes em paralelo**, cada um com um grupo de páginas e a sua lista (`tools/arte/dom-quixote-parte-5-{a,b,c}.mjs`, base comum em `dom-quixote-parte-5-comum.mjs`). **US$ 1,11** no total (A US$ 0,28 · B US$ 0,38 · C US$ 0,45), 7 refeitas. Fichas novas recortadas: Sansão, Tomé e Dom Diego (`biblioteca/referencias/personagens/`).
- **Publicação**: `rascunho` tirado; o fim da Parte 4 leva à Parte 5, e o da 5 volta à estante. Só em português (as bandeirinhas mostram o aviso de "ainda não traduzida") e com a voz do aparelho.
- **Estante**: o boxset do segundo volume abre, com a Parte 5 e as Partes 6 a 8 com cadeado; textos nos 4 idiomas; descrição no `sobre.html`. O `build:sw` passou a gerar a lista offline (`ARQUIVOS_PARTE`) de cada parte publicada.

## ✅ Fim do "arranhão de agulha" entre as frases da narração gravada (2026-11-12)
- Causa: cada página gravada é a emenda de vários pedidos à API (blocos narradora + personagem), e cada pedido trazia uma rajada de ruído de ~180 ms (picos estourando) logo antes da pausa entre blocos, ou seja, na passagem de uma frase para outra; o gate só tirava a do fim do arquivo. O player não tinha culpa (sem saltos nem pausas entre frases, conferido no Playwright). `tools/audio_gate.py` ganhou a remoção das rajadas internas (e o modo `--so-rajadas`), aplicada localmente em 100 MP3 de página (259 rajadas, em pt, en, fr e es), sem mudar a duração; nenhuma API paga.

## ✅ Autofalante do título e virada de página que acompanha o dedo (2026-11-13)
- **Autofalante do título** em todas as páginas, inclusive a capa (`.btn-titulo-falar`): redondo, maior e laranja-dourado, com halo pulsando de leve; lê a página inteira desde o título (`pN-s0`), pausa e retoma da frase em que parou, sincronizado com o 🔊 dos parágrafos e o "Ouvir Página". Rótulos nos 4 idiomas.
- **Virada de página pelo dedo**: a folha dobra acompanhando o arrasto, com sombra; soltar antes de 20% devolve a folha sem mudar nada (o áudio segue tocando); depois de 20% (ou com um peteleco) a página vira. No retrato a dobra é vertical, em torno da lombada horizontal. Elástico na primeira e na última página; botões e setas usam a mesma folha; movimento reduzido troca sem dobra.
- Testado no Playwright (800×1280 e 1280×800, toque pelo CDP, mouse, peteleco, rolagem do texto, cartões, elástico, movimento reduzido, Partes 1 e 5, inglês): 44 verificações. Nenhuma API paga.

## ✅ Virada de página: confirma com 50% e a folha se curva (2026-11-14)
- **Limiar de 20% para 50%** (`LIMIAR_VIRADA`, pedido do humano): a página só vira se o dedo soltar a folha depois do meio do caminho (a folha em pé); antes disso ela volta e nada muda. O peteleco rápido continua virando.
- **Folha que se curva, com mais sensação de 3D**: a folha é cortada em 8 tiras paralelas à lombada e cada uma gira um pouco mais que a anterior (a ponta vai na frente, a lombada vem atrás); cada tira escurece conforme se inclina, a folha joga sombra nas duas páginas e, levantada, passa por cima da borda do livro. Detalhes e lições do Chrome em `AGENTS.md` §2.4.
- Testado no Playwright (800×1280 e 1280×800, avançar e voltar, mouse e toque, 40% volta e 60% vira, botões). Nenhuma API paga.

## ✅ Fidelidade a Cervantes: correções do segundo volume (2026-11-13)

- Revisão de fidelidade das Partes 5 a 8 contra o texto espanhol (`docs/revisao/FIDELIDADE-VOLUME-2.md`; notas 9,0 · 8,5 · 8,5 · 8,0). Aplicadas a pedido do humano: Gaiferos, gansos, piolhos, Miculoso, dez dias de governo, o fato falso sobre o nome de Cervantes no primeiro livro e **o caso da ponte** (II-51) no cap. 55, com Sancho escolhendo o perdão. As decisões de sentido ficaram no §10 de cada caderno e no `BACKLOG.md`.
- **Conserto**: as ilustrações reaproveitadas da Parte 4 antiga não apareciam nos rascunhos das Partes 6 a 8 (caminho `../acervo/...`, que sai da pasta do livro); agora `./imagens/acervo/...`, como na Parte 4.

## ✅ Parte 6 de Dom Quixote ilustrada e publicada (2026-11-13)

- **Arte híbrida com 3 subagentes paralelos + API Batch**:
  - Ficha nova criada sem custo de API: `dom-quixote/biblioteca/referencias/personagens/primo-estudante.png`.
  - 9 cenas geradas em paralelo sem API (`image-generator`, até a cota diária se esgotar): `p0-real`, `p1-real`, `p2-real`, `p3-real`, `p4-real`, `p6-real`, `p7-real`, `p7-imag`, `p8-real`.
  - Com autorização do humano no prompt, a lista `tools/arte/dom-quixote-parte-6.mjs` concluiu em 3 lotes Batch (Nano Banana 2) as 9 ilustrações restantes + 2 retoques (`p0-imag`, `p3-imag-v3`, `p5-real-v2`, `p5-imag`, `p5-rei`, `p5-cavalo`, `p5-torre`, `p6-imag`, `p8-imag`), totalizando **US$ 0,3472** registrados em `docs/arte/gastos.csv`.
  - Bonecos recortados em fundo `#FF00FF` via `tools/recortar-camada.py` (`p5-rei.webp`, `p5-cavalo.webp`, `p5-torre.webp`) e ajustados no palco do teatrinho de Mestre Pedro (`dom-quixote/parte-6.html`, pág. 5).
  - As 5 artes reaproveitadas de Clavilenho (pág. 9) foram copiadas de `imagens/acervo/parte-4-v1/p3-*` para `imagens/parte-6/p9-*` e `camadas/p9-*` para entrar no `sw.js` e no botão offline.
- **Publicação na estante**: `rascunho: true` removido de `dom-quixote/parte-6.html`; `parte-5.html` ligada à Parte 6; Parte 6 desbloqueada no Volume 2 da `index.html`, listada no acervo de `sobre.html` + `assets/js/i18n-site.js` (4 idiomas), removida de `assets/js/acervo.js`, `npm run build` atualizado e Playwright validado em retrato e paisagem. Falta a narração (fase 6) e as traduções (fase 7).

## 2026-11-14 — 🧩 Modo Desafio: segunda camada de atividades (leitores de ~8 a 10 anos)
- Motor (`assets/js/desafios.js`, `assets/css/desafios.css`, ganchos em `livro.js`), sete tipos de etapa, selos e "Você sabia?", validador `npm run conferir:desafios`, pré-cache offline. Especificação: `docs/DESAFIOS.md`.
- Conteúdo publicado: Dom Quixote, Partes 1 a 6 e rascunhos das Partes 7 e 8 (só em português; sem API paga).

## ✅ Botão "Buscar a versão mais nova" e conferência das pausas da narração (2026-11-14)
- **Botão na estante** (🔄 verde no topo, nos 4 idiomas): força a busca da versão nova do app, espera ela baixar e ativar e recarrega; se já estiver em dia, avisa e recarrega. A estante e os livros também passam a procurar versão nova sempre que o app volta à tela (antes, só ao abrir uma página, por isso o aviso demorava no tablet). Testado no Chromium (sem versão nova e com versão nova publicada no meio).
- **Suspeita do humano: a remoção das rajadas (2026-11-12) teria tirado o ruído sem pôr silêncio no lugar**. Conferido nos 100 MP3 tratados, comparando com a versão anterior ao commit: a duração de cada arquivo é **idêntica** (amostra por amostra), e os 259 trechos zerados são só a rajada (~180 ms) e a cauda dela, com silêncio dos dois lados (mediana de 310 ms antes e 340 ms depois); nenhuma fala foi cortada e nenhuma marca do `paginas.json` mudou. As pausas medidas entre frases (silêncio contínuo na fronteira) ficam parecidas em todas as partes: mediana ~700–750 ms entre frases, ~820–910 ms entre parágrafos (Partes 5 e 6, gravadas depois, um pouco mais curtas: 660–695 ms e 765–870 ms). Nada foi regravado nem alterado no áudio; a opção de alongar as pausas curtas está no `BACKLOG.md`.

## ✅ Tablet preso na versão antiga do livro (2026-11-14)
- Sintoma: a virada de página nova e o autofalante do título apareciam no celular, mas não no tablet; o botão novo da estante aparecia (a estante é HTML, sempre buscado na rede).
- Causa: o service worker servia os arquivos com `caches.match`, que procura em **todos** os caches, do mais antigo para o mais novo. No tablet, partes tinham sido baixadas pelo botão "Baixar" (caches `cv-volume-quixote-N`), com o `livro.js` e o `livro.css` daquela época; como esses caches são mais antigos que o da versão nova, o motor velho ganhava para sempre. Reproduzido no Chromium (SW antigo: livro sem o autofalante do título; SW corrigido: com ele).
- Correção (`tools/sw.template.js`): procura primeiro no cache da versão atual e só usa os volumes baixados como reserva sem internet; a instalação baixa com `cache: 'reload'`. Ao receber esta versão, o tablet passa a usar o motor novo sem precisar apagar nada.
- Depois: o botão 🔄 da estante não dava retorno nenhum no tablet, porque o código dele (`i18n-site.js`) também era o velho, guardado no aparelho. A lógica do botão foi para dentro do `index.html` (que sempre vem da rede), com textos e estilos próprios: responde na hora ("Procurando…") mesmo com os arquivos velhos, e mostra a versão ao dizer que já está em dia. Testado no Chromium com o `i18n-site.js` velho no cache.

## ✅ Narração em português das Partes 5 e 6 concluída + Whisper em GPU (2026-11-14)
- **Partes 5 e 6 100% narradas em português e ativadas em `dom-quixote/audio/vozes.js`** (`partes: [1, 2, 3, 4, 5, 6]`, saída de `previa`):
  - **Parte 5**: 10/10 páginas (`p0`–`p9`) e 36/36 palavras-chave (concluídas as 7 últimas: `bacharel`, `personagem`, `plano`, `alforje`, `aventura`, `bocejou`, `lavou`). Pontos de escuta em `docs/narracao/qa-parte-5.md`.
  - **Parte 6**: 10/10 páginas (`p0`–`p9`, páginas 4–9 gravadas na retomada local) e 29/29 palavras-chave (16 em lote + `rio`, `rei`, `torre` avulsas). Pontos de escuta em `docs/narracao/qa-parte-6.md`.
  - Conferido com `node tools/conferir-narracao.mjs --partes 1,2,3,4,5,6 --idiomas pt` (zero rajadas de ruído nas 55 páginas gravadas).
  - Gasto desta retomada: 59 pedidos, 29.392 tokens de áudio, ~US$ 0,1341 (Flex); total das Partes 5 e 6: ~US$ 0,39.
- **Whisper em GPU (CUDA)**: `tools/transcrever.py` passa a detectar GPU (CUDA) automaticamente (`CV_WHISPER_DEVICE`, `CV_CUDA_BIN` e pastas `nvidia/*/bin`), com fallback seguro para CPU; `gravar-narracao.mjs` e `otimizar-audio.mjs` aceitam `CV_PYTHON`. Na máquina local Windows, o ambiente `.venv` do *Ateliê Pericial* (`field-image-curator`) já inclui as DLLs CUDA 12/cuDNN 9 (RTX 4050, ~2,5 s/pág), documentado em `docs/TODO-NARRACAO.md` §19.

## ✅ Revisões por página, sugestões de leitores e avaliações 0–5 estrelas (2026-11-15)
- **Anotações por página (`assets/js/colaboracao.js` + ganchos em `livro.js`)**: botão discreto na barra inferior (trava infantil de 2 toques / segurar para terceiros; abertura direta + fila offline no Modo Autor). Envia referência exata da obra, parte, página (`?page=N`), lente, idioma e arquivo-fonte.
- **Avaliações 0–5 estrelas e comentários moderados**: bloco ao fim das partes publicadas com média, nota 0–5 por aparelho e comentário + e-mail opcionais (e-mail privado, comentário só aparece após moderação).
- **Backend (`backend/` para Vercel + Supabase + GitHub Issues)**: endpoints `/api/revisoes`, `/api/avaliacoes`, `/api/admin`, mini-painel de moderação em `/admin`, esquema `backend/supabase.sql`, ativação discreta do Modo Autor em `sobre.html` e comando `npm run revisoes` (`tools/revisoes.mjs`) para os agentes consultarem as Issues `revisao-autor` e `sugestao-leitor`.

## ✅ Aceleração do Service Worker e abertura dos livros (2026-11-16)
- **Causa da lentidão**: desde `9cc9dd4`, cada mudança no `sw.js` disparava 222 requisições simultâneas com `cache: 'reload'` (~24,55 MB) para baixar todas as ilustrações de novo na instalação, saturando a conexão enquanto `isPage` (`Network-First`) esperava a rede sem limite de tempo.
- **Correção (`tools/build-sw.mjs`, `tools/sw.template.js`)**:
  - `sw.js` agora guarda o hash por arquivo (`cv-meta`): em qualquer atualização, arquivos inalterados são copiados do cache anterior sem rede e apenas os alterados são baixados (em lotes de 4).
  - Na instalação, baixa apenas o núcleo leve (~1,45 MB); ilustrações faltantes aquecem em segundo plano (2 por vez) após ativar.
  - `isPage` e narração usam limite de 2,5 s na rede quando já há cópia em cache (entregam do cache na hora e atualizam em segundo plano).
- **Abertura mais leve (`assets/js/livro.js`, `assets/js/colaboracao.js`)**: `loading="lazy"` nas imagens das páginas 2 em diante (que já são pré-carregadas sob demanda por `warmImages`) e carregamento das avaliações da Vercel apenas ao chegar à última página.

## ✅ Parte 7 de Dom Quixote ilustrada e publicada na estante (2026-11-18)
- **Arte sem custo de API (9 novas + 9 reaproveitadas = 18 WebPs)**:
  - Subagentes `image-generator` em paralelo produziram `p2-real`, `camadas/p2-chapeuzinho` (recortada de `#FF00FF` com `tools/recortar-camada.py --sem-rosa --sem-contorno`), `p3-real`, `p5-real`, `p6-real`, `p8-real`, `p9-real`, `p2-imag` e `p6-imag` diretamente pela cota do plano no Antigravity (`US$ 0,00`).
  - As 9 artes reaproveitadas da Parte 4 antiga (`p0-*`, `p4-*`, `p5-*`, `p6-real` e camadas da bengala) foram copiadas para `dom-quixote/imagens/parte-7/` para entrar no `sw.js` e no download offline.
  - As 5 camadas de chapeuzinho na pág. 2 foram medidas e posicionadas sobre os cinco dedos do alfaiate em `p2-real.webp`.
- **Publicação**: `rascunho: true` removido de `dom-quixote/parte-7.html`; `parte-6.html` aponta para `./parte-7.html`; Parte 7 liberada no Volume 2 de `index.html`, descrita em `sobre.html` e `assets/js/i18n-site.js` (4 idiomas), removida de `assets/js/acervo.js`, `npm run build` e `npm run conferir:desafios` atualizados e testados via Playwright em retrato (800×1280) e paisagem (1280×800). Falta a leitura em família com notas pelo app, narração e traduções.

## ✅ Parte 8 de Dom Quixote ilustrada e Volume 2 completo na estante (2026-11-18)
- **Arte via API Batch após esgotar cota gratuita (15 novas + 2 reaproveitadas = 17 WebPs)**:
  - Lista `tools/arte/dom-quixote-parte-8.mjs` criada e executada em 2 lotes Batch autorizados (`gemini-3.1-flash-image`), após o gerador nativo do Antigravity retornar `429 RESOURCE_EXHAUSTED`:
    - **Lote 1** (`batches/sl4khmj39whkkp2zz061cnkdnoaveofug92m`, 8/8): `p0-real`, `p1-real`, `p2-real`, `p3-real`, `p4-real`, `p5-real`, `p7-real`, `p8-real` — `US$ 0,2768`.
    - **Lote 2** (`batches/9f12aoon8k954lt3tb3nbd39n3vu5cgwb251`, 7/7): `p6-real`, `p0-imag`, `p1-imag`, `p3-imag`, `p4-imag`, `p5-imag`, `p7-imag` — `US$ 0,2440`.
    - **Total da sessão na API**: **US$ 0,5208** (registrado em `docs/arte/gastos.csv`; a Parte 7 teve 9/9 imagens novas gratuitas via Antigravity = US$ 0,00).
  - As 2 artes reaproveitadas da lareira (`acervo/parte-4-v1/p7-real.webp` e `p7-imag.webp`) foram copiadas como `p9-real.webp` e `p9-imag.webp` para `dom-quixote/imagens/parte-8/`.
- **Publicação e fechamento dos dois volumes**: `rascunho: true` removido de `dom-quixote/parte-8.html`; `parte-7.html` aponta para `./parte-8.html`; Volume 2 da `index.html` passa a abrir completo (Partes 5 a 8 desbloqueadas, selo `Coleção Completa · 4 Partes`), com descrição em `sobre.html` e `assets/js/i18n-site.js` (PT/EN/FR/ES), `dom-quixote-parte-8` removida de `assets/js/acervo.js`, `AGENTS.md` §1 e documentação atualizados, `npm run build` e `npm run conferir:desafios` executados e verificados via Playwright em retrato (800×1280) e paisagem (1280×800). Falta leitura em família com notas pelo app, narração em português e traduções das Partes 7 e 8.

## ✅ Revisões do autor pelo app: Issues #52, #53 e #54 (2026-11-19)
- **#52 · Parte 6, pág. 3**: a `p2-real` (festa de Camacho) foi refeita sem o boi inteiro no espeto (panelões de cobre e mesa de pães e frutas no lugar).
- **#53 · Parte 7, cap. 54**: o doutor Tira-Prato não barra mais a fruta; tira o açúcar e a gordura em excesso e o frango "que tem asa", e Sancho fecha com "comer de tudo um pouco, com fruta e verdura no prato".
- **#54 · Parte 7, cap. 55**: dividido em dois capítulos (bengala; e a ponte, novo cap. 56, conferido em Cervantes II-51). Arte da bengala refeita com a bengala nas mãos do aldeão; cena nova para a ponte. Parte 7 com 11 páginas; capítulos renumerados (P7: 52–61, P8: 62–70); imagens `p5`..`p9` → `p6`..`p10`; desafios atualizados.
- **Gasto**: 3 imagens pela API Batch (`tools/arte/dom-quixote-revisoes-2026-11-19.mjs`), **US$ 0,10** (`docs/arte/gastos.csv`).


## ✅ Revisões do autor pelo app: Issues #55 a #67, e o livro falso (2026-11-21)
- **Parte 7**: #55 cena final do julgamento da bengala (espanto, vergonha, orgulho); #56 a cadeia da ponte fica na entrada, antes da travessia (texto e desenho da parede); #57 a pena de ganso explicada; #58 Sancho admite no palácio que a ilha era de brincadeira (em Cervantes ele nunca descobre); #59 o doutor Pedro Rezio de Tirafora pelo nome; #60 atividade nova na última página (CHAVES → PORTÃO → ESTRADA, a cena muda a cada acerto) e Imaginação da estrada da liberdade.
- **Parte 8**: #61 redes de borboleta; #65 capítulo novo 63, *A Boiada* (Cervantes II-58), que dá o motivo de Sansão (Parte 8 com 11 páginas, caps. 62–71, imagens e desafios renumerados); #62 a cabeça encantada abre na Imaginação (`cena.lenteInicial: 'imag'` no motor); #63 a desconfiança de Sancho como lição ligada ao livro falso; #64/#66 Rocinante deitado (não sentado), Imaginação do duelo e a pista "Descanse, senhor Alonso"; #67 "que duques?" explicado.
- **Sugestão do autor**: o livro falso ganhou "Mari Gutiérrez" (II-59) e a conversa sobre mentira com cara de verdade; na gráfica, Dom Quixote confere o livro e o homem de avental faz a piscadela "Isso se já não fizeram, viu?" sobre um livro para crianças.
- **Gasto**: 12 imagens pela API Batch (11 aceitas), **US$ 0,41** (`docs/arte/gastos.csv`).

## ✅ Parte 6 de Dom Quixote em inglês, espanhol e francês (fase 7, 2026-11-21/22)
- **Traduções**: `dom-quixote/traducoes/parte-6.en.js`, `.es.js` e `.fr.js`, com 0 erro e 0 aviso em `conferir:traducoes` e testadas no Chrome (retrato e paisagem, bandeirinha, as três atividades, console limpo). Pegadinhas próprias de cada língua (KING/RING, REY/RÍO, ROI/ROUE...) e o nome novo em ordem (THE KNIGHT OF THE LIONS, EL CABALLERO DE LOS LEONES, LE CHEVALIER AUX LIONS). Nomes e decisões no §11 do caderno da Parte 6.
- **Narração en/es/fr**: elenco (11 papéis novos por idioma) e roteiros prontos; palavras-chave gravadas (en 29/29, es 28/29, fr 28/29). As páginas pararam no limite diário de pedidos da API (429 nas duas chaves). Gasto: 9 pedidos, ~US$ 0,03.
- **Lição**: o áudio de uma palavra-chave é um arquivo só por idioma, compartilhado por todas as partes (`palavras-<idioma>/<slug>.mp3`). Uma divisão de sílabas diferente para a mesma palavra muda o `hash` e regrava o arquivo das partes antigas. Antes de gravar, use a divisão já registrada (`grep "{{PALAVRA|...}}" <livro>/traducoes/*.<idioma>.js`).

## ✅ Narração em português da Parte 7 de Dom Quixote (e Parte 8 em andamento) (2026-11-21/22)
- **Parte 7 completa e ativada** (`partes: [1, …, 7]` no `vozes.js`): 11/11 páginas inteiras e 35/35 palavras-chave, Whisper local, sem rajadas. Elenco novo: mordomo, lavrador, alfaiate, doutor Pedro Rezio, aldeão e velhinho da bengala (vozes do credor e do devedor da antiga Parte 4), viajante da ponte, pajem. Pontos de escuta: `docs/narracao/qa-parte-7.md`. ~US$ 0,215.
- **Parte 8**: páginas 0–6 e 29/29 palavras-chave gravadas, em prévia (`previa: [8]`); páginas 7–10 aguardam a cota diária (100 pedidos/dia; a reserva deu o mesmo 429). Elenco novo: pastora, vaqueiros, viajantes, Dom Antônio, cabeça encantada, homem de avental, Cavaleiro da Branca Lua (voz de Sansão), crianças. Pontos de escuta: `docs/narracao/qa-parte-8.md`. ~US$ 0,152 até aqui.
- `tools/transcrever.py` ganhou os nomes novos (Pedro Rezio de Tirafora, Mari Gutiérrez, Dom Antônio, Quixotiz, Sansonino…) como dica para o Whisper.
- **Gasto total da narração nesta sessão: ~US$ 0,37** (156 pedidos, Flex; `docs/narracao/gastos.csv`). As atividades (cartões, contagens) seguem com a voz do aparelho, por desenho do motor.

## ✅ Traduções da Parte 5 de Dom Quixote (en, es, fr; fase 7) e início da narração (2026-11-21/22)
- **Traduções** `dom-quixote/traducoes/parte-5.{en,es,fr}.js`: 10 páginas em cada idioma, 0 erros e 0 avisos em `npm run conferir:traducoes`, testadas no Chromium (troca pela bandeirinha, as 10 páginas e as 3 atividades, em 800×1280 e 1280×800, sem erro no console). Nomes de Cervantes (Sansón Carrasco, Tomé, Don Diego; Knight of the Mirrors / Caballero de los Espejos / Chevalier aux Miroirs; Green Coat / Verde Gabán / Manteau Vert; Knight of the Lions / Caballero de los Leones / Chevalier aux Lions); *basin-helmet* e *bacielmo* como na Parte 4.
- **Atividades adaptadas**: o nome em sílabas (SAN·CHO·PAN·ZA; ÇA no francês); o pedido do elmo e do nariz com pegadinhas próprias de cada língua (HAMLET/ROSE, OLMO/RAÍZ, PAUME/NID); a ordem do leão (STRETCHED → YAWNED → WASHED → LAY DOWN; DESPEREZÓ → BOSTEZÓ → LAVÓ → ACOSTÓ; ÉTIRA → BÂILLA → LAVA → COUCHA).
- **Ferramenta**: `tools/traducoes.mjs` passou a exportar as legendas numa lista indexada pelo estado (`legenda: ['', '👓 …'][n]`), que antes ficavam em português (as 4 etapas do leão).
- **Narração en/es/fr** (API autorizada, Flex): roteiros derivados do português (5 falas francesas divididas à mão), elenco novo nos três idiomas (governanta, Sansón, Tomé, diabinho, tratador, Don Diego); palavras-chave en 36/36, es 35/36, fr 31/36. As páginas não foram gravadas: a cota diária (100 pedidos/dia, principal e reserva) acabou. **Gasto: US$ 0,04.**


## ✅ Traduções da Parte 7 de Dom Quixote (en, es, fr; fase 7) (2026-11-22/23)
- `dom-quixote/traducoes/parte-7.{en,es,fr}.js`: 11 páginas, legendas, 4 atividades e o fim em cada idioma; 0 erros e 0 avisos em `npm run conferir:traducoes`; frases divididas exatamente como no português (para o roteiro de narração). Entregue na `main` um idioma por vez.
- Atividades com os ids do português (chapeuzinhos `um..cinco`, `bengala`, `s,a,n,c,h,o`, `chaves/portao/estrada`); testadas no Chrome até o fim nos três idiomas, com as camadas e cenas mudando a cada acerto. Pegadinhas próprias: CAKE/CAGE, BALCÓN/BOTÓN, BATEAU/BOUTON.
- O doutor Pedro Rezio de Tirafora virou *Pedro Recio of Takeaway* (en), *de Tirteafuera* (es, Cervantes) e *de Débarrasse* (fr). Palavras-chave já gravadas mantiveram a divisão das Partes 1–6. Narração nesses idiomas: pendente (fila da API). Detalhes: §11 do caderno da Parte 7.

## ✅ Traduções da Parte 8 de Dom Quixote (en, es, fr; fase 7) (2026-11-22/23)
- `dom-quixote/traducoes/parte-8.{en,es,fr}.js`: 11 páginas, legendas, 3 atividades e o fim (*The end of the story of Don Quixote...*) em cada idioma; 0 erros e 0 avisos em `npm run conferir:traducoes`; frases divididas exatamente como no português. Entregue na `main` um idioma por vez. Com ela, **as 8 partes de Dom Quixote estão traduzidas** para inglês, espanhol e francês.
- Atividades adaptadas a cada língua: as letras de chumbo formam BOOK / LIBRO / LIVRE; o nome de pastor de Sancho é PANZINO (Ormsby) / PANCINO / PANCINO, com as pegadinhas PANINI e PANCAKE, PEPINO e PANCETA, PANINI e CAPPUCCINO; o vovô Alonso começa com ONCE UPON A TIME / ÉRASE UNA VEZ UN HIDALGO / IL ÉTAIT UNE FOIS. Testadas no Chrome até o fim, em paisagem e retrato.
- Palavras-chave já gravadas mantiveram a divisão das Partes 1–7. Narração nesses idiomas: pendente (fila da API). Detalhes: §9 do caderno da Parte 8.

## ✅ Narração en/es/fr da Parte 5 de Dom Quixote, pelo modo lote (2026-11-23)
- Páginas 10/10 e palavras-chave 36/36 nos três idiomas (`node tools/conferir-narracao.mjs --partes 5 --idiomas en,es,fr`), sem rajadas; `5` em `partes` de `narracao-en`, `-es` e `-fr` (`dom-quixote/audio/vozes.js`). Gravada com `tools/gravar-lote.sh` (Batch, fora do limite diário): ~226 pedidos, ~US$ 0,61.
- Defeito do lote achado e corrigido: na `p6` em inglês a voz parou depois da 1ª frase de um bloco, o reparo era o mesmo pedido do bloco e a página foi salva sem 10 frases; refeita, e o script agora recusa salvar página com texto sem áudio (`docs/TODO-NARRACAO.md` §8.7). Também: um arquivo de lote pendente por comando, para rodar os três idiomas em paralelo.
- Junto: elenco novo das Partes 7 e 8 nos três `elenco.json`, roteiros `narracao-<idioma>/parte-{7,8}/roteiro.json` (falantes iguais aos do português em todas as frases) e as palavras-chave das Partes 5–8 que faltavam. Escuta: `docs/narracao/qa-parte-5-{en,es,fr}.md`.

## ✅ Narração en/es/fr da Parte 6 de Dom Quixote (2026-11-23)
- Palavras-chave 29/29 nos três idiomas; páginas en 9/10, es 9/10, fr 7/10, sem rajadas, liberadas como prévia (`previa: [6]`). Parou no teto de gasto mensal do projeto no AI Studio (429 nas duas chaves); faltam 7 pedidos. As Partes 7 e 8 (roteiros, elenco e palavras prontos) não começaram as páginas pelo mesmo motivo. Escuta: `docs/narracao/qa-parte-6-{en,es,fr}.md`.
- Com o teto ampliado pelo humano, os 7 pedidos que faltavam saíram no mesmo dia: páginas 10/10 nos três idiomas e `6` em `partes` (a prévia saiu).

## ✅ Narração en/es/fr da Parte 7 de Dom Quixote, pelo modo lote (2026-11-23)
- Páginas 11/11 e palavras-chave 35/35 nos três idiomas, sem rajadas; `7` em `partes` de `narracao-en/-es/-fr`. Elenco novo (mordomo com a voz da condessa Trifaldi, decisão do humano; lavrador, alfaiate, doutor, aldeão, velho da bengala, viajante, pajem, Sanchica) e roteiros derivados do português. Escuta: `docs/narracao/qa-parte-7-{en,es,fr}.md`.

## ✅ Narração en/es/fr da Parte 8 de Dom Quixote: a obra inteira narrada nos quatro idiomas (2026-11-23)
- Páginas 11/11 e palavras-chave 29/29 nos três idiomas, sem rajadas; `8` em `partes` de `narracao-en/-es/-fr`. Com isso as 8 partes de Dom Quixote têm narração gravada em português, inglês, espanhol e francês. Escuta: `docs/narracao/qa-parte-8-{en,es,fr}.md`.

## ✅ Falas das atividades gravadas (Dom Quixote, Partes 1 a 8, pt/en/fr/es) (2026-11-23)
- O comando 🎮 (🔊 do quadro), a palavra dos cartões de `ordem` e `pedido` (com as sílabas e as letras das assinaturas), as pegadinhas e as falas da contagem passaram a tocar na **voz da narradora** de cada idioma, em vez da voz do aparelho. Sem a gravação, a voz do aparelho continua como reserva, agora falando as letras isoladas pelo nome ("agá", "aitch", "hache"). As perguntas dos desafios 🧩 seguem na voz do aparelho.
- Motor (`assets/js/livro.js`): `falar()` procura o MP3 em `audio/falas<-idioma>/` pelo `indice.json` (texto exato → arquivo), só quando o idioma tem narração ativa na parte; as falas da página são pré-carregadas. A lista do que é falado é uma só, `Texto.falasDaAtividade` (`assets/js/texto.js`), usada também pela exportação (`falas` em `docs/narracao/frases-*.json`). `AGENTS.md` §2.6.
- Gravação: `tools/gravar-narracao.mjs --voz falas` (grupos de um tipo só; frases cortadas pelo Whisper como as páginas; cartões, sílabas e letras embaralhados e cortados pelas pausas, cada pedaço conferido sozinho), pelo modo lote. Gasto e pontos de escuta: `docs/narracao/qa-falas.md` e `docs/narracao/gastos.csv`. Auditoria atualizada (`docs/narracao/AUDITORIA-ATIVIDADES-E-PALAVRAS.md`).


## ✅ Animações da Parte 2 de Robin Hood visíveis no tablet (2026-11-27)
- Relato do humano: no tablet, só as flâmulas do Cap. 15 se mexiam; a capa e o Cap. 12 pareciam paradas.
- Causa 1 (todos os aparelhos): o `livro.js` escreve `background:transparent` inline nos véus `fundo`, apagando o gradiente do brilho da capa (`c-brilho-p0`) e da névoa de farinha (`c-farinha-p6`).
- Causa 2 (tablet): os raios e a poeira do sol (Caps. 12 e 24) usavam `mix-blend-mode: screen`, alfa baixo e pontos de 3 px; sobre a cena clara, no tablet, não se viam.
- Correção em `robin-hood/parte-2.html`: efeitos movidos para `::before`/`::after`, sem blend, mais fortes e com partículas maiores (com brilho). Conferido no Playwright (Galaxy Tab S4, paisagem). `sw.js` regerado. Regra registrada em `docs/DIRETRIZES_ROBIN_HOOD.md`.

## ✅ Receita do coordenador no Claude e estudo da "Editora" (2026-11-27)
- Estudado o plugin Swarm do Antigravity instalado na máquina do humano (coordenador, trabalhadores por papel, mural com `@menção`, `swarm_wait`) e como as Partes 1 e 2 de Robin Hood foram produzidas com ele.
- `docs/RECEITA-COORDENADOR-CLAUDE.md`: o mesmo método com os meios do Claude Code (subagentes com modelo por papel, o coordenador como único dono do `parte-N.html`, críticos de contexto limpo, arte só pela API com autorização, economia da cota do plano Pro). Para quando o humano chamar um coordenador no Claude.
- `docs/estudos/EDITORA-CLASSICOS-VIVOS.md`: viabilidade de um app local que coordene agentes do Claude e do Antigravity por MCP, com escritório gamificado. Conclusão principal: viável só com o Antigravity "puxando" tarefas, nunca comandado por fora (termos do plano de consumidor do Google). **Na geladeira** por decisão do humano.

## ✅ Revisões do autor de 2026-11-28 (Issues #75 a #79, Robin Hood Parte 1)
- **#77 — samambaia na frente do Grilo** (Caps. 5 e 6): o texto diz que Grilo se esconde atrás de uma samambaia, mas a ilustração não mostrava isso. Camada de samambaia em SVG de papel recortado (sem API), com balanço suave e respeito a `prefers-reduced-motion`, cobrindo o corpo do Grilo e deixando o rosto (e, no Cap. 6, as mãos na boca) à mostra. Gerador geométrico em `tools/arte/robin-hood-parte-1-samambaia.mjs`; decisão no caderno da Parte 1 (§5). O Cap. 7 já mostra Grilo fora do esconderijo.
- **#78 — a narração conduz as gravuras sequenciais** (regra geral do autor): nas páginas com várias gravuras em sequência, a narração troca a gravura quando a leitura chega ao trecho dela; os cartões ficam esmaecidos durante a leitura ("🎧 Ouvindo a história…") e, no fim, a cena volta à primeira gravura (ou ao ponto em que a criança parou) antes de liberar a atividade. Campo novo `cena.narracaoEtapas` (`AGENTS.md` §2.2.1; receita geral §6.2). Configurado em Robin Hood P1 p4, p6, p9 e P2 p3, p9, p11, e em Dom Quixote P1 p2, p3, P5 p9 e P7 p10 (4 idiomas). De brinde: a troca de imagem mais nova sempre vence, e o 🔊 de um cartão no meio da leitura não deixa mais a leitura presa.
- **#75, #76, #79 — narração cortando as últimas palavras da página**: não era o player nem o TTS. O passo da "rajada final" do `tools/audio_gate.py` tomava a própria última palavra por rajada e zerava o fim da frase. Corrigido (só corta trecho com cara de ruído, colado numa pausa e sem fala), com teste de regressão (`npm run testar:audio`) e conferência de ouvido no MP3 final (`npm run conferir:fim`, `conferir-narracao --fim`). Varredura das 340 páginas gravadas: ~120 com o fim cortado (lista em `docs/narracao/fim-cortado-2026-11-28.md`). Recuperadas sem API, do histórico do git: Dom Quixote pt P1 p6, P3 p3 e P4 p4. **O resto precisa ser remontado do cache** na máquina que gravou (sem custo) ou regravado com autorização (`docs/TODO-NARRACAO.md` §10; `BACKLOG.md` A-12). As Issues #75, #76 e #79 seguem abertas até o áudio ser consertado.
- Sem gasto de API.

## ✅ Revisões do autor de 2026-11-28, à tarde (Issues #80 a #83, Robin Hood Parte 2)
- **#82 — Cap. 19 (antigo 18)**: o Xerife agora tem a prova (a fita escarlate); o que ele nega a Clara é o direito de se explicar e se defender. Título novo: *Uma Raiva que Não Quer Ouvir Ninguém*.
- **#80 e #81 — empate e desempate**: o Cap. 16 (*A Flecha que Partiu a Flecha*, texto e animação originais: a flecha que parte a outra ao meio já é o empate; só o último parágrafo virou o anúncio do empate) termina em **empate**, e entra o **Cap. 17, *O Desempate de Mais Longe*** (página nova, índice 6): o capitão acerta pertinho, o Xerife diz que daquela distância é impossível fazer melhor, Robin crava no centro. Arte panorâmica 4:1 (4128 × 1024) pela API, autorizada pelo autor na #81 (Batch, **US$ 0,2062**), com a câmera acompanhando a flecha por ~5,6 s até o alvo. Atividade PUXA → MIRA → SOLTA (o segredo dos arqueiros que Grilo cochicha).
- **#80 item 2 — a narração dispara a flecha**: campo novo `cena.narracaoAcoes` (`AGENTS.md` §2.2.1): a ação da cena dispara no ponto da leitura (o "ZUP!" do Cap. 16 e o "fiuuu!"/"ZUP!" do Cap. 17).
- **#80 item 3 — narração na voz de Robin**: defeito do TTS num bloco narradora + personagem com só uma interjeição curta do personagem. Regra nova em `docs/TODO-NARRACAO.md` §11 (interjeição curta fica com a narradora); o roteiro já está corrigido para a regravação.
- As páginas 7–14 andaram um índice (capítulos 18–25); imagens, MP3 e `paginas.json` renomeados. **A Parte 2 precisa ser regravada inteira** (com autorização): páginas 5, 6 e 8 na voz do aparelho, títulos falados com o número antigo do capítulo e fins cortados (#83; `BACKLOG.md` A-13).

## ✅ O triunfo de Robin: a trapaça do Xerife e a flecha que foi às nuvens (2026-11-28, noite)
- Pedido do humano: fazer do desempate um dos pontos altos da saga. Equipe com coordenador, escritor e artista (subagentes em paralelo).
- **Cap. 17, *Uma Trapaça no Meio da Praça***: o segredo do Xerife (a Flecha de Ouro é do Rei Ricardo, pega emprestada sem avisar; perdê-la pode custar o cargo), o tiro do capitão na beiradinha do amarelo e a **barreira** de tábuas erguida com a desculpa da "sombrinha" para o alvo (animação nova: guardas empurram, cordas esticam, a barreira sobe como pop-up, BUM, poeira e linha de tiro bloqueada). Sem atividade: a narração conduz.
- **Cap. 18 novo, *A Flecha que Foi às Nuvens***: o cenário ganhou um céu alto (mundo 4128 × 2600, céu montado sem custo em PIL, nuvens em paralaxe e sol); Robin mira para o céu e a flecha sobe, some numa nuvem perto do sol, volta brilhando, desce por cima da barreira e crava no centro, com zoom, confete e chapéus no ar (~11 s, sincronizada com o "TUC!" da narração). Atividade PUXA → MIRA NO CÉU → SOLTA, com a pegadinha MIRA NO ALVO.
- Os capítulos seguintes andaram um número (19–26) e a Parte 2 tem **16 páginas**. Arte nova pela API (barreira, guarda, Robin mirando para o alto): **US$ 0,2749** (autorização da Issue #81; total do desempate US$ 0,4811 de US$ 0,60).
- **Arco da Flecha do Rei** registrado em `docs/PLANO-ROBIN-HOOD.md` §3.1 (o valor da prova, para as próximas partes).

