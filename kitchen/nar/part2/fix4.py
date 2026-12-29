exec(open('fix1.py').read().split("ed('base.js'")[0])
ed('vo.py',[("('s2',.12)","('s2',.08)"),("'The Mongols. The largest land empire in history.'","'The Mongols. Largest land empire in history.'"),("('brake',.95)","('brake',.78)"),("('city',.4)","('city',.28)"),
("ready for the fight of their lives, and found","ready for a fight, and found"),("('empty',1.7)","('empty',1.05)"),("(0,.35),('mg2'","(0,.22),('mg2'"),("('hen',2.3)","('hen',1.6)"),
("covered in mosquitoes, the Mongols went home.","covered in mosquitoes, they went home."),("Then they came back a third time, with a big fleet, up a very familiar river.","Then a third time, up a very familiar river."),
("('tide',2.1)","('tide',1.75)"),("(0,.4),('vg1'","(0,.28),('vg1'"),("(0,.35),('ma2'","(0,.22),('ma2'"),("(0,.35),('vg2'","(0,.2),('vg2'"),("(0,.35),('ma3'","(0,.22),('ma3'"),("('f0',.75)","('adm',.62),('f0',.5)"),
("('bread',2.9)","('bread',1.5)"),("('angel',1.15)","('angel',.65)"),("('look',2.1)","('look',1.9)"),
("('unf',.75),","(0,.12),('h5b','N','In nineteen forty-five, America was helping the very man it would spend billions trying to defeat.',1.12,'In 1945, America was helping the very man it would spend billions trying to defeat.'),('unf',.75),"),
("('drawer',2.7)","('drawer',2.35)"),("('k3',1.95)","('k3',1.8)"),("('end',1.3)","('end',.85)")])
ed('base.js',[("CA[k]={q,w,h,ox,oy}","CA[k]={q,w,h,ox,oy,k}"),("const put=l=>c.drawImage(l.q,-l.ox,-l.oy,l.w,l.h);","""const put=l=>{c.drawImage(l.q,-l.ox,-l.oy,l.w,l.h);if(LIFE[l.k])LIFE[l.k](TT)};
// quiet movement in every background
const puff=(x,y,k,a)=>{c.save();c.globalAlpha*=a;c.translate(x,y);c.scale(k,k);c.drawImage(...(l=>[l.q,-l.ox,-l.oy,l.w,l.h])(lay('puff',420,160,210,80,1,()=>blur(9,()=>{c.fillStyle='#fff';for(const[a,b,r,s]of[[-90,14,80,26],[0,-6,96,40],[90,12,84,28],[20,18,150,22]])c.fill(E(a,b,r,s))}))));c.restore()};
const birds=(t,y,n=4)=>{for(let i=0;i<n;i++){const x=((t*46+i*47+(i%2)*30)%2500)-250,w=9*Math.sin(t*9+i*2);c.lineWidth=3;c.lineCap='round';c.strokeStyle='rgba(30,30,34,.7)';c.beginPath();c.moveTo(x-14,y+i%3*22-w);c.quadraticCurveTo(x-5,y+i%3*22-3,x,y+i%3*22+2);c.quadraticCurveTo(x+5,y+i%3*22-3,x+14,y+i%3*22-w);c.stroke()}};
const skyL=(y=80,b=1)=>t=>{for(let i=0;i<3;i++)puff(((t*(14+i*5)+i*760)%2500)-290,y+i*46,1+.3*i,.5);if(b)birds(t,y+70)};
const mapL=t=>{for(let i=0;i<4;i++)puff(((t*(20+i*4)+i*620)%2500)-290,140+i*270,.8+.2*(i%2),.26)};
const motes=t=>{for(let i=0;i<14;i++){const x=(i*271+t*(9+i%4*3))%1920,y=180+(i*137)%560+26*Math.sin(t*.7+i);c.fillStyle=`rgba(255,244,205,${.16+.14*Math.sin(t*1.3+i)})`;c.fill(E(x,y,3.4))}};
const LIFE={fld:skyL(60),gate:skyL(50),sqr:skyL(70),asia:mapL,asia1:mapL,asia2:mapL,world:mapL,eu:mapL,ri:motes,off:motes,gal:motes,par:t=>{for(let i=0;i<7;i++){const q=(t*.11+i*.143)%1;c.save();c.translate((i*331+t*60)%2000-40,q*1000);c.rotate(t*2+i);c.fillStyle=i%2?'#a8743a':'#c2954a';c.fill(E(0,0,9,4.5));c.restore()}}};""")])
s=open('film.js').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]); s=s.replace(a,b)
r("d>.42?.012","d>.36?.012");r("-(d-.42)*7)*Math.sin(d*70)","-(d-.36)*7)*Math.sin(d*70)");r("M.brake-.1,M.brake+.42)","M.brake-.1,M.brake+.36)");r("d>.40&&d<.95)at(960,300,pop1(t,M.brake+.40)","d>.32&&d<.8)at(960,300,pop1(t,M.brake+.32)");r("wt('m1','largest')","wt('m1','Largest')")
r("[M.empty+1.1,{f:'flat',lk:-6}]","[M.empty+.75,{f:'flat',lk:-6}]")
r("M.hen+.62","M.hen+.42",2);r("D(t,'hen')-.62","D(t,'hen')-.42");r("M.hen+1.2","M.hen+.8",2);r("D(t,'hen')-1.2,u=d/1.1","D(t,'hen')-.8,u=d/.85")
r("wt('m4','the Mongols')","wt('m4','they went')")
r("wt('m5','with a big')","wt('m5','up a very')");r("wt('m5','Then they came back a third')","wt('m5','Then a third')")
r("ease(lin(t,B1[2]+.15,B1[2]+.8))","ease(lin(t,B1[2]+.1,B1[2]+.65))")
# second river battle: sunset, mist and fire rafts (used in 1288), camera follows the lead ship
r("shot(FT,M.ma1-.12,t=>{const b=fleet(t);cam(1.02+.05*lin(t,FT,M.ma1),960,585,()=>{river(t,b.wy,b.f)},0,[-190,-60,2110,1140])},.2);",
"""const dusk=()=>{c.save();c.globalCompositeOperation='multiply';const g=c.createLinearGradient(0,-60,0,1140);g.addColorStop(0,'#e98a5c');g.addColorStop(.42,'#ffc48a');g.addColorStop(.6,'#a98cc0');g.addColorStop(1,'#6c5f9c');c.fillStyle=g;c.fillRect(-190,-60,2300,1200);c.restore()};
const flame=(t,x,y,k,s=0)=>{c.save();c.translate(x,y);c.scale(k,k);c.globalCompositeOperation='lighter';const g=c.createRadialGradient(0,-40,10,0,-40,240);g.addColorStop(0,'rgba(255,150,40,.55)');g.addColorStop(1,'rgba(255,90,10,0)');c.fillStyle=g;c.fillRect(-240,-280,480,480);c.restore();c.save();c.translate(x,y);c.scale(k,k);for(let i=0;i<5;i++){const h=(70+30*Math.sin(t*11+i*2+s))*(i===2?1.3:.85),X=-56+i*28,w=22,d=9*Math.sin(t*8+i+s);for(const[q,cc]of[[1,'#d9481f'],[.68,'#ff9a2e'],[.36,'#ffe07a']]){c.fillStyle=cc;c.beginPath();c.moveTo(X-w*q,0);c.quadraticCurveTo(X-w*q*1.2,-h*q*.6,X+d*q,-h*q);c.quadraticCurveTo(X+w*q*1.2,-h*q*.6,X+w*q,0);c.fill();if(q===1){c.lineWidth=2.6;c.strokeStyle=K;c.stroke()}}}c.restore()};
const raft=(t,x,y,k,s)=>{c.save();c.translate(x,y+3*Math.sin(t*2.6+s));c.rotate(.03*Math.sin(t*2+s));c.scale(k,k);pr('raft',260,70,130,35,1.6,()=>{for(let i=0;i<4;i++)sh(`M-110,${-14+i*8} L108,${-16+i*8} L110,${-6+i*8} L-108,${-4+i*8}Z`,'#6b4423',{b:2,e:4,w:2.4})},0,0);for(let i=0;i<4;i++)pr('hay',70,50,35,40,1.6,()=>sh('M-28,0 L-14,-30 L12,-32 L28,0Z','#b98f3e',{b:3,e:5,w:2.2}),-60+i*40,-10);flame(t,0,-26,1,s);c.restore()};
const mist=t=>{for(let i=0;i<5;i++)puff(((t*(26+i*7)+i*520)%2600)-300,470+i*34,1.7,.34)};
shot(FT,M.ma1-.12,t=>{const b=fleet(t),z=ease(lin(t,M.tide-.15,M.tide+.35)),s=out(lin(t,FT-.2,M.tide-.1)),lead=800+(1-s)*1900;cam(mix(1.75,1.0,z)+.02*Math.max(0,D(t,'tide')),mix(lead+130,960,z),mix(470,585,z),()=>{river(t,b.wy,b.f);dusk();mist(t);const u=ease(lin(t,M.tide+.25,M.tide+1.6)),Y=b.wy+6;[[-160,420,.8],[-420,250,.62]].forEach(([a,x,k],i)=>raft(t,mix(a,x,u),Math.max(Y,i?930:958)-(i?10:0),k,i*3))},0,[-190,-60,2110,1140])},.2);""")
r("hy:-u*4}))})};\nconst tran","hy:-u*4}));dusk();mist(t)})};\nconst tran")
r("cam(1.62+.03*(t-LN[id].a),960,560,","cam((id==='vg2'?2.15:1.75)+.05*(t-LN[id].a),960,id==='vg2'?600:570,")
r("speak(t,['vg2'],1420,330,[1290,400],[1180,470],120","speak(t,['vg2'],1500,330,[1370,410],[1260,480],130")
r("shot(v6,M.f0,t=>{const up=out(cl((t-NS)/.13));cam(1.55,960,570,","""shot(v6,NS-.02,t=>{cam(2.5+.12*(t-v6),930,650,()=>{put(FL());A(t,'quyen',900,1010,1.7,[[0,{f:'',ht:.05}],[M.vg3+.25,{f:'flat',ht:-.05}]],['vg3'],{r1:'#2f5a8c'})});speak(t,['vg3'],1500,270,[1360,360],[1250,440],110,.6,560)});
shot(M.adm+.02,M.f0,t=>{cam(3.3+.5*ease(lin(t,M.adm,M.f0)),610,455,()=>{put(RV());river(t,905,()=>boat2(t,800,560,-.10,.86,{f:'shock',g:t<M.adm+.3?'':'worry',lk:t<M.adm+.3?6:0,ht:t<M.adm+.3?0:.10}));dusk();mist(t)})});
shot(NS-.02,M.adm+.02,t=>{const up=out(cl((t-NS)/.13));cam(1.6+.05*(t-NS),960,570,""")
r("BT=[.75,1.1,1.45,1.8]","BT=[.34,.54,.74,.94]");r("TOP=M.bread+2.3","TOP=M.bread+1.24");r("ease(lin(d,.45,.7))","ease(lin(d,.1,.35))");r("[M.bread+.5,{f:'',nb:1","[M.bread+.2,{f:'',nb:1");r("if(d<.5)put(lay('bag'","if(d<.16)put(lay('bag'");r("ease(lin(d,.5,.66))","ease(lin(d,.16,.28))")
r("lin(d,a-.14,a)","lin(d,a-.11,a)");r("h<(i<3?.35:.6)","h<(i<3?.2:.36)")
open('film.js','w').write(s)
s=open('film_b.js').read()
# hope -> shut door -> close on the face -> turns to the red light
r("shot(M.slam,M.h3-.08,t=>{const d","shot(M.look,M.look+.72,t=>{cam(2.5+.1*D(t,'look'),850,700,()=>{street(t,{op:0});hoP(t,[[0,{f:'',ht:.02}],[M.look+.12,{f:'sad',ht:.12,lk:4}]],[])})});\nshot(M.slam,M.h3-.08,t=>{const d")
r("ease(lin(l,.62,1.05))","ease(lin(l,.72,1.1))")
# the photo: two years of friendship, then the bill
r("const s=mix(mix(1.0,.70,u),.70,0)*(1+.02*Math.min(d,2.5));","const pz=ease(lin(t,M.h5b,LB('h5b')))*(1-ease(lin(t,M.unf-.02,M.unf+.12))),s=mix(1.0,.70,u)*(1+.02*Math.min(d,2.5))*(1+.16*pz);")
r("960,mix(540-30*u,540,b));if(u>.9&&b<.05){c.save();c.translate(960,500);c.rotate(-.04);","960,mix(540-30*u-70*pz,540,b));if(u>.9&&b<.05){c.save();c.translate(960,500-70*pz);c.rotate(-.04);c.scale(1+.16*pz,1+.16*pz);")
r("if(d<.12){c.fillStyle='#fff'","const bl=wt('h5b','spend')-.05;if(t>bl&&b<.05){const q=out(lin(t,bl,bl+1.0)),n=Math.round(111e9*q);at(960,930,pop1(t,bl),-.02,()=>{pr('bill',1240,230,620,115,1.4,()=>sh('M-590,-92 L586,-98 L594,90 L-596,96Z','#f3ead2',{b:7,e:10,w:4.5}),0,0);TXT('$'+n.toLocaleString('en-US'),0,18,112,'#a3322a',K,0);TXT('what the war would cost America',0,70,44,K,K,0)})}if(d<.12){c.fillStyle='#fff'")
# letters: at least eight messages, October 1945 - February 1946
i=s.index("const L2=[wt('h7'");j=s.index("// the office");s=s[:i]+"""const L2=[wt('h7','He wrote')+.25,wt('h7','Then he')+.2,wt('h7','And again')+.05],LT=[[L2[0],1.15],[L2[1],1.0]];for(let i=0;i<6;i++)LT.push([L2[2]+i*.13,.62]);
shot(M.h7-.08,M.ai1-.15,t=>{let n=0,on=0;LT.forEach(([a,d])=>{if(t>a)n++;if(t>a+d)on++});cam(1.10+.02*D(t,'h7')/4,1000,440,()=>{put(world());const wo=on*.012*Math.sin(t*7),px=WX(262),py=WY(34);
 act('suit',WX(107.5),WY(9.6),{k:.44,...HO,z:1.5,f:t>L2[2]?'flat':'smile',hold:1,ht:.05*Math.sin(t*(t>L2[2]?22:6))});
 const ld=(x,y,k,r)=>{c.save();c.translate(x,y);c.rotate(r);c.scale(k,k);put(lay('letr',130,90,65,45,2.2,letter));c.restore()};
 let m=0;LT.forEach(([a,d],i)=>{const u=lin(t,a,a+d);if(u<=0)return;const X1=px+(i%2?7:-7)+wo*i*70,Y1=py-i*40;if(u<1){const x0=WX(109),y0=WY(16),h=i<2?330:200+(i*53)%330;ld(mix(x0,X1,u),mix(y0,Y1,u)-h*4*u*(1-u)*.55,.8,.25*Math.sin(t*9+i))}else{const q=t-a-d;c.save();c.translate(0,q<.2?6*Math.sin(q*30):0);ld(X1,Y1,.95,(i%2?.06:-.05)+wo*2);c.restore()}});TXT('AMERICA',WX(261),WY(27),50)});
 const pu=pop1(t,L2[0]);if(pu>0)at(1010,900,pu,-.02,()=>{pr('lcb',620,210,310,105,1.4,()=>sh('M-280,-80 L276,-84 L282,78 L-284,82Z','#f3ead2',{b:6,e:9,w:4}),0,0);TXT('LETTERS: '+n,0,2,84,'#a3322a',K,0);TXT('ANSWERS: 0',0,58,48,K,K,0)})},.2);
"""+s[j:]
r("Math.exp(-e*4):0)});\n// France again","Math.exp(-e*4):0);if(e>.75)at(960,120,pop1(t,DR+.75),0,()=>tag('Real number: at least 8',0,0,860,62))});\n// France again")
r("if(t>TL.dur-.1){c.fillStyle='#000';c.fillRect(0,0,W,H)}","")
open('film_b.js','w').write(s)
s=open('mix.py').read()
r("M['brake']+.12,brake()","M['brake']+.06,brake()");r("M['brake']+.42,wood(80)","M['brake']+.36,wood(80)");r("M['empty']+.9,cluck(2)","M['empty']+.6,cluck(2)")
r("M['hen']+1.2,'","M['hen']+.8,'",0);s=s.replace("M['hen']+1.2","M['hen']+.8").replace("M['hen']+1.25","M['hen']+.85").replace("M['hen']+.62","M['hen']+.42").replace("range(9):ad(M['hen']+.85+i*.12","range(6):ad(M['hen']+.85+i*.12")
r("wt('m5','Then they came back a third')","wt('m5','Then a third')");r("wt('m5','with a big')","wt('m5','up a very')")
r("(.75,1.1,1.45,1.8)):ad(","(.34,.54,.74,.94)):ad(");r("M['bread']+2.3,","M['bread']+1.24,");r("M['bread']+2.36","M['bread']+1.3");r("M['bread']+.5,whoosh","M['bread']+.1,whoosh")
r("ad(M['freeze']+.14,paper(),.6)","ad(M['freeze']+.14,paper(),.6);BB=wt('h5b','spend')-.05;[ad(BB+i*.06,tick(900+i*40),.35) for i in range(16)];ad(BB+1.0,ding(84),.4)")
r("""    ad(a,whoosh(.3,600,3600),.4);ad(a,pop(400),.35)
for i in range(1,34,2):ad(L2[2]+i*.035,whoosh(.14,900,4200),.16);ad(L2[2]+i*.035,tick(1300+i*18),.2)""".strip('\n'),"XX",0)
s=s.replace("for i in range(1,34,2):ad(L2[2]+i*.035,whoosh(.14,900,4200),.16);ad(L2[2]+i*.035,tick(1300+i*18),.2)","for i in range(1,6):ad(L2[2]+i*.13,whoosh(.2,700,3900),.28)\nfor i,a in enumerate([L2[0]+1.15,L2[1]+1.0]+[L2[2]+i*.13+.62 for i in range(6)]):ad(a,wood(150+i*18),.35);ad(a,paper(),.25)")
r("wt('h7','Then he')+.3","wt('h7','Then he')+.2")
r("ad(DR,boom(60,.8),.9)","ad(DR+.75,pop(520),.4);ad(DR,boom(60,.8),.9)")
r("H=M['tide']+1.0","H=M['tide']+1.0;bed(lambda d:bp(noise(d),200,2600)*(rng.random(int(d*SR))>.995)*3+bp(noise(d),80,700)*.4,M['tide']+.2,M['ma1'],.18)")
open('mix.py','w').write(s)
