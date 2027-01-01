# five test openings: temporary voices + timelines (60 s each). python mk5.py <model> <voices>
import sys,os,json,re,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
D,O=sys.argv[1:3];os.makedirs(O,exist_ok=True);K=None;H=os.path.dirname(os.path.abspath(__file__))
V=dict(WI='bm_lewis',MY='bm_fable*1.08',GT='bm_george*1.05',SP='am_onyx',TR='bm_daniel*1.12',GR='bf_isabella*1.06',NB='am_puck*.95',GE='bm_george*1.08',JB='bm_lewis*1.42',JK='bm_lewis*1.3',JC='bm_lewis',TE='am_echo',TO='am_echo*.86',NA='am_michael',MW='bf_isabella',FA='bm_daniel',MO='bf_emma',VN='af_heart',BA='af_sky*1.25',KC='af_sky*1.12',SO='am_puck',PE='af_sky*1.5',TM='am_puck*1.35',DO='bm_fable*1.02',MA='am_puck*1.38',VT='am_onyx*.95',RE='bm_lewis*.97',SA='bm_george',SB='bm_lewis',SC='bm_daniel*.92',KJ='bm_lewis*1.05',PH='bm_fable*.92')
S='''=1
.9 h1 WI 1.12 YOU ARE UNDER ARREST!
2.55 h2 MY 1.15 FOR WHAT?!
4.3 h3 WI .95 Good question.
5.75 n1 NA 1.08 This is not a captain.
7.15 n2 NA 1.05 He makes shoes.
8.6 n3 NA 1.12 Berlin, 1906. Nobody respected Wilhelm.
12.5 n4 NA 1.12 So he bought a used uniform.
15.0 g1 GT 1.1 CAPTAIN!
16.5 n5 NA 1.1 Then he met real soldiers.
18.3 w1 WI 1.0 FOLLOW ME!
23.4 w2 WI 1.12 Why are they following me?
25.2 n6 NA 1.15 So he marched them to a town hall, and arrested the mayor.
28.6 y1 MY 1.15 FOR WHAT?!
29.9 y2 WI .9 Yes.
30.7 s1 SO 1.0 Yes.
32.4 n7 NA 1.12 Then he took the town's money.
34.3 t1 TR 1.12 Can I get a receipt?
36.0 w3 WI 1.0 Of course.
37.0 n8 NA 1.15 He signed it with the name of his old prison boss.
40.2 w4 WI 1.05 Guard this room!
42.6 s2 SO 1.1 What are we guarding?
43.9 s3 SP 1.0 It's a secret.
45.3 n9 NA 1.15 Ten days later, he was caught. And the Kaiser read the story.
51.2 n10 NA 1.12 He laughed. And later, he pardoned him.
54.0 n11 NA 1.1 Nobody respected Wilhelm.
55.6 n12 NA 1.05 They respected the hat.'''
def tts(v,s,x):
    global K
    K=K or Kokoro(D+'/k.onnx',D+'/voices.bin');v,_,p=v.partition('*');p=float(p or 1);x=re.sub(r"\b[A-Z']{3,}\b",lambda m:m[0].lower(),x).replace('100 bc','one hundred B C').replace('100 BC','one hundred B.C.').lstrip('.');x=x.replace('1906','nineteen oh six').replace('Kaiser','Kyzer');x=x[0].upper()+x[1:]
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
        Q=[]
        for q in re.split(r'(?<=[.!?,]) ',x):
            if Q and len(Q[-1])<11 and len(Q[-1])+len(q)<26:Q[-1]+=' '+q
            else:Q.append(q)
        P=[]
        for z in Q:
            n_=max(1,-(-len(z)//26));c='';left=len(z);k0=len(P)
            for q in z.split():
                if c and len(P)-k0<n_-1 and len(c)+len(q)/2>left/(n_-len(P)+k0):P.append(c);left-=len(c);c=q
                else:c=(c+' '+q).strip()
            P.append(c)
        tot=sum(map(len,P));o=[]
        for q in P:o.append([round(k/tot,3),q,1 if re.search(r"[A-Z]{3}",q) else 0]);k+=len(q)
        if a>float(l.split()[0])+.01:print(n,i,'late',round(a-float(l.split()[0]),2))
        n_=max(1,-(-len(x)//24));W=x.split();P=[];c='';left=len(x)
        for j,q in enumerate(W):
            if c and len(P)<n_-1 and len(c)+len(q)/2>left/(n_-len(P)):P.append(c);left-=len(c);c=q
            else:c=(c+' '+q).strip()
        P.append(c);tot=sum(map(len,P));o=[];kk=0
        for q in P:o.append([round(kk/tot,3),q,1 if re.search(r'[A-Z]{3}',q) else 0]);kk+=len(q)
        L.append(dict(id=i,w=w,a=round(a,3),b=round(a+d,3),x=x,p=o,m=[round(v/mx,2) for v in lv]));t=a+d+.08
    print(n,'ends',round(t,2),flush=True);open(f'{H}/tl/{n}.js','w').write('var TL='+json.dumps(dict(sc='h'+n,dur=60,L=L,M={},K=[]))+';')
