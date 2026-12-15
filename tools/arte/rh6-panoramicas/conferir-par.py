"""Confere se duas panorâmicas "travadas" (a original e a editada) continuam no mesmo lugar, pixel a pixel.

Uso: python3 tools/arte/rh6-panoramicas/conferir-par.py robin-hood/imagens/parte-6/p5-pano-antes.webp caminho/da/editada.png

Mostra a diferença média (0 = igual, 255 = oposta) em cada faixa de 512 px de largura. Critério de aceite: nas
faixas que o pedido manda MANTER, a diferença fica abaixo de 14; nas faixas que mudam de propósito, pode subir.
Se uma faixa que devia ficar igual passar de 14 (a câmera, o chão ou as pessoas mudaram de lugar), a edição
foi recusada: tente a próxima opção do lote ou refaça só esse pedido (uma vez).
"""
import sys

from PIL import Image, ImageChops, ImageStat

if len(sys.argv) != 3:
    sys.exit(__doc__)
a = Image.open(sys.argv[1]).convert('L')
b = Image.open(sys.argv[2]).convert('L')
if a.size != b.size:
    print(f'tamanhos diferentes: {a.size} e {b.size}; comparo depois de igualar a segunda à primeira')
    b = b.resize(a.size, Image.LANCZOS)
dif = ImageChops.difference(a, b)
W, H = a.size
for x in range(0, W, 512):
    faixa = dif.crop((x, 0, min(W, x + 512), H))
    m = ImageStat.Stat(faixa).mean[0]
    print(f'x {x:4d}–{min(W, x + 512):4d}: {m:5.1f}  {"#" * int(m)}')
