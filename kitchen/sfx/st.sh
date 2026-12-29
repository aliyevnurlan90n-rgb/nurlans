# st.sh name cols expr...: stills at marker expressions, in 2 parallel halves (2 pages each)
P=/tmp/claude-0/s/548149178568/scratchpad;n=$1;co=$2;shift 2;a=($($P/v/bin/python $P/times.py "$@"));h=$(( (${#a[@]}+1)/2 ));h=$(( (h+co-1)/co*co ))
(NP=2 bash sh.sh ${n}1 $co ${a[@]:0:h} 2>&1|tail -3)& [ ${#a[@]} -gt $h ]&&(NP=2 bash sh.sh ${n}2 $co ${a[@]:h} 2>&1|tail -3)& wait
