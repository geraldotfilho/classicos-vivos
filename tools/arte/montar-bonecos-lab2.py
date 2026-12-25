"""Axel e o tio escondendo, do laboratório 2: poses pintadas (tools/arte/viagem-laboratorio-2.mjs) e o clipe do Omni viram
boneco de stop-motion, na mesma caixa e no mesmo tamanho. Local e gratuito (numpy, opencv, onnxruntime, Depth Anything V2 small).
    python3 tools/arte/montar-bonecos-lab2.py <modelo.onnx> [<pasta com os quadros do clipe> <sobe0> <sobe1> <fica1> <escuta: do fim> <ao meio>]
"""
import glob, json, sys
import cv2, numpy as np, onnxruntime as ort
from PIL import Image

ORIGEM, DESTINO = '.cache-arte/viagem-laboratorio-2/', 'tools/laboratorios/caixa/pintura/'
CAIXA = (150, 60, 790, 1100)
rede = ort.InferenceSession(sys.argv[1], providers=['CPUExecutionProvider'])
abrir = lambda f: np.asarray(Image.open(f).convert('RGB')).astype(np.float32)


def fundura(rgb, a, w, h):
    z = ((cv2.resize(rgb / 255, (w, h), interpolation=cv2.INTER_AREA) - [.485, .456, .406]) / [.229, .224, .225]).transpose(2, 0, 1)[None].astype(np.float32)
    d = cv2.resize(rede.run(None, {rede.get_inputs()[0].name: z})[0][0], (rgb.shape[1], rgb.shape[0])); s = a > .5
    d = np.clip((d - np.percentile(d[s], 1)) / (np.percentile(d[s], 99) - np.percentile(d[s], 1)), 0, 1); d[~s] = d[s].mean(); return cv2.GaussianBlur(d * 255, (0, 0), 8)


def recortar(c, fundo, largo):
    """magenta → alfa; `largo`: o vídeo tem sombra no chão e borda mais mole"""
    cheio = min(fundo[0], fundo[2]) - fundo[1]; m = np.minimum(c[..., 0], c[..., 2]) - c[..., 1]
    a = np.clip((cheio * (.70 if largo else .80) - m) / (cheio * (.52 if largo else .62)), 0, 1); a[a < .06] = 0
    n, rot, st, _ = cv2.connectedComponentsWithStats((a > .5).astype(np.uint8)); g = (rot == 1 + st[1:, 4].argmax()).astype(np.uint8); a *= cv2.dilate(g, np.ones((5, 5)))
    A = np.maximum(a, .2)[..., None]; f = np.clip((c - (1 - A) * fundo) / A, 0, 255)
    sobra = np.clip(np.minimum(f[..., 0], f[..., 2]) - f[..., 1] - 8, 0, None) * (cv2.erode(g, np.ones((7, 7))) == 0); f[..., 0] -= sobra; f[..., 2] -= sobra
    miolo = cv2.erode(g, np.ones((3, 3))); p = cv2.inpaint(f.astype(np.uint8), cv2.dilate(g, np.ones((9, 9))) - miolo, 3, cv2.INPAINT_TELEA)
    f = np.where(miolo[..., None] > 0, f, p); f[cv2.dilate(g, np.ones((9, 9))) == 0] = (110, 100, 90); return np.dstack([f, a * 255]).astype(np.float32)


for n in ('axel-ouve', 'axel-fala', 'axel-tapa', 'axel-espanto', 'tio-esconde'):
    c = abrir(sorted(glob.glob(f'{ORIGEM}{n}/*.png'))[-1])
    if n == 'axel-espanto': c = np.roll(c, 32, 1)   # os braços abertos passam da caixa
    q = recortar(c, np.median(c[:40].reshape(-1, 3), 0), False); x0, y0, x1, y1 = CAIXA; a = q[..., 3]
    ys, xs = np.where(a > 127); print(n, 'caixa', xs.min(), ys.min(), xs.max(), ys.max())
    Image.fromarray(q[y0:y1, x0:x1].clip(0, 255).astype(np.uint8)).resize((512, 832), Image.LANCZOS).save(f'{DESTINO}{n}.webp', quality=88, method=6)
    Image.fromarray(fundura(c, a / 255, 574, 770)[y0:y1, x0:x1].astype(np.uint8)).resize((128, 208)).save(f'{DESTINO}{n}-relevo.webp', quality=85)

if len(sys.argv) > 3:
    pasta, (s0, s1, f1, e0, e1) = sys.argv[2], map(int, sys.argv[3:8]); K = 900 / 864; CX = [150 * K - 90, 60 * K + 60, 790 * K - 90, 1100 * K + 60]; COL, CEL, REL = 8, (320, 520), (64, 104)
    quadros = list(range(s0, f1 + 1, 2)) + list(range(e0, e1 - 1, -2))   # escutar é o fim do clipe de trás para a frente: sai da pose parada, sem salto
    q = lambda k: abrir(f'{pasta}/{k:03d}.png'); fundo = np.median(q(1)[:60].reshape(-1, 3), 0)
    M = lambda t: cv2.getAffineTransform(np.float32([[CX[0], CX[1]], [CX[2], CX[1]], [CX[0], CX[3]]]), np.float32([[0, 0], [t[0], 0], [0, t[1]]]))
    cel = lambda v: cv2.warpAffine(cv2.GaussianBlur(v, (0, 0), .75), M(CEL), CEL, flags=cv2.INTER_CUBIC, borderValue=(110, 100, 90, 0))
    ref = np.asarray(Image.open(DESTINO + 'axel-ouve.webp').convert('RGBA').resize(CEL)).astype(np.float32); um = cel(recortar(q(1), fundo, True)); s = (um[..., 3] > 250) & (ref[..., 3] > 250)
    ganho = ref[s][:, :3].std(0) / um[s][:, :3].std(0); soma = ref[s][:, :3].mean(0) - um[s][:, :3].mean(0) * ganho
    lin = -(-len(quadros) // COL); folha = np.zeros((lin * CEL[1], COL * CEL[0], 4), np.uint8); rel = np.zeros((lin * REL[1], COL * REL[0]), np.uint8)
    for i, k in enumerate(quadros):
        c = q(k); r = recortar(c, fundo, True); v = cel(r); v[..., :3] = v[..., :3] * ganho + soma; v[:2, :, 3] = v[-1:, :, 3] = v[:, :1, 3] = v[:, -1:, 3] = 0; y, x = divmod(i, COL)
        folha[y * CEL[1]:(y + 1) * CEL[1], x * CEL[0]:(x + 1) * CEL[0]] = v.clip(0, 255); rel[y * REL[1]:(y + 1) * REL[1], x * REL[0]:(x + 1) * REL[0]] = cv2.warpAffine(fundura(c, r[..., 3] / 255, 434, 770), M(REL), REL, borderValue=128)
    Image.fromarray(folha).save(DESTINO + 'axel-filme.webp', quality=82, method=6); Image.fromarray(rel).save(DESTINO + 'axel-filme-relevo.webp', quality=85)
    nf, p = (f1 - s0) // 2 + 1, (s1 - s0) // 2
    json.dump({'colunas': COL, 'linhas': lin, 'trechos': {'fala': {'sobe': [0, p], 'fica': [p, nf - 1]}, 'escuta': {'sobe': [nf, nf + (e0 - 97) // 2], 'fica': [nf + (e0 - 97) // 2, len(quadros) - 1]}}}, open(DESTINO + 'axel-filme.json', 'w')); print('filme:', len(quadros), 'quadros')
