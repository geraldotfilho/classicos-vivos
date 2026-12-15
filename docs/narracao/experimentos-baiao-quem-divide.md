# 🎵 Experimentos de Baião — *Quem Divide, Multiplica* (Robin Hood, Parte 6 · Cap. 86)

> **Data**: 2026-12-15 · **Objetivo**: testar se o `lyria-3.5` consegue cantar **100% da letra original completa (7 estrofes)** em ritmo de **Baião festivo**, e comparar com **versões enxutas planejadas sob controle** (redondilha maior rigorosa, cobrindo o arco inteiro das Partes 1 a 6).
> **Painel offline comparativo (8 faixas)**: [`robin-hood/audio/cancoes/audicao-baiao-experimentos/index.html`](../../robin-hood/audio/cancoes/audicao-baiao-experimentos/index.html) *(fora do Git pelo `.gitignore`)*.
> **Gasto desta rodada**: **US$ 0,56** (7 tomadas em `docs/narracao/gastos.csv`; a 8ª tomada, `exp2b-tomada-2`, foi bloqueada por `HTTP 429` spend cap mensal sem cobrança). **Nenhuma alteração foi feita em `robin-hood/parte-6.html`** (o livro publicado no site permanece pronto para leitura).

---

## 1. Placar Objetivo (Auditoria Real no Whisper Local)

| Faixa no painel | Experimento | Duração | Voz (Whisper) | Completude real no áudio | Observação objetiva |
| :--- | :--- | :---: | :---: | :---: | :--- |
| `00-atual-site-baiao.mp3` | Referência atual no site | `2:35.19` | `7.3s–150.7s` | 3/7 estrofes (E1–E3) | Ritmo delicioso, mas cortou toda a Parte 6 (E4–E7). |
| **`exp1b-baiao-4refroes-tomada-2.mp3`** 🥇 | **Exp. 1B — 7 estrofes completas + 4 refrões** | **`2:58.70`** | **`15.3s–175.9s`** | ✅ **7/7 estrofes + refrão final** | **Melhor candidata com a letra original 100% intacta!** Canta todas as 7 estrofes até *"dessa roda que festeja"* e fecha no refrão final. |
| **`exp2a-baiao-4e-tomada-1.mp3`** 🥇 | **Exp. 2A — Enxuta planejada (4E + 4R)** | **`2:50.71`** | **`8.3s–167.9s`** | ✅ **4/4 estrofes + 4/4 refrões** | **100% completa com 2,8 s de acorde final limpo!** Arco completo Partes 1–6 (Rei/Carvalho → Cauã/Lanternas/Capuz → Portão/Grilo/Combinado → Festa) em baião bem cadenciado e claro. |
| **`exp2a-baiao-4e-tomada-2.mp3`** 🥈 | **Exp. 2A — Enxuta planejada (4E + 4R)** | **`3:02.18`** | **`12.2s–176.7s`** | ✅ **4/4 estrofes + 4/4 refrões** | **100% completa com 5,5 s de acorde final limpo!** Mesma letra planejada de 40 versos, bem respirada. |
| `exp1a-baiao-agil-tomada-2.mp3` | Exp. 1A — 7 estrofes + 5 refrões (ágil) | `2:59.10` | `12.9s–176.3s` | ⚠️ 7/7 estrofes (sem refrão final) | Cantou as 7 estrofes, mas terminou no 4º verso da E7 sem o último refrão. |
| `exp1a-baiao-agil-tomada-1.mp3` | Exp. 1A — 7 estrofes + 5 refrões (ágil) | `3:00.48` | `19.2s–176.7s` | ⚠️ 7/7 estrofes (fim embaralhado) | Cantou as 7 estrofes, mas embaralhou a dicção no refrão final. |
| `exp1b-baiao-4refroes-tomada-1.mp3` | Exp. 1B — 7 estrofes + 4 refrões | `2:21.43` | `6.8s–137.1s` | ⚠️ 6/7 estrofes | Muito animada, mas pulou a E7 e soltou *"Amém"* no fim. |
| `exp2b-baiao-5e-tomada-1.mp3` | Exp. 2B — Enxuta 5E + 3R | `3:02.62` | — | ❌ 3/5 estrofes | Cortou E4 e E5 (T2 bloqueada por 429). |

---

## 2. Recomendação de Audição (por onde começar no painel)

Comece ouvindo direto as **3 finalistas** em `robin-hood/audio/cancoes/audicao-baiao-experimentos/index.html`:
1. **`exp1b-baiao-4refroes-tomada-2`** — se o balanço do baião estiver tão gostoso quanto o atual, ela entrega **100% das 7 estrofes originais aprovadas** sem cortar uma palavra!
2. **`exp2a-baiao-4e-tomada-1`** e **`exp2a-baiao-4e-tomada-2`** — se você preferir um baião mais respirado/cadenciado com dicção folgada e refrão dobrado no final, elas entregam **100% da versão enxuta planejada** cobrindo o arco inteiro das Partes 1 a 6 (inclusive Grilo da farinha, novo combinado e a festa do Xerife de escovão!).

---

## 3. Letra Enxuta Planejada Usada no Experimento 2A (40 versos · Redondilha Maior)

Criada por `@letrista` preservando 100% do refrão original e 17/24 versos literais das estrofes aprovadas (tônicas na 3ª e 7ª sílabas):

- **Prompt**: `tools/lyria/prompts/quem-divide-baiao-exp2a-4e.txt`
- **Estrutura**: `Refrão → E1 (Rei distante + Carvalho + Devolver não é roubar) → E2 (Cauã + Lanternas + Rei de capuz) → Refrão → E3 (Portão aberto + Grilo da farinha + Imposto/Terra/Escola/Lei) → E4 (A festa, literal E7) → Refrão → Refrão final`.

---

## 4. Próximo passo quando o autor escolher
Basta indicar qual tomada venceu (`exp1b-tomada-2`, `exp2a-tomada-1`, `exp2a-tomada-2` ou manter a atual):
1. Substituímos `robin-hood/audio/cancoes/quem-divide-p15.mp3` pela escolhida;
2. Atualizamos a tabela de **sing-along** e os **slides das Partes 1–6** na pág. 15 com os timestamps exatos já extraídos do Whisper (agora podendo incluir slides da **Parte 6** nas estrofes 4–6: Rei encapuzado, Portão aberto, Grilo na mesa, Escola/Aldeias e Festa!);
3. Rodamos `npm run build`, QA Playwright e entregamos na `main`.
