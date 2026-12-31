# P=.. bash ren9.sh parts...   renders each part into $P/fin/<part>
cd "$(dirname $0)"; for p in "$@"; do OUT=$P/fin/$p N=${N:-4} node r9.js $p film > $P/fin_$p.log 2>&1; ffmpeg -v error -y -f concat -i $P/fin/$p/p.txt -c copy $P/fin/$p.mp4 && rm $P/fin/$p/p?.mp4; echo "$p $(tail -1 $P/fin_$p.log)" >> $P/fin.log; done
