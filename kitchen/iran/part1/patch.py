# re-render short windows and splice them into a finished film. python patch.py <film dir> <out.mp4> shot:from:to ...
import json,subprocess,sys,os
D,O,*W=sys.argv[1:];P=os.environ['P'];J=json.loads(subprocess.run(['node','info.js','1'],capture_output=True,text=True).stdout);R=[]
for i,w in enumerate(W):
    k,a,b=w.split(':');a,b=[round((J['AT'][k]+float(v))*30) for v in(a,b)];d=f'{P}/seg{i}';R.append((a,b,d))
Q=[subprocess.Popen(['node','r.js','1','seg',str(a/30),str(b/30)],env={**os.environ,'OUT':d,'N':'1'}) for a,b,d in R]
for q in Q:assert q.wait()==0
open(f'{P}/all.txt','w').write(''.join(f"file '{D}/p{i}.mp4'\n" for i in range(4)))
I=['-f','concat','-safe','0','-i',f'{P}/all.txt'];[I.extend(['-i',d+'/p0.mp4']) for a,b,d in R]
n=len(R);F=f'[0:v]split={n+1}'+''.join(f'[s{i}]' for i in range(n+1))+';';L='';p=0
for i in range(n+1):
    e=R[i][0] if i<n else 10**7
    F+=f'[s{i}]trim=start_frame={p}:end_frame={e},setpts=PTS-STARTPTS[t{i}];';L+=f'[t{i}]'
    if i<n:F+=f'[{i+1}:v]setpts=PTS-STARTPTS[u{i}];';L+=f'[u{i}]';p=R[i][1]
subprocess.run(['ffmpeg','-nostdin','-v','error','-y',*I,'-filter_complex',F+L+f'concat=n={2*n+1}:v=1[v]','-map','[v]','-r','30','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p',O],check=True)
