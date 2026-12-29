cd "$(dirname "$0")"; ffmpeg -v error -y -framerate 30 -i out/f/f%04d.jpg -c:v libx264 -preset medium -crf 17 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 out/v3.mp4
ffmpeg -v error -y -i out/v3.mp4 -i out/final.wav -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart balloon-FINAL-with-voice.mp4
ffmpeg -v error -y -i out/v3.mp4 -i out/fx3.wav -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart balloon-FINAL-sound-effects-only.mp4
