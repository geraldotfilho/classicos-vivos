#!/usr/bin/env python3
"""Monta a página de anotações de uma parte de Viagem: acha as gravuras e as legendas no livro e chama tools/anotacoes/gerar-texto.mjs.

Uso: python3 tools/noite/pagina-de-notas.py <parte> <decisoes.json> <pasta de saída>

decisoes.json: o formato descrito em gerar-texto.mjs, sem "gravuras" (este programa preenche). Publique a pasta como artefato
privado, declarando `db` (docs/RECEITA-CLASSICO-VIVO.md §7.4).
"""
import json, os, re, subprocess, sys
from PIL import Image

if len(sys.argv) < 4: sys.exit(__doc__)
raiz = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
parte, dados, saida = sys.argv[1], os.path.abspath(sys.argv[2]), os.path.abspath(sys.argv[3])
os.chdir(raiz); os.makedirs(saida, exist_ok=True)
livro = f'viagem-ao-centro-da-terra/parte-{parte}.html'
h = open(livro).read()
paginas = h[h.index('        paginas: ['):].split('\n            {\n')[1:]
gravuras = {}
for i, p in enumerate(paginas):
    varias = re.search(r'realCena: VG\.pagina\(\d+, \[(.*?)\]\)', p)
    if varias: lista = re.findall(r"src: '([^']+)', legenda: '((?:[^'\\]|\\.)*)'", varias.group(1))
    else: lista = [(re.search(r"real: '([^']+)'", p).group(1), re.search(r"legendaReal: '((?:[^'\\]|\\.)*)'", p).group(1))]
    gravuras[str(i)] = [{'arquivo': os.path.basename(a).replace('.webp', '.jpg'), 'legenda': l.replace("\\'", "'")} for a, l in lista]
    for a, _ in lista:
        Image.open(f'viagem-ao-centro-da-terra/imagens/parte-{parte}/{os.path.basename(a)}').convert('RGB').resize((1266, 712), Image.LANCZOS).save(f"{saida}/{os.path.basename(a).replace('.webp', '.jpg')}", quality=80)
d = json.load(open(dados)); d['gravuras'] = gravuras
completo = f'{saida}.json'; json.dump(d, open(completo, 'w'), ensure_ascii=False, indent=1)
subprocess.run(['node', 'tools/anotacoes/gerar-texto.mjs', livro, completo, saida], check=True)
print('gravuras por página:', {k: len(v) for k, v in gravuras.items()})
