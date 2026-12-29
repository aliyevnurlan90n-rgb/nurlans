import os,json,numpy as np,soundfile as sf
from faster_whisper import WhisperModel as W
V,r=sf.read(os.environ['P']+'/nar/open/voice.wav');l=next(l for l in json.load(open('/home/user/nurlans/kitchen/open/tl.json'))['L'] if l['id']=='nq1')
x=V[int((l['v']-.02)*r):int((l['e']+.06)*r)];y=np.interp(np.arange(int(len(x)/r*16000))*r/16000,np.arange(len(x)),x).astype(np.float32)
for s in W('base.en').transcribe(y,word_timestamps=True)[0]:print([(w.word,round(float(w.start),2),round(float(w.end),2)) for w in s.words])
e=np.sqrt(np.convolve(x**2,np.ones(240)/240,'same'));print('env/20ms',[(round(i/r,2),int(e[i]*1000)) for i in range(int(1.0*r),int(2.6*r),480)])
