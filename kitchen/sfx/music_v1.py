# music for the whole film: which track, from where to where, and where it stops for a joke
import json,subprocess,sys,numpy as np,soundfile as sf
from concurrent.futures import ThreadPoolExecutor
P='/tmp/claude-0/s/548149178568/scratchpad/';B='/home/user/nurlans/kitchen/';R=48000;DUR=1221.3333333;N=int(DUR*R)
off={'o':0,'p':109.1,'r':285.7333};nm={'o':'open','p':'part2','r':'rest'};V={};MK={}
for k in off:
    T=json.load(open(B+nm[k]+'/tl.json'));V[k]={l['id']:l for l in T['L']};MK[k]=T['M']
def tm(e):   # 'r:c8' = start of the line, 'r:c8<' = just before it, 'r:c8>' = its end, 'r:@lei' = picture marker, '+1.2' may follow
    if not isinstance(e,str):return float(e)
    a=0.
    for s in'+-':
        if s in e:e,q=e.split(s);a=float(s+q)
    k,x=e.split(':')
    if x[0]=='@':return off[k]+float(MK[k][x[1:]])+a
    if x[-1]=='<':return off[k]+V[k][x[:-1]]['v']-.22+a
    if x[-1]=='>':return off[k]+V[k][x[:-1]]['e']+a
    return off[k]+V[k][x]['v']+a
# start, end, track, level (dB, 0 = normal), how it ends: c = cut for a joke, f = fades
CUE=[(1.0,'o:w2<','Investigations',0,'c'),
('o:nv1','o:nch<','Digya',0,'c'),('o:nv2','o:c2<','Bumbly March',0,'c'),('o:n9+1.2','o:q1<','Marty Gots a Plan',0,'c'),('o:n11','o:a1<','Outfoxing the Fox',0,'c'),('o:n13','o:n14>+.4','Fife and Drum',-1,'f'),
('p:m1','p:mh<','The Descent',-1,'c'),('p:m3','p:ms1<','Sneaky Adventure',0,'c'),('p:m4','p:ma1<','Sneaky Adventure',0,'c'),('p:fr0','p:fb0<','Invariance',0,'c'),('p:fb1','p:fb2<','Investigations',-1,'c'),('p:fr3','p:fr5>+.2','Marty Gots a Plan',-1,'f'),('p:pl1','p:pl2>','Constance',-3,'f'),
('p:h1','p:y1<','Dances and Dames',0,'c'),('p:h3','p:jf<','Minima',0,'c'),('p:h4','p:am1<','Covert Affair',0,'c'),('p:h5b','p:ho1<','Covert Affair',0,'c'),('p:h7','p:tr1<','Investigations',0,'c'),
('r:a1','r:a3<','Covert Affair',0,'f'),('r:a3','r:a4<','Marty Gots a Plan',0,'c'),('r:a6','r:a7<','Hard Boiled',0,'c'),('r:a12','r:a12>','Constance',-2,'f'),('r:b1','r:b2l>','Invariance',-2,'f'),('r:b3','r:b4n>','I Knew a Guy',0,'f'),('r:b5','r:b6<','Investigations',-1,'c'),('r:b15','r:c0>','Invariance',0,'f'),
('r:c1','r:c2<','Covert Affair',0,'c'),('r:c3','r:c3n>','Covert Affair',0,'f'),('r:c4','r:c8<','Fast Talkin',0,'c'),('r:c11','r:c12>','Constance',-3,'f'),('r:sv1','r:sv1>','Investigations',0,'c'),('r:d1','r:d2<','Hard Boiled',0,'c'),('r:d6','r:d7<','The Descent',-1,'c'),('r:d11+3','r:d12<','Sneaky Adventure',0,'c'),('r:d13','r:d13n>','Covert Affair',0,'f'),
('r:@car1','r:@stare','Faster Does It',1,'c'),('r:e1','r:@lei','The Descent',1,'c'),('r:e5','r:e5b>','Marty Gots a Plan',0,'f'),('r:e6','r:e10<','Investigations',-1,'c'),('r:n2','r:ck1>+.6','Faster Does It',0,'f'),('r:e15','r:e17<','Sneaky Adventure',0,'c'),('r:e19','r:e19>','Minima',0,'f'),('r:e20','r:e21<','Digya',0,'c'),('r:tn1','r:tn1>','Invariance',0,'f'),
('r:g1','r:g2>','Minima',-1,'f'),('r:g3','r:g6<','Investigations',-1,'c'),('r:su1','r:g7>','Accralate',0,'f'),('r:g8','r:g8>','Outfoxing the Fox',0,'f'),('r:g9','r:g16<','Bumbly March',-1,'c'),('r:h1','r:h2>','Lost Time',-1,'f'),
('r:i1','r:i2>','Fife and Drum',0,'c'),('r:i5','r:i5+9.6','The Descent',0,'f'),('r:i7','r:i7>','I Knew a Guy',-1,'f'),('r:i10+2.6','r:@tab','Covert Affair',0,'c'),('r:i11','r:i17<','Fast Talkin',0,'c'),('r:i18','r:i18>','Bumbly March',0,'f'),
('r:j3','r:j3>','Marty Gots a Plan',0,'f'),('r:j7n','r:j9<','Covert Affair',0,'c'),('r:j11','r:j11>','Lost Time',-3,'f'),('r:j12','r:j12b>','The Descent',-1,'f'),('r:j13','r:j14<','Dances and Dames',0,'c'),('r:j18','r:j19<','I Knew a Guy',0,'c'),('r:j23','r:j24<','Heavy Heart',-1,'f'),
('r:k1','r:k1c>','Minima',0,'f'),('r:k2','r:k3<','Constance',-1,'c'),('r:k4','r:k5<','Constancy Part One',-1,'f'),('r:k5','r:k6<','Heavy Heart',0,'f'),('r:l1','r:l2>+.3','Lost Time',-2,'f'),('r:l6b','r:l5<','Invariance',0,'c'),('r:@years','r:@kn3','Digya',1,'c'),('r:@cta',DUR-.4,'Pinball Spring',0,'f')]
C=[]
for a,b,n,g,e in CUE:
    s,t=tm(a),tm(b);C.append([s,t,n,g,e])
bad=[(c,d) for c,d in zip(C,C[1:]) if c[1]>d[0]+.4 or c[1]-c[0]<1];assert not bad,bad
AU={}
def load(n):
    x=np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','error','-i',P+'mus/tr/'+n+'.mp3','-ac','2','-ar',str(R),'-f','f32le','-'],capture_output=True,check=True).stdout,'f4').reshape(-1,2);q=np.sqrt((x**2).mean(1));h=R//20;e=np.sqrt((x[:len(x)//h*h].reshape(-1,h*2)**2).mean(1));i=int(np.argmax(e>.12*np.percentile(e,80)));AU[n]=(x[max(0,i*h-400):],e)
with ThreadPoolExecutor(4) as ex:list(ex.map(load,{c[2] for c in C}))
# voice activity from the known lines: music steps back while somebody speaks
va=np.zeros(N//480+2,'f4')
for k in off:
    for l in V[k].values():va[int((off[k]+l['v']-.08)*100):int((off[k]+l['e']+.12)*100)]=1
def smooth(v,up,dn):
    o=np.empty_like(v);s=0
    for i,q in enumerate(v):s+=(q-s)*(up if q>s else dn);o[i]=s
    return o
duck=np.interp(np.arange(N)/480,np.arange(len(va)),10**(-(smooth(va,.12,.035)*DK)/20)) if (DK:=5.0) else 1
M=np.zeros((N,2),'f4');pos={}
for s,t,n,g,e in C:
    x,_=AU[n];L=int((t-s)*R)+int((.10 if e=='c' else 1.1)*R);p=pos.get(n,0)
    if p+L>len(x)-R:p=0
    y=x[p:p+L].copy()
    if len(y)<L:y=np.concatenate([y,x[:L-len(y)]])
    pos[n]=p+L if n not in('Bumbly March','Fife and Drum') else 0
    h=R//10;q=np.sqrt((y[:len(y)//h*h].reshape(-1,h*2)**2).mean(1));lv=np.sqrt(np.mean(np.sort(q)[len(q)//4:]**2))+1e-6
    y*=10**((BASE+g)/20)/lv if (BASE:=-31.5) else 1
    fi=int(.04*R) if p==0 else int(.25*R);y[:fi]*=np.linspace(0,1,fi)[:,None];fo=int((.10 if e=='c' else 1.4)*R);fo=min(fo,L//2);y[-fo:]*=(np.linspace(1,0,fo)**1.4)[:,None]
    i=int(s*R);j=min(N,i+L);M[i:j]+=y[:j-i]
M*=duck[:,None]
a,_=sf.read(B+'rest/out/final.wav',dtype='float32');f,_=sf.read(B+'rest/out/fx.wav',dtype='float32');a=a[:N];n=min(len(a),N)
sf.write(P+'lim/m_all.wav',a[:n]+M[:n],R,subtype='FLOAT');sf.write(B+'rest/out/music.wav',np.clip(M,-1,1),R,subtype='PCM_16')
json.dump([[round(s,2),round(t,2),n,g,e] for s,t,n,g,e in C],open(B+'rest/out/music_cues.json','w'))
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',P+'lim/m_all.wav','-af','aresample=192000,alimiter=limit=0.76:attack=2:release=60:level=disabled,aresample=48000','-c:a','pcm_s16le',B+'rest/out/final_music.wav'],check=True)
print('cues',len(C),'music plays',round(sum(c[1]-c[0] for c in C)/DUR*100),'%')
d=lambda y:20*np.log10(np.sqrt((y**2).mean())+1e-9)
o=[]
for k in off:
    for l in V[k].values():
        i,j=int((off[k]+l['v'])*R),int((off[k]+l['e'])*R);m=d(M[i:j])
        if m>-70:o.append((d(a[i:j])-m,l['id']))
print('voice above music: median',round(np.median([q[0] for q in o]),1),'closest',[(round(q,1),i) for q,i in sorted(o)[:8]])
