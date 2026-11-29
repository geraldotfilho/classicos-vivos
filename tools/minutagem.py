"""Minutagem palavra a palavra da narração gravada (Whisper LOCAL, sem API paga).

Pedido do humano (2026-11-29): ao conferir a narração com o Whisper, registrar também a minutagem das falas, porque
ela serve para sincronizar as animações. Este script transcreve o MP3 FINAL de cada página (depois de todos os
filtros: é também a conferência do arquivo final, docs/TODO-NARRACAO.md §10), alinha as palavras ouvidas com as
palavras do texto (campo `fala` de docs/narracao/frases-<livro>-parte-N.json) e grava, ao lado do paginas.json:

  <livro>/audio/narracao/parte-N/minutagem.json =
    { "p8": { "arquivo": "p8.mp3", "hash": "...", "duracao": 92.4, "ouvidas": 0.97,
              "frases": [ { "id": "p8-s1", "ini": 6.1, "fim": 12.9,
                            "palavras": [["O", 6.18, 6.25], ["guarda", 6.25, 6.6], ...] } ] } }

Tempos em segundos dentro do pN.mp3. Palavra que o Whisper não ouviu ganha um tempo interpolado entre as vizinhas
(e conta contra `ouvidas`, a fração de palavras do texto reconhecidas). As marcas `ini`/`fim` das frases são as do
paginas.json (as que o livro usa para destacar a frase); as palavras são o detalhe para as animações.

Uso:  python3 tools/minutagem.py --livro robin-hood --parte 2 [--paginas 5,6,7] [--idioma pt]
      (CV_WHISPER_MODELO=small para uma passada rápida sem GPU; o padrão é o large-v3-turbo do transcrever.py)
"""
import argparse
import json
import os
import re
import sys
import unicodedata
from difflib import SequenceMatcher

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(RAIZ, "tools"))


def normalizar(p):
    p = unicodedata.normalize("NFD", p.lower())
    p = "".join(c for c in p if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9]+", "", p)


def palavras_do_texto(fala):
    # mantém a grafia do livro (com acento) para exibir, e a forma normalizada para comparar
    return [(w, normalizar(w)) for w in re.findall(r"[\wÀ-ÿ]+(?:[-'][\wÀ-ÿ]+)*", fala) if normalizar(w)]


def parecidas(a, b):
    if a == b:
        return True
    if len(a) < 3 or len(b) < 3:
        return False
    return SequenceMatcher(None, a, b).ratio() >= 0.75


def alinhar(esperadas, ouvidas):
    """Needleman-Wunsch entre as palavras do texto e as ouvidas; devolve, para cada esperada, o índice ouvido ou None."""
    n, m = len(esperadas), len(ouvidas)
    INF = 10 ** 9
    custo = [[INF] * (m + 1) for _ in range(n + 1)]
    passo = [[0] * (m + 1) for _ in range(n + 1)]
    custo[0] = list(range(m + 1))
    for i in range(1, n + 1):
        custo[i][0] = i
        passo[i][0] = 1
        for j in range(1, m + 1):
            igual = parecidas(esperadas[i - 1], ouvidas[j - 1])
            opcoes = ((custo[i - 1][j - 1] + (0 if igual else 1.4), 0), (custo[i - 1][j] + 1, 1), (custo[i][j - 1] + 1, 2))
            custo[i][j], passo[i][j] = min(opcoes)
    par = [None] * n
    i, j = n, m
    while i > 0 and j > 0:
        p = passo[i][j]
        if p == 0:
            if parecidas(esperadas[i - 1], ouvidas[j - 1]):
                par[i - 1] = j - 1
            i, j = i - 1, j - 1
        elif p == 1:
            i -= 1
        else:
            j -= 1
    return par


def minutar_pagina(modelo, transcrever, arq_mp3, frases, marcas):
    texto, ouvidas = transcrever(modelo, arq_mp3)
    # o Whisper às vezes junta duas palavras num token ("dedinho do"): separa em subtokens com o mesmo tempo
    toks = []
    for w, ini, fim in ouvidas:
        partes = [normalizar(x) for x in w.split()] or [normalizar(w)]
        partes = [x for x in partes if x]
        for k, x in enumerate(partes):
            d = (fim - ini) / max(1, len(partes))
            toks.append((x, ini + k * d, ini + (k + 1) * d))
    esperadas = []   # (id da frase, palavra do livro, normalizada)
    for f in frases:
        for w, nw in palavras_do_texto(f["fala"]):
            esperadas.append((f["id"], w, nw))
    par = alinhar([e[2] for e in esperadas], [t[0] for t in toks])
    tempos = [(toks[j][1], toks[j][2]) if j is not None else None for j in par]
    # interpola as que faltaram, entre a vizinha anterior e a seguinte com tempo
    for k, t in enumerate(tempos):
        if t is not None:
            continue
        a = next((tempos[x][1] for x in range(k - 1, -1, -1) if tempos[x] is not None), 0.0)
        b_idx = next((x for x in range(k + 1, len(tempos)) if tempos[x] is not None), None)
        b = tempos[b_idx][0] if b_idx is not None else a + 0.4
        faltam = (b_idx if b_idx is not None else len(tempos)) - k
        passo = max(0.0, b - a) / (faltam + 1)
        tempos[k] = (round(a + passo * 0.5, 3), round(a + passo, 3))
    saida = []
    marca = {m["id"]: m for m in marcas}
    for f in frases:
        ps = [[w, round(t[0], 3), round(t[1], 3)] for (fid, w, _), t in zip(esperadas, tempos) if fid == f["id"]]
        m = marca.get(f["id"], {})
        saida.append({"id": f["id"], "ini": m.get("ini", ps[0][1] if ps else 0), "fim": m.get("fim", ps[-1][2] if ps else 0), "palavras": ps})
    ouvidas_frac = sum(1 for j in par if j is not None) / max(1, len(par))
    # conferência do fim (lição do §10): as 3 últimas palavras do texto foram ouvidas?
    fim_ok = all(j is not None for j in par[-3:]) if par else True
    return saida, round(ouvidas_frac, 3), fim_ok, texto


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--livro", required=True)
    ap.add_argument("--parte", required=True)
    ap.add_argument("--paginas")
    ap.add_argument("--idioma", default="pt")
    a = ap.parse_args()
    sufixo = "" if a.idioma == "pt" else f"-{a.idioma}"
    pasta = os.path.join(RAIZ, a.livro, "audio", f"narracao{sufixo}", f"parte-{a.parte}")
    fonte = json.load(open(os.path.join(RAIZ, "docs", "narracao", f"frases-{a.livro}-parte-{a.parte}{sufixo}.json"), encoding="utf-8"))
    paginas = json.load(open(os.path.join(pasta, "paginas.json"), encoding="utf-8"))
    arq_saida = os.path.join(pasta, "minutagem.json")
    saida = json.load(open(arq_saida, encoding="utf-8")) if os.path.exists(arq_saida) else {}
    saida["_sobre"] = ("Minutagem palavra a palavra de cada pN.mp3 (Whisper local sobre o arquivo final, tools/minutagem.py), "
                       "para sincronizar animações. Tempos em segundos. Palavra não ouvida = tempo interpolado.")
    os.environ.setdefault("CV_IDIOMA", a.idioma)
    import transcrever as tr
    modelo = tr._carregar_modelo()
    escolhidas = set(a.paginas.split(",")) if a.paginas else None
    problemas = []
    for chave, reg in paginas.items():
        if not re.fullmatch(r"p\d+", chave) or (escolhidas and chave[1:] not in escolhidas):
            continue
        frases = [f for f in fonte["frases"] if f["id"].startswith(chave + "-")]
        mp3 = os.path.join(pasta, reg["arquivo"])
        r, frac, fim_ok, _ = minutar_pagina(modelo, tr.transcrever, mp3, frases, reg.get("frases", []))
        dur = r[-1]["fim"] if r else 0
        saida[chave] = {"arquivo": reg["arquivo"], "hash": reg.get("hash"), "duracao": dur, "ouvidas": frac, "fimOuvido": fim_ok, "frases": r}
        aviso = "" if frac >= 0.9 and fim_ok else "  ⚠️"
        if aviso:
            problemas.append(chave)
        print(f"{chave}: {sum(len(f['palavras']) for f in r)} palavras, {frac:.0%} ouvidas, fim {'ok' if fim_ok else 'NÃO OUVIDO'}{aviso}", flush=True)
        json.dump(dict(sorted(saida.items(), key=lambda kv: (kv[0] != "_sobre", int(kv[0][1:]) if kv[0][1:].isdigit() else 0))),
                  open(arq_saida, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    print("páginas para ouvir:", ", ".join(problemas) if problemas else "nenhuma")


if __name__ == "__main__":
    main()
