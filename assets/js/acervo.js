/* =====================================================================
   Clássicos Vivos — Obras em produção (lido por index.html e sobre.html)
   Fonte única do que ainda NÃO foi publicado. As obras publicadas ficam
   direto no index.html (capas fixas na estante).

   situacao: 'fila'     → planejada; ainda sem arquivo (vira rascunho em breve)
             'rascunho' → o arquivo existe com `rascunho: true` no window.LIVRO
   estante:  id de uma prateleira do index.html com `data-estante-producao`, onde
             apareceria a capa-teaser com cadeado; null = não aparece como capa própria
             (os dois volumes de Dom Quixote já estão completos e publicados no index.html;
             use null também para a nova versão de uma parte já publicada).
   href:     o arquivo do rascunho (aberto pela lista para adultos em sobre.html)
   traducoes: (opcional) `obra`, `titulo` e `nota` da lista de sobre.html em en, fr e es; sem isso, sai em português

   Ao publicar uma obra: tire a entrada daqui, ponha a capa fixa no index.html
   e a descrição no "Acervo" de sobre.html (ver docs/RECEITA-CLASSICO-VIVO.md).
   Regra do humano (2026-10-25): só entra aqui o que já é rascunho ou está
   na fila para virar rascunho em breve. Nada de "próximos clássicos" vagos.
   ===================================================================== */
window.ACERVO_PRODUCAO = [];
