# P=.. bash first4.sh : sound + the two finished files of the first four minutes (after ren9.sh 2 3 and hook.sh)
cd "$(dirname $0)"; S=$P/snd
node ev9.js 0 2 3 4 5 6 7 8 9 10 11 12 13 > /dev/null & for p in 1 2 3; do ffmpeg -v error -y -threads 2 -i $P/fin/$p.mp4 -c:v libx264 -preset fast -crf 21 -tune animation -pix_fmt yuv420p $S/a_$p.mp4 & done; wait
$P/v/bin/python mix9.py || exit 1
D=$(for p in 1 2 3; do ffprobe -v error -select_streams v -show_entries stream=nb_frames -of csv=p=0 $S/a_$p.mp4; done | awk '{s+=$1}END{print s/30}')
for n in music nomusic; do (ffmpeg -v error -y -t $D -i $S/$n.wav -c:a pcm_s16le $S/a_$n.wav
I=$(ffmpeg -hide_banner -i $S/a_$n.wav -af ebur128 -f null - 2>&1 | grep "I:" | tail -1 | awk '{print $2}');G=$(python3 -c "print(-14.8-($I))")
ffmpeg -v error -y -i $S/a_$n.wav -af "volume=${G}dB,alimiter=limit=0.85:level=0" -c:a pcm_s16le $S/aL_$n.wav
ffmpeg -v error -y -f concat -safe 0 -i $S/a.txt -i $S/aL_$n.wav -c:v copy -c:a aac -b:a 192k -movflags +faststart $P/IRAN_first_4_min_$n.mp4
echo $n $D; ffmpeg -hide_banner -i $P/IRAN_first_4_min_$n.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2) & done; wait
