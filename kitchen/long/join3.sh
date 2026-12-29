# joins frames + sound. Two files with the same picture. frames 1600x900 -> 1920x1080
cd /home/user/nurlans/kitchen/long; n=$(ls frames3/f*.jpg | wc -l); [ $n -ge 18190 ] || { echo only $n frames; exit 1; }
D=606.31
ffmpeg -nostdin -v error -y -framerate 30 -i frames3/f%05d.jpg -i out/final.wav -map 0:v -map 1:a -vf "scale=1920:1080:flags=lanczos,format=yuv420p" -t $D -c:v libx264 -preset fast -crf 22 -maxrate 8M -bufsize 16M -c:a aac -b:a 192k -movflags +faststart pub3/vietnam-10min-temporary-voices.mp4 &&
ffmpeg -nostdin -v error -y -i pub3/vietnam-10min-temporary-voices.mp4 -i out/fx.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -t $D -movflags +faststart pub3/vietnam-10min-sound-effects-only.mp4
ls -la pub3
