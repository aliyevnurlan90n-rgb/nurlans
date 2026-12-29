import soundfile as sf,numpy as np,json
from scipy.signal import resample_poly
from faster_whisper import WhisperModel
M=WhisperModel('small.en',device='cpu',compute_type='int8',cpu_threads=4);o={}
for n in('nar','b','c','d'):
    x,r=sf.read(f'el/{n}.wav');s,_=M.transcribe(resample_poly(x,1,3).astype('float32'),word_timestamps=True)
    W=[(w.word.strip(),round(float(w.start),2),round(float(w.end),2)) for g in s for w in g.words];o[n]=W
    print(n,round(len(x)/r,2),'peak',abs(x).max().round(2),' '.join(f'{a}@{b}' for a,b,c in W))
    e=np.array([np.sqrt(np.mean(x[i:i+480]**2)) for i in range(0,len(x)-480,480)]);q=e<.008;st=None;P=[]
    for i,z in enumerate(list(q)+[False]):
        if z and st is None:st=i
        if not z and st is not None:
            if i-st>=18:P.append((round(st/100,2),round(i/100,2)))
            st=None
    print(' gaps',P);print(' env',' '.join(str(int(1000*z)) for z in e[::10])) if n!='nar' else 0
json.dump(o,open('el/words.json','w'))
