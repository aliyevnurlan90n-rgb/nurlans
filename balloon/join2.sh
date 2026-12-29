cd "$(dirname "$0")"; ffmpeg -v error -y -framerate 30 -i out/f/f%04d.jpg -c:v libx264 -preset medium -crf 17 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 out/v2.mp4
ffmpeg -v error -y -i out/v2.mp4 -i out/guide.wav -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart balloon-v2-guide-voice.mp4
ffmpeg -v error -y -i out/v2.mp4 -i out/fx.wav -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart balloon-v2-sound-effects-only.mp4
