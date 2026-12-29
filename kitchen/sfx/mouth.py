# mouth shapes from the recorded lines: 0 shut, 1 small, 2 open, 3 wide; 12 per second. run inside a part folder after vo.py
import json,glob,numpy as np,soundfile as sf
TL=json.load(open('tl.json'));o={}
for l in TL['L']:
    if l.get('sil'):o[l['id']]=''.join('0122'[(i*7+i//3)%4] for i in range(int((l['b']-l['a'])*12)+1));continue
    q0=l.get('src') or [l['id'],0,1e9];x,r=sf.read(f"vo/{q0[0]}.wav");x=x[int(q0[1]*r):int(min(q0[2],len(x)/r)*r)];x=x if x.ndim==1 else x.mean(1);h=r/12;n=int(np.ceil(len(x)/h));d=(l['b']-l['a'])*r/len(x)
    e=np.array([np.sqrt((x[int(i*h):int((i+1)*h)]**2).mean()+1e-12) for i in range(n)]);m=np.percentile(e,92)+1e-9;s=e/m
    z=[]
    for i in range(n):
        seg=x[int(i*h):int((i+1)*h)];zc=np.mean(np.abs(np.diff(np.sign(seg))))/2 if len(seg)>2 else 0
        q=0 if s[i]<.16 else 1 if s[i]<.45 or zc>.18 else 2 if s[i]<.82 else 3
        if z and z[-1]==q and q>1 and i%2:q-=1      # never the same open shape for long
        z.append(q)
    o[l['id']]=''.join(map(str,z))
json.dump(o,open('mo.json','w'));open('mo.js','w').write('window.MO='+json.dumps(o));print(len(o),list(o.items())[1])
