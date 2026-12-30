# vlib/tail.sh <short> <out.mp4> : redraw only the profile ending, keep the rest of the last render
export OUT=$P/film_$1; K=$(python3 -c "import json,math;print(math.ceil(json.load(open('$1/t.json'))['M']['cta']*30-1e-6))"); node vlib/r.js $1 tail $K; cd $OUT
ffmpeg -v error -y -f concat -i v.txt -i tail.mp4 -i $P/$1_mix.wav -filter_complex "[0:v]trim=end_frame=$K,setpts=PTS-STARTPTS[a];[1:v]setpts=PTS-STARTPTS[b];[a][b]concat=n=2:v=1[v]" -map "[v]" -map 2:a -r 30 -c:v libx264 -preset medium -crf 19 -maxrate 10M -bufsize 20M -pix_fmt yuv420p -g 60 -c:a aac -b:a 256k -movflags +faststart $P/$2
ffprobe -v error -show_entries stream=nb_frames,duration -of csv=p=0 $P/$2
