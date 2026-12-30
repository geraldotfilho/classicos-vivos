# Robin Hood, Parte 5: atividades de alfabetização (`@alfabetizacao`, aprovadas pelo coordenador Claude)

Feita sobre a escaleta aprovada em 2026-12-06 (`docs/cadernos/robin-hood-parte-5.md` §1). Leitor de referência: criança de 6 anos lendo com um adulto. **Situação (2026-12-06, coordenador Claude, com delegação do humano):** as atividades 1, 2 e 3 estão **programadas** no rascunho `robin-hood/parte-5.html` (tipos que o motor já tem). Diferenças em relação a esta proposta: o campo `inicio` (1) e as `figura` recortadas (2) ainda não existem no motor ou nas imagens, então a atividade 2 usa emojis por enquanto (🔐 no COFRE); `narracaoEtapas` da atividade 3 ficou `false` até haver narração; a fala final da atividade 3 não diz "deve ter sido o vento" (ninguém do povo mente). **A atividade 4 (tipo novo `separar`) não foi programada**: fica para o Antigravity, com a especificação do §5; o texto do Cap. 70 já traz as duas faixas.

## 0. Resumo

| # | Cap. (pág.) | Habilidade única (BNCC) | Tipo no motor | Conteúdo |
| :---: | :--- | :--- | :--- | :--- |
| **1** | **Cap. 62** (pág. 3) *Quem Acorda Antes do Rei* | **Aliteração**: mesmo som no começo da palavra (EF01LP09, EF01LP13) | `escolha` (frase com lacuna; campo opcional novo `inicio`) | "Brincadeira do começo igual" da cozinha: CAFÉ → **CANECA** (× XÍCARA, GAVETA); BANANA → **BACIA** (× CESTA, PATA); BOLO → **BOCA** (× MESA, TOCA) |
| **2** | **Cap. 65** (pág. 6) *As Testemunhas* | **Sílaba que falta**: relação entre som e escrita da sílaba (EF01LP06, EF01LP08) | `completar` com **sílaba** em `falta` (já suportado, nunca usado) | Lista das testemunhas de Mariana: **CO**FRE (× GO, CA), FI**TA** (× DA, LA), **TAM**BOR (× DAM, TA, a nasal esquecida) |
| **3** | **Cap. 67** (pág. 8) *A Verdade Corre Pelos Corredores* | **Sequência da história + decodificação até o fim da palavra** (EF15LP03, EF12LP01) | `ordem` com distratora | A manhã do Xerife "do jeito do povo": **CAFÉ → CAPA → CARTAZ** (todas começam com CA), distratora **COROA** ("com o rei e a Rainha ninguém brinca") |
| **4** | **Cap. 70** (pág. 11) *Lanternas na Estrada* | **Separação das palavras na escrita** (EF01LP12, EF12LP01) | **`separar` (tipo novo, descrito no §5)**. Plano B sem tipo novo no §6 | As faixas das crianças com o refrão já conhecido, pintadas com as letras grudadas: **ÉDARAMÃO → É DAR A MÃO**; **JUNTOSTEMOSFORÇADEMAR → JUNTOS TEMOS FORÇA DE MAR** |

**Páginas calmas:** Capa, Caps. 60, 61, 63 (só com a animação do mapa ficando verde), 64, 66, 68, 69 e 71 (a música, sem atividade). As atividades caem nas págs. 3, 6, 8 e 11, sempre com pelo menos uma página calma entre elas. O Cap. 71 fica livre para a escuta da Parte 2 de *Esperançar*.

**Nada é construído sobre o lavrador ou a lavradora da Vila do Rio** (que substitui Dom Ramiro) nem sobre os nomes provisórios (cozinheira, guarda do portão, preso da gaita): as atividades funcionam com qualquer nome.

### 0.1 Progressão e variedade

- **Do som para a frase:** começo da palavra (som) → sílaba escrita → palavra inteira numa sequência → frase (onde cada palavra começa e termina).
- **Dentro da parte**, nenhuma mecânica se repete: escolha → completar → ordem → separar.
- **Em relação à P4** (escolha-rima, silabas, escolha-pares mínimos, ordem de frase com distratora):
  - **Habilidades:** três são novas na coleção. A **aliteração** nunca apareceu. O **completar com sílaba** existia no motor e nunca foi usado (a P3 completou letras, a P4 montou sílabas). A **separação das palavras** (EF01LP12) nunca foi trabalhada.
  - **Tipos:** metade troca. `completar` e `separar` não estavam na P4; `escolha` e `ordem` continuam, mas com outra habilidade e outro conteúdo.
- **Subida de nível em relação à P4** (`ALFABETIZACAO-RECOMENDACOES.md` §4, "partes do meio"):
  - sílaba CVC com nasal (TAM•BOR) e a troca típica da nasal esquecida (TABOR);
  - palavras que começam igual na `ordem` (CA-FÉ, CA-PA, CAR-TAZ), para obrigar a ler até o fim;
  - frase de 5 palavras sem pista de espaço.
- **Toques:** 3 + 3 + 3 + 7 rodadas ou toques certos. A atividade 4 é a mais longa. Se no teste passar de um minuto, fica só a segunda faixa (§4.8).

### 0.2 Crivo (receita §6.2) e checklist (`ALFABETIZACAO-RECOMENDACOES.md` §5)

| Pergunta | 1 Cozinha | 2 Testemunhas | 3 Xerife | 4 Faixas |
| :--- | :---: | :---: | :---: | :---: |
| Nasce do que acontece na página | ✅ café da manhã antes do rei acordar | ✅ cada testemunha promete ir junto | ✅ as ordens cumpridas do jeito do povo | ✅ a marcha das lanternas |
| Ajuda um personagem | ✅ a cozinha (e o ajudante mais novo) | ✅ Mariana | ✅ o povo do palácio | ✅ as crianças das aldeias |
| A cena muda de verdade | ✅ a bandeja enche | ✅ as testemunhas entram no grupo | ✅ cada trapalhada aparece | ✅ as faixas sobem e as lanternas acendem |
| Treina uma habilidade nomeada | ✅ | ✅ | ✅ | ✅ |
| Curta, o erro dá dica falada e não recomeça | ✅ | ✅ | ✅ | ✅ (7 toques; ver §4.8) |
| Só se acerta lendo ou ouvindo os sons | ✅ a distratora de sentido (XÍCARA, CESTA, MESA) obriga a ouvir o começo | ✅ a figura diz qual é a palavra; só o som decide a sílaba | ✅ as três palavras certas começam com CA | ✅ é preciso casar o som com as letras |
| Nenhum emoji decide a resposta | ✅ as opções não têm emoji | ✅ figura recortada da cena (o 🥁 só como reserva) | ✅ cartões sem emoji | ✅ |

---

## 1. Atividade 1: Cap. 62, *Quem Acorda Antes do Rei* (pág. 3)

### 1.1 O que a criança faz

Na cozinha do palácio, de madrugada, quem trabalha cedo brinca baixinho, para não acordar o rei, de guardar **cada coisa num lugar que começa com o mesmo som**. A faixa mostra a frase com lacuna: "O **CAFÉ** vai na ___!". A voz lê a frase e pergunta "Qual palavra começa com cá, igualzinho a café?". A criança lê três palavras e toca na que começa com o mesmo som.

### 1.2 Por que nasce da história

- O Cap. 62 mostra que, antes de o rei acordar, quem faz o palácio funcionar já está de pé: padeiro, cozinheiras, lavadeiras, cavalariço, criada.
- A criança ajuda essa gente a pôr o café da manhã na bandeja. A brincadeira é coisa do povo, trazida das aldeias (decisão 3 do humano: o palácio também é do povo).
- Na última rodada, a cozinheira põe um pedacinho de bolo na boca do ajudante mais novo: quem acorda antes do rei também merece café da manhã.
- O refrão cantarolado e a Rainha parando para ouvir entram na última gravura.

**Pedido para a redação (fase 1b):**
- incluir a brincadeira numa frase curta, por exemplo: "Para espantar o sono sem acordar ninguém, brincavam de guardar cada coisa num lugar que começa com o mesmo som";
- citar café, banana e bolo.

As palavras-chave sugeridas (CAFÉ, BANANA, BOLO) são as palavras-alvo, não as respostas, como a VELA da P4.

### 1.3 O que treina

- **Aliteração** (EF01LP09, EF01LP13): comparar o som da **sílaba inicial**. Em cada par, a palavra-alvo e a certa começam com a mesma sílaba: CA-FÉ/CA-NE-CA, BA-NA-NA/BA-CI-A, BO-LO/BO-CA.
- Em cada rodada:
  - **uma distratora serve no sentido, mas não no som** (XÍCARA, CESTA, MESA). É ela que ensina a ouvir o começo em vez de escolher pelo significado;
  - **a outra é parecida no som** (GAVETA: troca C/G; PATA: troca P/B) ou **rima com a certa** (TOCA × BOCA). A rima foi treinada na P3 e na P4, e a dica mostra que **começo igual não é o mesmo que rima**.

### 1.4 Tipo no motor

`escolha` (já existe), sem tipo novo.

Sugestão opcional, uma extensão de poucas linhas: o campo **`inicio`**, espelho de `rima`. No acerto, ele colore o **comecinho** comum nas duas palavras (**CA**FÉ · **CA**NECA), como `marcarRima` colore o final. Enquanto o motor não o conhecer, o campo é ignorado sem quebrar nada.

### 1.5 Configuração (`cartoes`)

```js
comandoAtividade: 'Ajude a cozinha do palácio a arrumar o café da manhã antes de o rei acordar! Escute o começo de cada palavra e escolha a que começa com o mesmo som.',
// …
cena: {
    real: 'p3-real.webp', emoji: '☕',
    alt: 'Na cozinha do palácio, de madrugada, à luz de uma lamparina, a cozinheira, o padeiro e um ajudante pequeno arrumam uma bandeja ainda vazia, enquanto uma lavadeira passa com um cesto de roupa',
    legendaReal: '☕ Antes do Rei Acordar, a Cozinha Já Trabalha',
    precarregar: ['p3-stage-1.webp', 'p3-stage-2.webp', 'p3-stage-3.webp'],
    // A gravura mostra a resposta (caneca, bacia, boca): a narração não conduz as etapas
    narracaoEtapas: false,
    realCena: (st) => {
        const n = st.usados.size;
        if (n === 0) return null;
        const etapas = [null, 'p3-stage-1.webp', 'p3-stage-2.webp', 'p3-stage-3.webp'];
        const legendas = [
            null,
            '☕ Café Quentinho na Caneca!',
            '🍌 Bananas na Bacia, em Cima da Mesa!',
            '🍰 Um Pedacinho de Bolo para Quem Acorda Cedo!'
        ];
        return { src: etapas[n], legenda: legendas[n] };
    },
    cartoes: {
        tipo: 'escolha',
        rotulo: '☕ Brincadeira do começo igual:',
        itens: [
            {
                id: 'cafe', emoji: '☕', inicio: 'CA',
                frase: 'O CAFÉ vai na ___!',
                pista: 'Na cozinha, a brincadeira é guardar cada coisa num lugar que começa com o mesmo som! O café vai na... Qual palavra começa com cá, igualzinho a café?',
                fala: 'O café vai na caneca! Ca... fé, ca... ne... ca: começam igualzinho!',
                opcoes: [
                    { texto: 'XÍCARA', dica: 'Na xícara? Café vai na xícara, sim, mas xícara começa com xi! A brincadeira é o começo igual: ca... fé. Procure o cá!' },
                    { texto: 'CANECA', certa: true },
                    { texto: 'GAVETA', dica: 'Na gaveta? O café ia molhar as colheres! E gaveta começa com gá, não com cá. Escute de novo: ca... fé!' }
                ]
            },
            {
                id: 'banana', emoji: '🍌', inicio: 'BA',
                frase: 'A BANANA vai na ___!',
                pista: 'Agora a banana! A banana vai na... Qual palavra começa com bá, igualzinho a banana?',
                fala: 'A banana vai na bacia! Ba... na... na, ba... ci... a: começam igualzinho!',
                opcoes: [
                    { texto: 'CESTA', dica: 'Na cesta? Banana fica na cesta, sim, mas cesta começa com cê! Escute o começo: ba... na... na. Procure o bá!' },
                    { texto: 'PATA', dica: 'Na pata? Pata é o pé do pato! E pata começa com pá, de pato. Banana começa com bá, de bola!' },
                    { texto: 'BACIA', certa: true }
                ]
            },
            {
                id: 'bolo', emoji: '🍰', inicio: 'BO',
                frase: 'O BOLO vai na ___!',
                pista: 'E o bolo quentinho? O bolo vai na... Qual palavra começa com bô, igualzinho a bolo?',
                fala: 'O bolo vai na boca! Bo... lo, bo... ca: começam igualzinho! Quem acorda antes do rei também merece um pedacinho de bolo!',
                opcoes: [
                    { texto: 'BOCA', certa: true },
                    { texto: 'MESA', dica: 'Na mesa? O bolo fica na mesa, sim, mas mesa começa com mê! Escute: bo... lo. Procure o bô!' },
                    { texto: 'TOCA', dica: 'Na toca? Toca é a casinha do coelho! Toca termina igual a outra palavra, mas agora a brincadeira é o começo: to... ca começa com tô, e bolo começa com bô!' }
                ]
            }
        ]
    }
}
```

### 1.6 Palavras, distratoras e por quê

| Rodada | Certa | Distratora de sentido | Distratora de som |
| :--- | :--- | :--- | :--- |
| CAFÉ | CANECA | XÍCARA (café vai na xícara, mas começa com xi) | GAVETA (troca C/G) |
| BANANA | BACIA | CESTA | PATA (troca P/B) |
| BOLO | BOCA | MESA | TOCA (rima com a certa: começo ≠ rima) |

- Todas as opções são femininas, para o artigo "na" não denunciar a resposta.
- Todas são palavras do dia a dia, de 2 ou 3 sílabas CV.

**Conferência de que nunca há duas certas:**
- XÍCARA começa com /ʃ/, não com /k/.
- Nenhuma distratora começa com BA ou BO.
- BOLO e BOCA têm ambos o ô fechado.

### 1.7 Cena (para o ilustrador)

- **Base:** cozinha de pedra do palácio de madrugada, luz de lamparina e janela ainda escura. A cozinheira, o padeiro e o ajudante mais novo, sonolento, estão em volta de uma bandeja vazia; uma lavadeira passa ao fundo com um cesto de roupa. Todos vêm das aldeias: roupas simples e elenco plural.
- **Etapa 1:** uma caneca de café fumegante na bandeja; a cozinheira sorri com o dedo nos lábios (silêncio).
- **Etapa 2:** uma bacia de bananas na mesa, carregada pelo ajudante.
- **Etapa 3:** a cozinheira põe um pedacinho de bolo na boca do ajudante, e todos riem baixinho. Na porta, a **Rainha Leonor** parou para ouvir o refrão que alguém cantarola (notas musicais pequenas no ar, sem texto). Pela fresta de outra porta, o rei ronca nas almofadas, só sugerido.
- **Sem texto pintado** na arte.

---

## 2. Atividade 2: Cap. 65, *As Testemunhas* (pág. 6)

### 2.1 O que a criança faz

Mariana, perita, escreve no papel a **lista das testemunhas**, com o que cada uma vai contar ao rei. A faixa mostra a palavra da vez com **uma sílaba faltando** (**_ _ F R E**) e a figura do objeto. A criança fala a palavra devagarinho e toca no pedacinho que falta, entre três sílabas. No acerto, a sílaba voa até a lacuna e a voz lê a palavra.

### 2.2 Por que nasce da história

A escaleta diz que cada testemunha conta o que sabe e promete ir junto. Cada palavra é a lembrança concreta de uma delas:
- **COFRE**: Mestra Helena guardou a Flecha de Ouro no cofre dela (P3).
- **FITA**: os dois guardas que ficaram enrolados nas fitas vermelhas da festa (P2, Cap. 19).
- **TAMBOR**: o juiz do torneio, que rufou o tambor ("Bem no meio!", P2).

É **retomada com orgulho**, como a assinatura da carta: a criança reconhece objetos de partes anteriores. Uma lista escrita de testemunhas é também mais uma prova, coerente com o olhar de perita de Mariana.

**Pedido para a redação:**
- Mariana anota a lista;
- as testemunhas aparecem na ordem **Helena → guardas → juiz**: a escaleta só enumera, e essa ordem fecha com o "tum, tum, tum" do tambor;
- COFRE, FITA e TAMBOR aparecem no texto.

### 2.3 O que treina

**Sílaba que falta** (EF01LP06, EF01LP08): ouvir a sílaba e achar a escrita dela, com distratoras que são **trocas típicas** do português (Zorzi):
- C/G (GOFRE);
- C/T, letras parecidas no desenho (TOFRE; até 2026-12-30 era a troca de vogal, com CA, que formava palavra ofensiva);
- T/D (FIDA);
- R/L, que aqui forma a palavra real FILA, com dica engraçada;
- **a nasal esquecida** (TABOR), erro clássico da escrita inicial.

A lacuna muda de lugar: começo (CO), fim (TA), começo com CVC nasal (TAM). A dificuldade sobe de CV para CVC.

### 2.4 Tipo no motor

`completar`. Sílaba em `falta` já é suportada (`Texto.lacunaDoCompletar`: a lacuna fica com a largura da sílaba).

Para a engenharia conferir no teste:
- se as cartas da bandeja (`.carta-letra`) cabem sílabas de 3 letras (TAM, DAM) nas duas orientações;
- se a dica com uma opção mais curta que a lacuna (TA na lacuna de TAM) sai certa.

As dicas são próprias (`dicas`), então a dica padrão não é usada.

### 2.5 Configuração (`cartoes`)

```js
comandoAtividade: 'Ajude Mariana a escrever a lista das testemunhas! Fale a palavra bem devagarinho e toque no pedacinho que falta.',
// …
cena: {
    real: 'p6-real.webp', emoji: '🗣️',
    alt: 'Mariana, com a bolsinha de couro na cintura, segura uma folha e uma pena; à volta dela, ainda indecisas, estão Mestra Helena, dois guardas e o juiz do torneio',
    legendaReal: '🗣️ Quem Viu de Perto Vai Contar ao Rei',
    precarregar: ['p6-stage-1.webp', 'p6-stage-2.webp', 'p6-stage-3.webp'],
    // A criança escreve a lista: a narração não conduz as gravuras (roubaria a atividade)
    narracaoEtapas: false,
    realCena: (st) => {
        const n = st.usados.size;
        if (n === 0) return null;
        const etapas = [null, 'p6-stage-1.webp', 'p6-stage-2.webp', 'p6-stage-3.webp'];
        const legendas = [
            null,
            '🔒 Mestra Helena: "A Flecha Está no Meu Cofre!"',
            '🎀 Os Guardas da Fita: "Nós Vimos Tudo!"',
            '🥁 O Juiz Rufa o Tambor: "Eu Vou Junto!"'
        ];
        return { src: etapas[n], legenda: legendas[n] };
    },
    cartoes: {
        tipo: 'completar',
        rotulo: '📝 A lista das testemunhas:',
        ordem: ['cofre', 'fita', 'tambor'],
        itens: [
            { id: 'cofre', palavra: 'COFRE', silabas: 'CO • FRE', falta: 'CO', posicao: 0,
              figura: 'p6-fig-cofre.webp', emoji: '🔒', opcoes: ['CO', 'GO', 'TO'],
              dicas: {
                  GO: 'Com GO, fica gofre! Gofre é palavra de mentirinha! Escute de novo: co... fre... cofre! Começa com o som de casa.',
                  TO: 'Com TO, fica tofre! Tofre não existe! Escute bem o comecinho: có... fre... cofre!'
              } },
            { id: 'fita', palavra: 'FITA', silabas: 'FI • TA', falta: 'TA', posicao: 2,
              figura: 'p6-fig-fita.webp', emoji: '🎀', opcoes: ['TA', 'DA', 'LA'],
              dicas: {
                  DA: 'Com DA, fica fida! Fida não existe! Escute de novo: fi... ta... fita! Termina com o som de tatu.',
                  LA: 'Com LA, fica fila! Fila é gente esperando a vez, não enrola guarda nenhum! Escute de novo: fi... ta... fita!'
              } },
            { id: 'tambor', palavra: 'TAMBOR', silabas: 'TAM • BOR', falta: 'TAM', posicao: 0,
              figura: 'p6-fig-tambor.webp', emoji: '🥁', opcoes: ['TAM', 'DAM', 'TA'],
              dicas: {
                  DAM: 'Com DAM, fica dambor! Dambor não existe! Escute de novo: tam... bor... tambor! Começa com o som de tatu.',
                  TA: 'Com TA, fica tabor! Faltou o som que sai pelo nariz: taaam! Escute: tam... bor... tambor!'
              } }
        ]
    }
}
```

### 2.6 Pista, figuras e fala

- **Pista:**
  - a **figura recortada da própria cena** (`figura`): o cofre de ferro da ourives, o rolo de fita vermelha e o tambor do juiz;
  - as letras visíveis da palavra;
  - o comando lido pelo 🔊.
- **Emojis só como reserva**, enquanto a arte não existe. 🥁 TAMBOR passa no teste dos três adultos; 🎀 (lê-se "laço") e 🔒 não passam, por isso **a figura recortada é obrigatória** antes de publicar.
- **Fala no acerto** (do motor): sílabas e palavra ("co... fre... cofre!"). A frase de cada testemunha fica na legenda da etapa; se a engenharia quiser falá-la, ela entra como fala do acerto, num pedido à parte.

### 2.7 Cena

- **Base:** um canto da oficina de Mestra Helena (ou uma praça da vila) ao entardecer. Mariana segura uma folha e uma pena; as testemunhas estão ao fundo, hesitantes. Pano verde no braço de Mariana.
- **Etapa 1:** Mestra Helena dá um passo à frente com a chave do cofre (a Flecha de Ouro brilhando lá dentro) e um pano verde no pulso.
- **Etapa 2:** os dois guardas da P2 entram juntos, rindo sem graça, um deles com um rolo de fita vermelha no ombro.
- **Etapa 3:** o juiz rufa o tambor, todos juntos e de pano verde, e Mariana dobra a lista e guarda na bolsinha.
- **Recortes `p6-fig-*.webp`** (cofre, fita, tambor) com fundo transparente, tirados das próprias gravuras.

---

## 3. Atividade 3: Cap. 67, *A Verdade Corre Pelos Corredores* (pág. 8)

### 3.1 O que a criança faz

A narração conta a manhã do Xerife cumprida "do jeito do povo", e as gravuras seguem a narração. Depois, a criança toca nas trapalhadas **na ordem do dia**, da manhã até a rua: **CAFÉ** (chega com sal) → **CAPA** (volta da lavanderia com cheiro de cavalo molhado) → **CARTAZ** (pregado de cabeça para baixo). Cada palavra entra na faixa e é falada.

Uma quarta palavra, **COROA**, não entra: com o rei e a Rainha ninguém brinca (decisão 8 do humano).

No fim, a fala celebra as três peças e lembra que o povo, bem sério, só cantarolava o refrão (ninguém do povo mente: decisão do coordenador sobre o parecer de diversidade).

### 3.2 Por que nasce da história

- É o coração cômico da parte: as ordens do Xerife cumpridas do jeito do povo.
- A ordem é a da manhã de qualquer pessoa (tomar café, vestir-se, sair à rua), então dá para **pensar** a sequência além de lembrar dela.
- A distratora **COROA** pede compreensão de uma regra que o próprio texto deixa clara: o rei e a Rainha comem normal.

**Pedido para a redação:**
- contar as três trapalhadas **nesta ordem** e com estas palavras (café, capa, cartazes ou cartaz);
- dizer explicitamente que o café do rei e da Rainha chegou normal;
- as outras peças da escaleta (suco salgado, bife doce, bota com ninho, ronda de caracol) podem ficar como enfeite curto, sem disputar com as três.

### 3.3 O que treina

- **Sequência da história e localização de informação** (EF15LP03).
- **Decodificação até o fim da palavra** (EF12LP01): as três palavras certas começam com **CA** (CA-FÉ, CA-PA, CAR-TAZ), e a distratora com **CO**. O chute pela primeira letra não funciona (Ehri), e a dica de cada cartão fora da hora manda ler até o fim.

**Diferença para a `ordem` da P4:** lá se montava uma frase (sintaxe); aqui as palavras soltas seguem a ordem do tempo, e a dificuldade está em decodificar palavras parecidas.

### 3.4 Tipo no motor

`ordem` com distratora (já existe). Ao completar, uma `acao` fala o fecho, como o `celebrarFugaRiacho` da P4.

### 3.5 Configuração (`cartoes` e `acoes`)

```js
comandoAtividade: 'Leia os cartões e toque no que aconteceu no dia atrapalhado do Xerife, da manhã até a rua. Cuidado: uma palavra não entra!',
// …
cena: {
    real: 'p8-real.webp', emoji: '😤',
    alt: 'Num salão do palácio de manhã, o Xerife se senta diante de uma bandeja de café enquanto criados e guardas passam com cara de inocentes',
    legendaReal: '😤 Uma Manhã Muito Estranha para o Xerife',
    precarregar: ['p8-stage-1.webp', 'p8-stage-2.webp', 'p8-stage-3.webp'],
    // Gravuras sequenciais conduzidas pela narração (Issue #78). Ids a preencher depois da redação:
    narracaoEtapas: [
        { frase: 'p8-sX', palavra: 'café' },
        { frase: 'p8-sY', palavra: 'capa' },
        { frase: 'p8-sZ', palavra: 'cartazes' }
    ],
    realCena: (st) => {
        const n = st.usados.size;
        if (n === 0) return null;
        const etapas = [null, 'p8-stage-1.webp', 'p8-stage-2.webp', 'p8-stage-3.webp'];
        const legendas = [
            null,
            '☕ Pfff! Café com Sal!',
            '🐴 A Capa Roxa com Cheiro de Cavalo Molhado!',
            '🙃 Cartazes de Cabeça para Baixo!'
        ];
        return { src: etapas[n], legenda: legendas[n] };
    },
    cartoes: {
        tipo: 'ordem',
        faixaVazia: 'A manhã do Xerife, na ordem:',
        ordem: ['cafe', 'capa', 'cartaz'],
        // COROA é a distratora (compreensão: as peças são só com o Xerife). CAFÉ, CAPA e CARTAZ começam com CA: só lendo até o fim.
        itens: [
            { id: 'capa', palavra: 'CAPA', emoji: '🧥', dica: 'Essa é ca... pa, capa! Leia até o fim. A capa vem depois: logo cedinho, o Xerife toma o... ca... fé!' },
            { id: 'coroa', palavra: 'COROA', emoji: '👑', dica: 'Coroa? A coroa é do rei, e com o rei e a Rainha ninguém brinca! As trapalhadas são só com o Xerife.' },
            { id: 'cafe', palavra: 'CAFÉ', emoji: '☕' },
            { id: 'cartaz', palavra: 'CARTAZ', emoji: '🙃', dica: 'Car... taz! Os cartazes ficam lá fora, na praça. O Xerife só sai depois de tomar o café e vestir a capa!', acao: 'celebrarJeitoDoPovo' }
        ]
    }
}
// …
acoes: {
    celebrarJeitoDoPovo: (api) => {
        const st = api && api.estado;
        setTimeout(() => {
            if (!st || !st.completo) return;
            const sec = typeof document !== 'undefined' && document.getElementById('page-8');
            if (sec && sec.classList.contains('page-hidden')) return;
            if (api && typeof api.falar === 'function') {
                api.falar('Café com sal, capa com cheiro de cavalo e cartaz de cabeça para baixo! E o povo, bem sério, só cantarolava o refrão!');
            }
            if (api && typeof api.som === 'function') api.som('fanfare');
        }, 1100);
    }
}
```

### 3.6 Palavras e dicas

| Cartão | Papel | Dica falada (quando tocado fora da hora) |
| :--- | :--- | :--- |
| CAFÉ | 1º | (sempre o primeiro) |
| CAPA | 2º | "Essa é ca... pa, capa! Leia até o fim…" (aponta a confusão com CAFÉ) |
| CARTAZ | 3º | "Car... taz! Os cartazes ficam lá fora…" |
| COROA | distratora | "A coroa é do rei, e com o rei e a Rainha ninguém brinca!" |

- Os emojis dos itens de `ordem` não aparecem nos cartões (só nas faíscas), como na P3 e na P4.
- **Fala final:** a da `acao`, acima.

### 3.7 Cena

- **Base:** o Xerife no salão do palácio de manhã (ele mora lá desde a P4, sem explicação), diante de uma bandeja de café. Uma criada assobia olhando para o teto, e um guarda está em posição de sentido, com cara de anjo.
- **Etapa 1:** o Xerife cospe o café (borrifo cômico). Ao fundo, na mesa do rei e da Rainha, tudo normal.
- **Etapa 2:** o Xerife veste a capa roxa e tapa o nariz; linhas de cheiro e um cavalo espiando pela janela.
- **Etapa 3:** na praça, os cartazes "Procura-se" estão de cabeça para baixo. O Xerife entorta a cabeça para ler, e um guarda cantarola, olhando para o céu, com uma folha voando.
- **Os cartazes sem texto legível** (só o desenho invertido de um rosto), para evitar letra errada da IA.

---

## 4. Atividade 4: Cap. 70, *Lanternas na Estrada* (pág. 11)

### 4.1 O que a criança faz

À noite, as aldeias se reúnem com lanternas para a marcha. As crianças pintaram **duas faixas verdes** com versos do refrão de *Esperançar* (que todos já cantam desde o Cap. 59), mas com tanta pressa que **as letras ficaram grudadas**: **ÉDARAMÃO**.

A voz lê o verso devagar, e a criança **toca na última letra de cada palavra** para abrir um espacinho. Em cada espaço certo, a palavra que ficou inteira acende e é lida.

Na primeira faixa (É DAR A MÃO), ela descobre que **É** e **A** são palavras sozinhas, de uma letra só. Na segunda (JUNTOS TEMOS FORÇA DE MAR), separa uma frase de cinco palavras.

A cada faixa pronta, ela sobe e uma fila de lanternas acende na estrada.

### 4.2 Por que nasce da história

- O Cap. 70 é a véspera do portão: Mariana na frente, os lavradores e as testemunhas, as aldeias com lanternas e panos verdes.
- A faixa precisa estar legível para o reino inteiro ler na marcha; a criança ajuda as crianças das aldeias.
- O verso é o refrão que a criança já conhece (reconhecimento e orgulho, como no padrão ouro). Não adianta a Parte 2 da canção: só usa versos do refrão, já cantado na P4.
- A gravura final liga a cela: da janela, o bando vê as faixas e as luzes passarem.

**Pedido para a redação:**
- incluir as duas faixas pintadas às pressas pelas crianças;
- citar os versos "é dar a mão" e "juntos temos força de mar".

### 4.3 O que treina

**Separação das palavras na escrita por espaços** (EF01LP12), habilidade da BNCC do 1º ano que a coleção nunca trabalhou. Ataca os dois erros mais típicos de quem começa a escrever:
- a **hipossegmentação** (DARA, DEMAR: juntar palavras curtas, como em "derrepente" e "agente");
- a **hipersegmentação** por sílaba (TE MOS, JUN TOS).

As dicas ensinam a diferença entre **pedacinho (sílaba)** e **palavra**, e que uma letra sozinha pode ser palavra.

### 4.4 Tipo no motor

**`separar` (novo).** Especificação no §5. Ganho claro:
- é a única forma de treinar EF01LP12;
- é a ponte natural entre ler palavras e ler frases;
- usa o mesmo esqueleto de rodadas da `escolha` e do `silabas` (faixa, voz, dica, ajuda depois de 2 erros, `realCena` por `st.usados.size`).

Se o humano preferir não programar agora, há um plano B no §6.

### 4.5 Configuração (`cartoes`)

```js
comandoAtividade: 'As crianças pintaram as faixas com tanta pressa que as palavras ficaram grudadas! Leia devagarinho e toque na última letra de cada palavra para abrir um espacinho.',
// …
cena: {
    real: 'p11-real.webp', emoji: '🏮',
    alt: 'À noite, numa estrada de terra entre colinas, famílias das aldeias com lanternas ainda apagadas e panos verdes no braço; à frente, crianças seguram duas faixas verdes enroladas; ao longe, a cadeia com uma janelinha acesa',
    legendaReal: '🏮 As Aldeias se Juntam na Estrada',
    precarregar: ['p11-stage-1.webp', 'p11-stage-2.webp'],
    // A criança separa as palavras: a narração não conduz as gravuras
    narracaoEtapas: false,
    realCena: (st) => {
        const n = st.usados.size;
        if (n === 0) return null;
        const etapas = [null, 'p11-stage-1.webp', 'p11-stage-2.webp'];
        const legendas = [
            null,
            '🤝 "É Dar a Mão": a Primeira Faixa Sobe!',
            '🏮 "Juntos Temos Força de Mar": a Estrada Inteira se Acende!'
        ];
        return { src: etapas[n], legenda: legendas[n] };
    },
    cartoes: {
        tipo: 'separar',   // NOVO (§5)
        rotulo: '🏮 As faixas das crianças:',
        itens: [
            {
                id: 'mao', emoji: '🤝',
                frase: 'É DAR A MÃO',
                pista: 'As letras da faixa ficaram todas grudadas! Escute: é... dar... a... mão. Toque na última letra de cada palavra.',
                fala: 'É dar a mão! Quatro palavras: é, dar, a, mão. O é e o a também são palavras, pequenininhas!',
                // chave = quantas letras ficam antes do espaço errado (contando só letras)
                dicas: {
                    2: 'Éd? Não tem palavra éd! O é é uma palavrinha de uma letra só. Toque logo nele!',
                    3: 'Da... e ra? Escute: é... dar... a... mão. Dar termina com o som de erre!',
                    6: 'Mão é uma palavra inteirinha, não se separa! Escute: mão.',
                    7: 'Mão é uma palavra inteirinha, não se separa! Escute: mão.'
                }
            },
            {
                id: 'mar', emoji: '🌊',
                frase: 'JUNTOS TEMOS FORÇA DE MAR',
                pista: 'Agora a faixa grande! Escute: juntos... temos... força... de... mar. Toque na última letra de cada palavra.',
                fala: 'Juntos temos força de mar! Sozinho eu sou uma gotinha, mas juntos somos um mar de gente!',
                dicas: {
                    3: 'Jun... tos é uma palavra só, com dois pedacinhos: juntos! Os pedacinhos ficam grudados.',
                    8: 'Te... mos é uma palavra só: temos! Pedacinho não é palavra. Escute de novo: temos.',
                    14: 'For... ça é uma palavra só: força! Os pedacinhos ficam juntos.',
                    17: 'D sozinho não é palavra! A palavrinha é de: d, e. Toque no e!',
                    19: 'Mar é uma palavra só, curtinha: m, a, r, mar!',
                    20: 'Mar é uma palavra só, curtinha: m, a, r, mar!'
                }
            }
        ]
    }
}
```

Posições certas, que o motor calcula a partir dos espaços de `frase`:
- ÉDARAMÃO: depois das letras 1, 4 e 5;
- JUNTOSTEMOSFORÇADEMAR: depois das letras 6, 11, 16 e 18.

### 4.6 Dica padrão (letra sem dica própria)

O texto.js monta a dica com o pedaço cortado e a frase pausada: "Assim a palavra fica cortada: jun... Escute de novo, devagarinho: juntos... temos... força... de... mar."

### 4.7 Cena

- **Base:** estrada de terra entre colinas à noite, céu estrelado. Famílias das aldeias, plurais, com lanternas ainda apagadas e panos verdes. À frente, crianças seguram duas faixas verdes **sem letras pintadas**: o texto da faixa é a camada HTML do motor, nunca pintado pela IA. Ao longe, a cadeia com a janela da cela acesa.
- **Etapa 1:** a primeira faixa erguida e as lanternas da primeira aldeia acesas.
- **Etapa 2:** a segunda faixa erguida e a estrada inteira de lanternas acesas até o horizonte. Mariana vai na frente com os lavradores e as testemunhas (Helena, os guardas da fita, o juiz com o tambor). No detalhe da janela da cela, o bando sorri, e o guarda da cadeia acena para a própria família na multidão.
- Se a direção de arte quiser a faixa pronta pintada na etapa 2, o texto exato é **JUNTOS TEMOS FORÇA DE MAR**, com conferência letra a letra; o recomendado é a camada HTML.

### 4.8 Duração

São 7 toques certos, a mais longa das quatro. Se no teste em família passar de um minuto, fica só a faixa JUNTOS TEMOS FORÇA DE MAR (4 toques), e o "é" e o "a" sozinhos voltam numa parte futura.

---

## 5. Especificação do tipo novo `separar` (para a engenharia, fase 4)

**Item (= rodada):**
`{ id, frase: 'É DAR A MÃO', pista?, fala?, dicas?: { [letrasAntes]: 'fala' }, emoji? }`.
- A `frase` já vem certa, com espaços: o motor tira os espaços para mostrar a faixa grudada e guarda as posições certas.
- `rotulo` é opcional. A ordem das rodadas é a de `itens`, ou `ordem` se houver.

**Faixa:**
- As letras de `frase`, sem espaços, ficam em caixinhas coladas (o visual de `letra-caixa` do `completar`), numa tira verde de pano.
- Cada letra, menos a última, é um alvo de toque que significa "a palavra termina aqui". Tocar na letra é mais fácil no tablet que mirar a fresta, e a caixa inteira tem pelo menos 44 px.
- Em telas estreitas, a tira pode quebrar só onde já houver um espaço aberto. Antes disso, as letras encolhem até um mínimo legível.
- Um 🔊 lê a `pista`.

**Acerto (letra que termina uma palavra), em qualquer ordem:**
- as caixinhas se afastam e abre-se um espaço, uma bandeirinha vazia;
- cada palavra que ficou fechada dos dois lados ganha cor e é lida (`palavras/<slug>.mp3` se houver; senão, a voz do aparelho);
- quando todos os espaços estão abertos, a voz lê `fala` (ou a frase), a rodada entra em `st.usados`, a gravura avança e, depois de a voz terminar, vem a próxima rodada com a pista lida (como na `escolha`).

**Erro:**
- sem castigo e sem recomeço: a letra balança e a voz diz `dicas[k]`, onde `k` é o número de letras antes do espaço tentado;
- sem dica própria, vale a dica padrão do §4.6;
- depois de 2 erros na rodada, a próxima letra certa que falta brilha de leve.

**Concluída:** `st.usados.size >= itens.length` (para a Imaginação, se a página tiver).

**`narracaoEtapas`:** sempre `false` por padrão, porque a gravura mostra a faixa pronta.

**texto.js e exportação:** `ordemDoSeparar`, `posicoesDoSeparar`, `pistaDoSeparar`, `acertoDoSeparar`, `dicaDoSeparar`. Os tipos de fala exportados são `pista`, `acerto` e `dica`, gravados no estilo `brincadeira`, as mesmas regras para o motor e para `tools/exportar-frases.mjs`.

**Traduções:** cada idioma traz a sua `frase` e as suas `dicas`. O verso traduzido pode ter outra quantidade de palavras, e o `conferir:traducoes` só confere se a frase tem ao menos um espaço.

**Acessibilidade:**
- cada letra com `role="button"` e o rótulo "letra X: a palavra termina aqui?";
- sem animação de afastar com `prefers-reduced-motion`, só o espaço aparecendo.

**Reaproveitamento:** o mesmo tipo serve para bilhetes, placas e cartazes de outras obras (Dom Quixote: a placa da estalagem; outras partes: o recado do pombo).

---

## 6. Plano B (se o tipo novo não for aprovado agora)

- **Atividade 4:** vira `ordem` de frase, com cartões de palavra para montar **JUNTOS TEMOS FORÇA DE MAR** e a distratora **SOZINHO**, com a dica "Sozinho? Sozinho eu sou uma gotinha! Hoje ninguém está sozinho na estrada."
- **Atividade 3:** para não haver duas `ordem` seguidas, vira `escolha` de frase com a pergunta "O que veio no café do Xerife?": O CAFÉ VEIO COM **SAL**. × O CAFÉ VEIO COM **SOL**.
- **O que se perde:**
  - a habilidade EF01LP12;
  - a variedade: as duas mecânicas repetem a P3 e a P4, e só um tipo (`completar`) fica diferente da P4, menos que a metade pedida.

**Recomendo o `separar`.**

---

## 7. O que levar ao humano antes de programar

1. As quatro atividades acima, sobretudo o **tipo novo `separar`**, e o campo opcional `inicio` para colorir o começo comum na aliteração.
2. Os pedidos à redação:
   - a brincadeira do começo igual na cozinha (Cap. 62);
   - a lista de Mariana e a ordem Helena → guardas → juiz (Cap. 65);
   - as três trapalhadas na ordem café → capa → cartazes, e o café do rei normal (Cap. 67);
   - as duas faixas pintadas pelas crianças (Cap. 70).
3. As figuras recortadas `p6-fig-cofre/fita/tambor.webp`, obrigatórias porque 🎀 e 🔒 são ambíguos.
4. O Cap. 63 fica sem atividade, só com a animação do mapa ficando verde, para não colar duas atividades (Caps. 62 e 63 seriam páginas seguidas).
