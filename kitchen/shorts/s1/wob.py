import numpy as np,subprocess,glob,sys
n=['hook','question','sticks','idea','n10','water','build','hightide','lowtide','captain','ohno','attack']
f=sorted(glob.glob('st/*.jpg'))[:24]
def g(p):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-vf','scale=540:960','-f','rawvideo','-pix_fmt','gray','-'],capture_output=True).stdout,np.uint8).reshape(960,540).astype(int)
for i,k in enumerate(n):
    a,b=g(f[2*i]),g(f[2*i+1]);d=np.abs(a-b)>30;r=[int(d[y:y+80].mean()*1000) for y in range(0,960,80)];print(k.ljust(9),r)
