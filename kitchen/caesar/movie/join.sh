#!/bin/bash
# all parts + sound -> $P/out/Caesar_full_music.mp4 and _nomusic.mp4  (kept under the 400 MB upload limit)
set -e; mkdir -p $P/out; cd $P/fin; (for s in hook 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18; do echo "file $P/fin/$s.mp4"; done) > $P/out/list.txt
ffmpeg -v error -y -f concat -safe 0 -i $P/out/list.txt -vf "tpad=stop_mode=add:stop_duration=1.2:color=black" -r 30 -c:v libx264 -preset medium -tune animation -b:v 2100k -maxrate 9M -bufsize 18M -pix_fmt yuv420p $P/out/v.mp4
for k in music nomusic; do ffmpeg -v error -y -i $P/out/v.mp4 -i $P/snd/film_$k.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart $P/out/Caesar_full_$k.mp4; done
ls -la $P/out; ffprobe -v error -show_entries stream=codec_type,width,height,r_frame_rate,duration -of csv $P/out/Caesar_full_music.mp4
