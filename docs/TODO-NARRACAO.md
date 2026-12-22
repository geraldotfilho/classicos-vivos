# 🎙️ TODO — Narração Gravada dos Livros (Claude + API de voz do Gemini)

> 🧭 **Como ler este arquivo (2026-10-25).** Para gravar hoje, leia: as **Decisões do humano** (logo abaixo), a **§5** (pronúncia dos nomes) e a **§8** (execução pela API, com `tools/gravar-narracao.mjs`). As §0 a §4, §6, §7 e §9 são o **plano original** (2026-10-23) e o estado de 24/10, guardados como registro. Onde conflitam com as decisões, **valem as decisões**: uma voz só no livro (a pasta `narracao`, com narradora + personagens; as pastas `narradora` e `teatro` não existem), **página inteira** num pedido só, conferência **local** pelo Whisper (nunca transcrição pela API, `AGENTS.md` §2.7) e o arquivo `paginas.json` com os tempos das frases. Vale para qualquer agente que faça a narração. O lugar da narração no processo é a fase 6 da receita geral (`docs/RECEITA-CLASSICO-VIVO.md` §5).

O livro já sabe tocar narração gravada **frase por frase**, com o destaque da frase lida sincronizado e a **voz do aparelho como reserva** para qualquer frase ainda não gravada. Falta gravar. Este documento diz exatamente o quê, com qual voz e onde salvar.

> 👤 **Quem faz**: o **Claude**, chamando a API do Gemini (chave num segredo de rede do ambiente) numa sessão própria, **em paralelo** à arte, que segue com o agente Gemini. Decisão do responsável humano em 2026-10-23. Pedido **P-006**. A execução pela API está na seção 8; o ponto de partida, em [`RETOMADA.md`](RETOMADA.md).

---

## ⭐ Decisões do humano (2026-10-24), valem mais que o resto deste arquivo
1. **Uma voz por vez no livro.** Não há mais duas narrações (`narradora` e `teatro`): há **uma** narração, a pasta `dom-quixote/audio/narracao/`, com a **narradora** (`pt-br-storyteller-9`, a "Teste A") para o texto narrado e **vozes próprias para as falas dos personagens**.
2. **O elenco dos personagens é escolhido com o humano.** Ao chegar à primeira frase com fala de personagem (`p2-s1` da Parte 1, Dom Quixote), **pare** e converse com ele antes de gravar. A tabela da seção 3 é só sugestão. O catálogo traduzido das vozes está em `docs/narracao/VOZES-PT-BR.md`.
3. **Liberar aos poucos**, como `previa` no `vozes.js`, e pedir escuta a cada novidade (voz, estilo, entonação).
4. Ficaram para depois: outras vozes de narradora e uma voz com **sotaque pernambucano** (seria por voice design, já que a biblioteca não tem sotaque regional).
5. O plano pago da API foi ativado (fim do limite de 10 pedidos por dia).
6. **Página inteira num pedido só é o padrão** (`--pagina-inteira`, §8.5): aprovada de ouvido ("ficou muito melhor"). Frase por frase, só em gravações avulsas.
7. **O Claude escolhe o elenco** pelas descrições do catálogo e, se nenhuma voz servir, **cria uma por descrição** (voice design). Escolhidos na Parte 1: **Dom Quixote** `pt-br-concierge-3` (62 anos, grave, "ressonante e espirituosa") e **Sancho** `pt-br-storyteller-2` (49, grave, humorista, "envolvente e empática"). O elenco fica em `ELENCO`, no script; o roteiro de quem fala cada trecho, em `narracao/parte-N/roteiro.json` (escrito à mão a partir do texto: falas continuam em frases sem travessão).
8. **O título é lido**: capítulo + título no começo de cada página, a "frase 0" (`pN-s0`). Na capa: obra + título da parte.
9. **Economia (limite de R$ 30/mês no projeto; era R$ 10 até 2026-10-24)**: a API paga só faz **o que só ela faz, produzir as vozes**. A conferência é **local** (Whisper no ambiente, `tools/transcrever.py`), no máximo 2 tentativas, 1 palavra diferente não regrava (fica o aviso) e a comparação tolera nomes mal ouvidos, palavras juntas/separadas e números em algarismos. Cada rodada registra o gasto estimado em `docs/narracao/gastos.csv`. A Parte 1 inteira custou ~US$ 0,15 nesta fase (fora os testes).
10. **Clonar a voz do humano**: adiado ("preciso refletir mais").
11. **Regra da API paga (AGENTS.md §2.7)**: usar **sempre de forma econômica**, para sobrar verba para muitos livros e novas vozes; **só para produzir as vozes da leitura**, nada mais (nem teste, transcrição, avaliação, listagem ou criação de voz "para ver"); e **só com autorização do humano no prompt inicial da sessão**. O script exige `--autorizado`.
12. **Flex é o padrão** (aprovado pelo humano em 2026-10-24): metade do preço, mesma voz. Na prática, cada pedido levou de 1 a 3 minutos. Se o Flex falhar de vez, o script manda aquele pedido no Standard e avisa (`--standard` desliga o Flex).
13. **Limite do plano pago (Tier 1): 100 pedidos por dia** no `gemini-3.8-flash-tts` (o dia vira às 07:00 UTC). Por isso: (a) **cache de blocos** em `.cache-narracao/` (fora do git), e um bloco pago nunca é pedido de novo, mesmo que a página falhe depois; (b) **palavras-chave em grupos** de até 10 por pedido (`--agrupar`), uma por parágrafo, cortadas logo depois da **palavra inteira** de cada uma (âncora que o Whisper reconhece bem; as sílabas soltas ele escreve de jeitos imprevisíveis). A conferência só salva o trecho que tem a própria palavra e nenhuma outra; o que falhar fica pendente para um grupo menor. Onomatopeias (`tac-tac`) vão para o fim do grupo, porque não servem de âncora; (c) as páginas antes das palavras. A Parte 2 tem ~15 blocos; as Partes 3 e 4, ~13 e ~12.
14. **Elenco das Partes 2–4** (escolhido pelo Claude no catálogo): pastor `podcaster-5`, barbeiro de Mambrino `techagent-4`, padre `podcaster-9`, Doroteia/Micomicona `concierge-4`, estalajadeiro `csagent-10`, Teresa Pança `advisor-1`, Sanchica `concierge-6`, os dois velhos do tribunal `techagent-5` (o credor) e `concierge-10` (o devedor). **Voz de criança por descrição é bloqueada pela política de segurança da API** ("Voice prompt was blocked by safety policies"): a Sanchica usa a voz feminina mais jovem e aguda da biblioteca, com estilo de menininha animada. Não tente contornar.

15. **Narração das traduções** (2026-10-24, autorizada pelo humano só para a **Parte 1** em inglês, francês e espanhol; as Partes 2–4 aguardam a aprovação dele): o mesmo script com `--idioma en|fr|es`. Cada idioma tem o seu elenco em `dom-quixote/audio/narracao-<idioma>/elenco.json` (vozes do catálogo do idioma, `docs/narracao/VOZES-<CÓDIGO>.md`, listado uma vez), roteiro próprio e pastas `narracao-<idioma>/` e `palavras-<idioma>/`. A conferência local passa o idioma ao Whisper (`CV_IDIOMA`) e os números são comparados por extenso no idioma.
16. **Nova Parte 4 (2026-10-26, fase 6, autorizada pelo humano)**: gravada em `narracao/parte-4-rascunho/` (virou `parte-4/` na publicação, no mesmo dia) (`pastaAudio` no `window.LIVRO` do rascunho; `--parte 4-rascunho`), para não sobrescrever a Parte 4 publicada. Elenco novo, escolhido pelo Claude no catálogo: **mestre Nicolau** `storyteller-4` (47, humorista; `NICOLAU_MAGO` é a mesma voz fantasiada de mago, lenta e teatral), **barbeiro da bacia** `techagent-4` (a mesma voz do BARBEIRO da Parte 2, agora indignado: `BARBEIRO_BACIA`), **pastor Eugênio** `storyteller-6` (27), **velhinho da romaria** `tutor-8` (65), **sobrinha Antônia** `podcaster-4` (26) e o **povo** (os viajantes da pousada e os vizinhos da aldeia, em coro) `csagent-8` (45, enérgica). O "méééé" da cabra e a voz das fadas (dentro da história contada por Dom Quixote) ficam com a narradora e com Dom Quixote.

17. **Narração das traduções das Partes 2–4 (2026-10-27, autorizada pelo humano, teto de R$ 50/mês)**: en, fr e es, com a fila `tools/gravar-fila-traducoes.sh`. Elenco de cada idioma em `narracao-<idioma>/elenco.json` (escolhido pelo Claude no catálogo do idioma, com as mesmas funções do português: pastor, barbeiro de Mambrino, padre, Doroteia, estalajadeiro, mestre Nicolau, Eugênio, velhinho, sobrinha, Teresa, povo) e roteiro de cada parte em `narracao-<idioma>/parte-N/roteiro.json`, **derivado** do roteiro em português por `tools/derivar-roteiro.mjs` (as marcas de diálogo da tradução + os falantes do português) e completado à mão onde a tradução cortou as frases de outro jeito ou o francês não marca o narrador no meio da fala. Notas e pontos para escuta: `docs/narracao/qa-partes-2-4-traducoes.md`.
18. **Poupar pedidos (o limite de 100 por dia é o gargalo, não o dinheiro)**: (a) as **palavras-chave de todas as partes juntas**, até 25 por pedido (`--parte 2,3,4`, 4 pedidos por idioma em vez de ~10), cortadas pelo Whisper local (o corte agora é o ponto mais silencioso entre o fim da palavra inteira e o começo da seguinte, e as pronúncias que o Whisper escreve de outro jeito, tipo "dew ty" para *duty*, são aceitas com aviso); (b) os **blocos de narração atravessam as páginas** (narradora + 1 personagem por pedido, até 3500 letras): a Parte 2 caiu de 16 para 10 pedidos, a 3 de 15 para 11; (c) **sem regravar o bloco por causa de uma palavra fora do lugar** (`--retentar-acima 2`); frases que a voz pulou ou trocou ficam com um **reparo cirúrgico** (só elas, com a frase anterior de contexto, emendadas no bloco); (d) cota diária esgotada → o script encerra com código 75 e a fila é retomada depois das 07:00 UTC, sem pagar de novo (cache de blocos e `hash` das páginas). Detalhes: `docs/RECEITA-CLASSICO-VIVO.md` §6.4.
19. **Filtro de ruído e Whisper na GPU**: `tools/otimizar-audio.mjs` chama `audio_gate.py` com `python` e ignora erros em silêncio. Num ambiente novo, instale antes `pip install imageio-ffmpeg faster-whisper` (sem o `imageio_ffmpeg` o filtro não roda e o MP3 sai sem a limpeza espectral). Para filtrar arquivos já gerados: `python3 tools/audio_gate.py arquivo.mp3 ...`. O `tools/transcrever.py` detecta GPU (CUDA) automaticamente (`CV_WHISPER_DEVICE=auto`, fallback seguro para CPU se faltarem placa ou DLLs) e registra pastas `nvidia/*/bin` do Python e de `CV_CUDA_BIN` no Windows; `gravar-narracao.mjs` e `otimizar-audio.mjs` também aceitam `CV_PYTHON` para apontar para um ambiente virtual pronto. **Na máquina Windows local do projeto**, a `.venv` do projeto irmão *Ateliê Pericial* (`C:\Users\geral\Projetos\field-image-curator\.venv\Scripts\python.exe`) já possui `faster-whisper`, `numpy`, `imageio-ffmpeg` e as DLLs CUDA 12 / cuDNN 9 (`nvidia/cublas/bin`, `nvidia/cudnn/bin`, `nvidia/cuda_nvrtc/bin`): rodar com `$env:CV_PYTHON="C:\Users\geral\Projetos\field-image-curator\.venv\Scripts\python.exe"` usa a GPU (RTX 4050, ~2,5 s por página, sem travar a CPU).

20. **Chave reserva (2026-10-27)**: o limite de 100 pedidos por dia é **por projeto** do AI Studio. O humano pode ter uma segunda chave, de **outro projeto** (variável de ambiente `GEMINI_API_KEY_ANTIGRAVITY`, definida nas configurações do ambiente; só vale em sessão nova). `tools/gravar-narracao.mjs` a usa sozinho quando a cota diária da chave principal (a do proxy) acaba; `--chave-reserva` usa logo a reserva. A chave nunca é impressa nem versionada. Se o proxy do ambiente sobrescrever o cabeçalho `x-goog-api-key`, o erro de cota diária volta idêntico e o script para (código 75): nesse caso, a reserva precisa entrar por `GEMINI_API_KEY` no lugar do segredo de rede. **Confirmado em 2026-11-14**: com o segredo de rede `x-goog-api-key` ativo no ambiente "Classicos Vivos", a reserva recebeu o mesmo 429 da principal no primeiro pedido. Para usar as duas chaves, tire o segredo de rede do ambiente e ponha as duas como variáveis (`GEMINI_API_KEY` e `GEMINI_API_KEY_ANTIGRAVITY`), numa sessão nova.

## 0. Visão geral

| Narração | ID (pasta) | O que é |
| :--- | :--- | :--- |
| **Contadora de histórias** | `narradora` | Uma única voz feminina, calorosa, narra todo o texto (inclusive as falas dos personagens, com leve mudança de tom) |
| **Teatro de vozes** | `teatro` | A mesma narradora para a narração + **uma voz para cada personagem** nas falas com travessão |
| **Palavras-chave** | `palavras` | A pronúncia pausada de cada palavra em destaque (sílabas devagar e depois a palavra inteira), com a voz da narradora. Serve para as duas narrações |

**Entradas** (geradas por `npm run exportar:frases`, não edite à mão): `docs/narracao/frases-dom-quixote-parte-N.json`, uma por parte. Cada frase traz:
```json
{ "id": "p2-s5", "pagina": 2, "texto": "como aparece no livro", "fala": "texto já preparado para falar", "hash": "6b19fbdf98" }
```
e cada palavra-chave traz:
```json
{ "slug": "estrelas", "palavra": "ESTRELAS", "silabas": "ES • TRE • LAS", "fala": "es... tre... las... estrelas!", "hash": "..." }
```

**Saídas** (`dom-quixote/audio/**`):
```text
dom-quixote/audio/
├── vozes.js                          # acrescente a parte em `partes` quando ela estiver completa
├── narradora/amostra.mp3             # amostra curta (FRASE DE AMOSTRA abaixo), usada no botão ▶ do painel
├── narradora/parte-N/<id>.mp3        # uma frase por arquivo: p0-s1.mp3, p0-s2.mp3, ...
├── narradora/parte-N/indice.json     # { "<id>": "<hash da frase gravada>" }
├── teatro/amostra.mp3
├── teatro/parte-N/<id>.mp3 + indice.json + roteiro.json
└── palavras/<slug>.mp3 + indice.json
```

---

## 1. Ferramenta e formato
- Use o **modelo de voz (TTS) mais recente do Gemini** com suporte a português do Brasil, a instruções de estilo e a **vários falantes** (até 2 por pedido). Registre o nome exato do modelo e das vozes usadas na seção Revisões de `docs/fila/PEDIDOS.md` e no `indice.json`.
- **Antes de produzir em massa, confirme** que os termos de uso permitem distribuir os áudios num projeto aberto (CC BY 4.0) e anote a conclusão em `docs/fila/PEDIDOS.md`. Se não permitirem, pare e registre o bloqueio.
- O modelo 3.8 devolve **WAV** (PCM 16 bits, 24 kHz, mono); os anteriores, PCM bruto. Salve como **`.wav`** (com cabeçalho) ou **`.pcm`** (bruto) **com o nome final** (`p2-s5.wav`). Depois rode:
  ```bash
  npm run build:audio   # converte para MP3 (48 kbps mono), corta o silêncio das pontas e apaga os originais
  npm run build:sw
  ```
- **Uma frase por pedido ao modelo**, mas envie junto, como contexto (não para ler), as frases vizinhas da mesma página, para a entoação acompanhar a cena.

## 2. Voz da narradora (`narradora` e a parte narrada do `teatro`)
- **Voz**: de preferência uma **voz nativa brasileira** da biblioteca estendida (seção 8.1), feminina e calorosa. Em teste (2026-10-24, capa da Parte 1, painel "Voz" do livro): **A** `pt-br-storyteller-9`, **B** `pt-br-tutor-5`, **C** `pt-br-assistant-6`; `Sulafat` (multilíngue) entra se nenhuma agradar. O humano escolhe de ouvido; depois, **use sempre a mesma** em tudo (a pasta da escolhida vira `narradora`).
- **Intenção de estilo** (a API recebe a versão curta, em inglês, que está em `tools/gravar-narracao.mjs`; ver 8.2):
  > Leia em português do Brasil, como uma contadora de histórias calorosa lendo em voz alta para crianças de 5 a 8 anos. Ritmo calmo e claro, com pausas naturais na pontuação. Entonação expressiva que acompanha a emoção da cena: alegria, suspense, humor e ternura, sem exagero teatral. Perguntas soam como perguntas; exclamações, com entusiasmo. Nas falas dos personagens, mude levemente o tom, sem imitar vozes.
- **Texto a enviar**: o campo `fala` da frase. Ele já vem limpo (sem travessões e com as palavras-chave em minúsculas). Não acrescente nem tire palavras.
- **FRASE DE AMOSTRA** (`amostra.mp3`): "Olá! Eu vou ler esta história com você. Vire a página quando quiser!"

## 3. Teatro de vozes (`teatro`)
1. **Roteiro primeiro**: para cada parte, monte `dom-quixote/audio/teatro/parte-N/roteiro.json`, dividindo cada frase em trechos de **narradora** e de **personagem** a partir do campo `texto`, que mantém os travessões. Use o contexto da página para saber quem fala:
   ```json
   { "p7-s5": [ { "falante": "SANCHO", "texto": "Que gigantes, meu senhor?" }, { "falante": "NARRADORA", "texto": "avisou Sancho." } ] }
   ```
   Frases sem fala de personagem têm um único trecho `NARRADORA`. **Não mude palavras**: só divida.
   ⚠️ **Falas continuam em frases sem travessão.** Exemplo (Parte 1): `p7-s4` "— Veja, amigo Sancho!" abre a fala de Dom Quixote, e `p7-s5` "A sorte guia nossos passos!" e `p7-s6` continuam sendo **Dom Quixote**, embora não tenham travessão. A fala só termina quando volta a narração ("— disse...", "exclamou") ou outro personagem começa. Leia a página inteira antes de atribuir.
2. **Elenco** (vozes pré-prontas sugeridas; troque por equivalentes se não existirem, mas mantenha a mesma voz para o mesmo personagem em todos os livros):
   | Personagem | Voz sugerida | Direção |
   | :--- | :--- | :--- |
   | NARRADORA | a mesma da `narradora` | como na seção 2 |
   | DOM QUIXOTE | `Gacrux` (madura) | avô sonhador, nobre e solene, palavras floreadas ditas com convicção, nunca ridículo |
   | SANCHO PANÇA | `Achird` (amigável) | lavrador simples, bem-humorado e afetuoso, fala direta e prática |
   | DULCINEIA / DOROTEIA / MICOMICONA / DUQUESA | `Leda` (jovem) | doce e esperta; como princesa, um pouco mais solene |
   | ESTALAJADEIRO / PADRE / BARBEIRO / DUQUE / VELHINHOS / SANSÃO | `Algieba` ou `Charon` | adulto cordial; o velhinho da bengala, mais rouco e apressado |
   | PASTORES / CRIADOS / CRIANÇAS / SANCHICA | `Puck` (animado) | leve e alegre |
   | TERESA PANÇA / SOBRINHA / GOVERNANTA | `Vindemiatrix` | maternal e carinhosa |
3. Gere cada frase com **no máximo 2 falantes por pedido** (narradora + 1 personagem). Se uma frase tiver dois personagens, gere em dois pedidos e junte os WAV na ordem antes de converter (sem pausa extra).
4. A `amostra.mp3` do teatro: o diálogo dos gigantes, de Dom Quixote e Sancho (Parte 1, `p7-s4` a `p7-s8`), num só arquivo.

## 4. Palavras-chave (`palavras`)
- Texto: o campo `fala` da palavra (ex.: "es... tre... las... estrelas!").
- Instrução de estilo:
  > Pronuncie em português do Brasil como uma professora alfabetizadora: sílaba por sílaba, devagar e bem separado, com uma pausa curta entre as sílabas; depois diga a palavra inteira, com alegria e naturalidade.
- Voz: a da narradora. Um arquivo por `slug`. Duração aceita: 1 a 12 s de fala, medida sem o silêncio das pontas (as de 5 sílabas passam de 10 s). Palavras repetidas entre as partes (ex.: `imaginacao`) são gravadas **uma vez só**.

## 5. Pronúncia dos nomes (confira em toda gravação)
| Escrita | Como soa |
| :--- | :--- |
| Quixote | ki-**XÓ**-te (o "x" como em "xícara") |
| La Mancha | lá **MAN**-cha |
| Rocinante | ro-si-**NAN**-te |
| Dulcineia, Toboso | dul-si-**NÊI**-a, to-**BÔ**-zo |
| Sancho Pança | **SAN**-cho **PAN**-sa |
| Cervantes | ser-**VAN**-tes |
| Mambrino, Micomicona, Micomicão | mam-**BRI**-no, mi-ko-mi-**KÔ**-na, mi-ko-mi-**KÃO** |
| Alifanfarrão, Pentapolim, Trapobana | a-li-fan-fa-**RRÃO**, pen-ta-po-**LIM**, tra-po-**BA**-na |
| Pandafilando da Fosca Vista | pan-da-fi-**LAN**-do da **FOS**-ca **VIS**-ta |
| Clavilenho, Barataria | cla-vi-**LE**-nho, ba-ra-ta-**RI**-a |
| Aldonza Lorenzo, Sansão Carrasco | al-**DON**-sa lo-**REN**-zo, san-**SÃO** ca-**RRAS**-co |
| Amadis, Montiel, Campo de Criptana | a-ma-**DIS**, mon-ti-**ÉL**, crip-**TA**-na |

Se o modelo errar um nome, reescreva só aquele trecho foneticamente no pedido (ex.: "Kixóte"), sem mudar o arquivo de frases.

## 6. Controle de qualidade (obrigatório antes de cada entrega)
1. **Transcreva** cada áudio gerado (fala → texto, **localmente, com o Whisper**: `tools/transcrever.py`; a transcrição pela API foi proibida pelo humano) e compare com o campo `fala`: as palavras precisam bater (diferenças só de pontuação). Regrave o que divergir.
2. **Duração** (sem o silêncio das pontas): entre 0,5 s e 25 s por frase; palavras-chave entre 1 s e 12 s.
3. **Ouça** (ou analise) as frases com nomes da tabela da seção 5 e as frases de diálogo.
4. Grave `indice.json` em cada pasta (`{ "p2-s5": "<hash>" }`) com o `hash` da frase no momento da gravação. Quando o texto do livro mudar, o Claude regenera os JSON: compare os hashes e **regrave só o que mudou**.
5. **Sem rajadas** (o "arranhão de agulha" entre frases, `AGENTS.md` §2.6): `node tools/conferir-narracao.mjs --partes N --idiomas pt` tem de terminar com "✅ Sem rajadas de ruído". Ele confere todo `pN.mp3` com `tools/audio_gate.py --verificar` e sai com erro se achar alguma; para limpar: `python3 tools/audio_gate.py --so-rajadas <arquivos>`. A gravação já passa pelo gate (e para com erro se ele não rodar: falta de python3 com numpy ou do ffmpeg), mas a conferência é a garantia final, inclusive para áudio feito por outro caminho.
6. **Fim da página inteiro** (desde 2026-11-28, §10): `node tools/conferir-narracao.mjs --partes N --idiomas pt --fim` confere de ouvido, no MP3 **final** (depois do gate), se a última palavra de cada página está lá. A conferência da gravação roda antes do gate e não pega um corte feito por ele. `CORTE?` com nome próprio (o Whisper escreve "Sherwood" para *Xervedo*) é falso alarme: confira de ouvido.
7. Quando **todas** as frases de uma parte estiverem gravadas numa voz, acrescente o número da parte em `partes` daquela voz em `dom-quixote/audio/vozes.js`. A partir daí ela aparece como opção no painel "Voz" do livro.

## 7. Ordem de produção e entregas
Uma entrega (commit + merge na `main` + uma linha nas Revisões de `docs/fila/PEDIDOS.md`) por item. **Antes do item 1**, entregue as amostras de 2 ou 3 narradoras e espere o humano escolher a voz de ouvido:
1. `narradora/amostra` + **Parte 1** completa na `narradora` + palavras-chave da Parte 1.
2. Partes 2, 3 e 4 na `narradora`, cada uma com suas palavras-chave.
3. `teatro`: roteiro + áudios, uma parte por vez (1 → 4), + `teatro/amostra`.

Tamanho esperado: ~20–40 KB por frase, ~6–8 MB por voz para os 4 livros. O tablet só baixa a voz escolhida, na primeira vez que ela toca.

---

## 8. Execução pelo Claude via API (`tools/gravar-narracao.mjs`)

### 8.1 Chave, rede e modelo
- **Como a chave chega: segredo de rede do ambiente.** O proxy injeta `x-goog-api-key` em toda requisição a `generativelanguage.googleapis.com`: o Claude nunca vê a chave e o script **não manda cabeçalho de autenticação**. `$GEMINI_API_KEY` vazio é o esperado (se existir, o script a usa no cabeçalho; nunca na URL, nunca impressa).
- **Node atrás do proxy**: o `fetch` do Node só usa o proxy com `NODE_USE_ENV_PROXY=1` (o `npm run gravar:narracao` já põe).
- **Acesso**: testado em 2026-10-24 e funcionando. **Não repita o teste** (regra 11): com autorização, rode direto a produção; um `403 "unregistered callers"` nela quer dizer que a chave não chegou.
- **Modelos de voz disponíveis** (2026-10-24): `gemini-3.8-flash-tts` (GA desde 2026-09, o mais expressivo: **é o da produção**), `gemini-3.8-flash-lite-tts` (mais barato, mesma API), `gemini-3.1-flash-tts-preview`, `gemini-2.5-pro-preview-tts` (sem plano gratuito), `gemini-2.5-flash-preview-tts`. Só os 3.8 têm voz desenhada (voice design) e a biblioteca estendida.
- **Vozes nativas pt-BR**: a biblioteca estendida tem **107 vozes brasileiras** (`pt-br-storyteller-9`, `pt-br-tutor-5`...), com idade, persona e timbre descritos. Elas soam mais brasileiras que as 30 vozes multilíngues (Sulafat, Kore...). Lista: `curl -sG ".../v1beta/voices" --data-urlencode language_code=pt-BR --data-urlencode page_size=100` (paginado por `page_token`).

### 8.2 Pedido de uma frase (API `interactions`, a dos modelos 3.8)
```http
POST https://generativelanguage.googleapis.com/v1beta/interactions
{
  "model": "gemini-3.8-flash-tts",
  "input": [{ "type": "user_input", "content": [{ "type": "text", "text": "<campo fala, literal>",
      "annotations": [{ "type": "speech_metadata", "style": "<estilo curto>" }] }] }],
  "response_format": { "type": "audio" },
  "generation_config": { "speech_config": [{ "voice": "pt-br-storyteller-9" }] }
}
```
- A resposta traz `steps[type=model_output].content[type=audio].data`: base64 de um **WAV** (PCM 16 bits, 24 kHz, mono, com cabeçalho). O `npm run build:audio` converte.
- **O `text` é lido literalmente.** Instruções e contexto **não** vão no texto (seriam lidos em voz alta): o jeito de falar vai em `speech_metadata.style`, **curto** (a documentação avisa que instruções longas, tipo "notas do diretor", fazem a voz derivar). Por isso a instrução longa da seção 2 virou o estilo curto que está em `tools/gravar-narracao.mjs`, e o "contexto das frases vizinhas" (seção 1) não se aplica: no lugar dele, use um estilo por cena quando precisar ("com suspense", "com ternura").
- Marcas no meio do texto, em inglês e entre `< >`: `<short pause>`, `<long pause>`, `<laugh>`, `<sigh>`. Palavra em CAIXA ALTA ganha ênfase (por isso o `fala` vem em minúsculas).
- **Teatro**: até 2 falantes por pedido: `speech_config: { mode: "conversational", speakers: [{ speaker: "NARRADORA", voice: ... }, { speaker: "SANCHO", voice: ... }] }` e um item de `content` por trecho, com `speaker` no `speech_metadata`. Voz desenhada/clonada não entra em diálogo: gera-se cada trecho separado e junta-se.

### 8.3 Robustez do script
- **Retomável**: pule a frase cujo `.mp3` já existe com o mesmo `hash` no `indice.json`. Assim o script pode ser rodado de novo depois de uma queda ou do fim da cota.
- **Cota e erros**: em `429`, respeite o `retryDelay` da resposta (ou espere com recuo exponencial). Se a cota **diária** acabar, salve o progresso e registre em `PEDIDOS.md` quando retomar. Em `5xx`, faça até 4 tentativas.
- **Implementado** em `tools/gravar-narracao.mjs` (`npm run gravar:narracao -- ...`): `--voz <pasta>` (as vozes ficam na tabela `VOZES` do script, com modelo e estilo), `--parte N`, `--paginas 0,1`, `--ids p2-s5,p2-s6`, `--amostra`, `--forcar`, `--sem-qa`, `--seco`. Ele já transcreve, converte para MP3 e atualiza o `indice.json` (com modelo, voz e estilo usados).
- **Liberar aos poucos no livro**: ponha a parte em `previa` da voz no `vozes.js`. A voz aparece no painel como "prévia" e as frases sem gravação usam a voz do aparelho. O humano ouve no próprio livro (GitHub Pages) e dá o retorno. **Toda voz ou entonação nova passa por essa escuta antes de seguir** (pedido do humano, 2026-10-24).

### 8.4 Custo e opções de modelo (pesquisado em 2026-10-24, página de preços do Gemini)
O áudio gerado custa por token: **25 tokens por segundo de fala**. O texto enviado é quase de graça. A Parte 1 inteira (8 páginas + 30 palavras-chave) teve ~17 mil tokens de áudio.

| Modelo / nível | US$ por milhão de tokens de áudio (até 31/12/2026) | A partir de 1/1/2027 | Parte 1 (~17 mil tokens) | Características |
| :--- | :--- | :--- | :--- | :--- |
| `gemini-3.8-flash-tts` Standard (**o atual**) | 9,00 | 18,00 | ~US$ 0,15 | GA em set/2026; o mais expressivo; biblioteca de 107 vozes pt-BR, voz por descrição e clonagem; resposta em segundos |
| `gemini-3.8-flash-tts` **Flex** | 4,50 | 9,00 | ~US$ 0,08 | **a mesma qualidade e as mesmas vozes**, metade do preço; resposta em minutos (meta de 1 a 15 min), "best-effort" (pode falhar sob carga e é preciso tentar de novo). Basta `service_tier: "flex"` no pedido (`--flex` no script; **ainda não testado**) |
| `gemini-3.8-flash-tts` Batch | 4,50 | 9,00 | ~US$ 0,08 | o mesmo desconto do Flex, mas assíncrono (até 24 h) e com outra API (`batchGenerateContent`): mais trabalho, sem vantagem sobre o Flex |
| `gemini-3.8-flash-lite-tts` Standard | 6,00 | 12,00 | ~US$ 0,10 | mesma API, vozes e recursos, feito para volume e agentes de voz; o Google recomenda o Flash para narração longa e máxima expressividade. As vozes B e C do primeiro teste saíram dele |
| `gemini-3.8-flash-lite-tts` Flex/Batch | 3,00 | 6,00 | ~US$ 0,05 | o mais barato de todos; qualidade a ouvir antes |
| `gemini-2.5-flash-preview-tts` | 10,00 (Batch 5,00) | — | ~US$ 0,17 | modelo antigo (prévia), só as 30 vozes multilíngues, sem biblioteca pt-BR |
| `gemini-3.1-flash-tts-preview`, `gemini-2.5-pro-preview-tts` | 20,00 (Batch 10,00) | — | ~US$ 0,34 | mais caros e antigos; sem biblioteca pt-BR |

- **Recomendação**: o **Flex do 3.8 Flash** corta o gasto pela metade sem mudar a voz nem o método. Só a espera aumenta, o que não importa para gravação. Antes de virar o padrão, precisa da aprovação do humano e de um primeiro uso numa produção autorizada (atenção: o `fetch` do Node desiste de esperar o cabeçalho em 300 s; se o Flex demorar mais, aumentar esse limite). Trocar de modelo (Lite) mudaria a voz: só com escuta do humano.
- **Os preços dobram em 1/1/2027**: produzir as Partes 2 a 4 ainda em 2026 sai mais barato.
- Com o plano gratuito eram só 10 pedidos por dia por modelo de voz, o que inviabiliza a produção. O plano pago está ativo desde 2026-10-24 (os textos enviados no pago não são usados pelo Google para treinar).

### 8.5 Página inteira (`--pagina-inteira`, o padrão)
- **Blocos**: a API aceita no máximo 2 vozes por pedido. Cada bloco tem a narradora + no máximo 1 personagem, e um bloco novo começa quando entra um segundo personagem (ex.: Parte 1, `p7`: [narradora + Quixote] [narradora + Sancho]). Só narradora: um texto com os parágrafos separados por linha em branco. Com personagem: um item de `content` por fala, cada um com `speaker` e o estilo daquela voz em `speech_metadata`, e `speech_config.speakers` com as duas vozes (**sem** `mode`: a API recusa esse campo). Os blocos são juntados com 0,3 s de pausa e viram um só `parte-N/pN.mp3`.
- **Marcação a posteriori**: o Whisper local devolve o tempo de cada palavra; as palavras esperadas são alinhadas às ouvidas (distância de edição) e cada frase começa no meio da pausa entre a última palavra da anterior e a primeira dela. Isso evita o erro do método antigo, só por pausas (que ainda é a reserva com `--qa api`/`--sem-qa`): cortar na pausa de dentro do título ("Capítulo 2. O Novo Nome. ‖ A Armadura…").
- **QA**: o texto ouvido em cada frase é comparado com o `fala`. Isso confere o texto **e** a marcação.
- **Gravação avulsa numa página já gravada** (`--ids pN-s0,pN-s1 --pagina-inteira`): sai em `parte-N/avulsas/`; depois, emenda-se com `ffmpeg -ss <corte> -i pN.mp3 -c copy` + `ffmpeg -f concat -c copy` (sem recodificar), e as marcas e o `hash` do `paginas.json` são atualizados. Foi assim que a página `p2` ganhou o título e a fala de Dom Quixote.
- **Conferência local**: `pip install faster-whisper` (uma vez por ambiente; o contêiner é efêmero) e o ffmpeg. O modelo `large-v3-turbo` (~800 MB) baixa do Hugging Face na primeira vez e leva ~20 s para carregar; depois cada página sai em segundos.
- **Saída**: `parte-N/paginas.json` = `{ "p2": { "arquivo": "p2.mp3", "hash", "frases": [{ "id", "ini", "fim" }] } }`, com os tempos em segundos. O `hash` junta os hashes das frases: mudou uma frase, regrava a página.
- **No livro**: se a página está em `paginas.json`, "Ouvir Página" toca o MP3 inteiro e destaca a frase pelo `currentTime` (funciona no 🐢, que só muda o `playbackRate`). Página sem gravação inteira: frase por frase, como antes.
- **Falas de personagem**: a página inteira com a narradora + 1 personagem cabe num pedido só no modo `conversational` (2 falantes). Com 2 ou mais personagens na página, divide-se a página em blocos. Decidir com o humano quando o elenco estiver escolhido.

### 8.7 Modo lote (`--lote`, Batch API) — testado em 2026-11-23
- **Por que existe**: a API aceita só 2 vozes por pedido, e o teatro de vozes corta a página a cada troca de personagem. Uma parte traduzida dava ~65 pedidos de ~300 letras, e o limite de **100 pedidos por dia** fazia a fila das traduções levar ~10 dias. O modo lote (`batchGenerateContent`) custa o mesmo que o Flex (metade do Standard) e **não conta no limite diário**: o teste foi aceito com a cota do dia já esgotada.
- **Formato** (o `generateContent` do `gemini-3.8-flash-tts`; conferido em 2026-11-23): cada trecho do texto é uma `part` com `speechMetadata: { speaker, style }`, e as vozes vão em `generationConfig.speechConfig.multiSpeakerVoiceConfig.speakerVoiceConfigs[{ speaker, voiceConfig: { prebuiltVoiceConfig: { voiceName } } }]`; com uma voz, `speechConfig.voiceConfig` e `speechMetadata: { style }`. Escrever "NARRADORA: ..." no texto, sem `speechMetadata`, dá 400 ("must specify speech_metadata.speaker for each text part"). `systemInstruction` não é aceito. A resposta traz um WAV com cabeçalho (RIFF).
- **Como usar**: `AUTORIZADO=1 bash tools/gravar-lote.sh <os mesmos argumentos de sempre>`, por exemplo `--voz narracao --idioma en --parte 6 --pagina-inteira` ou `--voz palavras --idioma fr --parte 5,6`. Cada rodada faz quatro coisas:
  1. lê o que já voltou dos lotes, em `.cache-narracao/lote/<chave>.wav`;
  2. monta as páginas, com a conferência pelo Whisper e as marcas de tempo;
  3. junta num lote novo o que falta, inclusive os reparos de frases com defeito;
  4. espera o lote, que leva alguns minutos, e sai com o código 76.

  O `.sh` repete o comando até não sobrar pedido, no máximo 6 rodadas. Se o processo cair, o lote em andamento fica em `.cache-narracao/lote/pendente-<hash do comando>.json` (um por comando: dá para rodar um idioma em cada processo ao mesmo tempo) e é retomado na rodada seguinte.
- **Diferença do modo direto**: uma 2ª tentativa idêntica de um bloco ilegível devolve o mesmo áudio (a chave é o próprio pedido); os reparos cirúrgicos funcionam normalmente, porque são pedidos diferentes.
- **Quando o reparo é o próprio bloco** (2026-11-23, Parte 5 em inglês, `p6`): o bloco `p5-s26…p6-s9` voltou só com a 1ª frase (a voz parou), e o reparo das 10 frases faltantes, com a frase anterior de contexto, era o mesmo pedido do bloco inteiro: o lote devolveu o mesmo áudio e a página foi salva sem as 10 frases. Agora o script **não salva uma página com mais de 25 letras sem áudio** (marca com menos de 0,15 s) e avisa. Para pedir de novo: ache o bloco em `.cache-narracao/<chave>.json` (as `marcas` com `ini` = `fim`), apague o `.json` e o `.pcm` dele e o WAV do lote que deu origem (`.cache-narracao/lote/<chave>.wav`, o de mesma duração; confira com o Whisper), tire a página do `paginas.json` e rode o lote de novo. Interjeições curtas coladas na frase vizinha ("¡A... a..." antes de "¡ACHÍS!") não contam.
- **Teto de gasto do projeto (AI Studio)**: em 2026-11-23 o lote passou a voltar `429 RESOURCE_EXHAUSTED: Your project has exceeded its monthly spending cap` nas duas chaves, com ~US$ 4,80 de gasto estimado no mês nos nossos `gastos.csv` (o Google mede o gasto real do projeto, que pode incluir outros usos da mesma chave). Não é a cota diária: não adianta esperar as 07:00 UTC. Só o humano sobe o teto em ai.studio/spend (ou espera o mês virar); depois, o mesmo comando continua do cache.
- **Vários comandos ao mesmo tempo** (um idioma por processo): cada comando tem o seu `pendente-<hash>.json`, e o `gastos.csv` recebe a linha por acréscimo; rodar 6 processos com o Whisper deixa a CPU de 4 núcleos em ~20 de carga (~3 min por página), mas termina.

### 8.6 Controle de qualidade
- **Sempre local** (regra 11): o Whisper transcreve e o script compara palavra por palavra (sem acento, pontuação nem caixa; nomes quase iguais, palavras juntas ou separadas e números em algarismos contam como certos).
- **Falso alarme conhecido**: o modelo de transcrição tende a "corrigir" nomes famosos (ex.: "Quijano" para "Quixano"). Na dúvida, só o ouvido do humano decide.
- **Pedir a um modelo para avaliar sotaque ou naturalidade não funciona** (no primeiro teste, deu 10/10 para todas as vozes) e é proibido pela regra 11. A escolha de voz e entonação é sempre de ouvido, pelo humano.
- O Claude **não escuta**: entonação e naturalidade são julgadas pelo humano. Registre em `docs/narracao/qa-parte-N.md` o que precisou de regravação ou merece ser ouvido.

---

## 9. Situação em 2026-10-24 (manhã)
**As quatro partes de Dom Quixote estão gravadas** (`partes: [1, 2, 3, 4]` no `vozes.js`): páginas inteiras com títulos, vozes dos personagens e todas as palavras-chave. QA em `docs/narracao/qa-parte-N.md`. Gasto da produção das Partes 2–4: ~US$ 0,42 (Flex), incluindo ~US$ 0,13 perdidos na madrugada antes do cache de blocos.

---

## 10. O fim da página cortado pelo gate (2026-11-28, Issues #75, #76 e #79)
**O que o autor ouviu** (Robin Hood, Parte 1): a narração terminava a página sem as últimas palavras ("…a vida ia virar de cabeça ~~para baixo~~", "…ajudar Mestre ~~Tomé~~", "…atravessaram a ponte ~~juntos~~").

**Causa** (não era o player, nem o TTS): o passo 1 do `tools/audio_gate.py` (rajada de fim de arquivo, criado em 2026-10-26) tomava **qualquer** energia nos últimos 250 ms como rajada e zerava tudo a partir do **primeiro** quadro quieto da janela de 800 ms. Como o `otimizar-audio.mjs` e o `pecaDaPagina` deixam só 80 ms depois da última palavra, a própria última palavra caía nesses 250 ms: o "corte da rajada" começava na micro-pausa entre duas palavras e levava o fim da frase (no arquivo, aparece como fala alta seguida de ~0,4 a 0,8 s de zeros digitais). A conferência pelo Whisper da gravação roda **bloco a bloco, antes do gate**, por isso dizia que estava tudo certo.

**Correção**: o passo 1 agora só corta se o trecho final tiver **cara de ruído** (planura espectral > 0,06; a fala tem < 0,03), vier **logo depois** de uma pausa de verdade (≥ 40 ms quietos colados na rajada, procurados de trás para a frente) e **não houver fala** no trecho zerado. Na dúvida, não corta. Teste de regressão sem API: `npm run testar:audio` (`tools/testar-audio-gate.py`, que reproduz o bug na versão antiga). Conferência do acervo: `npm run conferir:fim` ou `node tools/conferir-narracao.mjs --fim` (`tools/conferir-fim.py`, Whisper local; `CV_WHISPER_MODELO=small` numa máquina sem GPU).

**Para não voltar**: (1) nenhum passo de limpeza de áudio pode zerar um trecho sem confirmar que **não é fala** (planura baixa = fala); (2) toda conferência de qualidade tem de rodar também no **arquivo final**, depois de todos os filtros; (3) `npm run testar:audio` antes de mexer no `audio_gate.py`.

**O áudio já cortado não volta sozinho**: o gate zerou as amostras. Há dois caminhos:
- **Sem custo, na máquina que gravou** (onde está o `.cache-narracao/`, com os blocos pagos **antes** do gate): traga a `main` e remonte a parte inteira do cache, sem nenhum pedido novo, por exemplo
  `npm run gravar:narracao -- --livro robin-hood --voz narracao --parte 1 --pagina-inteira --remontar --so-cache`
  (e `--idioma en|es|fr` nas traduções). Remonte a **parte inteira** (sem `--paginas`), para os blocos saírem iguais aos da gravação (a chave do cache depende da divisão em blocos); se faltar algum bloco no cache, o `--so-cache` avisa e não chama a API. Depois: `node tools/conferir-narracao.mjs --livro <livro> --partes N --idiomas <idioma> --fim`.
- **Pela API paga** (só com autorização do humano no prompt inicial, §2.7 do AGENTS.md): regravar as páginas afetadas.

Lista das páginas afetadas na varredura de 2026-11-28: `docs/narracao/fim-cortado-2026-11-28.md`.


---

## 11. A narradora que virou personagem (2026-11-28, Issue #80, item 3)
**O que o autor ouviu** (Robin Hood, Parte 2, pág. 5, Cap. 16): quase toda a página saiu na voz de **Robin**, e não na da narradora.

**Causa** (no roteiro, não no player): o roteiro dava a Robin só o `"Aaa… aaa…"` (`p5-s9`, uma interjeição de 2 palavras). O `blocosDe` (`tools/gravar-narracao.mjs`) junta narradora + **um** personagem num pedido de até ~3.500 letras, atravessando páginas; com um personagem "quase mudo" num bloco longo de narradora, o TTS de duas vozes se confundiu e leu boa parte do bloco com a voz do personagem. O Whisper confere as **palavras**, não a **voz**, e não pegou.

**Regra (vale para todo roteiro, qualquer livro e idioma)**:
1. **Interjeição, onomatopeia ou som curto de personagem** (espirro, tosse, "Aaa…", "Hum!", "Atchinf!") **não vira fala de personagem** no roteiro: fica com a NARRADORA. Melhor ainda, escreva no texto como narração ("Aaa… aaa… lá vinha um espirro!"), sem travessão.
2. Só entra no roteiro como personagem a fala de **pelo menos uma frase de verdade** (com sentido próprio, ex.: "Daquela distância, é impossível fazer melhor!").
3. Se um personagem precisar mesmo de uma fala curtinha, **isole o bloco**: grave a página com `--max-letras` menor (ou a frase avulsa), para o personagem não dividir um bloco longo com a narradora.
4. Na escuta (fase 6), confira de ouvido **as páginas com falas curtas de personagem** (a lista sai do roteiro: trechos de personagem com menos de ~4 palavras). Hoje, em Robin Hood P2: `p7-s11` ("Cof, cof, cof!", Xerife) e `p12-s4` ("Atchinf!", guarda da torre). Na regravação da P2, passe as duas para a narradora.

**Robin Hood P2 (2026-11-28)**: o texto da pág. 5 mudou (empate) e a pág. 6 é nova (o desempate); as duas saíram do `paginas.json` e leem na voz do aparelho até a regravação (com autorização). O roteiro novo já segue a regra (pág. 5 sem personagem; pág. 6 com o Xerife e o Grilo em frases inteiras). As págs. 7 a 14 (antigas 6 a 13) continuam gravadas, renomeadas, mas o título falado ainda diz o número **antigo** do capítulo ("Capítulo 17" na pág. 7, que agora é o 18); por isso, e pelos fins cortados do §10, **a Parte 2 inteira precisa ser regravada** quando o humano autorizar.

---

## 12. Minutagem palavra a palavra para as animações (2026-11-29, pedido do humano)
**Pedido**: ao conferir a narração com o Whisper, registrar também a minutagem das falas, porque ela serve para sincronizar as animações.

**Como**: depois de gravar (e de todos os filtros), rode `python3 tools/minutagem.py --livro <livro> --parte N` (`--paginas 5,6`, `--idioma en`). O script transcreve o **MP3 final** de cada página com o Whisper local (de graça), alinha as palavras ouvidas com as do texto (`fala` do `frases-*.json`) e grava `<livro>/audio/narracao<-idioma>/parte-N/minutagem.json`: por página, `duracao`, `ouvidas` (fração das palavras do texto reconhecidas), `fimOuvido` (as 3 últimas palavras foram ouvidas: a conferência do fim cortado, §10) e, por frase, `ini`/`fim` (as mesmas marcas do `paginas.json`) e `palavras: [[palavra, ini, fim], ...]`. Palavra não ouvida ganha tempo interpolado entre as vizinhas. Páginas com menos de 90% ouvidas ou com o fim não ouvido saem na lista "páginas para ouvir".

**Para o livro usar**: ponha o número da parte em `minutagem: [...]` na voz do `<livro>/audio/vozes.js` (o motor só busca a minutagem das partes listadas ali; `AGENTS.md` §2.2.1). Com ela, `narracaoAcoes`/`narracaoEtapas` disparam no tempo exato da palavra e as ações recebem `ctx.tempoAte`.

**Uso nas animações**: o tempo de uma palavra dentro do `pN.mp3` diz exatamente quando a voz chega a ela (o "ZUP!" e o "TUC!" da flecha, o "PUF!" da farinha). O `paginas.json` continua sendo o que o livro toca; a minutagem é o mapa fino para calibrar as ações e as durações.

---

## 13. Conferência do inglês sem o Whisper (`tools/alinhar.py`, 2026-12-22)
**Quando usar**: no ambiente de nuvem do Claude, o modelo do Whisper não baixa (o Hugging Face está fora da rede permitida). A narração inglesa do Livro 1 de Robin Hood saiu com `--sem-qa`: as marcas foram calculadas pelas pausas, e o resultado foi pior do que parecia (53 das 227 frases com a marca a mais de 0,4 s do lugar, algumas a mais de 3 s, e três títulos de capítulo cortados entre duas páginas, com o começo no fim do MP3 anterior). **Não use mais `--sem-qa` para páginas**: o corte entre páginas também sai das pausas.

**Como funciona**: o `pocketsphinx` (`pip install pocketsphinx numpy`) traz o modelo acústico inglês dentro do pacote. Ele recebe o áudio **e** o texto e diz quando cada palavra foi dita; palavra ou frase que a voz pulou sai como "não ouvida". Pronúncia de nome ou som que o dicionário não tem: `<livro>/audio/narracao-en/pronuncias.json` (fonemas ARPAbet; o script lista as que faltam em "sem pronúncia").

**Uso** (só inglês):
- na gravação: `AUTORIZADO=1 bash tools/gravar-lote.sh --livro robin-hood --idioma en --voz narracao --parte N --pagina-inteira --max-letras 1200 --alinhador sphinx` (cortes de página, marcas e reparo de frase pulada, como com o Whisper). Palavras-chave e falas das atividades: `--agrupar 1 --sem-qa` (um item por pedido, sem corte a errar; em lote custa o mesmo);
- no arquivo final: `python3 tools/alinhar.py --livro robin-hood --parte N --marcas --minutagem` confere palavra por palavra, refaz as marcas do `paginas.json`, grava o `minutagem.json` (§12) e compara o timbre de cada trecho com o da narradora (o problema do §11). `--curtas` confere as palavras-chave e as falas;
- **personagem na voz da narradora** (§11): `python3 tools/alinhar.py --livro robin-hood --parte 1,2,3 --vozes` compara o timbre de cada fala com o das outras falas do mesmo personagem. O que aparecer se refaz sem regravar o bloco: `... --parte 4 --paginas 5 --remontar --refazer p5-s3` com os mesmos argumentos da gravação e o cache ainda na máquina (pede só a frase, com a anterior de contexto, e emenda). Nos Livros 2 a 6, achou 5 falas nessa situação, quase todas de uma frase só num bloco longo de narradora; refeitas, passaram na conferência.

**Limites, para não prometer demais**: ele pega bem a voz que **parou ou pulou** um trecho (a falha mais comum do lote) e o corte no lugar errado; **não** garante que a voz disse exatamente a palavra do texto. Num teste com palavras trocadas de propósito, percebeu cerca de 4 em 10; em palavra solta, quase nenhuma. Pronúncia, entonação e troca de palavra continuam sendo de ouvido. Se o Whisper estiver disponível, ele é melhor para isso.

**Consertar página já gravada sem regravar**: quando o título ficou no MP3 da página anterior, dá para mover o trecho entre os dois arquivos (foi o que se fez no Livro 1: `p3`→`p4`, `p5`→`p6`, `p8`→`p9`) e rodar o `--marcas` de novo.
