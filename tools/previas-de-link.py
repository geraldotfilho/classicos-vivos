"""Imagens de prévia de link de cada parte (WhatsApp, redes, Google): a capa do livro em JPG 1200 × 630.

Recorta a ilustração que já existe (nada é gerado) para assets/icones/compartilhar/<livro>-parte-N.jpg.
Só cria as que faltam; com --refazer, refaz todas. O service worker não baixa estas imagens para o tablet.
Uso: python3 tools/previas-de-link.py [--refazer]   (npm run build:previas)
"""
import glob
import os
import re
import sys

from PIL import Image

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DESTINO = os.path.join(RAIZ, 'assets', 'icones', 'compartilhar')
os.makedirs(DESTINO, exist_ok=True)

for html in sorted(glob.glob(os.path.join(RAIZ, '*', 'parte-*.html'))):
    m = re.search(r'parte-(\d+)\.html$', html)
    if not m:
        continue
    livro = os.path.basename(os.path.dirname(html))
    destino = os.path.join(DESTINO, f'{livro}-parte-{m.group(1)}.jpg')
    if os.path.exists(destino) and '--refazer' not in sys.argv:
        continue
    texto = open(html, encoding='utf-8').read()
    base = re.search(r"imagens:\s*['\"]([^'\"]+)['\"]", texto)
    capa = os.path.join(os.path.dirname(html), base.group(1) if base else './imagens/', 'p0-real.webp')
    if not os.path.exists(capa):
        print(f'sem capa: {capa}')
        continue
    img = Image.open(capa).convert('RGB')
    alvo = 1200 / 630
    w, h = img.size
    if w / h > alvo:
        nw = round(h * alvo)
        img = img.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
    else:
        nh = round(w / alvo)
        img = img.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh))
    img.resize((1200, 630), Image.LANCZOS).save(destino, quality=82, optimize=True, progressive=True)
    print(os.path.relpath(destino, RAIZ), os.path.getsize(destino) // 1024, 'KB')
