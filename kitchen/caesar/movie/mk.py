# temporary voices + timelines. python mk.py <model folder> <voice folder> [scenes..]
import sys,os,json,re,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
H=os.path.dirname(os.path.abspath(__file__));D,O=sys.argv[1:3];ONLY=sys.argv[3:];os.makedirs(O,exist_ok=True);os.makedirs(H+'/tl',exist_ok=True);K=None
V=dict(NA='am_michael',SC='am_puck',CP='bm_george',JC='bm_lewis',PI='am_onyx',MA='am_echo',OF='bm_daniel',CO='bf_emma',CL='bm_fable',BI='am_liam',WI='af_bella',BO='af_sky*1.12',OW='am_eric*1.05',CR='bm_george*.93',PO='am_fenrir*.94',JU='af_heart',
 GA='am_eric*.92',SB='bm_fable*.93',FE='am_puck*1.04',VE='am_onyx*.93',EN='am_echo*.95',SE='bm_daniel*.92',PR='am_liam*1.05',OC='am_liam*.95',BR='am_adam*1.04',BU='am_adam',GU='am_onyx',PT='am_echo*1.05',CE='bf_isabella',AN='am_fenrir*1.05',CS='bm_daniel*.96',
 CA='af_nicole',DE='bm_fable*1.04',S3='am_eric',SH='am_eric*.9',OT='am_liam*1.08',LE='am_echo*1.08',CV='bm_george*.9')
def tts(v,s,x):
    global K
    K=K or Kokoro(D+'/k.onnx',D+'/voices.bin');v,_,p=v.partition('*');p=float(p or 1);y,r=K.create(x,voice=v,speed=s/p,lang='en-gb' if v[0]=='b' else 'en-us')
    if p!=1:y=np.interp(np.arange(0,len(y),p),np.arange(len(y)),y)
    e=np.where(np.abs(y)>.012)[0];return y[max(0,e[0]-400):e[-1]+1400],r
def crowd(slow):
    n=0;out=None;vs=['am_adam','am_eric','am_fenrir','am_onyx','bm_george','bm_lewis','af_bella','am_puck','bf_emma','am_echo'];rg=np.random.RandomState(3)
    for i in range(26):
        y,r=tts(vs[i%10]+'*%.2f'%(rg.uniform(.82,1.12)*(.88 if slow else 1)),1.05,'CAESAR!')
        out=np.zeros(int(3.4*r)) if out is None else out
        for k in range(3):
            a=int((k*(1.0 if slow else .9)+rg.uniform(0,.07))*r);out[a:a+len(y)]+=y[:len(out)-a]*rg.uniform(.5,1)
    d=int(.043*r);w=out.copy()
    for j in range(1,9):w[j*d:]+=out[:-j*d]*.5*.72**j
    e=np.where(np.abs(w)>.02*np.abs(w).max())[0];return w[:e[-1]]/np.abs(w).max()*.6,r
def parts(txt,y,r):
    P=[];bold=0
    for q in txt.split('|'):
        s=q.strip();st=1 if '*' in s or bold else 0;bold=(bold+s.count('*'))%2;P.append([s.replace('*','').strip(),st])
    n=int(r*.02);e=np.array([np.sqrt((y[k:k+n]**2).mean()) for k in range(0,len(y)-n,n)]);e=np.convolve(e,np.ones(3)/3,'same')
    w=[sum(1 for c in p[0] if c.isalnum())+(4 if p[0][-1:] in '.,!?' else 0) for p in P];tot=max(1,sum(w)-(4 if P[-1][0][-1:] in '.,!?' else 0));o=[];k=0
    for i,p in enumerate(P):
        f=k/tot;k+=w[i]
        if i:
            c=int(f*len(e));a,b=max(1,c-11),min(len(e)-1,c+12);z=a+int(np.argmin(e[a:b]+.25*e.max()*np.abs(np.arange(a,b)-c)/12));
            while z<len(e)-1 and e[z]<.12*e.max():z+=1
            f=max(z/len(e),o[-1][0]+.02)
        o.append([round(f,3),p[0],p[1]])
    return o
tot=0
for blk in re.split(r'^=',open(H+'/script.txt').read(),flags=re.M)[1:]:
    n,*ls=blk.strip().split('\n');
    if ONLY and n not in ONLY:continue
    t=0;L=[];M={};KT=[]
    for l in ls:
        l=l.strip()
        if not l or l[0]=='#':continue
        if l[0]=='+':t+=float(l);continue
        if l[0]=='@':M[l[1:]]=round(t,3);continue
        if l[0]=='!':q=l[1:].split();KT.append([q[0],round(max(0,t+(float(q[2]) if len(q)>2 else 0)),3),q[1]]);continue
        i,w,s,x=l.split(' ',3);f=f'{O}/s{n}_{i}.wav';sp=re.sub(r'\s+',' ',x.replace('|',' ').replace('*',''))
        if not os.path.exists(f):
            y,r=crowd(w=='CD') if w in('CW','CD') else tts(V[w],float(s),sp);sf.write(f,y,r)
        y,r=sf.read(f);m=r//30;lv=[float(np.sqrt((y[k:k+m]**2).mean())) for k in range(0,len(y),m)];mx=max(lv)
        L.append(dict(id=i,w=w,a=round(t,3),b=round(t+len(y)/r,3),x=sp,p=parts(x,y,r),m=[round(v/mx,2) for v in lv]));t+=len(y)/r+(.13 if w!='NA' else .16)
    open(f'{H}/tl/{n}.js','w').write('var TL='+json.dumps(dict(sc=n,dur=round(t*30)/30,L=L,M=M,K=KT))+';');tot+=t;print(n,round(t,2),flush=True)
print('total',round(tot,1))
