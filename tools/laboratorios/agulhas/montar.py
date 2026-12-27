"""Pinturas do laboratório 9 (tools/arte/viagem-laboratorio-9.mjs) → peças do jogo. Local e gratuito.
    python3 tools/laboratorios/agulhas/montar.py [ids]     # lê a imagem mais nova de cada id em .cache-arte/viagem-laboratorio-9/
Confira depois as medidas em cena.js: QUARTO (janela, torre, beira da mesa) e MOSTRADOR (meio e raio de cada bússola, impressos aqui).
"""
import glob, sys
import numpy as np
import cv2
from PIL import Image
ORIGEM, DESTINO = '.cache-arte/viagem-laboratorio-9/', 'tools/laboratorios/agulhas/pintura/'
nova = lambda i: sorted(glob.glob(f'{ORIGEM}{i}/*.png'))[-1]
so = sys.argv[1:]; quer = lambda i: (not so or i in so) and glob.glob(f'{ORIGEM}{i}/*.png')


def recorte(i):
    """magenta → alfa"""
    c = np.asarray(Image.open(nova(i)).convert('RGB')).astype(np.float32); fundo = np.median(np.concatenate([c[:12].reshape(-1, 3), c[-12:].reshape(-1, 3), c[:, :12].reshape(-1, 3), c[:, -12:].reshape(-1, 3)]), 0)
    cheio = min(fundo[0], fundo[2]) - fundo[1]; m = np.minimum(c[..., 0], c[..., 2]) - c[..., 1]; a = np.clip((cheio * .80 - m) / (cheio * .62), 0, 1); a[a < .06] = 0
    A = np.maximum(a, .2)[..., None]; f = np.clip((c - (1 - A) * fundo) / A, 0, 255); g = (a > .5).astype(np.uint8)
    beira = cv2.erode(g, np.ones((7, 7))) == 0; sobra = np.clip(np.minimum(f[..., 0], f[..., 2]) - f[..., 1] - 6, 0, None) * beira; f[..., 0] -= sobra; f[..., 2] -= sobra
    f[cv2.dilate(g, np.ones((5, 5))) == 0] = (90, 70, 60); return np.dstack([f, a * 255]).clip(0, 255).astype(np.uint8)


def pecas(q, minimo=.01):
    """as figuras soltas, da esquerda para a direita, cada uma na sua caixa"""
    n, rot, st, _ = cv2.connectedComponentsWithStats(cv2.dilate((q[..., 3] > 60).astype(np.uint8), np.ones((9, 9)))); l = []
    for k in sorted((k for k in range(1, n) if st[k, 4] > q.shape[0] * q.shape[1] * minimo), key=lambda k: st[k, 0]):
        r = q.copy(); r[rot != k, 3] = 0; ys, xs = np.where(r[..., 3] > 20); l.append(r[ys.min():ys.max() + 1, xs.min():xs.max() + 1])
    return l


def salvar(q, nome, lado, qual=88):
    i = q if isinstance(q, Image.Image) else Image.fromarray(q); k = min(1, lado / max(i.size)); i.resize((round(i.width * k), round(i.height * k)), Image.LANCZOS).save(f'{DESTINO}{nome}.webp', quality=qual, method=6); print(nome, i.size, '→', lado)


if quer('quarto-d'):   # a pintura veio com a mesa rasa demais para as bússolas: a parede encosta mais em cima, e o tampo se estica. Dela sai também o quarto em pé
    c = Image.open(nova('quarto-d')).convert('RGB'); w, h = c.size; tampo = (.733, .955)
    for nome, x0, x1, parede, alto in (('quarto-d', 0, 1, .575, .565), ('quarto-p', .2, .8, .69, .47)):
        larg = round(w * (x1 - x0)); ph = round(h * parede); H = round(ph / alto); q = Image.new('RGB', (larg, H)); q.paste(c.crop((round(w * x0), 0, round(w * x0) + larg, ph)), (0, 0)); a = np.asarray(c.crop((round(w * x0), round(h * tampo[0]), round(w * x0) + larg, round(h * tampo[1]))).resize((larg, H - ph), Image.LANCZOS)).astype(np.float32)
        a *= (1 + .16 * np.exp(-np.arange(a.shape[0]) / 5))[:, None, None]; q.paste(Image.fromarray(a.clip(0, 255).astype(np.uint8)), (0, ph)); print(nome, q.size, 'janela (medir)'); salvar(q, nome, 1400, 86)
for n, lado in (('mapa', 1160), ('tempestade', 900), ('campo', 900)):
    if quer(n): salvar(Image.open(nova(n)).convert('RGB'), n, lado, 84)
if quer('bussolas'):
    ps = pecas(recorte('bussolas')); print('bússolas:', len(ps))
    for q, nome in zip(ps, ('axel', 'grauben', 'tio')):
        claro = ((q[..., 3] > 200) & (q[..., :3].min(2) > 175)).astype(np.uint8); n, rot, st, _ = cv2.connectedComponentsWithStats(cv2.morphologyEx(claro, cv2.MORPH_CLOSE, np.ones((15, 15)))); k = max(range(1, n), key=lambda k: st[k, 4]); pts = cv2.findContours((rot == k).astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0]; (x, y), r = cv2.minEnclosingCircle(max(pts, key=cv2.contourArea)); h, w = q.shape[:2]
        baixo = h - y; print(f"  {nome}: meio {x / w:.3f}, {y / h:.3f}; raio do mostrador {r / w:.3f}; raio da caixa {baixo / w:.3f}"); salvar(q, 'bussola-' + nome, 520)
if quer('cortina-torre'):
    ps = pecas(recorte('cortina-torre'), .03); print('cortina e torre:', len(ps)); salvar(ps[0], 'cortina', 700); salvar(ps[-1], 'torre', 640)
for i in (1, 2, 3):
    if not quer(f'folhas-{i}'): continue
    c = np.asarray(Image.open(nova(f'folhas-{i}')).convert('RGB')).astype(int); mag = (np.minimum(c[..., 0], c[..., 2]) - c[..., 1] > 90)
    col, lin = mag.mean(0) > .5, mag.mean(1) > .8; W = c.shape[1]; faixa = [x for x in range(W) if col[x]]; meio = [x for x in faixa if W * .35 < x < W * .65]; ys = [y for y in range(c.shape[0]) if not lin[y]]; print(f'folhas-{i}: faixa', meio[0], meio[-1])
    esq = [x for x in range(meio[0]) if not col[x]]; dir_ = [x for x in range(meio[-1], W) if not col[x]]
    for k, (a, b) in enumerate(((esq[0], esq[-1]), (dir_[0], dir_[-1]))):
        a, b, y0, y1 = a + 5, b - 5, ys[0] + 5, ys[-1] - 5; l = min(b - a, y1 - y0); x = a if b - a <= l else a + (b - a - l) // 3; y = y0 + round((y1 - y0 - l) * (1 if i == 1 and k == 0 else 0 if i == 2 and k == 0 else .5)); salvar(Image.open(nova(f'folhas-{i}')).convert('RGB').crop((x, y, x + l, y + l)), f'pag-{2 * i - 2 + k}', 640, 86)
gr = [n for n in ('grauben-fala', 'grauben-alegre') if quer(n)]
for n in gr:   # a caixa inteira do pedido, para as duas poses ficarem com os pés no mesmo lugar
    q = recorte(n); ys, xs = np.where(q[..., 3] > 127); pe, alt = ys.max(), ys.max() - ys.min(); cx = int(np.median(xs[ys > pe - alt * .12])); w = max(cx - xs.min(), xs.max() - cx) + 10; salvar(np.pad(q, ((0, 0), (w, w), (0, 0)))[ys.min():pe + 1, cx:cx + 2 * w], n, 832)
if quer('folhas-1'):   # a jangada do mapa sai da folha 2: madeira e pano são quentes, o mar é frio
    c = np.asarray(Image.open(DESTINO + 'pag-1.webp').convert('RGB')).astype(int)[140:380, 165:355]; g = (c[..., 0] - c[..., 2] > 4).astype(np.uint8); g = cv2.morphologyEx(g, cv2.MORPH_CLOSE, np.ones((5, 5))); n, rot, st, _ = cv2.connectedComponentsWithStats(g); m = (rot == max(range(1, n), key=lambda k: st[k, 4])).astype(np.uint8)
    cheia = np.zeros_like(m); cv2.drawContours(cheia, [max(cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0], key=cv2.contourArea)], -1, 1, -1); a = cv2.GaussianBlur(cv2.morphologyEx(cheia, cv2.MORPH_OPEN, np.ones((3, 3))).astype(np.float32), (3, 3), 0); q = np.dstack([c, a * 255]).clip(0, 255).astype(np.uint8); ys, xs = np.where(a > .1); salvar(q[ys.min():ys.max() + 1, xs.min():xs.max() + 1], 'jangada', 240)
