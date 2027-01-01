# temporary voices + phoneme timing -> lines.js.  python voices.py <model dir> <wav dir>
import sys,os,json,re,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
D,O=sys.argv[1:3];os.makedirs(O,exist_ok=True);H=os.path.dirname(os.path.abspath(__file__));K=Kokoro(D+'/k.onnx',D+'/voices.bin')
V=dict(NA='am_michael',PO='am_adam*.93',SO='am_puck*1.06',WI='bm_lewis*.96',MY='bm_fable*1.06',TR='bm_daniel*1.14')
# id who speed text
S='''p1 PO 1.1 You helped a man rob the town hall?
s1 SO 1.0 Yes, sir.
p2 PO 1.12 WHY DIDN'T YOU STOP HIM?
s2 SO 1.0 He told us not to.
n1 NA 1.34 Germany. 1906. This is Wilhelm Voigt. A shoemaker.
n2 NA 1.12 He wasn't a captain.
n3 NA 1.22 But he knew where to buy the clothes.
m1 MY 1.24 Has ANYONE checked if he's actually a captain?
s3 SO 1.0 Sir, are you a captain?
w1 WI .95 Yes.
s4 SO .95 We've checked.
n6 NA 1.32 So he bought a secondhand uniform and tried something.
w3 WI 1.0 Attention!
w4 WI 1.0 Turn around.
w5 WI 1.05 Stand on one leg.
w6 WI 1.0 Oh. This is dangerous.
w7 WI 1.05 Follow me!
n7 NA 1.38 He took real soldiers to Köpenick, walked into the town hall,
n8 NA 1.1 and arrested the mayor.
w8 WI 1.0 You're under arrest.
n9 NA 1.28 Then he ordered the treasurer to hand over the town's money.
t1 TR 1.05 Wait. Are you robbing us?
w9 WI 1.05 Of course not.
wa WI 1.05 Here's a receipt.
t2 TR .98 Oh, thank God.
na NA 1.15 And the soldiers?
nb NA 1.28 They were still guarding the place he'd just robbed.
s5 SO 1.0 Nobody gets past us.
nc NA 1.28 Ten days later, Wilhelm was caught.
nd NA 1.28 In 1908, the Kaiser pardoned him.
n4 NA 1.25 Turns out, nobody was following Wilhelm.
n5 NA 1.0 They were following the hat.
w2 WI .95 Sit.'''
def say(v,s,x):
    v,_,p=v.partition('*');p=float(p or 1);x=re.sub(r"\b[A-Z']{3,}\b",lambda m:m[0].lower(),x).replace('1906','Nineteen oh six').replace('1908','Nineteen oh eight').replace('Köpenick','Curpenick').replace('Voigt','Foaked');x=x[0].upper()+x[1:]
    la='en-gb' if v[0]=='b' else 'en-us';ph=K.tokenizer.phonemize(x,la);y,r=K.create(ph,voice=v,speed=s/p,lang=la,is_phonemes=True,trim=False)
    if p!=1:y=np.interp(np.arange(0,len(y),p),np.arange(len(y)),y)
    e=np.where(np.abs(y)>.012)[0];return y[max(0,e[0]-240):e[-1]+1200],r,ph
# mouth shapes: . closed rest, M pressed, F lip under teeth, A wide, E smile, O round, U small round, S narrow teeth, L tongue
MAP={**dict.fromkeys('mbp','M'),**dict.fromkeys('fv','F'),**dict.fromkeys('ɑaæʌɐA','A'),**dict.fromkeys('eɛiɪIəɜɚEᵻ','E'),**dict.fromkeys('ɔoɒOYQ','O'),**dict.fromkeys('uʊwWɹr','U'),**dict.fromkeys('szʃʒʤʧtdnkɡgŋhjT','S'),**dict.fromkeys('lðθɾ','L')}
W=dict(M=.8,F=.9,A=1.5,E=1.05,O=1.5,U=.95,S=.75,L=.7)
def align(ph,y,r):
    # words share voiced time; commas and full stops take the real pauses of the recording
    m=r//100;e=np.array([np.sqrt((y[i:i+m]**2).mean()) for i in range(0,len(y),m)]);e/=e.max();quiet=e<.06
    groups=[g for g in re.split(r'[.,?!;:—]+',ph) if g.strip()];runs=[];i=0
    while i<len(e):
        if quiet[i]:
            j=i
            while j<len(e) and quiet[j]:j+=1
            if i>3 and j<len(e)-3:runs.append((j-i,i,j))
            i=j
        else:i+=1
    import itertools
    A0=int(np.argmax(~quiet));Z0=len(e)-int(np.argmax(~quiet[::-1]));wt=[sum(W[MAP[q]] for q in g if q in MAP)+.6 for g in groups];best=None
    for C in itertools.combinations(sorted(runs,reverse=True)[:9],len(groups)-1):
        C=sorted(C,key=lambda q:q[1]);p=A0;L=[]
        for _,i,j in C:L.append(i-p);p=j
        L.append(Z0-p);z=sum(L);er=sum((l/z-w/sum(wt))**2 for l,w in zip(L,wt))*40-sum(q[0] for q in C)/100
        if best is None or er<best[0]:best=(er,C)
    cut=best[1] if best else [];a=int(np.argmax(~quiet));z=len(e)-int(np.argmax(~quiet[::-1]));seg=[];p=a
    for _,i,j in cut:seg.append((p,i));p=j
    seg.append((p,z));out=[[0,'.']]
    if len(seg)!=len(groups):groups=[' '.join(groups)];seg=[(a,z)]
    words=[]
    for g,(i,j) in zip(groups,seg):
        L=[];ws=g.split()
        for wi,w in enumerate(ws):
            first=True
            for ch in w:
                if ch=='ː' and L:L[-1][1]*=1.35
                elif ch=='ˈ':pass
                elif ch in MAP:L.append([MAP[ch],W[MAP[ch]],first]);first=False
        if L:L[-1][1]*=1.5
        tot=sum(l[1] for l in L);t=i
        for s,w,f in L:
            if f:words.append(round(t/100,3))
            if out[-1][1]!=s:out.append([round(t/100,3),s])
            t+=w/tot*(j-i)
        out.append([round(j/100,3),'.'])
    return out,words
R={}
for l in S.split('\n'):
    i,w,s,x=l.split(' ',3)
    # a lone 'Sit.' sounds like 'Zeta', so it is spoken after another sentence and cut out
    if i=='w2':
        y,r,_=say('bm_lewis',.85,'Sit down. Sit.');ph='sˈɪt.';m=r//100;e=np.array([np.sqrt((y[k:k+m]**2).mean()) for k in range(0,len(y),m)]);e/=e.max();g=[j for j in range(0,len(e)-25) if (e[j:j+4]<.05).all()];y=y[g[-1]*m:];n=np.where(np.abs(y)>.008)[0];y=y[max(0,n[0]-600):n[-1]+1200]
    else:y,r,ph=say(V[w],float(s),x)
    sf.write(f'{O}/{i}.wav',y,r);m,wd=align(ph,y,r);R[i]=dict(w=w,d=round(len(y)/r,3),x=x,m=m,wd=wd);print(i,R[i]['d'],ph)
open(H+'/lines.js','w').write('const LN='+json.dumps(R,ensure_ascii=False)+';')
