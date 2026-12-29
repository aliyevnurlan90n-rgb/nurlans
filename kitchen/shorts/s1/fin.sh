cd /home/user/nurlans/kitchen/shorts/s1; . ../../sfx/env.sh; node r.js film; O=Short_1_China_Lost_To_Sticks_FINAL_5.mp4
ffmpeg -v error -y -f concat -i p.txt -i mix.wav -c:v libx264 -preset medium -crf 19 -maxrate 10M -bufsize 20M -pix_fmt yuv420p -g 60 -c:a aac -b:a 256k -shortest -movflags +faststart $O; rm -f p?.mp4
ffprobe -v error -show_entries stream=nb_frames,duration -of csv=p=0 $O
$P/v/bin/python edge.py $O & (ffmpeg -hide_banner -i $O -vn -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2)&
(ffmpeg -hide_banner -i $O -vn -af silencedetect=n=-45dB:d=.35 -f null - 2>&1 | grep silence_end)&
(ffmpeg -v error -y -i $O -vf "trim=start=35.5,setpts=PTS-STARTPTS,fps=2,scale=200:-1,tile=10x2" -frames:v 1 sh.png)&
($P/v/bin/python - <<'X' 2>&1 | grep -v warning
import numpy as np,soundfile as sf
from faster_whisper import WhisperModel as W
x,r=sf.read('mix.wav');x=x.mean(1)[::3].astype(np.float32)
print(' '.join(s.text for s in W('base.en').transcribe(x)[0]))
X
)& wait
