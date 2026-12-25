"""Página de anotações de uma escaleta, para o humano revisar (docs/RECEITA-CLASSICO-VIVO.md §7.4).

Uso: python3 tools/anotacoes/gerar-escaleta.py docs/cadernos/<obra>-parte-N.md /caminho/index.html [versão]

Lê o §1 (Escaleta) e o §2 (O que mudou) do caderno, no formato de viagem-classico-parte-1.md,
e põe um campo de anotação em cada trecho. Os textos fixos e o bilhete do modelo são da Parte 1
de Viagem: troque-os para outra parte. A partir da versão 2, as notas novas vão para a coleção `notas-v2`, `notas-v3`…: a numeração dos trechos
muda, e assim as notas antigas ficam guardadas, sem cair no lugar errado. O caderno responde a elas em
"### Suas notas e o que mudou". Não publica nada: quem publica é o Claude, como artefato privado.
"""
import re,html,sys,pathlib
if len(sys.argv) not in (3,4): sys.exit(__doc__)
V=int(sys.argv[3]) if len(sys.argv)==4 else 1
md=open(sys.argv[1]).read()
def f(s):
    s=re.sub(r'\[([^\]]+)\]\([^)]+\)',r'\1',s.strip()); s=html.escape(s,quote=False)
    s=re.sub(r'\*\*(.+?)\*\*',r'<b>\1</b>',s); return re.sub(r'\*(.+?)\*',r'<i>\1</i>',s)
def campo(i,rot,aberto=False,ph='O que você mudaria aqui?'):
    return f'<div class="nota" id="n-{i}"{"" if aberto else " hidden"}><label for="t-{i}">{html.escape(rot)}</label><textarea id="t-{i}" data-i="{i}" data-rot="{html.escape(rot)}" rows="2" placeholder="{ph}"></textarea><small id="s-{i}" role="status"></small></div>'
def bt(i): return f'<button class="an" type="button" data-abre="{i}" aria-expanded="false" aria-controls="n-{i}">Anotar</button>'
def item(tag,i,rot,corpo,cls=''): return f'<{tag} class="it {cls}"><div class="tx">{corpo}</div>{bt(i)}{campo(i,"Sua nota sobre "+rot)}</{tag}>'
s1=md.split('## 1. Escaleta')[1].split('## 2. O que mudou')[0]
s2=md.split('## 2. O que mudou')[1].split('## 3.')[0]
meia=[p for p in s1.split('### Em meia página')[1].split('\n### ')[0].strip().split('\n\n')]
dec=re.findall(r'^\d\. (.+)$',re.split(r'### \w+ decis\S+ para você',s1)[1].split('### O papel')[0],re.M)
D=''
for n,d in enumerate(dec,1):
    m=re.match(r'\*\*(.+?)\*\* (.+)',d)
    D+=f'<article class="dec"><h3>{f(m[1])}</h3><p>{f(m[2])}</p><div class="esc" role="group" aria-label="Sua resposta">'+''.join(f'<button type="button" class="op" data-r="d{n}" data-v="{v}" aria-pressed="false">{l}</button>' for v,l in(('sim','Sim'),('nao','Não'),('duvida','Quero pensar')))+f'</div>{campo(f"d{n}",f"Comentário sobre a decisão {n}",True,"Se quiser, diga por quê")}</article>'
caps=re.split(r'^### (\d+)\. ',s1,flags=re.M)[1:]
C='';NAV=''
for k in range(0,len(caps),2):
    n=caps[k];b=caps[k+1];tit,resto=b.split('\n',1)
    quer=re.search(r'^\*\*Axel quer\*\* (.+)$',resto,re.M)[1]
    ev=re.findall(r'^\d\. (.+)$',resto,re.M);assert ev,f'capítulo {n} sem acontecimentos'
    det=[]
    for l in re.findall(r'^- (.+)$',resto,re.M): det+=re.findall(r'\*\*(.+?)\*\*: (.+?)(?= \*\*[A-ZÚ]|$)',l)
    lab=re.search(r'Laboratório (\d)\*\*: (.+)',resto)
    ids={'Assombro':'assombro','Risada':'risada','Ciência':'ciencia','Planta':'planta','Colhe':'colhe','Última imagem':'imagem'}
    nome={'Planta':'Planta para depois','Colhe':'Colhe de antes','Ciência':'Ciência em cena'}
    ol=''.join(item('li',f'c{n}-{j}',f'o {n}.{j}',f'<b class="num">{n}.{j}</b> {f(e)}') for j,e in enumerate(ev,1))
    dl=''.join(item('div',f'c{n}-{ids[a]}',f'“{nome.get(a,a)}”, capítulo {n}',f'<h4>{nome.get(a,a)}</h4><p>{f(t[0].upper()+t[1:])}</p>','ult' if a=='Última imagem' else '') for a,t in det)
    L=item('div',f'lab{lab[1]}',f'a pergunta do laboratório {lab[1]}',f'<h4>Laboratório {lab[1]}, depois deste capítulo</h4><p class="perg">{f(lab[2])}</p>','lab') if lab else ''
    C+=f'<section class="cap" id="cap-{n}"><header><span aria-hidden="true">{n}</span><div><h2>{f(tit)}</h2><p>Axel quer {f(quer)}</p></div></header><div class="col"><ol>{ol}</ol><div class="det">{dl}</div></div>{L}<div class="fim">{campo(f"c{n}",f"Sobre o capítulo {n} inteiro",True,"Ritmo, graça, o que falta, o que sobra…")}<button type="button" class="op ok" data-r="c{n}" data-v="sim" aria-pressed="false">Aprovo o capítulo {n}</button></div></section>'
    NAV+=f'<a href="#cap-{n}" data-cap="{n}" aria-label="Capítulo {n}">{n}<i></i></a>'
mud=re.findall(r'^- (.+)$',s2,re.M)
resp=re.findall(r'^\d+\. (.+)$',s1.split('### Suas notas e o que mudou')[1].split('\n### ')[0],re.M) if '### Suas notas' in s1 else []
RESP='<section class="b" id="respostas"><h2>Suas notas e o que mudou</h2><ul>'+''.join(item('li',f'r{i}',f'a resposta {i}',f(x)) for i,x in enumerate(resp,1))+'</ul></section>' if resp else ''
NDEC={1:'Uma decisão',2:'Duas decisões',3:'Três decisões'}[len(dec)]
M='<ul>'+''.join(item('li',f'm{i}',f'a mudança {i}',f(x)) for i,x in enumerate(mud,1))+'</ul>'
R=item('div','resumo','o resumo','<h2>A Parte 1 em meia página</h2>'+''.join(f'<p>{f(p)}</p>' for p in meia))
t=open(pathlib.Path(__file__).with_name('modelo-escaleta.html')).read()
for a,b in dict(DEC=D,RESP=RESP,NDEC=NDEC,COL='notas' if V==1 else f'notas-v{V}',VER=str(V),CAPS=C,NAV=NAV,MUD=M,RES=R,PAPEL=item('div','papel','o bilhete','<p>Lê-se da última letra para a primeira: <b>SIGA A SOMBRA ATÉ O CENTRO DA TERRA. EU FUI.</b> No meio aparece ARRETADO, por acaso.</p>'),GERAL=campo('geral','Anotação geral, sobre a Parte 1 toda',True,'Qualquer coisa que não coube acima')).items():
    assert '{{'+a+'}}' in t; t=t.replace('{{'+a+'}}',b)
open(sys.argv[2],'w').write(t);print(len(t),t.count('<textarea'))
