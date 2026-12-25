"""Separa a praia pintada (tools/arte/viagem-laboratorio-1.mjs) em camadas que se mexem no laboratório 1: fundo sem coqueiros
nem nuvens, coqueiros, duas nuvens, a fundura (relevo) e o mapa do mar. Tudo local e gratuito; mesmas dependências do boneco.
    python3 tools/arte/montar-praia-lab1.py <modelo.onnx>
"""
import glob, sys
import cv2, numpy as np, onnxruntime as ort
from PIL import Image

DESTINO = 'tools/laboratorios/areias/pintura/'
rede = ort.InferenceSession(sys.argv[1], providers=['CPUExecutionProvider'])
im = np.asarray(Image.open(sorted(glob.glob('.cache-arte/viagem-laboratorio-1/praia-fundo/*.png'))[-1]).convert('RGB'))
H, W = im.shape[:2]; R, G, B = [im[..., k].astype(int) for k in range(3)]
y, x = np.mgrid[:H, :W]; hsv = cv2.cvtColor(im, cv2.COLOR_RGB2HSV)


def fundura(rgb, lado=770):
    k = lado / W; w, h = round(W * k / 14) * 14, round(H * k / 14) * 14
    q = ((cv2.resize(rgb.astype(np.float32) / 255, (w, h), interpolation=cv2.INTER_AREA) - [.485, .456, .406]) / [.229, .224, .225]).transpose(2, 0, 1)[None].astype(np.float32)
    d = rede.run(None, {rede.get_inputs()[0].name: q})[0][0]
    return cv2.resize((d - d.min()) / (d.max() - d.min()), (W, H), interpolation=cv2.INTER_CUBIC).clip(0, 1)


def refinar(certo, talvez):
    m = np.full((H, W), cv2.GC_BGD, np.uint8); m[talvez] = cv2.GC_PR_BGD; m[certo & talvez] = cv2.GC_PR_FGD
    m[(cv2.erode(certo.astype(np.uint8), np.ones((5, 5))) > 0) & talvez] = cv2.GC_FGD
    cv2.grabCut(cv2.cvtColor(im, cv2.COLOR_RGB2BGR), m, None, np.zeros((1, 65)), np.zeros((1, 65)), 5, cv2.GC_INIT_WITH_MASK)
    return ((m == cv2.GC_FGD) | (m == cv2.GC_PR_FGD)).astype(np.uint8)


# Coqueiros: verde das folhas e marrom escuro dos troncos, só no canto deles
zona = (x < W * .335) & (y < H * .665)
verde = (G > R + 8) & (G > B + 12); tronco = (R > B + 18) & (R < 150) & (y > H * .13) & (x > W * .04) & (x < W * .23)
palma = refinar(verde | tronco, zona & (cv2.dilate((verde | tronco).astype(np.uint8), np.ones((13, 13))) > 0))
n, rot, st, _ = cv2.connectedComponentsWithStats(palma); palma = np.isin(rot, [k for k in range(1, n) if st[k, 4] > 900]).astype(np.uint8)
# Nuvens
branco = (im.min(2) > 172) & (hsv[..., 1] < 62) & (y < H * .29) & (x > W * .24)
zn = cv2.dilate(cv2.morphologyEx(branco.astype(np.uint8), cv2.MORPH_OPEN, np.ones((7, 7))), np.ones((31, 31))) > 0
nuvem = refinar(branco, zn & (y < H * .29) & (palma == 0)); nuvem = cv2.morphologyEx(nuvem, cv2.MORPH_CLOSE, np.ones((9, 9)))
n, rot, st, _ = cv2.connectedComponentsWithStats(nuvem); nuvem = np.isin(rot, [k for k in range(1, n) if st[k, 4] > 3000]).astype(np.uint8)

# Fundo limpo: céu clonado de um pedaço vizinho; areia e horizonte completados por perto
furo = cv2.dilate(palma, np.ones((15, 15))); furoN = cv2.dilate(nuvem, np.ones((19, 19)))
buraco = (furo | furoN) > 0
linha = H * (.374 + .036 * np.clip(x / (W * .33), 0, 1) ** 1.4)              # onde o céu encontra a areia, atrás dos coqueiros
perto = (x < W * .36) & (np.abs(y - linha) < H * .12)
soCeu = cv2.inpaint(im, ((buraco | (perto & (y >= linha - 3))) * 255).astype(np.uint8), 5, cv2.INPAINT_TELEA)
soAreia = cv2.inpaint(im, ((buraco | (perto & (y < linha + 5))) * 255).astype(np.uint8), 5, cv2.INPAINT_TELEA)
limpo = np.where((buraco & (y < linha))[..., None], soCeu, np.where(buraco[..., None], soAreia, im))
ceu = limpo[int(H * .19):int(H * .36), int(W * .36):int(W * .98)]          # faixa de céu sem nuvem
ladrilho = np.tile(np.concatenate([np.concatenate([ceu, ceu[:, ::-1]], 1), np.concatenate([ceu, ceu[:, ::-1]], 1)[::-1]], 0), (3, 2, 1))[:H, :W].astype(np.float32)
detalhe = ladrilho - cv2.GaussianBlur(ladrilho, (0, 0), 14)
peso = cv2.GaussianBlur((((furo | furoN) > 0) & (y < linha - 6)).astype(np.float32), (0, 0), 4)[..., None]
limpo = np.clip(cv2.GaussianBlur(limpo, (0, 0), 6) * peso + limpo * (1 - peso) + detalhe * peso, 0, 255).astype(np.uint8)
areia = im[int(H * .70):int(H * .97), int(W * .05):int(W * .60)]; areia = np.tile(np.concatenate([areia, areia[::-1]], 0), (2, 2, 1))[:H, :W].astype(np.float32)
detalhe = (areia - cv2.GaussianBlur(areia, (0, 0), 14)) * .7
peso = cv2.GaussianBlur(((furo > 0) & (y > linha + 14)).astype(np.float32), (0, 0), 4)[..., None]
limpo = np.clip(limpo + detalhe * peso, 0, 255).astype(np.uint8)
Image.fromarray(limpo).save(DESTINO + 'praia-fundo.webp', quality=88, method=6)

d = fundura(limpo); Image.fromarray((cv2.GaussianBlur(d, (0, 0), 3) * 255).astype(np.uint8)).resize((288, 216)).save(DESTINO + 'praia-relevo.png')
def camada(m, nome, caixa, lado):
    a = cv2.GaussianBlur(m.astype(np.float32), (0, 0), 1.1); a = np.clip((a - .35) / .5, 0, 1)
    cor = cv2.inpaint(im, ((cv2.dilate(m, np.ones((11, 11))) - cv2.erode(m, np.ones((3, 3)))) * 255).astype(np.uint8), 3, cv2.INPAINT_TELEA)
    f = np.where(cv2.erode(m, np.ones((3, 3)))[..., None] > 0, im, cor); x0, y0, x1, y1 = caixa
    Image.fromarray(np.dstack([f, (a * 255).astype(np.uint8)])[y0:y1, x0:x1]).save(DESTINO + nome, quality=88, method=6)
    print(nome, [round(v, 4) for v in (x0 / W, y0 / H, x1 / W, y1 / H)])
def caixa(m, f=8):
    ys, xs = np.where(m); return max(0, xs.min() - f), max(0, ys.min() - f), min(W, xs.max() + f), min(H, ys.max() + f)
camada(palma, 'praia-coqueiros.webp', caixa(palma), 0)
n, rot, st, _ = cv2.connectedComponentsWithStats(nuvem)
for i, k in enumerate(sorted(range(1, n), key=lambda k: st[k, 0])[:2]): camada((rot == k).astype(np.uint8), f'praia-nuvem{i}.webp', caixa(rot == k), 0)

# Mapa do mar: R = é mar; G = distância até a beira (0,5 na linha; mais, no mar; menos, na areia; 1 unidade = 160 px)
mar = ((B > R - 28) & (y > H * .397) & (x > W * .27)).astype(np.uint8)
mar = cv2.morphologyEx(mar, cv2.MORPH_CLOSE, np.ones((15, 15))); n, rot, st, _ = cv2.connectedComponentsWithStats(mar)
mar = (rot == max(range(1, n), key=lambda k: st[k, 4])).astype(np.uint8)
chao = 1 - mar; n, rot, st, _ = cv2.connectedComponentsWithStats(chao); mar[np.isin(rot, [k for k in range(1, n) if st[k, 4] < 4000])] = 1
dist = cv2.distanceTransform(mar, cv2.DIST_L2, 5) - cv2.distanceTransform(1 - mar, cv2.DIST_L2, 5)
mapa = np.dstack([cv2.GaussianBlur(mar.astype(np.float32), (0, 0), 2) * 255, np.clip(.5 + dist / 160, 0, 1) * 255, np.zeros((H, W))]).astype(np.uint8)
Image.fromarray(mapa).resize((576, 432), Image.LANCZOS).save(DESTINO + 'praia-mapa.png')
