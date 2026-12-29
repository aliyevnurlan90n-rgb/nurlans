import sys,json,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
D='/tmp/claude-0/s/548149178568/scratchpad/voice/';k=Kokoro(D+'k.onnx',D+'v.bin');SP=1.3
L=[ # id, voice, text, gap after, speed factor
('hook','bm_george',"Their homemade balloon just caught fire, with eight people on board!",.10,.97),
('prison','bm_george',"But if they land now, they're going to prison.",.16,1),
('border','bm_george',"It's 1979, East Germany. The border has mines, fences, and armed guards.",.10,1),
('idea','bm_george',"So two dads had an idea: go over it.",.14,1),
('one','bm_george',"Their first balloon leaked. The second wouldn't lift.",.08,1),
('three','bm_george',"With a bigger flame, one family took off, and came down 180 metres short of the border.",.10,1.03),
('mines','bm_george',"In a minefield.",.14,.95),
('crept','bm_george',"They crept out alive, but the police found the balloon.",.10,1),
('race','bm_george',"Now it's a race. They need over a thousand square metres of fabric, but buying it all at once would get them caught.",.08,1.05),
('shops','bm_george',"So they go shop to shop, buying bed cloth, tent nylon, umbrella silk, and sew it all together.",.12,1.05),
('two','bm_george',"At two in the morning, they light the burner.",.08,1),
('tips','bm_george',"The basket tips, the fabric burns, they put it out, and they fly!",.12,1),
('up','bm_george',"Two thousand metres up, with clotheslines for walls.",.10,1),
('gas','bm_george',"Searchlights sweep the sky. Then, the gas runs out.",.16,.98),
('crash','bm_george',"They crash in the dark, with no idea which country they're in.",.10,1),
('cops','bm_george',"Two policemen walk up.",.08,1),
('ask','am_puck',"Are we in the West?",.22,.95),
('ans','bm_daniel',"Of course! Where else?",.20,.88),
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
            if n-st>int(.17*r):keep[st+int(.085*r):n-int(.085*r)]=False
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
