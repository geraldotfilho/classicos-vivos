#!/usr/bin/env python3
"""Recorta do livro as 23 imagens de referência do videoclipe (elenco, lugares e material).
uso: python tools/videoclipe/esperancar/recortes.py <pasta>     cria <pasta>/referencias/*.jpg  (precisa de opencv-python e numpy)
O resultado já está em kit/referencias/; só rode se quiser mudar um recorte.
Os polígonos cinza tapam pedaços de outras pessoas. Na praça, os balões sobre o palácio são apagados."""
import sys
from pathlib import Path
import cv2
import numpy as np

IMG = Path(__file__).resolve().parents[3] / 'robin-hood/imagens'
Q = [cv2.IMWRITE_JPEG_QUALITY, 90]
OUT = Path(sys.argv[1]) / 'referencias'
OUT.mkdir(parents=True, exist_ok=True)

# nome: (imagem, retângulo x0 y0 x1 y1, polígonos a tapar)
ELENCO = {
    'robin': ('parte-6/p3-real',(58,335,352,712),[[(300,560),(352,560),(352,650),(318,650),(296,600)],[(232,335),(352,335),(352,562),(300,562),(290,540),(262,480),(232,440)]]),
    'joao': ('parte-6/p3-real',(222,318,446,668),[[(400,380),(446,380),(446,530),(420,515),(400,480)],[(222,318),(262,318),(245,400),(222,440)],[(222,500),(240,505),(262,560),(300,590),(330,668),(222,668)],[(402,318),(446,318),(446,382),(402,382)]]),
    'grilo': ('parte-6/p3-real',(396,382,500,640),[[(396,518),(422,522),(434,560),(434,640),(396,640)]]),
    'juca': ('parte-6/p3-real',(494,335,645,640),[[(494,335),(524,335),(516,420),(498,440),(494,440)],[(632,540),(645,540),(645,640),(632,640)]]),
    'clara': ('parte-6/p3-real',(622,350,750,645),[[(737,480),(750,470),(750,645),(712,630),(716,560)]]),
    'marta': ('parte-6/p3-real',(714,365,848,652),[[(832,365),(848,365),(848,470),(840,470),(836,420)],[(714,365),(732,365),(736,470),(714,490)]]),
    'caua': ('parte-6/p3-real',(818,250,944,548),[[(818,372),(832,380),(838,430),(834,470),(840,548),(818,548)]]),
    'bastiao': ('parte-6/p3-real',(1064,268,1296,740),[[(1064,268),(1162,268),(1165,345),(1150,392),(1112,425),(1064,430)],[(1064,472),(1105,476),(1165,480),(1160,620),(1140,680),(1064,740)]]),
    'tome': ('parte-6/p12-real',(422,235,592,695),[[(585,300),(592,300),(592,600),(562,600),(578,470),(592,430)],[(422,235),(475,235),(462,320),(422,370)],[(422,450),(462,470),(466,560),(422,640)]]),
    'rosa': ('parte-6/p12-real',(560,255,742,702),[[(560,255),(576,300),(580,380),(560,410)],[(560,470),(580,480),(562,600)]]),
    'rabequeiro': ('parte-4/p17-stage-3',(748,402,904,720),[]),
    'mariana': ('parte-5/p0-real',(575,270,800,745),[]),
'mariana-capuz': ('parte-5/p1-real',(148,178,480,585),[]),
    'guarda': ('parte-5/p12-amanhecer',(1180,250,1290,700),[]),
}


def ler(n):
    im = cv2.imread(str(IMG / f'{n}.webp'))
    if im is None:
        sys.exit(f'não achei {n}.webp')
    return im


def ampliar(im, s):
    return cv2.resize(im, None, fx=s, fy=s, interpolation=cv2.INTER_LANCZOS4)


def sem_baloes(im):
    m = np.zeros(im.shape[:2], np.uint8)
    for x, y in ((618, 258), (690, 254), (758, 258)):
        cv2.rectangle(m, (x - 26, y - 26), (x + 26, y + 16), 255, -1)
    return cv2.inpaint(im, m, 5, cv2.INPAINT_TELEA)


for nome, (img, (x0, y0, x1, y1), tapar) in ELENCO.items():
    o = ampliar(ler(img)[y0:y1, x0:x1], 3)
    for pol in tapar:
        cv2.fillPoly(o, [np.array([[(x - x0) * 3, (y - y0) * 3] for x, y in pol], np.int32)], (200, 200, 200))
    cv2.imwrite(str(OUT / f'{nome}.jpg'), o, Q)

LUGARES = [  # imagem, retângulo, nome, ampliação
    ('parte-6/p3-real', (34, 235, 950, 735), 'elenco-cela', 1.6),
    ('parte-4/p17-real', (330, 104, 955, 322), 'cela', 2),
    ('parte-4/p0-real', (420, 205, 580, 362), 'caua-rosto', 4),
    ('parte-4/p17-stage-3', (0, 0, 1376, 345), 'praca', 1.2),
    ('parte-1/p9-real', (0, 165, 345, 735), 'papel', 1.6),
    ('parte-5/p12-real', (255, 0, 1115, 222), 'portao', 1.6),
    ('parte-2/p14-real', (735, 0, 1110, 325), 'moinho', 2.4),
    ('parte-5/p1-real', (480, 0, 1344, 545), 'riacho', 1.4),
    ('parte-5/p11-stage-2', (1080, 25, 1376, 210), 'castelo', 3),
]
for img, (x0, y0, x1, y1), nome, s in LUGARES:
    im = ler(img)
    if nome == 'praca':
        im = sem_baloes(im)
    cv2.imwrite(str(OUT / f'{nome}.jpg'), ampliar(im[y0:y1, x0:x1], s), Q)
print(len(ELENCO) + len(LUGARES), 'referências em', OUT)
