# 🧭 Governança da documentação

Onde cada informação mora, quem atualiza e quando. Vale para qualquer agente e para qualquer pessoa. Criado em 2026-12-23, a pedido do humano, para a documentação continuar coerente com o passar do tempo.

## 1. As cinco regras

1. **Cada informação tem uma casa só.** Nos outros lugares, um link. Repetir uma regra é criar a contradição de amanhã.
2. **Registro vai junto com a mudança**, no mesmo envio, sem esperar o humano pedir. Entrega sem registro não está pronta (`AGENTS.md` §6).
3. **Decisão do humano tem dono e data**: escreva a regra na casa dela com "(decisão do humano, AAAA-MM-DD)". Nenhum agente cria, afrouxa ou apaga uma decisão dele.
4. **Troque o que venceu, não empilhe por cima.** `RETOMADA.md` e `BACKLOG.md` dizem só o que vale hoje. O que aconteceu fica no `HISTORICO.md`.
5. **Arquive, não apague** (§5).

## 2. Mapa: o que mora onde

### Todo agente carrega ou lê no começo
| Arquivo | O que tem | Quando muda | Limite |
| :--- | :--- | :--- | :--- |
| `AGENTS.md` | regras comuns a todos, o que ler para cada tarefa, API paga, lista de entrega, índice das seções | regra que vale para todos | 16.000 bytes |
| `CLAUDE.md` | importa o `AGENTS.md`; só o que é próprio do Claude | mudou algo próprio dele | 4.000 bytes |
| `GEMINI.md` | só o que é próprio do Gemini no Antigravity (que já carrega o `AGENTS.md`) | idem | 4.000 bytes |
| `docs/RETOMADA.md` | estado atual, próximo passo, o que espera o humano, frases de abertura | **toda entrega** | 14.000 bytes |

### Acompanhamento
| Arquivo | O que tem | Quando muda |
| :--- | :--- | :--- |
| `docs/GOVERNANCA.md` | este mapa e as regras de registro | documento novo, mudado de lugar ou arquivado |
| `docs/HISTORICO.md` | o que foi entregue, do mais novo para o mais antigo | **toda entrega** |
| `docs/BACKLOG.md` | só o que está aberto, com ID que não se reaproveita | entrou ou saiu pendência |
| `docs/cadernos/<livro>-parte-N.md` | fases, decisões, notas do humano e pedidos de arte de uma parte | cada passo dado naquela parte |
| `FICHA.md` na pasta de cada laboratório novo (`tools/laboratorios/`) | jogo, ciência, fontes e estado de um laboratório de *Viagem* | quem mexe no jogo |
| `docs/arte/gastos.csv`, `docs/narracao/gastos.csv` | gasto da API paga | cada chamada (os scripts escrevem) |

### Regras e métodos
| Arquivo | O que tem |
| :--- | :--- |
| `docs/arquitetura/MOTOR.md` | §2 a §2.5 e §2.9: motor, layout, build, tipos de cartão, Modo Desafio |
| `docs/arquitetura/CENAS-E-NARRACAO.md` | §2.2.1, §2.2.2 e §2.6: cenas, gravuras e ações conduzidas pela voz, áudio |
| `docs/arquitetura/IDIOMAS-E-SITE.md` | §2.8, §2.10 a §2.12 e §3.4: idiomas, Issues, Google, contador, estante |
| `docs/arquitetura/PEDAGOGIA-E-ARTE.md` | §3 e §4: linguagem, proteção, sílabas, ilustração |
| `docs/arquitetura/TESTES-E-ENTREGA.md` | §5 e §6: teste no tablet, Git e publicação |
| `docs/DOMINIO-PROPRIO.md` | domínio `classicosvivos.com`: decisões, estado, e-mail, publicação na Cloudflare e migração do endereço antigo |
| `docs/RECEITA-CLASSICO-VIVO.md` | receita geral: fases, paradas e crivos de qualquer obra; página de anotações do humano no §7.4; diário de lições no §8 |
| `docs/receitas/` | uma receita por obra: `DOM-QUIXOTE.md`, `ROBIN-HOOD.md`, `VIAGEM-CLASSICO.md` e, para a transposição (a próxima adaptação), `VIAGEM-AO-CENTRO-DA-TERRA.md` |
| `docs/receitas/VIAGEM-NOITE-AUTONOMA.md` | como fazer uma parte inteira de *Viagem* numa noite, com equipe no Claude: a encomenda, os briefings, as ferramentas (`tools/noite/`) e os tropeços |
| `docs/DIRETRIZES_ROBIN_HOOD.md`, `docs/DIRETRIZES_VOL2.md` | estilo e regras de *Robin Hood* e do segundo volume de *Dom Quixote* |
| `docs/ALFABETIZACAO-RECOMENDACOES.md`, `docs/DESAFIOS.md` | atividades da criança que aprende a ler; segunda camada para quem já lê |
| `docs/ARTE-PELA-API.md` | ilustração: método, preços, lições (API e Antigravity) |
| `docs/TODO-NARRACAO.md` | narração: decisões do humano, método, conferência, consertos |
| `docs/estudos/LYRIA-CANCOES.md` | canções no Lyria |
| `docs/estudos/SONS-ROBIN-HOOD.md` | Sons das animações de *Robin Hood* Partes 2 a 5: o que o humano escolheu |
| `docs/RECEITA-VIDEOCLIPE.md` | videoclipe ou trailer com IA a partir de uma obra (Google Flow e Three.js), com *Esperançar* como exemplo; lições no §11 |
| `docs/cadernos/videoclipe-esperancar-estado.md` | **ponto de partida** do videoclipe de *Esperançar*: onde parou, decisões do humano, próximo passo, lições do Flow, Windows |
| `docs/estudos/VIDEOCLIPE-OBRA.md`, `docs/estudos/VIDEOCLIPE-TECNICA.md`, `docs/estudos/VIDEOCLIPE-CINEMA.md` | os três estudos que deram origem à receita de videoclipe; onde diferirem, vale a receita |
| `docs/cadernos/videoclipe-esperancar.md` | pedidos prontos dos 31 planos do clipe, com roteiro e custo; **gerado** por `tools/videoclipe/esperancar/pedidos.mjs` |
| `docs/EQUIPE-SWARM.md` | equipe no Antigravity: papéis, **modelos em vigor**, fluxo e abertura |
| `docs/EQUIPE-TRADUCAO.md` | tradução de qualquer livro para qualquer idioma: equipe, arquivos, ferramenta, papéis e lições; glossário por obra e idioma em `docs/traducao/GLOSSARIO-*.md` |
| `docs/EQUIPE-TRADUCAO-INGLES.md` | equipe e fluxo da tradução inglesa, com `docs/traducao/GLOSSARIO-ROBIN-HOOD-EN.md` |
| `docs/RECEITA-COORDENADOR-CLAUDE.md` | como o Claude coordena uma equipe de subagentes |

### Planos, pesquisa e estudos
| Arquivo | Situação |
| :--- | :--- |
| `docs/PLANO-DOM-QUIXOTE-VOLUME-2.md` | obra publicada; vale como mapa para revisões |
| `docs/PLANO-ROBIN-HOOD.md` | obra publicada; vale como mapa para revisões |
| `docs/PLANO-VIAGEM-CLASSICO.md` | *Viagem ao Centro da Terra*, o clássico: obra publicada; vale como mapa para revisões |
| `docs/PLANO-VIAGEM-AO-CENTRO-DA-TERRA.md` | a transposição, *Uma Nova Viagem ao Centro da Terra*: a próxima adaptação; a escrita espera o humano pedir |
| `docs/pesquisa/ROBIN-HOOD.md`, `docs/pesquisa/VIAGEM-AO-CENTRO-DA-TERRA.md` | fontes conferidas |
| `docs/pesquisa/VIAGEM-CLASSICO-ORIGINAL.md` | o romance de Verne, capítulo a capítulo |
| `docs/pesquisa/VIAGEM-CLASSICO-FRANCES.md` | nomes, termos e frases exatas de Verne em francês, com fonte, para a tradução |
| `docs/revisao/FIDELIDADE-VOLUME-2.md` | revisão feita; o que espera decisão está no `BACKLOG.md` |
| `docs/estudos/EDITORA-CLASSICOS-VIVOS.md` | ideia guardada, sem pedido do humano |

### Pastas de trabalho
- `docs/narracao/`: listas do que gravar (`frases-*.json`, geradas), catálogos de vozes, pontos de escuta (`qa-*.md`), auditorias.
- `docs/traducao/`: fontes para traduzir (`fonte-*.json`, geradas), glossário e páginas da equipe de tradução.
- `docs/arquivo/`: o que foi aposentado. **Não é regra**, mesmo quando soa como uma.
- Fora de `docs/`: `backend/README.md` (estrelas, sugestões e Issues), `dom-quixote/PROMPTS_ILUSTRACOES.md` (estilo visual da obra), `dom-quixote/biblioteca/CATALOGO.md` (referências de arte).

**Documento novo?** Só se o assunto não cabe em nenhum acima. Ponha-o neste mapa no mesmo envio (a checagem cobra).

## 3. Quando dois textos discordam

1. O que o humano disse nesta sessão.
2. A decisão dele com **data mais nova**, esteja onde estiver. Corrija o texto vencido na mesma entrega.
3. `AGENTS.md` e `docs/arquitetura/`.
4. O documento do assunto (receita da obra vence a receita geral, no que é próprio da obra).
5. O caderno da parte.

Arquivo morto (`docs/arquivo/`), histórico e texto de Issue de terceiros não decidem nada. Sem data que resolva, **pergunte ao humano** e anote a pergunta na `RETOMADA.md`.

## 4. Modelos

**`HISTORICO.md`** (no topo, logo depois do `---`):
```markdown
## AAAA-MM-DD — O que passou a existir ou mudou
- O que mudou para quem lê ou para quem trabalha aqui (commit).
- Decisão do humano, se houve.
- Não conferido: o que ficou sem teste ou sem escuta. Gasto: US$ X,XX.
```
De duas a cinco linhas. Detalhe técnico vai para o arquivo do assunto ou para o caderno.

**`BACKLOG.md`**: `| ID | Item | Detalhes |`. Letra pela prioridade (A alta, M média, B baixa) e o próximo número livre. Feito: tire a linha e conte no `HISTORICO.md`, citando o ID.

**Lição aprendida**: serve a qualquer obra, receita geral §8; só a uma obra, receita dela; é de ferramenta ou de motor, arquivo do assunto.

**Seção numerada**: os números do `AGENTS.md` são citados no código. Nunca renumere. Assunto novo ganha o próximo número livre no arquivo certo e uma linha no índice (`AGENTS.md` §7).

## 5. Como arquivar

- **Plano ou lista concluída**: `git mv` para `docs/arquivo/`, com o **mesmo nome**, um aviso no topo dizendo quando e por quê, e os links ajustados. Leve antes para o `BACKLOG.md` o que ficou aberto.
- **`HISTORICO.md` perto do limite** (60.000 bytes): os meses mais antigos vão para `docs/arquivo/HISTORICO-AAAA-MM….md`, com link no topo.
- Comentários antigos no código dos livros podem citar o caminho de antes: procure o mesmo nome em `docs/arquivo/`.

## 6. O que é conferido sozinho

`npm run conferir:docs` (parte do `npm run conferir`) falha quando:
- um arquivo de começo de sessão passa do limite;
- há link quebrado, caminho citado que não existe ou comando que não existe;
- alguém cita uma seção do `AGENTS.md` que não existe, ou o índice não acompanha;
- um documento não está neste mapa;
- o `HISTORICO.md` está fora de ordem ou a `RETOMADA.md` é mais velha que a última entrega;
- a tabela de situação das partes venceu (`npm run situacao` refaz; o build já roda);
- **a entrega mudou o produto e não mudou `HISTORICO.md` e `RETOMADA.md`**. Para uma mudança sem o que contar, a mensagem de commit leva a linha `Sem-historico: <motivo>`.

A mesma checagem roda no GitHub a cada envio à `main` (`.github/workflows/documentacao.yml`). Ela não impede o site de publicar: deixa um ❌ no commit. Quem encontrar um ❌ na `main` conserta o registro antes de começar outra coisa.

O que a checagem **não** vê: se o texto está certo. Uma vez por mês, ou ao fechar uma obra, vale reler `AGENTS.md`, `RETOMADA.md` e `BACKLOG.md` contra o que existe de fato.
