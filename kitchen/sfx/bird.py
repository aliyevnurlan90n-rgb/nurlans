import numpy as np,soundfile as sf,sys
from scipy.signal import butter,sosfilt
for p in('open','part2','rest'):
    r=[]
    for f in(f'v3_backup/{p}/fx.wav',f'{p}/fx.wav'):
        x,sr=sf.read(f);x=x.mean(1)[:sr*400];h=sosfilt(butter(4,[2500,8000],'band',fs=sr,output='sos'),x);n=sr//5;e=lambda y:np.sqrt((y[:len(y)//n*n].reshape(-1,n)**2).mean(1)+1e-12)
        r.append((np.median(e(h)),np.median(e(x))))
    print(p,'high band',round(r[1][0]/r[0][0],2),'x; relative to the whole sound',round(r[1][0]/r[1][1]/(r[0][0]/r[0][1]),2))
