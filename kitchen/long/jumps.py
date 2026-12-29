# finds sudden jumps between neighbouring frames that are not planned cuts
import json,sys,subprocess,numpy as np
a=int(sys.argv[1]);n=int(sys.argv[2]);W,H=160,90
r=subprocess.run(['ffmpeg','-nostdin','-v','error','-start_number',str(a),'-framerate','30','-i','frames3/f%05d.jpg','-frames:v',str(n),'-vf',f'scale={W}:{H},format=gray','-f','rawvideo','-'],capture_output=True).stdout
f=np.frombuffer(r,np.uint8).reshape(-1,H,W).astype(float);d=np.abs(np.diff(f,axis=0)).mean((1,2));cuts={round(s[1]*30)+k for s in json.load(open('shots.json')) for k in(-1,0,1)}
for i,x in enumerate(d):
    fr=a+i+1;lo=np.median(d[max(0,i-8):i+9])
    if fr not in cuts and x>3.2 and x>3*lo:print(fr,round(fr/30,2),round(x,1),'usual',round(lo,1))
print('checked',len(f))
