s=open('film.js').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
r("Y=1290-(1.5-k)*170","Y=1165-(1.5-k)*120");r("90+i*290+px*.6,1010,","90+i*290+px*.6,890,")
r("bag:'#8a4a2a',f:'worry'},1.5]","f:'worry'},1.5]")
r("act(kd,X,Y,{k,ns:1,...o,ht:sway(t,i)*1.2-.10*up,hy:-3*up})","act(kd,X,Y,{k,ns:1,...o,ht:sway(t,i)*1.2-.10*up,hy:-3*up});if(i===1){c.save();c.translate(X+14,Y-118);c.rotate(-.05+sway(t,i)*.4);put(lay('case',300,230,150,130,1.8,()=>{ink('M-34,-72 C-32,-104 32,-104 34,-72',12);ink('M-34,-72 C-32,-104 32,-104 34,-72',6,'#5a3418');sh('M-122,-72 L122,-76 L126,76 L-124,80Z','#8a4a2a',{b:10,e:16,s:'rgba(40,12,0,.55)',br:4,w:3.4,on:()=>{ink('M-122,-34 L124,-38',2.6);ink('M-70,-74 L-70,78',5,'#5a3418');ink('M72,-76 L74,76',5,'#5a3418')}});sh('M-14,-46 L14,-46 L14,-22 L-14,-22Z','#c9a24b',{b:2,e:3,w:2.4});ink('M-150,-20 C-128,14 -92,14 -62,4',11,'#1b1a22',{taper:1,arm:1});ink('M150,-24 C132,12 96,12 66,2',11,'#1b1a22',{taper:1,arm:1})})));c.restore()}")
open('film.js','w').write(s)
