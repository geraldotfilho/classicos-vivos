"""Desenha uma grade com as coordenadas do mundo (4128 × 1024) sobre uma panorâmica, para medir posições.

Uso: python3 tools/arte/rh6-panoramicas/grade.py robin-hood/imagens/parte-6/p14-pano.webp .cache-arte/grade-p14.png

Linhas a cada 128 px (as de 512 mais fortes), com o número do x no alto e do y à esquerda. A saída vai para
.cache-arte/ (fora do Git). Abra a saída e leia x e y do objeto (centro, pés, testa...) para o Passo de calibração.
"""
import sys

from PIL import Image, ImageDraw

if len(sys.argv) != 3:
    sys.exit(__doc__)
im = Image.open(sys.argv[1]).convert('RGB')
W, H = im.size
if (W, H) != (4128, 1024):
    print(f'atenção: a imagem tem {W} × {H}; o código conta com 4128 × 1024 (escale as medidas por 4128/{W}).')
d = ImageDraw.Draw(im)
for x in range(0, W, 128):
    forte = x % 512 == 0
    d.line([(x, 0), (x, H)], fill=(255, 0, 255) if forte else (255, 255, 255), width=3 if forte else 1)
    if forte:
        d.rectangle([x + 2, 2, x + 60, 22], fill=(0, 0, 0))
        d.text((x + 5, 5), str(x), fill=(255, 255, 0))
for y in range(0, H, 128):
    forte = y % 512 == 0
    d.line([(0, y), (W, y)], fill=(255, 0, 255) if forte else (255, 255, 255), width=3 if forte else 1)
    d.rectangle([2, y + 2, 50, y + 22], fill=(0, 0, 0))
    d.text((5, y + 5), str(y), fill=(255, 255, 0))
im.save(sys.argv[2])
print('grade salva em', sys.argv[2])
