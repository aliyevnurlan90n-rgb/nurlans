# joins the whole film; sound is joined as wav first so nothing drifts
set -e; cd /home/user/nurlans/kitchen/rest; mkdir -p out
printf "file /home/user/nurlans/kitchen/part2/part1_so_far.mp4\n" > out/v.txt
(for d in open part2 rest;do for i in 0 1 2 3;do echo "file /home/user/nurlans/kitchen/$d/p$i.mp4";done;done) > out/v.txt
python3 - <<'P'
import subprocess,json
d=lambda f:float(subprocess.check_output(['ffprobe','-v','error','-count_packets','-select_streams','v','-show_entries','stream=nb_read_packets','-of','csv=p=0',f]).decode().strip().strip(','))/30
B='/home/user/nurlans/kitchen/'
for k in('final','fx'):
    a=[];f=''
    for i,x in enumerate(('open','part2','rest')):
        D=sum(d(f'{B}{x}/p{j}.mp4') for j in range(4));a+=['-i',f'{B}{x}/{k}.wav'];f+=f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,apad,atrim=0:{D:.5f},asetpts=PTS-STARTPTS[a{i}];';print(k,x,round(D,3))
    subprocess.run(['ffmpeg','-v','error','-y',*a,'-filter_complex',f+'[a0][a1][a2]concat=n=3:v=0:a=1[o]','-map','[o]',f'out/{k}.wav'],check=True)
P
