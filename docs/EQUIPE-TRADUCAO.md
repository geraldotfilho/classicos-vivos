# Equipe de tradução: qualquer livro, qualquer idioma

Como traduzir uma obra dos Clássicos Vivos com uma equipe de especialistas, **uma Parte por vez e poucos capítulos por agente**, para o contexto não crescer demais. Nasceu do método aprovado pelo humano para *Robin Hood* em inglês (2026-12-17), que continua descrito em [`EQUIPE-TRADUCAO-INGLES.md`](EQUIPE-TRADUCAO-INGLES.md); aqui está o que vale para todos. Primeira obra feita assim: *Viagem ao Centro da Terra* em francês (2026-12-30).

> **Sessão nova que vai continuar:** leia este arquivo, o glossário do idioma e o quadro "Situação" dele. A página está fechada quando o mural dela termina com `FECHADA`.

Nas palavras do humano: "equipe de especialistas, assim como foi feito para a escrita do livro", "capítulo a capítulo", "para o contexto não crescer demais"; em 2026-12-29, para as três traduções seguintes: "Trabalhe de forma autônoma ao longo da noite, se esforce para que as traduções fiquem bem feitas."

## 1. Cada idioma tem o seu glossário
Antes da primeira página, o coordenador escreve `docs/traducao/GLOSSARIO-<OBRA>-<IDIOMA>.md` com: variante, voz do narrador (tempo verbal, tratamento), nomes, termos, **frases que voltam** (ecos entre capítulos e Partes, com a tradução fixada), o que não se traduz ao pé da letra (jogos de palavras, códigos, ditados), sílabas e tipografia. É ele que permite traduzir Partes em paralelo sem perder a voz.

| Obra | Idioma | Glossário | Situação |
| :--- | :--- | :--- | :--- |
| *Robin Hood* | inglês | [`GLOSSARIO-ROBIN-HOOD-EN.md`](traducao/GLOSSARIO-ROBIN-HOOD-EN.md) | publicado |
| *Robin Hood* | espanhol | [`GLOSSARIO-ROBIN-HOOD-ES.md`](traducao/GLOSSARIO-ROBIN-HOOD-ES.md) | publicado, só texto; canções em português com a letra em espanhol na tela |
| *Viagem ao Centro da Terra* | francês | [`GLOSSARIO-VIAGEM-FR.md`](traducao/GLOSSARIO-VIAGEM-FR.md) | publicado |
| *Viagem ao Centro da Terra* | inglês | [`GLOSSARIO-VIAGEM-EN.md`](traducao/GLOSSARIO-VIAGEM-EN.md) | publicado, só texto |

## 2. Os papéis
Cada papel é um subagente de **contexto limpo**, que cuida de um **bloco** de 2 a 4 páginas seguidas. Ele trabalha uma página de cada vez, na ordem.

| Papel | Faz | Lê |
| :--- | :--- | :--- |
| `@tradutor-literario` | a primeira versão, para ser lida em voz alta | glossário; `pt/` do bloco; as páginas do idioma já fechadas logo antes |
| `@leitura-e-ciencia` | notas: palavra-chave, sílabas, frase comprida para a idade, atividade, exatidão científica e das contas | glossário; `pt/` e idioma do bloco; os verbetes da enciclopédia, se houver |
| `@ouvido-nativo` | notas: naturalidade para a criança daquele país, humor, ditado, brincadeira, decalque do português, anacronismo | glossário; **primeiro só o idioma**, depois o `pt/` |
| `@revisor-literario` | decide cada nota, aplica, lê em voz alta e lapida | mural; `pt/` e idioma do bloco |
| `@revisor-final` | compara frase a frase com o português (nada some, nada é inventado), confere glossário e regras técnicas, roda `conferir` e fecha | tudo do bloco |
| `@leitor-da-parte` | com a Parte inteira fechada: um lê **só o idioma**, como leitor nativo; outro compara com o português, atrás de omissão e erro de ciência | a Parte montada |
| coordenador | glossário, blocos, ferramenta, publicação, registro | tudo |

Os dois especialistas trabalham em paralelo e só escrevem no mural. Enquanto um bloco está em revisão, o seguinte já pode ser traduzido. Quando a voz está firme (Parte 1 fechada), as outras Partes podem andar ao mesmo tempo.

## 3. Arquivos
```
docs/traducao/<livro>-<idioma>/parte-N/
  pt/pagina-NN.json        fonte gerada (não editar)
  <idioma>/pagina-NN.json  a tradução
  <idioma>/geral.json      obra, mensagem do fim, textos gerais
  mural/pagina-NN.md       notas e decisões; termina com FECHADA
```
Formato de `pagina-NN.json`:
```json
{
  "hash": "copiar do pt",
  "capitulo": "só se o português tem, com o mesmo emoji",
  "titulo": "…",
  "texto": "parágrafos separados por linha em branco",
  "textos": { "texto exato em português": "tradução" },
  "trocas": { "seletor CSS dentro da ilustração": "desenho do idioma" }
}
```
- `textos` cobre **todas** as entradas de `textos` do pt, e mais uma para cada âncora de `sincronia` (`em.palavra`): a tradução da âncora é o trecho **exato** que aparece no parágrafo indicado do texto traduzido, numa frase só e sem palavra-chave dentro.
- O dicionário é **um só por Parte**: a mesma chave não pode ter duas traduções (o `montar` acusa).
- `trocas` é raro: só quando o desenho muda de verdade (o bilhete em código de *Viagem*, feito por `tools/bilhete-viagem.mjs`).
- `cartoes`: só nas atividades de arrastar (regras em `EQUIPE-TRADUCAO-INGLES.md` §4 e §5).

## 4. Ferramenta
```
npm run exportar:traducoes
node tools/traducao-capitulos.mjs preparar <livro> N <idioma>       # gera pt/ e as pastas
node tools/traducao-capitulos.mjs conferir <livro> N <idioma> [NN]
node tools/traducao-capitulos.mjs montar   <livro> N <idioma>       # gera <livro>/traducoes/parte-N.<idioma>.js
npm run conferir:traducoes
```
O `montar` cuida da tipografia do francês (espaço que não quebra antes de `! ? : ; »`, apóstrofo curvo) e do apóstrofo curvo do inglês. A equipe digita com espaço comum.

## 5. Regras técnicas
1. Mesmo número de **parágrafos**. O número de **frases** só precisa bater nas páginas em que a cena anda pelo número da frase (o `conferir` acusa); nas outras, a frase é livre.
2. Palavras-chave `{{PALAVRA|SÍ • LA • BAS|emoji}}`: mesma quantidade, mesma ordem, em MAIÚSCULAS; as sílabas, juntas, formam a palavra.
3. Nada de ponto em abreviação no meio da frase: a leitura corta ali.
4. Legenda de cena sem dois-pontos (a barra só mostraria o que vem depois).
5. Botões e letras dentro do desenho têm **lugar contado**: tamanho parecido com o do português.
6. Não acrescentar nem tirar acontecimentos.

## 6. Cuidados
- **Nada de API paga.** Narração, canção e imagem são outra decisão do humano.
- Subagente não fala com o humano e não faz commit.
- O português não muda por causa da tradução. Erro achado nele vai para o mural, e o coordenador conta ao humano.
- Texto da obra original só é citado de fonte lida; o resto é tradução do **nosso** texto, não cópia do romance nem de tradução publicada.

## 7. Ao fechar uma Parte
`montar`, as duas leituras finais, `npm run conferir`, `npm run build:sw`, `assets/js/sobre.js` (Acervo e descrição), `HISTORICO`, `RETOMADA`, caderno da Parte (seção "Traduções") e entrega na `main`. Depois, olhar no site publicado: uma página de história, uma com desenho escrito, a enciclopédia, em pé e deitado.

## 8. Lições
| Data | Lição |
| :--- | :--- |
| 2026-12-30 | Antes de traduzir, procure no HTML as palavras que **não** estão no texto: botões, letras de desenho, contas. Em *Viagem* eram mais de cem. `cenaTraduzivel: true` no `LIVRO` faz o exportador achá-las e o motor trocá-las |
| 2026-12-30 | Código, rima e trocadilho se reescrevem no idioma **antes** da primeira página, porque voltam na obra inteira. Decida com o desenho na mão: o bilhete tem de caber no papel |
| 2026-12-30 | Abra no site, **já no idioma novo**, todas as páginas com cena feita por código. O livro traduzido se monta depois do português: o que se liga em `DOMContentLoaded` não acha a página (as panorâmicas de *Robin Hood* 6 ficaram escuras em inglês por semanas) |
| 2026-12-30 | Canção sem gravação no idioma: letra traduzida verso por verso na tela (`legendas`), com rima e no fôlego da gravação, fechada **antes** da prosa que a cita |
| 2026-12-30 | O leitor que só lê o idioma acha o que os outros não acham: sujeito trocado, tempo verbal, fato que não fecha. Peça as notas dele em JSON (página, trecho, troca), que se aplicam por script |
| 2026-12-30 | O coordenador escreve as **três primeiras páginas** como modelo de voz, junto com o glossário: assim todas as Partes podem ser traduzidas ao mesmo tempo sem emenda de voz (*Viagem* em inglês, 11 tradutores em paralelo) |
| 2026-12-30 | Segunda tradução de uma obra: ponha no glossário a lista dos deslizes do original que a primeira já resolveu, para as duas concordarem |

## 9. Instruções de cada papel
O coordenador chama cada agente assim: *"Você é `<papel>` da equipe de tradução dos Clássicos Vivos (repo em /home/user/classicos-vivos). Siga docs/EQUIPE-TRADUCAO.md §9 para `<livro>`, `<idioma>`, Parte N, páginas X a Y. Glossário: `<arquivo>`."*, mais qualquer observação própria do bloco.

**Vale para todos**: leia §3, §5 e §6 deste arquivo e o glossário **inteiro**. `P = docs/traducao/<livro>-<idioma>/parte-N`. Trabalhe só nas páginas pedidas. Não use ferramentas `mcp__hearthbot__`, não faça commits, não mexa em arquivo fora de `P/<idioma>/` e `P/mural/`. Arquivo JSON se grava com um script (Python ou Node), para não errar aspas. Responda ao coordenador em até 6 linhas.

**`@tradutor-literario`** (escritor e tradutor de livros infantis, nativo do idioma de chegada). Leia de uma vez os `P/pt/` do bloco e as duas últimas páginas do idioma já escritas antes dele, para pegar a voz. Para cada parágrafo, entenda a cena, feche o português e **conte de novo no seu idioma**, como se o livro tivesse nascido nele: a mesma informação, a mesma piada, o mesmo ritmo, na ordem de palavras que uma criança daqui ouviria. Leia em voz alta. Depois confira contra o português que nada sumiu e nada foi inventado. Preencha `capitulo`, `titulo`, `texto`, `textos` (todas as entradas de `textos` do pt, mais as âncoras de `sincronia`) e copie o `hash`. Descrição da ilustração (`alt`) é para leitor de tela: clara e completa. Rode `conferir` em cada página e resolva os erros; aviso de comprimento de botão, tente encurtar.

**`@leitura-e-ciencia`** (professor dos primeiros anos no país do idioma e divulgador de ciência). Escreva no mural de cada página, na seção `## @leitura-e-ciencia`, notas numeradas, cada uma com o trecho e a troca pronta: palavra-chave ou sílaba errada, frase que uma criança de 6 a 8 anos perderia no meio, palavra difícil que o português não tem, atividade ou experiência que não funciona como está escrita, termo de ciência inexato, conta ou medida diferente do original. Só o que melhora de verdade. Não edite o texto.

**`@ouvido-nativo`** (editor de literatura infantil, nativo, que não fala português no primeiro passo). Leia primeiro **só** os textos do idioma, do começo ao fim, em voz alta, e marque tudo o que soa traduzido, escolar, duro, repetido ou sem graça. Depois abra o português para ver o que a frase queria. Seção `## @ouvido-nativo` do mural, notas numeradas com a troca pronta. Cuide do humor: se a piada do português não faz rir, proponha uma que faça, com o mesmo fato. Não edite o texto.

**`@revisor-literario`** (o melhor texto da equipe). Decida cada nota do mural (aceita, ajustada ou recusada, com meia linha de motivo) em `## @revisor-literario` e aplique em `P/<idioma>/`. Depois leia o bloco inteiro como quem lê para uma criança na cama e lapide: verbo repetido, incisa demais, ritmo, última frase de cada parágrafo. Se mudar um trecho que é âncora ou palavra-chave, mude também em `textos`. Rode `conferir`.

**`@revisor-final`** (bilíngue, exigente). Compare frase a frase com o português: nada some, nada entra, nenhum fato muda (quem fez, para que lado, quantos). Confira glossário, ecos do §6 dele, palavras-chave na ordem, sílabas, ortografia, concordância, tipografia, todos os `textos`, tamanho dos botões. Corrija direto o que for técnico ou de fidelidade, com a menor mudança possível, sem desfazer o trabalho literário. Termo novo que vai voltar: acrescente no glossário (§8 ou §6). Rode `conferir` até 0 erro. Seção `## @revisor-final` no mural de cada página, terminando com `FECHADA`.

## 10. O que se aprendeu em *Viagem* em francês (2026-12-30)
- **Tamanho do bloco**: o tradutor rende bem com 5 ou 6 páginas; os dois especialistas, o revisor literário e o final trabalham melhor com a **Parte inteira**, porque é nela que aparecem a muleta, o eco e a contradição. Parte 1 primeiro; com ela traduzida, as outras andam em paralelo.
- **O leitor que só lê o idioma acha o que ninguém achou**: contradição entre Partes, "ele" sem dono, expressão que quer dizer outra coisa. Peça o trecho copiado letra por letra e a troca pronta; o coordenador aplica por script, conferindo que o trecho aparece uma vez só.
- **Mural paralelo**: `pagina-NN-ciencia.md` e `pagina-NN-ouvido.md`, um arquivo por especialista, para não disputarem o mesmo arquivo. A decisão fica em `pagina-NN.md`.
- **A leitura da tradução é uma revisão do original.** O que os especialistas acham no português vai para o `BACKLOG.md`; o original não se mexe numa tarefa de tradução.
- **Pasta própria em `/tmp`** para cada agente.
- **Custo**: por Parte, 2 ou 3 tradutores e 6 revisões.
