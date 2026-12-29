import soundfile as sf
from scipy.signal import resample_poly
from faster_whisper import WhisperModel
x,r=sf.read('out/mix.wav');x=resample_poly(x.mean(1),1,3).astype('float32')
s,_=WhisperModel('small.en',device='cpu',compute_type='int8',cpu_threads=2).transcribe(x,word_timestamps=True)
print(' '.join(f"{w.word.strip()}@{w.start*1.06:.1f}" for g in s for w in g.words))
