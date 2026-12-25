"""Duna, deserto, rio e vulcão do laboratório 1: de cada pintura saem o fundo em webp, o relevo e o mapa do que se mexe.
Mapa: R = água (cresce da beira para dentro); G = distância até a beira, no mar, ou direção da correnteza, no rio;
B = planta que balança (mais, no alto) ou, no vulcão, a lava da cratera. Local e gratuito; mesmas dependências do boneco.
    python3 tools/arte/montar-lugares-lab1.py <modelo.onnx>
"""
import glob, json, sys
import cv2, numpy as np, onnxruntime as ort
from PIL import Image

DESTINO = 'tools/laboratorios/areias/pintura/'
rede = ort.InferenceSession(sys.argv[1], providers=['CPUExecutionProvider'])


def fundura(rgb, lado=770):
    H, W = rgb.shape[:2]; k = lado / W; w, h = round(W * k / 14) * 14, round(H * k / 14) * 14
    q = ((cv2.resize(rgb.astype(np.float32) / 255, (w, h), interpolation=cv2.INTER_AREA) - [.485, .456, .406]) / [.229, .224, .225]).transpose(2, 0, 1)[None].astype(np.float32)
    d = rede.run(None, {rede.get_inputs()[0].name: q})[0][0]
    return cv2.resize((d - d.min()) / (d.max() - d.min()), (W, H), interpolation=cv2.INTER_CUBIC).clip(0, 1)


def maiores(m, area):
    n, rot, st, _ = cv2.connectedComponentsWithStats(m.astype(np.uint8)); return np.isin(rot, [k for k in range(1, n) if st[k, 4] > area]).astype(np.uint8)


def balanco(m, minimo):
    """planta: 0 no pé, 1 na ponta, moita por moita"""
    n, rot, st, _ = cv2.connectedComponentsWithStats(cv2.dilate(m, np.ones((9, 9)))); b = np.zeros(m.shape, np.float32); y = np.mgrid[:m.shape[0], :m.shape[1]][0]
    for k in range(1, n):
        if st[k, 4] < minimo: continue
        alto, h = st[k, 1], st[k, 3]; b = np.maximum(b, (rot == k) * np.clip((alto + h - y) / h, 0, 1) ** 1.5)
    return cv2.GaussianBlur(b, (0, 0), 5)


for nome in ('duna', 'deserto', 'rio', 'vulcao'):
    im = np.asarray(Image.open(sorted(glob.glob(f'.cache-arte/viagem-laboratorio-1/{nome}-fundo/*.png'))[-1]).convert('RGB')); H, W = im.shape[:2]
    R, G, B = [im[..., k].astype(int) for k in range(3)]; y, x = np.mgrid[:H, :W]
    Image.fromarray(im).save(f'{DESTINO}{nome}-fundo.webp', quality=86, method=6)
    Image.fromarray((cv2.GaussianBlur(fundura(im), (0, 0), 2.2) * 255).astype(np.uint8)).resize((288, 216), Image.LANCZOS).save(f'{DESTINO}{nome}-relevo.png')
    agua = np.zeros((H, W), np.uint8); g = np.full((H, W), .5, np.float32); b = np.zeros((H, W), np.float32)
    if nome in ('duna', 'vulcao'):
        horizonte = H * (.452 if nome == 'duna' else .402)
        agua = maiores((B > R + 22) & (y > horizonte), 3000)
        if nome == 'vulcao': agua = maiores(cv2.morphologyEx(((B > R + 14) | (im.min(2) > 150)).astype(np.uint8) * (y > horizonte) * (x > W * .5), cv2.MORPH_CLOSE, np.ones((9, 9))), 4000)
        dist = cv2.distanceTransform(agua, cv2.DIST_L2, 5) - cv2.distanceTransform(1 - agua, cv2.DIST_L2, 5); g = np.clip(.5 + dist / 160, 0, 1)
        r = cv2.GaussianBlur(agua.astype(np.float32), (0, 0), 2)
    if nome == 'rio':
        agua = maiores(cv2.morphologyEx(((B > R + 24) & (y > H * .40)).astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3))), 9000)
        cheio = cv2.morphologyEx(agua, cv2.MORPH_CLOSE, np.ones((61, 61)))
        ys = np.where(cheio.sum(1) > 6)[0]; meio = np.array([np.mean(np.where(cheio[k])[0]) for k in ys]); meio = np.convolve(np.pad(meio, 20, 'edge'), np.ones(41) / 41, 'valid')
        inc = np.gradient(meio); inc = np.convolve(np.pad(inc, 28, 'edge'), np.hanning(57) / np.hanning(57).sum(), 'valid'); inc = np.interp(np.arange(H), ys, inc); dx = (inc / np.sqrt(1 + inc ** 2))[:, None] * np.ones((1, W)); g = (dx * .5 + .5).astype(np.float32)
        r = np.clip(cv2.distanceTransform(agua, cv2.DIST_L2, 5) / 16, 0, 1)
        largura = np.array([cheio[k].sum() for k in ys]); passo = max(1, len(ys) // 24)
        json.dump([[round(meio[k] / W, 4), round(ys[k] / H, 4), round(largura[k] / W, 4)] for k in range(0, len(ys), passo)], open(DESTINO + 'rio-leito.json', 'w'))
    if nome == 'deserto': continue
    lum = im.mean(2)
    if nome == 'duna': b = balanco(maiores((G > B + 22) & (lum < 135) & (x < W * .4) & (y > H * .38), 200), 600)
    if nome == 'rio': b = balanco(maiores((G > R + 14) & (G > B + 20) & (lum < 118) & (x < W * .33) & (y < H * .50), 1500), 3000) * .8
    if nome == 'vulcao': b = cv2.GaussianBlur(maiores((R > 170) & (G < 140) & (B < 120) & (y < H * .3), 400).astype(np.float32), (0, 0), 7)
    Image.fromarray((np.dstack([r, g, b]).clip(0, 1) * 255).astype(np.uint8)).resize((576, 432), Image.LANCZOS).save(f'{DESTINO}{nome}-mapa.png')
