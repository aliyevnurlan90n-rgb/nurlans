# P=.. bash join9.sh  -> $P/IRAN_music.mp4 and $P/IRAN_nomusic.mp4
cd "$(dirname $0)"; node ev9.js 2 3 4 5 6 7 8 9 10 11 12 13 >/dev/null; $P/v/bin/python mix9.py || exit 1
rm -f $P/snd/v.txt; for p in $(seq 1 13); do echo "file '$P/fin/$p.mp4'" >> $P/snd/v.txt; done
ffmpeg -v error -y -f concat -safe 0 -i $P/snd/v.txt -c copy $P/snd/master.mp4
for n in music nomusic; do (I=$(ffmpeg -hide_banner -i $P/snd/$n.wav -af ebur128 -f null - 2>&1 | grep "I:" | tail -1 | grep -oE "[-0-9.]+" | head -1)
G=$(python3 -c "print(-14.8-($I))"); ffmpeg -v error -y -i $P/snd/$n.wav -af "volume=${G}dB,alimiter=limit=0.8:level=0" -c:a pcm_s16le $P/snd/$n.L.wav; ffmpeg -hide_banner -i $P/snd/$n.L.wav -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2) & done; wait
