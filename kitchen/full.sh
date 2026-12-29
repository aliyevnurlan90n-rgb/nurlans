cd /home/user/nurlans/kitchen; N=${N:-1402}; for w in 0 1 2 3; do node render.js out/f .66666667 $(seq -s, $w 4 $((N-1))) > out/w$w.log 2>&1 & done; wait; ls out/f/*.jpg | wc -l; cat out/w?.log
