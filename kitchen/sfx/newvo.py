# temporary narrator voice for the 25 sentences that had none: made at the length the picture already has. `python newvo.py` -> nv/<i>.wav
import json,subprocess,os,re,numpy as np,soundfile as sf
from concurrent.futures import ProcessPoolExecutor
D='/tmp/claude-0/s/548149178568/scratchpad/';O='/home/user/nurlans/kitchen/sfx/nv/'
SAY=[('Ho Chi Minh','Ho Chee Min'),('Diem','Zeeyem'),('Bao Dai','Bough Dye'),("Khmer Rouge","Kuh-mair Roozh"),('Viet Cong','Vee-et Kong'),('111 BC','one eleven B C')]
def go(ch):
    from kokoro_onnx import Kokoro
    k=Kokoro(D+'voice/k.onnx',D+'voice/v.bin');out=[]
    def mk(x,s):
        a,r=k.create(x,voice='bm_george',speed=s,lang='en-gb');a=np.asarray(a,np.float64);e=np.convolve(np.abs(a),np.ones(240)/240,'same');w=np.where(e>.012)[0];return a[max(0,w[0]-240):min(len(a),w[-1]+1400)],r
    for i,d,x in ch:
        y=x
        for a,b in SAY:y=y.replace(a,b)
        s=1.25;a,r=mk(y,s)
        for _ in range(3):
            q=len(a)/r/(d-.12)
            if .93<q<=1:break
            n=min(1.5,max(1.05,s*q*1.02))
            if abs(n-s)<.01:break
            s=n;a,r=mk(y,s)
        f=int(.006*r);a[:f]*=np.linspace(0,1,f);a[-f*4:]*=np.linspace(1,0,f*4);a*=.12/np.sqrt(np.mean(a[np.abs(a)>.004]**2));sf.write(f'{O}{i:02d}.wav',np.clip(a,-1,1),r);out.append((i,round(d,2),round(len(a)/r,2),round(s,2)))
    return out
if __name__=='__main__':
    os.makedirs(O,exist_ok=True);J=[(i,b-a,x) for i,(a,b,x) in enumerate(json.load(open(D+'new5.json')))]
    with ProcessPoolExecutor(4) as p:R=sum(p.map(go,[J[q::4] for q in range(4)]),[])
    for r in sorted(R):print(*r,'' if r[2]<=r[1]+.05 else 'TOO LONG')
