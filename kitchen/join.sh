cd /home/user/nurlans/kitchen; ffmpeg -v error -y -framerate 30 -i out/f/f%04d.jpg -c:v libx264 -preset medium -crf 17 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 out/v.mp4
ffmpeg -v error -y -i out/v.mp4 -i out/final.wav -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart kitchen-FINAL-with-voice.mp4
ffmpeg -v error -y -i out/v.mp4 -i out/fx.wav -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart kitchen-FINAL-sound-effects-only.mp4; ls -la kitchen-FINAL*.mp4
