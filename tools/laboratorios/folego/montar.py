"""Do lote de arte (.cache-arte/viagem-laboratorio-8/) para o jogo. Local e gratuito (numpy, Pillow).
    python3 tools/laboratorios/folego/montar.py
Massas (fundo, corte, lava): quadrado de ~800 px, claro e escuro nivelados, que repete sem emenda. Jangada: as quatro
poses na mesma caixa, com os troncos no mesmo lugar. Figuras: seis recortes de uma folha só. Abertura: a tela de carregamento."""
import glob
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter

RAIZ = Path(__file__).resolve().parents[3]; ORIGEM = RAIZ / '.cache-arte/viagem-laboratorio-8'; PINTURA = Path(__file__).parent / 'pintura'
ultima = lambda *ns: next((f[-1] for n in ns if (f := sorted(glob.glob(f'{ORIGEM}/{n}/*.png')))), None)


def massa(n, ganho=1.0):
    im = Image.open(ultima(n)).convert('RGB').resize((950, 950), Image.LANCZOS); a = np.asarray(im).astype(float); largo = np.asarray(im.convert('L').filter(ImageFilter.GaussianBlur(150))).astype(float)
    a *= (largo.mean() / largo)[..., None] ** 0.8 * ganho; m = 150; r = (np.arange(m) + .5) / m; r = r * r * (3 - 2 * r)   # as pontas se misturam: repete sem emenda e sem espelho (o espelho desenhava caretas)
    for e in (0, 1): a = np.moveaxis(a, e, 0); fim = a[-m:].copy(); a = a[:-m].copy(); p = r[:, None, None]; a[:m] = a[:m] * p + fim * (1 - p); a = np.moveaxis(a, 0, e)
    Image.fromarray(a.clip(0, 255).astype('uint8')).save(PINTURA / f'{n}.webp', quality=82, method=6)


def recortar(arq):
    """Magenta → alfa, com a borda desmisturada do fundo e sem sobra rosada"""
    c = np.asarray(Image.open(arq).convert('RGB')).astype(np.float32); fundo = np.median(c[:30].reshape(-1, 3), 0); cheio = min(fundo[0], fundo[2]) - fundo[1]; m = np.minimum(c[..., 0], c[..., 2]) - c[..., 1]
    a = np.clip((cheio * .80 - m) / (cheio * .62), 0, 1); a[a < .06] = 0; A = np.maximum(a, .2)[..., None]; f = np.clip((c - (1 - A) * fundo) / A, 0, 255)
    borda = np.asarray(Image.fromarray((a * 255).astype('uint8')).filter(ImageFilter.MinFilter(7))) < 250; sobra = np.clip(np.minimum(f[..., 0], f[..., 2]) - f[..., 1] - 8, 0, None) * borda; f[..., 0] -= sobra; f[..., 2] -= sobra
    f[a == 0] = (110, 90, 80); return np.dstack([f, a * 255]).astype('uint8')


def caixa(im, corte=40): ys, xs = np.where(im[..., 3] > corte); return xs.min(), ys.min(), xs.max() + 1, ys.max() + 1


for n, g in (('fundo', 1.5), ('corte', 1.0), ('lava', 1.12)):
    if ultima(n): massa(n, g); print(n)
if ultima('figuras'):
    im = recortar(ultima('figuras')); H, W = im.shape[:2]
    for i, n in enumerate(('fogo', 'agua', 'bolhas', 'vapor', 'mel', 'massa')):
        q = im[(i // 3) * H // 2:(i // 3 + 1) * H // 2, (i % 3) * W // 3:(i % 3 + 1) * W // 3]; x0, y0, x1, y1 = caixa(q); f = Image.fromarray(q[y0:y1, x0:x1]); f.thumbnail((240, 240), Image.LANCZOS); f.save(PINTURA / f'{n}.webp', quality=86, method=6); print(n, f.size)
poses = {'espera': ultima('jangada-espera-pes', 'jangada-espera'), **{p: ultima(f'jangada-{p}-2', f'jangada-{p}') for p in ('segura', 'susto', 'alegre')}}; q = {}
for p, arq in poses.items():
    if not arq: continue
    im = recortar(arq); x0, y0, x1, y1 = caixa(im); tora = im[y1 - (y1 - y0) // 6:y1]; tx = np.where((tora[..., 3] > 127).sum(0) > 8)[0]; q[p] = (im, tx.min(), tx.max(), y1, y0)
if q:   # os troncos mandam: mesma largura, mesmo centro e mesma linha de baixo em todas
    larg = 760; alto = max((b - t) * larg / (d - e) for _, e, d, b, t in q.values()) + 10; W, H = larg + 60, int(alto) + 8
    for p, (im, e, d, b, t) in q.items():
        k = larg / (d - e); r = Image.fromarray(im).resize((round(im.shape[1] * k), round(im.shape[0] * k)), Image.LANCZOS); o = Image.new('RGBA', (W, H), (110, 90, 80, 0)); o.paste(r, (round(W / 2 - (e + d) / 2 * k), round(H - 4 - b * k))); o.save(PINTURA / f'jangada-{p}.webp', quality=86, method=6); print('jangada', p, o.size, f'{k:.2f}')
if (PINTURA / 'lava.webp').exists() and (PINTURA / 'jangada-espera.webp').exists():   # a abertura: a jangada na pedra derretida, com o miolo livre para cortar em pé ou deitado
    W, H = 1100, 1100; o = Image.new('RGB', (W, H)); fu = Image.open(PINTURA / 'fundo.webp').resize((W, W)); la = Image.open(PINTURA / 'lava.webp').resize((W, W)); o.paste(fu, (0, 0)); a = np.asarray(o).astype(float); y = np.arange(H)[:, None, None]; a = a * .55 + np.array([255, 110, 40]) * .5 * np.exp(-np.abs(y - 610) / 210); o = Image.fromarray(a.clip(0, 255).astype('uint8')); masc = Image.new('L', (W, H), 0); m = np.zeros((H, W), 'uint8'); xs = np.arange(W); topo = 610 + 9 * np.sin(xs * .023) + 5 * np.sin(xs * .06); m[np.arange(H)[:, None] > topo] = 255; masc = Image.fromarray(m).filter(ImageFilter.GaussianBlur(1.5)); o.paste(la, (0, 0), masc)
    j = Image.open(PINTURA / 'jangada-espera.webp'); j = j.resize((560, round(j.height * 560 / j.width)), Image.LANCZOS); o.paste(j, ((W - 560) // 2, 645 - j.height), j); cinza = np.asarray(la.convert('L')).astype(float)[..., None] / 110; agua = Image.fromarray((np.array([60, 128, 138]) * (.65 + .35 * cinza)).clip(0, 255).astype('uint8')); m[np.arange(H)[:, None] < topo + 16] = 0; o.paste(agua, (0, 0), Image.fromarray(m).filter(ImageFilter.GaussianBlur(2))); m[np.arange(H)[:, None] < topo + 62] = 0; o.paste(la, (0, 0), Image.fromarray(m).filter(ImageFilter.GaussianBlur(3))); o.save(PINTURA / 'abertura.webp', quality=74, method=6); print('abertura')
