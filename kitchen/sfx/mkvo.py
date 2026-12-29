# temporary voices for the new lines of version 6: python mkvo.py  -> <part>/vo/<id>.wav (only the ones listed here)
import sys,numpy as np,soundfile as sf
from concurrent.futures import ProcessPoolExecutor
D='/tmp/claude-0/s/548149178568/scratchpad/voice/';B='/home/user/nurlans/kitchen/'
V=dict(N='bm_george',G='am_fenrir',F='bm_lewis',C='am_onyx',MR='am_liam',MG='am_onyx',FR='bm_fable',BP='am_liam')
J=[('open','w1','MR',"Hi! We're here to protect the airport.",1.02),('open','w2','MR','Not long.',.92),('open','ai','F','Must be a pretty important airport.',.92),
('open','g2x','G','There have been some complications.',.95),('open','n4x','N','So... how did we get here?',1.02),
('open','v1','N','This is Vietnam. A beautiful country, with fertile land, plenty of rice, and one rather unfortunate geographical problem.',1.14),('open','v1c','N','China.',.9),
('open','v2','N','In one eleven B C, the Chinese empire came to visit.',1.12),('open','c3','C','Any day now.',.85),
('part2','mh','MG',"Hello! We're just here to look around.",1.02),('part2','fb0','FR',"Bonjour! We're here to stay.",1.0),('part2','fh','F',"Well... at least you're honest.",.9),('part2','fb1x','FR',"We are also here to civilise you.",1.0),
('rest','e4x','MR','Not long.',.92),('rest','l5x','C','Hello again.',.92),('rest','l7x','C',"Don't worry. We won't be here long.",1.0),
('rest','t1','BP',"Hi! We're visiting Vietnam!",1.02),('rest','t2','BP','Not long. Just a week.',.98),('rest','t3','BP','Bye! Thanks for having us!',1.02),('rest','l16','F','They actually left.',.85)]
def go(ch):
    from kokoro_onnx import Kokoro
    k=Kokoro(D+'k.onnx',D+'v.bin');o=[]
    for p,id,s,x,sp in ch:
        v=V[s];sp*=1.12 if s=='N' else 1.04;a,r=k.create(x,voice=v,speed=sp,lang='en-gb' if v[0]=='b' else 'en-us');a=np.asarray(a,np.float64)
        e=np.convolve(np.abs(a),np.ones(240)/240,'same');w=np.where(e>.012)[0];a=a[max(0,w[0]-240):min(len(a),w[-1]+1400)]
        f=int(.006*r);a[:f]*=np.linspace(0,1,f);a[-f*4:]*=np.linspace(1,0,f*4);a*=.12/np.sqrt(np.mean(a[np.abs(a)>.004]**2));sf.write(f'{B}{p}/vo/{id}.wav',np.clip(a,-1,1),r)
        e=np.convolve(np.abs(a),np.ones(480)/480,'same');q=e<.006;g=[];i=0
        while i<len(q):
            j=i
            while j<len(q) and q[j]==q[i]:j+=1
            if q[i] and j-i>r*.05:g.append((round(i/r,2),round(j/r,2)))
            i=j
        o.append((p,id,round(len(a)/r,2),g))
    return o
if __name__=='__main__':
    only=sys.argv[1:];K=[j for j in J if not only or j[1] in only]
    with ProcessPoolExecutor(4) as p:
        for q in p.map(go,[K[i::4] for i in range(min(4,len(K)))]):
            for z in q:print(*z)
