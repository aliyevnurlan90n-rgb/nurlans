# sheet.sh cols t1 t2 ... -> $P/ir.jpg
n=$1;shift;export OUT=$P/st_ir;timeout 110 node $(dirname $0)/r.js stills "$@";ffmpeg -v error -y -framerate 1 -i $OUT/%02d.jpg -vf "scale=640:-1,tile=${n}x$(( ($#+n-1)/n ))" -frames:v 1 $P/ir.jpg
