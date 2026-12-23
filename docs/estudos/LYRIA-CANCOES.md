# Estudo: canções do enredo com o Lyria (Robin Hood, a partir da Parte 4)

> ✅ **Situação em 2026-12-23**: o método foi usado de verdade. As canções das Partes 4 a 6 de *Robin Hood* estão gravadas em português e em inglês; as lições de uso estão no fim deste arquivo e valem mais que as suposições da pesquisa.

> Pesquisa feita pelo Claude em 2026-11-30, a pedido do humano, **só na documentação pública do Google**: a API não foi chamada, porque é paga e precisa de autorização (`AGENTS.md` §2.7). **Nada foi testado ainda.** Os pontos marcados com ⚠️ precisam ser conferidos num teste antes de virar decisão. Fontes no fim.
>
> Por que existe: o plano da obra decidiu que, a partir da estreia do menestrel **Cauã** (Parte 4; até 2026-12-01 chamado *Alan do Vale*), a obra terá **poesias e cantigas rimadas musicadas no Gemini Lyria** e tocadas offline na página ([`../PLANO-ROBIN-HOOD.md`](../PLANO-ROBIN-HOOD.md) §4).

## 0. Resumo

1. **Dá para musicar os poemas do enredo com a letra exata**, pelo app (gemini.google.com) ou pela API, a **US$ 0,08 por canção** na API.
2. **O Lyria não permite escolher nem fixar a voz do cantor**: não há lista de vozes, clonagem nem voz de referência. Só se descreve a voz em palavras, e ela muda de uma geração para outra.
3. Por isso **não dá para garantir que Cauã cante com a mesma voz com que fala** na narração (que é uma voz fixa da API de voz do Gemini). Há três saídas (§4); a recomendada é **aproximar e fixar a descrição**.
4. **Estilo, instrumentos, andamento, tom e estrutura se controlam bem pelo prompt.** Não há prompt negativo, edição de uma faixa já gerada nem semente para repetir um resultado.
5. Próximo passo sugerido: **uma canção de teste** (4 a 6 tomadas, ~US$ 0,50, com autorização) para ouvir o sotaque, a fidelidade à letra e a voz.

## 1. Como funciona

### 1.1 No app (gemini.google.com)
- **Ferramentas → Criar música** (no app do celular, o mesmo caminho). Descreve-se a música; dá para **anexar imagens ou vídeo** como contexto. Áudio de referência não aparece na ajuda.
- Menus opcionais: **com voz ou instrumental**, **gênero** e **duração**: curta (~1 min) ou completa (~2–3 min). **A completa exige trocar o modelo para "Pro"**, que saiu primeiro para quem assina.
- Download em **MP3** (ou MP4 com capa gerada). Toda faixa leva marca d'água de IA (SynthID).
- Exige 18 anos ou mais e histórico ligado. Há limite diário, sem número publicado.
- ⚠️ **A ajuda oficial não diz se aceita letra pronta colada** (guias de terceiros dizem que sim, com as mesmas marcas de seção da API, §2). Também não fala em editar, estender nem refazer só um trecho.
- ⚠️ **Direitos de uso** das faixas do app: a ajuda não trata. A obra é CC BY e sem fins comerciais; convém conferir os termos antes de publicar.

### 1.2 Pela API
Endpoint `POST https://generativelanguage.googleapis.com/v1beta/interactions` (no SDK Python: `client.interactions.create(model=…, input=…)`). O áudio vem em base64 (`output_audio.data`) e a letra/estrutura em texto (`output_text`).

| Modelo | Uso | Duração | Saída | Preço (pago) |
| :--- | :--- | :--- | :--- | :--- |
| `lyria-3-clip-preview` | trechos, vinhetas, loops | sempre 30 s | MP3 | US$ 0,04 por faixa |
| `lyria-3.5` | canção inteira (estrofes, refrão, ponte) | "alguns minutos", definida no prompt | MP3 (WAV possível) | US$ 0,08 por faixa |
| `lyria-3-pro-preview` (anterior) | canção inteira | até 184 s | MP3 192 kbps | US$ 0,08 por faixa |

- Tudo em **44,1 kHz, estéreo**. Aceita **até 10 imagens** junto com o texto (a gravura da cena ou a ficha do personagem servem de contexto de clima).
- **Sem cota gratuita.** ⚠️ Nenhuma página diz que o **Batch** vale para música. Limite no Google Cloud: 10 pedidos por minuto.
- **Confirmação na API (2026-12-05)**: listagem `GET /v1beta/models` confirma os três modelos ativos — `lyria-3.5` (mais recente para canções completas, até ~3 min, US$ 0,08/faixa), `lyria-3-pro-preview` (anterior, US$ 0,08/faixa) e `lyria-3-clip-preview` (clipes de 30 s, US$ 0,04/faixa), além do `lyria-realtime-exp`. O endpoint documentado na Gemini API é `POST /v1beta/interactions` (`model`, `input`, `store: false`), retornando áudio MP3 em base64 e texto/letra estruturada.
- **Lyria RealTime** (`lyria-realtime-exp`, experimental): música gerada ao vivo por WebSocket, **só instrumental**, com controle fino (andamento de 60 a 200 BPM, escala, densidade, brilho, tirar baixo ou bateria). Serve para **trilha de fundo**, não para canção com letra.

## 2. Como musicar os poemas do enredo

1. **O poema nasce no caderno da parte** (Fase 1) e passa pela revisão do autor como qualquer texto. Rimas e refrão pensados para a alfabetização ([`../ALFABETIZACAO-RECOMENDACOES.md`](../ALFABETIZACAO-RECOMENDACOES.md)).
2. **A letra vai no prompt sob o cabeçalho `Lyrics:`**, com as seções marcadas: `[Intro]`, `[Verse 1]`, `[Chorus]`, `[Bridge]`, `[Outro]`. Entre parênteses, vocais de apoio. Dá para marcar tempos: `[0:00 - 0:10] Intro: …`, ou "o refrão entra aos 22 s".
3. **Língua**: o português está entre as 8 línguas cantadas. ⚠️ A documentação não distingue português do Brasil de Portugal: **ouvir o sotaque no teste** e, se preciso, pedir no prompt "Brazilian Portuguese".
4. **Pedir a letra literal** ("sing the lyrics exactly as written, do not add, repeat or change words") e **conferir com o Whisper** (`tools/transcrever.py`), porque o modelo pode trocar ou repetir palavras. ⚠️ O Whisper erra mais em canto do que em fala: a conferência final é de ouvido.
5. **Canções curtas** (45–60 s) com refrão repetido: cabem na atenção de 5–8 anos e treinam a consciência fonológica.
6. **Gerar 3 a 4 tomadas por canção e escolher**. Custo pela API: 4 canções × 4 tomadas ≈ **US$ 1,30**. Pelo app, o humano gera e entrega os MP3, sem gasto além da assinatura.
7. **Na página**: MP3 em `robin-hood/audio/cancoes/` (a criar), letra no texto com as rimas em destaque. ⚠️ Se der, minutagem palavra a palavra (`tools/minutagem.py`) para acender a letra junto com o canto; em canto isso precisa ser testado.
8. **A canção progressiva (decisão do humano, 2026-12-01; [plano §4.1](../PLANO-ROBIN-HOOD.md))**: **uma só faixa** que começa em **voz e alaúde** e depois **repete a canção com coro e muitos instrumentos**, entrando aos poucos. Os trechos da mesma gravação são **recortados e reaproveitados**: o solo na Parte 4 (Cauã nas feiras) e o crescendo na Parte 5 (aldeia por aldeia, com a animação dos vilarejos presa aos tempos da faixa). Como o Lyria não edita faixa pronta nem repete a melodia entre gerações, é o jeito de a criança reconhecer **a mesma canção** nas duas partes. Pede a duração **completa** (~2–3 min, modelo Pro) e a estrutura com tempos no prompt, por exemplo `[0:00 - 0:45] Verse + Chorus: solo male voice and lute only` · `[0:45 - 1:30] same melody, recorder and frame drum join, a few village voices` · `[1:30 - 2:30] same melody, full village choir, fiddles, drums, bells`. ⚠️ Testar se a melodia se mantém igual na repetição e se cada instrumento entra onde foi pedido.
   > **Atualização (2026-12-05)**: a canção progressiva virou o **hino *Esperançar***, ouvido **só no Cap. 59 da P4** (a capela → instrumentos → grande coro) e cantado pelo povo na P5 com **a mesma gravação**. O trecho "voz e alaúde nas feiras" deixou de existir; as feiras da P4 têm duas canções-bônus curtas próprias. Mapa: [caderno da P4](../cadernos/robin-hood-parte-4.md) §1.2.
9. **Mais de uma canção na obra** (decisão do humano, 2026-12-01): as outras podem ser curtas (item 5).

## 3. Controle de estilo e instrumentos

**O que obedece bem** (guia de prompts):
- **Gênero primeiro**, com época e mistura ("folk medieval acústico").
- **Instrumentos nomeados** um a um (violão, alaúde, flauta, pandeiro…).
- **Andamento** ("slow tempo around 72 BPM") e **tom** ("in G major").
- **Clima** (Bright, Whimsical, Relaxed, Triumphant…).
- **Tipo de voz** (Male Tenor, Male Baritone…, mais o timbre em palavras).
- **Estrutura** em seções e tempos. No Google Cloud, o Pro lista ainda **duração, BPM e intensidade**.

**Limites**:
- **Sem prompt negativo** ("sem bateria" pode ser ignorado: descreva só o que quer).
- Sem edição de faixa pronta.
- Sem semente: o mesmo prompt dá resultados diferentes.
- Pedir para imitar artistas reais é tratado como "inspiração ampla" ou bloqueado.

**Proposta: um prompt-base sonoro fixo de Cauã**, reaproveitado palavra por palavra em todas as canções. Muda só a letra e, quando a cena pedir, o clima. Rascunho (em inglês, que é como o guia descreve os termos):

> Acoustic medieval folk song for children, sung in Brazilian Portuguese. Male tenor, warm and gentle, young adult, clear diction, storyteller feel. Nylon-string guitar and lute, wooden recorder, frame drum. Relaxed, whimsical, bright. Around 90 BPM, in G major. About 50 seconds. Sing the lyrics exactly as written, do not add, repeat or change words.

⚠️ Instrumentos ligados à identidade indígena de Cauã (flauta de bambu, maracá…) passam pelo `@diversidade-compliance` antes, pela regra de zero estereótipo do plano.

## 4. A voz de Cauã cantando e falando

- **Cantando (Lyria)**: só descrição em palavras; a voz varia entre gerações; filtro contra imitação de vozes reais.
- **Falando (narração)**: voz fixa do catálogo da API de voz do Gemini (`gemini-3.8-flash-tts`, ver [`../narracao/VOZES-PT-BR.md`](../narracao/VOZES-PT-BR.md)), igual em todas as falas. ⚠️ Nada na documentação indica que ela saiba cantar.

Três saídas:
- **a) Aproximar (recomendada).** Escolher primeiro a voz falada de Cauã no catálogo. Depois, descrever esse timbre no prompt-base (§3), gerar tomadas e ficar com a cantada mais parecida. A descrição vencedora vira fixa. Em desenho animado o personagem costuma cantar com outra voz, e a criança aceita bem.
- **b) Voz idêntica.** Cauã **declama** o poema, no ritmo, com a voz da narração, sobre uma **base instrumental** do Lyria ("Instrumental only, no vocals"), juntadas com `ffmpeg`. Voz garantida, menos musical.
- **c) Misto.** Refrão cantado pelo Lyria e estrofes faladas por Cauã sobre a mesma base. Exige acertar os tempos da mixagem.

## 5. Para decidir com o humano

1. Fazer pelo **app** (o humano gera e manda os MP3) ou pela **API** (o agente gera, com autorização e o gasto em `docs/narracao/gastos.csv`)?
2. Qual das saídas da voz (§4)?
3. Autorizar **uma canção de teste** (4 a 6 tomadas, ~US$ 0,50) antes de a Parte 4 ser escrita, para ouvir sotaque, fidelidade à letra e voz? Agora com prioridade para **testar a canção progressiva** (§2, item 8).

## Fontes
- Google AI for Developers: [geração de música](https://ai.google.dev/gemini-api/docs/interactions/music-generation) · [guia de prompts do Lyria](https://ai.google.dev/gemini-api/docs/lyria-prompt-guide) · [Lyria RealTime](https://ai.google.dev/gemini-api/docs/realtime-music-generation) · [preços](https://ai.google.dev/gemini-api/docs/pricing) · [voz da narração (TTS)](https://ai.google.dev/gemini-api/docs/speech-generation)
- Google Cloud: [Lyria 3](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/lyria/lyria-3)
- Ajuda do app Gemini: [criar música](https://support.google.com/gemini/answer/16901237) · Blog do Google: [Lyria 3 Pro](https://blog.google/innovation-and-ai/technology/ai/lyria-3-pro/)
- Terceiros (letra colada no app): [Tech Nerdiness](https://www.technerdiness.com/gemini/how-to-generate-song-google-gemini/)

---

## 6. Lições Aprendidas (Piloto Bônus 1, 2026-12-05)

Teste piloto autorizado com 4 tomadas de *A Canção do Bando Verde* (`lyria-3.5`, `robin-hood/audio/cancoes/audicao-bonus-1/index.html`, script `tools/lyria/gerar-cancao.mjs`):

1. **Formato exato da resposta REST (`/v1beta/interactions`)**: o endpoint retorna `steps` (e não apenas `outputs` no nível raiz), com o áudio MP3 em base64 (44,1 kHz, estéreo, 192 kbps) e a letra com minutagem (`[[A0]]`, `[[B1]]`, `[4.4:] ...`) em texto. O extrator do `gerar-cancao.mjs` varre `outputs`, `steps` e `candidates`.
2. **Fidelidade à letra em português do Brasil**: com o bloco positivo de Cauã + `Sing the Brazilian Portuguese lyrics exactly as written, with clear syllable articulation for children` + marcas `[0:00 - 0:04] [Intro]`, `[Verse N]`, `[Chorus]`, todas as 4 tomadas cantaram **todos os 20 versos sem pular nem inventar frases** (tempo de API ~26–34 s por faixa; US$ 0,08 cada).
3. **Duração controlada pelos timestamps**: pedindo `~70 seconds long` com seções marcadas até `[1:05 - 1:09] [Outro]`, as tomadas vieram entre **69,59 s e 75,13 s**, muito próximas do alvo (1 min 09 s).
4. **Nomes próprios no coro (ex.: *Xervedo*)**: o Whisper local (`large-v3-turbo`) às vezes funde ou troca palavras inventadas quando cantadas com coro/palmas (`em Xervedo` → `enxervedo` / `enche o medo`), mesmo quando o canto está correto. A conferência final continua sendo de ouvido na página de audição.
5. **Próximos passos para a Bônus 2 (*A Flecha de Ouro*) e o Hino *Esperançar***:
   - Na **Bônus 2** (6/8, 116 BPM, com *turnaround* de alaúde solo em `[0:32 - 0:34]`): manter exatamente a mesma estrutura de timestamps por seção e destacar o *turnaround* instrumental com uma marca própria `[0:32 - 0:34] [Interlude] (Solo acoustic lute turnaround, no vocals — ops, usar só positivo: "Solo acoustic lute instrumental turnaround")` para facilitar o corte limpo com `ffmpeg` nos Caps. 53–54.
   - No **Hino *Esperançar*** (~2 min 54 s, 96 BPM): usar `lyria-3.5` com timestamps contínuos para cada entrada de instrumento e deixar explícita a ponte de corte em `[1:32 - 1:34]` (acorde sustentado em Dó Maior) + `[1:34 - 1:36]` (4 batidas firmes de tambores graves), conferindo o ponto exato de corte na minutagem retornada e no ouvido.

---

## 7. Lições Aprendidas — Bônus 2 (2026-12-05) e Recomendações para *Esperançar*

Rodada da Bônus 2 (*A Flecha de Ouro*, 4 tomadas em `lyria-3.5`, `robin-hood/audio/cancoes/audicao-bonus-2/index.html`, US$ 0,32):

1. **Sinal automático de qualidade no `outputText` do Lyria**: nas tomadas limpas (1, 2 e 4), o `outputText` devolveu timestamps individuais por verso (`[15.0:]`, `[18.0:]`…) e as marcas de seção em ordem exata (`[[A0]]` → `[[B1]]` → `[[C2]]` → `[[D3]]` → `[[B4]]` → `[[C5]]` → `[[E6]]`). Na Tomada 3, o `outputText` colapsou os timestamps da estrofe/refrão e deslocou `[[E6]]` antes do fim — e o Whisper confirmou tropeço na letra do Refrão 2. **Regra prática**: inspecionar o `outputText` logo após gerar; se colapsar timestamps ou deslocar blocos, já descartar/refazer sem perder tempo.
2. **Obediência a compasso `6/8`, andamento `116 BPM` e duração**: todas as 4 tomadas ficaram entre **69,85 s e 70,64 s** (alvo: ~68 s), mantendo o balanço saltitante do 6/8.
3. **Turnarounds instrumentais para corte limpo (`[Interlude]`)**: a marca `[0:32 - 0:34] [Interlude]` com descrição 100% positiva (`Clean solo acoustic lute turnaround in D major, bright instrumental cadence`) criou consistentemente o bloco `[[D3]]` entre o Refrão 1 (`15,0–32,0 s`) e a Estrofe 2 (`34,0–34,5 s`) nas 4 tomadas. Isso valida o uso de `[Bridge]` / `[Interlude]` com janela de 2–4 s para o ponto de corte de *Esperançar* (`[1:32 - 1:36]`).
4. **Onomatopeias e vocalises (`lê, lê, lê`, `Lá, lá, lá`, `Puf!`)**: os vocalises cantados (`lê, lê, lê`, `Lá, lá, lá`) saíram nítidos e fiéis. Já onomatopeias curtas coladas logo após um turnaround (`Puf!`) podem sair muito suaves (o Whisper captou `Pufes` na T1, `Por` na T4 e omitiu na T2). Em *Esperançar*, evitar abrir uma estrofe logo após uma ponte com palavra monossilábica explosiva.
5. **Consistência da voz de Cauã entre faixas**: reutilizar palavra por palavra o bloco vocal positivo da Bônus 1 manteve o registro de tenor jovem-adulto e a dicção pt-BR próximos, mas ainda há variação natural de timbre entre tomadas — manter 3–4 tomadas para o humano escolher a que mais casa com a Tomada 1 da Bônus 1.
6. **Recomendações diretas para o Hino *Esperançar* (~2 min 54 s, 96 BPM, Dó Maior)**:
   - Usar a mesma estrutura positiva com timestamps contínuos seção a seção (`[0:00 - 0:13] [Verse 1]` … até `[2:31 - 2:54] [Chorus 4 + Coda]`), sem nenhum termo negativo.
   - Deixar o ponto de corte P4/P5 em uma seção `[Interlude]` / `[Bridge]` própria (`[1:32 - 1:34]` acorde sustentado em Dó Maior, `[1:34 - 1:36]` 4 batidas firmes de tambores graves + palmas), pois o `lyria-3.5` respeita muito bem blocos `[Interlude]` de 2–4 s.
   - Fazer uma checagem imediata do `outputText` (se todos os versos têm timestamps crescentes sem colapso) + conferência com Whisper local antes da audição do humano.

---

## 8. Lições Aprendidas — Bônus 2 v2 (2026-12-05, Polka 2/4 136 BPM + Experimento Rainha a capela)

Segunda rodada da Bônus 2 (*A Flecha de Ouro*, 3 tomadas em `lyria-3.5`, `robin-hood/audio/cancoes/audicao-bonus-2-v2/index.html`, US$ 0,24):

1. **Palavras reais em andamento rápido (136 BPM, 2/4)**: tirar `lê, lê, lê` / `lá, lá, lá` e usar o refrão novo com palavras reais (7 sílabas, zero sinalefa) + trocar `Puf!` por `Cai farinha no chapéu` deu resultado excelente — todas as 3 tomadas cantaram todos os 26 versos (E1 + R1 + E2 + R2 + R3 Rainha).
2. **`[Silence]` no meio da faixa não vira silêncio digital**: a medição de RMS (`ffmpeg silencedetect` a `-35 dB` e energia por segundo entre `55–72 s`) mostrou que o modelo mantém cauda musical/transição entre `-15 dB` e `-22 dB` (a Tomada 2 teve o maior recuo, `-22 dB` aos `61 s` antes do bloco final em `64,0 s`). **Conclusão para *Esperançar***: em vez de pedir `[Silence]` no meio de uma geração contínua, é mais confiável usar um acorde sustentado (`[1:32 - 1:34]`) seguido de *fade-out* no `ffmpeg`, ou gerar trechos independentes quando não precisarem da mesma melodia.
3. **Troca drástica de voz/arranjo no fim da mesma faixa (`[Outro - Solo Female A Cappella]`)**:
   - **Diagnóstico da audição do humano (T1–T3)**:
     - **T1**: musicalmente a favorita, mas a voz feminina só entrou no último verso (*"Só rendeu foi gargalhada!"*).
     - **T2**: mencionar voz feminina no cabeçalho global fez a voz feminina **vazar cedo** já em *"O campeão escapou!"* (Verse 2), e cantou o último refrão ainda **com os instrumentos tocando** (não a capela).
     - **T3**: manteve cantor + coro até o fim, sem troca para voz feminina.
   - **Hipótese cirúrgica testada na Tomada 4 (US$ 0,08)**: remover qualquer menção à voz feminina do cabeçalho global e marcar explicitamente o cantor em **todas** as seções (`[Verse 1 - Male Tenor Solo Vocal]`, `[Chorus 1 - Male Tenor Vocal and Village Crowd]`, `[Outro - Final Chord, All Instruments Stop Completely]`, `[Coda - Solo Female Voice Only, Pure A Cappella, Unaccompanied]`).
   - **Resultado objetivo da Tomada 4**: `86,96 s`, `outputText` limpo com timestamps crescentes (`[4.0:]`…`[80.0:]`, Coda `[[F7]]` em `66,0 s`), Whisper com 26/26 versos sem artefato final; o RMS mostrou recuo de transição para `-21 dB` aos `63 s` (sem silêncio digital a `-35 dB`), seguido de `66–80 s` entre `-13` e `-15 dB` (a audição humana dirá se a voz feminina entrou limpa e sem instrumentos).
4. **Detecção rápida pelo `outputText`**: Tomadas 2, 3 e 4 retornaram timestamps crescentes linha a linha; Tomada 1 retornou `[:]` sem números (sinal de menor alinhamento temporal).

---

## 9. Experimento: Faixa Curta Separada A Capela (`lyria-3-clip-preview`, 2026-12-05)

Teste controlado (1 chamada, US$ 0,04) para a Rainha Leonor cantarolando o refrão da Bônus 2 no Cap. 53 (`robin-hood/audio/cancoes/audicao-rainha-teste/rainha-teste-1.mp3`):

1. **Entrada de áudio na Interactions API**: a documentação oficial do Google (`ai.google.dev`) confirma que `lyria-3.5` e `lyria-3-clip-preview` na Gemini API aceitam **apenas texto e imagem** como entrada (não há suporte a áudio de referência para continuar ou copiar melodia).
2. **`lyria-3-clip-preview` a capela em pt-BR**: pediu-se faixa curta (~25 s) exclusivamente com voz feminina suave a capela, sem instrumentos. Resultado objetivo: **`26,54 s`** (MP3 44,1 kHz estéreo, 192 kbps) e **100% de fidelidade na transcrição Whisper** (*"Flecha de Ouro do Rei, quem ganhou foi no torneio, o Xerife perdeu feio, diz pra todos foi roubada, que trapaça mais furada, só rendeu foi gargalhada."*). A audição humana confirma se saiu a capela puro e se o contraste melódico com `bonus-2-flecha-ouro.mp3` funciona na cena (onde a Rainha pode cantarolar com outra entonação distraída).
3. **Bônus 2 fechada**: Tomada 1 da v2 promovida para `robin-hood/audio/cancoes/bonus-2-flecha-ouro.mp3` (`64,50 s`, fade-out `63,0–64,5 s` antes do 3º refrão em `67,68 s`) e recorte de censura para o Cap. 54 em `bonus-2-censura.mp3` (`15,00 s`, trecho `16,5–31,5 s`).
4. **Truque de densidade de versos no `lyria-3-clip-preview` (`rainha-teste-2.mp3`, US$ 0,04)**: para evitar que o modelo de 30 s estique 6 versos lentamente por 24 s (como em `rainha-teste-1.mp3`), repetir o refrão **2× na janela de 30 s** acelerou naturalmente o 1º refrão para **`1,8–17,8 s` (~16 s)**, casando com o pulso rápido (`2/4`, 136 BPM) de `bonus-2-flecha-ouro.mp3`.
5. **⚠️ Cuidado crítico no `lyria-3-clip-preview`**: qualquer texto em linha solta abaixo de `[Intro]` ou `[Interlude]` dentro de `Lyrics:` pode ser **cantado/falado literalmente em inglês** (aconteceu com *"Quick soft breath"* e *"Brief one second"* em `rainha-teste-2.mp3`, embora o trecho `1,6–18,0 s` tenha ficado limpo em pt-BR). Sempre coloque instruções musicais **entre parênteses na própria linha da tag** (ex.: `[Intro] (hummed)`), nunca em linha separada.

---

## 10. Síntese Prática: Guia Consolidado para Produção no Lyria (2026-12-05)

### ✅ O que funciona
- **API & Modelo**: `lyria-3.5` (canções completas até ~3 min, US$ 0,08) e `lyria-3-clip-preview` (clipes de 30 s, US$ 0,04) via `POST /v1beta/interactions` (`steps` com MP3 44,1 kHz estéreo 192 kbps + minutagem em texto). Entrada aceita **apenas texto e imagem** (sem áudio de referência).
- **Dicção em PT-BR e fidelidade à letra**: manter o bloco vocal positivo fixo de Cauã (`Warm, gentle young adult male tenor, clear Brazilian Portuguese diction... Sing the Brazilian Portuguese lyrics exactly as written, with clear syllable articulation for children.`) garantiu 100% dos versos nas tomadas limpas da Bônus 1 e da Bônus 2.
- **Compasso, andamento e duração**: `4/4` a `108 BPM` (~70 s), `2/4` a `136 BPM` (~64–70 s) e `6/8` a `116 BPM` (~70 s) foram obedecidos com precisão usando timestamps por seção.
- **Janelas de corte (`[Interlude]`)**: uma marca `[Interlude]` de 2 s com descrição positiva cria uma janela instrumental limpa (`[[D3]]`) ideal para recortes no `ffmpeg` (ex.: `bonus-2-censura.mp3`).
- **Detector rápido de qualidade**: `outputText` com timestamps crescentes verso a verso e blocos em ordem = tomada limpa; timestamps colapsados (`[:]` ou `[4.0:]` repetido) ou blocos deslocados = sinal de tropeço na letra ou desalinhamento.

### ❌ O que evitar / limites reais do modelo
- **Zero prompt negativo**: descreva só o que quer (nunca "sem bateria", "no instruments").
- **Nunca colocar instruções em inglês em linha solta dentro de `Lyrics:`**: em `lyria-3-clip-preview` (`rainha-teste-2`), o modelo cantou/falou as rubricas de `[Intro]` e `[Interlude]` como se fossem letra. Toda rubrica deve ficar **entre parênteses na própria linha da tag** (`[Bridge] (sustained C major chord)`).
- **⚠️ Bug crítico de timestamps `m:ss` acima de `0:59` no `lyria-3.5`**: na Tomada 2 de *Esperançar*, o modelo leu `[1:03]` como **`103.0 s`** (em vez de `63 s`), `[1:24]` como `124.0 s`, `[1:35]` como `135.0 s` e `[1:46]` como `146.0 s`, esticando o meio da música e ficando sem tempo para a E7 e o R4 + Coda! **Regra confirmada na Tomada 3 (`esperancar-tomada-3.mp3`, 165,69 s)**: para faixas > 60 s, **NÃO usar timestamps `m:ss` nas tags** — usando apenas `[Verse 1]`, `[Chorus 1]`, `[Interlude]`… com o BPM e a duração total no cabeçalho, o modelo entregou **todas as 12 seções (E1 até E7 + R4)** sem pular nem esticar! *(Nota: sem `[m:ss]`, o `outputText` vem com `[:]` sem números, exigindo marcar os cortes no Whisper/ouvido.)*
- **Não forçar 2× refrão em 30 s (`lyria-3-clip-preview`)**: gerou canto corrido e piorou a naturalidade (`rainha-teste-2` rejeitada vs `rainha-teste-1` aprovada).
- **`[Silence]` não gera silêncio digital (`-35 dB`)**: o modelo mantém cauda musical/transição (`-16` a `-22 dB`). Para cortes limpos, use **acorde sustentado + *fade-out* no `ffmpeg`**.
- **Troca drástica para a capela no fim da faixa**: mencionar outra voz no cabeçalho global vaza antes da hora; mesmo isolando em `[Coda]`, o modelo tende a manter instrumentos ou atrasar a entrada.
- **Nomes inventados no coro (`Xervedo`) e onomatopeia curta pós-pausa (`Puf!`)**: exigem conferência de ouvido (o Whisper confunde em coro, e `Puf!` após pausa sai suave).

### 🏆 Regras de ouro para o prompt de *Esperançar*
1. **Progressão aditiva (do menor para o maior)**: começar a capela (`Verse 1`) → somar gaita (`Verse 2`) → bando (`Chorus 1`) → instrumentos feira por feira → tambores → grande coro (`Chorus 2`..`Coda`). O `lyria-3.5` lida muito melhor com camadas crescentes do que cortando todos os instrumentos no fim.
2. **Ponte de corte P4/P5 sem `[Silence]`**: usar `[1:32 - 1:36] [Bridge] (1:32-1:34 clean sustained C major chord; 1:34-1:36 four firm low drum beats)` sem texto em linha solta abaixo da tag, e fazer o corte exato + *fade-out* de 1,0 s no `ffmpeg`.
3. **Economia por lotes curtos**: gerar **1–2 tomadas por vez** em faixas longas/complexas, checar `outputText` + Whisper + ouvido antes de gerar mais.
4. **Estilo musical aberto guiado por emoção e progressão (`esperancar-tomada-5.mp3`, 164,34 s — CAMPEÃ)**: quando não engessamos o cabeçalho com gênero rígido nem lista fixa de instrumentos no topo, guiando apenas a emoção, o arco de energia, o BPM (`102 BPM`), a progressão orgânica e sem `[m:ss]` acima de `0:59`, sem `"for children"`/`"gentle"`, sem rubricas em linha solta fora de parênteses e sem forçar dueto, o `lyria-3.5` entregou a melhor melodia, **100% das 12 seções (E1 até E7 + R4 + Coda dupla)**, recuo natural para silêncio absoluto no `[Interlude]` (`85,00–89,25 s`, `-47 dB` a `-108 dB`) e clímax `-12,4 dB`.

---

## 11. Inventário Final da Parte 4 e Gastos Totais no Lyria (2026-12-05)

### Arquivos finais em `robin-hood/audio/cancoes/`
| Arquivo | Uso | Duração | Formato |
| :--- | :--- | :---: | :--- |
| `bonus-1-bando-verde.mp3` (+ `.json`) | Cap. 45 — *A Canção do Bando Verde* (T1) | `69,59 s` | MP3 44,1 kHz estéreo 192 kbps |
| `bonus-2-flecha-ouro.mp3` (+ `.json`) | Cap. 52 — *A Flecha de Ouro* (T1 v2 recortada) | `64,50 s` | MP3 44,1 kHz estéreo 192 kbps |
| `bonus-2-rainha.mp3` (+ `.json`) | Cap. 53 — Rainha Leonor a capela (`lyria-3-clip-preview`) | `26,54 s` | MP3 44,1 kHz estéreo 192 kbps |
| `bonus-2-censura.mp3` | Cap. 54 — Recorte do Refrão 1 (censura) | `15,00 s` | MP3 44,1 kHz estéreo 192 kbps |
| `esperancar-master.mp3` (+ `.json`) | Master completo do Hino *Esperançar* (T5) | `164,34 s` | MP3 44,1 kHz estéreo 192 kbps |
| `esperancar-p4.mp3` (+ `.json`) | Cap. 59 — Parte 1 do Hino *Esperançar* (`0,0–85,2 s`, fade-out `83,7–85,2 s`) | `85,20 s` | MP3 44,1 kHz estéreo 192 kbps |
| `esperancar-p5.mp3` | Livro 5 — Parte 2 do Hino *Esperançar* (`89,5–164,34 s`, fade-in `0,15 s`) | `74,83 s` | MP3 44,1 kHz estéreo 192 kbps |

### Gastos totais registrados em `docs/narracao/gastos.csv`
- **Bônus 1** (piloto: 4 tomadas + 1 chamada inicial com parser antigo): 5 chamadas × US$ 0,08 = **US$ 0,40**
- **Bônus 2** (4 tomadas v1 + 4 tomadas v2): 8 chamadas × US$ 0,08 = **US$ 0,64**
- **Rainha Leonor** (`lyria-3-clip-preview`: 2 tomadas): 2 chamadas × US$ 0,04 = **US$ 0,08**
- **Hino *Esperançar*** (Tomadas 1 a 7): 7 chamadas × US$ 0,08 = **US$ 0,56**
- **Total acumulado das canções da P4**: **22 chamadas · US$ 1,68** (sendo **US$ 1,60** em áudio aproveitado/audições + US$ 0,08 da primeira chamada de parser).

---

## Canções inglesas (2026-12-22, uma tomada de cada)

1. **Pelo proxy**: `tools/lyria/gerar-cancao.mjs` aceita `GEMINI_API_BASE`, `GEMINI_PROXY_TOKEN` e `GEMINI_PROXY_AUTH` (como o `gravar-narracao.mjs`) e roda sem `undici` com `NODE_USE_ENV_PROXY=1`. A função `lyria-proxy-classicos` (Supabase claudinho) só aceita `lyria-3.5` e `lyria-3-clip-preview` e manda espaços enquanto espera, para a conexão não cair. Uma chamada por pedido, sem repetição automática.
2. **Rubricas só entre parênteses na linha da tag**: nenhuma das 6 faixas cantou rubrica.
3. **O `outputText` é o plano, não o áudio**: nas faixas com tempos na tag ele bateu com o áudio (Bando Verde, Blues, Rainha); em *The Golden Arrow* veio com os tempos colapsados, mas a faixa está inteira, com o canto 2 a 3 s antes do pedido e uma parte instrumental longa no meio e no fim.
4. **Sete estrofes continuam no limite**: em *When We Share* a estrofe 7 durou cerca de 4 versos em vez de 6, mesmo com 4 refrões pedidos (vieram 3).
5. **Minutagem sem Whisper**: `pocketsphinx` (modelo inglês dentro do pacote do PyPI) com a letra forçada alinha bem voz solo; em coro, vale cruzar com a autossimilaridade dos refrões. A conferência final é de ouvido.
