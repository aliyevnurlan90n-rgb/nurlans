# finds single-frame glitches: a frame unlike both neighbours while the neighbours match
import subprocess,sys,numpy as np
for f in sys.argv[1:]:
    p=subprocess.run(['ffmpeg','-nostdin','-v','error','-i',f,'-vf','scale=96:54','-pix_fmt','gray','-f','rawvideo','-'],stdout=subprocess.PIPE).stdout
    a=np.frombuffer(p,np.uint8).reshape(-1,54,96).astype(float);d1=np.abs(a[1:]-a[:-1]).mean((1,2));d2=np.abs(a[2:]-a[:-2]).mean((1,2))
    g=[i+1 for i in range(len(d2)) if min(d1[i],d1[i+1])>5 and d2[i]<.45*min(d1[i],d1[i+1])];print(f,len(a),'glitch',[(round(i/30,2)) for i in g][:12],'dark',[round(i/30,2) for i in np.where(a.mean((1,2))<6)[0]][:4],'frozen>1s',sum(1 for i in range(0,len(d1)-30,30) if d1[i:i+30].max()<.02))
