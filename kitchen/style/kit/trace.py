# picture -> flat cartoon shapes + ink lines (svg). python trace.py in.jpg out_prefix [tones]
import sys,cv2,numpy as np,vtracer
f,o=sys.argv[1:3];n=int(sys.argv[3]) if len(sys.argv)>3 else 4
x=cv2.imread(f);h=900/x.shape[0];x=cv2.resize(x,None,fx=h,fy=h,interpolation=cv2.INTER_AREA)
g=cv2.cvtColor(x,cv2.COLOR_BGR2GRAY);g=cv2.createCLAHE(2.0,(4,4)).apply(g);b=g
for _ in range(7):b=cv2.bilateralFilter(b,11,28,11)
q=np.quantile(b,np.linspace(0,1,n+1)[1:-1]);lv=np.digitize(b,q).astype(np.uint8);lv=cv2.medianBlur(lv,15);T=np.linspace(95,235,n).astype(np.uint8)[lv]
f1=cv2.GaussianBlur(b.astype(np.float32),(0,0),2.2);f2=cv2.GaussianBlur(b.astype(np.float32),(0,0),3.8);d=(f1-f2)/(f2+25);L=(d<np.quantile(d,.045)).astype(np.uint8)
k,lab,st,_=cv2.connectedComponentsWithStats(L);L=np.isin(lab,[i for i in range(1,k) if st[i,4]>220]).astype(np.uint8)
y=T.copy();y[L>0]=20;cv2.imwrite(o+'.png',np.hstack([g,T,np.where(L>0,20,255).astype(np.uint8),y]));cv2.imwrite(o+'_ink.png',np.where(L>0,0,255).astype(np.uint8))
vtracer.Config(clustering='binary',mode='spline',filter_speckle=8,corner_threshold=70,path_precision=1).convert_file(o+'_ink.png',o+'.svg')
import os;print(o,x.shape,os.path.getsize(o+'.svg'))
