# five test openings: temporary voices + timelines (60 s each). python mk5.py <model> <voices>
import sys,os,json,re,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
D,O=sys.argv[1:3];os.makedirs(O,exist_ok=True);K=None;H=os.path.dirname(os.path.abspath(__file__))
V=dict(GR='bf_isabella*1.06',NB='am_puck*.95',GE='bm_george*1.08',JB='bm_lewis*1.42',JK='bm_lewis*1.3',JC='bm_lewis',TE='am_echo',TO='am_echo*.86',NA='am_michael',MW='bf_isabella',FA='bm_daniel',MO='bf_emma',VN='af_heart',BA='af_sky*1.25',KC='af_sky*1.12',SO='am_puck',PE='af_sky*1.5',TM='am_puck*1.35',DO='bm_fable*1.02',MA='am_puck*1.38',SA='bm_george',SB='bm_lewis',SC='bm_daniel*.92',KJ='bm_lewis*1.05',PH='bm_fable*.92')
S='''=10
.5 p1 DO 1.08 Mrs. Caesar, push! Please, push!
3.0 p2 MO 1.05 I AM PUSHING!
7.1 g1 DO 1.05 Congratulations! It's a...
9.55 g2 DO .88 ...dictator.
11.0 g3 DO 1.08 Aww! He has his father's nose!
15.2 f1 FA .95 Can I hab it back?
17.3 j1 JB .95 Mine.
18.3 m1 MO 1.05 Aww! His first word!
20.1 g4 DO 1.1 And his father's hair!
22.9 f2 FA 1.15 Doctor, do something!
25.9 j2 JB .95 Mine.
26.9 f3 FA 1.0 At least we still have the house.
32.0 o1 GE 1.15 HE HAS MY ARMY!
33.5 w1 CP 1 Caesar!
36.4 o2 GE 1.0 ...And my horse.
38.3 m2 MO .8 Julius.
41.1 s1 SO 1.1 SHE HAS A SANDAL!
42.7 w2 CW 1 RUN!
46.9 j3 JB .9 Yours.
48.2 n1 NA 1.08 He would beat Gaul, Egypt, and Rome. But he never beat his mom.
52.9 n2 NA 1.08 At school, Julius was an excellent student.
55.8 c1 TE 1.05 What is two plus two?
57.4 c2 JK .95 Five.
59.2 c3 TE 1.0 ...Correct!
60.4 c4 MA 1.1 But it's four!
63.0 c5 JK .95 Marcus works for me now.
65.0 n3 NA 1.08 He always got ten out of ten. Nobody knows why.
69.0 c6 TO 1.05 Rome belongs to everyone, Julius. So whose is it?
73.0 c7 JC .85 Mine.'''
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
    print(n,'ends',round(t,2),flush=True);open(f'{H}/tl/{n}.js','w').write('var TL='+json.dumps(dict(sc='h'+n,dur=64.2,L=L,M={},K=[]))+';')
