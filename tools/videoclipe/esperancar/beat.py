# Batidas da canção, medidas na gravação: escreve beats.json na pasta atual.
# uso: ffmpeg -i robin-hood/audio/cancoes/esperancar-master.mp3 -ac 1 -ar 22050 m.wav && python3 beat.py m.wav
import numpy as np,wave,json,sys
w=wave.open(sys.argv[1]);x=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768;sr=22050
h=220;n=1024;f=sr/h
x=x[:int(86*sr)]
fr=np.lib.stride_tricks.sliding_window_view(x,n)[::h]*np.hanning(n)
S=np.log1p(100*np.abs(np.fft.rfft(fr,axis=1)));on=np.maximum(np.diff(S,axis=0),0).sum(1)
on=np.maximum(on-np.convolve(on,np.ones(60)/60,'same'),0);on/=on.std()
P=60/102*f;N=len(on);D=on.copy();B=np.full(N,-1)
lo,hi=int(P*.8),int(P*1.25)
for i in range(hi,N):
    k=np.arange(i-hi,i-lo+1);s=D[k]-60*np.log((i-k)/P)**2;j=s.argmax()
    if s[j]>0:D[i]=on[i]+s[j];B[i]=k[j]
i=N-200+D[N-200:N-50].argmax();b=[]
while i>0:b.append(i);i=B[i]
b=[(k*h+n/2)/sr for k in b[::-1]]
d=np.diff(b);print(len(b),[round(v,2) for v in b[:6]],round(60/np.median(d),1))
for a,z in[(0,20),(21,38),(38,59),(59,76),(76,85)]:
    q=[v for v in b if a<=v<z];print(a,z,len(q),round(60/np.median(np.diff(q)),1) if len(q)>2 else '')
json.dump([round(v,3) for v in b],open('beats.json','w'))
print([round(v,2) for v in b if 59<v<63 or 80<v<85])
