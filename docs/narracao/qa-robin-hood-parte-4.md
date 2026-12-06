# 🎙️ QA da Narração — Robin Hood, Parte 4 (*A Canção de Cauã*, PT-BR)

- **Data**: 2026-12-06
- **Modelo**: `gemini-3.8-flash-tts` (Flex; audição prévia de 5 candidatas de Cauã em Standard)
- **Cobertura**: **18/18 páginas** (`p0.mp3`–`p17.mp3`), **51/51 palavras-chave** (37 novas + 14 reutilizadas das Partes 1–3), **48/48 falas de atividade** (`falas/`), **`minutagem.json`** palavra a palavra em todas as 18 páginas.
- **Gasto total (API autorizada)**: **US$ 0,2624** (US$ 0,0091 audição Cauã + US$ 0,1927 páginas + US$ 0,0202 palavras-chave + US$ 0,0404 falas), registrado em `docs/narracao/gastos.csv`.

## Elenco novo adicionado em `robin-hood/audio/narracao/elenco.json`
| Personagem | Voz | Observação |
| :--- | :--- | :--- |
| **Cauã** (`CAUA`) | `pt-br-advisor-10` | Escolhida de ouvido pelo humano (Opção A) entre 5 candidatas para combinar com a voz cantada das músicas |
| **Barão** (`BARAO`) | `pt-br-advisor-9` | Tom pomposo/choramingão cômico |
| **Rainha Leonor** (`RAINHA`) | `pt-br-concierge-5` | Elegante, curiosa e atenta |
| **Dona Rosa do Prado** (`DONA_ROSA`) | `pt-br-advisor-1` | Calorosa, digna e firme |
| **Pregoeiro** (`PREGOEIRO`) | `pt-br-storyteller-8` | Teatral anunciando cartaz na feira |
| **Feirante** (`FEIRANTE`) | `pt-br-assistant-5` | Bem-humorada no Cap. 52 |
| **Rapaz da Feira** (`RAPAZ`) | `pt-br-commercial-6` | Brincalhão no Cap. 52 |

## Conferências automatizadas e de ouvido
- **Rajadas de ruído (`tools/conferir-narracao.mjs`)**: `✅ Sem rajadas de ruído nas 18 páginas gravadas.`
- **Fim das páginas (`--fim` + `tools/minutagem.py`)**: **18/18 páginas inteiras** (`95%` a `100%` de palavras ouvidas, `fim ok` em todas, `páginas para ouvir: nenhuma`).
- **Correções pontuais aplicadas**:
  - `vela.mp3`: não foi salva no corte em grupo por encostar em `passarinho` → gravada isolada (`--agrupar 1`, 5,1 s).
  - `assobio.mp3`: na escuta direta, havia uma ponta da palavra seguinte (`ras...`) no fim → regravada isolada (`--forcar --agrupar 1`, 7,4 s) e conferida limpa de ouvido.
- **Falsos alarmes do Whisper conferidos**: `Nortigão` → "Nottingham" (`p2-s4`), `Xervedo` → "Sherwood" (`p8-s1`, `p15-s1`), onomatopeias (`tlim, tlam`, `fruuu`, `tuuu`, `tchibum`) e `p10-s6` (`"riu um rapaz"`, conferida limpa de ouvido com risada natural). `p17.mp3` (Cap. 59) conferida inteira de ouvido.
