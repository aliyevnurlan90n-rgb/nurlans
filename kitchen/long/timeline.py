# lays every recorded line on the clock -> tl.json + voice.wav. Works for temporary AND final voices (vo/<id>.wav)
import json,numpy as np,soundfile as sf
from scipy.signal import resample_poly
from math import gcd
from script import S,LINES
SR=48000
# pauses: before (title card / silence) and after each line
from timeline_pre import PRE
from script import GAP as POST,FIRST
t=0;out=[];L=[];first=set(FIRST)
for id,s,x,_ in LINES:
    a,r=sf.read(f'vo/{id}.wav');a=a if a.ndim==1 else a.mean(1)
    if r!=SR:g=gcd(SR,r);a=resample_poly(a,SR//g,r//g)
    p=PRE[id[0]] if id in first else 0;t+=p;out.append(np.zeros(int(round(p*SR))));d=len(a)/SR
    h=SR//30;e=[float(np.sqrt(np.mean(a[i:i+h]**2))) for i in range(0,len(a),h)];m=np.percentile(e,95)+1e-6
    L.append(dict(id=id,s=s,a=round(t,3),b=round(t+d,3),x=x,e=[round(min(1,max(0,q/m-.08)),2) for q in e] if s!='N' else []))
    g=POST.get(id,.8);out+=[a,np.zeros(int(round(g*SR)))];t+=d+g
v=np.concatenate(out);sf.write('voice.wav',v,SR);dur=len(v)/SR
# caption chunks: split by words, weighted by length, snapped to the line's own loudness pauses
def caps(l):
    w=l['x'].split();ch=[];c=[]
    for q in w:
        c.append(q);s=' '.join(c)
        if len(s)>30 or q[-1] in '.?!,"' and len(s)>12 or q[-1] in '.?!':ch.append(s);c=[]
    if c:ch.append(' '.join(c))
    return ch
C=[]
for l in L:
    a,b=l['a'],l['b'];ch=caps(l);w=[len(c)+(7 if c[-1] in '.?!' else 3 if c[-1]==',' else 0) for c in ch];w[-1]=len(ch[-1]);T=sum(w);q=a
    for i,c in enumerate(ch):
        e=q+(b-a)*w[i]/T;C.append([round(q-.04,3),round(e-.04 if i<len(ch)-1 else e+.35,3),c,int(l['s']!='N')]);q=e
for i in range(len(C)-1):C[i][1]=min(C[i][1],C[i+1][0])
json.dump(C,open('cap.json','w'))
json.dump(dict(dur=dur,L=L,ch=[(k,h) for k,h,_ in S]),open('tl.json','w'));import sys;print('total %d:%04.1f'%(dur//60,dur%60));print({l['id']:round(l['b']-l['a'],1) for l in L})
