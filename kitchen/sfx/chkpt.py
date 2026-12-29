# is each repaired range really in the finished piece? mean difference of first/middle/last frame against the patch file
import subprocess,numpy as np
from concurrent.futures import ThreadPoolExecutor as T
P='/tmp/claude-0/s/548149178568/scratchpad/';W={'open':805,'part2':1250,'rest':6781}
def fr(f,n):
    return np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','error','-ss',f'{max(0,n/30-.001):.4f}','-i',f,'-frames:v','1','-vf','scale=320:180','-f','rawvideo','-pix_fmt','gray','-'],stdout=subprocess.PIPE).stdout,np.uint8).astype(float)
def go(l):
    d,a,b,s=l.split();a=int(a);b=int(b);s=int(s);r=[]
    for n in(a+1,(a+b)//2,b-2):
        g=f'/home/user/nurlans/kitchen/{d}/p{s}.mp4';r.append(round(np.abs(fr(g,n-W[d]*s)-fr(f'{P}pt/{d}_{a}.mp4',n-a)).mean(),2))
    return l.strip(),r,'OK' if max(r)<2 else 'MISSING'
L=[l for l in sorted(set(open(P+'patch.txt').read().splitlines()+open(P+'patch_old.txt').read().splitlines())) if l.strip()]
for x in T(4).map(go,L):print(*x)
