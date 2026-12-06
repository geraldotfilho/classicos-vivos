# 🎙️ QA da Narração — Robin Hood, Parte 5 (*A Força da Canção*, PT-BR)

- **Data**: 2026-12-06
- **Modelo**: `gemini-3.8-flash-tts` (Flex)
- **Cobertura**: **13/13 páginas** (`p0.mp3`–`p12.mp3`), **37/37 palavras-chave** (22 novas gravadas na Parte 5 + 15 reutilizadas das Partes 1–4), **49/49 falas de atividade** (`falas/`), **`minutagem.json`** palavra a palavra em todas as 13 páginas.
- **Gasto total (API autorizada)**: **US$ 0,2053** (US$ 0,1384 páginas + US$ 0,0132 palavras-chave [US$ 0,0098 lote + US$ 0,0034 4 isoladas] + US$ 0,0537 falas), registrado em `docs/narracao/gastos.csv` (36 pedidos de voz, 44.952 tokens de áudio).

## Elenco novo adicionado em `robin-hood/audio/narracao/elenco.json`
| Personagem | Voz | Observação |
| :--- | :--- | :--- |
| **Dona Nina** (`DONA_NINA`) | `pt-br-training-8` | Mãe de Davi (Cap. 64), ~59 anos, envolvente e empática |
| **Davi** (`DAVI`) | `pt-br-tutor-2` | Guarda jovem do portão (Cap. 64), voz grave, segura e clara |
| **Mestra Helena** (`MESTRA_HELENA`) | `pt-br-storyteller-7` | Ourives (Cap. 65), ~60 anos, leve, arejada e precisa |
| **Guardas da fita** (`GUARDAS_FITA`) | `pt-br-advisor-11` | Dois guardas rindo sem jeito (Cap. 65), tom descontraído |
| **Seu Juca** (`SEU_JUCA`) | `pt-br-concierge-3` | Idoso cesteiro risonho da gaita (Cap. 66), contraste com Grilo, Mestre Tomé e Bastião |
| **Bastião** (`BASTIAO`) | `pt-br-concierge-9` | Guarda simpático da cadeia (Cap. 66), voz clara e simpática |
| **Dona Celeste** (`DONA_CELESTE`) | `pt-br-storyteller-1` | Cozinheira-chefe (Cap. 67), ~50 anos, firme e bem-humorada |
| **Tainá** (`TAINA`) | `pt-br-storyteller-3` | Guarda indígena (Cap. 68), ~24 anos, séria e justa, contraste com a Rainha |
| **Mãe na praça** (`MAE_PRACA`) | `pt-br-assistant-6` | Mãe na praça (Cap. 69), voz calorosa e envolvente |

*(Demais personagens reutilizam as vozes já fixadas: `NARRADORA`, `DONA_ROSA`, `MARIANA`, `FEIRANTE`, `JUIZ`, `VIZINHOS`, `GRILO`, `MESTRE_TOME`, `XERIFE`, `RAINHA`, `REI_RICARDO`.)*

## Conferências automatizadas e de ouvido
- **Rajadas de ruído (`tools/conferir-narracao.mjs`)**: `✅ Sem rajadas de ruído nas 13 páginas gravadas.`
- **Fim das páginas (`--fim` + `tools/minutagem.py`)**: **13/13 páginas inteiras** (`98%` a `100%` de palavras ouvidas, `fim ok` em 12/13 páginas).
  - `p2.mp3` (Cap. 61): sinalizada pelo `--fim` / Whisper (`"virtes"` no lugar de `"verdes"`), **conferida de ouvido** e confirmada com o fim inteiro e sem corte.
- **Palavras-chave corrigidas/auditadas**:
  - `pregoeiro`, `criancas`, `familia`, `multidao`: acusaram sangramento no lote inicial (não foram salvas) → gravadas isoladas com `--agrupar 1 --ids pregoeiro,criancas,familia,multidao --forcar` (6,5 s a 9,0 s, todas limpas).
  - `cesto.mp3`: Whisper ouviu `"seis to sexto"` (homofonia) → **conferida de ouvido**, pronúncia clara e sem sangramento.
- **Falas de atividade auditadas**:
  - `com-ta-fica-tabor-faltou-o-som-q-bf3c34.mp3` (o reparo automático não baixou a divergência do Whisper) e `da-e-ra-escute-e-dar-a-mao-dar-t-214d8a.mp3`: **conferidas de ouvido**, ambas limpas e com dicção clara (falsos alarmes do Whisper em sílabas nasais/isoladas).
- **Observação para publicação**: `tools/conferir-narracao.mjs` apontou que a parte `5` ainda precisa ser incluída em `partes` da voz `narracao` em `vozes.js`.

## Pontos de escuta sugeridos para o humano
- **`p2.mp3`** (Cap. 61, trecho final `"...as primeiras a ficar verdes"`) — apenas para confirmar o timbre na palavra final que o Whisper transcreveu como `"virtes"`.
- **`p5.mp3`** e **`p6.mp3`** (Caps. 64–65) — estreia de `DONA_NINA`, `DAVI`, `MESTRA_HELENA` e `GUARDAS_FITA`.
- **`p7.mp3`** e **`p9.mp3`** (Caps. 66 e 68) — estreia de `SEU_JUCA`, `BASTIAO` e `TAINA`.
- **`p12.mp3`** (Cap. 71, desfecho da Parte 5) — conferir o ritmo de encerramento do livro.
