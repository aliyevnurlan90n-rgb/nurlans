# final picture: kept parts come from the finished pieces of version 6, changed parts from the new renders; one encode only
import subprocess,os,sys
from concurrent.futures import ThreadPoolExecutor
P='/tmp/claude-0/s/548149178568/scratchpad/';K='/home/user/nurlans/kitchen/';W={'open':819,'part2':1325,'rest':7017};N={'open':3273,'part2':5299,'rest':28068};OFF={'open':0,'part2':3273,'rest':8572}
new=[(d,int(a),int(b)) for d,a,b in(l.split() for l in open(P+'r7/list.txt'))]
def cnt(f):return int(subprocess.check_output(['ffprobe','-v','error','-count_packets','-select_streams','v','-show_entries','stream=nb_read_packets','-of','csv=p=0',f]).decode().strip().strip(','))
for d,a,b in new:assert cnt(f'{P}r7/{d}_{a}.mp4')==b-a,(d,a,b)
S=[]   # (global start, global end, file, first frame in file)
for d in W:
    at=0;R=sorted((a,b) for q,a,b in new if q==d)
    def keep(x,y):
        while x<y:
            s=min(3,x//W[d]);e=y if s==3 else min(y,(s+1)*W[d]);S.append((OFF[d]+x,OFF[d]+e,f'{K}{d}/p{s}.mp4',x-s*W[d]));x=e
    for a,b in R:keep(at,a);S.append((OFF[d]+a,OFF[d]+b,f'{P}r7/{d}_{a}.mp4',0));at=b
    keep(at,N[d])
# second layer: scenes with flags
N9=[(OFF[d]+int(a),OFF[d]+int(b),f'{P}r9/{d}_{a}.mp4') for d,a,b in(l.split() for l in open(P+'r9/list.txt'))]
for A,B,f in N9:
    assert cnt(f)==B-A,(f,cnt(f),B-A);o=[]
    for x,y,g,k in S:
        if x<min(y,A):o.append((x,min(y,A),g,k))
        if y>max(x,B):o.append((max(x,B),y,g,k+max(x,B)-x))
    S=sorted(o+[(A,B,f,0)])
T=36640;assert S[0][0]==0 and S[-1][1]==T and all(x[1]==y[0] for x,y in zip(S,S[1:]))
G=16;c=[round(T*i/G/60)*60 for i in range(G)]+[T];os.makedirs(P+'e9',exist_ok=True)
def go(i):
    a,b=c[i],c[i+1];q=[(max(x,a),min(y,b),f,k+max(x,a)-x) for x,y,f,k in S if x<b and y>a];A=[];g=''
    for j,(x,y,f,k) in enumerate(q):A+=['-ss',f'{max(0,(k-.5)/30):.5f}','-i',f];g+=f'[{j}:v]trim=end_frame={y-x},setpts=N/30/TB,format=yuv420p,setsar=1[m{j}];'
    g+=''.join(f'[m{j}]' for j in range(len(q)))+f'concat=n={len(q)}:v=1:a=0[z]';o=f'{P}e9/{i:02d}.mp4'
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y',*A,'-filter_complex',g,'-map','[z]','-r','30','-c:v','libx264','-preset','veryfast','-crf','20','-maxrate','5M','-bufsize','10M','-pix_fmt','yuv420p','-threads','1','-g','60',o],check=True)
    assert cnt(o)==b-a,(i,cnt(o),b-a);return i
print(list(ThreadPoolExecutor(4).map(go,[i for i in range(G) if any(A<c[i+1] and B>c[i] for A,B,_ in N9)])));open(P+'e9/l.txt','w').write(''.join(f'file {P}e9/{i:02d}.mp4\n' for i in range(G)));print('JOINOK')
