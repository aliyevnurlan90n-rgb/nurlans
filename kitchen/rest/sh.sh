# sh.sh name columns times... : stills in 2 processes + one sheet
n=$1;co=$2;shift 2;rm -rf st_$n;ST=st_$n NP=${NP:-4} timeout 110 node r.js stills "$@"
r=$(( ($#+co-1)/co ));ffmpeg -nostdin -v error -y -pattern_type glob -i "st_$n/*.jpg" -frames:v 1 -vf scale=600:-1,tile=${co}x$r $n.png
