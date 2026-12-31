# temporary voices + timeline. python mk.py <model folder> <voice folder> [ids to say again]
import sys,os,json,re,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
H=os.path.dirname(os.path.abspath(__file__));D,O=sys.argv[1:3];os.makedirs(O,exist_ok=True);K=None
V=dict(NA='am_michael',SC='am_puck',CP='bm_george',JC='bm_lewis',PI='am_onyx')
A="""+.2
s1 SC 1.2 Sir! Someone's invading ROME!
+.12
c1 CP 1.15 Send the ARMY!
+.22
s2 SC 1.1 The army's DOING it!
+.2
@chew
+1.45
@write
+.15
c2 CP 1.18 Get this to Julius Caesar.
+.12
c3 CP 1.2 Take the fastest horse we've got.
+.1
c4 CP 1.18 Ride day and night. Don't stop, for ANYTHING.
+.15
@drum
+.62
@d2
+.62
@d3
+.75
@step
+1.1
@lean
+.4
s3 SC 1.05 Julius?
+.2
@hand
+1.75
j1 JC .95 Please stop the army, immediately.
+.55
j2 JC .95 Certainly.
+.35
j3 JC 1.0 HALT!
+.0
@halt
+1.1
@pear
+1.45
@out
+.2
c5 CP 1.0 Oh! Thank you.
+.2
j4 JC .95 You're very welcome.
+.25
@back
+.95
j5 JC 1.0 Carry on!
+.0
@march
+1.0
@study
+1.0
c6 CP .95 I should have put, permanently.
+.5
@turt
+1.7
@track
+.2
n1 NA 1.08 Yesterday, those men would've died for Rome.
+.12
n2 NA 1.08 Today, they're invading it.
+.3
@front
n3 NA 1.08 So how did Julius Caesar get a Roman army to pick him, over ROME?
+.25
@feet
+.5
@oars
+.6
@title
+1.3
n4 NA 1.1 Let's start with some men who had absolutely NO intention of taking orders from him.
+.1
@rope
+.75
p1 PI 1.0 We've KIDNAPPED you!
+.7
j6 JC .9 Yes.
+.6
j7 JC .92 You're doing it wrong.
+2.1
"""
t=0;L=[];M={}
for l in A.strip().split('\n'):
    if l[0]=='+':t+=float(l);continue
    if l[0]=='@':M[l[1:]]=round(t,3);continue
    i,w,s,x=l.split(' ',3);f=f'{O}/{i}.wav'
    if not os.path.exists(f) or i in sys.argv[3:]:
        K=K or Kokoro(D+'/k.onnx',D+'/voices.bin');y,r=K.create(x,voice=V[w],speed=float(s),lang='en-gb' if V[w][0]=='b' else 'en-us')
        e=np.where(np.abs(y)>.012)[0];y=y[max(0,e[0]-400):e[-1]+1400];sf.write(f,y,r)
    y,r=sf.read(f);n=r//30;lv=[float(np.sqrt((y[k:k+n]**2).mean())) for k in range(0,len(y),n)];m=max(lv)
    L.append(dict(id=i,w=w,a=round(t,3),b=round(t+len(y)/r,3),x=x,m=[round(v/m,2) for v in lv]));t+=len(y)/r
open(H+'/tl.js','w').write('var TL='+json.dumps(dict(dur=round(t,2),L=L,M=M))+';');print('total',round(t,2),{**{l['id']:l['a'] for l in L},**M})
