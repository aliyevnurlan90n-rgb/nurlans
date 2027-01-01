# five test openings: temporary voices + timelines (60 s each). python mk5.py <model> <voices>
import sys,os,json,re,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
D,O=sys.argv[1:3];os.makedirs(O,exist_ok=True);K=None;H=os.path.dirname(os.path.abspath(__file__))
V=dict(GR='bf_isabella*1.06',NB='am_puck*.95',GE='bm_george*1.08',JB='bm_lewis*1.42',JK='bm_lewis*1.3',JC='bm_lewis',TE='am_echo',TO='am_echo*.86',NA='am_michael',MW='bf_isabella',FA='bm_daniel',MO='bf_emma',VN='af_heart',BA='af_sky*1.25',KC='af_sky*1.12',SO='am_puck',PE='af_sky*1.5',TM='am_puck*1.35',DO='bm_fable*1.02',MA='am_puck*1.38',VT='am_onyx*.95',RE='bm_lewis*.97',SA='bm_george',SB='bm_lewis',SC='bm_daniel*.92',KJ='bm_lewis*1.05',PH='bm_fable*.92')
S='''=13
.05 a1 DO 1.2 Push, Mrs. Caesar!
1.4 a2 MO 1.12 I AM PUSHING!
2.4 a3 DO 1.2 I've got him!
6.3 a5 DO 1.15 Congratulations.
8.0 a6 DO 1.05 It's a dictator.
9.75 b1 DO 1.1 Awww. He has his father's nose.
15.8 b2 DO 1.12 And his father's hair!
18.95 b3 DO 1.12 And his father's...
20.3 f3 FA 1.2 STOP DESCRIBING HIM!
23.6 b4 DO 1.18 ...I'll send you the
28.1 f4 FA 1.05 At least we still have a roof.
35.1 m2 MO .85 Julius.
38.1 o1 GE 1.15 A BABY STOLE MY ARMY!
40.4 f6 FA 1.0 Was he wearing my nose?
43.5 w1 CP 1 Caesar!
51.3 m3 MO .95 JULIUS.
57.85 s2 SO 1.1 SHE'S GOT A SANDAL!
64.5 m4 MO .95 All of it.
67.85 b5 DO 1.0 THE BILL!
69.5 n3 NA 1.12 At school, Julius was an excellent student.
72.6 c1 TE 1.05 J... Julius? What is two plus two?
75.9 c2 JK .95 Five.
79.7 c3 TE 1.05 It's five now.
81.2 c4 MA 1.1 But it's fo...
83.2 c5 MA 1.15 FIVE! IT'S FIVE!
85.0 c6 TE 1.05 And... who does Rome belong to?
89.2 c7 JC .85 Mine.'''
def tts(v,s,x):
    global K
    K=K or Kokoro(D+'/k.onnx',D+'/voices.bin');v,_,p=v.partition('*');p=float(p or 1);x=re.sub(r"\b[A-Z']{3,}\b",lambda m:m[0].lower(),x).replace('100 bc','one hundred B C').replace('100 BC','one hundred B.C.').lstrip('.');x=x[0].upper()+x[1:]
    y,r=K.create(x,voice=v,speed=s/p,lang='en-gb' if v[0]=='b' else 'en-us')
    if p!=1:y=np.interp(np.arange(0,len(y),p),np.arange(len(y)),y)
    e=np.where(np.abs(y)>.012)[0];return y[max(0,e[0]-300):e[-1]+1200],r
def crowd(w,pea):
    n=0;out=None;rg=np.random.RandomState(3)
    for i,v in enumerate(['am_adam','am_onyx','bm_george','bm_lewis','am_fenrir','am_puck']):
        y,r=tts(v+'*%.2f'%(rg.uniform(1.5,1.9) if pea else rg.uniform(.85,1.12)),1.05,w)
        if out is None:out=np.zeros(int(3.2*r))
        for q in range(2):
            for k in range(3):a=int((k*1.0+rg.uniform(0,.08))*r);z=out[a:a+len(y)];z+=y[:len(z)]*rg.uniform(.5,1)
    return out/np.abs(out).max()*.6,r
for b in S.split('=')[1:]:
    n,*ls=b.strip().split('\n');t=-9;L=[]
    for l in ls:
        a,i,w,s,x=l.split(' ',4);f=f'{O}/{n}_{i}.wav'
        if not os.path.exists(f):y,r=crowd(x.capitalize() if w=='CW' else x,False) if w in('CW','CP') else tts(V[w],float(s),x);sf.write(f,y,r)
        y,r=sf.read(f);a=max(float(a),t);d=len(y)/r;m=r//30;lv=[float(np.sqrt((y[k:k+m]**2).mean())) for k in range(0,len(y),m)];mx=max(lv);P=[];c='';k=0
        for q in x.split():
            if c and (len(c)+len(q)>22 or c[-1] in '.!?,'):P.append(c);c=q
            else:c=(c+' '+q).strip()
        P.append(c)
        if i=='p1':P=['Mrs. Caesar, push!','Please, push!']
        tot=sum(map(len,P));o=[]
        for q in P:o.append([round(k/tot,3),q,1 if re.search(r"[A-Z]{3}",q) else 0]);k+=len(q)
        if a>float(l.split()[0])+.01:print(n,i,'late',round(a-float(l.split()[0]),2))
        L.append(dict(id=i,w=w,a=round(a,3),b=round(a+d,3),x=x,p=o,m=[round(v/mx,2) for v in lv]));t=a+d+.08
    print(n,'ends',round(t,2),flush=True);open(f'{H}/tl/{n}.js','w').write('var TL='+json.dumps(dict(sc='h'+n,dur=95,L=L,M={},K=[]))+';')
