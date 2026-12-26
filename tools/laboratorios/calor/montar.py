"""Pinturas do laboratório 4 (tools/arte/viagem-laboratorio-4.mjs) → sprites do jogo. Local e gratuito.
    python3 tools/laboratorios/calor/montar.py        # lê a imagem mais nova de cada id em .cache-arte/viagem-laboratorio-4/
"""
import glob, json, subprocess, sys, os
import numpy as np
import cv2
from PIL import Image
ORIGEM, DESTINO, TMP = '.cache-arte/viagem-laboratorio-4/', 'tools/laboratorios/calor/pintura/', '.cache-arte/montagem/lab4/'
os.makedirs(TMP, exist_ok=True)
nova = lambda i: sorted(glob.glob(f'{ORIGEM}{i}/*.png'))[-1]


def recorte(i, justo=True):
    """magenta → alfa, na caixa inteira; `justo`: corta na figura"""
    c = np.asarray(Image.open(nova(i)).convert('RGB')).astype(np.float32); fundo = np.median(np.concatenate([c[:12].reshape(-1, 3), c[-12:].reshape(-1, 3), c[:, :12].reshape(-1, 3), c[:, -12:].reshape(-1, 3)]), 0)
    cheio = min(fundo[0], fundo[2]) - fundo[1]; m = np.minimum(c[..., 0], c[..., 2]) - c[..., 1]; a = np.clip((cheio * .80 - m) / (cheio * .62), 0, 1); a[a < .06] = 0
    A = np.maximum(a, .2)[..., None]; f = np.clip((c - (1 - A) * fundo) / A, 0, 255); g = (a > .5).astype(np.uint8)
    beira = cv2.erode(g, np.ones((7, 7))) == 0; sobra = np.clip(np.minimum(f[..., 0], f[..., 2]) - f[..., 1] - 6, 0, None) * beira; f[..., 0] -= sobra; f[..., 2] -= sobra
    f[cv2.dilate(g, np.ones((5, 5))) == 0] = (90, 70, 60); q = np.dstack([f, a * 255]).clip(0, 255).astype(np.uint8)
    n, rot, st, _ = cv2.connectedComponentsWithStats(cv2.dilate(g, np.ones((9, 9)))); bons = [k for k in range(1, n) if st[k, 4] > q.shape[0] * q.shape[1] * .002]; q[~np.isin(rot, bons), 3] = 0
    if not justo: return q
    ys, xs = np.where(q[..., 3] > 20); return q[ys.min():ys.max() + 1, xs.min():xs.max() + 1]


def salvar(q, nome, lado, qual=88):
    i = Image.fromarray(q); k = min(1, lado / max(i.size)); i.resize((round(i.width * k), round(i.height * k)), Image.LANCZOS).save(f'{DESTINO}{nome}.webp', quality=qual, method=6); print(nome, i.size, '→', lado)


so = sys.argv[1:]
quer = lambda i: (not so or i in so) and glob.glob(f'{ORIGEM}{i}/*.png')
for n in ('tunel-d', 'tunel-p'):
    if quer(n): Image.open(nova(n)).convert('RGB').save(f'{DESTINO}{n}.webp', quality=84, method=6)
if quer('coisas'):
    q = recorte('coisas'); n, rot, st, cen = cv2.connectedComponentsWithStats(cv2.dilate((q[..., 3] > 100).astype(np.uint8), np.ones((13, 13)))); ps = [k for k in range(1, n) if st[k, 4] > 6000]
    meio = q.shape[0] / 2; ps.sort(key=lambda k: (cen[k][1] > meio, cen[k][0])); print('coisas:', len(ps))
    for k, nome in zip(ps, ['cha', 'cantil', 'pedra', 'panela', 'manta', 'martelo', 'meia']):
        r = q.copy(); r[rot != k, 3] = 0; ys, xs = np.where(r[..., 3] > 20); salvar(r[ys.min():ys.max() + 1, xs.min():xs.max() + 1], nome, 420)
if quer('termometro'): salvar(recorte('termometro'), 'termometro', 900)
for n in ('tio-mede', 'tio-contente', 'tio-espera'):
    if quer(n):   # a mesma caixa dos bonecos do laboratório 2: 640 × 1040 da pintura, pés no mesmo lugar
        q = recorte(n, False); ys, xs = np.where(q[..., 3] > 127); print(n, 'caixa', xs.min(), ys.min(), xs.max(), ys.max(), q.shape)
        pe = ys.max(); alt = pe - ys.min(); cx = int(np.median(xs[ys > pe - alt * .12])); w = max(cx - xs.min(), xs.max() - cx) + 14; j = q[ys.min():pe + 1, max(0, cx - w):cx + w]; salvar(j, n, 900)
if quer('axel-sorri'):   # a caixa das poses do laboratório 2, para as caras se trocarem
    q = recorte('axel-sorri', False)[60:1100, 150:790]; ys, xs = np.where(q[..., 3] > 127); print('axel-sorri', xs.min() / 640, ys.min() / 1040, xs.max() / 640, ys.max() / 1040); Image.fromarray(q).resize((512, 832), Image.LANCZOS).save(f'{DESTINO}axel-sorri.webp', quality=88, method=6)
for n, lado in (('tio-dorme', 820), ('axel-deita', 820), ('hans', 640), ('mao', 560)):
    if quer(n):
        q = recorte(n)
        if n == 'mao': q[..., 3] = (q[..., 3] * np.clip(np.arange(q.shape[0]) / (q.shape[0] * .2), 0, 1)[:, None]).astype(np.uint8)   # a manga some no alto
        salvar(q, n, lado)
json.dump(sorted('pintura/' + f for f in os.listdir(DESTINO)) + ['img/axel.webp', 'img/tio.webp', 'img/hans.webp'], open('tools/laboratorios/calor/abertura.json', 'w'), indent=0)
print('total', sum(os.path.getsize(DESTINO + f) for f in os.listdir(DESTINO)) // 1024, 'KB')
