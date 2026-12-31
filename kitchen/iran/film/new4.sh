# P=.. bash new4.sh : new opening (parts 20-23) with and without music
cd "$(dirname $0)"; S=$P/snd; node ev9.js 20 21 22 23; $P/v/bin/python mix20.py || exit 1
rm -f $S/v4.txt; for p in 20 21 22 23; do (ffmpeg -v error -y -threads 2 -i $P/fin/$p.mp4 -c:v libx264 -preset fast -crf 21 -tune animation -pix_fmt yuv420p $S/v4_$p.mp4) & echo "file '$S/v4_$p.mp4'" >> $S/v4.txt; done; wait
for n in music nomusic; do (G=$(ffmpeg -hide_banner -i $S/v4_$n.wav -af ebur128 -f null - 2>&1 | grep "I:" | tail -1 | awk '{print -14.8-$2}')
ffmpeg -v error -y -i $S/v4_$n.wav -af "volume=${G}dB,aresample=192000,alimiter=limit=0.7:level=0:attack=2,aresample=48000" -c:a pcm_s16le $S/v4L_$n.wav
ffmpeg -v error -y -f concat -safe 0 -i $S/v4.txt -i $S/v4L_$n.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart $P/NEW_first_4_min_$n.mp4
echo $n $(ffmpeg -hide_banner -i $P/NEW_first_4_min_$n.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -E "Duration|I:|Peak:" | tail -3)) & done; wait
