"""Corta os quadros de um sprite de animação pela MESMA caixa (a união de todos), para os pés não pularem.

Uso:
    python3 tools/arte/cortar-quadros.py cheio-q1.png cheio-q2.png cheio-q3.png -- saida-q1.png saida-q2.png saida-q3.png

As entradas são os PNG já sem o magenta e SEM corte, do mesmo tamanho
(saem de `python3 tools/recortar-camada.py bruto.png cheio.png --margem 5000`).
Cada saída é o quadro cortado pela caixa unificada + 6 px de margem (docs/ARTE-PELA-API.md §4.4, item 2).
"""
import sys

from PIL import Image

a = sys.argv[1:]
if '--' not in a:
    sys.exit(__doc__)
k = a.index('--')
ent, sai = a[:k], a[k + 1:]
assert ent and len(ent) == len(sai), 'mesmo número de entradas e saídas'
ims = [Image.open(p).convert('RGBA') for p in ent]
assert len({im.size for im in ims}) == 1, 'os quadros precisam ter o mesmo tamanho (use --margem 5000 no recortar-camada.py)'
caixas = [im.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox() for im in ims]
assert all(caixas), 'algum quadro ficou vazio depois do recorte'
x0 = min(c[0] for c in caixas)
y0 = min(c[1] for c in caixas)
x1 = max(c[2] for c in caixas)
y1 = max(c[3] for c in caixas)
W, H = ims[0].size
m = 6
cx = (max(0, x0 - m), max(0, y0 - m), min(W, x1 + m), min(H, y1 + m))
for im, p in zip(ims, sai):
    im.crop(cx).save(p)
print('caixa unificada', cx, '->', ', '.join(sai))
