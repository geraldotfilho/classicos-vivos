"""Alinhamento LOCAL (sem API paga e sem baixar modelo) da narração em INGLÊS: tempo de cada palavra e conferência.

Para ambientes onde o modelo do Whisper não pode ser baixado (docs/TODO-NARRACAO.md §13). O pocketsphinx traz o
modelo acústico inglês dentro do próprio pacote (pip install pocketsphinx scipy). Diferente do Whisper, ele não
transcreve: recebe o áudio E o texto do livro e diz quando cada palavra foi dita. Cada palavra pode ser pulada a um
custo alto; por isso uma palavra que a voz não disse sai como `null` (não ouvida), em vez de ganhar um tempo inventado.

Modos:
  python3 tools/alinhar.py --servico [--pronuncias arq.json]
      uma linha JSON {"arquivo", "texto"} → uma linha {"palavras": [[palavra, ini, fim] | [palavra, null, null], ...]}
      (usado por tools/gravar-narracao.mjs --alinhador sphinx)
  python3 tools/alinhar.py --livro robin-hood --parte 1 --idioma en [--paginas 3,4] [--marcas] [--minutagem]
      confere os pN.mp3 finais; --marcas corrige o ini/fim das frases no paginas.json (o áudio não muda);
      --minutagem grava o minutagem.json (mesmo formato de tools/minutagem.py)
"""
import argparse
import json
import os
import re
import subprocess
import sys

import numpy as np
from pocketsphinx import Decoder, get_model_path

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TAXA = 16000
MODELO = os.path.join(get_model_path(), "en-us")
U = ("zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen "
     "eighteen nineteen").split()
D = ",,twenty,thirty,forty,fifty,sixty,seventy,eighty,ninety".split(",")


def numero(n):
    if n < 20:
        return U[n]
    if n < 100:
        return D[n // 10] + (" " + U[n % 10] if n % 10 else "")
    if n < 1000:
        return U[n // 100] + " hundred" + (" and " + numero(n % 100) if n % 100 else "")
    return numero(n // 1000) + " thousand" + (" " + numero(n % 1000) if n % 1000 else "")


def palavras_do_texto(fala):
    """As palavras como o livro escreve (com hífen e apóstrofo), e as formas faladas de cada uma."""
    saida = []
    for w in re.findall(r"[\wÀ-ÿ]+(?:[-'’][\wÀ-ÿ]+)*", fala):
        partes = []
        for p in re.split(r"-", w.lower().replace("’", "'")):
            partes += numero(int(p)).split() if p.isdigit() else [p]
        saida.append((w, [p for p in partes if p]))
    return saida


def ler(arquivo):
    pcm = subprocess.run(["ffmpeg", "-nostdin", "-loglevel", "error", "-i", arquivo, "-f", "s16le", "-ac", "1", "-ar", str(TAXA), "-"],
                         stdin=subprocess.DEVNULL, capture_output=True, check=True).stdout
    return np.frombuffer(pcm, np.int16)


class Alinhador:
    def __init__(self, pronuncias=None):
        self.pron = {}
        if pronuncias and os.path.exists(pronuncias):
            self.pron = {k: v for k, v in json.load(open(pronuncias, encoding="utf-8")).items() if not k.startswith("_")}
        self.dic = Decoder(hmm=os.path.join(MODELO, "en-us"), dict=os.path.join(MODELO, "cmudict-en-us.dict"), lm=None, loglevel="FATAL",
                           beam=0, wbeam=0, pbeam=0, maxhmmpf=-1, lw=1.0, bestpath=False)
        self.conhecidas = {}
        self.sem_pronuncia = set()

    def formas(self, w):
        """Entradas do dicionário para a palavra (todas as pronúncias), criando as que faltam."""
        if w in self.conhecidas:
            return self.conhecidas[w]
        chave = re.sub(r"[^a-z0-9']", "_", w)
        r = []
        if w in self.pron:
            for k, f in enumerate(self.pron[w].split("|")):
                nome = f"x_{chave}_{k}"
                self.dic.add_word(nome, f.strip(), True)
                r.append(nome)
        elif self.dic.lookup_word(w):
            r = [w] + [f"{w}({k})" for k in range(2, 9) if self.dic.lookup_word(f"{w}({k})")]
        elif w.endswith("'s") and self.formas(w[:-2]):
            for k, b in enumerate(self.formas(w[:-2])):
                fon = self.dic.lookup_word(b)
                ult = fon.split()[-1]
                nome = f"x_{chave}_{k}"
                self.dic.add_word(nome, fon + (" IH Z" if ult in ("S", "Z", "SH", "CH", "ZH", "JH") else " S" if ult in ("P", "T", "K", "F", "TH") else " Z"), True)
                r.append(nome)
        else:
            self.sem_pronuncia.add(w)
        self.conhecidas[w] = r
        return r

    def alinhar(self, pcm, faladas, frases=()):
        """faladas: lista de formas simples; devolve [(ini, fim, variante) | None] para cada uma, em segundos."""
        n = len(faladas)
        fsg = self.dic.create_fsg("texto", 0, n, self._trans(faladas, frases))
        self.dic.add_fsg("texto", fsg)
        self.dic.activate_search("texto")
        self.dic.start_utt()
        # 0,4 s de quase silêncio no fim: sem ele, a última palavra de um áudio curto às vezes sai como "não ouvida"
        self.dic.process_raw(np.concatenate([pcm, np.random.default_rng(1).integers(-4, 5, TAXA * 2 // 5).astype(np.int16)]).tobytes(), full_utt=True)
        self.dic.end_utt()
        # sem poda (feixe 0): com poda, um trecho longo sem áudio derruba o alinhamento inteiro
        self.brutos = [(s.word, s.start_frame, s.end_frame, 1e4 * np.log(max(s.ascore, 1e-300))) for s in (self.dic.seg() or [])]
        segs = [(w, i / 100, (j + 1) / 100) for w, i, j, _ in self.brutos if not w.startswith(("<", "[", "("))]
        # casa a sequência reconhecida (subsequência das faladas) com as posições; prog. dinâmica simples
        nomes = [set(self.formas(w)) for w in faladas]
        m = len(segs)
        LCS = np.zeros((n + 1, m + 1), np.int32)
        for i in range(n - 1, -1, -1):
            for j in range(m - 1, -1, -1):
                LCS[i, j] = LCS[i + 1, j + 1] + 1 if segs[j][0] in nomes[i] else max(LCS[i + 1, j], LCS[i, j + 1])
        r = [None] * n
        i = j = 0
        while i < n and j < m:
            if segs[j][0] in nomes[i] and LCS[i, j] == LCS[i + 1, j + 1] + 1:
                r[i] = (segs[j][1], segs[j][2], segs[j][0])
                i += 1
                j += 1
            elif LCS[i + 1, j] >= LCS[i, j + 1]:
                i += 1
            else:
                j += 1
        return r

    FONES = "AA AE AH AO AW AY B CH D DH EH ER EY F G HH IH IY JH K L M N NG OW OY P R S SH T TH UH UW V W Y Z ZH".split()

    def semelhanca(self, pcm):
        """Depois de alinhar(): [(ini, fim, nota)] de cada palavra ouvida. A nota compara o som com o melhor caminho livre
        de fonemas no mesmo trecho: perto de zero, a palavra é a do texto; muito negativa, a voz disse outra coisa."""
        forcados = [x for x in self.brutos if not x[0].startswith(("<", "[", "("))]
        if "fones" not in self.conhecidas:
            for p in self.FONES:
                self.dic.add_word("ph_" + p, p, True)
            self.dic.add_fsg("fones", self.dic.create_fsg("fones", 0, 1, [(0, 0, 1 / len(self.FONES), "ph_" + p) for p in self.FONES] + [(0, 1, 1.0)]))
            self.conhecidas["fones"] = ["fones"]
        self.dic.activate_search("fones")
        self.dic.start_utt()
        self.dic.process_raw(pcm.tobytes(), full_utt=True)
        self.dic.end_utt()
        c = np.zeros(len(pcm) // 160 + 60)
        for s in self.dic.seg() or []:
            c[s.start_frame:s.end_frame + 1] = 1e4 * np.log(max(s.ascore, 1e-300)) / (s.end_frame - s.start_frame + 1)
        c = np.concatenate([[0], np.cumsum(c)])
        return [(i / 100, (j + 1) / 100, (n - (c[j + 1] - c[i])) / (j - i + 1)) for _, i, j, n in forcados]

    PULO = 1e-6           # custo de pular uma palavra do texto
    PULO_FRASE = 1e-18    # custo de pular uma frase inteira (a voz parou antes dela, ou o corte da página a deixou de fora)

    def _trans(self, faladas, frases):
        t = []
        for i, w in enumerate(faladas):
            t += [(i, i + 1, 1.0, f) for f in self.formas(w)]
            t.append((i, i + 1, self.PULO))
        t += [(i, j, self.PULO_FRASE) for i, j in frases if j - i > 1]
        return t

    def alinhar_frases(self, pcm, textos):
        """Para cada texto (frase), [[palavra do livro, ini, fim] | [palavra, None, None]]."""
        porf = [palavras_do_texto(t) for t in textos]
        planas, limites = [], []
        for ps in porf:
            i = len(planas)
            planas += [p for _, fs in ps for p in fs]
            limites.append((i, len(planas)))
        r = self.alinhar(pcm, planas, limites)
        saida, k = [], 0
        for ps in porf:
            linha = []
            for w, fs in ps:
                ts = [x for x in r[k:k + len(fs)] if x]
                k += len(fs)
                linha.append([w, round(ts[0][0], 3), round(ts[-1][1], 3)] if ts and len(ts) * 2 >= len(fs) else [w, None, None])
            saida.append(linha)
        return saida


def fala_sem_texto(pcm, palavras, minimo=0.45):
    """Trechos com voz fora de qualquer palavra do texto: [(ini, fim)] (algo dito a mais, ou o texto errado)."""
    q = TAXA // 50
    n = len(pcm) // q
    rms = np.sqrt((pcm[:n * q].astype(np.float64).reshape(n, q) ** 2).mean(1))
    voz = rms > 350
    for _, ini, fim in palavras:
        if ini is not None:
            voz[max(0, int(ini * 50) - 5):int(fim * 50) + 8] = False
    r, i = [], 0
    while i < n:
        if voz[i]:
            j, buraco = i, 0
            while j < n and buraco < 6:
                buraco = 0 if voz[j] else buraco + 1
                j += 1
            if voz[i:j].sum() / 50 >= minimo:
                r.append((round(i / 50, 2), round(j / 50, 2)))
            i = j
        i += 1
    return r


def tom(pcm, ini, fim):
    """Tom médio da voz (Hz) num trecho, por autocorrelação: separa narradora e personagens (docs/TODO-NARRACAO.md §11)."""
    x = pcm[int(ini * TAXA):int(fim * TAXA)].astype(np.float64)
    fs = []
    for i in range(0, len(x) - 640, 320):
        q = x[i:i + 640]
        if np.sqrt((q ** 2).mean()) < 600:
            continue
        q = q - q.mean()
        ac = np.correlate(q, q, "full")[639:]
        a, b = TAXA // 400, TAXA // 70
        k = a + int(np.argmax(ac[a:b]))
        if ac[k] > 0.5 * ac[0]:
            fs.append(TAXA / k)
    return float(np.median(fs)) if len(fs) > 4 else None


def timbre(pcm, ini, fim):
    """Assinatura do timbre num trecho falado: média e desvio de 13 coeficientes mel-cepstrais (sem o de energia)."""
    x = pcm[int(ini * TAXA):int(fim * TAXA)].astype(np.float64)
    if len(x) < 4800:
        return None
    x = np.append(x[0], x[1:] - 0.97 * x[:-1])
    q = np.lib.stride_tricks.sliding_window_view(x, 400)[::160] * np.hamming(400)
    esp = np.abs(np.fft.rfft(q, 512)) ** 2
    esp = esp[esp.sum(1) > np.percentile(esp.sum(1), 40)]
    mel = np.linspace(0, 2595 * np.log10(1 + 7600 / 700), 28)
    b = np.floor(513 * 700 * (10 ** (mel / 2595) - 1) / TAXA).astype(int)
    f = np.zeros((26, 257))
    for i in range(26):
        for j in range(b[i], b[i + 1]):
            f[i, j] = (j - b[i]) / max(1, b[i + 1] - b[i])
        for j in range(b[i + 1], b[i + 2]):
            f[i, j] = (b[i + 2] - j) / max(1, b[i + 2] - b[i + 1])
    lm = np.log(esp @ f.T + 1)
    dct = np.cos(np.pi / 26 * (np.arange(26) + 0.5)[None, :] * np.arange(1, 14)[:, None])
    c = lm @ dct.T
    return np.concatenate([c.mean(0), c.std(0)])


def pausa_entre(pcm, a, b):
    """Meio da maior pausa entre o fim de uma palavra e o começo da próxima (com folga de 0,15 s dos dois lados)."""
    q = TAXA // 100
    i0, i1 = max(0, int((a - 0.15) * 100)), min(len(pcm) // q, int((b + 0.15) * 100))
    if i1 - i0 < 3:
        return (a + b) / 2
    rms = np.sqrt((pcm[i0 * q:i1 * q].astype(np.float64).reshape(-1, q) ** 2).mean(1))
    melhor, i = (0, None), 0
    while i < len(rms):
        if rms[i] < 250:
            j = i
            while j < len(rms) and rms[j] < 250:
                j += 1
            if j - i > melhor[0]:
                melhor = (j - i, (i + j) / 2)
            i = j
        i += 1
    return (i0 + (melhor[1] if melhor[1] is not None else int(np.argmin(rms)))) / 100


def servico(al):
    print(json.dumps({"pronto": True}), flush=True)
    for linha in sys.stdin:
        if not linha.strip():
            continue
        try:
            p = json.loads(linha)
            pcm = ler(p["arquivo"])
            r = al.alinhar_frases(pcm, p["textos"])
            print(json.dumps({"frases": r, "extra": fala_sem_texto(pcm, [w for f in r for w in f])}), flush=True)
        except Exception as e:  # noqa: BLE001
            print(json.dumps({"erro": repr(e)}), flush=True)


def interpolar(palavras, ini, fim):
    """Palavra não ouvida ganha tempo entre as vizinhas (como em tools/minutagem.py)."""
    saida = [list(w) for w in palavras]
    for k, w in enumerate(saida):
        if w[1] is None:
            a = saida[k - 1][2] if k else ini
            prox = next((x for x in range(k + 1, len(saida)) if saida[x][1] is not None), None)
            b = saida[prox][1] if prox is not None else fim
            passo = max(0.0, b - a) / ((prox if prox is not None else len(saida)) - k + 1)
            w[1], w[2] = round(a + passo * 0.5, 3), round(a + passo, 3)
    return saida


def como_no_motor(palavras):
    """O motor (PALAVRA_FALADA em assets/js/livro.js) corta a palavra no apóstrofo curvo ("isn’t" → "isn", "t")."""
    saida = []
    for w, ini, fim in palavras:
        ps = [p for p in w.split("’") if re.search(r"[A-Za-z0-9À-ÿ]", p)]
        letras, pos = sum(map(len, ps)) or 1, 0
        for p in ps:
            saida.append([p, round(ini + (fim - ini) * pos / letras, 3), round(ini + (fim - ini) * (pos + len(p)) / letras, 3)])
            pos += len(p)
    return saida


def conferir_pagina(tarefa):
    livro, parte, idioma, n, marcar = tarefa
    pasta = os.path.join(RAIZ, livro, "audio", f"narracao-{idioma}", f"parte-{parte}")
    al = Alinhador(os.path.join(RAIZ, livro, "audio", f"narracao-{idioma}", "pronuncias.json"))
    fonte = json.load(open(os.path.join(RAIZ, "docs", "narracao", f"frases-{livro}-parte-{parte}-{idioma}.json"), encoding="utf-8"))
    frases = [f for f in fonte["frases"] if f["pagina"] == n]
    reg = json.load(open(os.path.join(pasta, "paginas.json"), encoding="utf-8"))[f"p{n}"]
    roteiro = {}
    if os.path.exists(os.path.join(pasta, "roteiro.json")):
        roteiro = json.load(open(os.path.join(pasta, "roteiro.json"), encoding="utf-8"))
    pcm = ler(os.path.join(pasta, reg["arquivo"]))
    dur = len(pcm) / TAXA
    r = al.alinhar_frases(pcm, [f["fala"] for f in frases])
    notas = al.semelhanca(pcm)
    marcas = {m["id"]: m for m in reg["frases"]}
    lim = []
    for ps in r:
        ok = [w for w in ps if w[1] is not None]
        lim.append((ok[0][1], ok[-1][2]) if ok else None)
    avisos, novas, desvio, semelh = [], [], 0, []
    cortes = [0.0]
    for k in range(1, len(frases)):
        a = next((lim[x][1] for x in range(k - 1, -1, -1) if lim[x]), cortes[-1])
        b = next((lim[x][0] for x in range(k, len(frases)) if lim[x]), dur)
        cortes.append(max(cortes[-1], round(pausa_entre(pcm, a, b), 2)))
    cortes.append(round(marcas[frases[-1]["id"]]["fim"], 2))
    saida = []
    for k, f in enumerate(frases):
        m = {"id": f["id"], "ini": cortes[k], "fim": cortes[k + 1]}
        novas.append(m)
        if abs(m["ini"] - marcas[f["id"]]["ini"]) > 0.4:
            desvio += 1
        ns = [n for i, j, n in notas if lim[k] and i >= lim[k][0] - 0.02 and j <= lim[k][1] + 0.02]
        semelh.append((f["id"], float(np.mean(ns)) if ns else -99.0, len(r[k])))
        fora = [w[0] for w in r[k] if w[1] is None]
        if len(fora) > 1 or any(len(x) > 3 for x in fora):   # artigo ou preposição engolida sozinha é normal na fala
            avisos.append(f"{f['id']}: não ouvida(s): {' '.join(fora)}")
        longas = [w[0] for w in r[k] if w[1] is not None and not w[0].isdigit() and w[2] - w[1] > 0.45 + 0.13 * len(w[0])]
        if longas:
            avisos.append(f"{f['id']}: palavra longa demais (fala a mais?): {' '.join(longas)}")
        saida.append({"id": f["id"], "ini": m["ini"], "fim": m["fim"], "palavras": como_no_motor(interpolar(r[k], m["ini"], m["fim"]))})
    for a, b in fala_sem_texto(pcm, [w for ps in r for w in ps]):
        avisos.append(f"voz sem texto entre {a} e {b} s")
    # tom por falante (média de cada trecho do roteiro), para achar trecho lido com a voz errada
    tons = []
    for k, f in enumerate(frases):
        pos = 0
        for falante, texto in roteiro.get(f["id"], [["NARRADORA", f["fala"]]]):
            q = len(palavras_do_texto(texto))
            ws = [w for w in r[k][pos:pos + q] if w[1] is not None]
            pos += q
            if ws and ws[-1][2] - ws[0][1] > 0.8:
                tons.append([falante, f["id"], round(tom(pcm, ws[0][1], ws[-1][2]) or 0), q, timbre(pcm, ws[0][1], ws[-1][2])])
    total = sum(len(ps) for ps in r)
    ouvidas = sum(w[1] is not None for ps in r for w in ps)
    fim_ok = r[-1][-1][1] is not None and sum(w[1] is not None for w in r[-1][-3:]) >= 2
    return n, dict(arquivo=reg["arquivo"], hash=reg.get("hash"), duracao=novas[-1]["fim"], ouvidas=round(ouvidas / total, 3), fimOuvido=fim_ok, frases=saida), novas, avisos, desvio, tons, sorted(al.sem_pronuncia), total, semelh


def conferir_curtas(livro, parte, idioma):
    """Palavras-chave e falas das atividades: o texto cabe no áudio e a duração faz sentido?
    (Não garante que a voz disse exatamente a palavra: em palavra solta, este modelo não distingue bem. Isso é de ouvido.)"""
    fonte = json.load(open(os.path.join(RAIZ, "docs", "narracao", f"frases-{livro}-parte-{parte}-{idioma}.json"), encoding="utf-8"))
    al = Alinhador(os.path.join(RAIZ, livro, "audio", f"narracao-{idioma}", "pronuncias.json"))
    total = 0
    for pasta, itens, chave in (("palavras", fonte.get("palavras", []), "slug"), ("falas", fonte.get("falas", []), "id")):
        for it in itens:
            arq = os.path.join(RAIZ, livro, "audio", f"{pasta}-{idioma}", f"{it[chave]}.mp3")
            if not os.path.exists(arq):
                print(f"   ⚠️ {pasta}/{it[chave]}: falta o MP3")
                continue
            total += 1
            pcm = ler(arq)
            dur = len(pcm) / TAXA
            texto = it["palavra"] if pasta == "palavras" else it["fala"]
            r = al.alinhar_frases(pcm, [texto])[0]
            fora = [w[0] for w in r if w[1] is None]
            letras = len(it["fala"])
            if len(fora) > max(0, len(r) * 0.2) or dur < 0.3 or (pasta == "palavras" and dur > 12) or (pasta == "falas" and dur > 2.5 + letras * 0.12):
                print(f"   ⚠️ {pasta}/{it[chave]} ({dur:.1f} s, \"{it['fala'][:60]}\"): não ouvida(s) {fora}")
    print(f"{total} palavras-chave e falas conferidas" + (f"; sem pronúncia: {sorted(al.sem_pronuncia)}" if al.sem_pronuncia else ""))


def conferir_vozes(tons):
    """Quem fala cada trecho? Compara o timbre com o da narradora: acha personagem lido pela narradora e o contrário."""
    vozes = {}
    for f, _, t, _, _ in tons:
        if t:
            vozes.setdefault(f, []).append(t)
    print("tom médio (Hz): " + ", ".join(f"{f} {np.median(v):.0f}" for f, v in sorted(vozes.items(), key=lambda x: np.median(x[1]))))
    X = {}
    for f, i, _, q, v in tons:
        if v is not None:
            X.setdefault(f, []).append((i, q, v))
    if len(X.get("NARRADORA", [])) < 20:
        return
    N = np.array([v for _, _, v in X["NARRADORA"]])
    mu = np.median(N, 0)
    cov = np.cov((N - mu).T) + np.eye(N.shape[1]) * 0.05 * np.trace(np.cov(N.T)) / N.shape[1]
    inv = np.linalg.inv(cov)
    d = lambda v: float(np.sqrt((v - mu) @ inv @ (v - mu)))
    dn = [d(v) for v in N]
    alto, meio = np.percentile(dn, 97), np.percentile(dn, 75)
    for i, q, v in X["NARRADORA"]:
        if d(v) > alto * 1.25 and q >= 4:
            print(f"   🎭 {i}: trecho da narradora com timbre estranho ({d(v):.1f}; o comum dela vai até {alto:.1f})")
    for f, vs in X.items():
        if f != "NARRADORA":
            perto = [i for i, q, v in vs if d(v) < meio and q >= 3]
            print(f"   {f}: distância da narradora {np.median([d(v) for _, _, v in vs]):.1f} (dela mesma: {np.median(dn):.1f})" + (f"  🎭 soa como a narradora: {' '.join(perto)}" if perto else ""))


def conferir_elenco(livro, partes, idioma):
    """Junta várias partes já alinhadas (minutagem.json) e procura fala de personagem que saiu na voz da narradora: mais perto
    do timbre dela que do dos outros trechos do mesmo personagem. O que aparece aqui se refaz com --refazer no gravador."""
    X = []
    for n in partes:
        pasta = os.path.join(RAIZ, livro, "audio", f"narracao-{idioma}", f"parte-{n}")
        minut = json.load(open(os.path.join(pasta, "minutagem.json"), encoding="utf-8"))
        roteiro = json.load(open(os.path.join(pasta, "roteiro.json"), encoding="utf-8"))
        for p, pg in minut.items():
            if p.startswith("_"):
                continue
            pcm = ler(os.path.join(pasta, pg["arquivo"]))
            for f in pg["frases"]:
                i = 0
                for quem, t in roteiro.get(f["id"], [["NARRADORA", None]]):
                    q = len(como_no_motor([[w, 0, 1] for w, _ in palavras_do_texto(t)])) if t else len(f["palavras"])
                    ws = f["palavras"][i:i + q]
                    i += q
                    if ws and ws[-1][2] - ws[0][1] > 0.7:
                        v = timbre(pcm, ws[0][1], ws[-1][2])
                        if v is not None:
                            X.append((quem, f"parte {n} {f['id']}", v))
    G = {}
    for q, _, v in X:
        G.setdefault(q, []).append(v)
    mu = np.mean(G["NARRADORA"], 0)
    W = np.concatenate([np.array(g) - np.mean(g, 0) for g in G.values() if len(g) > 3])
    C = np.cov(W.T)
    inv = np.linalg.inv(C + np.eye(len(mu)) * 0.05 * np.trace(C) / len(mu))
    d = lambda a, b: float(np.sqrt((a - b) @ inv @ (a - b)))  # noqa: E731
    for q, i, v in X:
        if q == "NARRADORA" or len(G[q]) < 3:
            continue
        dn, dp = d(v, mu), d(v, (np.sum(G[q], 0) - v) / (len(G[q]) - 1))
        if dn < 5.2 and dp - dn > 1.5:
            print(f"🎭 {i} ({q}): mais perto da narradora ({dn:.1f}) que da própria voz ({dp:.1f})")
    print(f"{len(X)} trechos comparados, {len(G) - 1} personagens")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--servico", action="store_true")
    ap.add_argument("--pronuncias")
    ap.add_argument("--livro", default="robin-hood")
    ap.add_argument("--parte")
    ap.add_argument("--idioma", default="en")
    ap.add_argument("--paginas")
    ap.add_argument("--vozes", action="store_true", help="--parte 1,2,3: acha fala de personagem que saiu na voz da narradora")
    ap.add_argument("--curtas", action="store_true", help="confere as palavras-chave e as falas das atividades da parte")
    ap.add_argument("--marcas", action="store_true")
    ap.add_argument("--minutagem", action="store_true")
    a = ap.parse_args()
    if a.servico:
        return servico(Alinhador(a.pronuncias))
    if not a.idioma.startswith("en"):
        sys.exit("só inglês (o modelo do pocketsphinx é inglês); para os outros idiomas, tools/minutagem.py com o Whisper")
    if a.vozes:
        return conferir_elenco(a.livro, a.parte.split(","), a.idioma)
    if a.curtas:
        return conferir_curtas(a.livro, a.parte, a.idioma)
    pasta = os.path.join(RAIZ, a.livro, "audio", f"narracao-{a.idioma}", f"parte-{a.parte}")
    arq = os.path.join(pasta, "paginas.json")
    paginas = json.load(open(arq, encoding="utf-8"))
    nums = [int(k[1:]) for k in paginas if re.fullmatch(r"p\d+", k)]
    if a.paginas:
        nums = [n for n in nums if str(n) in a.paginas.split(",")]
    arq_min = os.path.join(pasta, "minutagem.json")
    minut = json.load(open(arq_min, encoding="utf-8")) if os.path.exists(arq_min) else {}
    minut["_sobre"] = ("Minutagem palavra a palavra de cada pN.mp3 (alinhamento local com o texto, tools/alinhar.py), para sincronizar "
                       "animações. Tempos em segundos. Palavra não ouvida = tempo interpolado.")
    tons, semelh = [], []
    from multiprocessing import Pool
    with Pool(min(4, os.cpu_count() or 1)) as pool:
        for n, reg, novas, avisos, desvio, ts, sem, total, sl in pool.imap(conferir_pagina, [(a.livro, a.parte, a.idioma, n, a.marcas) for n in sorted(nums)]):
            print(f"p{n}: {total} palavras, {reg['ouvidas']:.1%} ouvidas, fim {'ok' if reg['fimOuvido'] else 'NÃO OUVIDO'}, {desvio} marca(s) a mais de 0,4 s" + (f", sem pronúncia: {sem}" if sem else ""))
            for x in avisos:
                print("   ⚠️ " + x)
            tons += ts
            semelh += sl
            minut[f"p{n}"] = reg
            if a.marcas:
                paginas[f"p{n}"]["frases"] = novas
    ns = np.array([n for _, n, q in semelh if q >= 3])
    if len(ns):
        corte = np.median(ns) - 4.5 * np.median(np.abs(ns - np.median(ns)))
        print(f"semelhança com o texto: mediana {np.median(ns):.1f}; suspeitas abaixo de {corte:.1f}: " + (", ".join(f"{i} ({n:.0f})" for i, n, q in semelh if q >= 3 and n < corte) or "nenhuma"))
    conferir_vozes(tons)
    if a.marcas:
        json.dump(paginas, open(arq, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
        open(arq, "a", encoding="utf-8").write("\n")
    if a.minutagem:
        ordem = dict(sorted(minut.items(), key=lambda kv: (kv[0] != "_sobre", int(kv[0][1:]) if kv[0][1:].isdigit() else 0)))
        json.dump(ordem, open(arq_min, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))


if __name__ == "__main__":
    main()
