"""Aplica no robin-hood/parte-6.html, uma etapa por vez, o código das panorâmicas da Parte 6.

Uso (na raiz do repositório):
    python3 tools/arte/rh6-panoramicas/aplicar.py motor     # Passo 1: o motor de câmera comum
    python3 tools/arte/rh6-panoramicas/aplicar.py p1        # Passo 1: Cap. 72 (copia as imagens da Parte 5)
    python3 tools/arte/rh6-panoramicas/aplicar.py festa     # Passo 3: Caps. 85 e 86 (págs. 14 e 15)
    python3 tools/arte/rh6-panoramicas/aplicar.py subida    # Passo 4: Caps. 75 e 76 (págs. 4 e 5)
    python3 tools/arte/rh6-panoramicas/aplicar.py aldeias   # Passo 5: Cap. 83 (pág. 12)

Cada troca confere que o trecho original aparece UMA vez; se não aparecer, o script para sem gravar nada
e diz qual trecho faltou (alguém mexeu no arquivo: leia o trecho e ajuste à mão, com o mesmo resultado).
Rodar a mesma etapa duas vezes não duplica nada: a etapa já aplicada é pulada.
O texto do livro (campo `texto` das páginas) nunca é tocado.
"""
import os
import re
import shutil
import sys

RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
HTML = os.path.join(RAIZ, 'robin-hood', 'parte-6.html')
AQUI = os.path.dirname(os.path.abspath(__file__))
ANCORA = "        if (typeof document !== 'undefined') {\n            document.addEventListener('DOMContentLoaded', () => {"


def ler(nome):
    with open(os.path.join(AQUI, nome), encoding='utf-8') as f:
        return f.read()


def trocar(s, velho, novo, nome):
    n = s.count(velho)
    if n != 1:
        sys.exit(f'PAREI: o trecho "{nome}" aparece {n} vezes no parte-6.html (esperado: 1). Nada foi gravado.')
    return s.replace(velho, novo)


def antes_da_ancora(s, bloco, nome):
    return trocar(s, ANCORA, bloco + '\n' + ANCORA, nome)


def tirar_bloco(s, inicio, nome):
    """Remove de `inicio` (uma linha `        const PX = (() => {`) até o primeiro `        })();` depois dela."""
    if s.count(inicio) != 1:
        sys.exit(f'PAREI: o bloco "{nome}" não foi achado uma vez só. Nada foi gravado.')
    i = s.index(inicio)
    j = s.index('\n        })();\n', i) + len('\n        })();\n')
    # leva junto o comentário /* ---- Pág. ... */ que fica logo acima do bloco, se houver
    k = s.rfind('\n\n', 0, i)
    acima = s[k:i]
    if acima.strip().startswith('/*') and acima.strip().endswith('*/'):
        i = k + 1
    return s[:i] + s[j:]


def etapa_motor(s):
    if 'function criarPalcoPano(' in s:
        print('motor: já aplicado, pulei')
        return s
    return antes_da_ancora(s, ler('motor.js'), 'âncora do DOMContentLoaded')


def exigir_motor(s):
    if 'function criarPalcoPano(' not in s:
        sys.exit('PAREI: rode antes a etapa "motor".')


def etapa_p1(s):
    exigir_motor(s)
    if 'const P1 = (() => {' in s:
        print('p1: já aplicado, pulei')
        return s
    for orig, dest in (('p12-pano.webp', 'p1-pano.webp'), ('p12-amanhecer.webp', 'p1-amanhecer.webp')):
        shutil.copyfile(os.path.join(RAIZ, 'robin-hood/imagens/parte-5', orig), os.path.join(RAIZ, 'robin-hood/imagens/parte-6', dest))
        print(f'copiei parte-5/{orig} -> parte-6/{dest}')
    s = antes_da_ancora(s, ler('p1.js'), 'âncora do DOMContentLoaded')
    s = trocar(s, "        #drop-zone-11 .scene-img,\n", "        #drop-zone-1 .scene-img,\n        #drop-zone-11 .scene-img,\n", 'CSS #drop-zone-11')
    s = trocar(s, "                    legendaReal: '🛡️ As Lanças Ficam de Pé Diante do Povo',\n",
               "                    legendaReal: '🛡️ As Lanças Ficam de Pé Diante do Povo',\n"
               "                    precarregar: ['p1-pano.webp', 'p1-amanhecer.webp'],\n"
               "                    extra: RH6.P1.html(),\n", 'legendaReal da pág. 1')
    s = trocar(s, "{ em: { paragrafo: 2, palavra: 'tum' }, acao: 'rh6P1Passos', tocavel: 'tum, tum, tum' }",
               "{ em: { paragrafo: 2, palavra: 'tum' }, acao: 'rh6P1', passo: 'tum', tocavel: 'tum, tum, tum' }", 'ação tum')
    s = trocar(s, "            rh6P1Passos: (api, ctx) => RH6.acaoP1Passos(api, ctx),\n",
               "            rh6P1Passos: (api, ctx) => RH6.acaoP1Passos(api, ctx),\n            rh6P1: (api, ctx) => RH6.P1.acao(api, ctx),\n", 'LIVRO.acoes rh6P1Passos')
    s = trocar(s, "            P3, P5, P6, P7,", "            P1, P3, P5, P6, P7,", 'return do RH6')
    s = trocar(s, "setTimeout(() => { P11.conectar();", "setTimeout(() => { P1.conectar(); P11.conectar();", 'conectar no DOMContentLoaded')
    s = trocar(s, "                if (dz) dz.classList.remove('ativo');\n            }\n",
               "                if (dz) dz.classList.remove('ativo');\n                P1.reiniciar();\n            }\n", 'aoReiniciar(1)')
    return s


def etapa_festa(s):
    exigir_motor(s)
    if 'const FESTA = {' in s:
        print('festa: já aplicado, pulei')
        return s
    s = tirar_bloco(s, '        const P14 = (() => {\n', 'P14 antigo')
    s = tirar_bloco(s, '        const P15 = (() => {\n', 'P15 antigo')
    s = antes_da_ancora(s, ler('p14-p15.js'), 'âncora do DOMContentLoaded')
    s = trocar(s, "precarregar: ['p14-acao-2.webp', 'p14-acao-3.webp'],", "precarregar: ['p14-pano.webp'],", 'precarregar da pág. 14')
    s = trocar(s, "precarregar: ['p15-danca-2.webp'],", "precarregar: ['p15-pano.webp'],", 'precarregar da pág. 15')
    s = trocar(s,
               "                        { em: { paragrafo: 1, palavra: 'tuuu' }, acao: 'rh6P14', som: 'p14-corneta-real', tocavel: 'tuuu, tuuu, tuuu' },\n"
               "                        { em: { paragrafo: 3, palavra: 'esfregava' }, acao: 'rh6P14', som: 'p14-escovao-espuma', tocavel: 'esfregava' }\n",
               "                        { em: { paragrafo: 1, palavra: 'tuuu' }, acao: 'rh6P14', passo: 'tuuu', tocavel: 'tuuu, tuuu, tuuu' },\n"
               "                        { em: { paragrafo: 2, palavra: 'maravilha' }, acao: 'rh6P14', passo: 'maravilha', tocavel: 'Que maravilha' },\n"
               "                        { em: { paragrafo: 3, palavra: 'esfregava' }, acao: 'rh6P14', passo: 'esfregava', tocavel: 'esfregava' },\n"
               "                        { em: { paragrafo: 3, palavra: 'plof' }, acao: 'rh6P14', passo: 'plof', tocavel: 'plof' },\n"
               "                        { em: { paragrafo: 4, palavra: 'corriam' }, acao: 'rh6P14', passo: 'corriam', tocavel: 'corriam de um lado para o outro' }\n",
               'ações da pág. 14')
    s = trocar(s,
               "                        { em: { paragrafo: 1, palavra: 'palmas' }, acao: 'rh6P15', tocavel: 'batendo palmas' }\n",
               "                        { em: { paragrafo: 1, palavra: 'palmas' }, acao: 'rh6P15', passo: 'palmas', tocavel: 'batendo palmas' },\n"
               "                        { em: { paragrafo: 2, palavra: 'pendurou' }, acao: 'rh6P15', passo: 'pendurou', tocavel: 'pendurou a corneta' },\n"
               "                        { em: { paragrafo: 3, palavra: 'misturada' }, acao: 'rh6P15', passo: 'misturada', tocavel: 'misturada ao povo' },\n"
               "                        { em: { paragrafo: 4, palavra: 'subiu' }, acao: 'rh6P15', passo: 'subiu', tocavel: 'subiu, subiu' }\n",
               'ações da pág. 15')
    return s


def etapa_subida(s):
    exigir_motor(s)
    if 'const P4 = (() => {' in s:
        print('subida: já aplicado, pulei')
        return s
    s = tirar_bloco(s, '        const P5 = (() => {\n', 'P5 antigo')
    s = antes_da_ancora(s, ler('p4-p5.js'), 'âncora do DOMContentLoaded')
    s = trocar(s, "        #drop-zone-11 .scene-img,\n", "        #drop-zone-4 .scene-img,\n        #drop-zone-5 .scene-img,\n        #drop-zone-11 .scene-img,\n", 'CSS #drop-zone-11')
    s = trocar(s, "                    legendaReal: '🥾 Pão Quentinho e Pano Verde na Subida da Colina',\n",
               "                    legendaReal: '🥾 Pão Quentinho e Pano Verde na Subida da Colina',\n"
               "                    precarregar: ['p4-pano.webp'],\n"
               "                    extra: RH6.P4.html(),\n"
               "                    extraAbaixo: RH6.P4.extraAbaixo(),\n", 'legendaReal da pág. 4')
    s = trocar(s,
               "                        { x: 47, y: 46, w: 14, h: 28, palavra: 'PANO', emoji: '💚' }\n                    ]\n                }\n",
               "                        { x: 47, y: 46, w: 14, h: 28, palavra: 'PANO', emoji: '💚' }\n                    ],\n"
               "                    narracaoAcoes: [\n"
               "                        { em: { paragrafo: 1, palavra: 'ai' }, acao: 'rh6P4', passo: 'ai', tocavel: 'ai, ai' },\n"
               "                        { em: { paragrafo: 2, palavra: 'quentinho' }, acao: 'rh6P4', passo: 'quentinho', tocavel: 'pão quentinho' },\n"
               "                        { em: { paragrafo: 3, palavra: 'escutou' }, acao: 'rh6P4', passo: 'escutou', tocavel: 'escutou de verdade' },\n"
               "                        { em: { paragrafo: 4, palavra: 'chegou' }, acao: 'rh6P4', passo: 'chegou', tocavel: 'chegou enfim' }\n"
               "                    ],\n"
               "                    aoReiniciar: () => RH6.aoReiniciar(4)\n                }\n", 'hotspots da pág. 4')
    s = trocar(s, "precarregar: ['p5-antes.webp', 'p5-capuz.webp'],", "precarregar: ['p5-pano-antes.webp', 'p5-pano-capuz.webp', 'p5-pano.webp'],", 'precarregar da pág. 5')
    s = trocar(s, "acao: 'rh6P5', fase: 'capuz', tocavel:", "acao: 'rh6P5', passo: 'puxou', tocavel:", 'ação puxou')
    s = trocar(s, "acao: 'rh6P5', fase: 'real', som: 'p5-portao-ferro', tocavel:", "acao: 'rh6P5', passo: 'rreeec', tocavel:", 'ação rreeec')
    s = trocar(s, "acao: 'rh6P5', fase: 'real', som: 'p3-chave-grade', tocavel:", "acao: 'rh6P5', passo: 'tlim', tocavel:", 'ação tlim')
    s = trocar(s, "            rh6P5: (api, ctx) => RH6.P5.acao(api, ctx),\n",
               "            rh6P4: (api, ctx) => RH6.P4.acao(api, ctx),\n            rh6P5: (api, ctx) => RH6.P5.acao(api, ctx),\n", 'LIVRO.acoes rh6P5')
    s = trocar(s, "P3, P5, P6, P7,", "P3, P4, P5, P6, P7,", 'return do RH6')
    s = trocar(s, "P11.conectar(); P12.conectar();", "P4.conectar(); P5.conectar(); P11.conectar(); P12.conectar();", 'conectar no DOMContentLoaded')
    s = trocar(s, "                if (a === 'p5-avancar') P5.avancar();\n",
               "                if (a === 'p5-avancar') P5.avancar();\n                else if (a === 'p4-passear') P4.passear();\n", 'clique p5-avancar')
    s = trocar(s, "            else if (pag === 3) P3.reiniciar();\n",
               "            else if (pag === 3) P3.reiniciar();\n            else if (pag === 4) P4.reiniciar();\n", 'aoReiniciar(3)')
    return s


def etapa_aldeias(s):
    exigir_motor(s)
    if "panos: { antes: 'p12-pano-antes.webp'" in s:
        print('aldeias: já aplicado, pulei')
        return s
    s = tirar_bloco(s, '        const P12 = (() => {\n', 'P12 antigo')
    s = antes_da_ancora(s, ler('p12.js'), 'âncora do DOMContentLoaded')
    s = trocar(s, "precarregar: ['p12-antes.webp'],", "precarregar: ['p12-pano-antes.webp', 'p12-pano.webp'],", 'precarregar da pág. 12')
    s = trocar(s, "            rh6P12: (api, ctx) => RH6.P12.iniciar(ctx),\n", "            rh6P12: (api, ctx) => RH6.P12.acao(api, ctx),\n", 'LIVRO.acoes rh6P12')
    s = trocar(s,
               "                        { em: { paragrafo: 2, palavra: 'bandeirinhas' }, acao: 'rh6P12', tocavel: 'bandeirinhas coloridas' }\n",
               "                        { em: { paragrafo: 1, palavra: 'moedinha' }, acao: 'rh6P12', passo: 'moedinha', tocavel: 'cada moedinha' },\n"
               "                        { em: { paragrafo: 2, palavra: 'bandeirinhas' }, acao: 'rh6P12', passo: 'bandeirinhas', tocavel: 'bandeirinhas coloridas' },\n"
               "                        { em: { paragrafo: 3, palavra: 'sequinho' }, acao: 'rh6P12', passo: 'sequinho', tocavel: 'trigo fica sequinho' },\n"
               "                        { em: { paragrafo: 4, palavra: 'pulos' }, acao: 'rh6P12', passo: 'pulos', tocavel: 'três pulos' }\n",
               'ações da pág. 12')
    return s


ETAPAS = {'motor': etapa_motor, 'p1': etapa_p1, 'festa': etapa_festa, 'subida': etapa_subida, 'aldeias': etapa_aldeias}

if __name__ == '__main__':
    if len(sys.argv) != 2 or sys.argv[1] not in ETAPAS:
        sys.exit(__doc__)
    with open(HTML, encoding='utf-8') as f:
        original = f.read()
    textos_antes = re.findall(r"texto: `.*?`", original, re.S)
    novo = ETAPAS[sys.argv[1]](original)
    assert re.findall(r"texto: `.*?`", novo, re.S) == textos_antes, 'o texto do livro mudou: nada foi gravado'
    if novo != original:
        with open(HTML, 'w', encoding='utf-8') as f:
            f.write(novo)
        print(f'{sys.argv[1]}: aplicado em robin-hood/parte-6.html')
