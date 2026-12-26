"""Peças do laboratório 5 (tools/arte/viagem-laboratorio-5.mjs): recorta as camadas do magenta, separa as quatro coisas e reduz tudo.
Local e gratuito. Uso, na raiz: python3 tools/laboratorios/camadas/montar-arte.py        (numpy, opencv, pillow)"""
import glob
import cv2, numpy as np
from PIL import Image

ORIGEM, AQUI = '.cache-arte/viagem-laboratorio-5/', 'tools/laboratorios/camadas/'
abrir = lambda n: np.asarray(Image.open(sorted(glob.glob(f'{ORIGEM}{n}/*.png'))[-1]).convert('RGB')).astype(np.float32)
def recorta(c, junto=False):
    """Tira o magenta: alfa pelo excesso, cor desmisturada e sem resto rosado na beira; fica só a maior peça (ou, com `junto`, as grandes todas)"""
    a = np.clip((205 - (np.minimum(c[..., 0], c[..., 2]) - c[..., 1])) / 130, 0, 1); a[a < .12] = 0; n, rot, st, _ = cv2.connectedComponentsWithStats((a > .3).astype(np.uint8))
    maior = cv2.dilate(np.isin(rot, [k for k in range(1, n) if st[k, 4] >= st[1:, 4].max() * (.05 if junto else 1)]).astype(np.uint8), np.ones((5, 5))); a = a * maior; A = np.maximum(a, .2)[..., None]; f = np.clip((c - (1 - A) * [255, 0, 255]) / A, 0, 255)
    borda = cv2.erode((a > .97).astype(np.uint8), np.ones((5, 5))) == 0; sobra = np.clip(np.minimum(f[..., 0], f[..., 2]) - f[..., 1] - 8, 0, None) * borda; f[..., 0] -= sobra; f[..., 2] -= sobra
    ys, xs = np.where(a > .4); m = 6; return np.dstack([f, a * 255])[max(0, ys.min() - m):ys.max() + m, max(0, xs.min() - m):xs.max() + m].clip(0, 255).astype(np.uint8)
def salva(v, nome, larg, q=86): i = Image.fromarray(v); i.resize((larg, round(i.height * larg / i.width)), Image.LANCZOS).save(f'{AQUI}pintura/{nome}.webp', quality=q, method=6); print(nome, i.size, '→', larg)

c = abrir('areias'); salva(c.astype(np.uint8), 'areias', 768, 80)
c = abrir('coisas'); H, W = c.shape[0] // 2, c.shape[1] // 2
for k, n in enumerate(['concha', 'tatuzinho', 'peixe', 'folha']): y, x = k // 2 * H, k % 2 * W; salva(recorta(c[y:y + H, x:x + W]), n, 300)
c = abrir('fundo'); salva(cv2.GaussianBlur(c, (0, 0), 1.6).astype(np.uint8), 'fundo', 1024, 74)
for n, l in (('tio-dorme', 620), ('hans', 380), ('trio', 460)): salva(recorta(abrir(n), n == 'trio'), n, l)
