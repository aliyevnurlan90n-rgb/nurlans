// test scenes: opening + Wilhelm, identity check, dog ending. Every scene runs on absolute film time.
const TT={a:0,a2:2.5,a3:3.42,a4:5.0,a5:6.42,b:7.15,c:10.62,d:12.1,d2:13.72,e:15.15,e2:18.02,e3:19.12,e4:20.95,e5:22.1,e6:23.75,f:25.75,f2:28.3,f3:30.0,f4:31.15,f5:31.92,f6:33.15,end:34.5};
// film order: [id, seconds in the film, local start, local end]. Old scenes keep their own clock, it just runs a bit faster. New scenes (scenes2.js) count from 0.
const SH=[['a',2.15,0,2.42],['a2',.78,2.5,3.36],['a3',1.35,3.42,4.9],['a4',1.3,5.0,6.41],['a5',.65,6.42,7.12],
 ['b',2.85,7.15,10.5],['c',1.2,10.62,12.05],['d',1.25,12.1,13.7],['d2',1.05,13.72,14.95],
 ['g1',1.25],['g2',1.3],['g3',1.5],['g4',.5],['h1',1.4],['h2',2.05],['h3',1.6],['h4',1.15],
 ['i1',1.4],['i2',1.45],['i3',2.5],
 ['e',2.45,15.15,17.95],['e2',.75,18.1,19.02],['e3',1.3,19.3,20.92],['e4',.9,20.98,22.02],['e5',1.3,22.1,23.7],['e6',1.25,23.9,25.4],
 ['j1',2.35],['j2',1.45],['j3',.95],['j4',1.1],['j5',1.85],
 ['k1',.95],['k2',2.05],['k3',1.5],
 ['l1',1.75],['l2',1.3],['l3',.9],
 ['f',2.0,25.75,28.27],['f2',1.45,28.3,29.97],['f3',.95,30.0,31.13],['f4',.62,31.15,31.9],['f5',1.0,31.92,33.1],['f6',1.15,33.15,34.5]];
const AT={};let FEND=0;for(const s of SH){AT[s[0]]=FEND;FEND+=s[1]}FEND=Math.round(FEND*30)/30;
// who speaks when: [line, shot, seconds after the start of that shot]
SAY=[['p1','a',.4],['s1','a2',.04],['p2','a3',.1],['s2','a4',.05],['n1','b',.03],['n2','c',.05],['n3','d',.03],['n6','g1',.03],['w3','g3',.28],['w4','h1',.02],['w5','h2',.02],['w6','h3',.08],['w7','h4',.02],['n7','i1',.02],['n8','i3',.02],['w8','i3',1.28],['m1','e',.05],['s3','e3',.28],['w1','e4',.14],['s4','e5',.2],['n9','j1',.02],['t1','j2',.03],['w9','j3',.02],['wa','j4',.04],['t2','j5',.08],['na','k1',.02],['nb','k2',.0],['s5','k3',.1],['nc','l1',.02],['nd','l2',.02],['n4','f',.03],['n5','f2',.05],['w2','f4',.06]].map(([l,s,o])=>[l,+(AT[s]+o).toFixed(3)]);
const CAP=[['p1',[[0,'You helped a man'],[4,'rob the town hall?']]],['s1',[[0,'Yes, sir.']]],['p2',[[0,"WHY DIDN'T YOU",1],[3,'STOP HIM?',1]]],['s2',[[0,'He told us not to.']]],['n1',[[0,'Germany. 1906.'],[4,'This is Wilhelm Voigt.'],[8,'A shoemaker.']]],['n2',[[0,"He wasn't a captain."]]],['n3',[[0,'But he knew where'],[4,'to buy the clothes.']]],['m1',[[0,'Has ANYONE checked'],[3,"if he's actually a captain?"]]],['s3',[[0,'Sir, are you a captain?']]],['w1',[[0,'Yes.']]],['s4',[[0,"We've checked."]]],['n6',[[0,'So he bought a'],[4,'secondhand uniform'],[6,'and tried something.']]],['w3',[[0,'Attention!']]],['w4',[[0,'Turn around.']]],['w5',[[0,'Stand on one leg.']]],['w6',[[0,'Oh.'],[1,'This is dangerous.']]],['w7',[[0,'Follow me!']]],['n7',[[0,'He took real soldiers'],[4,'to Köpenick,'],[6,'walked into the town hall,']]],['n8',[[0,'and arrested the mayor.']]],['w8',[[0,"You're under arrest."]]],['n9',[[0,'Then he ordered the treasurer'],[5,"to hand over the town's money."]]],['t1',[[0,'Wait.'],[1,'Are you robbing us?']]],['w9',[[0,'Of course not.']]],['wa',[[0,"Here's a receipt."]]],['t2',[[0,'Oh, thank God.']]],['na',[[0,'And the soldiers?']]],['nb',[[0,'They were still guarding'],[4,"the place he'd just robbed."]]],['s5',[[0,'Nobody gets past us.']]],['nc',[[0,'Ten days later,'],[3,'Wilhelm was caught.']]],['nd',[[0,'In 1908,'],[4,'the Kaiser pardoned him.']]],['n4',[[0,'Turns out,'],[2,'nobody was following'],[5,'Wilhelm.']]],['n5',[[0,'They were following'],[3,'the hat.']]],['w2',[[0,'Sit.']]]];
const CUT=[...Object.values(AT),FEND];
const caption=t=>{for(const [id,P] of CAP){const a=SAY.find(q=>q[0]===id)[1],l=LN[id];for(let i=0;i<P.length;i++){const s=a+(l.wd[P[i][0]]||0)-.02,e=i+1<P.length?a+l.wd[P[i+1][0]]-.02:Math.min(a+l.d+.22,...CUT.filter(q=>q>a+l.d-.05));if(t<s||t>=e||SAY.some(z=>z[1]>a&&t>=z[1]-.02))continue;const big=P[i][2],z=big?104:74;c.font=`700 ${z}px Talk`;c.textAlign='center';c.lineJoin='round';const k=.94+.06*EZ.o(cl((t-s)/.09));at(540,1530,()=>{const w=c.measureText(P[i][1]).width,m=Math.min(1,960/w);c.scale(m,m);c.strokeStyle=INK;c.lineWidth=big?26:20;c.strokeText(P[i][1],0,0);c.fillStyle=big?'#ffd84d':'#fff';c.fillText(P[i][1],0,0)},0,k)}}};
// camera: world point in the middle of the picture, zoom, tilt; hit = shake after a bang
const shot=(x,y,z,f,r=0)=>{c.save();c.translate(540,960);c.rotate(r);c.scale(z,z);c.translate(-x,-y);f({x,y,z});c.restore()};
const hit=(t,a,s=14,d=.32)=>{const u=t-a;return u<0||u>d?0:Math.sin(u*70)*s*(1-u/d)**2};
const thud=(t,a,h=40,d=.3)=>{const u=(t-a)/d;return u<0||u>1?0:-Math.sin(u*Math.PI)*h};
const PH=.1;// hand on the brow
const sal=(n,yw=.4)=>{const g=CH[n];return [-g.W*(.93-.1*Math.abs(yw)),-g.len-g.H*(g.lead?.42:.36),'flat',-.62,-1]};
const attn=n=>({A:rest(n,-1,8,0,'flat'),B:rest(n,1,-8,0,'flat'),hp:-.15});
// marching or walking: hands swing against the feet
const swing=(n,x,S0,dir,a=52)=>{const g=CH[n],p=Math.cos((x*dir/S0)*6.283)*a*dir,y=-g.len+34+(g.arm[0]+g.arm[1])*.95;return {A:[-g.sh-4-p,y-Math.abs(p)*.22,'fist',null,1],B:[g.sh+4+p,y-Math.abs(p)*.22,'fist',null,-1]}};
const backHead=(x,y,s)=>at(x,y,()=>{const g=CH.so;S('M-96,320 C-92,140 -88,40 -46,-8 L46,-8 C88,40 92,140 96,320Z','#3f5f92',7);S('M-50,-20 L50,-20 L62,14 Q0,34 -62,14Z','#a9342f',6);S(headPath(g,2,0),g.sk,7);mane(g,1,{id:'bk',a0:-118,a1:118,v:12,curl:13,e:[[-.84,-.3],[-.6,-.14],[-.3,-.1],[0,-.14],[.3,-.1],[.6,-.14],[.84,-.3]],len:16,st:40});at(0,g.hy,()=>HAT.krat(g,0,900),0,g.hs,1)},0,s);
const chairB=(x,y)=>{S(RR(x-104,y-330,208,350,26),'#6e4526',7.5);S(RR(x-78,y-302,156,200,18),'#8d5f3a',6)};

// ---- police room: officer left, soldier right, desk between us and them
const DK=-140;
const police=(t,cam)=>{put('police','back',cam);lamp(t,t<1.4?Math.sin(t*7)*.05*Math.exp(-t*1.4):hit(t,3.9,.05,.6));
 chairB(268,-10);
 if(!(t>=TT.a3&&t<TT.a4))act('so',t,{x:268,y:8},[[0,{yaw:-.5,by:-.35,gx:-.35,gy:-.15,...attn('so')}],[5.86,{A:sal('so',-.5),hp:-.3,az:2},.16,'o'],[6.3,{gx:-.3}]],[[0,'sincere'],[5.8,'proud',.25]]);
 const L=[[0,{yaw:.5,by:.3,gx:.55,gy:.1,lean:.02,A:[-170,-230,'grip',null,1],B:[170,-230,'fist',null,-1],hr:0}],[.36,{A:[-118,-62,'fist',null,1],B:[128,-62,'fist',null,-1],lean:.1,hy:16},.1,'i'],[.5,{lean:.06,hy:0},.3],[1.35,{lean:.15,yaw:.66,hr:.05,B:[176,-138,'open',-.25,-1]},.28,'b'],[2.3,{lean:.02,yaw:.5,hr:-.03,B:[132,-62,'fist',null,-1]},.3],
  [3.44,{A:[-150,-310,'fist',null,-1],B:[178,-360,'fist',null,1],lean:-.05,hy:-10,hp:-.35},.18],[3.84,{A:[-120,-62,'fist',null,1],B:[130,-62,'fist',null,-1],lean:.24,hy:22,hp:.05},.09,'i'],[4.05,{lean:.18,hy:8},.25],[4.3,{B:[150,-272,'open',-1.1,-1],A:[-160,-272,'open',-2.05,1],hr:.07},.22,'b'],[5.0,{lean:.03,hy:0,hr:0,hp:0,A:[-118,-62,'fist',null,1],B:[128,-62,'rel',null,-1]},.3],[6.55,{hp:.5,hr:.04},.5]];
 act('po',t,{x:-268,y:12},L,[[0,'furious'],[.5,'confused',.3],[1.5,'suspicious',.3],[2.45,'angry',.25],[3.4,'furious',.12],[5.0,'angry',.2],[6.3,'blank',.12],[6.62,'shut',.34]]);
 put('police','light',cam);at(0,DK,()=>put('police','desk',cam));
 const j=thud(t,3.93,70,.36);const fl=cl((t-.3)/.14);if(t>.3)at(62,DK+4-(1-fl*fl)*230+thud(t,.45,34,.22),()=>sack(1),t<.68?hit(t,.45,.05):0);at(-436,DK+5+j*1.1+thud(t,.45,18,.2),()=>coffee(1.1),j*-.004);if(t>.3)at(-66,DK-2-(1-fl*fl)*230+thud(t,.47,46,.26)+j*.35,()=>pick(.74,.3),-.02+thud(t,.47,.2,.26)*.01)};

// ---- workshop
const work=(t,cam)=>{put('work','back',cam);const u=t-TT.b,T=[.42,1.02,1.62,2.55],L=[[0,{yaw:.3,by:.2,lean:.07,gx:.2,gy:.75,hp:.42,az:2,A:[-130,-150,'grip',-.7,1],B:[192,-88,'rel',2.5,-1]}]];for(const h of T)L.push([h-.24,{A:[-142,-204,'grip',-1.0,1],hr:-.03},.17,'o'],[h-.05,{A:[40,-150,'grip',1.56,1],hr:.03},.07,'i'],[h+.06,{A:[26,-158,'grip',1.25,1]},.12]);
 L.push([2.8,{A:[-92,-110,'grip',-.35,1],gy:-.05,gx:.45,hp:0,yaw:.5,lean:.03},.4]);L.sort((a,b)=>a[0]-b[0]);act('wil',u,{x:-20,y:6,pA:()=>hammer(.86)},L,[[0,'tired'],[2.85,'deadpan',.3]]);
 at(0,DK,()=>put('work','bench',cam));const k=T.reduce((a,h)=>a+thud(u,h,-6,.12),0);at(130,DK-99+k,()=>at(0,0,()=>boot(.7),Math.PI),0,-1,1);
 for(const h of T){const v=(u-h)/.2;if(v>0&&v<1)for(const a of [-2.3,-1.7,-1.1])Ln(`M${140+Math.cos(a)*(26+v*30)},${DK-130+Math.sin(a)*(26+v*30)} l${Math.cos(a)*16*(1-v)},${Math.sin(a)*16*(1-v)}`,6,'#fff3c4')}};

// ---- street: everybody greets the captain, nobody sees Wilhelm
const street=(t,cam)=>{put('street','sky',cam,.5);put('street','back',cam);const u=t-TT.c,x=-660+u*760,S0=250;
 const greet=(n,X,Y,s,a,K)=>act(n,u,{x:X,y:Y,s},[[0,{yaw:-.15,by:-.25,gx:-.3}],[a-.18,{yaw:-.55,gx:-.7},.14],[a,{A:sal(n,-.3),hp:-.2,az:2},.14,'o'],[a+.3,{yaw:.5,gx:.6},.45]],[[0,K],[a-.1,'sincere',.15]]);
 greet('lad',-290,92,.86,.3,'neutral');greet('gen',30,92,.88,.66,'deadpan');put('street','lamp',cam);
 const sw=swing('off',x/.98,S0,1,60);per('off',t,{x,y:190,s:.98,walk:x/.98,S0,lift:34,q:{...D0,yaw:.62,by:.6,gx:.4,hp:-.3,lean:-.02,...sw},f:ex('confident')});
 act('wil',u,{x:330,y:430,s:1.1,pB:()=>at(30,34,()=>boot(.62,'#6e4023'),.25)},[[0,{yaw:-.6,by:-.3,gx:-.7,lean:-.05,B:[86,-40,'grip',.2,-1]}],[.7,{yaw:.1,gx:.2},.3],[1.0,{yaw:.62,gx:.8},.3]],[[0,'tired'],[1.05,'deadpan',.2]])};

// ---- clothes shop: a customer salutes an empty uniform
const shop=(t,cam)=>{put('shop','back',cam);const u=t-TT.d,X=-560+300*sm(u/.55),moving=u<.55;mannequin(40,120,1.02,t);
 act('old',u,{x:X,y:175,s:1,...(moving?{walk:X,S0:170}:{})},[[0,{yaw:.5,by:.45,gx:.5}],[.6,{gy:-.25,hp:-.2},.14],[.76,{A:sal('old',.5),hp:-.35,sq:1.02,az:2},.13,'o']],[[0,'neutral'],[.55,'shocked',.14],[.85,'sincere',.2]]);
 act('wil',u,{x:356,y:190},[[0,{yaw:-.55,by:-.3,gx:-.9,gy:0,lean:-.05,nb:1,A:[-40,-70,'rel',null,1],B:[46,-66,'rel',null,-1]}],[1.72,{gx:-.9,gy:-.05}],[1.98,{gx:-.42,gy:-.05},.34],[2.42,{yaw:-.42,hr:-.06,gx:-.5},.35],[2.72,{hp:-.12},.3]],[[0,'tired'],[.9,'confused',.2],[1.75,'deadpan',.2],[2.2,'suspicious',.25],[2.5,'sly',.4]])};

// ---- mayor's office
const DX=560;const mayorTop=(t,K,F)=>{c.save();c.beginPath();c.rect(X0,Y0,WW,DK+4-Y0);c.clip();act('may',t,{x:DX,y:20,noshadow:1},K,F);c.restore()};
const CAPK=[[15,{nb:1,yaw:.5,by:.4,gx:.5,hp:-.2,A:[-96,-62,'fist',null,1],B:rest('cap',1)}],[19.55,{yaw:-.45,gx:-.5},.3],[21.02,{yaw:-.12,gx:-.1,hp:-.25},.2],[22.4,{yaw:.5,gx:.5},.3],[24.05,{B:[22,-176,'rel',-1.9,-1],A:[-26,-172,'rel',-1.25,1],hp:.1,gy:.6,yaw:.2},.3],[24.45,{B:[30,-150,'rel',-1.9,-1],A:[-34,-150,'rel',-1.25,1]},.16],[24.7,{B:[22,-180,'rel',-1.9,-1],A:[-26,-178,'rel',-1.25,1]},.16],[25.1,{gy:0,hp:-.25,yaw:.4,A:[-96,-62,'fist',null,1],B:rest('cap',1)},.3]];
const CAPF=[[15,'confident'],[18.4,'deadpan'],[19.6,'suspicious',.2],[20.9,'deadpan',.15],[22.0,'confident',.3]];
const MAYK=[[15,{yaw:-.35,by:-.25,gx:-.4,A:[-120,-68,'rel',null,1],B:[124,-68,'rel',null,-1]}],[15.34,{A:[-176,-232,'open',-2.2,1],B:[176,-232,'open',-.95,-1],lean:-.03},.18,'b'],[16.0,{yaw:.3,gx:.4,hr:.05},.2],[16.45,{B:[40,-76,'rel',null,-1],A:[-196,-188,'point',3.05,1],yaw:-.55,gx:-.7,hr:-.05,lean:-.1},.18,'b'],[17.3,{A:[-184,-220,'open',-2.4,1],B:[150,-200,'open',-.8,-1],hr:.04},.2],[18.1,{A:[-120,-68,'rel',null,1],B:[124,-68,'rel',null,-1],lean:0},.3],[22.6,{gx:-.6,yaw:-.45},.2],[24.0,{hp:.5,gy:.6,yaw:-.2,lean:-.04},.3],[24.2,{hy:268,lean:-.13,hr:-.16,hp:1,A:[-196,-336,'rel',-2.9,1],B:[176,-336,'rel',-.2,-1]},.62,'i'],[24.86,{hy:254},.07],[24.93,{hy:268},.1]];
const MAYF=[[15,'shocked'],[15.3,'angry',.12],[16.1,'nervous',.2],[16.5,'furious',.15],[18.0,'angry',.2],[22.3,'blank',.15],[23.9,'despair',.35]];
const office=(t,cam)=>{put('office','back',cam);
 const look=(n,X,Y,s,yw,a,f0,f1)=>act(n,t,{x:X,y:Y,s},[[18,{yaw:.3,by:.2,gx:.3,...attn(n)}],[a,{gx:yw>0?.95:-.95},.12],[a+.16,{yaw:yw},.22],[a+.6,{gx:-yw*.9},.14],[a+.76,{yaw:-yw*.8},.2]],[[18,f0],[a,f1,.2]]);
 if(t<TT.e3+.01&&t>=TT.e2){look('thin',-770,60,.98,.6,18.2,'deadpan','suspicious');look('mus',-520,56,.98,-.6,18.3,'deadpan','confused');look('fat',-250,64,.98,-.6,18.16,'neutral','confused');look('sho',-690,250,1,.55,18.34,'blank','confused')}
 else if(t>=TT.e3){for(const [n,X] of [['thin',-820],['mus',-600]])act(n,t,{x:X,y:60,s:.98},[[18,{yaw:.45,by:.3,gx:.4,...attn(n)}]],[[18,'deadpan']])}
 // the main soldier steps out, asks, turns round, is proud
 const w=sm((t-19.14)/.58),sx=-480+160*w,mv=w>0&&w<1;
 if(t>=TT.e2)act('so',t,{x:sx,y:250-40*w,s:1,...(mv?{walk:sx,S0:170,lift:34}:{})},[[18,{yaw:.3,by:.3,gx:.3,...attn('so')}],[18.25,{gx:-.9},.12],[18.42,{yaw:-.5},.2],[18.72,{gx:.9},.12],[18.86,{yaw:.5},.18],[19.1,{yaw:.55,by:.5,gx:.5},.1],[19.7,{A:sal('so',.5),az:2,hp:-.2},.13,'o'],[20.85,{A:rest('so',-1,8,0,'flat'),az:1},.15],[22.14,{yaw:.6,by:.5,gx:.55,hp:-.25},.18],[22.98,{hr:.05,sq:1.015,hp:-.35},.25]],[[18,'blank'],[18.25,'confused',.2],[19.1,'sincere',.2],[22.05,'sincere'],[22.85,'proud',.3]]);
 if(t>=TT.e3||t<TT.e2)act('cap',t,{x:-30,y:190},CAPK,CAPF);
 const top=()=>{at(DX,DK,()=>put('office','desk',cam))};top();mayorTop(t,MAYK,MAYF);
 // pen hops when the head lands, then rolls off the desk
 const v=t-24.84,px=DX-330-Math.max(0,v-.1)*190,off=px<DX-476,fy=off?((v-.1-.77)**2)*1500:0;at(v>0?px:DX-330,DK-9+thud(t,24.84,30,.2)+fy,()=>{S(RR(-44,-6,88,12,6),'#8c3a3f',5);S('M-44,-5 L-62,0 L-44,5Z','#eebf45',4)},v>0?(off?-fy*.004:Math.sin(v*30)*.03):0);
 at(DX+300,DK,()=>{S(RR(-50,-26,100,28,6),'#d9b56c',6);S('M-18,-26 L18,-26 L12,-62 L-12,-62Z','#2b3f5c',6)});};

// ---- last scene
const SQ=[['mus',.76],['thin',.74],['fat',.76],['sho',.82],['so',.82]];
const park=(t,cam)=>{put('park','sky',cam,.5);put('park','back',cam);const H=30.06,lead=-560+270*(Math.min(t,H)-25.75),S0=170,sit=31.95;
 const dogHat=t>=29.52,wx=-312;
 SQ.forEach(([n,s],i)=>{const g=CH[n],x=lead-i*142,y=70+(i%2)*14+(i===4?14:0),on=t<H,sw=swing(n,x/s,S0,1,46);
  if(on)per(n,t,{x,y,s,walk:x/s,S0,lift:30,q:{...D0,yaw:.6,by:.6,gx:.4,hp:-.12,...sw},f:ex(n==='so'?'sincere':n==='thin'?'suspicious':'deadpan')});
  else{const d=i*.0,sitq={hy:g.leg+g.len*.36,fa:[-g.he*.5-62,-4,-.5],fb:[-g.he*.5-20,0,-.5],A:[-g.b*.96,-44-g.len*.36,'rel',null,1],B:[g.b*.96,-44-g.len*.36,'rel',null,-1],sq:1,hp:0,az:1};
   act(n,t,{x,y,s},[[H,{yaw:.6,by:.6,gx:.4,...sw}],[H+.02+d,{nb:1,yaw:-.55,by:-.35,gx:-.6,gy:.2,...attn(n),az:2,fa:[-g.he*.5,0,0],fb:[g.he*.5,0,0]},.16,'b'],[H+.26,{A:sal(n,-.5),hp:-.25},.13,'o'],[sit,{...sitq,sq:.9},.17,'i'],[sit+.18,{sq:1.03},.1],[sit+.3,{sq:1},.14],[33.3+i*.05,{gy:.55,gx:-.75,hr:-.05,hp:.2},.25]],[[H,n==='so'?'sincere':'deadpan'],[H+.1,'sincere',.15],[33.25,n==='so'?'proud':'neutral',.3]])}});
 // Wilhelm tries to give orders, gives up, gives the helmet to the dog
 const hold=()=>at(10,14,()=>pick(.86,-.2),-.1);const WK=[[25,{nb:1,yaw:.45,by:.25,gx:.5,A:rest('wil',-1),B:[78,-78,'grip',.1,-1]}],[26.05,{A:[-196,-318,'open',-1.5,-1],yaw:.6,gx:.7,lean:-.03,az:1},.22,'b'],[26.95,{yaw:.15,gx:.85},.3],[27.35,{A:[-60,-190,'rel',null,1],yaw:.62,hr:.05,lean:0,az:1},.35],[27.8,{A:rest('wil',-1),hr:0,hp:.1},.3],
   [28.42,{gx:.5,gy:.95},.16],[28.56,{yaw:.5,hp:.6,hr:.08},.28],[28.95,{lean:.3,hy:34,B:[178,-108,'grip',.25,-1],A:[30,-60,'rel',null,1]},.36],[29.36,{B:[222,-112,'grip',.1,-1],lean:.34,hy:40},.16,'i'],[29.62,{B:[120,-110,'open',-.4,-1],lean:.06,hy:0,hp:.3},.34],[30.12,{gx:.8,gy:-.05,hp:0,yaw:.55,A:rest('wil',-1),B:rest('wil',1)},.25],[31.2,{gx:.55,gy:.9,hp:.45},.16],[31.9,{gx:.75,gy:.15,hp:0},.2]];
 act('wil',t,{x:wx,y:300,s:1.1,pB:t>=29.32?0:hold},WK,[[25,'confident'],[26.6,'confused',.25],[27.3,'tired',.3],[28.6,'suspicious',.3],[29.0,'sly',.3],[30.15,'shocked',.16],[30.7,'suspicious',.3],[31.2,'deadpan',.2],[32.05,'shocked',.14],[32.7,'blank',.3]]);
 const D=TR(t,[[25,{yaw:.75,gx:.5,gy:-.2,hr:0,lid:.3,mo:0,hy:0,br:0}],[28.5,{yaw:-.35,gx:-.5,gy:-.8},.25],[29.5,{hy:12,lid:.6},.05],[29.6,{hy:0,lid:.42,yaw:0,gx:0,gy:.1},.2],[32.5,{gx:.95},.35],[32.8,{yaw:.85,gx:.4,gy:-.25,lid:.22},.45],[33.5,{hr:.14,br:9},.25],[33.9,{mo:1,hr:-.16,hy:-12},.06],[34.12,{mo:0,hr:.06,hy:0},.1]]);dog(t,{x:-4,y:336,s:.98,f:1,...D,hat:dogHat,hatr:dogHat?hit(t,29.54,.1,.35):0,wag:t<29.4?.2:.05});
 if(t>=29.32&&!dogHat){const k=(t-29.32)/.2;at(mix(-58,115,k),mix(112,118,k)-Math.sin(k*3.14)*70,()=>pick(mix(.94,.55,k),.1),mix(0,.25,Math.sin(k*3.14)))}
 if(t>sit+.13&&t<sit+.5){const k=(t-sit-.13)/.37;c.globalAlpha=(1-k)*.7;SQ.forEach(([n,s],i)=>{for(const q of [-1,1])S(El(lead-i*142+q*(80+k*34),78,24*(1-k*.5),13*(1-k*.4)),'#e2cda4',0)});c.globalAlpha=1}};

// ---- camera script
const kf=(t,...K)=>{let v=K[0][1];for(let i=1;i<K.length;i++){const [a,b,d,e='s']=K[i];if(t<a)break;v=lp(v,b,EZ[e](cl((t-a)/d)))}return v};
const SHOT=t=>{const in_=(a,b)=>t>=TT[a]&&t<TT[b];
 if(in_('a','a2')){const [x,y,z]=kf(t,[0,[-262,-392,3.4]],[.02,[-258,-388,3.7],.36],[.4,[-4,-318,1.16],.3,'o'],[1.3,[0,-322,1.2],1.2]);return shot(x+hit(t,.45,12),y+hit(t,.45,18),z,k=>police(t,k))}
 if(in_('a2','a3'))return shot(262,-370,2.0,k=>police(t,k));
 if(in_('a3','a4')){const z=kf(t,[3.4,1.56],[3.86,1.7,.5,'o']);return shot(-176+hit(t,3.93,16),-350+hit(t,3.93,20),z,k=>police(t,k),-.015),at(950,1640,()=>backHead(0,0,1.35))}
 if(in_('a4','a5'))return shot(256,-362,1.86,k=>police(t,k));
 if(in_('a5','b'))return shot(-236,-372,2.2,k=>police(t,k));
 if(in_('b','c')){const [x,y,z]=kf(t,[7.1,[50,-270,2.0]],[7.9,[20,-330,1.35],1.1],[9.6,[-10,-350,1.68],1.1]);return shot(x,y,z,k=>work(t,k))}
 if(in_('c','d'))return shot(kf(t,[10.6,-40],[10.62,40,1.5,'l']),-70,1.02,k=>street(t,k));
 if(in_('d','d2'))return shot(20,-225,1.1,k=>shop(t,k));
 if(in_('d2','e')){const z=kf(t,[13.7,2.0],[13.72,2.35,1.4]);return shot(322,-250,z,k=>shop(t,k))}
 if(in_('e','e2')){return shot(DX-10,-335,kf(t,[15.1,1.45],[16.3,1.6,.5]),k=>office(t,k))}
 if(in_('e2','e3'))return shot(-480,-160,1.12,k=>office(t,k));
 if(in_('e3','e4'))return shot(-165,-165,1.34,k=>office(t,k));
 if(in_('e4','e5'))return shot(-34,-262,2.05,k=>office(t,k),-.02);
 if(in_('e5','e6'))return shot(-300,-222,kf(t,[22,2.0],[22.8,2.2,.6]),k=>office(t,k));
 if(in_('e6','f'))return shot(hit(t,24.84,6,.2)+340,-250+hit(t,24.84,12,.25),kf(t,[23.7,1.2],[24.1,1.28,1]),k=>office(t,k));
 if(in_('f','f2'))return shot(-110,-60,1.1,k=>park(t,k));
 if(in_('f2','f3'))return shot(-150,-10,kf(t,[28.2,1.3],[28.3,1.42,1.6]),k=>park(t,k));
 if(in_('f3','f4'))return shot(70,-40,1.06,k=>park(t,k));
 if(in_('f4','f5'))return shot(-290,-120,1.8,k=>park(t,k));
 if(in_('f5','f6'))return shot(60,-10,1.1,k=>park(t,k));
 return shot(112,20,1.66,k=>park(t,k))};
const now=T=>{let s=SH[0];for(const q of SH)if(T>=AT[q[0]]-1e-6)s=q;const u=T-AT[s[0]];return [s,u,s[2]==null?u:s[2]+u/s[1]*(s[3]-s[2])]};
const frame=T=>{FT=T;if(cv.width!==1080){cv.width=1080;cv.height=1920}c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.fillStyle='#000';c.fillRect(0,0,1080,1920);const [s,u,t]=now(T);c.save();s[2]==null?NEW[s[0]](u):SHOT(t);c.restore();{const g=c.createRadialGradient(540,900,620,540,960,1240);g.addColorStop(0,'rgba(24,12,8,0)');g.addColorStop(1,'rgba(24,12,8,.4)');c.fillStyle=g;c.fillRect(0,0,1080,1920)}caption(T)};
const TL={end:FEND};
const T_=q=>{const [a,b]=q.split('+');return AT[a]+ +(b||0)};// 'h2+.5' = half a second into shot h2
