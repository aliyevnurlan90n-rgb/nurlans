# bash still.sh name cols times...   (contact sheet)
cd /home/user/nurlans/kitchen; S=/tmp/claude-0/s/548149178568/scratchpad; P=$S/$1; C=$2; shift 2; rm -rf $P; i=0; declare -A L
for t in "$@"; do f=$(python3 -c "print(round($t*30))"); L[$((i%4))]+="$f,"; i=$((i+1)); done
for j in 0 1 2 3; do [ -n "${L[$j]}" ] && timeout 100 node render.js $P ${SC:-.4} ${L[$j]%,} 2>&1 | grep -v " ms$" & done; wait
ffmpeg -v error -y -pattern_type glob -i "$P/*.jpg" -vf tile=${C}x$(( (i+C-1)/C )) -frames:v 1 $P.png; ls $P | wc -l
