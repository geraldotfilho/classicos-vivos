"""Capítulo 11: põe no pano da gravura do abrigo (tools/arte/viagem-laboratorio-3.mjs, p13-abrigo) a sombra do perfil do tio, a mesma
do laboratório 3. O modelo pintou a cena sem a sombra. Ela passa por trás dos personagens. Local e gratuito.
    python3 tools/arte/montar-gravura-abrigo.py        (numpy, opencv, pillow)"""
import glob
import cv2, numpy as np
from PIL import Image

c = np.asarray(Image.open(sorted(glob.glob('.cache-arte/viagem-laboratorio-3/p13-abrigo/*.png'))[-1]).convert('RGB').resize((1344, 756), Image.LANCZOS))
# quem está na frente do pano: contorno achado por GrabCut a partir de uma marcação grosseira
m = np.full(c.shape[:2], cv2.GC_BGD, np.uint8); # fora dos polígonos, é tudo fundo
poli = lambda v, *p: cv2.fillPoly(m, [np.int32(p)], v)
poli(cv2.GC_PR_FGD, (405, 300), (470, 268), (545, 300), (572, 400), (580, 470), (640, 640), (392, 645)); poli(cv2.GC_PR_FGD, (735, 285), (860, 290), (885, 480), (870, 680), (640, 660), (665, 440), (728, 395)); poli(cv2.GC_PR_FGD, (905, 350), (1025, 350), (1035, 690), (840, 690), (870, 520))
poli(cv2.GC_FGD, (455, 330), (520, 330), (520, 480), (560, 600), (420, 620), (430, 440)); poli(cv2.GC_FGD, (755, 310), (820, 310), (850, 440), (840, 600), (690, 640), (700, 450), (750, 400)); poli(cv2.GC_FGD, (930, 380), (1000, 380), (1010, 650), (870, 650))
cv2.grabCut(c[..., ::-1].copy(), m, None, np.zeros((1, 65)), np.zeros((1, 65)), 6, cv2.GC_INIT_WITH_MASK); m[640:] = 1
gente = cv2.GaussianBlur(cv2.morphologyEx(np.isin(m, (1, 3)).astype(np.float32), cv2.MORPH_CLOSE, np.ones((5, 5))), (0, 0), 1)
# a sombra: a do jogo, com o nariz ainda mais comprido ("grande como uma montanha")
p = np.asarray(Image.open('tools/laboratorios/sombra/pintura/perfil-tio.webp').convert('RGBA'))[..., 3].astype(np.float32) / 255; p = np.pad(p, ((0, 0), (0, 200)))
yy, xx = np.mgrid[0:p.shape[0], 0:p.shape[1]].astype(np.float32); g = np.exp(-((yy - 241) / 25) ** 2) * .9; p = cv2.remap(p, np.where(xx > 282, 282 + (xx - 282) / (1 + g), xx), yy, cv2.INTER_LINEAR)
ESC, NARIZ = 1.0, (726, 258); s = cv2.warpAffine(p, np.float32([[ESC, 0, NARIZ[0] - 380 * ESC], [0, ESC, NARIZ[1] - 243 * ESC]]), (1344, 756))
pano = cv2.fillPoly(np.zeros((756, 1344), np.float32), [np.int32([(400, 128), (455, 140), (560, 155), (660, 162), (760, 158), (860, 146), (945, 128), (944, 552), (404, 552)])], 1)
# a lanterna clareia o pano (o modelo o deixou escuro) e abranda os remendos, para a sombra se ler
Y, X = np.mgrid[0:756, 0:1344]; luz = np.exp(-(((X - 640) / 330) ** 2 + ((Y - 330) / 260) ** 2)); solto = (cv2.GaussianBlur(pano, (0, 0), 2) * (1 - gente))[..., None]
f = c.astype(np.float32); claro = cv2.GaussianBlur(f, (0, 0), 24); media = np.array([176, 128, 78], np.float32); aceso = f / np.maximum(claro, 12) * (claro * .55 + media * .62) * (.62 + .62 * luz[..., None]); c = f * (1 - solto) + aceso.clip(0, 245) * solto
s = cv2.GaussianBlur(s * pano, (0, 0), 2.2) * (1 - gente) * .84
Image.fromarray((c * (1 - s[..., None]) + c * [.16, .12, .12] * s[..., None]).clip(0, 255).astype(np.uint8)).save('viagem-ao-centro-da-terra/imagens/parte-1/p13-abrigo.webp', quality=84, method=6)
