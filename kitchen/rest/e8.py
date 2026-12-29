import re
from ed import ed
s=open('s13.js').read()
s=re.sub(r"for\(const s of\[-1,1\]\)\{ink\(`M\$\{mix\(2200.*?,13,K\)\}","",s,1)
s=re.sub(r"for\(const s of\[-1,1\]\)ink\(`M\$\{960\+s\*70\},820.*?,13,K\);","",s,1)
s=s.replace("AY(11.5+(i*3%4)*.7),.34)","AY(11.5+(i*3%4)*.7),.17)").replace("lab('LAOS',104.6,17.4,60)","lab('LAOS',102.6,18.6,60)")
s=s.replace("mix(-500-i*420,1100-i*430,lin(t,b,e))","mix(-300-i*420,1500-i*430,lin(t,b,b+(e-b)*.8))").replace("mix(-300-i*120,1300-i*130,lin(t,b,e))","mix(-300-i*120,1650-i*130,lin(t,b,b+(e-b)*.8))")
s=s.replace("MR:['MR',1180,1010,1.3,1,'smile',{gun:0,mus:1,duf:1}]","MR:['MR8',1180,1010,1.3,1,'smile',{}]")
open('s13.js','w').write(s)
s=open('man.js').read()
s=re.sub(r"MR8:\['man',\{[^}]*\}\]","MR8:['man',{w:'gi',h:'mus',gun:0}]",s)
s=s.replace("const HAT={","const HAT={\n mus:()=>sh('M44,40 C30,30 6,36 -2,58 C14,56 32,58 44,50 C56,58 74,56 88,54 C80,34 60,30 44,40Z','#6b4326',{b:3,e:5,w:3}),",1)
open('man.js','w').write(s)
ed('s15.js',("year(t,M.l6-.05,'1979',330,110,260)","year(t,M.l6-.05,'1979',1700,110,260)"),("960,120,pop1(d,1.0),0,()=>tag('ARMY","1500,980,pop1(d,1.0),0,()=>tag('ARMY"),
("cam(2.3,560,660,()=>eatS","cam(2.1,600,590,()=>eatS"),("speak(t,['l15'],1420,250,[1130,350],[830,470],120,.7,640)","speak(t,['l15'],1000,110,[900,190],[790,330],110,.7,900)"),("front:()=>bowlT(700)","front:()=>bowlT(805)"))
