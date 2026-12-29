# puts the re-rendered ranges into the finished pieces (exact frames); keeps p<i>_0.mp4 as the untouched piece
import subprocess,os,sys
from concurrent.futures import ThreadPoolExecutor
P='/tmp/claude-0/s/548149178568/scratchpad/';W={'open':819,'part2':1325,'rest':7017};J={}
for l in open(P+'patch.txt'):
    d,a,b,s=l.split();J.setdefault((d,int(s)),[]).append((int(a),int(b)))
def go(k):
    d,s=k;f=f'/home/user/nurlans/kitchen/{d}/p{s}.mp4';o=f.replace('.mp4','_0.mp4')
    if not os.path.exists(o):os.rename(f,o)
    L=int(subprocess.check_output(['ffprobe','-v','error','-count_packets','-select_streams','v','-show_entries','stream=nb_read_packets','-of','csv=p=0',o]).decode().strip().strip(','))
    a=['-i',o];g='';c='';at=0;m=0;R=[(x-W[d]*s,y-W[d]*s,x) for x,y in sorted(J[k])];cut=[]
    for i,(x,y,f0) in enumerate(R):
        a+=['-i',f'{P}pt/{d}_{f0}.mp4']
        if x>at:cut.append((at,x))
        cut.append(i+1);at=y
    if at<L:cut.append((at,L))
    q=[z for z in cut if isinstance(z,tuple)];g=f'[0:v]split={len(q)}'+''.join(f'[s{i}]' for i in range(len(q)))+';'
    for z in cut:
        if isinstance(z,tuple):g+=f'[s{q.index(z)}]trim=start_frame={z[0]}:end_frame={z[1]},setpts=PTS-STARTPTS,format=yuv420p,setsar=1[m{m}];'
        else:g+=f'[{z}:v]setpts=PTS-STARTPTS,format=yuv420p,setsar=1[m{m}];'
        c+=f'[m{m}]';m+=1
    g+=f'{c}concat=n={m}:v=1:a=0[z]'
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y',*a,'-filter_complex',g,'-map','[z]','-r','30','-c:v','libx264','-preset','veryfast','-crf','14','-pix_fmt','yuv420p',f],check=True)
    n=lambda z:subprocess.check_output(['ffprobe','-v','error','-count_packets','-select_streams','v','-show_entries','stream=nb_read_packets','-of','csv=p=0',z]).decode().strip()
    print(d,s,n(o),n(f),flush=True)
list(ThreadPoolExecutor(4).map(go,J))
