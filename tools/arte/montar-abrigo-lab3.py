"""Peças do laboratório 3 (tools/arte/viagem-laboratorio-3.mjs): pano e chão viram textura, os perfis viram só contorno (a sombra
que se projeta no pano) e a mão de Hans vira camada. O tio falando sai do mesmo perfil, com o queixo girado. Local e gratuito.
    python3 tools/arte/montar-abrigo-lab3.py        (numpy, opencv, pillow)"""
import glob
import cv2, numpy as np
from PIL import Image

ORIGEM, DESTINO = '.cache-arte/viagem-laboratorio-3/', 'tools/laboratorios/sombra/pintura/'
abrir = lambda n: np.asarray(Image.open(sorted(glob.glob(f'{ORIGEM}{n}/*.png'))[-1]).convert('RGB')).astype(np.float32)
def alfa(c):
    m = np.minimum(c[..., 0], c[..., 2]) - c[..., 1]; return np.clip((215 - m) / 130, 0, 1)

# iguala a luz de fundo (o jogo é que ilumina) e guarda a textura
for n, tam in (('pano', (1344, 756)), ('chao', (1024, 1024))):
    c = abrir(n); base = cv2.GaussianBlur(c, (0, 0), 190); c = np.clip(c / base * base.mean((0, 1)), 0, 255)
    if n == 'chao': c = np.clip(c.mean((0, 1)) + (c - c.mean((0, 1))) * .6, 0, 255) * [1.08, 1, .92]
    Image.fromarray(c.clip(0, 255).astype(np.uint8)).resize(tam, Image.LANCZOS).save(f'{DESTINO}{n}.webp', quality=80, method=6)

def contorno(a, nome): Image.fromarray(np.dstack([np.zeros((*a.shape, 3), np.uint8), (a * 255).astype(np.uint8)])).resize((384, 512), Image.LANCZOS).save(f'{DESTINO}{nome}.webp', quality=80, method=6)
tio = cv2.resize(alfa(abrir('perfil-tio')), (768, 1024), interpolation=cv2.INTER_AREA); H, W = 1152, 864
# o narigão da piada: o perfil é o do boneco, com o nariz esticado para a frente, como faz uma luz rasante
yy, xx = np.mgrid[0:1024, 0:768].astype(np.float32); peso = np.exp(-(((yy - 478) / 46) ** 2)) * .75; x0 = 560
tio = cv2.remap(tio, np.where(xx > x0, x0 + (xx - x0) / (1 + peso), xx), yy, cv2.INTER_LINEAR)
# falando: o queixo gira para baixo a partir da orelha e abre a boca debaixo do bigode. (O perfil-tio-fala pintado mal mudava o contorno)
area = lambda *p: cv2.fillPoly(np.zeros((1024, 768), np.uint8), [np.int32(p)], 1).astype(np.float32)
queixo = tio * area((400, 600), (476, 628), (640, 610), (640, 672), (400, 672)); gira = cv2.warpAffine(queixo, cv2.getRotationMatrix2D((410, 570), -15, 1), (768, 1024)); aberta = tio * (1 - area((486, 628), (640, 594), (640, 672), (486, 672)))
contorno(tio, 'perfil-tio'); m = cv2.GaussianBlur(np.maximum(aberta, gira), (0, 0), 6); contorno(np.where(yy > 585, np.clip((m - .5) * 5 + .5, 0, 1), tio) * (yy < 740) + tio * (yy >= 740), 'perfil-tio-fala')
h = alfa(abrir('perfil-hans')); q = np.zeros((H, W), np.float32); q[H - h.shape[0]:] = h; contorno(q, 'perfil-hans')

c = abrir('mao-hans'); a = alfa(c); A = np.maximum(a, .2)[..., None]; f = np.clip((c - (1 - A) * [255, 0, 255]) / A, 0, 255)
borda = cv2.erode((a > .97).astype(np.uint8), np.ones((5, 5))) == 0; sobra = np.clip(np.minimum(f[..., 0], f[..., 2]) - f[..., 1] - 12, 0, None) * borda; f[..., 0] -= sobra; f[..., 2] -= sobra
ys, xs = np.where(a > .5); x0, x1, y0 = xs.min() - 8, xs.max() + 8, ys.min() - 8; r = np.dstack([f, a * 255])[y0:, x0:x1].astype(np.uint8)
# a manga continua para fora da tela: o último pedaço do tricô, espelhado, algumas vezes
faixa = r[-240:]; r = np.vstack([r] + [faixa[::-1], faixa] * 2); print('mão', r.shape, 'pedrinha em', (185 / 600 * 1152 * .75 - x0) / (x1 - x0))
Image.fromarray(r).resize((round(r.shape[1] * 1200 / r.shape[0]), 1200), Image.LANCZOS).save(f'{DESTINO}mao-hans.webp', quality=86, method=6)
# a mesma mão depois de soltar a pedrinha: tira o creme (pouca cor) dentro do círculo dela
v = r.copy(); Y, X = np.mgrid[0:v.shape[0], 0:v.shape[1]]; k = v.shape[1] / 258; perto = np.hypot((X - 48 * k) / 38, (Y - 67 * k) / 37) < k; perto &= (Y < 85 * k) | (X > 57 * k); pele = (v[..., 0].astype(int) - v[..., 2] >= 58) & (v[..., 0] > 178); pele = cv2.morphologyEx(pele.astype(np.uint8), cv2.MORPH_OPEN, np.ones((13, 13))); creme = perto & ((pele == 0) | (X < 62 * k) & (Y < 84 * k)); v[..., 3] = np.where(cv2.GaussianBlur(creme.astype(np.float32), (0, 0), 1.5) > .4, 0, v[..., 3]); _, rot, st, _ = cv2.connectedComponentsWithStats((v[..., 3] > 60).astype(np.uint8)); v[..., 3] = v[..., 3] * (cv2.dilate((rot == 1 + st[1:, 4].argmax()).astype(np.uint8), np.ones((3, 3))))
Image.fromarray(v).resize((round(v.shape[1] * 1200 / v.shape[0]), 1200), Image.LANCZOS).save(f'{DESTINO}mao-vazia.webp', quality=86, method=6)
Image.open(sorted(glob.glob(f'{ORIGEM}p14-abrigo/*.png'))[-1]).convert('RGB').resize((1344, 756), Image.LANCZOS).save('viagem-ao-centro-da-terra/imagens/parte-1/p14-real.webp', quality=82, method=6)
