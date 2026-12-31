# the new opening (part 0): voices + timeline.  python mk0.py <model folder> <voice folder>
import sys,os,json,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
H=os.path.dirname(os.path.abspath(__file__));D,O=sys.argv[1:3];K=Kokoro(D+'/k.onnx',D+'/voices.bin')
V=dict(N='am_michael',TR='am_santa',AV='am_puck',G='am_fenrir',LJ='am_onyx',SH='am_eric')
L=[('h1','TR','Who gave Iran a nuclear PLANT?!',1.05),('h2','AV','...We did, sir.',.95),('h3','TR','WHAT?!',.9),('h4','G','...There was a ribbon.',.92),
('h5','N','In 1967, America gave Iran a nuclear reactor.',1.12),('h6','LJ','SURPRISE!',.9),('h7','SH','Is it dangerous?',1.0),('h8','LJ','It has a BOW!',.95),
('h9','TR','We gave them a CAKE?!',1.05),('h10','G','...It was chocolate.',.92),('h11','TR','...Do we have the receipt?',.92),
('q1','N','America and Iran used to be best friends.',1.1),('q2','N','So how did they become enemies?',1.08),('q3','N','Let\'s rewind.',1.0)]
OLD=float(sys.argv[3])
PT=f"+.28 @slam +.3 h1 +.25 @shoes +.75 h2 +.35 h3 +.45 @away +1.1 h4 +.6 @fly +.2 h5 +.55 @y67 +.85 @drop h6 +.4 h7 +.15 h8 +.55 @old1 +{OLD} @back +.15 h9 +.3 h10 +.7 h11 +.45 @hide +2.2 @best +.2 q1 +.35 @tear q2 +.35 @rew q3 +3.1".split()
D_={i:(s,x,p) for i,s,x,p in L};t=0;M={};LL=[];MO={};prev=0
for q in PT:
    if q[0]=='+':t+=float(q[1:]);prev=0;continue
    if q[0]=='@':M[q[1:]]=round(t,3);continue
    s,x,sp=D_[q];y,r=K.create(x.replace('...','').capitalize() if x.isupper() or x[:3]=='...' else x.replace('PLANT','plant').replace('CAKE','cake').replace('BOW','bow'),voice=V[s],speed=sp,lang='en-us');e=np.abs(y);z=np.where(e>.02*e.max())[0];y=y[max(0,z[0]-int(.02*r)):z[-1]+int(.07*r)];sf.write(f'{O}/{q}.wav',y,r);d=len(y)/r
    if prev:t+=.22
    LL.append(dict(id=q,s=s,x=x,a=round(t,3),b=round(t+d,3)));M[q]=round(t,3);t+=d;prev=1
    h=r/12;e=np.array([np.sqrt((y[int(j*h):int((j+1)*h)]**2).mean()+1e-12) for j in range(int(np.ceil(len(y)/h)))]);e/=np.percentile(e,92);MO[q]=''.join('0' if u<.16 else '1' if u<.45 else '2' if u<.82 else '3' for u in e)
M['end']=round(t,3);open(H+'/tl0.js','w').write('window.PART=.5;const TL='+json.dumps(dict(L=LL,M=M,dur=M['end']))+';window.MO='+json.dumps(MO)+';');print(M)
