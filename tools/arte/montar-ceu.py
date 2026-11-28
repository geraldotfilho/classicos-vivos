"""Monta o céu alto do Cap. 18 de Robin Hood P2 (p7-ceu.webp), sem custo e sem IA.

O "mundo" da pág. 7 é a panorâmica p6-panorama.webp (4128 × 1024) com um céu de 4128 × 1576 por cima.
Este script pinta só o céu: um degradê vertical (azul forte no alto → azul claro no horizonte) cuja última linha
casa, coluna a coluna, com a primeira linha do céu pintado da panorâmica (as colunas cortadas por mastros,
bandeirinhas e telhados recebem a cor do céu vizinho). Sem emenda visível. Uma textura leve de papel imita a do
cenário. Nuvens, sol, pontas dos mastros e cordões de bandeirinhas são SVG no próprio livro (camadas no DOM).

Uso: python3 tools/arte/montar-ceu.py robin-hood/imagens/parte-2/p6-panorama.webp robin-hood/imagens/parte-2/p7-ceu.webp
"""
import sys
import numpy as np
from PIL import Image

pano, saida = sys.argv[1], sys.argv[2]
W, HC = 4128, 1576
im = np.asarray(Image.open(pano).convert('RGB')).astype(np.float32)
topo = im[0:6].mean(axis=0)                    # (W, 3): a primeira faixa do céu pintado
r, g, b = topo[:, 0], topo[:, 1], topo[:, 2]
e_ceu = (b > r + 22) & (b > 200)               # colunas de céu (azul claro)
x = np.arange(W)
base = np.zeros((W, 3), np.float32)
for c in range(3):
    base[:, c] = np.interp(x, x[e_ceu], topo[e_ceu, c])
k = np.ones(241) / 241                          # o céu pintado é um degradê suave
for c in range(3):
    p = np.pad(base[:, c], 120, mode="edge")
    base[:, c] = np.convolve(p, k, mode='valid')
exata = base.copy()
exata[e_ceu] = topo[e_ceu]

alto = np.array([84, 146, 214], np.float32)    # azul do alto
meio = np.array([128, 182, 228], np.float32)
t = (np.arange(HC)[:, None, None] / (HC - 1)) ** 1.15   # 0 no alto, 1 na emenda
c1 = alto + (meio - alto) * np.clip(t / 0.55, 0, 1)
w = np.clip((t - 0.55) / 0.45, 0, 1)
img = c1 * (1 - w) + base[None, :, :] * w
for k2 in range(1, 25):                        # últimas linhas: a cor exata de cada coluna
    a = ((25 - k2) / 24) ** 2
    img[HC - k2] = img[HC - k2] * (1 - a) + exata * a

rng = np.random.default_rng(7)                 # textura de papel: grão fino + manchas largas bem suaves
fino = rng.normal(0, 2.2, (HC, W, 1)).astype(np.float32)
larga = Image.fromarray((rng.random((HC // 64 + 1, W // 64 + 1)) * 255).astype(np.uint8)).resize((W, HC), Image.BICUBIC)
larga = (np.asarray(larga, np.float32)[:, :, None] / 255 - 0.5) * 5
fade = np.clip((HC - 1 - np.arange(HC)) / 40, 0, 1)[:, None, None]   # sem textura extra junto da emenda
img = img + (fino + larga) * fade
Image.fromarray(np.clip(img, 0, 255).astype(np.uint8)).save(saida, quality=82, method=6)
print('ok', saida)
