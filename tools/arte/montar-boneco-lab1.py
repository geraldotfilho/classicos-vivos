"""Transforma as poses pintadas do tio (tools/arte/viagem-laboratorio-1.mjs) num boneco de stop-motion para o laboratório 1.

As cinco poses saíram com a mesma cabeça e as mesmas botas. Daqui saem, por pose: o corpo recortado (sempre na mesma caixa),
a fundura (relevo) e quatro caras trocáveis: boca fechada ou aberta × olhos abertos ou fechados, emprestadas entre as poses.
Tudo local e gratuito. Precisa de numpy, Pillow, opencv e onnxruntime, e do Depth Anything V2 small em ONNX (Apache-2.0):
    python3 tools/arte/montar-boneco-lab1.py <modelo.onnx>
"""
import glob, sys
import cv2, numpy as np, onnxruntime as ort
from PIL import Image

ORIGEM, DESTINO = '.cache-arte/viagem-laboratorio-1/', 'tools/laboratorios/areias/pintura/'
CAIXA = (150, 60, 790, 1100)              # a mesma para todas: trocar de pose não faz o boneco escorregar
CABECA = (290, 70, 570, 380)              # na pose 'ouve'; nas outras, acompanha o alinhamento
OLHOS, BOCA = ((466, 254), (80, 27)), ((482, 338), (66, 50))
rede = ort.InferenceSession(sys.argv[1], providers=['CPUExecutionProvider'])


def abrir(n):
    return np.asarray(Image.open(sorted(glob.glob(f'{ORIGEM}{n}/*.png'))[-1]).convert('RGB')).astype(np.float32)


def fundura(rgb, lado=770):
    h, w = rgb.shape[:2]; k = lado / max(w, h); W, H = [max(14, round(v * k / 14) * 14) for v in (w, h)]
    x = cv2.resize(rgb / 255, (W, H), interpolation=cv2.INTER_AREA)
    x = ((x - [.485, .456, .406]) / [.229, .224, .225]).transpose(2, 0, 1)[None].astype(np.float32)
    d = rede.run(None, {rede.get_inputs()[0].name: x})[0][0]
    return cv2.resize((d - d.min()) / (d.max() - d.min()), (w, h), interpolation=cv2.INTER_CUBIC)


def recortar(c):
    """Magenta → alfa, com a cor da borda desmisturada (mesma conta do recortar-camada.py, sem cortar a caixa)"""
    m = np.minimum(c[..., 0], c[..., 2]) - c[..., 1]
    a = np.clip((205 - m) / 160, 0, 1); a[a < .05] = 0
    k = np.array([255, 0, 255], np.float32); A = np.maximum(a, .15)[..., None]
    f = np.clip((c - (1 - A) * k) / A, 0, 255)
    sobra = np.clip(np.minimum(f[..., 0], f[..., 2]) - f[..., 1] - 12, 0, None) * (a < .98)   # resto de rosa na borda
    f[..., 0] -= sobra; f[..., 2] -= sobra
    # por baixo do transparente fica a cor do desenho, para a borda não puxar magenta ao diminuir
    solido = (a > .6).astype(np.uint8); p = cv2.inpaint(np.clip(f, 0, 255).astype(np.uint8), (cv2.dilate(solido, np.ones((9, 9))) - solido), 3, cv2.INPAINT_TELEA)
    f = np.where((a > .6)[..., None], f, p); f[cv2.dilate(solido, np.ones((9, 9))) == 0] = (120, 110, 100)
    return np.dstack([f, a * 255]).clip(0, 255).astype(np.uint8)


def macia(centro, raio, forma, borda=.32):
    y, x = np.mgrid[:forma[0], :forma[1]]
    d = np.sqrt(((x - centro[0]) / raio[0]) ** 2 + ((y - centro[1]) / raio[1]) ** 2)
    t = np.clip((1 + borda / 2 - d) / borda, 0, 1); return (t * t * (3 - 2 * t))[..., None]


poses = {n: abrir(f'tio-{n}') for n in ('ouve', 'fala', 'pote', 'espirro', 'cava')}
cinza = lambda c: cv2.cvtColor(c.astype(np.uint8), cv2.COLOR_RGB2GRAY)
H, L = poses['ouve'].shape[:2]
mascara = np.zeros((H, L), np.uint8); mascara[90:370, 330:540] = 255
giro = {'ouve': np.eye(2, 3, dtype=np.float32)}
for n in ('fala', 'pote', 'espirro'):
    _, giro[n] = cv2.findTransformECC(cinza(poses['ouve']), cinza(poses[n]), np.eye(2, 3, dtype=np.float32), cv2.MOTION_EUCLIDEAN, (3, 400, 1e-6), mascara, 5)
# cabeças de todos no lugar da de 'ouve'
nivel = {n: cv2.warpAffine(poses[n], giro[n], (L, H), flags=cv2.INTER_CUBIC | cv2.WARP_INVERSE_MAP, borderValue=(255, 0, 255)) for n in giro}
def dentro(c):
    a = (np.minimum(c[..., 0], c[..., 2]) - c[..., 1] < 20).astype(np.uint8)
    return cv2.GaussianBlur(cv2.erode(a, np.ones((9, 9))).astype(np.float32), (0, 0), 2)[..., None]


MO, MB = macia(*OLHOS, (H, L)), macia(*BOCA, (H, L))
for n in ('ouve', 'fala', 'pote', 'espirro', 'cava'):
    x0, y0, x1, y1 = CAIXA
    Image.fromarray(recortar(poses[n])[y0:y1, x0:x1]).resize((512, 832), Image.LANCZOS).save(f'{DESTINO}tio-{n}.webp', quality=88, method=6)
    a = recortar(poses[n])[..., 3] / 255; d = fundura(poses[n]); d = np.where(a > .5, d, 0)
    d = (d - d[a > .5].min()) / (d[a > .5].max() - d[a > .5].min()); d = cv2.inpaint((d.clip(0, 1) * 255).astype(np.uint8), (a <= .5).astype(np.uint8) * cv2.dilate((a > .5).astype(np.uint8), np.ones((25, 25))), 5, cv2.INPAINT_TELEA)
    Image.fromarray(cv2.GaussianBlur(d, (0, 0), 4)[y0:y1, x0:x1]).resize((128, 208)).save(f'{DESTINO}tio-{n}-relevo.webp', quality=85)
    if n not in ('ouve', 'fala', 'pote'):
        continue
    # quatro caras, montadas no nível de 'ouve' e devolvidas à inclinação desta pose
    base, caras = nivel[n], []
    for boca in ('ouve', 'fala'):
        for olhos in (n, 'espirro'):
            mb, mo = [m * dentro(base) * dentro(nivel[q]) for m, q in ((MB, boca), (MO, olhos))]   # nada de fora do rosto entra
            c = base * (1 - mb) + nivel[boca] * mb
            c = c * (1 - mo) + nivel[olhos] * mo
            c = cv2.warpAffine(c, giro[n], (L, H), flags=cv2.INTER_CUBIC, borderValue=(255, 0, 255))
            caras.append(recortar(c)[CABECA[1]:CABECA[3], CABECA[0]:CABECA[2]])
    Image.fromarray(np.concatenate(caras, 1)).resize((224 * 4, 248), Image.LANCZOS).save(f'{DESTINO}tio-{n}-caras.webp', quality=90, method=6)
print('boneco pronto em', DESTINO)
