s=open('part2/film.js').read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]);s=s.replace(a,b)
R("shot(M.hen,M.hen+.42,","shot(M.hen,M.hen+.36,");R("shot(M.hen+.42,M.hen+.8,t=>cam(2.2+.2*(D(t,'hen')-.42)","shot(M.hen+.36,M.hen+.68,t=>cam(2.2+.2*(D(t,'hen')-.36)");R("shot(M.hen+.8,M.m4-.05,t=>{const d=D(t,'hen')-.8,u=d/.85","shot(M.hen+.68,M.m4-.05,t=>{const d=D(t,'hen')-.68,u=d/.8")
R("shot(M.fr1-.1,M.in58+.1,t=>sweep(t,M.fr1-.1,M.in58+.1));","shot(M.fr1-.1,M.wait1,t=>sweep(t,M.fr1-.1,M.wait1));\nshot(M.wait1,M.in58+.1,t=>line1(t),.16);")
R("const ship1=","""// the queue outside the farmer's house: somebody with sunglasses is already waiting
const tick=(x,y,s,n,r=0)=>at(x,y,s,r,()=>{pr('tkt'+n,200,130,100,65,2,()=>{sh('M-78,-46 L76,-50 L80,44 L-80,48Z','#fdf3cf',{b:4,e:6,w:3});TXT('No.',-44,-14,24,'#7a4b22',K,0);TXT(n,0,30,50,'#a3322a',K,0)},0,0)});
const serv=(t,n,a)=>at(560,330,1,.02*Math.sin(t*2),()=>{ink('M0,90 L0,520',16,'#5a3a22');pr('srv',560,300,280,150,1.5,()=>sh('M-240,-120 L236,-126 L242,112 L-244,118Z','#2d3134',{b:9,e:13,br:3,w:4.6}),0,0);TXT('NOW SERVING',0,-54,58,'#fff4da');at(0,40,a?mix(1.5,1,out(cl((t-a)/.16))):1,0,()=>TXT(n,0,34,112,'#ff7a5a'))});
const outS=(t,f)=>{put(lay('outh',1920,1080,0,0,1.4,()=>{field();c.save();c.translate(170,1010);c.scale(2.5,2.5);hut(0,0,1);c.restore();sh('M-20,985 C500,960 1400,960 1940,985 L1940,1100 L-20,1100Z','#c9a56a',{b:12,e:18,br:4,w:3})}));f()};
const line1=t=>{const d=D(t,'wait1'),u=ease(lin(d,.55,1.0));cam(mix(1.12,2.0,u),mix(900,1530,u),mix(600,690,u),()=>outS(t,()=>{serv(t,'1858');
 act('french',900,1010,{k:1.1,l:1,f:'smile',hip:1});tick(985,840,.8,'1858',.08);henAt(1190,1012,1.0,1,t,0,Math.sin(t*2)>.3);
 A(t,'general',1500,1010,1.25,[[0,{f:'smug',l:1,ht:0}],[M.wait1+1.0,{f:'',l:1,ht:.10}],[M.wait1+1.5,{f:'smug',l:1,ht:-.05,wave:1}]],[],{gl:1});tick(1600,850,1.0,'1965',-.06+.10*Math.sin(cl((d-1.0)/.5)*3.14))}))};
const line2=t=>{const d=D(t,'wait2');cam(1.45+.10*d,1010,640,()=>outS(t,()=>{serv(t,d<.35?'1858':'1946',M.wait2+.35);A(t,'general',1180,1010,1.35,[[0,{f:'smug',l:1,ht:0}],[M.wait2+.5,{f:'shock',l:1,ht:-.06}],[M.wait2+1.05,{f:'flat',l:1,ht:.09}]],[],{gl:1});tick(1290,836,1.05,'1965',.05*Math.sin(t*3));if(d>.55)at(560,500,pop1(d,.55),-.04,()=>TXT('(FRANCE, AGAIN)',0,0,54,'#ffd23f'))}))};
const ship1=""")
R("shot(M.ff2-.1,M.fs2+.05,t=>{cam(1.30+.02*D(t,'ff2'),760,610,()=>two(t));speak(t,['ff2'],900,122,[700,152],[690,200],90,.4,1500)});","shot(M.ff2-.1,M.fs2+.05,t=>{cam(2.15+.06*D(t,'ff2'),640,680,()=>two(t));speak(t,['ff2'],1440,250,[1240,350],[1110,440],100,.4,640)});")
R("shot(M.ff3-.1,M.fb3-.12,t=>{cam(1.30+.02*D(t,'ff3'),760,610,()=>two(t));speak(t,['ff3'],900,122,[700,152],[690,200],100,.4,1500)});","shot(M.ff3-.1,M.fb3-.12,t=>{cam(1.8+.05*D(t,'ff3'),660,650,()=>two(t));speak(t,['ff3'],1420,230,[1200,330],[1060,430],116,.4,640)});")
open('part2/film.js','w').write(s)
s=open('part2/film_b.js').read()
R("arrow(AX(119.5),AY(18.6),AX(110.2),AY(15.6),.10,u,PK,44);","for(let i=0;i<8;i++){const q=ease(lin(t,M.h4+i*.07,M.h4+1.0+i*.07)),w=walk(t+i*.2,12,7);act('suit',mix(AX(118.5+(i%4)*.9),AX([105.6,107.2,108.4,106.4,107.6,108.6,106.2,107.2][i]),q),mix(AY(18.6-(i%2)*.9),AY([21,19.4,16.4,20.4,15.4,14.2,11.6,12.6][i]),q)+(q<1?w.y:0),{k:.27,z:1.4,ns:1,l:1,sk:'#e3b48e',mao:1,col:'#a08a5c',f:q<1?'':'flat'})}")
R("shot(LB('fb5')+.12,TL.dur+1,t=>","shot(LB('fb5')+.12,M.wait2,t=>")
s+="\nshot(M.wait2,TL.dur+1,t=>line2(t),.16);\n"
# France comes back: a closer look at the suitcase man, and a closer 'What things?'
R("cam(1.85+.03*D(t,'ff4'),660,650,","cam(2.3+.06*D(t,'ff4'),620,670,")
R("cam(1.95,1010,610,()=>desk(t,TL1,TL0));speak(t,['tr1']","cam(2.35+.1*D(t,'tr1'),1040,590,()=>desk(t,TL1,TL0));speak(t,['tr1']")
open('part2/film_b.js','w').write(s)
