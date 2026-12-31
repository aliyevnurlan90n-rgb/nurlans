# P=.. bash sh9.sh <part> <cols> times..  -> $P/s9_$p.jpg
p=$1;n=$2;shift 2;OUT=$P/st9_$p node "$(dirname $0)/r9.js" $p stills "$@";montage $P/st9_$p/*.jpg -resize ${SZ:-640}x -tile ${n}x -geometry +3+3 -quality 84 $P/s9_$p.jpg
