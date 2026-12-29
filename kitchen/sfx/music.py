# music for the whole film: which track, from where to where, and where it stops for a joke
import json,subprocess,sys,numpy as np,soundfile as sf
from concurrent.futures import ThreadPoolExecutor
P='/tmp/claude-0/s/548149178568/scratchpad/';B='/home/user/nurlans/kitchen/';R=48000;DUR=1221.3333333;N=int(DUR*R)
off={'o':0,'p':109.1,'r':285.7333};nm={'o':'open','p':'part2','r':'rest'};V={};MK={}
for k in off:
    T=json.load(open(B+nm[k]+'/tl.json'));V[k]={l['id']:l for l in T['L']};MK[k]=T['M']
def tm(e):   # 'r:c8' = start of the line, 'r:c8<' = just before it, 'r:c8>' = its end, 'r:@lei' = picture marker, '+1.2' may follow
    if not isinstance(e,str) or ':' not in e:return float(e)
    a=0.
    for s in'+-':
        if s in e[2:]:e,q=e.split(s);a=float(s+q)
    k,x=e.split(':')
    if x[0]=='@':return off[k]+float(MK[k][x[1:]])+a
    if x[-1]=='<':return off[k]+V[k][x[:-1]]['v']-.22+a
    if x[-1]=='>':return off[k]+V[k][x[:-1]]['e']+a
    return off[k]+V[k][x]['v']+a
# start, end, track, level (dB, 0 = normal), how it ends: c = cut for a joke, f = fades
CUE=[]
for ln in open(B+'sfx/cues4.txt'):
    q=ln.split()
    if not q:continue
    h=[]
    while ':' in q[-1]:h.append(q.pop())
    CUE.append((q[0],q[1],' '.join(q[2:-2]),float(q[-2]),q[-1],h))
C=[]
for a,b,n,g,e,h in CUE:C.append([tm(a),tm(b),n,g,e,[(tm(x+'<')+.05,tm(x+'>')+.12) for x in h]])
bad=[(c,d) for c,d in zip(C,C[1:]) if c[1]>d[0]+.4 or c[1]-c[0]<.8];assert not bad,bad
AU={}
def load(n):
    x=np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','error','-i',P+'mus/tr/'+n+'.mp3','-ac','2','-ar',str(R),'-f','f32le','-'],capture_output=True,check=True).stdout,'f4').reshape(-1,2);q=np.sqrt((x**2).mean(1));h=R//20;e=np.sqrt((x[:len(x)//h*h].reshape(-1,h*2)**2).mean(1));w=np.sqrt(np.convolve(e**2,np.ones(50)/50)[49:]);i=int(np.argmax(w>.55*np.percentile(w,70)));i+=int(np.argmax(e[i:]>.25*np.percentile(e,80)));AU[n]=(x[max(0,i*h-400):],e)
with ThreadPoolExecutor(4) as ex:list(ex.map(load,{c[2] for c in C}))
# voice activity from the known lines: music steps back while somebody speaks
va=np.zeros(N//480+2,'f4')
for k in off:
    for l in V[k].values():va[int((off[k]+l['v']-.08)*100):int((off[k]+l['e']+.12)*100)]=1
def smooth(v,up,dn):
    o=np.empty_like(v);s=0
    for i,q in enumerate(v):s+=(q-s)*(up if q>s else dn);o[i]=s
    return o
duck=np.interp(np.arange(N)/480,np.arange(len(va)),10**(-(smooth(va,.12,.035)*DK)/20)) if (DK:=3.0) else 1
M=np.zeros((N,2),'f4');pos={}
for s,t,n,g,e,hl in C:
    x,_=AU[n];L=int((t-s)*R)+int((.10 if e=='c' else 1.1)*R);p=pos.get(n,0) if n in('Night Cave',) else 0
    if p+L>len(x)-R:p=0
    y=x[p:p+L].copy()
    if len(y)<L:y=np.concatenate([y,x[:L-len(y)]])
    pos[n]=p+L if n not in('Bumbly March','Fife and Drum') else 0
    h=R//10;q=np.sqrt((y[:len(y)//h*h].reshape(-1,h*2)**2).mean(1));lv=np.sqrt(np.mean(np.sort(q)[len(q)//4:]**2))+1e-6
    y*=10**((BASE+g)/20)/lv if (BASE:=-22.0) else 1
    # even out very quiet / very loud passages of the track itself (slowly, 3 s)
    q3=np.convolve(np.pad(q,(15,15),mode='edge')**2,np.ones(31)/31,'valid')**.5;gq=np.clip((lv/(q3+1e-6))**.6,.6,2.2);y*=np.interp(np.arange(len(y))/h,np.arange(len(gq))+.5,gq)[:,None].astype('f4')
    for u,z in hl:
        a0,a1=int((u-s)*R),int((z-s)*R);k=int(.09*R);y[a0-k:a0]*=np.linspace(1,0,k)[:,None];y[a0:a1]=0;y[a1:a1+k]*=np.linspace(0,1,k)[:,None]
    fi=int(1.7*R) if n=='Who Likes to Party' else int(.04*R) if p==0 else int(.25*R);y[:fi]*=(np.linspace(0,1,fi)**(1.5 if fi>R else 1))[:,None];fo=int((.10 if e=='c' else 1.4)*R);fo=min(fo,L//2);y[-fo:]*=(np.linspace(1,0,fo)**1.4)[:,None]
    i=int(s*R);j=min(N,i+L);M[i:j]+=y[:j-i]
M*=duck[:,None]
A7=int(14*R);B7=int(20.3*R);e7=np.interp(np.arange(A7-R//2,B7+R//2),[A7-R//2,A7,B7,B7+R//2],[1,10**(-3/20),10**(-3/20),1]).astype('f4');M[A7-R//2:B7+R//2]*=e7[:,None]   # quieter under the farmer's punchline
a,_=sf.read(B+'rest/out/final.wav',dtype='float32');f,_=sf.read(B+'rest/out/fx.wav',dtype='float32');a=a[:N];n=min(len(a),N)
sf.write(P+'lim/m_all.wav',a[:n]+M[:n],R,subtype='FLOAT');sf.write(B+'rest/out/music.wav',np.clip(M,-1,1),R,subtype='PCM_16')
json.dump([[round(s,2),round(t,2),n,g,e] for s,t,n,g,e,_ in C],open(B+'rest/out/music_cues.json','w'))
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',P+'lim/m_all.wav','-af','aresample=192000,alimiter=limit=0.76:attack=2:release=60:level=disabled,aresample=48000','-c:a','pcm_s16le',B+'rest/out/final_music.wav'],check=True)
print('average cue s',round(np.mean([c[1]-c[0] for c in C]),1),'longest',round(max(c[1]-c[0] for c in C)),'gaps',[f'{int(c[1]//60)}:{int(c[1]%60):02d}+{d[0]-c[1]:.0f}' for c,d in zip(C,C[1:]) if d[0]-c[1]>4]);print('cues',len(C),'music plays',round(sum(c[1]-c[0]-sum(z-u for u,z in c[5]) for c in C)/DUR*100),'%')
d=lambda y:20*np.log10(np.sqrt((y**2).mean())+1e-9)
o=[]
for k in off:
    for l in V[k].values():
        i,j=int((off[k]+l['v'])*R),int((off[k]+l['e'])*R);m=d(M[i:j])
        if m>-70:o.append((d(a[i:j])-m,l['id']))
print('voice above music: median',round(np.median([q[0] for q in o]),1),'closest',[(round(q,1),i) for q,i in sorted(o)[:8]])
