# 🎧 QA da Narração — *Robin Hood*, Parte 3 (pt-BR)

- **Data**: 2026-11-29 (autorizada pelo humano no prompt da sessão)
- **Modelo**: `gemini-3.8-flash-tts`, modo **lote** (Batch, preço Flex)
- **Elenco**: `robin-hood/audio/narracao/elenco.json`. Novos nesta parte: **Mestre Bento** (`pt-br-csagent-10`), **Mestra Marta** (`pt-br-training-3`) e **a ferreira** (`pt-br-advisor-3`). Os guardas do portão usam a voz do Guarda da Praça. Roteiro: `robin-hood/audio/narracao/parte-3/roteiro.json` (39 frases com fala de personagem).
- **Cobertura**: 17/17 páginas inteiras (`p0.mp3`..`p16.mp3`), 51/51 palavras-chave, falas das atividades (inclusive as novas `escolha` das págs. 4 e 14 e o `completar` da pág. 8), `minutagem.json` (palavra a palavra). `vozes.js`: `partes: [1, 2, 3]`, `minutagem: [2, 3]`.
- **Conferência local**: Whisper `large-v3-turbo` (GPU) + `audio_gate.py` (**0 rajadas** nas 17 páginas).
- **Gasto**: **~US$ 0,36** (13 rodadas em `docs/narracao/gastos.csv`).

## Lição: acentos perdidos no Whisper do Windows (corrigido)
As primeiras rodadas pediram reparos à toa: no Windows, o `transcrever.py` escrevia o JSON na codificação do console, e o `gravar-narracao.mjs` lia lixo no lugar dos acentos ("a ougueiro", "pra a"). Frases certas eram tachadas de defeituosas e pedidas de novo (boa parte dos ~US$ 0,13 de reparos). Correção em `tools/gravar-narracao.mjs`: `PYTHONIOENCODING=utf-8` / `PYTHONUTF8=1` no processo do Whisper e `stdout.setEncoding('utf8')`.

As palavras-chave gravadas em grupos de 6 saíram com o corte deslocado em um grupo (6 palavras com o trecho da vizinha). Foram regravadas uma a uma (`--agrupar 1`, US$ 0,005).

## Pontos para escuta do humano
| Página | Frase | Aviso | Ação |
| :--- | :--- | :--- | :--- |
| `p5` | `p5-s11` | Fim "Floresta de Xervedo": o Whisper ouve "Sherrod"/"xeride"; o "tlim, tlam" do saco não aparece na transcrição | Conferir *Xervedo* e o tlim-tlam |
| `p6` | `p6-s11` | "TU-TU-TUUU" da corneta | Ouvir a corneta (o reparo também foi marcado; ficou o original) |
| `p9` | `p9-s6`, `p9-s7` | "nem se ligou no nome" e o "toc-tac-toc" | Ouvir as duas frases |
| `p12` | fim | "paf!" do aperto de mão (a minutagem o encontra em 76,5 s) | Sem defeito esperado |
| `p13` | `p13-s1` | despensa / pontinha dos pés | Ouvir |
| `p14` | `p14-s8` | "portão pesado" | Sem defeito esperado |
| falas | pág. 4 | dica "quentinho e macio, hummm…" (o "hummm") | Ouvir a dica do ASSADO |
