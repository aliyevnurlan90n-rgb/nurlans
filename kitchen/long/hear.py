import re,sys;import soundfile as sf;from faster_whisper import WhisperModel;from script import LINES
s,_=WhisperModel('base.en',compute_type='int8',cpu_threads=2).transcribe(sf.read(sys.argv[1],dtype="float32")[0],beam_size=1);h=' '.join(x.text for x in s);n=lambda t:re.sub(r"[^a-z' ]",' ',t.lower()).split()
import difflib;a=n(' '.join(l[2] for l in LINES));b=n(h);m=difflib.SequenceMatcher(None,a,b,autojunk=False);print('words heard',round(m.ratio()*100,1));[print(a[i:j],'->',b[k:l]) for t,i,j,k,l in m.get_opcodes() if t!='equal' and j-i+l-k>3]
