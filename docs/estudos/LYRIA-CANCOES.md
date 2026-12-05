# Estudo: canções do enredo com o Lyria (Robin Hood, a partir da Parte 4)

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
- ⚠️ As páginas do Google **se contradizem nos nomes**: a da API trata `lyria-3.5` como o modelo de canção e o 3 Pro como anterior; a do Google Cloud ainda lista o 3 Pro. Conferir os nomes na hora de usar.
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
