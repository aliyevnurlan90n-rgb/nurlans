# vlib/fin.sh <short> <out.mp4> : draw every frame, add the sound, check it
export OUT=$P/film_$1; node vlib/r.js $1 film; cd $OUT
ffmpeg -v error -y -f concat -i v.txt -i $P/$1_mix.wav -map 0:v -map 1:a -c:v libx264 -preset medium -crf 19 -maxrate 10M -bufsize 20M -pix_fmt yuv420p -g 60 -c:a aac -b:a 256k -movflags +faststart $P/$2
ffprobe -v error -show_entries stream=width,height,nb_frames,duration -of csv=p=0 $P/$2; ls -la $P/$2
ffmpeg -hide_banner -i $P/$2 -vn -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
echo done
