"""Recorta o clipe do tio (Gemini Omni, fundo magenta) em quadros de stop-motion, a 12 por segundo, na mesma caixa e no mesmo
tamanho das poses pintadas (montar-boneco-lab1.py): o jogo passa da pintura ao filme e volta sem salto. Local e gratuito.
    ffmpeg -i gestos.mp4 quadros/%03d.png && python3 tools/arte/montar-gestos-lab1.py <modelo.onnx> <pasta dos quadros>
"""
import sys
import cv2, numpy as np, onnxruntime as ort
from PIL import Image

DESTINO, PASTA = 'tools/laboratorios/areias/pintura/', sys.argv[2]
rede = ort.InferenceSession(sys.argv[1], providers=['CPUExecutionProvider'])
K = 900 / 864; CX = [150 * K - 90, 60 * K + 60, 790 * K - 90, 1100 * K + 60]     # a CAIXA das poses, vista no quadro 720 × 1280
COLUNAS, CEL, REL = 8, (320, 520), (64, 104)
FALA, CAVA = list(range(9, 67, 2)), list(range(70, 108, 2))                       # quadros do clipe (24 por segundo), de dois em dois
abrir = lambda k: np.asarray(Image.open(f'{PASTA}/{k:03d}.png').convert('RGB')).astype(np.float32)
fundo = np.median(np.concatenate([abrir(1)[:60].reshape(-1, 3), abrir(60)[:60].reshape(-1, 3)]), 0)
cheio = min(fundo[0], fundo[2]) - fundo[1]


def recortar(c):
    m = np.minimum(c[..., 0], c[..., 2]) - c[..., 1]
    a = np.clip((cheio * .70 - m) / (cheio * .52), 0, 1); a[a < .06] = 0         # a sombra no chão magenta também sai
    n, rot, st, _ = cv2.connectedComponentsWithStats((a > .5).astype(np.uint8)); grande = (rot == 1 + st[1:, 4].argmax()).astype(np.uint8)
    a *= cv2.dilate(grande, np.ones((5, 5)))                                       # farelos soltos do vídeo ficam de fora
    A = np.maximum(a, .2)[..., None]; f = np.clip((c - (1 - A) * fundo) / A, 0, 255)
    sobra = np.clip(np.minimum(f[..., 0], f[..., 2]) - f[..., 1] - 6, 0, None) * (cv2.erode(grande, np.ones((7, 7))) == 0); f[..., 0] -= sobra; f[..., 2] -= sobra
    miolo = cv2.erode(grande, np.ones((3, 3))); borda = cv2.dilate(grande, np.ones((9, 9))) - miolo
    p = cv2.inpaint(f.astype(np.uint8), borda, 3, cv2.INPAINT_TELEA); f = np.where(miolo[..., None] > 0, f, p); f[cv2.dilate(grande, np.ones((9, 9))) == 0] = (110, 100, 90)
    return f, a


# o vídeo muda um pouco a cor: iguala à pose pintada, canal a canal, pela média e pelo contraste
ref = np.asarray(Image.open(DESTINO + 'tio-ouve.webp').convert('RGBA').resize(CEL)).astype(np.float32)
M = cv2.getAffineTransform(np.float32([[CX[0], CX[1]], [CX[2], CX[1]], [CX[0], CX[3]]]), np.float32([[0, 0], [CEL[0], 0], [0, CEL[1]]]))
def caixa(f, a):
    v = np.dstack([f, a * 255]).astype(np.float32); v = cv2.GaussianBlur(v, (0, 0), .75)
    return cv2.warpAffine(v, M, CEL, flags=cv2.INTER_CUBIC, borderValue=(110, 100, 90, 0))
um = caixa(*recortar(abrir(1))); s = (um[..., 3] > 250) & (ref[..., 3] > 250)
ganho = ref[s][:, :3].std(0) / um[s][:, :3].std(0); soma = ref[s][:, :3].mean(0) - um[s][:, :3].mean(0) * ganho
print('cor: ganho', ganho.round(3), 'soma', soma.round(1), '| diferença depois:', np.abs(um[s][:, :3] * ganho + soma - ref[s][:, :3]).mean().round(2))
quadros = FALA + CAVA; linhas = -(-len(quadros) // COLUNAS)
folha = np.zeros((linhas * CEL[1], COLUNAS * CEL[0], 4), np.uint8); relevo = np.zeros((linhas * REL[1], COLUNAS * REL[0]), np.uint8)
for i, k in enumerate(quadros):
    c = abrir(k); f, a = recortar(c); q = caixa(f, a); q[..., :3] = q[..., :3] * ganho + soma; y, x = divmod(i, COLUNAS)
    q[:2, :, 3] = q[-1:, :, 3] = q[:, :1, 3] = q[:, -1:, 3] = 0
    folha[y * CEL[1]:(y + 1) * CEL[1], x * CEL[0]:(x + 1) * CEL[0]] = q.clip(0, 255)
    w, h = 434, 770; z = ((cv2.resize(c / 255, (w, h), interpolation=cv2.INTER_AREA) - [.485, .456, .406]) / [.229, .224, .225]).transpose(2, 0, 1)[None].astype(np.float32)
    d = cv2.resize(rede.run(None, {rede.get_inputs()[0].name: z})[0][0], (720, 1280)); dentro = a > .5
    d = np.clip((d - np.percentile(d[dentro], 1)) / (np.percentile(d[dentro], 99) - np.percentile(d[dentro], 1)), 0, 1); d[~dentro] = d[dentro].mean()
    relevo[y * REL[1]:(y + 1) * REL[1], x * REL[0]:(x + 1) * REL[0]] = cv2.warpAffine(cv2.GaussianBlur(d * 255, (0, 0), 9), cv2.getAffineTransform(np.float32([[CX[0], CX[1]], [CX[2], CX[1]], [CX[0], CX[3]]]), np.float32([[0, 0], [REL[0], 0], [0, REL[1]]])), REL, borderValue=128)
Image.fromarray(folha).save(DESTINO + 'tio-filme.webp', quality=82, method=6); Image.fromarray(relevo).save(DESTINO + 'tio-filme-relevo.webp', quality=85)
print(f'filme: {len(FALA)} quadros de fala + {len(CAVA)} de pá, {COLUNAS} × {linhas}, {folha.shape[1]} × {folha.shape[0]}')
