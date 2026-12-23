@AGENTS.md

# Só para o Claude

O `AGENTS.md` acima já está carregado. Falta ler `docs/RETOMADA.md` e o que a tabela do §0.2 pedir para a sua tarefa.

- **Pedidos do site**: quando o humano pedir para tratar revisões ou observações deixadas no site, rode `npm run revisoes` (ou liste as Issues com etiqueta `revisao-autor`). `revisao-autor` é pedido direto do autor; `sugestao-leitor`, sugestão opcional de terceiros (§2.10).
- **Arte**: o Claude só tem o caminho da API paga, com autorização (§0.3, §2.7).
- **Equipe de subagentes**: `docs/RECEITA-COORDENADOR-CLAUDE.md`.
- **Na nuvem** podem faltar `node_modules`, Whisper, navegador ou chave. Sem `node_modules` rodam `npm run exportar:frases`, `exportar:traducoes`, `build:sw` e `conferir`; o resto do build precisa de `npm install`. O que não deu para conferir vai escrito na entrega.
