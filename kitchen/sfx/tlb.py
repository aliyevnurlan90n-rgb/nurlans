# timeline builder. entry kinds:
#  (marker, seconds) | (id,who,text,speed[,screen]) recorded | (id,who,text,0[,screen]) NEW line without a voice yet: silent slot
#  (id,who,text,1,screen|None,(src,from,to)) a piece of an existing recording | + 'new wording' as 7th item: old recording plays, script has new text
import json,re,subprocess,numpy as np,soundfile as sf
def est(s):
    w=len(re.findall(r"[\w'’\-]+",s));return .22+w/3.1+.14*len(re.findall(r'[.?!:](?=\s)',s))
def build(T,FAST={}):
    ns=[x[0] for x in T if x[0]];assert len(ns)==len(set(ns)),[n for n in ns if ns.count(n)>1]
    t=0;M={};O=[];B=[];r=24000
    for x in T:
        if len(x)==2:
            if x[0]:M[x[0]]=t
            t+=x[1];continue
        id=x[0];txt=x[4] if len(x)>4 and x[4] else x[2];l=dict(id=id,s=x[1],x=txt);M[id]=t
        if x[3]==0:l.update(a=t,b=t+est(x[2]),sil=1)
        else:
            src=x[5] if len(x)>5 and x[5] else (id,0,1e9);a,r=sf.read(f'vo/{src[0]}.wav')
            if src[0] in FAST:subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',f'vo/{src[0]}.wav','-af',f'atempo={FAST[src[0]]}','fast.wav'],check=True);a,r=sf.read('fast.wav')
            a=a[int(src[1]*r):int(min(src[2],len(a)/r)*r)];l.update(a=t,b=t+len(a)/r,src=[src[0],src[1],min(src[2],src[1]+len(a)/r)])
            B.append((t,a))
            if len(x)>6:l['new']=x[6];l['b0']=l['b'];
        O.append(l);t=l['b']
        if 'new' in l and est(l['new'])>l['b']-l['a']:t=l['a']+est(l['new'])
    y=np.zeros(int(t*r)+r)
    for s,a in B:i=int(s*r);y[i:i+len(a)]+=a
    sf.write('voice.wav',y[:int(t*r)],r);json.dump(dict(dur=t,M=M,L=O),open('tl.json','w'));print(round(t,2),{k:round(v,1) for k,v in M.items()})
