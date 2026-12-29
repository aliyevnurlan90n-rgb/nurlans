cd /home/user/nurlans/kitchen/shorts/s1; rm -f st/*; node r.js s "$@"; ffmpeg -v error -y -framerate 1 -i st/%02d.jpg -vf "scale=300:-1,tile=8x3" -frames:v 1 sh.png
