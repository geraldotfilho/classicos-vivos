#!/usr/bin/env python3
"""Monta robin-hood/parte-5.html (rascunho só de texto) a partir dos blocos lapidados.
Uso: python3 montar_parte5.py <repo> <pasta-p5>"""
import json, re, sys
from pathlib import Path

repo, pasta = Path(sys.argv[1]), Path(sys.argv[2])

def ler_blocos():
    paginas, fim = {}, None
    for n in (1, 2, 3):
        s = (pasta / f'bloco{n}-final.md').read_text(encoding='utf-8')
        s = s.split('### Notas')[0]
        for sec in re.split(r'^### ', s, flags=re.M)[1:]:
            cab, _, corpo = sec.partition('\n')
            if cab.startswith('fim.mensagem'):
                fim = corpo.strip()
                continue
            m = re.match(r'Pág\. (\d+)', cab)
            if not m:
                continue
            p = {}
            linhas = corpo.split('\n')
            k = 0
            while k < len(linhas) and not linhas[k].startswith('texto:'):
                mm = re.match(r"(\w+):\s*'(.*)'\s*$", linhas[k])
                if mm:
                    p[mm.group(1)] = mm.group(2).replace("\\'", "'")
                k += 1
            texto = '\n'.join(linhas[k + 1:]).strip()
            p['texto'] = re.sub(r'\n{2,}', '\n\n', texto)
            paginas[int(m.group(1))] = p
    return paginas, fim

paginas, fim = ler_blocos()
assert sorted(paginas) == list(range(13)), sorted(paginas)
assert fim, 'fim.mensagem ausente'
voce = json.loads((pasta / 'voce-sabia.json').read_text(encoding='utf-8'))   # {"1": "texto", ...}
cenas = json.loads((pasta / 'cenas.json').read_text(encoding='utf-8'))       # {"0": {"emoji","alt","legenda"}}
ativ = (pasta / 'atividades.js.txt').read_text(encoding='utf-8')            # blocos "// PAG N" com campos extras de cena
blocos_ativ = {}
for b in re.split(r'^// PAG (\d+)\n', ativ, flags=re.M)[1:]:
    pass
partes = re.split(r'^// PAG (\d+)\s*\n', ativ, flags=re.M)
for i in range(1, len(partes), 2):
    blocos_ativ[int(partes[i])] = partes[i + 1].rstrip()

CORES = ['text-sky-700', 'text-emerald-700', 'text-amber-700', 'text-purple-700', 'text-rose-700', 'text-teal-700']

def js(s):
    return json.dumps(s, ensure_ascii=False)

def tmpl(s):
    s = s.replace('\\', '\\\\').replace('`', '\\`').replace('${', '\\${')
    return ('\n\n' + ' ' * 20).join(s.split('\n\n'))

saida = []
for n in range(13):
    p = paginas[n]
    c = cenas[str(n)]
    ind = ' ' * 12
    linhas = [ind + '{']
    if n == 0:
        linhas.append(f"{ind}    capa: true,")
        linhas.append(f"{ind}    titulo: {js(p['titulo'])},")
    else:
        linhas.append(f"{ind}    capitulo: {js(p['capitulo'])}, corCapitulo: '{CORES[n % len(CORES)]}',")
        linhas.append(f"{ind}    titulo: {js(p['titulo'])},")
        if p.get('comandoAtividade') and n in blocos_ativ:
            linhas.append(f"{ind}    comandoAtividade: {js(p['comandoAtividade'])},")
        if str(n) in voce:
            linhas.append(f"{ind}    voceSabia: {js(voce[str(n)])},")
    linhas.append(f"{ind}    texto: `{tmpl(p['texto'])}`,")
    linhas.append(f"{ind}    cena: {{")
    linhas.append(f"{ind}        real: 'p{n}-real.webp', emoji: {js(c['emoji'])},")
    linhas.append(f"{ind}        alt: {js(c['alt'])},")
    linhas.append(f"{ind}        legendaReal: {js(c['legenda'])}" + (',' if n in blocos_ativ else ''))
    if n in blocos_ativ:
        linhas.append(blocos_ativ[n])
    linhas.append(f"{ind}    }}")
    linhas.append(ind + '}')
    saida.append('\n'.join(linhas))

modelo = (pasta / 'parte-5.modelo.html').read_text(encoding='utf-8')
html = (modelo
        .replace('/*PAGINAS*/', ',\n'.join(saida))
        .replace('/*FIM_MENSAGEM*/', js(fim)))
(repo / 'robin-hood' / 'parte-5.html').write_text(html, encoding='utf-8')
print('ok', len(html), 'bytes')
