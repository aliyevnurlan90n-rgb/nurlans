# in every shot: how does the tree band move against the frame, frame by frame
import subprocess,numpy as np,json
W,H=360,640;p=subprocess.run(['ffmpeg','-v','error','-i','Short_1_China_Lost_To_Sticks_FINAL_5.mp4','-vf',f'scale={W}:{H}','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
a=np.frombuffer(p,np.uint8).reshape(-1,H,W,3).astype(int)
g=(a[...,1]>a[...,0]+18)&(a[...,1]>a[...,2]+35)&(a[...,1]<135)  # dark green
prev=None
for i in range(1,len(a)):
    m=g[i]|g[i-1];n=m.sum()
    if n<1500:continue
    d=(np.abs(a[i]-a[i-1]).sum(-1)>36)&m;f=(np.abs(a[i]-a[i-1]).sum(-1)>36).mean()
    if f<.5 and d.sum()/n>.10:
        t=i/30
        if prev is None or t-prev>.1:print('\n%.2f'%t,end=' ')
        print(round(d.sum()/n,2),end=' ');prev=t
