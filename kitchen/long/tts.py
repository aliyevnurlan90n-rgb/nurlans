import json,numpy as np,soundfile as sf,sys
from concurrent.futures import ProcessPoolExecutor
from script import S,LINES
D='/tmp/claude-0/s/548149178568/scratchpad/voice/'
from script import VOICE as V
SP={'h5':.9,'b6':.8,'p5':.8,'i2':.8,'i3':.8,'i4':.72,'k4':.82,'k9':.72,'d4':.85,'k7':.95,'f5':1.08,'l1':1.1,'d5':1.2,'a16':1.0,'m13':.95,'n10':.8,'e21':.9,'e20':1.0,'j7':.95,'b11':.85,'m3':.8,'m8':.8,'c9':.85,'c10':.75,'a7':.9,'a10':.85,'b10':.85,'e17':.85,'d9':.9,'k11':.85,'m5':.88,'n2':1.15,'n6':1.15,'c2':1.2}
def go(chunk):
    from kokoro_onnx import Kokoro
    k=Kokoro(D+'k.onnx',D+'v.bin')
    for id,s,x,_ in chunk:
        v='bm_george' if s=='N' else 'af_bella' if s=='J' else V[id]
        x=x.replace('Dien Bien Phu','Dee-en Bee-en Foo').replace('Ho Chi Minh','Ho Chee Min').replace('Cu Chi','Coo Chee').replace('city of Hue','city of Hway').replace('My Lai','Mee Lie').replace('Buang-Ly','Bwang Lee').replace('Diem','Zee-em').replace('Shhh','Shush')
        a,r=k.create(x,voice=v,speed=SP.get(id,1.32 if s=='N' else 1.16),lang='en-gb' if v[0]=='b' else 'en-us');a=np.asarray(a,np.float64)
        e=np.convolve(np.abs(a),np.ones(240)/240,'same');w=np.where(e>.012)[0];a=a[max(0,w[0]-240):min(len(a),w[-1]+1400)]
        f=int(.006*r);a[:f]*=np.linspace(0,1,f);a[-f*4:]*=np.linspace(1,0,f*4);a*=.12/np.sqrt(np.mean(a[np.abs(a)>.004]**2));sf.write(f'vo/{id}.wav',np.clip(a,-1,1),r)
if __name__=='__main__':
    import os;os.makedirs('vo',exist_ok=True)
    with ProcessPoolExecutor(3) as p:list(p.map(go,[LINES[i::3] for i in range(3)]))
