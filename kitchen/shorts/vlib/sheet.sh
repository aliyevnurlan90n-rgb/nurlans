# sheet.sh <short> <cols> t1 t2 ...  -> $P/<short>.jpg
s=$1;n=$2;shift 2;export OUT=$P/st_$s;node $(dirname $0)/r.js $s s "$@";ffmpeg -v error -y -framerate 1 -i $OUT/%02d.jpg -vf "scale=300:-1,tile=${n}x$(( ($#+n-1)/n ))" -frames:v 1 $P/$s.jpg
