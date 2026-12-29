import subprocess,numpy as np
d=subprocess.run('ffmpeg -v error -i out/balloon-escape.mp4 -vf scale=144:256,format=gray -f rawvideo -',shell=True,capture_output=True).stdout
a=np.frombuffer(d,np.uint8).reshape(-1,256,144).astype(float);k=np.abs(np.diff(a,axis=0)).mean((1,2))
r=[];
for i in np.where(k<.25)[0]:
    if r and i-r[-1][1]<4:r[-1][1]=int(i)
    else:r.append([int(i),int(i)])
print(len(a),[(x,y,round(x/30*1.06,1)) for x,y in r])
print('hook mean step',k[:92].mean().round(1),'tip',k[980:1051].mean().round(1))
