import sys,json,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
D='/tmp/claude-0/s/548149178568/scratchpad/voice/';k=Kokoro(D+'k.onnx',D+'v.bin');SP=float(sys.argv[1])
L=[ # id, voice, text, gap after, speed factor
('hook','bm_george',"Their homemade balloon just caught fire, with eight people on board!",.28,1.0),
('prison','bm_george',"If they land, they go to prison.",.62,.92),
('border','bm_george',"It's 1979, East Germany. The border has mines, fences, and guards.",.30,.97),
('idea','bm_george',"So two dads decide to fly over it.",.55,.96),
('three','bm_george',"One family tries, and crashes in a minefield, 180 metres short.",.30,1.0),
('crept','bm_george',"They sneak out alive, but police find the balloon.",.55,.98),
('race','bm_george',"Now it's a race. They need over a thousand square metres of fabric.",.22,1.03),
('shops','bm_george',"Buying that much looks suspicious, so they go shop to shop,",.42,1.02),
('sew','bm_george',"then sew it all together.",.60,.95),
('two','bm_george',"At two in the morning, they take off.",.25,.97),
('tips','bm_george',"The fabric catches fire, but they put it out!",.60,1.0),
('gas','bm_george',"Two thousand metres up, the gas runs out.",.55,.96),
('crash','bm_george',"They crash in the dark. Which country is this?",.32,.97),
('ask','am_puck',"Are we in the West?",.30,.92),
('ans','bm_daniel',"Of course! Where else?",.62,.86),
('end','bm_george',"After that, East Germany cracked down on a dangerous new weapon: fabric.",0,.97)]
out=[];t=.0;meta=[]
for i,(id,v,x,g,s) in enumerate(L):
    a,r=k.create(x,voice=v,speed=SP*s,lang='en-gb' if v[0]=='b' else 'en-us');a=np.asarray(a,np.float64)
    e=np.convolve(np.abs(a),np.ones(240)/240,'same');w=np.where(e>.012)[0];a=a[max(0,w[0]-240):min(len(a),w[-1]+900)]
    # squeeze long inner pauses
    e=np.convolve(np.abs(a),np.ones(480)/480,'same');q=e<.008;keep=np.ones(len(a),bool);st=None
    for n in range(len(a)):
        if q[n] and st is None:st=n
        if (not q[n] or n==len(a)-1) and st is not None:
            if n-st>int(.24*r):keep[st+int(.12*r):n-int(.12*r)]=False
            st=None
    a=a[keep];f=int(.006*r);a[:f]*=np.linspace(0,1,f);a[-f:]*=np.linspace(1,0,f);a*=.16/np.sqrt(np.mean(a**2))
    meta.append((id,round(t,3),round(t+len(a)/r,3)));out+=[a,np.zeros(int(g*r))];t+=len(a)/r+g
a=np.concatenate(out);sf.write('audio/voice.wav',np.clip(a,-1,1),r)
from faster_whisper import WhisperModel
from scipy.signal import resample_poly
b=resample_poly(a,2,3).astype(np.float32);M=WhisperModel('small.en',device='cpu',compute_type='int8',cpu_threads=4);W=[]
for id,s,e in meta:
    seg,_=M.transcribe(np.concatenate([b[int(s*16000):int(e*16000)],np.zeros(6000,np.float32)]),word_timestamps=True,condition_on_previous_text=False)
    W.append((id,[(w.word.strip(),round(s+float(w.start),2)) for g in seg for w in g.words]))
json.dump({'lines':meta,'words':W},open('audio/words.json','w'))
print('total',round(t,2))
for (id,s,e),(_,w) in zip(meta,W):print(id,s,e,' '.join(f'{x}@{y}' for x,y in w))
