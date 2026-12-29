import sys,json,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
D='/tmp/claude-0/s/548149178568/scratchpad/voice/';k=Kokoro(D+'k.onnx',D+'v.bin');SP=float(sys.argv[1])
L=[
('hook','bm_george',"If this smoke reaches the sky, everyone down here is dead.",.30,1.0),
('plane','bm_george',"A spotter plane is right above them. And they're cooking breakfast.",.45,1.0),
('cuchi','bm_george',"This is Cu Chi, in the Vietnam War. Whole villages are living underground.",.35,.98),
('eat','bm_george',"They have to eat. But fire makes smoke, and smoke brings bombs.",.45,.98),
('cook','bm_george',"But years earlier, an army cook had invented a kitchen that hides its own smoke.",.45,1.0),
('one','bm_george',"First, bury the fire, so no light gets out.",.35,.96),
('twoo','bm_george',"Next, send the smoke down long tunnels, where it cools and spreads out.",.40,.96),
('three','bm_george',"Then cover them with branches and wet earth, so only a little escapes.",.40,.96),
('mist','bm_george',"Far from the kitchen, it comes up looking like morning mist.",.40,.94),
('over','bm_george',"The plane flies straight over.",.30,.96),
('pilot','am_puck',"Nothing here. Just fog.",.45,.92),
('ready','bm_george',"And underground, breakfast is ready.",.30,.96),
('kid','af_bella',"What are we having?",.35,.95),
('ans','bm_daniel',"Cassava. Again.",.9,.8)]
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
