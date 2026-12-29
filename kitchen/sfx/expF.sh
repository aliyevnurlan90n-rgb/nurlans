# exports the whole film (clean picture) with all voices and with effects only; "bash exp6.sh open|part2|rest" encodes one part early, no argument = finish
. /home/user/nurlans/kitchen/sfx/env.sh; cd /home/user/nurlans/kitchen/rest; mkdir -p $P/enc
if [ -n "$1" ];then case $1 in open)o=10;;part2)o=14;;rest)o=18;;esac
for j in 0 1 2 3;do echo ../$1/p$j.mp4 $P/enc/$((o+j)).mp4;done | xargs -P${2:-4} -L1 sh -c 'ffmpeg -nostdin -v error -y -i "$0" -an -c:v libx264 -preset veryfast -crf 21 -maxrate 5M -bufsize 10M -pix_fmt yuv420p -threads 1 -g 60 "$1"';exit;fi
set -e; bash $P/joinF.sh; for i in $(seq 10 21);do echo "file $P/enc/$i.mp4";done > $P/enc/va.txt
for k in "final all_voices" "fx effects_only";do set -- $k; ffmpeg -nostdin -v error -y -f concat -safe 0 -i $P/enc/va.txt -i out/$1.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart -shortest out/Somebodys_at_the_Door_FINAL_$2.mp4 & done; wait; ls -la out/*FINAL*
