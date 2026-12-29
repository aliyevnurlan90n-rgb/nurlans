# joins frames + sound. Two files with the same picture. frames 1600x900 -> 1920x1080
cd /home/user/nurlans/kitchen/long; n=$(ls frames/f*.jpg | wc -l); [ $n -ge 18192 ] || { echo only $n frames; exit 1; }
D=606.4
ffmpeg -nostdin -v error -y -framerate 30 -i frames/f%05d.jpg -i out/final.wav -map 0:v -map 1:a -vf "scale=1920:1080:flags=lanczos,format=yuv420p" -t $D -c:v libx264 -preset fast -crf 20 -maxrate 9M -bufsize 18M -c:a aac -b:a 192k -movflags +faststart pub/vietnam-10min-temporary-voices.mp4 &&
ffmpeg -nostdin -v error -y -i pub/vietnam-10min-temporary-voices.mp4 -i out/fx.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -t $D -movflags +faststart pub/vietnam-10min-sound-effects-only.mp4
ls -la pub
