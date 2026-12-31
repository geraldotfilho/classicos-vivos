#!/usr/bin/env python3
"""Junta quadros do rascunho e referências em pranchas de 3840 x 2160, para enviar menos arquivos ao Flow e recortar lá dentro.
uso: python tools/videoclipe/esperancar/pranchas.py tools/videoclipe/esperancar/kit <saida>
Serve a um agente que opera o navegador; uma pessoa arrasta os arquivos soltos. Precisa de Pillow. Cada quadro fica em 1280 x 720, com o nome no indice.txt."""
import sys
from pathlib import Path
from PIL import Image

kit, saida = Path(sys.argv[1]), Path(sys.argv[2])
saida.mkdir(parents=True, exist_ok=True)
W, H, indice = 3840, 2160, []


def salvar(b, n, nomes):
    b.save(saida / f'{n}.jpg', quality=94, subsampling=0)
    indice.append(f'{n}: ' + ' | '.join(nomes))


# quadros do rascunho, 9 por prancha, na ordem do filme
FEITOS = ('p03', 'p08', 'p25', 'p26')  # testados, ou feitos só por texto
COM_FIM = ('p07', 'p13', 'p21')  # os que pedem também o quadro final


def serve(q):
    p, ponta = q.stem.split('_')[1:3]
    return p not in FEITOS and (ponta == 'ini' or ponta == 'fim' and p in COM_FIM) and q.stem != 'esp_p07_ini_sem-grilo'


qs = [q for q in sorted((kit / 'quadros').glob('esp_p*.jpg')) if serve(q)]
for i in range(0, len(qs), 9):
    b = Image.new('RGB', (W, H), (128, 128, 128))
    for j, q in enumerate(qs[i:i + 9]):
        b.paste(Image.open(q).convert('RGB').resize((1280, 720), Image.LANCZOS), (j % 3 * 1280, j // 3 * 720))
    salvar(b, f'quadros-{i // 9 + 1}', [q.stem[4:] for q in qs[i:i + 9]])

# referências, em linhas da mesma altura
LINHAS = {
    'referencias-1-gente': [['robin', 'joao', 'grilo', 'juca', 'clara', 'marta', 'caua', 'tome'], ['bastiao', 'rosa', 'rabequeiro', 'mariana', 'mariana-capuz', 'guarda', 'caua-rosto']],
    'referencias-2-lugares': [['elenco-cela', 'papel', 'moinho', 'castelo'], ['riacho', 'portao'], ['cela', 'praca']],
}
for n, linhas in LINHAS.items():
    b, y, alturas = Image.new('RGB', (W, H), (128, 128, 128)), 0, []
    prontas = []
    for l in linhas:
        ims = [Image.open(kit / 'referencias' / f'{x}.jpg').convert('RGB') for x in l]
        larg = W - 20 * (len(l) - 1)
        h = min(int(larg / sum(i.width / i.height for i in ims)), H)
        prontas.append((l, ims, h))
    total = sum(h for *_, h in prontas) + 20 * (len(prontas) - 1)
    f = min(1, H / total)
    for l, ims, h in prontas:
        h, x = int(h * f), 0
        for im in ims:
            w = int(im.width / im.height * h)
            b.paste(im.resize((w, h), Image.LANCZOS), (x, y))
            x += w + 20
        y += h + 20
    salvar(b, n, [' / '.join(l) for l in linhas])
(saida / 'indice.txt').write_text('\n'.join(indice) + '\n')
print('\n'.join(indice))
