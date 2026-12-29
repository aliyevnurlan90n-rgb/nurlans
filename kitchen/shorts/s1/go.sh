cd /home/user/nurlans/kitchen/shorts/s1; . ../../sfx/env.sh; $P/v/bin/python au.py; python3 -c "open('t.js','w').write('const TS='+open('t.json').read())"
$P/v/bin/python mix.py >mix.log 2>&1 &
T=$(python3 -c "
import json;d=json.load(open('t.json'));L={l['id']:l for l in d['L']};M=d['M'];a=lambda i:L[i]['a'];b=lambda i:L[i]['b'];B=M['build']
print(1.5,2.6,a('oq')+.9,M['cta']-.2,M['cta']+.15,M['cta']+1.2,a('n14')+.6,M['knock']+.4,a('ag')+.4,M['end']-.3)")
rm -f st/*; node r.js s $T; wait; grep -E "Err|dB" mix.log
ffmpeg -v error -y -framerate 1 -i st/%02d.jpg -vf "scale=260:-1,tile=10x1" -frames:v 1 sh.png
