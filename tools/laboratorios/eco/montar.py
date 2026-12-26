"""Do lote de arte (.cache-arte/viagem-laboratorio-6/) para o jogo: pedra em WebP com o relevo dela, e bonecos recortados do
magenta, todas as poses de cada um na mesma caixa e com os pés no mesmo lugar. Local e gratuito (numpy, opencv, Pillow).
    python3 tools/laboratorios/eco/montar.py [id ...]      # sem ids, monta tudo o que houver no lote
Relevo: a inclinação de cada ponto da pedra (R: para a direita, G: para baixo), tirada do claro e escuro da pintura. É o que faz
o anel de luz raspar na massinha."""
import glob, sys
from pathlib import Path
import cv2, numpy as np
from PIL import Image, ImageFilter

RAIZ = Path(__file__).resolve().parents[3]; ORIGEM = RAIZ / '.cache-arte/viagem-laboratorio-6'; PINTURA = Path(__file__).parent / 'pintura'
PEDRAS = ('caverna-d', 'caverna-p', 'tunel-d', 'tunel-p'); BONECOS = {'axel': ('axel-ouve', 'axel-grita', 'axel-alegre'), 'tio': ('tio-ouve', 'tio-alegre'), 'hans': ('hans',)}
ultima = lambda n: (sorted(glob.glob(f'{ORIGEM}/{n}-bocas/*.png')) or sorted(glob.glob(f'{ORIGEM}/{n}/*.png')) or [None])[-1]   # -bocas: a segunda tentativa


def relevo(im, destino):
    im = im.convert('L').resize((im.width // 2, im.height // 2), Image.LANCZOS); fino, largo = (np.asarray(im.filter(ImageFilter.GaussianBlur(r)), float) / 255 for r in (1.8, 26))
    gy, gx = np.gradient(fino - largo); k = 1 / (np.percentile(np.hypot(gx, gy), 97) + 1e-6); rg = [np.clip(-g * k * .5 + .5, 0, 1) * 255 for g in (gx, gy)]
    Image.fromarray(np.stack([*rg, np.full_like(gx, 255)], -1).astype('uint8')).save(destino, quality=80, method=6)


def recortar(arq):
    im = Image.open(arq)
    if im.mode == 'RGBA' and np.asarray(im)[..., 3].min() < 10: return np.asarray(im).astype(np.float32)
    c = np.asarray(im.convert('RGB')).astype(np.float32); fundo = np.median(c[:30].reshape(-1, 3), 0); cheio = min(fundo[0], fundo[2]) - fundo[1]; m = np.minimum(c[..., 0], c[..., 2]) - c[..., 1]
    a = np.clip((cheio * .80 - m) / (cheio * .62), 0, 1); a[a < .06] = 0; n, rot, st, _ = cv2.connectedComponentsWithStats((a > .5).astype(np.uint8)); g = (rot == 1 + st[1:, 4].argmax()).astype(np.uint8); a *= cv2.dilate(g, np.ones((5, 5)))
    A = np.maximum(a, .2)[..., None]; f = np.clip((c - (1 - A) * fundo) / A, 0, 255); sobra = np.clip(np.minimum(f[..., 0], f[..., 2]) - f[..., 1] - 8, 0, None) * (cv2.erode(g, np.ones((7, 7))) == 0); f[..., 0] -= sobra; f[..., 2] -= sobra
    miolo = cv2.erode(g, np.ones((3, 3))); p = cv2.inpaint(f.astype(np.uint8), cv2.dilate(g, np.ones((9, 9))) - miolo, 3, cv2.INPAINT_TELEA); f = np.where(miolo[..., None] > 0, f, p); f[cv2.dilate(g, np.ones((9, 9))) == 0] = (110, 100, 90); return np.dstack([f, a * 255])


so = sys.argv[1:]
for n in PEDRAS:
    if ultima(n) and (not so or n in so): im = Image.open(ultima(n)).convert('RGB'); im.save(PINTURA / f'{n}.webp', quality=84, method=6); print(n, im.size)
    if (PINTURA / f'{n}.webp').exists(): relevo(Image.open(PINTURA / f'{n}.webp').convert('RGB'), PINTURA / f'{n}-relevo.webp')
for quem, poses in BONECOS.items():
    q = {n: recortar(ultima(n)) for n in poses if ultima(n) and (not so or quem in so)}
    if not q: continue
    caixas = {}
    for n, im in q.items():   # os pés: o meio do que toca o chão
        ys, xs = np.where(im[..., 3] > 127); pe = xs[ys > ys.max() - (ys.max() - ys.min()) * .06]; caixas[n] = (xs.min() - (cx := (pe.min() + pe.max()) / 2), xs.max() - cx, ys.min() - ys.max(), cx, ys.max())
    meio = max(max(-c[0], c[1]) for c in caixas.values()) + 8; alto = max(-c[2] for c in caixas.values()) + 8
    for n, im in q.items():
        *_, cx, pe = caixas[n]; M = np.float32([[1, 0, meio - cx], [0, 1, alto - pe]]); o = cv2.warpAffine(im, M, (int(2 * meio), int(alto + 6)), flags=cv2.INTER_LINEAR, borderValue=(110, 100, 90, 0)); e = 760 / o.shape[0]
        Image.fromarray(o.clip(0, 255).astype(np.uint8)).resize((round(o.shape[1] * e), 760), Image.LANCZOS).save(PINTURA / f'{n}.webp', quality=86, method=6); print(n, o.shape, [round(v) for v in caixas[n]])
