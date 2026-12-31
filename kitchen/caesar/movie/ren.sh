#!/bin/bash
# renders all scenes one after another: P=.. ren.sh 02 03 ...   (hook = the opening)
cd "$(dirname "$0")"; mkdir -p $P/fin
for s in "$@"; do if [ $s = hook ]; then (cd ../hook; OUT=$P/rn/hook N=4 node r.js x film); else OUT=$P/rn/$s N=4 node r.js $s film; fi
ffmpeg -v error -y -f concat -safe 0 -i $P/rn/$s/p.txt -c copy $P/fin/$s.mp4 && echo "$s done $(date +%H:%M)"; done
