# Relevo das pinturas do laboratório 6: a inclinação de cada ponto da pedra (R: para a direita, G: para baixo), tirada do claro e
# escuro da própria pintura. É o que faz o anel de luz raspar na massinha. Uso: python3 tools/laboratorios/eco/relevo.py
import numpy as np
from pathlib import Path
from PIL import Image, ImageFilter
P = Path(__file__).parent / 'pintura'
for n in ('caverna-d', 'caverna-p', 'tunel-d', 'tunel-p'):
    im = Image.open(P / f'{n}.webp').convert('L'); im = im.resize((im.width // 2, im.height // 2), Image.LANCZOS)
    fino, largo = (np.asarray(im.filter(ImageFilter.GaussianBlur(r)), float) / 255 for r in (1.6, 26))
    alto = fino - largo; gy, gx = np.gradient(alto); k = 1 / (np.percentile(np.hypot(gx, gy), 97) + 1e-6)
    rg = [np.clip(-g * k * 0.5 + 0.5, 0, 1) * 255 for g in (gx, gy)]
    Image.fromarray(np.stack([*rg, np.full_like(gx, 255)], -1).astype('uint8')).save(P / f'{n}-relevo.webp', quality=80)
