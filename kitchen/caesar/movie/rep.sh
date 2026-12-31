#!/bin/bash
# renders again only the quarters of a scene that hold the given seconds: P=.. rep.sh 08 12.5 29.7
cd "$(dirname "$0")"; s=$1; shift; D=$(node -e "eval(require('fs').readFileSync('tl/$s.js','utf8').replace('var TL','TL'));console.log(TL.dur)" 2>/dev/null)
for i in $(python3 -c "
import sys,math
F=round($D*30);w=math.ceil(F/4);print(*sorted({int(round(float(a)*30)//w) for a in sys.argv[1:]}))" $@); do
read a b n < <(python3 -c "
import math
F=round($D*30);w=math.ceil(F/4);a=$i*w;b=min(F,a+w);print(a/30,b/30,b-a)")
OUT=$P/rn/tmp N=4 node r.js $s seg $a $b >/dev/null; ffmpeg -v error -y -f concat -safe 0 -i $P/rn/tmp/p.txt -c copy $P/rn/$s/p$i.mp4; echo "$s part $i $(ffprobe -v error -select_streams v -show_entries stream=nb_frames -of csv=p=0 $P/rn/$s/p$i.mp4) of $n"; done
ffmpeg -v error -y -f concat -safe 0 -i $P/rn/$s/p.txt -c copy $P/fin/$s.mp4; ffprobe -v error -select_streams v -show_entries stream=nb_frames -of csv=p=0 $P/fin/$s.mp4
