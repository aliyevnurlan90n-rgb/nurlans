B='/home/user/nurlans/kitchen/'
def R(f,L):
    s=open(B+f).read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:80]);s=s.replace(a,b)
    open(B+f,'w').write(s)
R('rest/life.js',[
("if(jf==='shock'||jf==='gog'){hy-=0;y-=46*k*Math.max(0,Math.sin(Math.min(1,d/.24)*3.1416));sq-=.07*e}else sq+=.055*Math.sin(d*24)*e}",
 "const an=Math.max(0,1-Math.abs(d-.04)/.05),j=Math.max(0,Math.sin(cl((d-.07)/.26)*3.1416)),ld=d>.33?Math.exp(-(d-.33)*14)*Math.cos((d-.33)*30):0;if(jf==='shock'||jf==='gog'){y-=64*k*j;sq+=.13*an-.12*j+.10*ld;rot-=.05*j}else if(jf==='angry'||jf==='grit'){y-=20*k*j;sq+=.09*an-.05*j+.09*ld;rot+=.06*j;x+=(d<.45?3*k*Math.sin(d*70):0)}else if(jf==='laugh'||jf==='bliss'||jf==='smile'){y-=24*k*j;sq+=.08*an-.07*j+.06*ld}else if(jf==='sad'||jf==='worry'){sq+=.09*Math.exp(-d*5)*(d>.05);hy+=6*Math.exp(-d*6)}else{sq+=.075*Math.sin(d*24)*e;ht+=.05*Math.sin(d*20)*e}}\n // a voice starts: the speaker gives it a little push\n if(tk&&!CALM&&k>.5&&LN[tk[1]]&&f!=='sad'){const d=TT-LN[tk[1]].a+.04;if(d>0&&d<.5){y-=13*k*Math.max(0,Math.sin(cl(d/.2)*3.1416));sq+=.045*(d>.2?Math.exp(-(d-.2)*13)*Math.cos((d-.2)*30):0)}}"),
("sq+=.0065*n*Math.sin(TT*2.3+q*4);rot+=.0075*Math.sin(TT*.85+q*6);ht+=(f==='worry'?.012*Math.sin(TT*7+q):0)+.013*Math.sin(TT*1.25+q*8)","sq+=.0045*n*Math.sin(TT*2.3+q*4);ht+=(f==='worry'?.012*Math.sin(TT*7+q):0)"),
(":tk?5:1.6,h=",":tk?5:.5,h="),
("const mv=k>.4||kind==='man'?mlev(kind,k,o,tk,who):0,","const mv=k>.4||kind==='man'?mlev(kind,k,o,tk,who):0;if(mv&&!CALM)hy-=[0,1.2,2.6,4.4][mv]*Math.min(1,k);const "),
])
s=open(B+'sfx/book4.js').read()
s+="""
// lay something over the shots between a and b
var over4=(a,b,f)=>S.forEach(s=>{if(s[1]>a&&s[0]<b){const g=s[2];s[2]=t=>{g(t);if(t>=a&&t<b)f(t)}}});
"""
open(B+'sfx/book4.js','w').write(s)
open(B+'open/jokes4.js','a').write("over4(M.n14+.75,M.knock2+.9,t=>slip4(t,M.n14+.75,M.knock2+.45,'ACHIEVEMENT UNLOCKED','Eat lunch (almost)'));\n")
open(B+'rest/jokes4.js','a').write("over4(M.cta+.9,M.cta+3.6,t=>slip4(t,M.cta+.9,M.cta+3.3,'ACHIEVEMENT UNLOCKED','Eat lunch (finally)'));\n")
def m(p,l):
    s=open(B+p+'/mix.py').read();i=s.rindex('holes()');open(B+p+'/mix.py','w').write(s[:i]+l+'\n'+s[i:])
m('open',"ad(M['n14']+.8,ding(79),.4);ad(M['n14']+.9,ding(86),.4)");m('rest',"ad(M['cta']+.95,ding(79),.4);ad(M['cta']+1.05,ding(86),.4)")
