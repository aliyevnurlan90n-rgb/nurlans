# moves everything after a point by whole frames; the recordings themselves are only cut in complete silence
import json,numpy as np,soundfile as sf
P='/tmp/claude-0/s/548149178568/scratchpad/nar/rest/';B='/home/user/nurlans/kitchen/';O=B+'v6_final/'
PT=[(688.90-8.47,39,None),(688.90,36,None),(853.0,-150,858.0),(888.45,24,None),(930.5,21,None)]   # (time, frames, end of removed part)
def sh(t):return sum(f for p,f,_ in PT if t>=p)/30
for src,dst in((O+'rest/tl.json',B+'rest/tl.json'),(O+'nar_rest/tl.json',P+'tl.json')):
    T=json.load(open(src))
    for k,v in T['M'].items():
        assert not 853<=v<858,k
        T['M'][k]=v+sh(v)
    for l in T['L']:
        s=sh(l['a'])
        for k in('a','b','v','e'):l[k]=l[k]+s
    json.dump(T,open(dst,'w'));L=T['L'];M=T['M'];D=T['dur']
open(B+'rest/tl.js','w').write('const TL='+json.dumps(json.load(open(B+'rest/tl.json'))))
x,R=sf.read(O+'nar_rest/voice.wav');CUT=[(680.43,39),(689.0,36),(853.0,-150),(888.45,24),(930.5,21)];o=[];a=0
for t,f in CUT:
    i=int(t*R);w=x[i-240:i+240];assert np.abs(w).max()<1e-4,(t,np.abs(w).max())
    o.append(x[a:i])
    if f>0:o.append(np.zeros(int(f/30*R)));a=i
    else:a=i+int(-f/30*R);assert np.abs(x[i:a]).max()<1e-4
o.append(x[a:]);y=np.concatenate(o);n=int(D*R)+30;y=y[:n] if len(y)>n else np.pad(y,(0,n-len(y)));sf.write(P+'voice.wav',y,R);sf.write(B+'rest/voice.wav',y,R)
print(D,len(x)/R,len(y)/R,{k:round(M[k]+285.7333,2) for k in('j12','j12b','plan','j13','j14','hold','dark2','l6b','gb6','years','l15','cta')})
