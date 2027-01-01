// the opening: birth, "Mine.", the house, the army, Mom, school, title
{
useP('aur jb jb2 jb3 jk jc mar pu1 pu2 te1 te2 da1 da2 da3 doc do2 gen');useP('ra rb rc',1.35);useS('hills ground mount table1 sky');useH();TL.dur=78.2;
const J={n:1},JW={n:1,w:1},JB3={n:1,w:1,b:1};
// faces
TL.K=[];
MD('aur',0,'worry',2.9,'angry',3.9,'shut',4.6,'shock',5.8,'soft',18.2,'happy',26,'flat',29.4,'shock',31.6,'flat',38,'angry',39.4,'flat',48,'smug');
MD('doc',0,'worry',3.05,'shock',4,'worry',4.62,'dead',6.2,'happy',8.5,'sus',9.5,'flat',10.9,'happy');MD('do2',20,'happy',24.75,'think',25.3,'shock',26.9,'sad',29.35,'shock',48,'flat');
MD('da1',0,'worry',3.05,'shock',4.1,'worry',4.65,'shock',6,'happy',10.9,'happy');MD('da2',13,'proud',14.05,'flat',14.35,'shock',15.1,'sad');MD('da3',21.5,'proud',22.05,'flat',22.3,'shock',26.8,'soft',29.4,'flat',30.3,'shock',48.1,'sad');
MD('jb',0,'flat',11,'smug',16.8,'flat',18.1,'smug',25.3,'flat',29.3,'smug',33,'proud',38.2,'flat',39.5,'shock',46,'worry',48,'flat');
MD('gen',31,'shock',33.3,'angry',35.7,'shock',36.9,'sad',40,'worry',42.7,'shock');MD('ra',33,'happy',38.4,'shock');MD('rb',33,'proud',38.4,'shock');MD('rc',33,'happy',38.4,'shock');
MD('jk',52,'proud',57,'flat',61.3,'angry',62.9,'smug',65,'proud');MD('te1',52,'worry',58.1,'shock',59.1,'worry',61.1,'shock',62.9,'happy',65,'worry');MD('mar',52,'n',60.2,'smug',61.6,'worry',62,'shock',62.9,'sad');MD('pu1',52,'worry',61.1,'shock');MD('pu2',52,'worry',61.1,'shock');
MD('te2',68,'flat',73,'sad');MD('jc',68,'flat',73,'smug');
const Cam=(t,a,b,t0,d,f,r=0)=>{const k=IO((t-t0)/d);cam(mix(a[0],b[0],k),mix(a[1],b[1],k),mix(a[2],b[2],k),f,r)};
const SCR=q=>{q.mo=.85+.15*Math.sin(T*22);q.es=1.24;q.ps=.55;q.bt=-1;q.lid=-.1;q.sw=1};
const star=(u,x,y,s=1)=>{if(u<0||u>.3)return;const k=K(u,0,3);al(1-IO((u-.16)/.14),()=>{shape(()=>{for(let i=0;i<20;i++){const a=i/20*6.283+.1,q=(i%2?330:180)*s*k;i?c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q*.85):c.moveTo(x+Math.cos(a)*q,y+Math.sin(a)*q*.85)}c.closePath()},'#fff3c0',9);shape(()=>{for(let i=0;i<20;i++){const a=i/20*6.283+.1,q=(i%2?210:120)*s*k;i?c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q*.85):c.moveTo(x+Math.cos(a)*q,y+Math.sin(a)*q*.85)}c.closePath()},'#f5b23c',0)})};
const sandalG=(x,y,s=1,r=0)=>at(x,y,()=>{shape(()=>{c.moveTo(-110,0);c.bezierCurveTo(-120,-46,-50,-48,0,-34);c.bezierCurveTo(50,-52,122,-46,118,2);c.bezierCurveTo(112,48,40,42,0,28);c.bezierCurveTo(-50,40,-106,40,-110,0)},gL(0,-46,0,46,[0,'#d9a25c'],[1,'#a06a34']),9);al(.35,()=>shape(()=>c.ellipse(0,0,80,18,0,0,7),'#7a4a20',0));for(const [a,b] of [[-20,30],[40,86]])line(()=>{c.moveTo(a,-40);c.quadraticCurveTo(b,0,a+6,38)},17);for(const [a,b] of [[-20,30],[40,86]])line(()=>{c.moveTo(a,-40);c.quadraticCurveTo(b,0,a+6,38)},9,'#6b3f1c');shape(()=>c.arc(36,0,9,0,7),'#e3b740',4)},r,s);
// pacifier out for a word: a..b
const PACS=[[17.02,18.22],[25.62,26.82],[46.5,48.0]];
const pk=t=>{for(const [a,b] of PACS)if(t>a&&t<b+.2)return t<b?1-E3((t-a)/.2):BK(t,b,6);return 1};
const pedestal=()=>{shade(1420,1012,140,.3);const g=gL(1320,0,1520,0,[0,'#cbb894'],[.35,'#fff8e6'],[1,'#c0ab86']);shape(()=>c.rect(1328,862,184,150),g,7);for(const x of [1360,1396,1444,1480])line(()=>{c.moveTo(x,890);c.lineTo(x,982)},5,'#b9a27a');shape(()=>c.rect(1312,848,216,30),g,7);shape(()=>c.rect(1312,988,216,28),g,7)};
// ---------- the birth
const born=4.6;
const birth=t=>{const e=t<born?cl((t-3)/.4)*(1+1.9*IO((t-3.7)/.9)):0,sp=t>=born;
 const shk=e*3.4+22*Math.exp(-Math.max(0,t-born)*9)*(sp?1:0)+(t>4.92?0:0);
 sh5(t,shk,()=>{D('room');pedestal();
 // father behind
 {const j=t>6.2&&t<7.4?Math.abs(Math.sin((t-6.2)*9))*38:0,w=wk(t,5.7,.9,1050,950),bk=t<4.6?(t>3.05&&t<3.6?-44*Math.sin(cl((t-3.05)/.55)*3.14):0):jolt(t,4.66,-60,10,3);
  shade(w.x,962,112);per('da1',t,{x:w.x,y:960-w.h-j,s:.6,f:t<4.66?1:0,bd:bk,look:t<4.6?[560,840]:t<5.2?[1000,300]:[1420,760],r:w.r,
   near:t<4.6?[520,612+Math.sin(t*26)*9,30]:t>6.2&&t<7.4?[250,440+Math.sin(t*18)*40,-20,0,'o']:undefined,far:t<4.6?[642,606+Math.cos(t*26)*9,30]:t>4.66&&t<5.6?[780,520,-30,0,'o']:t>6.2&&t<7.4?[740,440+Math.cos(t*18)*40,-20,0,'o']:undefined,nt:t<4.6,ft:t<4.6?2:undefined,hd:t<4.6?6:0})}
 const big=sp?mix(1.2,-1.35,BK(t,born,7)):.55+.16*Math.sin(t*2.2)+.75*IO((t-3.6)/.95)+Math.sin(t*31)*.07*e;
 bed9(t,{big,sh:e,flap:sp&&t<born+1.1?Math.sin(cl((t-born)/.5)*Math.PI)*1.3:0,hd:-e*6+(sp?jolt(t,born,20,12,4):0),bd:-e*10,look:t<2.9?[800,500]:t<4.6?[1000,200]:[1400,620],near:t>2.9&&t<4.6?[300,770+Math.sin(t*30)*10*e,-20]:0,far:0});
 // he flies: into the doctor's face, up, and down on the stone
 const a=cl((t-born)/.13),b=cl((t-born-.13)/.72),bx=b>0?mix(836,1420,b):mix(640,836,a),by=b>0?mix(700,850,b)-Math.sin(b*Math.PI)*430:mix(890,700,a),land=born+.85;
 const baby=()=>{if(!sp)return;if(b>=1)shade(1420,850,82,.28);per('jb',t,{W:{},pac:pk(t),x:bx,y:b>=1?850:by,s:.52,f:1,r:b>=1?0:b>0?-720*b-60:-70,bd:b>=1?jolt(t,land,60,15,4):0,mod:q=>{q.sy*=1+jolt(t,land,-.24,24,6)},look:t<6.9?[960,1100]:t<9.5?[1120,600]:[960,500],near:b<1?0:undefined,far:b<1?0:undefined})};
 if(b>=1)baby();
 // the doctor
 const fl=t>4.73?IO((t-4.73)/.26):0,up=IO((t-6.0)/.35),lie=fl*(1-up),w=wk(t,6.4,.75,870,1130),q=Math.sin(t*9)*.5+.5;const X=w.x+lie*60,rr=lie*84+(t>4.98&&t<5.5?Math.sin((t-4.98)*16)*6*Math.exp(-(t-4.98)*6):0)+w.r;
 shade(X+lie*210,1014,130+lie*120);per('doc',t,{x:X,y:1012-w.h-lie*36,s:.66,f:t<6.3?1:0,r:rr,bd:t<4.6?34+Math.sin(t*5)*9+(t>3.05&&t<3.55?-95*Math.sin(cl((t-3.05)/.5)*3.14):0)+e*6:lie>.1?0:t>8.4&&t<9.4?-20:8,look:t<4.6?[600,880]:lie>.3?undefined:[1420,720],mod:lie>.5?k=>{k.lid=t%0.5<.25?1.2:1.9;k.px=Math.cos(t*14)*14;k.py=Math.sin(t*14)*12}:0,
  near:t<4.6?[700,790+q*14,10,0,'o']:lie>.3?[250,760,-20,0,'o']:t>7&&t<9.3?[300,560+Math.sin(t*8)*20,-20,0,'o']:undefined,far:t<4.6?[760,850-q*14,10,0,'o']:lie>.3?[740,700,-20,0,'o']:t>7&&t<9.3?[720,470+Math.sin(t*7+1)*26,-20,0,'o']:undefined,hd:t>8.4&&t<9.5?-8*IO((t-8.4)/.2):0});
 if(lie>.6)for(let i=0;i<4;i++){const s=t*5+i*1.57;at(X+395+Math.cos(s)*92,870+Math.sin(s)*26,()=>shape(()=>{for(let k=0;k<10;k++){const z=k/10*6.283-1.57,d=k%2?7:17;k?c.lineTo(Math.cos(z)*d,Math.sin(z)*d):c.moveTo(Math.cos(z)*d,Math.sin(z)*d)}c.closePath()},'#ffd95e',4),t*3)}
 if(b<1)baby();star(t-4.73,840,640,.5);puff(1420,852,(t-land)/.4,1.5,'#e6d2b4');puff(1130,1010,(t-4.99)/.5,2.2,'#e6d2b4');
 })};
// two people close: the doctor shows, the baby looks important
const show=(t,n,W,o={})=>{D('room');pedestal();shade(1420,850,82,.28);const u=t-o.a;per(n,t,{x:1120,y:1012,s:.66,bd:22+jolt(t,o.a,20,12,4),look:t%2<1.3?[1420,690]:[1180,500],far:[mix(700,800,IO(u/.25)),mix(880,640,IO(u/.25))+Math.sin(t*9)*12,-10,0,'o'],near:[400,800+Math.sin(t*6)*10,30,0]});per('jb',t,{W,pac:pk(t),x:1420,y:850,s:.52,f:1,look:[1100,600],bd:5*Math.sin(t*3),hd:-4+jolt(t,o.a+.25,10,14,4)})};
// baby alone, close
const solo=(t,W,z=2.2,o={})=>cam(1416,690,z+(o.dz||0),()=>{D('room');if(o.dark)al(.62*o.dark,()=>box(0,-30,1920,1140,'#1a0d14'));pedestal();if(o.dark)glow(1416,640,420,'255,214,120',.55*o.dark);per('jb',t,{W,pac:pk(t),x:1420,y:850,s:.52,f:1,look:o.look||[1200,600],hd:o.hd||0,bd:o.bd||0})},o.r||0);
const dadC=(t,n,o)=>cam(960,o.cy||590,o.z||1.5,()=>{D('room');shade(960,1010,190);per(n,t,{x:960,y:1010,s:.9,...o})});
// ---------- the horse with its rider. rear: 0..1 on the back legs
const horseR=(t,x,y,s,o={})=>{const g=o.go?1:0,i=g?Math.floor((t*26))%12:12,ph=(t*26/12)*6.283,bob=g?Math.sin(ph)*16*s:0;shade(x+50*s,y,330*s,.26*(1-(o.air||0)));at(x,y,()=>{c.scale(o.f?-s:s,s);c.translate(-230,-700);c.translate(0,bob/s);c.rotate(0);D('ha'+i);if(o.rider){const m=per;at(0,0,()=>o.rider(ph))}D('hb'+i)},0);};
const riderG=(t,o={})=>ph=>per('gen',t,{x:402,y:330+(o.go?Math.sin(ph+1)*16:0),s:.62,clip:1010,bd:(o.go?Math.sin(ph)*16+14:0)+(o.bd||0),hd:o.go?Math.sin(ph+.8)*7:0,far:o.far||[760,800+(o.go?Math.sin(ph)*18:0),20],near:o.near||[700,850+(o.go?Math.sin(ph)*18:0),40],look:o.look,mod:o.mod,mute:o.mute});
const rear=(t,x,y,s,k,f,g)=>{c.save();c.translate(x-(f?-1:1)*40*s,y);c.rotate((f?1:-1)*k*.62);c.translate(-x+(f?-1:1)*40*s,-y);g();c.restore()};
const dust=(t,x,y,n=6,s=1,col='#d9c79a')=>{for(let i=0;i<n;i++){const a=((t*1.7+i/n)%1);puff(x+Math.sin(i*5.3)*60*s-a*80*s,y-a*16,a,1.7*s,col)}};
// ---------- the house goes away
const fieldP=(t,o={})=>{const X=o.bed===0?0:1;D('field');if(X)bed9(t,{big:-1.35,near:o.mn,far:o.mf??0,hd:o.mh||0,look:o.ml||[1100,500]})};
const edge=(X)=>{const g=gL(X-46,0,X,0,[0,'#5a3820'],[.5,'#b0784a'],[1,'#6a4023']);box(X-46,-30,46,1140,g);line(()=>{c.moveTo(X-46,-40);c.lineTo(X-46,1120)},8)};
const away=t=>{const k=cl((t-29.35)/1.15),X=2150*k*k,tr=t>28.95&&t<30.6?5:0;sh5(t,tr,()=>{D('field');if(X<2000){c.save();c.translate(X,0);D('room');edge(0);pedestal();per('jb',t,{W:JB3,pac:1,x:1420,y:850,s:.52,f:1,look:[700,600],far:t>29.5?[720,760+Math.sin(t*16)*40,-10]:undefined,r:t>29.4?Math.sin(t*20)*3:0});c.restore();if(k>.05)dust(t,X-30,1040,7,1.7)}
  bed9(t,{big:-1.35,near:0,far:0,look:t<29.4?[900,500]:t<30.6?[1900,500]:[900,600],hd:t>29.4&&t<30.6?10:0});
  shade(770,1012,120);per('da3',t,{x:770,y:1010,s:.66,bd:t<29?6*Math.sin(t*5):t<30.5?16*IO((t-29.5)/.3):-4,look:t<29?[1000,400]:t<29.5?[1000,700]:t<30.5?[1900,600]:t<31?[800,620]:[960,540],near:t<28.9?[250,620+Math.sin(t*7)*24,-20,0,'o']:undefined,far:t<28.9?[760,640+Math.cos(t*7)*24,-20,0,'o']:t>30.6?[690,900,20]:undefined});
  shade(1100,1012,120);per('do2',t,{x:1100,y:1012,s:.66,f:t<29.4?1:0,look:t<29.4?[800,600]:t<30.6?[1900,600]:[960,540],bd:t>29.4&&t<30.6?20:0})})};
// ---------- the general comes
const arrive=t=>{const k=cl((t-31.15)/.85),x=mix(2500,1330,k),sl=t>31.85&&t<32.15,re=t<32.0?0:Math.sin(cl((t-32.0)/1.05)*Math.PI);sh5(t,k<1?5:0,()=>{fieldP(t,{ml:[1400,500]});shade(800,1012,120);per('da3',t,{x:780,y:1010,s:.64,look:[1400,500],bd:-10});const y=1020;const go=k<1;
  rear(t,x,y,.95,re,1,()=>horseR(t,x,y,.95,{f:1,go,air:re,rider:riderG(t,{go,bd:re*20,look:undefined,far:t>32?[720,500+Math.sin(t*24)*50,-20,0,'o']:undefined})}));
  if(go)dust(t,x+220,1020,9,1.9);if(t>31.9)puff(1230,1020,(t-31.95)/.5,3.4,'#d9c79a');puff(1400,1020,(t-33.02)/.4,3,'#d9c79a')})};
// one soldier of the crowd
const SN=['ra','rb','rc'];
const so=(t,i,x,y,s,o={})=>{const h=o.go?Math.abs(Math.sin(t*(o.hz||9)+i*1.3))*(o.hop||40)*s:0;if(!o.noSh)shade(x,y,150*s,.24);if(o.spear)at(x+(o.f?-1:1)*-120*s,y-h,()=>{line(()=>{c.moveTo(0,-40*s);c.lineTo(0,-1240*s)},16*s);line(()=>{c.moveTo(0,-40*s);c.lineTo(0,-1240*s)},9*s,'#94673f');shape(()=>poly([[0,-1370*s],[34*s,-1235*s],[-34*s,-1235*s]]),'#dfe2dc',6*s)},(o.go?Math.sin(t*9+i)*.05:0));
 per(SN[i%3],t,{x,y:y-h,s,f:o.f,r:o.r??(o.go?Math.sin(t*(o.hz||9)+i*1.3)*4:0),off:i*.77,mute:o.mute??1,look:o.look,bd:o.bd,far:o.far,near:o.near,mod:o.mod,nt:o.nt,ft:o.ft})};
// ---------- the army brings him
const army=t=>{const k=cl((t-33.2)/1.7),X=mix(2350,1230,IO(k)),go=k<1,hz=11,stop=t>35.1;const pl=stop?t*6:0;
 sh5(t,go?5*Math.abs(Math.sin(t*hz)):0,()=>{D('field');
 const row=(n,y,s,dx,seed)=>{for(let i=0;i<n;i++){const x=X-420+dx+i*(255*s/.5);so(t,i+seed,x,y,s,{f:1,go:1,hz:go?hz:7,hop:go?46:26,spear:(i+seed)%2,look:stop?[1230,300]:[X-700,600],mod:q=>{const b=Math.max(0,Math.sin((t-33.5)*6.283+.4));q.mo=.25+b*.6;q.ms=.6;q.bt=-.4},far:[740,440+Math.sin(t*hz+i)*60,-20,0]})}};
 row(8,770,.36,60,0);row(7,850,.45,-30,4);
 // the shield with the baby
 const Y=612-Math.abs(Math.sin(t*hz))*14*(go?1:.5);
 row(3,945,.56,290,2);
 for(const [j,d] of [[0,-130],[1,130]])so(t,j,X+d,965,.56,{f:1,go:1,hz,hop:16,look:[X,300],near:[330,300,-10,0,'o'],far:[640,300,-10,0,'o'],nt:1,ft:2,mod:q=>{q.mo=.4;q.sw=.8}});
 at(X,Y,()=>{shape(()=>{c.moveTo(-235,-18);c.quadraticCurveTo(0,44,235,-18);c.lineTo(226,16);c.quadraticCurveTo(0,92,-226,16);c.closePath()},gL(0,-20,0,80,[0,'#d6503a'],[1,'#8f2a1e']),8);line(()=>{c.moveTo(-222,0);c.quadraticCurveTo(0,66,222,0)},7,'#e3b740')},Math.sin(t*hz)*.02);
 per('jb',t,{W:JB3,pac:1,x:X,y:Y+14,s:.56,f:1,look:t>35?[420,700]:[300,500],r:Math.sin(t*hz)*2,far:stop?[740,690+Math.sin(t*12)*36,-10]:undefined,bd:6*Math.sin(t*5)});
 // the horse changes sides and the general stays in the air
 const h=IO((t-35.35)/.95),hx=mix(330,760,h),go2=h>0&&h<1,fall=t>36.45?Math.min(1,((t-36.45)/.24)**2):0,gy=mix(700,1010,fall);
 horseR(t,hx,1030,.8,{go:go2,rider:t<35.35?riderG(t,{look:[1200,500],mute:1}):0});
 if(t>=35.35){const s=.62*.8;if(fall<1)shade(465,1034,70,.2);else shade(465,1034,110);per('gen',t,{x:465,y:gy+12,s,clip:fall<1&&t<36.45?undefined:undefined,look:t<36.1?[1100,500]:t<36.45?[465,1100]:[900,600],r:fall>=1?jolt(t,36.69,8,18,6):0,far:t<36.45?[760,800,20]:[700,860,20],near:t<36.45?[700,850,40]:[300,860,20],mod:q=>{if(t>36.1&&t<36.6){q.es=1.3;q.ps=.5;q.lid=-.1}q.sy*=1+jolt(t,36.69,-.25,24,7)}});puff(465,1034,(t-36.69)/.45,2.4,'#d9c79a')}
 })};
// ---------- Mom
const night=a=>al(a,()=>box(-60,-60,2040,1240,'#141a3a'));
const momC=t=>{const u=t-38.1;sh5(t,7*Math.exp(-u*5),()=>{D('field');night(.58);glow(960,560,760,'255,200,150',.28);per('aur',t,{x:960,y:1120,s:1.06,look:[960,560],near:undefined,far:undefined,hd:0})})};
const frozen=t=>{D('field');night(.34);const q=k=>{k.es=1.24;k.ps=.55;k.bt=-1;k.lid=-.1;k.ms=-.7;k.sw=1;k.mo=0;k.px=-16;k.py=4};for(let i=0;i<7;i++)so(t,i,620+i*190,800,.42,{f:1,look:[300,600],mod:q,spear:i%2});const tr=Math.sin(t*50)*2.5;for(let i=0;i<5;i++)so(t,i+1,470+i*260+tr,1010,.62,{f:1,look:[200,600],mod:q,near:i===1?[470,640,20,0,'o']:undefined,nt:i===1});per('jb',t,{W:JB3,pac:1,x:990,y:1040,s:.56,f:1,look:[200,500],mod:k=>{k.es=1.2;k.ps=.6;k.lid=0;k.bt=-1}})};
const sandalUp=t=>{D('field');night(.5);glow(1120,420,520,'255,214,120',.5*IO((t-40.3)/.4));const k=IO((t-40.15)/.55);per('aur',t,{x:880,y:1120,s:1.02,look:[1500,700],far:[mix(640,760,k),mix(1010,500,k),mix(20,-30,k),()=>at(0,0,()=>sandalG(0,-46,.82,-1.25)),0,-1.4]});if(t>40.7){const g=(t-40.7)/.4;if(g<1){const s=Math.sin(g*3.14);at(1165,300,()=>shape(()=>{for(let i=0;i<8;i++){const a=i/8*6.283,r=i%2?12:70;i?c.lineTo(Math.cos(a)*r,Math.sin(a)*r):c.moveTo(Math.cos(a)*r,Math.sin(a)*r)}c.closePath()},'#fffbe0',0),g*1.5,s*1.3)}}};
const scare=t=>{const u=t-41;cam(960,520,1.0+.12*K(u,0,6),()=>{D('field');night(.22);for(let i=0;i<4;i++)so(t,i+1,300+i*440,900,.56,{f:1,look:[200,600],mod:SCR,noSh:1});per('ra',t,{x:960,y:1230,s:1.28,f:1,look:[200,560],bd:Math.sin(t*44)*4,mod:q=>{q.es=1.3;q.ps=.5;q.bt=-1;q.lid=-.1;q.sw=1;q.hat=20+Math.sin(t*40)*5;q.mo=Math.max(q.mo,.3)},near:t<41.95?undefined:[420,620,20,0,'o'],far:t<41.95?[790,760+Math.sin(t*40)*5,-20,0,'p',-.1]:[690,620,20,0,'o'],nt:t>41.95,ft:t>41.95?2:undefined})})};
// everyone runs away
const RUNS=[];{let a=3;const rn=()=>{a=(a*16807)%2147483647;return a/2147483647};for(let i=0;i<34;i++){const L=i%3===0,y=790+rn()*280;RUNS.push({i,L,y,s:.34+(y-790)/280*.36,x:250+rn()*1420,v:620+rn()*520,d:rn()*.55+(i>24?1.1+rn()*.6:0),far:i>24})}RUNS.sort((p,q)=>p.y-q.y)}
const run=t=>{const u=t-42.55;cam(960,560,1.04,()=>{sh5(t,10*cl(3.4-u),()=>{D('field');
 const fl=(n,x0,y,s,v,d,o={})=>{const w=Math.max(0,u-d),x=x0+v*w,hz=17;const p=w>0;if(x<-260||x>2180)return;per(n,t,{x,y:y-(p?Math.abs(Math.sin(t*hz+x0))*62*s:0),s,f:v<0,r:p?Math.sin(t*hz+x0)*7:Math.sin(t*60)*1.2,bd:p?34:0,mod:SCR,mute:1,look:v<0?[x-900,y-300]:[x+900,y-300],near:o.near||[230,430+Math.sin(t*23+x0)*90,-20,0,'o'],far:o.far||[760,430+Math.cos(t*21+x0)*90,-20,0,'o'],off:x0*.01});if(p)puff(x-Math.sign(v)*70*s,y,(t*3+x0*.01)%1,2.4*s,'#d9c79a')};
 let g=0;for(const q of RUNS){if(!g&&q.y>905){g=1;// the general carries his horse

   fl('da3',1260,930,.58,-820,.75);fl('do2',1000,960,.6,880,.9)}
  const X0=q.far?(q.L?2150:-240):q.x;fl(SN[q.i%3],X0,q.y,q.s,(q.L?-1:1)*q.v*(q.far?1.5:1),q.d)}
 // the general carries his horse
 {const w=Math.max(0,u-.45),x=420+720*w,hp=w>0?Math.abs(Math.sin(t*17+420))*40:0;if(x<2300){fl('gen',420,1050,.64,720,.45,{near:[330,250,-10,0,'o',undefined,-90],far:[640,250,-10,0,'o',undefined,90]});at(x+30,1050-590-hp,()=>{c.scale(.7,.7);c.translate(-430,-420);const h=w>0?Math.floor(t*30)%12:12;D('ha'+h);D('hb'+h)},Math.sin(t*17)*.07)}}
 // he stays where he is
 if(u>1.6)per('jb',t,{W:JB3,pac:1,x:960,y:1035,s:.56,look:u%1<.5?[200,700]:[1800,700]});
 })})};
const alone=t=>{const u=t-45.9;cam(960,mix(560,620,IO(u/2)),mix(1,1.35,IO(u/2)),()=>{D('field');for(const [x,y,r,s] of [[330,900,.9,.42],[640,1040,-.7,.5],[1420,930,2.4,.42],[1620,1060,-.3,.52]]){shade(x,y+4,70*s*2);at(x,y-46*s,()=>{at(-476*s,-330*s,()=>D('ra_h'),0,s)},r)}for(let i=0;i<9;i++){const a=cl(u/2.2+i*.06);al(.34*(1-a),()=>{soft(200+i*190,980-a*130,190,90,'#e9dab4',.34*(1-a))})}
 const o=IO((t-46.62)/.25);shade(960,1037,90);per('jb',t,{W:{w:1,b:1,n:t<46.62?1:0},pac:pk(t),x:960,y:1035,s:.62,look:t<46.5?(u<.3?[200,800]:[1500,300]):[1400,200],far:o>0?[mix(640,800,o),mix(700,690,o),-14,()=>at(20-590*.9,-16-516*.9,()=>bigNose(),0,.9)]:undefined,bd:-4});if(t<46.6);})};
// everybody gets something back. not exactly the right thing
const calm=t=>{Cam(t,[960,560,1.0],[1010,600,1.16],48.1,4.4,()=>{D('field');
 shade(1130,1012,125);per('da3',t,{x:1130,y:1010,s:.68,look:[1130,700],bd:4,noHat:1,face:()=>{at(590,500,()=>at(-590,-516,bigNose),Math.PI)},over:()=>at(478,258,()=>at(-478,-650,()=>D('brd')),Math.PI),mod:q=>{q.px=6;q.py=14*Math.abs(Math.sin(t*.9))},hd:2*Math.sin(t*3)});
 shade(1440,1012,125);per('do2',t,{x:1440,y:1012,s:.66,f:1,look:[1130,500],over:()=>at(520,620,()=>at(-470,-330,()=>D('wig')),Math.PI,.86),mod:q=>{q.ms=-.5}});
 shade(830,1037,84);per('jb',t,{W:{},pac:1,x:830,y:1035,s:.56,f:1,look:t%2.2<1.4?[420,500]:[1100,400]});
 shade(500,1030,150);per('aur',t,{x:500,y:1030,s:.74,look:t<50.4?[800,800]:[960,540],far:[700,600+Math.sin(t*4)*10,-20,()=>sandalG(0,-46,.8,-1.3),0,-1.4],near:[330,860,-30]})})};
// ---------- school
const apple=(x,y,s=1,col='#c8342a',txt)=>at(x,y,()=>{shape(()=>{c.moveTo(0,-34);c.bezierCurveTo(-60,-60,-66,40,-14,42);c.bezierCurveTo(-4,36,4,36,14,42);c.bezierCurveTo(66,40,60,-60,0,-34)},col,6);al(.45,()=>shape(()=>c.ellipse(-22,-8,8,15,.4,0,7),'#fff',0));line(()=>{c.moveTo(0,-32);c.quadraticCurveTo(2,-52,12,-58)},7);shape(()=>c.ellipse(24,-50,16,8,-.4,0,7),'#6f9a3a',4);if(txt)words(txt,0,4,txt.length>5?20:26)},0,s);
const klass=(b1,o={})=>{D('class');const X=620,Y=160,W=680,H=340;soft(X+W/2,Y+H+14,W*.56,26,'#2a1a08',.4);box(X-20,Y-20,W+40,H+40,gL(0,Y-20,0,Y+H+20,[0,'#a8713f'],[1,'#6a4023']));box(X,Y,W,H,gL(X,Y,X+W,Y+H,[0,'#3f5a4b'],[1,'#2b4136']));for(let i=0;i<9;i++)soft(X+90+i*62,Y+60+(i*97)%230,90,26,'#dfe8dc',.07);box(X+20,Y+H+4,W-40,14,'#8a5730');box(X+W-120,Y+H-4,46,10,'#fff');words(b1,X+W/2,Y+(o.b2?120:170),o.sz||118,1,{ne:1,c:'#f4f1ea'});if(o.b2)words(o.b2,X+W/2,Y+242,58,1,{ne:1,c:'#e6d6a0'})};
const desk=(x,y,s=1)=>{shade(x,y+150*s,260*s,.22);at(x,y,()=>D('table1',-350,0,1),0,s)};
const kid=(t,n,x,y,s,o={})=>per(n,t,{x,y,s,f:1,look:[300,520],...o});
const class1=t=>Cam(t,[960,540,1.0],[1040,620,1.34],52.9,2.8,()=>{klass('2 + 2 = ?');const tr=Math.sin(t*46)*1.6;
 per('te1',t,{x:330+tr,y:1000,s:.78,near:undefined,far:[740,560+Math.sin(t*40)*6,-20,()=>{line(()=>{c.moveTo(0,40);c.lineTo(0,-150)},14);line(()=>{c.moveTo(0,40);c.lineTo(0,-150)},8,'#b8834f')}],look:[1060,700],bd:-10});
 kid(t,'pu1',1440+tr,905,.5,{look:[1060,700],bd:-26});kid(t,'pu2',1740-tr,905,.5,{look:[1060,700],bd:-30});desk(1440,800,.5);desk(1740,800,.5);
 kid(t,'mar',1560+tr,1010,.62,{look:[1060,700],bd:-20});desk(1560,895,.62);
 kid(t,'jk',1060,1010,.68,{f:1,look:[520,500]});desk(1060,880,.72);apple(1160,870,.9)});
const teach=t=>push(t-55.7,360,560,1.55,()=>{klass('2 + 2 = ?');const tr=Math.sin(t*46)*1.4;per('te1',t,{x:400+tr,y:1060,s:.94,near:undefined,far:[760,520+Math.sin(t*40)*6,-20,0,'p',-.5],look:[1300,760],mod:q=>{q.sw=1}})},.04);
const five5=t=>cam(1060,690,1.95,()=>{klass('2 + 2 = ?');per('jk',t,{x:1060,y:1030,s:.82,f:1,look:[300,600]});desk(1060,880,.86);apple(1190,868,1.05)});
const think4=t=>{const w=t>58.75;cam(mix(420,520,IO((t-58.6)/.4)),500,1.42,()=>{klass(t>59.02?'2 + 2 = 5':'2 + 2 = ?');const tr=Math.sin(t*52)*2.4;per('te1',t,{x:430+tr,y:1060,s:.94,look:t<58.45?[1300,760]:t<58.75?[960,300]:t<59.1?[1100,330]:[1300,760],far:w&&t<59.25?[810,470+Math.sin(t*44)*26,-20,()=>box(26,-22,26,11,'#fff')]:t>59.3?[760,640+Math.sin(t*12)*14,-20,0,'o']:undefined,mod:q=>{q.sw=1.1;if(t<58.7){q.es=1.2;q.ps=.6}},near:undefined})})};
const four=t=>{const g=t>61.15;sh5(t,g&&t<61.4?6:0,()=>Cam(t,[1300,640,1.3],[1260,650,1.42],60.3,2.4,()=>{klass('2 + 2 = 5');const G=q=>{if(g){q.es=1.26;q.ps=.5;q.mo=t<61.9?.8:.1;q.bt=-1;q.lid=-.1}};
 kid(t,'pu1',1330,880,.46,{look:g?[1560,700]:[500,500],mod:G});kid(t,'pu2',1800,880,.46,{look:g?[1560,700]:[500,500],mod:G});desk(1330,785,.46);desk(1800,785,.46);
 kid(t,'mar',1590,1010,.66,{look:t<61.5?[500,500]:[1060,800],near:undefined,far:t<61.5?[720,560+Math.sin(t*16)*16,-20,0,'p',-1.2]:[690,900,20],r:t<61.4?Math.sin(t*12)*2:Math.sin(t*50)*1.2});desk(1590,890,.64);
 const k=IO((t-61.5)/.8);kid(t,'jk',1060,1010,.7,{f:t<61.95,look:t<61.5?[400,500]:t<61.95?[700,760]:[1590,700],hd:t>61.95?4:0});desk(1060,880,.74);apple(1170,870,.92)}))};
const fan=t=>push(t-62.85,1060,640,1.34,()=>{klass('2 + 2 = 5');const f=Math.sin(t*7);per('te1',t,{x:420,y:1000,s:.72,look:[1060,700],near:[400,620+Math.abs(Math.sin(t*9))*40,20,0,'o'],far:[620,640-Math.abs(Math.sin(t*9))*40,20,0,'o'],mod:q=>{q.sw=1}});
 kid(t,'mar',1400,1000,.66,{near:undefined,look:[1060,500],r:f*3,far:[730,690+f*50,-20,()=>at(0,0,()=>{line(()=>{c.moveTo(0,50);c.lineTo(0,-170)},16);line(()=>{c.moveTo(0,50);c.lineTo(0,-170)},9,'#8a9a4a');for(let i=-4;i<5;i++)shape(()=>c.ellipse(Math.sin(i*.33)*100,-170-Math.cos(i*.33)*100,20,98,i*.33,0,7),i%2?'#8fbc58':'#76a346',5)},f*.34)]});
 kid(t,'jk',1000,1010,.78,{f:0,look:t<64.6?[960,520]:[1400,600]});desk(1000,870,.84);for(let i=0;i<5;i++)apple(900+i*52,i%2?826:862,.85)},.05);
const report=t=>{const S=[['MATH',65.55],['HISTORY',65.9],['MUSIC',66.25],['SHARING',66.6]];push(t-64.95,960,540,1,()=>{const g=gL(0,0,0,1080,[0,'#8a5730'],[1,'#5f3a1f']);box(-60,-60,2040,1200,g);for(let i=0;i<8;i++){box(-60,i*150,2040,5,'rgba(40,18,6,.5)');box(-60,i*150+5,2040,3,'rgba(255,210,150,.12)')}for(let i=0;i<40;i++)soft((i*337)%1920,(i*191)%1080,160,7,i%2?'#c98a52':'#3a1f0c',.18);
 const jx=S.reduce((a,q)=>a+jolt(t,q[1],9,60,12),0);soft(970,600,760,470,'#1a0a02',.5);page(960,540+jx,1280,900,-.012,()=>{words('JULIUS',-560,-345,112,1,{ne:1,c:INK,al:'left'});words('SCHOOL OF ROME',-556,-262,44,1,{ne:1,c:'#8a6a3c',al:'left'});line(()=>{c.moveTo(-570,-215);c.lineTo(570,-215)},6);at(440,-320,()=>{shape(()=>c.rect(-90,-86,180,172),'#bcdde6',6);c.save();c.beginPath();c.rect(-87,-83,174,166);c.clip();per('jk',t,{still:'smug',x:0,y:182,s:.3,near:0,far:0});c.restore()});S.forEach(([n,a],i)=>{const y=-130+i*138;words(n,-560,y,84,1,{ne:1,c:INK,al:'left'});line(()=>{c.moveTo(-60,y+30);c.lineTo(300,y+30)},3,'#b9a27a');if(t>a)at(430,y,()=>{shape(()=>c.roundRect(-118,-54,236,108,16),'rgba(200,52,42,.12)',9,'#c8342a');words('10/10',0,4,78,1,{ne:1,c:'#c8342a'})},-.08+i*.05,mix(1.9,1,K(t,a,4)))})});
 // the shaking hand of the teacher
 const i=S.findIndex(q=>t<q[1]+.18),q=i<0?S[3]:S[i],yy=540-130+(i<0?3:i)*138,d=i<0?1:cl(Math.abs(t-q[1])/.14),X=1480+d*90+(i<0?IO((t-66.8)/.4)*500:0)+Math.sin(t*50)*4,Y=yy+110+d*40+Math.cos(t*47)*4;line(()=>{c.moveTo(2000,1180);c.quadraticCurveTo(1800,Y+190,X+60,Y+40)},64);line(()=>{c.moveTo(2000,1180);c.quadraticCurveTo(1800,Y+190,X+60,Y+40)},50,'#d8c69a');at(X,Y,()=>{shape(()=>c.roundRect(-70,-110,110,60,12),'#8a5730',7);shape(()=>c.roundRect(-36,-60,44,70,10),'#b8834f',7);at(56,34,()=>hand10(0,0,-2.3,'#eec0a0'),0,2.6)},-.1)},.03)};
const guards=t=>push(t-66.95,550,600,1.3,()=>{klass('2 + 2 = 5');const q=k=>{k.lid=.9;k.bt=.9;k.ms=-.6};so(t,1,215,985,.72,{look:[560,700],mod:q,spear:1});so(t,2,885,985,.72,{f:1,look:[560,700],mod:q,spear:1});const tr=Math.sin(t*54)*2.6;per('te1',t,{x:550+tr,y:1060,s:.84,look:t<67.6?[800,420]:t<68.1?[260,420]:[640,560],mod:k=>{k.sw=1.2;k.ms=.9;k.bt=-1;k.es=1.16;k.ps=.65},near:undefined,far:[700,660+Math.sin(t*50)*6,-10,0,'o']})},.04);
const later=t=>Cam(t,[1000,560,1.06],[1040,580,1.14],69,3.4,()=>{klass('ROME = ?',{b2:'20 YEARS LATER'});per('te2',t,{x:360,y:1010,s:.8,near:undefined,far:[740,600+Math.sin(t*9)*12,-20,()=>{line(()=>{c.moveTo(0,70);c.lineTo(0,-130)},14);line(()=>{c.moveTo(0,70);c.lineTo(0,-130)},8,'#b8834f')}],look:[1400,560],r:Math.sin(t*3)*1.5});shade(1500,1040,200);per('jc',t,{x:1500,y:1040,s:.9,f:1,look:[380,560],face:pac(1,t)});desk(1500,900,1.06);[['GAUL','#5f8fc0'],['SPAIN','#d9a93c'],['ITALY','#c0402e'],['EGYPT','#d98a4a']].forEach(([n,k],i)=>apple(1500+(i-1.5)*128,884,1.3,k,n))});
const mine=t=>push(t-72.45,1400,585,1.5,()=>{klass('ROME = ?');const k=t<72.72?1:1-E3((t-72.72)/.2);per('jc',t,{x:1400,y:1040,s:.96,f:1,look:[1390,420],far:[652,898,0],face:pac(k,t)})},.1);
const title=(t,u)=>{const k=IO((u-.55)/.5),Z=[[960,-20],[900,140],[1010,280],[920,430],[1000,590],[910,760],[990,900],[940,1100]];const half=s=>{c.save();c.translate(s*k*170,k*30*s);c.rotate(s*k*.05);c.beginPath();poly([[s<0?-900:2820,-300],...Z.map((q,i)=>i?q:[q[0],-300]),[s<0?-900:2820,1400]]);c.clip();mcam(12.5,41.8,.72,()=>{gmap({f:()=>{for(const r of ['rome','gaul','spain','prov','greece','asia','africa','egypt'])region(r,'#c0402e',.8)}})});c.restore()};box(0,0,1920,1080,'#1a0f0c');sh5(t,u>.35?12*Math.exp(-(u-.35)*3):0,()=>{half(-1);half(1);if(u>.35)line(()=>{const n=Math.ceil(cl((u-.35)/.2)*Z.length);Z.slice(0,Math.max(2,n)).forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q))},k>.05?.01:14)});if(u>1){al(.35*IO((u-1)/.3),()=>box(0,0,1920,1080,'#1a0f0c'));slam(t,t-u+1.05,'JULIUS CAESAR',960,400,215);if(u>1.5)words('THE MAN WHO BROKE ROME',960,600,108,BK(u,1.5));if(u>2.1)per('jb',t,{pac:1,x:960,y:mix(1420,1100,BK(u,2.1,9)),s:.56,look:[960,300]})}};
// ---------- the film
CP={c7:[960,985,130],j1:[960,985,130],j2:[960,985,130],j3:[960,985,130],c2:[960,985,120],g2:[960,985,120],s1:[960,985,124],w2:[960,150,180],w1:[960,985,120]};
film([
[0,t=>Cam(t,[700,650,1.3],[640,700,1.5],.1,4.4,()=>birth(t))],
[born,t=>Cam(t,[960,540,1.0],[960,545,1.0],4.6,1,()=>birth(t))],
[6.9,t=>Cam(t,[1230,660,1.5],[1290,660,1.68],6.9,2.4,()=>birth(t))],
[9.4,t=>{const k=IO((t-9.42)/.12);solo(t,{},2.15+.35*IO((t-9.4)/1.4),{dark:k,look:[1416,520],r:-.03})}],
[10.95,t=>Cam(t,[1290,640,1.62],[1300,640,1.72],11,2.2,()=>show(t,'doc',J,{a:11}))],
[13.3,t=>dadC(t,'da2',{z:1.5+.14*IO((t-13.95)/.4),look:t<13.95?[1700,640]:t<14.3?[1010,760]:t<15.1?[960,700]:[1600,640],near:t>14.28?[mix(480,566,IO((t-14.28)/.14)),mix(820,t<15?556+Math.sin(t*30)*22:600,IO((t-14.28)/.14)),60,0,t<15?'o':0,t<15?-.9:-.6,-110]:undefined,nt:t>14.28,far:t>14.5&&t<15.1?[700,570+Math.cos(t*30)*22,20,0,'o',-1.9,110]:undefined,ft:t>14.5&&t<15.1?2:undefined,bd:jolt(t,14.3,-30,13,4)})],
[16.85,t=>solo(t,J,2.1,{look:t<17.9?[1100,560]:[1416,560],hd:jolt(t,17.05,9,16,5)})],
[18.25,t=>cam(430,690,1.95,()=>{D('room');bed9(t,{big:-1.35,near:[330,700+Math.sin(t*9)*10,-20,0],far:0,look:[1400,500],hd:-8+6*Math.sin(t*7),bd:Math.sin(t*7)*8});for(let i=0;i<5;i++){const a=(t*.8+i*.2)%1;al(1-a,()=>at(400+i*46+Math.sin(t*4+i)*16,590-a*190,()=>shape(()=>{c.moveTo(0,16);c.bezierCurveTo(-34,-8,-18,-30,0,-10);c.bezierCurveTo(18,-30,34,-8,0,16)},'#e0505a',4),0,.7+.3*Math.sin(i)))}})],
[19.95,t=>Cam(t,[1290,640,1.66],[1300,640,1.76],20,1.6,()=>show(t,'doc',JW,{a:20}))],
[21.65,t=>{const s=t>22.25,k=IO((t-22.25)/.13);dadC(t,'da3',{cy:mix(570,560,k),z:1.5+.1*IO((t-22.1)/.4),look:t<22.05?[1700,640]:t<22.3?[960,120]:t<22.85?[960,300]:[1500,560],near:s&&t<22.85?[mix(480,330,k),mix(800,330+Math.sin(t*34)*18,k),-10,0,'o',-.5,-190*k]:t>22.85?[300,640+Math.sin(t*14)*26,-20,0,'o']:undefined,far:s&&t<22.85?[mix(640,640,k),mix(800,322+Math.cos(t*34)*18,k),-10,0,'o',-2.6,190*k]:t>22.85?[780,620+Math.cos(t*14)*26,-20,0,'o']:undefined,nt:s&&t<22.85,ft:s&&t<22.85?2:undefined,bd:jolt(t,22.3,-26,13,4)+(t>22.9?16:0)})}],
[24.25,t=>cam(960,580,1.55,()=>{D('room');shade(960,1010,190);const k=IO((t-24.75)/.25);per('do2',t,{x:960,y:1010,s:.9,look:t<24.75?[700,560]:t<25.15?[960,760]:[1800,720],near:k>0?[mix(480,540,k),mix(850,640+Math.sin(t*18)*8,k),60,0,'o',-.9,-90]:undefined,nt:k>.3,bd:jolt(t,25.15,18,12,4)})})],
[25.45,t=>solo(t,JB3,2.1,{look:t<26.4?[1100,560]:[1416,560],hd:jolt(t,25.66,9,16,5)})],
[26.8,t=>Cam(t,[760,620,1.35],[860,570,1.08],28.6,.6,()=>away(t))],
[31.1,t=>Cam(t,[1000,560,1.05],[1250,520,1.3],31.6,.6,()=>arrive(t))],
[33.2,t=>Cam(t,[1000,540,1.02],[t<35.4?1080:800,570,1.12],t<35.4?33.6:35.4,t<35.4?1.6:1,()=>army(t))],
[36.35,t=>Cam(t,[560,700,1.5],[560,760,1.62],36.4,.5,()=>army(t))],
[38.1,t=>push(t-38.1,960,500,1.12,()=>momC(t),.16)],
[39.35,t=>push(t-39.35,900,620,1.1,()=>frozen(t),.06)],
[40.1,t=>push(t-40.1,980,500,1.1,()=>sandalUp(t),.14)],
[41.0,scare],
[42.55,run],
[45.9,alone],
[48.1,calm],
[52.6,class1],[55.7,teach],[57.25,five5],[58.1,think4],[60.25,four],[62.85,fan],[64.95,report],[66.95,guards],[68.8,later],[72.45,mine],
[73.95,(t,u)=>title(t,u)]
]);FA=[];go10();
}
