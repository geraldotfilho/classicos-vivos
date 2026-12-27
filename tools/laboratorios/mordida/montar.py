"""Pinturas do laboratório 7 (tools/arte/viagem-laboratorio-7.mjs) → sprites do jogo. Local e gratuito (numpy, opencv, Pillow).
    python3 tools/laboratorios/mordida/montar.py [id ...]     # lê a imagem mais nova de cada id em .cache-arte/viagem-laboratorio-7/
"""
import glob, json, os, sys
from pathlib import Path
import cv2, numpy as np
from PIL import Image
AQUI = Path(__file__).parent; ORIGEM = AQUI.parents[2] / '.cache-arte/viagem-laboratorio-7'; DESTINO = AQUI / 'pintura'
nova = lambda i: (sorted(glob.glob(f'{ORIGEM}/{dict(tio="tio-curioso").get(i, i)}/*.png')) or sorted(glob.glob(f'{ORIGEM}/{i}/*.png')) or [None])[-1]   # meu tio curioso: vale a segunda tentativa
so = sys.argv[1:]; quer = lambda i: (not so or i in so) and nova(i)


def recorte(i):
    """magenta → alfa, sem halo rosa, na caixa inteira"""
    im = Image.open(nova(i)); c = np.asarray(im.convert('RGB')).astype(np.float32)
    fundo = np.median(np.concatenate([c[:10].reshape(-1, 3), c[:, :6].reshape(-1, 3), c[:, -6:].reshape(-1, 3)]), 0); cheio = min(fundo[0], fundo[2]) - fundo[1]; print(i, im.size, im.mode, 'fundo', fundo.round())
    m = np.minimum(c[..., 0], c[..., 2]) - c[..., 1]; a = np.clip((cheio * .80 - m) / (cheio * .62), 0, 1); a[a < .06] = 0
    A = np.maximum(a, .2)[..., None]; f = np.clip((c - (1 - A) * fundo) / A, 0, 255); g = (a > .5).astype(np.uint8)
    beira = cv2.erode(g, np.ones((7, 7))) == 0; sobra = np.clip(np.minimum(f[..., 0], f[..., 2]) - f[..., 1] - 6, 0, None) * beira; f[..., 0] -= sobra; f[..., 2] -= sobra
    miolo = cv2.erode(g, np.ones((3, 3))); p = cv2.inpaint(f.astype(np.uint8), cv2.dilate(g, np.ones((9, 9))) - miolo, 3, cv2.INPAINT_TELEA); f = np.where(miolo[..., None] > 0, f, p); f[cv2.dilate(g, np.ones((9, 9))) == 0] = (110, 90, 70)
    n, rot, st, _ = cv2.connectedComponentsWithStats(cv2.dilate(g, np.ones((9, 9)))); bons = [k for k in range(1, n) if st[k, 4] > g.size * .003]; a[~np.isin(rot, bons)] = 0
    return np.dstack([f, a * 255]).clip(0, 255).astype(np.uint8)


def caixa(q): ys, xs = np.where(q[..., 3] > 40); return xs.min(), ys.min(), xs.max() + 1, ys.max() + 1
def salvar(q, nome, lado, qual=86): i = Image.fromarray(q); k = min(1, lado / max(i.size)); i.resize((round(i.width * k), round(i.height * k)), Image.LANCZOS).save(DESTINO / f'{nome}.webp', quality=qual, method=6); print('  ', nome, i.size, '→', lado)


for n in ('tabua', 'agua'):
    if quer(n): Image.open(nova(n)).convert('RGB').crop((16, 16, 1008, 1008)).save(DESTINO / f'{n}.webp', quality=82, method=6)
for n, lado in (('jangada', 1000), ('hans', 560), ('axel-deitado', 900), ('golfinho', 900)):
    if quer(n): q = recorte(n); x, y, X, Y = caixa(q); salvar(q[y:Y, x:X], n, lado)
for quem in (('axel', 'axel-espanto'), ('tio', 'tio-alegre')):   # as duas caras na mesma caixa, para se trocarem sem salto
    if any(quer(n) for n in quem):
        q = {n: recorte(n) for n in quem if nova(n)}; cs = [caixa(v) for v in q.values()]; x, y, X, Y = min(c[0] for c in cs), min(c[1] for c in cs), max(c[2] for c in cs), max(c[3] for c in cs); print(cs)
        for n, v in q.items(): salvar(v[y:Y, x:X], n, 640)
if quer('comidas'):
    q = recorte('comidas'); h, w = q.shape[0] // 2, q.shape[1] // 2
    for nome, (j, i) in {'peixe': (0, 0), 'concha': (0, 1), 'concha-aberta': (1, 0), 'alga': (1, 1)}.items(): r = q[j * h:(j + 1) * h, i * w:(i + 1) * w]; x, y, X, Y = caixa(r); salvar(r[y:Y, x:X], nome, 460 if nome[0] != 'c' else 330)
json.dump(['img/abertura.webp', 'img/axel.webp', 'img/tio.webp', 'img/hans.webp'] + sorted(f'pintura/{f}' for f in os.listdir(DESTINO)), open(AQUI / 'abertura.json', 'w')); print('total', sum(f.stat().st_size for f in DESTINO.iterdir()) // 1024, 'KB')
