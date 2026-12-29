# lays the 25 new voices (sfx/nv) over each part's voice.wav; voice_base.wav is the track without them
import json,os,shutil,numpy as np,soundfile as sf
B='/home/user/nurlans/kitchen/';D='/tmp/claude-0/s/548149178568/scratchpad/';J=json.load(open(D+'new5.json'));o=0
done=set()
for p in('open','part2','rest'):
    v=B+p+'/voice.wav';b=B+p+'/voice_base.wav'
    shutil.copy(v,b)   # run right after vo.py: voice.wav is fresh
    y,r=sf.read(b);T=json.load(open(B+p+'/tl.json'));n=0;sil=[l for l in T['L'] if l.get('sil')]
    for i,(a,e,x) in enumerate(J):
        h=[l for l in sil if l['x']==x]
        if h:
            assert len(h)==1;l=h[0];w,q=sf.read(f'{B}sfx/nv/{i:02d}.wav');assert q==r;done.add(i)
            k=int((l['a']+(.42 if i==14 else .03))*r);before=np.abs(y[k:k+len(w)]).max();y[k:k+len(w)]+=w;n+=1
            if before>.01:print('over another voice',p,x)
    sf.write(v,np.clip(y,-1,1),r);print(p,n,'of',len(sil));o+=round(T['dur']*30)/30
print('not in the film any more:',[x for i,(a,e,x) in enumerate(J) if i not in done])
