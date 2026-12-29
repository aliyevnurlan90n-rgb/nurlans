cd "$(dirname "$0")"; N=${N:-1482}; for w in 0 1 2 3; do L=$(seq -s, $w 4 $((N-1))); node render.js out/f .66666667 $L > out/w$w.log 2>&1 & done; wait; ls out/f | wc -l
