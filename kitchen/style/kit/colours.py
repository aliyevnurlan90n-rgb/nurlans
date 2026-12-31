# colours, darkness and line weight of the two films against ours: python col.py film -> numbers
import subprocess,sys,numpy as np,cv2
for f in sys.argv[1:]:
    p=subprocess.run(['ffmpeg','-v','error','-i',f,'-vf','fps=1/4,scale=320:180','-vsync','0','-f','rawvideo','-pix_fmt','bgr24','-'],capture_output=True).stdout
    X=np.frombuffer(p,np.uint8).reshape(-1,180,320,3);X=X[::max(1,len(X)//500)];w=np.array([(x>235).all(2).mean() for x in X]);sc=X[w<.35];S=[];V=[];BT=[];E=[]
    for x in sc:
        h=cv2.cvtColor(x,cv2.COLOR_BGR2HSV);S.append(h[...,1].mean()/2.55);V.append(h[...,2].mean()/2.55);g=cv2.cvtColor(x,cv2.COLOR_BGR2GRAY);E.append((cv2.Canny(g,60,140)>0).mean()*100);BT.append(((h[...,1]>150)&(h[...,2]>150)).mean()*100)
    print(f.split('/')[-1],'frames',len(X),'white pictures %.0f%%'%((w>=.35).mean()*100),'saturation %.0f'%np.mean(S),'brightness %.0f'%np.mean(V),'bright strong colour area %.0f%%'%np.mean(BT),'detail(edges) %.1f%%'%np.mean(E))
