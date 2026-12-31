# find single moves inside one shot: still >=8 frames, then a burst of 3-14 frames that is not a cut, then still >=8
import subprocess,sys,numpy as np,cv2
f,a,n,o=sys.argv[1],float(sys.argv[2]),float(sys.argv[3]),sys.argv[4]
p=subprocess.run(['ffmpeg','-v','error','-ss',str(a),'-t',str(n),'-i',f,'-vf','scale=320:180','-f','rawvideo','-pix_fmt','bgr24','-'],capture_output=True).stdout
X=np.frombuffer(p,np.uint8).reshape(-1,180,320,3);G=X.astype(np.int16).mean(3)
D=np.array([0]+[(np.abs(G[i]-G[i-1])>22).mean()*100 for i in range(1,len(G))]);mv=D>.35
R=[];i=0
while i<len(mv):
    if mv[i]:
        j=i
        while j<len(mv) and mv[j:j+3].any():j+=1
        if 2<=j-i<=16 and D[i:j].max()<30 and i>8 and not mv[i-8:i].any() and not mv[j:j+8].any():R.append((i,j,D[i:j].max()))
        i=j
    else:i+=1
print(o,'frames',len(X),'single moves',len(R),'length median',np.median([b-a for a,b,_ in R]) if R else 0,'lengths',[b-a for a,b,_ in R])
R=sorted(R,key=lambda r:-r[2]);R=[R[k] for k in np.linspace(0,len(R)*.6,min(7,len(R))).astype(int)]
rows=[np.hstack([X[min(len(X)-1,i-1+k)] for k in range(8)]) for i,j,_ in R]
cv2.imwrite(o,np.vstack(rows))
