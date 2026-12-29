# list the pauses inside a recording: python gaps.py id id
import sys,numpy as np,soundfile as sf
for i in sys.argv[1:]:
    a,r=sf.read(f'vo/{i}.wav');e=np.sqrt(np.convolve(a*a,np.ones(480)/480,'same'));q=e<.006;o=[];s=None
    for k in range(0,len(a),120):
        if q[k] and s is None:s=k
        if not q[k] and s is not None:
            if (k-s)/r>.12:o.append((round(s/r,2),round(k/r,2)))
            s=None
    print(i,round(len(a)/r,2),o)
