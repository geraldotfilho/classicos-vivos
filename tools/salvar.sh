#!/usr/bin/env bash
# Salva o andamento de uma noite com vários agentes na mesma pasta: commit só dos caminhos dados e envio para a branch atual (nunca a main).
# Uso: bash tools/salvar.sh "tipo: mensagem" caminho [caminho...]
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
msg="$1"; shift
ramo="$(git branch --show-current)"
[ -n "$ramo" ] && [ "$ramo" != main ] || { echo "Recusado: use uma branch de trabalho."; exit 1; }
exec 9>"$(git rev-parse --git-dir)/salvar.lock"; flock -w 180 9
git add -A -- "$@"
if git diff --cached --quiet -- "$@"; then echo "Nada novo para salvar."; exit 0; fi
ass="$(git rev-parse --git-dir)/assinatura"   # linhas finais do commit desta sessão, se houver (fora do Git)
if [ -f "$ass" ]; then msg="$msg

$(cat "$ass")"; fi
git commit -q -m "$msg" -- "$@"
for t in 1 2 3 4; do git push -q origin "$ramo" && break || sleep $((t * 3)); done
git log -1 --format='Salvo: %h %s'
