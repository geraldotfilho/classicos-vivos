#!/usr/bin/env python3
"""Transcreve as falas gravadas de um laboratório com o Whisper local (de graça) e mostra as que destoam do texto.

Uso: python3 tools/noite/ouvir-falas.py <laboratório> [id...]      (com ids, só essas; precisa de: pip install faster-whisper)

MODELO_WHISPER=pasta usa um modelo já baixado (se o Hugging Face limitar o acesso, baixe com curl config.json, tokenizer.json,
vocabulary.txt e model.bin de Systran/faster-whisper-small). Semelhança baixa nem sempre é erro: "Ronc" e uma palavra só enganam o Whisper. Leia o par "quer / ouve" antes de regravar.
"""
import difflib, json, os, re, subprocess, sys, unicodedata
import numpy as np
from faster_whisper import WhisperModel

if len(sys.argv) < 2: sys.exit(__doc__)
pasta = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'laboratorios', sys.argv[1], 'voz')
falas = json.load(open(f'{pasta}/indice.json')); ids = sys.argv[2:]
modelo = WhisperModel(os.environ.get('MODELO_WHISPER', 'small'), device='cpu', compute_type='int8')

def palavras(t):
    sem_acento = ''.join(c for c in unicodedata.normalize('NFD', t.lower()) if not unicodedata.combining(c))
    return re.sub(r'[^a-z0-9 ]', '', sem_acento).split()

def som(arquivo):
    pcm = subprocess.run(['ffmpeg', '-v', 'error', '-i', arquivo, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(pcm, np.int16).astype(np.float32) / 32768

r = []
for texto, arquivo in falas.items():
    nome = arquivo.rsplit('-', 1)[0]
    if ids and nome not in ids: continue
    trechos, info = modelo.transcribe(som(f'{pasta}/{arquivo}'), language='pt', beam_size=2)
    ouvido = ' '.join(t.text for t in trechos).strip()
    r.append((difflib.SequenceMatcher(None, palavras(texto), palavras(ouvido)).ratio(), nome, texto, ouvido, info.duration))
r.sort()
for nota, nome, texto, ouvido, dur in r:
    if ids or nota < .93: print(f'{nota:.2f} {nome} ({dur:.1f} s)\n   quer: {texto}\n   ouve: {ouvido}')
print(f'{len(r)} falas; {sum(x[0] >= .93 for x in r)} iguais ao texto; rápidas demais: {[x[1] for x in r if len(x[2]) / max(x[4], .1) > 22] or "nenhuma"}')
