#!/usr/bin/env bash
# Rascunho 3D inteiro: 4 processos desenham os quadros, o ffmpeg monta o vídeo com a canção e um guia limpo por plano.
# Rode numa cópia da pasta, fora do repositório, depois de "npm install".
# uso: bash render.sh <saida> [master.mp3]     sem o áudio, o vídeo sai mudo
set -euo pipefail
O=${1:?diga a pasta de saida}; AUDIO=${2:-}
mkdir -p "$O/guias"
for i in 0 1 2 3; do node go.mjs $((8110+i)) "$O/quadros" r $i 4 & done; wait
if [ -n "$AUDIO" ]; then S=(-i "$AUDIO" -t 88 -c:a copy); else S=(-an); fi
ffmpeg -v error -y -framerate 24 -start_number 0 -i "$O/quadros/v/%04d.jpg" "${S[@]}" -c:v libx264 -crf 18 -pix_fmt yuv420p -movflags +faststart "$O/rascunho-3d.mp4"
for k in $(seq -f %02g 1 31); do
  ffmpeg -v error -y -framerate 24 -start_number 0 -i "$O/quadros/l/p${k}_%03d.jpg" -an -c:v libx264 -crf 14 -pix_fmt yuv420p -movflags +faststart "$O/guias/esp_p${k}_guia.mp4"
done
