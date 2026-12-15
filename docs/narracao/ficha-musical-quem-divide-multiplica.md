# 🎵 Ficha Musical (Proposta para Aprovação) — *Quem Divide, Multiplica*

> **Status**: 🛑 **Proposta aguardando aprovação e escolhas *in the loop* do autor humano** antes de qualquer prompt ou chamada ao Lyria (`lyria-3.5`).
> **Obra**: *Robin Hood*, Parte 6 — Caps. 85 e 86 · **Base**: letra e arranjo aprovados em [`docs/cadernos/robin-hood-parte-6.md`](../cadernos/robin-hood-parte-6.md) (§1.2 e §1.4) · **Limites técnicos**: [`docs/estudos/LYRIA-CANCOES.md`](../estudos/LYRIA-CANCOES.md) (§10).
> **Autoria técnica**: `@compositor-arranjador` (2026-12-15). **Gasto até aqui: US$ 0,00.**

---

## 1. Identidade Musical Geral

| Parâmetro | Definição proposta | Justificativa musical e pedagógica |
| :--- | :--- | :--- |
| **Título** | *Quem Divide, Multiplica* | Hino de encerramento da saga de *Robin Hood* (Caps. 85 e 86). |
| **Gênero / Mistura** | **Mistura nordestina festiva**: estrofes em **coco / baião cadenciado** ↔ refrão em **frevo-canção** | Valoriza a redondilha maior com tônicas fixas na 3ª e 7ª sílabas; o coco/baião preserva a clareza narrativa para crianças de 5–8 anos e o frevo explode a celebração coletiva. |
| **Tonalidade** | **Sol Maior (G major)** — estrofes com tempero **Mixolídio** (`G – F – C – G`) e refrão em **Sol Maior brilhante** (`G – C – D7 – G`, passagem `Em – A7 – D7 – G`) | Cordas soltas naturais no alaúde e na rabeca; o `F` natural nas estrofes traz cor de cordel/baião imediata, e a entrada do `F#` (`D7 → G`) no refrão "abre a luz" na explosão do frevo. Contrasta com *Esperançar* (C major) e *A Flecha de Ouro* (F major). |
| **Compasso** | **`2/4` binário** do começo ao fim | Compasso natural tanto do coco/baião quanto do frevo-canção. Cada verso de 7 sílabas ocupa **2 compassos de `2/4`** (4 pulsos: tônica da 3ª sílaba no tempo 1 do comp. 1; tônica da 7ª sílaba no tempo 1 do comp. 2; tempo 2 livre para respiração/anacruse). |
| **Andamento (BPM)** | **Estrofes (coco/baião)**: **110–114 BPM** *(alvo: 112 BPM)*<br>**Refrões 1 a 5 (frevo-canção)**: **130–134 BPM** *(alvo: 132 BPM)*<br>**Refrão 6 final (apoteose)**: **140–144 BPM** *(accelerando festivo)* | A **112 BPM**, cada verso leva ~2,14 s (1 estrofe de 6 versos = ~12,8 s): calmo e articulado para a criança entender cada episódio, mas enxuto o bastante para caber os **66 versos + Parte 1 instrumental** dentro do teto do `lyria-3.5` (~180 s). A **132 BPM**, o frevo é vibrante e dançante sem perder a dicção infantil. |
| **Duração Master (`lyria-3.5`)** | **~2 min 56 s (`~176 s`)** no total<br>• **Parte 1 Instrumental (Cap. 85)**: `~34 s` (`[0:00–0:34]`)<br>• **Parte 2 Com Voz (Cap. 86)**: `~2 min 20 s` (`[0:36–2:56]`) | Respeita o teto prático de ~180–184 s do `lyria-3.5`, mantendo **uma única faixa master** para garantir unidade melódica real entre o Cap. 85 e o Cap. 86. |

---

## 2. Estratégia da Virada Rítmica (Coco/Baião ↔ Frevo) sem Atropelar a Narrativa

1. **Mesmo esqueleto binário (`2/4`), mudança de densidade + pulso**:
   - **Ida (Estrofe → Refrão)**: no 6º verso das estrofes pares (E2, E4, E6) e da E7, uma virada curta de caixa/pandeiro + subida melódica de rabeca/sopros (2 tempos no fim do verso) dispara o frevo-canção.
   - **Volta (Refrão → Estrofe)**: ao final do 4º verso do refrão (`"...e ninguém fica pra trás!"`), um breque limpo de 1 compasso (acorde aberto de alaúde + batida macia da zabumba) assenta o pulso de volta no coco/baião antes da próxima estrofe.
2. **Projeção narrativa clara nas estrofes**: nas 7 estrofes, os sopros/metais de frevo descansam, deixando Cauã em primeiro plano sobre zabumba macia, triângulo, alaúde e respostas pontuais da gaita de Seu Juca / rabeca.
3. **Regras para o `@prompt-lyria`**: sem timestamps `[m:ss]` acima de `0:59`; sem termos negativos (descrever positivamente a textura na própria linha de `[Verse N]` e `[Chorus N]`).

---

## 3. Extensão Vocal e Divisão de Vozes (Cauã + Coro com Crianças)

- **Cauã** (continuidade das Partes 4 e 5): tenor jovem-adulto acolhedor, dicção limpa em PT-BR. Estrofes em **D3–D4** (região média falada); refrões em **G3–E4**.
- **Coro do povo com crianças (5–8 anos)**: **D4–D5** (núcleo em **G4–B4**, em oitava natural acima de Cauã).
- **Divisão**: Estrofes 1–6 = Cauã solo (palmas suaves entrando no fim da E6); Estrofe 7 = Cauã solo com clima cômico e respostas curtas do bando; Refrões 1–4 = Cauã + coro popular misto (adultos e crianças) com palmas e pisadas em *"Bate o pé!"*; Refrões 5–6 = grande coro pleno acelerado no final.

---

## 4. Instrumentação por Seção

- **Elo narrativo**: **corneta** de Robin (3 toques na abertura), **alaúde** de Cauã e **gaita de boca** de Seu Juca.
- **Cor nordestina**: **zabumba**, **triângulo**, **pandeiro**, **rabeca**, **flauta de madeira** e **sopros/metais de frevo**.

| Seção | Clima / Função | Instrumentação ativa |
| :--- | :--- | :--- |
| **Parte 1 — Instrumental (Cap. 85)** | Cômico, caloroso e festivo | Tema do refrão em frevo → 1 ciclo instrumental da estrofe em coco/baião (alaúde + gaita de boca + zabumba + triângulo) → volta curta do refrão com cadência em Sol Maior. |
| **Abertura falada (Cap. 86)** | Chamado para a roda | 3 toques de corneta + fala de Cauã (*ver Decisão 3*). |
| **Refrões 1 a 4** | Explosão de festa | Frevo-canção pleno + Cauã e coro popular com crianças + palmas. |
| **Estrofes 1 e 2** | Contação de história | Coco/baião enxuto (~112 BPM): alaúde, zabumba macia, triângulo, gaita de boca (E1) e flauta de madeira (E2). |
| **Estrofes 3 e 4** | Calor humano e surpresa | Coco/baião crescente (~112 BPM): alaúde, zabumba, triângulo, rabeca (E3) e gaita de boca (E4). |
| **Estrofes 5 e 6** | Virada luminosa | Coco/baião firme (~112–114 BPM): alaúde, zabumba, pandeiro leve, triângulo, rabeca + flauta; palmas na E6. |
| **Estrofe 7** | Humor visual da festa | Coco/baião saltitante (~116 BPM): alaúde percutido, zabumba, pandeiro, floreios cômicos de flauta/gaita + virada percussiva no verso 6. |
| **Refrão 5 + Refrão 6 (Coda)** | Apoteose final | Frevo pleno (`132 BPM`) → virada → **Refrão 6 acelerado (`142 BPM`)**, acorde final em Sol Maior + vivas curtos. |

---

## 5. Mapa de Tempos de Referência (~2 min 56 s)

- **Parte 1 — Instrumental (`quem-divide-p1-instrumental.mp3`, `0:00–0:35`)**:
  - `0:00–0:04` `[Intro]` chamada festiva
  - `0:04–0:13` `[Instrumental Chorus]` tema do refrão em frevo (`132 BPM`)
  - `0:13–0:26` `[Instrumental Verse]` tema da estrofe em coco/baião (`112 BPM`)
  - `0:26–0:34` `[Instrumental Chorus + Turnaround]` volta curta + cadência em Sol Maior
  - `0:34–0:36` `[Interlude]` acorde sustentado limpo em G (ponto de corte)
- **Parte 2 — Com Voz (`quem-divide-p2-voz.mp3`, `0:36–2:56`, ~2 min 20 s)**:
  - `0:36–0:44` Refrão 1 (Frevo `132`)
  - `0:44–1:10` Estrofes 1 e 2 (Coco/baião `112`)
  - `1:10–1:18` Refrão 2 (Frevo `132`)
  - `1:18–1:44` Estrofes 3 e 4 (Coco/baião `112`)
  - `1:44–1:52` Refrão 3 (Frevo `132`)
  - `1:52–2:18` Estrofes 5 e 6 (Coco/baião `112–114`)
  - `2:18–2:26` Refrão 4 (Frevo `132`)
  - `2:26–2:38` Estrofe 7 (Coco/baião `116`)
  - `2:38–2:46` Refrão 5 (Frevo `132`)
  - `2:46–2:56` Refrão 6 acelerado + Coda (Frevo `142`)

---

## 6. Decisões em Aberto para o Autor (*In the Loop*)

1. **Arquitetura da faixa master (`~176 s`) vs fôlego das estrofes**:
   - **Opção A (Recomendada)**: 1 faixa master (~2m56s) com Parte 1 Instrumental enxuta (~34 s) + Parte 2 Com Voz completa (~2m20s, estrofes a ~112 BPM).
   - **Opção B**: Estrofes ainda mais calmas (~102–106 BPM) deixando a Parte 1 Instrumental mais curta (~18–22 s, só o tema do refrão).
   - **Opção C**: Duas gerações separadas *(não recomendada: Lyria não repete a melodia)*.
2. **"Temperatura" do frevo no refrão**:
   - **Opção A (Recomendada)**: Frevo-canção clássico com metais leves (trompete, trombone, clarinete/flauta) + rabeca e percussão de frevo.
   - **Opção B**: Frevo acústico sem metais modernos (rabeca dobrada, pífano/flauta, sanfona, gaita de boca + percussão de frevo).
3. **Abertura falada (`tuuu, tuuu, tuuu!` + *"Cheguem mais perto, que hoje a festa é nossa!"*)**:
   - **Opção A (Recomendada)**: Mixar fora do Lyria via `ffmpeg` usando o efeito CC0 de corneta + voz oficial de Cauã (`pt-br-advisor-10`) da Fase 6 (economiza ~6 s no Lyria e mantém a voz exata de Cauã).
   - **Opção B**: Colocar a fala no `[Intro]` do prompt do Lyria.
4. **Como a letra entra no texto dos Caps. 85 e 86**:
   - **Opção A (Recomendada — padrão *Esperançar*)**: narrativa intacta nos Caps. 85 e 86; letra completa sincronizada no sing-along em `extraAbaixo` no Cap. 86.
   - **Opção B**: Além do sing-along, incluir o Refrão (4 versos) em destaque dentro do texto narrativo do Cap. 86.
   - **Opção C**: Adicionar bloco recolhível *"Ver letra completa"* em `extraAbaixo` junto com o sing-along.
