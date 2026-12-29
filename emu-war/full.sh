#!/bin/bash
# full render: 4 workers on interleaved frames; safe to re-run, finished frames are kept
cd "$(dirname "$0")"; D=${1:-frames}; for i in 0 1 2 3; do node render.js $D .66666667 $(seq -s, $i 4 338) & done; wait; ls $D/*.jpg | wc -l
