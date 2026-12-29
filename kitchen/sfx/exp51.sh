# exports the film twice: temporary voices + captions for sentences that have no voice yet, and effects only (clean picture)
set -e; . /home/user/nurlans/kitchen/sfx/env.sh; cd /home/user/nurlans/kitchen/rest; bash join.sh
mkdir -p $P/enc
python3 - <<'P'
import json,subprocess
B='/home/user/nurlans/kitchen/';E='/tmp/claude-0/s/548149178568/scratchpad/enc/'
n=lambda f:int(subprocess.check_output(['ffprobe','-v','error','-count_packets','-select_streams','v','-show_entries','stream=nb_read_packets','-of','csv=p=0',f]).decode().strip().strip(','))
def cap(x):
    out=[];w=x.split();L=[''];
    for q in w:
        if len(L[-1])+len(q)>72:L.append('')
        L[-1]=(L[-1]+' '+q).strip()
    return L
new=[]
for a,b,x in json.load(open('/tmp/claude-0/s/548149178568/scratchpad/new5.json')):
    L=cap(x);tot=sum(map(len,L));t=a
    for l in L:d=(b-a)*len(l)/tot;new.append((t,t+d,l));t+=d
H="""[Script Info]
PlayResX: 1920
PlayResY: 1080
[V4+ Styles]
Format: Name,Fontname,Fontsize,PrimaryColour,OutlineColour,BackColour,Bold,BorderStyle,Outline,Shadow,Alignment,MarginL,MarginR,MarginV
Style: C,DejaVu Sans,34,&H00FFFFFF,&H60000000,&H60000000,1,3,8,0,2,60,60,12
[Events]
Format: Layer,Start,End,Style,Text
"""
f=lambda t:'%d:%02d:%05.2f'%(t//3600,t%3600//60,t%60)
o=0;i=10;jobs=[];va=[];vb=[]
for d in('open','part2','rest'):
    for j in range(4):
        s=f'{B}{d}/p{j}.mp4';D=n(s)/30;ev=[(max(0,a-o),min(D,b-o),l) for a,b,l in new if a<o+D and b>o]
        jobs.append(f'{s} {E}{i}.mp4 null');va.append(f"file {E}{i}.mp4")
        if ev:
            open(f'{E}{i}.ass','w').write(H+''.join(f'Dialogue: 0,{f(a)},{f(b)},C,{l}\n' for a,b,l in ev));jobs.append(f'{s} {E}{i}c.mp4 ass={E}{i}.ass');vb.append(f"file {E}{i}c.mp4")
        else:vb.append(f"file {E}{i}.mp4")
        o+=D;i+=1
open(E+'jobs','w').write('\n'.join(jobs)+'\n');open(E+'va.txt','w').write('\n'.join(va)+'\n');open(E+'vb.txt','w').write('\n'.join(vb)+'\n');print('film',o)
P
xargs -P4 -L1 sh -c 'ffmpeg -nostdin -v error -y -i "$0" -an -vf "$2" -c:v libx264 -preset veryfast -crf 21 -maxrate 5M -bufsize 10M -pix_fmt yuv420p -threads 1 -g 60 "$1"' < <(grep -E '/(10|12|14)c?.mp4' $P/enc/jobs)
for k in "final with_voices vb" "fx effects_only va"; do set -- $k; ffmpeg -nostdin -v error -y -f concat -safe 0 -i $P/enc/$3.txt -i out/$1.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart -shortest out/Somebodys_at_the_Door_v5_1_$2.mp4; done; ls -la out/*v5_1*
