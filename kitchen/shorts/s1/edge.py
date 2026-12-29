import subprocess,sys,numpy as np
W,H=270,480;p=subprocess.run(['ffmpeg','-v','error','-i',sys.argv[1],'-vf',f'scale={W}:{H}:flags=area,format=gray','-f','rawvideo','-'],capture_output=True).stdout
a=np.frombuffer(p,np.uint8).reshape(-1,H,W)
for n,e in(('left',a[:,:,0]),('right',a[:,:,-1]),('top',a[:,0]),('bottom',a[:,-1])):
    b=np.where((e<25).mean(1)>.15)[0];print(n,'dark-edge frames:',len(b),(b[:3]/30).round(2),(b[-3:]/30).round(2))
