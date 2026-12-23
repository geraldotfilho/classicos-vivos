# 🐝 Textos de abertura do Swarm usados em *Robin Hood*, Partes 4 e 5

> **Arquivado em 2026-12-23.** As duas partes estão publicadas. O modelo em vigor está em [`../EQUIPE-SWARM.md`](../EQUIPE-SWARM.md) §5; caminhos e modelos citados aqui podem ter mudado.

### 5.1 Robin Hood — Parte 5: continuar depois do texto (atualizado com as lições da Parte 4, 2026-12-06)

A Parte 4 (*A Canção de Cauã*) já está **publicada na estante principal**, e a Parte 5 (*A Força da Canção*: Capa + Caps. 60–71, atividades 1–3 e o tocador da Parte 2 de *Esperançar*) já está na `main` como **rascunho só de texto** (`robin-hood/parte-5.html`), feito pelo Swarm reduzido no Claude. O Swarm do Antigravity assume agora a arte, a atividade nova, as animações, o QA adversarial e (após a leitura em família) a narração e publicação. Copie e cole (ajustando a última linha caso já queira autorizar a API paga para arte):

```text
/swarm Vamos continuar Robin Hood — Parte 5 (A Força da Canção). A Parte 4 já está publicada na estante, e o texto da Parte 5 (Capa + Caps. 60–71), as atividades 1–3 e o tocador de Esperançar (Parte 2) já estão na main como rascunho só de texto (robin-hood/parte-5.html).

Antes de criar qualquer agente, leia:
1. docs/RETOMADA.md
2. docs/EQUIPE-SWARM.md (escalação, matriz de contexto limpo, fluxo das canções e regras de ouro atualizadas com as lições da Parte 4)
3. docs/PLANO-ROBIN-HOOD.md, docs/receitas/ROBIN-HOOD.md e docs/DIRETRIZES_ROBIN_HOOD.md (§6 e §11, arte Estilo C)
4. docs/cadernos/robin-hood-parte-5.md (§1.4 elenco e fichas visuais, §1.7 pedidos de arte por página, §2 pendências) e docs/cadernos/robin-hood-parte-5-atividades.md (etapas das gravuras e especificação do tipo novo `separar`, §4 e §5)
5. O texto da P5 em docs/traducao/fonte-robin-hood-parte-5.json e as issues abertas com label `revisao-autor` no GitHub (`gh issue list --state open --label revisao-autor` / `npm run revisoes`) referentes à Parte 5.

Trabalhe em branch própria (feat/robin-hood-parte-5), uma etapa por vez, sem mexer na Parte 4 (use apenas como referência visual: Dona Rosa em p7/p9-real.webp, Portão em p2-real.webp, e corrija Grilo de 11–12 anos de verde + Robin sem arco ao reaproveitar a cela do Cap. 59 nos Caps. 66 e 70). Ajuste o texto apenas para atender às minhas issues `revisao-autor` (e encaixes mínimos com a arte/música, registrados no caderno).

Ordem de execução:
(1) Primeiro passo — Revisões do rascunho + faixa bônus musical:
    a) Ler e atender todas as issues `revisao-autor` abertas para a Parte 5 (acionando `@escritor-hydrogen`, `@revisor-literario` e `@diversidade-compliance` conforme a necessidade de escrita/continuidade) e registrar os ajustes no caderno;
    b) Produzir a faixa bônus musical pedida na issue seguindo o fluxo das canções (`EQUIPE-SWARM.md` §1): `@letrista` (letra) → `@diversidade-compliance` e `@revisor-literario` → parar para minha aprovação da letra → `@compositor-arranjador` (ficha musical) → parar para minha aprovação → `@prompt-lyria` (`--seco` + minha autorização de API → 3–4 tomadas + página de audição para eu escolher → MP3 final + minutagem real no Whisper local via `tools/transcrever.py`), integrando na página com `extraAbaixo` (controles e sing-along sempre fora da gravura).
(2) Engenharia (`separar`): implementar o novo tipo `separar` no motor (`assets/js/texto.js`, `assets/js/livro.js`, `assets/css/livro.css`) e a atividade 4 do Cap. 70 (e o campo `inicio` na atividade 1 se couber limpo).
(3) Arte (`@ilustrador-hydrogen` + auditoria visual obrigatória do `@diversidade-compliance` em TODOS os `.webp`): gerar as 13 bases + etapas das atividades (`p3/p6/p8/p11-stage-*`) + panorâmica nova da multidão no Cap. 71 (caderno §1.7 e anexo, já refletindo as issues do passo 1). Regra rígida da P4: em toda etapa `stage-*`, manter câmera-base fixa, inventário completo e contagem exata do elenco em primeiro plano e ao fundo (zero sumiço ou duplicata, zero texto em papéis/placas, direção coerente de movimento, João Pequeno sempre alto e corpulento). Se 1 detalhe sair torto num quadro 95% pronto, usar edição cirúrgica e restaurar `refs` relativos ao repo depois.
(4) Animação e música (`@diretor-animacao`): mapa ficando verde no Cap. 63; palco sincronizado do Cap. 71 com `esperancar-p5.mp3` (e tocador da faixa bônus nova) mantendo controles e sing-along FORA da gravura (`extraAbaixo`, conferindo versos e tempos reais no Whisper local via `tools/transcrever.py`); `narracaoEtapas` + `narracaoAcoes` com marcadores `▶` tocáveis no texto (fora de `{{...}}`) e trava `.page-narrando` nas páginas de atividade com gravuras sequenciais; hotspots calibrados das palavras-chave.
(5) QA adversarial + Playwright: lançar subagente adversarial (contexto limpo) para revisar coerência visual/cronológica, UI e animações, rodar Playwright em 1280×800 e 800×1280, `npm run build`, mesclar `origin/main` antes de entregar e mandar na `main` ainda como rascunho (`rascunho: true`) para minha leitura em família (fechando as issues atendidas).
(6) Só depois da minha revisão: narração PT-BR (reaproveitando `elenco.json`, incluindo Cauã `pt-br-advisor-10` e Dona Rosa `pt-br-advisor-1`, com audição de candidatas para novos principais, `conferir-narracao --fim` e `minutagem.py`) e publicação na estante principal.

Nenhuma chamada à API paga sem minha autorização.
```

### 5.2 Modelo usado na Parte 4 (referência)

Copie e cole ao abrir a nova sessão (ajustando apenas a última linha se quiser autorizar API ou mudar o foco):

```text
/swarm Vamos produzir Robin Hood — Parte 4 (A Canção de Cauã). A escaleta de enredo já está aprovada.

Antes de criar qualquer agente, leia:
1. docs/RETOMADA.md
2. docs/EQUIPE-SWARM.md (escalação, matriz de contexto limpo, regras de ouro e o fluxo das canções; há quatro papéis novos: @alfabetizacao, @letrista, @compositor-arranjador e @prompt-lyria)
3. docs/PLANO-ROBIN-HOOD.md, docs/receitas/ROBIN-HOOD.md e docs/DIRETRIZES_ROBIN_HOOD.md
4. docs/cadernos/robin-hood-parte-4.md (escaleta aprovada, mapa das canções §1.2 e rascunho do hino §1.3)
5. O texto puro (sem código de animação) das Partes 1, 2 e 3 já publicadas (docs/traducao/fonte-robin-hood-parte-1.json, -2.json e -3.json)

Trabalhe em branch própria (feat/robin-hood-parte-4), uma coisa por vez, mensagens curtas, e pare para minha aprovação a cada etapa.

Primeiro passo: traga @alfabetizacao (atividades sobre a escaleta) e @letrista (letras das duas canções-bônus e lapidação de Esperançar) e me mostre as propostas antes de escrever os capítulos. Nenhuma chamada à API paga sem minha autorização.
```
