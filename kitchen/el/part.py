import soundfile as sf,numpy as np;from scipy.signal import resample_poly;from faster_whisper import WhisperModel
M=WhisperModel('small.en',device='cpu',compute_type='int8',cpu_threads=4)
for n,a,b in(('b',1.85,2.7),('b',1.85,3.0),('b',2.6,3.3),('b',2.6,4.1),('b',3.1,4.1),('b',0,1.7)):
    x,r=sf.read(f'el/{n}.wav');y=np.concatenate([np.zeros(24000),x[int(a*r):int(b*r)],np.zeros(24000)]);s,_=M.transcribe(resample_poly(y,1,3).astype('float32'));print(n,a,b,[g.text for g in s])
