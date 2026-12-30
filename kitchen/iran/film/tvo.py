# temporary voices, made on this machine; the real recordings replace them.  python tvo.py <model folder> <out folder>
import sys,re,json,os,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
from concurrent.futures import ThreadPoolExecutor
D,O=sys.argv[1:3];os.makedirs(O,exist_ok=True);K=Kokoro(D+'/k.onnx',D+'/voices.bin')
V=dict(N=('am_michael','en-us'),G=('am_fenrir','en-us'),AV=('am_puck','en-us'),CS=('bm_lewis','en-gb'),CU=('bm_daniel','en-gb'),KG=('bm_george','en-gb'),BM=('bm_fable','en-gb'))
SP=dict(n1d=.95,g2=1.0,c2=1.0,k1=.85,b1b=1.0,g1=1.0,b2=1.0)
SAY={'g2':'When?!','n1d':'And a chocolate cake.','k1':'Where?!','g1':'Who helped Iran start its nuclear programme?!','b2':'Around here.','a1':'We did, sir.'}
s=open(os.path.dirname(os.path.abspath(__file__))+'/tl.js').read();L=json.loads(s[len('const TL='):s.index(';window.MO')])['L']
def cut(x,r):
    q=np.abs(x);i=np.where(q>.02*q.max())[0];return x[max(0,i[0]-int(.02*r)):i[-1]+int(.06*r)]
def one(l):
    v,g=V[l['s']];w=l['b']-l['a'];t=SAY.get(l['id'],l['x']);sp=SP.get(l['id'],1.08)
    for k in range(1):
        x,r=K.create(t,voice=v,speed=sp,lang=g);x=cut(x,r);d=len(x)/r
        break
        sp=min(1.3,sp*d/w*1.02)
    sf.write(f"{O}/{l['id']}.wav",x,r);return l['id'],l['s'],round(w,2),round(d,2),round(sp,2)
with ThreadPoolExecutor(3) as e:
    for q in e.map(one,L):print(*q,'OVER' if q[3]>q[2]+.05 else '',flush=True)
