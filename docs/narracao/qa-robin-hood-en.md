# 🎧 QA da narração inglesa — *Robin Hood*, Partes 1 a 6 (en-GB)

- **Modelo**: `gemini-3.8-flash-tts`, modo lote (Batch, preço do Flex), pelo repasse `gemini-proxy-classicos` do Supabase do humano.
- **Autorização**: Parte 1 em 2026-12-17; Partes 2 a 6 em 2026-12-22.
- **Elenco**: `robin-hood/audio/narracao-en/elenco.json`, uma voz britânica por personagem, a mesma em todas as partes. As vozes foram escolhidas pelo catálogo (`VOZES-EN-GB.md`), sem escuta.
- **Conferência**: `tools/alinhar.py` (alinhamento local com o texto, `TODO-NARRACAO.md` §13) no MP3 final, comparação do timbre de cada trecho com o da narradora e `conferir-narracao.mjs` (sem rajadas). **Ninguém ouviu ainda**: pronúncia, entonação e uma eventual palavra trocada só de ouvido.

| Parte | Páginas | Palavras-chave | Falas | Gasto (US$) |
| :--- | :--- | :--- | :--- | :--- |
| 1 | 12/12 | 35/35 | 16/16 | 0,16 |
| 2 | 16/16 | 45/45 | 22/22 | 0,23 |

## Parte 1
- As marcas das frases foram refeitas em 2026-12-22, e os títulos dos Caps. 4, 6 e 9, que estavam cortados entre duas páginas, foram juntados (sem regravar).
- Ouvir: começo das págs. 4, 6 e 9 (a emenda do título).

## Parte 2
- O lote devolveu um pedido com a voz parada no fim da pág. 10; a abertura da pág. 11 foi pedida de novo e conferida.
- Ouvir: pág. 11, começo (trecho refeito); pág. 7, o voo da flecha e a voz do juiz; pág. 12 e 13, o ronco do guarda (*snorrrk, fwooo*) e o espirro; pág. 14, a vovó e o menininho, vozes novas de uma fala só.
