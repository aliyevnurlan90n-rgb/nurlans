# fits the drawing to the voices: a line longer than its slot slows the picture a little there.  python warp.py <voice folder> -> warp.js (picture time <-> film time, mouth shapes)
import sys,json,os,numpy as np,soundfile as sf
H=os.path.dirname(os.path.abspath(__file__));s=open(H+'/tl.js').read();TL=json.loads(s[len('const TL='):s.index(';window.MO')])
D=[0.];R=[0.];MO={}
for l in TL['L']:
    x,r=sf.read(f"{sys.argv[1]}/{l['id']}.wav");d=len(x)/r;w=l['b']-l['a'];w2=max(w,d)
    R.append(R[-1]+l['a']-D[-1]);D.append(l['a']);R.append(R[-1]+w2);D.append(l['b'])
    h=r/12;e=np.array([np.sqrt((x[int(i*h):int((i+1)*h)]**2).mean()+1e-12) for i in range(int(np.ceil(len(x)/h)))]);e/=np.percentile(e,92);z=[0 if q<.16 else 1 if q<.45 else 2 if q<.82 else 3 for q in e]
    for i in range(1,len(z)):
        if z[i]==z[i-1] and z[i]>1 and i%2:z[i]-=1
    n=int(np.ceil(w*12))+1;MO[l['id']]=''.join(str(z[j]) if (j:=int((i+.5)/12*w2/w*12))<len(z) else '0' for i in range(n))
R.append(R[-1]+TL['dur']-D[-1]);D.append(TL['dur'])
json.dump(dict(D=D,R=R),open(H+'/warp.json','w'))
open(H+'/warp.js','w').write('window.MO='+json.dumps(MO)+';window.WARP='+json.dumps(dict(D=D,R=R))+';window.w2d=t=>{const{D,R}=WARP;let i=1;while(i<R.length-1&&t>R[i])i++;return D[i-1]+(D[i]-D[i-1])*Math.min(1,(t-R[i-1])/((R[i]-R[i-1])||1))};')
print('film',round(R[-1],2),'s')
