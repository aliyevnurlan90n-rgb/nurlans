import re
def r(s,a,b,n=1):
    assert s.count(a)==n,(s.count(a),a[:80]);return s.replace(a,b)
f='part2/film.js';s=open(f).read()
s=r(s,"speak(t,['ff2'],1530,250,[1400,390],[1290,500],96,.4,560)","speak(t,['ff2'],400,400,[520,450],[800,560],96,.4,560)")
s=r(s,"speak(t,['ff3'],1560,260,[1450,330],[1360,450],110,.4,560)","speak(t,['ff3'],390,400,[520,450],[760,560],104,.4,560)")
s=r(s,"put(FL());A(t,'quyen',960,1010,1.7","put(FL());buff(t,510,850,.7);A(t,'quyen',960,1010,1.7")
s=r(s,"put(FL());A(t,'quyen',900,1010,1.7","put(FL());buff(t,430,850,.7);A(t,'quyen',900,1010,1.7",2)
s=r(s,"serv(t,'1858');","serv(t,'1858');buff(t,1010,770,.5,0,{look:0});")
s=r(s,"serv(t,d<.35?'1858'","buff(t,760,800,.6,0,d>.4?{look:0,r:-.1}:{});serv(t,d<.35?'1858'")
open(f,'w').write(s)
f='open/film.js';s=open(f).read()
i=s.index("shot(M.n10,M.snap");s=s[:i]+s[i:].replace("put(FL());","put(FL());buff(t,1090,790,.55,1);",4)
open(f,'w').write(s)
