exec(open('fix1.py').read().split("ed('src/toon.js'")[0])
ed('src/main.js',[
("if(sh){l[0]+=(f&1?1:-1)*sh*2.2;l[1]+=(h(f)-.5)*sh*4;roll+=(f&1?1:-1)*sh*.35;p[0]+=(h(f+9)-.5)*sh}",
 "if(sh){const a=Math.sin(v*41)+.5*Math.sin(v*67+1),b=Math.sin(v*47+2)+.5*Math.sin(v*73);l[0]+=a*sh*1.3;l[1]+=b*sh*1.5;roll+=a*sh*.25;p[0]+=b*sh*.3}"),
("l:[mix(1.3,.6,k),mix(4.6,2.4,k),6],fov:58","l:[mix(1.3,.9,k),mix(4.9,4.7,k),6],fov:60"),
("if(v>8.55&&v<9.6)xray","if(v<8.62){const st=Math.sin(v*9);show('cop2',[2.6-(v-5.5)*1.35,.07+.05*Math.abs(st),-5.4],{...CAST.guard,hair:'#7a5a3a',stache:'#7a5a3a',eyes:'mad',look:-.9,mouth:'flat',step:.06*st,armL:HIP(-1),armR:[[.33,.75],[.3+.06*st,.52]],lean:.03*st})}if(v>8.55&&v<9.6)xray"),
("show('kid',[1.5,0,-1.5],{eyes:'wide',look:-.8","show('kid',[2.0,0,-1.3],{eyes:'wide',look:-.8"),
])
