#!/usr/bin/env bash
# Entrega na main o que está pronto: refaz os arquivos gerados, confere, salva na branch e avança a main.
# Para sem entregar se a main andou ou se a conferência falhar. Antes: HISTORICO.md, RETOMADA.md e caderno atualizados (AGENTS.md §6).
# Uso (só o coordenador): bash tools/noite/entregar.sh "tipo: mensagem"
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
[ $# = 1 ] || { echo 'Uso: bash tools/noite/entregar.sh "tipo: mensagem"'; exit 1; }
git fetch -q origin main
if [ -n "$(git log HEAD..origin/main --oneline)" ]; then echo "A main andou; faça o merge antes:"; git log HEAD..origin/main --oneline; exit 1; fi
log="$(mktemp)"
{ npm run build:css && npm run exportar:frases && npm run exportar:traducoes && npm run build:sw && npm run conferir; } > "$log" 2>&1 || { grep '❌' "$log" || tail -15 "$log"; echo "NÃO ENTREGUE (registro completo em $log)"; exit 1; }
bash tools/salvar.sh "$1" assets docs tools viagem-ao-centro-da-terra sw.js sitemap.xml package.json
git push -q origin HEAD:main
echo "Na main: $(git log -1 --format='%h %s')"
sobra="$(git status --short)"; [ -z "$sobra" ] || { echo "Ficou fora do envio:"; echo "$sobra"; }
