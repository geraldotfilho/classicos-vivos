#!/usr/bin/env python3
"""Vê e aceita as gravuras recebidas da API (.cache-arte/<lista>/<id>/*.png). Não chama API nenhuma.

Uso, com <lista> sendo tools/arte/<nome>.mjs:
  python3 tools/noite/gravuras.py folha   <lista> saida.jpg id [id...]   junta as imagens numa folha, para olhar de uma vez
  python3 tools/noite/gravuras.py aceitar <lista> id [id...]            grava em .webp no destino que a lista declara

Segunda tentativa tem na lista o id com final -v2, -v3…, e entra no lugar da primeira.
"""
import glob, json, os, re, subprocess, sys
from PIL import Image

os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
if len(sys.argv) < 4 or sys.argv[1] not in ('folha', 'aceitar'): sys.exit(__doc__)
acao, lista, *resto = sys.argv[1:]

def nova(i):
    achadas = sorted(glob.glob(f'.cache-arte/{os.path.basename(lista)[:-4]}/{i}/*.png'))
    if not achadas: sys.exit(f'❌ {i}: nenhuma imagem recebida')
    return achadas[-1]

if acao == 'folha':
    saida, *ids = resto
    W, H, col = 960, 540, 2
    folha = Image.new('RGB', (W * col, H * -(-len(ids) // col)))
    for k, i in enumerate(ids): folha.paste(Image.open(nova(i)).convert('RGB').resize((W, H), Image.LANCZOS), (k % col * W, k // col * H))
    folha.save(saida, quality=86); print(saida)
else:
    js = "const m = await import(process.argv[1]); console.log(JSON.stringify((Array.isArray(m.default) ? m.default : m.default.pedidos).map(p => [p.id, p.destino])))"
    destinos = dict(json.loads(subprocess.run(['node', '--input-type=module', '-e', js, os.path.abspath(lista)], capture_output=True, text=True, check=True).stdout))
    for i in resto:
        if i not in destinos: sys.exit(f'❌ {i}: não está em {lista}')
        destino = re.sub(r'-v\d+(?=\.webp$)', '', destinos[i])
        im = Image.open(nova(i)).convert('RGB'); w = 2048 if im.width > 2000 else 1344
        im.resize((w, round(w * im.height / im.width)), Image.LANCZOS).save(destino, quality=84, method=6); print(destino)
