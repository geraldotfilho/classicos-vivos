# Equipe de tradução para o inglês — fluxo capítulo a capítulo

Como traduzir um livro dos Clássicos Vivos para o inglês com uma equipe de especialistas, **um livro (Parte) por tarefa** e **um capítulo (página) por vez**, para o contexto de cada sessão não crescer demais. Feito para *Robin Hood* (2026-12-17), serve para os outros livros.

> **Para uma sessão nova que vai continuar:** leia este arquivo, o [glossário](traducao/GLOSSARIO-ROBIN-HOOD-EN.md), [`traducao/robin-hood-en/CANCOES.md`](traducao/robin-hood-en/CANCOES.md) e a seção "Traduções" do caderno da Parte anterior (`docs/cadernos/robin-hood-parte-N.md`). Não precisa de mais nada do histórico. O passo a passo está no §7.

Pedido do humano (2026-12-17), nas palavras dele: tradução com "equipe de especialistas, assim como foi feito para a escrita do livro" (tradutores, revisores, alfabetização em inglês com as nuances culturais), "capítulo a capítulo, até a conclusão do livro", "um livro por vez", "em cada tarefa", "para o contexto não crescer demais".

## 1. Onde a tradução mora e como liga no site

- O motor já é bilíngue (AGENTS.md §2.8). O inglês de uma Parte é **um arquivo**: `<livro>/traducoes/parte-N.en.js`. Com ele presente, o seletor de idioma passa a oferecer English e o motor troca texto, palavras-chave, legendas, dicas da cena, atividades e mensagem de fim. Nenhuma mudança no HTML é necessária.
- Depois de criar o arquivo: `npm run build` (o *service worker* passa a guardar o arquivo para leitura offline) e ajustar a descrição da Parte em `assets/js/i18n-site.js` (chave `en`), tirando "in Portuguese for now".
- O que **não** muda com a tradução: imagens, animações, efeitos, **desafios** (*Você sabia?*, quiz: só em português), **canções gravadas** (a página em inglês toca a canção em português até existir a inglesa; ver `CANCOES.md`) e a **narração** (em inglês o motor usa a voz do aparelho até gravarmos a narração inglesa com o Gemini, que é paga: §8).

## 2. Variante: inglês britânico (en-GB)

Decidido em 2026-12-17 e vale para todos os livros de *Robin Hood*:
1. *Robin Hood* é uma lenda inglesa (Nottingham, Sherwood); a criança britânica é o leitor mais natural.
2. A voz de leitura preferida do site para o inglês já é en-GB (`IDIOMAS` no motor) e o *Dom Quixote* em inglês já está em britânico: o site fica coerente.
3. A alfabetização britânica usa *synthetic phonics*, que casa com a divisão silábica das palavras-chave.

Na prática: *colour, grey, neighbour, favourite, Mum, travelling, practise* (verbo); *Mr, Mrs* sem ponto; aspas curvas “ ” nos diálogos (o segmentador de frases trata igual ao travessão do português). Vocabulário britânico quando houver par (*biscuit, jumper, queue*), sem gírias que envelheçam.

## 3. A equipe (papéis)

Cada papel é um subagente com **contexto limpo** que lê só o que a tabela manda. Ninguém lê o capítulo seguinte antes de o atual fechar.

| Papel | Faz | Lê |
| :--- | :--- | :--- |
| `@tradutor-literario-en` | Primeira versão do capítulo, em inglês britânico literário para leitura em voz alta a uma criança de 6–8 anos; mantém voz, humor, ritmo e as palavras-chave | glossário; `pt/pagina-NN.json`; os `en/pagina-*.json` já fechados desta Parte (voz e escolhas); `pt/geral.json` só na primeira página |
| `@alfabetizacao-en` | Palavras-chave: palavra decodificável e da idade, sílabas no padrão do glossário §4, emoji; frases curtas onde o português é curto; atividades (cartões, pedidos, pegadinhas) que funcionem em inglês | glossário; `pt/` e `en/` da página |
| `@adaptacao-cultural-en` | Naturalidade para a criança inglesa: nomes (glossário), expressões, ditados e piadas que precisam de equivalente, medidas, comidas, tratamentos (*Mr, Mrs, Master, Mistress*); nada de anacronismo nem de americanismo | glossário; `pt/` e `en/` da página |
| `@revisor-literario-en` | Aplica as notas dos dois especialistas, decide os conflitos e lê o capítulo "em voz alta": ritmo, humor, falas que soam como gente, sem frase de tradução | mural da página; `pt/` e `en/` da página; páginas `en/` fechadas |
| `@revisor-final-en` | Fidelidade ao português (nada some, nada é inventado), consistência com o glossário e as Partes anteriores, regras técnicas do §5; roda `conferir`; fecha a página | tudo da página; glossário; saída do `conferir` |
| `@letrista-en` (a partir do Livro 4) | Letra inglesa **nova** para cada canção (mesmo sentido e lições, rima e métrica cantáveis), versos citados na prosa e a ficha musical; o Lyria não repete a música, então é música nova | `CANCOES.md`; a letra em português (`<livro>/audio/cancoes/*.json` e o objeto `CANCOES` no HTML da Parte); a ficha musical do caderno |
| coordenador (a sessão da tarefa) | Prepara, chama os papéis na ordem, guarda o mural, monta, publica, registra | este arquivo e o resumo de cada papel |

O coordenador **não** reescreve o texto por conta própria: quando discorda, devolve ao papel responsável com a observação.

## 4. Fluxo de um capítulo

```
pt/pagina-NN.json ──▶ @tradutor-literario-en ──▶ en/pagina-NN.json (rascunho)
                                     │
            ┌────────────────────────┴───────────────────────┐
            ▼                                                ▼
   @alfabetizacao-en (notas)                    @adaptacao-cultural-en (notas)
            └──────────────────┬─────────────────────────────┘
                               ▼  mural/pagina-NN.md
                  @revisor-literario-en (aplica e lapida)
                               ▼
                  @revisor-final-en (fidelidade, glossário, conferir) ──▶ página fechada
```

- Um capítulo só começa quando o anterior está fechado (o tradutor lê as páginas fechadas para manter a voz).
- Os dois especialistas rodam em paralelo e **só escrevem notas** no mural (não mexem no `en/`). O revisor literário aplica. O revisor final pode corrigir diretamente o que for técnico ou de fidelidade e anota no mural.
- Se surgir decisão nova de nome, termo ou palavra-chave, quem decidiu escreve no mural e o revisor final passa para o **glossário** antes de fechar a página.
- As rodadas internas não vão para o humano. Ele lê o resultado no site.

### Arquivos de trabalho (versionados)

```
docs/traducao/robin-hood-en/
  CANCOES.md                    inventário das canções e versos citados
  parte-N/
    pt/pagina-NN.json           fonte, gerada pela ferramenta (não editar)
    pt/geral.json               obra, fim e textos gerais da Parte
    en/pagina-NN.json           a tradução da página (o que a equipe escreve)
    en/geral.json               obra, fim e textos gerais em inglês
    mural/pagina-NN.md          notas e decisões de cada papel, por página
```

Formato de `en/pagina-NN.json`:

```json
{
  "hash": "copiar de pt/pagina-NN.json",
  "capitulo": "Chapter 3",
  "titulo": "…",
  "texto": "parágrafos separados por linha em branco, como no português",
  "textos": { "texto exato em português": "tradução" }
}
```

- `capitulo` só quando o português tem. **Cartões** (AGENTS.md §2.8): atividade `ordem` **sempre** leva `cartoes: { ordem, itens }` no idioma (um objeto, que o motor junta por cima do original, como em `dom-quixote/traducoes/parte-3.en.js`), com os mesmos `id` e a `palavra` em inglês; `pedido` e `completar` levam quando mudam em inglês (outras pegadinhas, outra letra que falta). Nos demais tipos, a palavra de cada cartão vem do dicionário `textos`. O `npm run conferir:traducoes` acusa o que faltar.
- `en/geral.json`: `{ "obra": "Robin Hood", "fim": { "mensagem": "…", "proximaRotulo": "…" }, "textos": { "<mensagem em pt>": "<mensagem en>", "<proximaRotulo pt>": "<en>" } }`.

### Ferramenta (`tools/traducao-capitulos.mjs`)

```
node tools/traducao-capitulos.mjs preparar robin-hood N en       # gera pt/ e as pastas (uma vez por Parte)
node tools/traducao-capitulos.mjs conferir robin-hood N en [NN]   # confere uma página ou todas
node tools/traducao-capitulos.mjs montar   robin-hood N en       # junta en/ em robin-hood/traducoes/parte-N.en.js e confere
npm run conferir:traducoes                                       # conferência geral do site (0 erro, 0 aviso)
```

Antes de `preparar`, rode `npm run exportar:traducoes` para a fonte `docs/traducao/fonte-robin-hood-parte-N.json` estar em dia com o HTML.

## 5. Regras técnicas (o revisor final confere todas)

1. **Mesmo número de parágrafos** que o português (linha em branco entre eles). Nas páginas com `sincronia` no `pt/pagina-NN.json`, também **o mesmo número de frases em cada parágrafo**: a animação da cena dispara pela frase `pN-sK` (número da frase na página) e um desalinhamento faz a cena acontecer na frase errada. O `conferir` acusa.
2. Âncoras `{frase, palavra}` da sincronia: a palavra (traduzida pelo dicionário `textos`, que é **um só por Parte**: a mesma chave portuguesa não pode ter duas traduções na Parte inteira; ver a regra do dicionário único no glossário) tem de aparecer **naquela frase** em inglês. Uma `tocavel` (trecho que a criança toca na sincronia) também passa pelo dicionário e é procurada como palavras inteiras no parágrafo.
3. Palavras-chave `{{WORD|SY • LLA • BLES|emoji}}`: mesma quantidade e mesma ordem do português; palavra em MAIÚSCULAS; as sílabas, juntas, formam a palavra; a mesma palavra aparece nas dicas da cena (`hotspot`) do dicionário `textos`.
4. Diálogo com aspas curvas “ ”; fala interrompida pela narração continua com aspas (“Run!” said Robin. “Now!”).
5. Atividades: `ordem` e `pedido` traduzem os `rotulo` dos cartões; os `id` ficam. Pegadinhas de um pedido continuam parecidas com a resposta certa **em inglês** (pela forma ou pelo som), e isso pode trocar a palavra: decisão do `@alfabetizacao-en`, registrada no mural.
6. Nada de ponto em abreviação no meio da frase (*Mr*, não *Mr.*): o leitor de voz e o segmentador cortam a frase no ponto.
7. Não acrescentar nem tirar acontecimentos. Explicação a mais, só se o português também explica (é um livro para criança aprender a ler; a explicação já está lá quando é necessária).

## 6. Regras de cuidado

- **Nada da API paga** (Gemini/Lyria: narração, músicas, imagens) sem o sim do humano ao gasto (AGENTS.md §2.7). A chave fica no Claude Code dele. A tarefa deixa o passo e o custo previsto no RETOMADA.
- Subagentes não falam com o humano (nenhuma ferramenta `mcp__hearthbot__`); devolvem o resultado ao coordenador.
- Um livro por tarefa. Ao fechar, a tarefa registra no caderno da Parte (§8 "Traduções") e no RETOMADA o que a próxima precisa saber, e para.

## 7. Passo a passo de uma tarefa (Livro N)

1. Ler este arquivo, o glossário, `CANCOES.md` e a seção "Traduções" do caderno da Parte N−1.
2. `npm run exportar:traducoes` e `node tools/traducao-capitulos.mjs preparar robin-hood N en`.
3. Para cada página, da capa (`00`) à última: rodar o fluxo do §4 com os prompts do §9, uma página de cada vez.
4. Escrever `en/geral.json` (o revisor literário escreve a mensagem de fim; o revisor final confere).
5. Se a Parte tem canções: `@letrista-en` escreve as letras e fichas, que vão num Claude Doc para o humano aprovar. Nada vai ao Lyria. Atualizar `CANCOES.md`.
6. `montar`, `npm run conferir:traducoes` (0 erro, 0 aviso), `npm run build`, descrição da Parte em `assets/js/i18n-site.js`.
7. Conferir no navegador local uma página com atividade e uma com sincronia, em English.
8. Caderno (§8 Traduções) e RETOMADA; commit no ramo da tarefa e merge na `main` (AGENTS.md §0.4/§6).

## 8. Narração e músicas em inglês (Robin Hood: feitas em 2026-12-22)

- **Robin Hood:** os 6 livros estão narrados em inglês; elenco em `robin-hood/audio/narracao-en/elenco.json`, conferência e pontos de escuta em `docs/narracao/qa-robin-hood-en.md`, método sem Whisper em `docs/TODO-NARRACAO.md` §13. Para outro livro, vale o que segue.
- **Narração inglesa** por Parte: `npm run gravar:narracao` no Claude Code do humano, com a chave; referência de custo em `docs/narracao/gastos.csv` e RECEITA §6.7 (cerca de US$ 0,08 a 0,26 por Parte por idioma). Precisa de elenco de vozes em inglês (nomes como *Cauã* com pronúncia anotada).
- **Canções** (Partes 4 a 6): música nova no Lyria **só depois** de o humano aprovar a letra inglesa e autorizar o gasto. Integração: os controladores das páginas com canção (objeto `CANCOES` no HTML) escolhem o arquivo e os versos pelo idioma: na Parte 4, `IDIOMAS_CANCAO` em `robin-hood/parte-4.html`, e na Parte 5, o mesmo molde em `robin-hood/parte-5.html` (ambos feitos em 2026-12-22; ver `CANCOES.md`).
- **Parte 6 (2026-12-22):** o hino *When We Share, It Multiplies* tem letra proposta; os botões e selos do controlador `RH6` já passam pelo dicionário, mas `P14`/`P15` tocam mp3 com caminho fixo: quando a faixa inglesa existir, escolher arquivo, versos e mapa de tempos pelo idioma.
- **Lição da Parte 6 (2026-12-22):** controladores que escrevem texto direto na tela (`definirLegenda`, `btn.textContent`, barras `extraAbaixo`) não passam pelo motor; leia o HTML da Parte antes de montar e passe esses textos pelo dicionário (o exportador já os acha quando começam por emoji).
- **Lição da Parte 5 (2026-12-22):** quando uma página tem canção cujos versos a prosa ecoa, chame o `@letrista-en` **antes** do tradutor dessa página, para a prosa já nascer com os ecos da letra proposta.

## 9. Prompts dos papéis (modelo)

O coordenador chama cada papel com um subagente de contexto limpo e um prompt curto: *"Você é `<papel>` da equipe de tradução dos Clássicos Vivos (repo em /home/user/classicos-vivos). Siga docs/EQUIPE-TRADUCAO-INGLES.md §9, papel `<papel>`, para a Parte N, página NN. Não use ferramentas mcp__hearthbot__, não faça commits e responda em até 4 linhas."* (mais qualquer observação do coordenador). Cada papel lê §2 a §5 deste arquivo e o glossário, e faz o que está abaixo. Caminhos: `P = docs/traducao/robin-hood-en/parte-N`.

**`@tradutor-literario-en`** (tradutor literário nativo de inglês britânico). Traduza `P/pt/pagina-NN.json` para `P/en/pagina-NN.json` no formato do §4: `hash` copiado; `capitulo` (se houver; no padrão "👑 Chapter 1 • …", com o mesmo emoji) e `titulo`; `texto` com os mesmos parágrafos e o mesmo número de frases por parágrafo (obrigatório se a página tem `sincronia`; veja o campo `frases` para a numeração); palavras-chave na mesma quantidade e ordem; `cartoes` conforme o §4 (sempre em `ordem`; em `pedido` com as pegadinhas inglesas); `textos` como objeto `{"português exato": "inglês"}` cobrindo todas as entradas de `textos` do pt (a dica de cena de cada palavra-chave é a própria palavra em inglês, em maiúsculas; legenda da Lente da Realidade mantém o emoji). Não copie `indice`, `capa`, `frases`, `sincronia` nem `comandoAtividade` como campos: o comando da atividade e as frases faladas entram em `textos`. Antes, leia as páginas `P/en/` já fechadas (mural com FECHADA) para manter a voz e as escolhas. Inglês britânico literário, caloroso, com ritmo para ler em voz alta a uma criança de 6–8 anos; não traduza palavra por palavra; aspas e apóstrofos curvos. Rode `conferir` (§4) e corrija o que acusar. Devolva: escolhas difíceis e o resultado do `conferir`.

**`@alfabetizacao-en`** (especialista em alfabetização em inglês britânico, *synthetic phonics*, 6–8 anos). Compare `P/en/pagina-NN.json` com `P/pt/pagina-NN.json`: palavras-chave (decodificáveis e da idade, sílabas como se falam, emoji), vocabulário, frases longas demais para ler junto, e atividades (rótulos dos cartões curtos e legíveis; pegadinhas de um pedido parecidas com a resposta certa em inglês). Escreva só notas numeradas, cada uma com a troca proposta, numa seção `## @alfabetizacao-en` de `P/mural/pagina-NN.md` (crie com `# Página NN` no topo se não existir; outro especialista escreve no mesmo arquivo ao mesmo tempo: releia logo antes de gravar e só acrescente). Não edite o `en/`. Sem nada a mudar, diga isso numa linha.

**`@adaptacao-cultural-en`** (especialista em adaptação cultural para crianças britânicas). Mesmo procedimento, seção `## @adaptacao-cultural-en`: naturalidade para uma criança britânica, nomes e termos do glossário, expressões, ditados e piadas que precisam de equivalente, americanismos, anacronismos, tratamentos.

**`@revisor-literario-en`** (revisor literário nativo, livros para ler em voz alta). Decida cada nota do mural (aceita, ajustada ou recusada, com meia linha de motivo) numa seção `## @revisor-literario-en` e aplique no `P/en/pagina-NN.json`. Depois leia em voz alta e lapide ritmo, humor e falas, sem fugir do português e sem desalinhar parágrafos e frases. Se trocar uma palavra-chave, troque também a dica da cena em `textos`. Lembre que justiça, partilha e coragem são temas da saga inteira. Rode `conferir`.

**`@revisor-final-en`** (revisor bilíngue, português do Brasil e inglês britânico). Confira fidelidade ao português (nada some, nada é inventado), palavras-chave na mesma ordem do português, glossário, Partes e páginas anteriores, regras do §5, todas as entradas de `textos`, aspas e apóstrofos curvos, ortografia britânica. Rode `conferir`. Corrija direto no `en/` o que for técnico ou de fidelidade. Registre no glossário as decisões novas e as palavras-chave da página (tabela do §4 do glossário: `P1 pNN | PALAVRA | WORD | SYL • LA • BLE`). Escreva `## @revisor-final-en` no mural, terminando com `FECHADA`.

**`@letrista-en`** (letrista britânico para canções infantis; só nas Partes com canção). Para cada canção da Parte em `CANCOES.md`: letra inglesa nova com o mesmo sentido, imagens e lições, cantável (métrica regular, rimas simples, refrão fácil de repetir), um verso por linha, com a marcação de estrofes e refrão da letra em português; ficha musical curta (estilo, andamento, instrumentos, voz) no mesmo espírito da ficha portuguesa, para o Lyria compor música nova; e a forma inglesa dos versos citados na prosa. Escreva em `P/cancoes-en.md`; o coordenador passa para um Claude Doc para o humano aprovar.
