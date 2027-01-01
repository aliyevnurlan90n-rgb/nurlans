small();useP('aur jb jk jc mar pu1 pu2 te1 te2 da1 da2 da3 da4 gra gnr wif boy big cas pro');useS('villaP villa villaE bedI hills street2 sky hills ground mount table table1 note manR');
MD('aur',0,'angry',5.95,'shock',12.6,'angry',15.2,'shut',16.6,'worry',18,'flat',37.9,'smug');MD('doc',0,'n',2.5,'sus',3.9,'worry',5.95,'shock',7,'flat',15.4,'shock');MD('dad',0,'worry',5.95,'shock',10.5,'think',12.4,'worry',15.4,'shock',23,'flat',24.6,'sad');
MD('jb',15,'proud',27,'smug',31.4,'shock',36,'worry',37.4,'shut',37.75,'dead');MD('jk',42,'flat',47.3,'smug',50,'proud');MD('mar',42,'happy',47.9,'shock',50,'worry');MD('te1',42,'n',47.9,'worry',49.8,'shock');MD('te2',53,'flat',58,'shock');MD('jc',53,'flat',57.2,'smug');
KX.jb=[];const bump=t=>Math.exp(-(((t*1.7)%1))*5)*(t>2.4&&t<5.9||t>13?1:.35);
const dome=(t,o={})=>{const b=bump(t),h=(o.h??1)*(228+b*16+3*Math.sin(t*3)),X=560;if(h<70)return;const sx=Math.sin(t*2.1)*60;shape(()=>{c.moveTo(X-225,108);c.bezierCurveTo(X-200,108-h*.9,X-110,108-h*1.12,X,108-h*1.1);c.bezierCurveTo(X+60+sx*.3,108-h*(1.12+b*.2),X+190+b*46,108-h*(.95+b*.12),X+225,108);c.closePath()},'#b22a30',7);for(const a of [-120,-20,90])line(()=>{c.moveTo(X+a*1.3,100);c.quadraticCurveTo(X+a*1.1,108-h*.5,X+a*.5,108-h*.95)},4.5,'#7a161c');al(.25,()=>shape(()=>c.ellipse(X-90,108-h*.72,50,26,-.6,0,7),'#fff',0));
 if(b>.3&&(o.fist??1)){const fx=X+205,fy=108-h*.62;shape(()=>c.arc(fx+b*30,fy,30,0,7),'#b22a30',6)}};
// the bed with mother, blanket hill, flag, hand
const bedB=(t,o={})=>{D('villaP');if(o.back)o.back();shade(760,985,640,.18);at(150,700,()=>{const w=Math.sin(t*(o.calm?2:13))*(o.calm?.5:2.4);per('aur',t,{x:205,y:292,s:.6,clip:800,near:0,far:o.far??0,r:w,look:o.look,...(o.m||{})});POS.aur={x:415,y:1065,s:.75};D('bedI');dome(t,o);if(o.flag)flagR(560,-132,.95,t,o.flag);if(o.hand)o.hand()},0,1.28);if(o.front)o.front()};
const docL=(t,k)=>per('doc',t,{x:mix(1420,1290,k),y:1030,s:.76,f:1,sk:0,r:-17*k,near:k>.5?0:undefined,far:k>.5?0:undefined,mod:k>.5&&t<3.95?q=>{q.px=16;q.py=-10}:0});
const dadP=t=>{const x=1690+Math.sin(t*2.6)*70;per('dad',t,{x,y:985-Math.abs(Math.sin(t*5.2))*16,s:.66,f:Math.cos(t*2.6)<0||t>5.9,r:Math.sin(t*5.2)*3})};
// the house as a war map
const RM=[['KITCHEN',340,200,560,330],['BEDROOM',900,200,680,330],['BATHROOM',340,530,440,350],['GARDEN',780,530,800,350]];
const plan6=(t,L,f)=>{box(0,0,1920,1080,'#6b4528');for(let i=0;i<8;i++)line(()=>{c.moveTo(0,i*150);c.lineTo(1920,i*150+14)},4,'#4a2f1a');page(960,540,1500,860,-.006);RM.forEach(([n,x,y,w,h],i)=>{const k=L[i];box(x,y,w,h,'#efe0b8');if(k>0){c.save();c.beginPath();c.rect(x,y,w,h);c.clip();shape(()=>{for(let j=0;j<26;j++){const a=j/26*6.283,r=(560+Math.sin(j*2.7)*50)*k,cx=i===0?x+w*.4:x+(i===1?0:w*.5),cy=i===2?y:y+h*.5;j?c.lineTo(cx+Math.cos(a)*r*1.3,cy+Math.sin(a)*r):c.moveTo(cx+Math.cos(a)*r*1.3,cy+Math.sin(a)*r)}c.closePath()},'#c0402e',6);c.restore()}line(()=>c.rect(x,y,w,h),13);words(n,x+w/2,y+60,56,1,k>.5?{c:'#ffe08a'}:{})});for(const [x,y,v] of [[900,370,1],[560,530,0],[1180,530,0]]){box(v?x-12:x-50,v?y-50:y-12,v?24:100,v?100:24,'#efe0b8')}if(f)f()};
const tok=(t,x,y,s=.27,o={})=>{shade(x,y,50);per('jb',t,{x,y:y-Math.abs(Math.sin(t*12))*14,s,r:Math.sin(t*12)*5,...o})};
const pathP=(L,k)=>{const n=L.length-1,u=cl(k)*n,i=Math.min(n-1,Math.floor(u)),f=u-i;return[mix(L[i][0],L[i+1][0],f),mix(L[i][1],L[i+1][1],f)]};
const guys6=(t,x,y,n,o={})=>{for(let r=0;r<2;r++)for(let i=0;i<n;i++)D('manR',x+i*46+r*22,y+r*40-Math.abs(Math.sin(t*11+i+r))*10,.55)};
const kitch=(t)=>{D('villa');at(1560,600,()=>{shape(()=>c.rect(-140,0,280,260),'#8a7a6a',8);shape(()=>{c.moveTo(-84,260);c.lineTo(-84,130);c.quadraticCurveTo(0,50,84,130);c.lineTo(84,260);c.closePath()},'#2a1a12',7);flame(0,256,.75,t)});shape(()=>c.rect(170,330,460,24),'#94673f',7);for(let i=0;i<4;i++)shape(()=>{const x=230+i*105;c.moveTo(x-32,330);c.lineTo(x-26,250);c.lineTo(x+26,250);c.lineTo(x+32,330);c.closePath()},['#c0703a','#4a8280','#b8862c','#8a5a7a'][i],6)};
const HX={es:1.25,ps:.55,bt:-1,mo:1,lid:-.1,ms:-.6};
const school=(t,o={})=>{D('villaE');at(620,170,()=>{shape(()=>c.rect(0,0,660,330),'#33473c',16,'#7a4f2d');words(o.b1||'5  +  5  =  ?',330,130,96,1,{ne:1,c:'#f4f1ea'});words(o.b2||'APPLES',330,240,60,1,{ne:1,c:'#e6d6a0'})})};
const desk=(x,y,s=1)=>at(x,y,()=>D('table1',-350,0,1),0,s);
const five=(x,y,n,s=.9,o={})=>{for(let i=0;i<n;i++)apple(x+(i-(n-1)/2)*74*s+(i>4?0:0),y,s)};
CP={c5:[640,985,84],b1:[960,985],b2:[960,985,125],b6:[960,985,130],b8:[960,985],c6:[960,985,130],c2:[960,985,120]};
const PT=[[620,420],[830,370],[1000,370],[1250,440],[1180,540],[1180,720],[900,760],[1180,700],[1180,540],[1300,400],[900,370],[560,400],[560,560],[560,740]];
const OLDS=[
[27.4,(t,u)=>{const a=K(u,0,8),b=K(u,.35,8);box(0,0,1920,1080,'#1a120c');c.save();c.beginPath();poly([[-10,-10],[1040*a,-10],[880*a,1090],[-10,1090]]);c.clip();rays(t,'#c0402e','#6b1420');for(let i=0;i<6;i++)sol(90+i*130,830,.38,t*1.5,i%3,1,{sp:1,np:1});per('jb',t,{x:470,y:1010,s:.86,near:[300,960,-10],far:[690,960,-10]});words('CAESAR',430,130,130);words('400 SOLDIERS',430,250,72,1,{c:'#ffe08a'});c.restore();c.save();c.beginPath();poly([[1920-880*b,-10],[1930,-10],[1930,1090],[1920-1040*b,1090]]);c.clip();rays(-t,'#3f8a88','#123a40');per('aur',t,{x:1440,y:1190,s:.92,f:1,near:0,far:[760,640,-10,()=>sandalG(0,-20,.9,-1.2)]});words('MOM',1500,130,130);words('1 SANDAL',1500,250,72,BK(t,28.3,7),{c:'#ffe08a'});c.restore();if(b>.9){line(()=>{c.moveTo(1040,-10);c.lineTo(880,1090)},16);slam(t,28,'VS',960,560,190)}}],
[29.6,(t,u)=>push(u,960,560,1.15,()=>{D('villa');const w=cl((t-31)/.22);per('aur',t,{x:900,y:1080,s:.95,r:t<31?-5*IO((t-30.6)/.3):7*w,near:undefined,far:t<31?[mix(700,420,IO((t-30.6)/.3)),mix(800,420,IO((t-30.6)/.3)),-30,()=>sandalG(0,-20,.8,-.6)]:[mix(420,860,w),mix(420,640,w),-30]});if(t>31)sandalG(1150+(t-31)*3600,520,.9,t*26)},.08)],
[31.35,(t,u)=>cam(960,560,1.04,()=>sh5(t,t>31.7?9*Math.exp(-Math.max(0,t-32.2)*6):0,()=>{kitch(t);const S0=31.62,sx=-260+(t-S0)*3100,jb=()=>{const g=Math.max(0,t-32.35);shade(960+g*1500,1042,110);per('jb',t,{x:960+g*1500,y:1040-(g>0?Math.abs(Math.sin(t*15))*34:t>31.7?Math.abs(Math.sin(t*30))*6:0),s:.66,bd:g>0?-45:jolt(t,31.7,-50,12,3),mod:t>31.7?put({...HX,mo:t>32.3?1:.3}):0,near:t>32.3?[290,820+Math.sin(t*26)*80,-10]:undefined,far:t>32.3?[720,820-Math.sin(t*26)*80,-10]:undefined})};
 const P=[];for(let i=0;i<14;i++)P.push([90+(i*137)%1780,790+(i%3)*62,i]);P.sort((p,q)=>p[1]-q[1]);for(const [x,y,i] of P){const t1=S0+(x+260)/3100,v=t-t1;if(v<0){shade(x,y,75);per('s'+i%3,t,{x,y,s:.42,near:0,far:0,mute:1,off:i,look:[sx,600],bd:v>-.12?30:0,mod:t>31.55?put({es:1.2,ps:.6,bt:-1,lid:-.1,mo:.5}):0})}else{const vx=420+(i*97)%500,vy=1150+(i*211)%650,X=x+vx*v,Y=y-190-vy*v+1900*v*v,G=Math.min(Y,y-60);at(X,G,()=>per('s'+i%3,t,{x:0,y:444*.42,s:.42,mute:1,near:[280,600+Math.sin(t*25+i)*100,0],far:[730,600+Math.cos(t*25+i)*100,0],mod:put({es:1.25,ps:.5,bt:-1,mo:1,lid:-.1})}),(i%2?1:-1)*v*(7+i%4*2));if(v<.3)puff(x,y-170,v/.3,1.8,'#fff3d6')}}
 jb();if(sx<2300){al(.35,()=>{for(const k of [1,2,3])line(()=>{c.moveTo(sx-90,560+k*26-52);c.lineTo(sx-330-k*50,560+k*26-52)},8,'#fff')});sandalG(sx,560,.95,t*30)}}))],
[33.2,(t,u)=>push(u,960,540,1.03,()=>plan6(t,[1,1,1,0],()=>{const k=u/2.75,a=pathP(PT,k*.93+.07),b=pathP(PT,k*.93-.01);line(()=>{for(let i=0;i<=40;i++){const q=pathP(PT,(k*.93-.01)*i/40);i%2?c.lineTo(...q):c.moveTo(...q)}},8,'#ffe08a');tok(t*1.4,a[0],a[1]+30,.25,{mod:put(HX),near:[300,850,0],far:[720,850,0]});if(k>.02)sandalG(b[0],b[1],.42,t*22)}))],
[36,(t,u)=>push(u,900,640,1.35,()=>{D('villa');at(860,0,()=>{shape(()=>c.rect(-70,120,140,850),'#e9dcc0',9);for(const a of [-34,0,34])line(()=>{c.moveTo(a,190);c.lineTo(a,900)},5,'#b9a27a');shape(()=>c.rect(-100,90,200,60),'#f3e9d2',8);shape(()=>c.rect(-100,930,200,60),'#f3e9d2',8)});const hit=t>37.7;per('jb',t,{x:1080,y:1010+(hit?6:0),s:.62,f:1,sy:1,r:hit?Math.sin((t-37.7)*18)*10*Math.exp(-(t-37.7)*4):0,near:0,look:t<36.9?[400,560]:[1080,300],mod:hit&&t<38?put({lid:2,ms:-1,sy:.8}):0});if(t<36.9)0;else if(!hit)sandalG(1080,mix(360,420,Math.sin(t*6)*.5+.5)-(t>37.45?60*IO((t-37.45)/.15):0)+(t>37.6?400*(t-37.6)*6*.35:0),.75,Math.sin(t*5)*.15);else sandalG(1085,612+jolt(t,37.7,-26,20,6),.75,-.12);star(t-37.7,1090,520,.8)})],
[38.4,(t,u)=>push(u,960,600,1.12,()=>{rays(t,'#3f8a88','#123a40');per('aur',t,{x:720,y:1130,s:.92,near:undefined,far:[720,520+Math.sin(t*4)*10,-20,()=>sandalG(0,-40,.8,-1.3)]});per('jb',t,{x:1370,y:1080,s:.58,f:1,far:[690,820,-10,()=>{line(()=>{c.moveTo(0,40);c.lineTo(0,-110)},12,'#94673f');shape(()=>c.rect(0,-120,110,72),'#fff',6)}],near:0,mod:put({lid:1.05,ms:-1,bt:-.8})});slam(t,38.5,'WINNER: MOM',960,250,150)})],
[42,(t,u)=>push(u,1000,560,1.05,()=>{school(t);per('te1',t,{x:300,y:1000,s:.76,near:0,far:[720,540+Math.sin(t*3)*30,-20]});per('pu1',t,{x:1200,y:850,s:.42,look:[300,500]});per('pu2',t,{x:1690,y:850,s:.42,f:1,look:[300,500]});per('jk',t,{x:960,y:930,s:.62,f:1,look:[300,500]});per('mar',t,{x:1440,y:930,s:.6,f:1,look:[300,500]});desk(960,820,.62);desk(1440,820,.62);five(960,812,5,.75);five(1440,812,5,.75)})],
[46.9,(t,u)=>push(u,960,680,1.75,()=>{school(t);per('jk',t,{x:960,y:990,s:.8,look:t<48.3?[950,500]:[1500,700]});desk(960,860,.85);const n=Math.floor(cl((t-47.9)/.5)*5);five(960,850,5,.95);for(let i=0;i<n;i++)apple(960+(i-2)*74*.95+36-(i>4?0:0),800,.95)},.06)],
[48.7,(t,u)=>push(u,340,560,1.5,()=>{school(t);per('te1',t,{x:340,y:1040,s:.88,near:0,look:[1500,700]})})],
[50.1,(t,u)=>push(u,1040,600,mix(1.6,1.12,K(u,.15,14)),()=>{school(t,{b1:'5  +  5  =  10',b2:"(ALL JULIUS'S)"});per('te1',t,{x:240,y:1000,s:.7,look:[1000,700]});const f=Math.sin(t*5);per('mar',t,{x:1420,y:980,s:.66,f:1,near:0,far:[700,700+f*50,-20,()=>at(0,0,()=>{line(()=>{c.moveTo(0,30);c.lineTo(0,-150)},12,'#6f8a3a');for(let i=-3;i<4;i++)shape(()=>c.ellipse(Math.sin(i*.35)*90,-150-Math.cos(i*.35)*90,20,84,i*.35,0,7),'#7fa84a',5)},f*.3)]});per('jk',t,{x:1000,y:990,s:.76,look:t>51.6?[960,560]:[300,500],near:[300,900,-10]});desk(1000,880,.85);for(let i=0;i<10;i++)apple(1000+(i%5-2)*70+(i>4?34:0),i>4?822:870,.9)})],
[53,(t,u)=>push(u,1000,570,mix(1.35,1.1,K(u,0,14)),()=>{school(t,{b1:'ROME  =  ?',b2:'20 YEARS LATER'});per('te2',t,{x:290,y:1010,s:.78,near:0,far:[720,600+Math.sin(t*3)*16,-20,()=>line(()=>{c.moveTo(0,60);c.lineTo(0,-120)},10,'#94673f')],r:Math.sin(t*4)*1.5});per('jc',t,{x:1420,y:1030,s:.88,look:t>57?[1400,600]:[300,500]});desk(1420,890,1);[['GAUL','#5f8fc0'],['SPAIN','#d9a93c'],['ITALY','#c0402e'],['GREECE','#6f9a5a'],['EGYPT','#d98a4a']].forEach(([n,k],i)=>apple(1420+(i-2)*118,876,1.25,k,n))})],
[57.1,(t,u)=>push(u,1420,640,1.75,()=>{school(t,{b1:'ROME  =  1',b2:''});per('jc',t,{x:1420,y:1090,s:1,look:[1425,440]})},.12)],
[58.5,(t,u)=>{const k=IO((u-.55)/.5),Z=[[960,-20],[900,140],[1010,280],[920,430],[1000,590],[910,760],[990,900],[940,1100]];const half=(s)=>{c.save();c.translate(s*k*170,k*30*s);c.rotate(s*k*.05);c.beginPath();poly([[s<0?-900:2820,-300],...Z.map((q,i)=>i?q:[q[0],-300]),[s<0?-900:2820,1400]]);c.clip();mcam(12.5,41.8,.72,()=>{gmap({f:()=>{for(const r of ['rome','gaul','spain','prov','greece','asia','africa','egypt'])region(r,'#c0402e',.8)}})});c.restore()};box(0,0,1920,1080,'#1a0f0c');sh5(t,u>.35?12*Math.exp(-(u-.35)*3):0,()=>{half(-1);half(1);if(u>.35)line(()=>{const n=Math.ceil(cl((u-.35)/.2)*Z.length);Z.slice(0,Math.max(2,n)).forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q))},k>.05?0.01:14)});if(u>1){al(.35*IO((u-1)/.3),()=>box(0,0,1920,1080,'#1a0f0c'));slam(t,59.55,'JULIUS CAESAR',960,430,215);if(u>1.5)words('THE MAN WHO BROKE ROME',960,640,108,BK(u,1.5));if(u>2.3)per('jb',t,{x:960,y:mix(1400,1090,BK(u,2.3,9)),s:.5,look:[960,300]})}}]
];
//NEW
const KO=TL.K.splice(0);// the old scenes keep their own clock
const useOld=(Z,f)=>{const L=TL.L,K0=TL.K,S={};TL.L=L.map(l=>({...l,a:l.a-Z,b:l.b-Z}));TL.L.forEach(l=>{S[l.id]=LN[l.id];LN[l.id]=l});TL.K=KO;T-=Z;f();T+=Z;TL.L=L;TL.K=K0;Object.assign(LN,S)};
const old=(i,t,Z,o={})=>{const o_=t-Z;useOld(Z,()=>wear(o_<37.7?BOTH:null,()=>OLDS[i][1](o_,o_-OLDS[i][0])))};
MD('aur',0,'angry',.5,'shock',1.9,'soft',9.8,'shock',12,'flat',24,'flat');MD('gra',0,'happy',2.9,'laugh',3.4,'happy',22,'soft');
MD('da1',0,'worry',.5,'shock',1.7,'happy');MD('da2',5,'dead',6.5,'sad',8.6,'worry',9.7,'shock');MD('da3',10,'dead',11.2,'worry',13.2,'sad',16.1,'dead',17.9,'sus');
MD('jb',0,'flat',3,'smug',9.4,'sus',10.6,'proud',12.9,'flat',13.6,'smug',21.8,'think',25.2,'shock',28.7,'flat',29.35,'smug');MD('pro',14,'sad',18.1,'flat');for(const n of ['wif','boy','big','cas'])MD(n,14,'sad',20,'shock');MD('gnr',19,'shock');
const room=(t,o={})=>{bedB(t,{calm:t>.4,h:1-IO((t-.3)/.16),flag:0,far:0,look:o.ml,front:()=>{const k=cl((t-.33)/.45),y=mix(800,862,k)-Math.sin(k*Math.PI)*330;
 per('gra',t,{x:1085,y:1000,s:.7,f:1,look:o.gl||[830,600],near:o.gn,far:o.gf});
 if(t>.33)wear(o.w,()=>per('jb',t,{x:mix(790,800,k),y,s:.52,r:k<1?k*360:0,look:o.jl,...(o.j||{})}));if(o.f)o.f()}})};
const dadX={x:1490,y:1030,s:.84,f:1};
const face1=(n,t,o={})=>{D('villaP');per(n,t,{x:960,y:1100,s:1.05,...o})};
const wind=[[110,470],[520,470],[930,470],[1390,470]];
const streetR=(t,f,sh)=>{D('sky');D('street2');gray(.42);wind.forEach((q,i)=>{const k=sh(i);if(k<1)inShop(i,(x,y)=>{box(x-130,y-260,260,270,'#4a2f1a');al(.6,()=>shape(()=>c.arc(x,y-130,150,0,7),'#f0b04a',0));if(i===2&&t<16.6)per('gra',t,{x:x-62,y:y+52,s:.33,near:0,far:0,look:[1400,600]});wear(BOTH,()=>per('jb',t,{x:x+(i===2&&t<16.6?52:0),y:y+22,s:.37,near:0,far:0,look:[x+(i===3?-300:400),y+100],mute:1}))});shutter(i,k);if(k>0)al(.42,()=>box(q[0],q[1],250,250*cl(k),'#26385a'))});f()};
const snatch=t=>{// 9.75 the arm shoots out, 10.0 holds the hair, 10.35 back, 10.6 wears it
 if(t<9.7||t>10.62)return;const A=[835,800],H=[1470,330],g=t<10?IO((t-9.72)/.22):t<10.2?1:1-IO((t-10.2)/.36),x=mix(A[0],H[0],g),y=mix(A[1],H[1],g)+(t>10.2?-180*Math.sin(g*Math.PI):0);
 line(()=>{c.moveTo(...A);c.quadraticCurveTo((A[0]+x)/2,(A[1]+y)/2-120*g,x,y)},16);if(t>10)at(x,y,()=>at(-478*.7,-260*.7,()=>D('wig'),0,.7),(1-g)*-.6);if(t>9.98&&t<10.2)star(t-9.98,1480,250,.38)};
useS('mount');useH();for(let i=0;i<12;i++){delete Q['ha'+i];delete Q['hb'+i]}for(const m of ['aur','gra','da1','da2','da3','da4','jb'])for(let i=TL.K.length-1;i>=0;i--)if(TL.K[i][0]===m&&TL.K[i][1]<24)TL.K.splice(i,1);
{const A=TL.K.splice(0);MD('aur',-9,'worry',-2.1,'angry',-1,'shut',.4,'shock',2,'soft',5.4,'shock',7,'flat',10,'shock',11.5,'flat',17.4,'shock',19.6,'angry',23,'flat');MD('gra',-9,'happy',.36,'shock',.72,'happy',2.9,'laugh',3.5,'happy',16.2,'laugh',17.6,'happy',22.3,'soft');MD('da1',-9,'worry',.5,'shock',1.8,'happy',4.9,'sus',5.35,'shock');MD('da2',6.2,'dead',6.9,'sad',8.9,'worry',10,'shock');MD('da3',10.4,'dead',11.5,'worry',12.4,'shock');MD('da4',12.7,'dead',13.9,'worry',15.9,'sad',17.3,'shock',21.9,'dead');MD('jb',0,'flat',4.4,'sus',6.3,'smug',9.9,'sus',10.7,'proud',12.3,'sus',13,'smug',15.3,'flat',16,'smug',17.1,'angry',18,'laugh',19,'proud',22.2,'think',25.2,'shock',28.7,'flat',29.35,'smug');MD('gnr',19,'shock');TL.K.push(...A)}
const DX=740,DY=1000,DS=.66;// the father
const handT=(t,a,b)=>t<a?0:t<b?IO((t-a)/(b-a)):1;
const WN=[254,152,370,312];const limb=(A,B,sag=60,w=14)=>line(()=>{c.moveTo(...A);c.quadraticCurveTo((A[0]+B[0])/2,(A[1]+B[1])/2-sag,B[0],B[1])},w);
const all8=(t,o={})=>{const top=SIM.top(t),bx=t<.35?-999:0;
 const sk=shakeAt(t)+(t>6.12?9*Math.exp(-(t-6.12)*7):0)*(t<7?1:0);sh5(t,Math.min(sk,14),()=>{
 D('villaP');
 // things that stand in the room until he takes them
 for(const q of SP8)if(q[0]>17&&q[0]<18.1&&t<q[0]){if(q[1]==='table'||q[1]==='chair')shade(q[2],q[3]+(q[1]==='table'?56:76),q[1]==='table'?150:70,.25);at(q[2],q[3]+(t>17.05?Math.sin(t*60)*2:0),()=>IT[q[1]][2](SP8.indexOf(q)))}
 // bed and mother
 const pu=t<.34?cl((t+2.6)/.5)*(1+1.6*IO((t+1)/1.2)):0;bed9(t,{big:t<.34?.55+.5*IO((t+1.1)/1.3)+Math.sin(t*9)*.05:mix(1,-1.35,BK(t,.34,8)),sh:pu,flap:t>.24&&t<1.5?Math.sin(cl((t-.24)/.5)*Math.PI)*1.1:0,hd:t<.34?pu*3:0,bd:t<.34?-pu*6+Math.sin(t*23)*pu*3:0,near:t<.5?[250,900+Math.sin(t*25)*10*pu,10]:0,far:0,look:t<.5?[700,500]:t<1.4?[1100,400]:t>17.2?[PX-300,top-150]:t>5?[DX,600]:[1300,700]});
 // the pedestal and the pile
 shape(()=>c.rect(PX-92,862,184,150),'#efe6d2',8);shape(()=>c.rect(PX-106,856,212,28),'#fff6e2',7);shape(()=>c.rect(PX-106,990,212,26),'#fff6e2',7);
 // he is born: out of the bed, over everybody, onto the pedestal
 const k=cl((t-.34)/.62),jx=mix(650,PX,k),jy=mix(880,862,k)-Math.sin(k*Math.PI)*560,L8=SIM.at(t);
 const land=t>.96?jolt(t,.96,-.16,24,7):0;
 const near=t>17.1&&t<22.3?0:undefined;
 const drawB=()=>{if(t<.34)return;wear(t>6.55?{n:1,w:t>10.62}:null,()=>per('jb',t,{x:jx,y:t<1?jy:top+6,s:.5,f:1,r:k<1?-90*(1-k)-k*1080:(t>17.2&&t<22?Math.sin(t*22)*5:0),sy:1,bd:t>1&&t<2?jolt(t,.96,46,15,4):t>17.1&&t<22.2?Math.sin(t*19)*26:0,near:near,far:t>17.1&&t<22.3||(t>5.2&&t<6.6)||(t>9.85&&t<10.65)||(t>12.15&&t<12.96)?0:undefined,look:t>22.2?[450,230]:t<16.9?[DX,560]:[500,600],mod:q=>{q.sy*=1+land}}))};
 const A=[PX-46,top-78];
 // everything that he took
 const L8h={};for(const z of L8)L8h[z[4]]=z[7];
 for(const [x,y,a,w,i] of [...L8].sort((p,q)=>(p[3]==='gen')-(q[3]==='gen'))){if(w==='gen'||w==='dad'){c.save();c.translate(x,y);c.rotate(a);if(w==='gen')per('gnr',t,{x:0,y:215,s:.5,near:[250,520+Math.sin(t*20)*40,0],far:[720,520+Math.cos(t*20)*40,0]});else per('da4',t,{x:0,y:215,s:.5,near:[240,900,10],far:[720,900,10]});c.restore()}else at(x,y,()=>IT[w][2](i,t,L8h[i]),a)}
 // both arms, much too fast
 if(t>17.05&&t<22)[0,1].forEach(side=>{const q=SP8.filter((q,i)=>q[0]>17&&q[1]!=='dad'&&i%2===side&&t>=q[0]-.1).pop(),S0=[PX+(side?46:-46),top-78];if(!q||t-q[0]>.3||(side===0&&t>21.5)){limb(S0,[S0[0]+(side?26:-26),S0[1]+46],-10);return}
  const u=t-q[0],e=[cl(q[2],20,1900),cl(q[3],10,1000)],it=L8.find(z=>z[6]===q[0]),g=u<0?IO((u+.1)/.1):1,z=u>0&&it?[it[0],it[1]]:[mix(S0[0],e[0],g),mix(S0[1],e[1],g)];limb(S0,z,70)});
 if(t>=.96){shade(jx,top+8,80,.25);drawB()}
 for(const [h,x,y] of SIM.hits)if(t>h&&t<h+.45)puff(x,y,(t-h)/.45,1.5,'#e6d2b4');
 // grandma is in the way and sees nothing wrong
 const gk=cl((t-.5)/.72),GX=mix(765,1085,IO(gk)),GY=1030-(gk>0&&gk<1?Math.abs(Math.sin(gk*9.4))*40:0);shade(GX,1030,125);if(t<12.45)shade(DX,DY+20,135);per('gra',t,{x:GX,y:GY,s:.62,bd:t<.34?70+Math.sin(t*8)*8:t<1.3?jolt(t,.34,-70,11,3):t>5.55&&t<6.3?-34:jolt(t,6.3,-20,12,4),f:t<.5||t>5.3&&t<6.9||t>7.2&&t<8.6?1:0,look:t<.34?[650,860]:t<.6?[900,300]:t>22.2?[450,230]:[PX,top-150],near:t<.62?[690,800+Math.sin(t*8)*10,20]:undefined,far:t<.62?[735,850+Math.sin(t*8)*10,20,()=>at(0,10,()=>IT.cloth[2](),0,.62)]:t>17.2&&t<22?[740,560+Math.sin(t*7)*40,-20]:undefined,r:t>19&&t<22?Math.sin(t*16)*1.5:0});
 // the father
 if(t<21.75){const d={x:mix(1015,DX,IO((t-.2)/.7)),y:DY+20-(t>.2&&t<.9?Math.abs(Math.sin((t-.2)*9))*26:0),s:DS};
  if(t<6.12){const st=t>5.5?IO((t-5.5)/.6):0,j=t>1.9&&t<2.9?Math.abs(Math.sin(t*9))*34:0,hx=DX+72,hy=DY+20-526*DS;
   per(st>0?'da2':'da1',t,{...d,y:d.y-j,far:t<.25?[640,600+Math.sin(t*22)*7,40]:t>1.9&&t<2.9?[760,470+Math.sin(t*16)*50,-20]:undefined,ft:t<.25?2:undefined,near:t<.25?[540,606+Math.cos(t*22)*7,40]:t>1.9&&t<2.9?[240,470+Math.cos(t*16)*50,-20]:st>0?[250,620+Math.sin(t*30)*60,-20]:undefined,bd:(t<.3?Math.sin(t*5)*18:0)+95*st-(t>5.3&&t<5.5?14:0),hd:6*st,sk:0,r:2*st,look:t>4.6?[1200,700]:[PX,700]});
   if(t>5.18){const g=IO((t-5.18)/.3),e=[mix(hx+20,hx+330+Math.sin(t*60)*6,st),hy+4],q=t<5.48?[mix(A[0],hx+30,g),mix(A[1],hy,g)]:e;
    if(st>0){const sx=hx+60*st,w=26-8*st,vb=Math.sin(t*70)*5*st;at(e[0]+6,e[1]+4,()=>at(-590*.7,-520*.7,bigNose,0,.7),-1.45*st);const tube=()=>{c.moveTo(sx-16,hy-w-12);c.bezierCurveTo(sx+40,hy-w*.7,(sx+e[0])/2,hy-10+vb,e[0]+4,e[1]-19);c.lineTo(e[0]+4,e[1]+25);c.bezierCurveTo((sx+e[0])/2,hy+14+vb,sx+40,hy+w*.7,sx-16,hy+w+12)};c.beginPath();tube();c.closePath();c.fillStyle='#eab392';c.fill();line(()=>{c.moveTo(sx-16,hy-w-12);c.bezierCurveTo(sx+40,hy-w*.7,(sx+e[0])/2,hy-10+vb,e[0]+4,e[1]-19);c.moveTo(e[0]+4,e[1]+25);c.bezierCurveTo((sx+e[0])/2,hy+14+vb,sx+40,hy+w*.7,sx-16,hy+w+12)},6);al(.5,()=>line(()=>{c.moveTo(sx+20,hy-w*.45);c.quadraticCurveTo((sx+e[0])/2,hy-5+vb,e[0]-10,e[1]-8)},5,'#fff'))}
    limb(A,q,-30);shape(()=>c.arc(q[0],q[1],9,0,7),INK,0)}}
  else if(t<10.18){per('da2',t,{...d,r:jolt(t,6.12,3,15,4),bd:jolt(t,6.12,95,15,3.4)+(t>9.95?40*IO((t-9.95)/.2):0),look:t<6.9?[DX+40,700]:[PX,700],near:t>6.95&&t<8.3?[560,545+Math.sin(t*16)*9,40]:undefined,nt:t>6.95&&t<8.3})}
  else if(t<12.45)per('da3',t,{...d,r:jolt(t,10.18,2,17,5),bd:jolt(t,10.18,60,17,4)+(t>12.2?45*IO((t-12.2)/.2):0),look:[PX,700]});
  else{const sp=cl((t-12.45)/.75),w=sp<1?Math.cos(sp*Math.PI*8):1;if(sp<1)for(let i=0;i<4;i++)line(()=>c.ellipse(DX,d.y-60-i*95,150-i*8,26,0,t*24+i,t*24+i+2.2),6,'rgba(255,255,255,.75)');shade(DX,d.y,130);at(DX,d.y,()=>per('da4',t,{...d,x:0,y:0,bd:sp>=1?jolt(t,13.2,55,11,2.6):0,look:sp<1?[0,-400]:t>17.2?[PX,300]:[PX,700],near:t>13.9&&t<15.4?[250,760+Math.sin(t*5)*12,-20]:t>17.2?[250,520+Math.sin(t*18)*60,-10]:undefined,far:t>17.2?[720,520+Math.cos(t*18)*60,-10]:undefined,r:sp>=1?jolt(t,13.2,4,11,3):0}),0,(w<0?-1:1)*Math.max(.55,Math.abs(w)),1)}}
 if(t<.96)drawB();
 // the nose flies home and sticks
 if(t>6.12&&t<6.56){const g=(t-6.12)/.43,x=mix(DX+380,PX-24,g),y=mix(650,top-290,g)-Math.sin(g*Math.PI)*190;at(x,y,()=>at(-590*.62,-500*.62,bigNose,0,.62),g*12)}
 if(t>6.12&&t<6.4)limb(A,[mix(DX+380,A[0]-30,IO((t-6.12)/.28)),mix(640,A[1],IO((t-6.12)/.28))],-20);
 if(t>6.54)0;
 // the hair
 if(t>9.85&&t<10.66){const H=[DX+20,505],g=t<10.1?IO((t-9.85)/.25):t<10.18?1:1-IO((t-10.18)/.42),x=mix(A[0],H[0],g),y=mix(A[1],H[1],g)-(t>10.18?Math.sin(g*Math.PI)*260:0);limb(A,[x,y],90*g);if(t>10.18)at(x,y,()=>at(-478*.6,-260*.6,()=>D('wig'),0,.6),(1-g)*-6.28)}
 // the clothes: he pulls one end and the father spins like a top
 if(t>12.15&&t<12.96){const g=t<12.4?IO((t-12.15)/.25):1-IO((t-12.44)/.5),x=mix(A[0],DX+90,g),y=mix(A[1],850,g);limb(A,[x,y],-20);if(t>12.45){const q=(t-12.45)/.35,Y=i=>825+Math.sin(i*.9-t*38)*22*Math.sin(i/12*Math.PI),n=12,X=i=>DX+40+(x-DX-20)*i/n,H=i=>52-14*Math.sin(i/n*Math.PI);shape(()=>{for(let i=0;i<=n;i++)i?c.lineTo(X(i),Y(i)-H(i)):c.moveTo(X(i),Y(i)-H(i));for(let i=n;i>=0;i--)c.lineTo(X(i),Y(i)+H(i));c.closePath()},'#f4f1ea',7);line(()=>{for(let i=0;i<=n;i++)i?c.lineTo(X(i),Y(i)+H(i)*.5):c.moveTo(X(i),Y(i)+H(i)*.5)},8,'#8a1f2c')}}
 if(t>21.5&&t<21.78)limb(A,[mix(A[0],DX+40,IO((t-21.5)/.2)),mix(A[1],820,IO((t-21.5)/.2))],60);
 if(t>23.15){const g=IO((t-23.15)/.8);limb(A,[mix(A[0],560,g),mix(A[1],356,g)+Math.sin(t*24)*3*(g>.95)],40,11)}
 if(o.f)o.f()})};
const Cam=(t,a,b,t0,d,f)=>{const k=ease(t,t0,d);cam(mix(a[0],b[0],k),mix(a[1],b[1],k),mix(a[2],b[2],k),f)};
const ONE=[
[-3,t=>Cam(t,[600,690,1.3],[560,710,1.48],-3,3.2,()=>all8(t))],
[.5,t=>Cam(t,[960,540,1.0],[1060,600,1.16],1.2,3.2,()=>all8(t))],
[5.1,t=>Cam(t,[1060,640,1.34],[1060,640,1.42],5.1,1.6,()=>all8(t))],
[6.85,t=>Cam(t,[800,620,1.9],[800,620,2.0],6.85,1.8,()=>all8(t))],
[8.75,t=>Cam(t,[1060,590,1.16],[1060,590,1.2],8.75,5,()=>all8(t))],
[13.95,t=>Cam(t,[820,660,1.75],[820,660,1.82],13.95,1.5,()=>all8(t))],
[15.35,t=>cam(PX,640,2.1,()=>all8(t))],
[16.15,t=>Cam(t,[1090,590,1.18],[960,540,1.0],16.9,.7,()=>all8(t))],
[22.25,t=>Cam(t,[960,540,1.0],[560,330,2.0],22.9,.9,()=>all8(t))]
];
film([
...ONE,
[24.7,(t,u)=>push(u,960,520,1.12,()=>sh5(t,8*Math.exp(-u*5),()=>{D('villa');const k=u<.12||(u>.2&&u<.27)?0:.62;al(k,()=>box(-100,-100,2200,1400,'#0f1426'));per('aur',t,{x:960,y:1110,s:1.04,near:0,far:undefined,look:[960,560],still:0});if(u<.27)al(.35,()=>box(-100,-100,2200,1400,'#dfe9ff'))}),.14)],
[26,(t,u)=>push(u,960,560,1.3,()=>{D('villa');wear(BOTH,()=>per('jb',t,{x:960,y:1040,s:.9,near:0,far:0,look:[1060,300],r:Math.sin(t*40)*.7}))},.05)],
[26.9,(t,u)=>push(u,960,540,1.16,()=>{D('villa');const k=IO((u-.9)/.4);per('aur',t,{x:900,y:1090,s:.98,look:[1500,800],near:undefined,far:[mix(652,720,k),mix(960,600,k),-20,()=>{if(u>.5)sandalG(0,-20,.8,-.9)}]})},.03)],
[28.6,(t,u)=>push(u,960,620,1.7,()=>{D('villa');wear(BOTH,()=>per('jb',t,{x:960,y:1040,s:.8,look:t<29.3?[1200,300]:[1000,520]}))},.1)],
[30.1,(t)=>old(0,t,2.7)],
[32.3,(t)=>old(1,t,1.7)],
[33.05,(t)=>old(2,t,1.7)],
[34.9,(t)=>old(3,t,1.7)],
[37.7,(t)=>{old(4,t,1.7);const u=t-39.4;if(u>0){at(1000-u*900,430-u*1300+u*u*500,()=>at(-590*.9,-500*.9,bigNose,0,.9),u*-11);at(1150+u*700,330-u*1100+u*u*500,()=>at(-478*.9,-260*.9,()=>D('wig'),0,.9),u*9)}}],
[40.1,(t,u)=>push(u,960,600,1.12,()=>{rays(t,'#3f8a88','#123a40');const a=cl((u-.55)/.55),b=cl((u-1.1)/.5),N=a>=1,H=b>=1;
 per('da3',t,{x:1010,y:1120,s:.72,look:N?[1000,300]:[1000,200],near:undefined,far:undefined,mod:q=>{q.lid=H?.9:.2;q.ms=.7;q.sw=0;if(N&&!H){q.px=8;q.py=12}},sy:1,face:N?()=>{c.save();c.translate(590,500);c.rotate(Math.PI);c.translate(-590,-500);bigNose();c.restore()}:0,over:H?()=>{c.save();c.translate(478,0);c.scale(-1,1);c.translate(-478,0);D('wig');c.restore()}:0});
 if(!N)at(1085,mix(-250,770,a*a),()=>at(-590*.72,-500*.72,bigNose,0,.72),a*9);if(!H&&b>0)at(1010,mix(-250,600,b*b),()=>at(-478*.72,-280*.72,()=>D('wig'),0,.72),b*6);
 useOld(1.7,()=>{const o=t-1.7;per('aur',o,{x:560,y:1130,s:.92,near:undefined,far:[720,520+Math.sin(t*4)*10,-20,()=>sandalG(0,-40,.8,-1.3)]});per('jb',o,{x:1440,y:1080,s:.58,f:1,near:0,far:[690,820,-10,()=>{line(()=>{c.moveTo(0,40);c.lineTo(0,-110)},12,'#94673f');shape(()=>c.rect(0,-120,110,72),'#fff',6)}],mod:put({lid:1.05,ms:-1,bt:-.8})})});slam(t,40.2,'WINNER: MOM',960,230,140)})],
...OLDS.slice(6).map((q,i)=>[q[0]+1.7,t=>old(i+6,t,1.7)])
]);FA=[];go();
