cd /home/user/nurlans/kitchen && N=1455 bash full.sh && bash join.sh; S=/tmp/claude-0/s/548149178568/scratchpad
$S/v/bin/python $S/cuts.py out/v.mp4 & $S/v/bin/python hear.py &
for p in 0 1 2; do ffmpeg -v error -y -ss $(python3 -c "print($p*16.2)") -i kitchen-FINAL-with-voice.mp4 -t 16.2 -vf "fps=2.56,scale=240:-1,tile=10x4" -frames:v 1 $S/kg$p.png & done
for f in kitchen-FINAL*.mp4; do ffmpeg -hide_banner -i $f -af ebur128 -f null - 2>&1 | grep "    I:" | tail -1 & done; wait
