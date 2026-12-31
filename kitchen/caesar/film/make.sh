# P=.. bash make.sh <part> <name> [novideo] : renders, mixes, joins -> $P/<name>_music.mp4 and _no_music.mp4
cd "$(dirname $0)"; p=$1; n=$2; S=$P/snd
if [ "$3" != novideo ]; then OUT=$P/fin/c$p N=${N:-4} node r.js $p film > $P/fin_c$p.log 2>&1; tail -1 $P/fin_c$p.log; ffmpeg -v error -y -f concat -i $P/fin/c$p/p.txt -c copy $P/fin/c$p.mp4; ffmpeg -v error -y -i $P/fin/c$p.mp4 -c:v libx264 -preset fast -crf 19 -tune animation -pix_fmt yuv420p $S/c$p.mp4; fi
$P/v/bin/python mix.py $p || exit 1
for m in music nomusic; do G=$(ffmpeg -hide_banner -i $S/caes_${p}_$m.wav -af ebur128 -f null - 2>&1 | grep "I:" | tail -1 | awk '{print -14.8-$2}')
ffmpeg -v error -y -i $S/c$p.mp4 -i $S/caes_${p}_$m.wav -af "volume=${G}dB,aresample=192000,alimiter=limit=0.7:level=0:attack=2,aresample=48000" -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart $P/${n}_$m.mp4
echo $m $(ffmpeg -hide_banner -i $P/${n}_$m.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -E "Duration|I:|Peak:" | tail -3); done
