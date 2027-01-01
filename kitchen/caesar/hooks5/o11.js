// opening version 2: thief before birth, "Mine.", the house, the army, the sandal, vegetables, school, title, into the real history
{
// moods for this film: every joke gets its own face
Object.assign(EM,{terror:{es:1.32,ps:.38,lid:-.1,bt:-1,br:8,mo:.5,mw:1.35,ms:-.8,sw:1,hat:14},confuse:{b2:20,bt:.15,lid:.45,ms:-.25,mw:.8,hr:9,lx:6},realize:{es:1.18,ps:.72,lid:-.05,br:15,bt:-.1,ms:-.1,mw:.7},suspect:{bt:.7,lid:1.12,b2:12,ms:-.35,mw:.8,hr:-3,lx:-17},exhaust:{lid:1.22,bt:-.75,ms:-.7,mo:.14,hy:9,hr:5,dy:5},embar:{ms:.45,mw:1.4,lid:.35,bt:-.8,lx:19,ly:-3,sw:.8},falsec:{ms:.95,mw:1.3,lid:.75,b2:15,bt:-.2,hr:-5,hy:-4},devast:{bt:-1.25,lid:.35,es:1.1,ps:1.15,ms:-1.5,mw:1.25,hy:7,dy:4},blank:{lid:1.02,ms:-.05,mw:.8,bt:0,lx:10,ly:0},shout:{bt:.9,es:1.12,ps:.7,lid:0,mw:1.45,ms:-.8},relief:{lid:1.9,ms:.7,bt:-.7,br:6,mw:1.1,hy:5},calmx:{lid:1.1,bt:.55,ms:-.12,mw:.85,hr:-2},proudm:{ms:1,mw:1.25,lid:1.85,bt:-.5,br:8,hr:-6}});
Object.assign(SOFT,{exhaust:14,devast:16,relief:12,calmx:12,blank:8,suspect:9,proudm:9});
useP('aur jb jb2 jb3 jk jc mar pu1 pu2 te1 da1 da2 da3 doc do2 gen sul sen cas gau ver gua cou');
addP('mrs',{b:'general',c:'#3a5a8a',am:'#b8a06a',hair:'short',hc:'#9a948a',sk:'#e0ab84',old:1,n:'s1',F:{lid:.7,bt:.8,ms:-.6},m:[572,600,34],bw:18,bags:1});useP('mrs');
useP('ra rb rc',1.35);useS('swordI table1 street2');useH();TL.dur=137.2;CO.VT='rb';CO.RE='sen';HANDS.jm=0;
// grown-up Caesar in uniform: the same head, a general's body
OLD.jm=()=>{const z=czParts();return[BODYS.general({c:'#a3242c',am:'#d9b45a',sk:'#f2d3bb'}),z.skull,0,z.defs+DEF2.replace('<defs>','<defs>')]};CH.jm=CH.jc;NOSE.jm=NOSE.jc;useP('jm');CO.JC='jc jm';
// the wreath slips to the side
{const o=OLD.jb3;OLD.jb4=()=>{const z=o(),cr=openCrown(),a=cr.indexOf('<path d="M306,470'),far=cr.slice(0,a),m='fill="#33261f"/>',near=cr.slice(cr.lastIndexOf(m)+m.length),W=s=>`<g transform="translate(26 34) rotate(15 470 330)">${s}</g>`;if(!z[1].includes(far.trim())||!z[1].includes(near.trim()))throw Error('wreath');return[z[0],z[1].replace(far.trim(),'').replace(near.trim(),()=>W(far+near)),z[2],z[3]]}}useP('jb4');
const J={n:1},JW={n:1,w:1},JB3={n:1,w:1,b:1};let TILT=0,NOAUR=0;
{const p0=per;per=function(n,t,p){if(NOAUR&&n==='aur')return;if(TILT&&n==='jb'){const k=SP.jb3_s;SP.jb3_s=SP.jb4_s;try{p0(n,t,p)}finally{SP.jb3_s=k}return}p0(n,t,p)}}
TL.K=[];const SN0=['ra','rb','rc'];
MD('aur',0,'exhaust',1.3,'worry',2.4,'exhaust',5.9,'angry',7.7,'shut',7.9,'shock',9.2,'soft',20.6,'proudm',26,'happy',34.3,'shock',37.5,'worry',39.7,'shock',40.3,'calmx',57.7,'calmx',69,'calmx',71.5,'soft',79.3,'calmx',112,'happy');
MD('doc',0,'flat',2.3,'confuse',2.9,'realize',4.1,'suspect',5.02,'terror',7.9,'dead',9.7,'exhaust',11.7,'terror',14.1,'happy',22.3,'falsec',25.2,'think',26.4,'shock',28.35,'relief');
MD('do2',28.9,'realize',29.35,'exhaust',34.3,'shock',37.4,'terror',38.6,'dead',45,'sad',63,'terror');
MD('da1',0,'worry',1.9,'shock',4.9,'shock',6,'embar',7.9,'terror',9.2,'happy',13,'proud');MD('da2',16,'proud',17.0,'confuse',17.5,'realize',18.0,'devast',23.8,'falsec');
MD('da3',24.1,'flat',24.35,'shout',25.3,'suspect',26.5,'terror',26.63,'shout',28,'angry',31,'devast',34.2,'realize',34.9,'dead',37.4,'shock',38.6,'devast',39.7,'dead',42,'realize',45,'confuse',46,'sad',63,'terror');
MD('jb',0,'blank',46,'blank',56.5,'realize',58,'worry',67,'shock',68.5,'flat',70.2,'devast',74,'blank');
MD('gen',41,'worry',45.3,'angry',46.05,'shout',47.9,'angry',51.3,'realize',52.2,'devast',63,'terror');for(const n of SN0)MD(n,47,'proud',55.55,'shock',60.3,'realize',62.5,'terror');
MD('jk',85,'blank',92.3,'think',93.25,'blank',98,'smug',99.3,'blank',101,'blank',105.9,'smug');MD('te1',85,'falsec',88.4,'happy',93.5,'flat',95.5,'embar',99.6,'shock',100.2,'dead',101,'exhaust',104,'falsec',105.5,'worry');MD('mar',85,'happy',93.6,'flat',95.6,'terror',98,'terror',100,'sad');MD('pu1',85,'n',95.5,'shock');MD('pu2',85,'n',95.5,'shock');
MD('jc',72,'smug',79.3,'realize',79.9,'embar',81.7,'devast',83.5,'sad',84.7,'exhaust');MD('jm',72,'proud',78.4,'suspect',78.8,'terror',107,'smug');MD('sen',119,'angry',128.5,'suspect',129.6,'flat',131.8,'falsec');MD('cas',119,'angry',127.9,'suspect',129.7,'realize',130.9,'embar',132.3,'angry');
MD('gau',72,'terror');MD('gua',72,'terror');MD('cou',72,'terror');MD('ver',72,'sad');MD('sul',130,'angry');MD('mrs',130,'angry');
const SN=SN0;
const Cam=(t,a,b,t0,d,f,r=0)=>{const k=IO((t-t0)/d);cam(mix(a[0],b[0],k),mix(a[1],b[1],k),mix(a[2],b[2],k),f,r)};
const PACS=[[19.5,20.75],[70.7,72.5]];const pk=t=>{for(const [a,b] of PACS)if(t>a&&t<b+.2)return t<b?1-E3((t-a)/.2):BK(t,b,6);return 1};
const poof=(u,x,y,s=1)=>{if(u<0||u>.42)return;const k=u/.42;for(let i=0;i<9;i++){const a=i/9*6.283+.3,r=(40+120*E3(k))*s;al(1-k*k,()=>shape(()=>c.arc(x+Math.cos(a)*r,y+Math.sin(a)*r*.8,(34*(1-k)+8)*s,0,7),'#fffaf0',5*s))}if(k<.35)al(1,()=>shape(()=>{for(let i=0;i<16;i++){const a=i/16*6.283,q=(i%2?100:55)*s;i?c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q):c.moveTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.closePath()},'#fff3c0',6*s))};
// a very small hand on a very long arm. P = bezier points, k = how far it is out
const BZ=(P,u)=>{const v=1-u;return[0,1].map(i=>v*v*v*P[0][i]+3*v*v*u*P[1][i]+3*v*u*u*P[2][i]+u*u*u*P[3][i])};
const tiny=(P,k,m,item,wig=0)=>{if(k<=0)return;k=Math.min(1,k);const N=18,e=BZ(P,k),b=BZ(P,Math.max(0,k-.04)),a=Math.atan2(e[1]-b[1],e[0]-b[0])+wig;line(()=>{for(let i=0;i<=N;i++){const q=BZ(P,k*i/N);i?c.lineTo(...q):c.moveTo(...q)}},13);at(e[0],e[1],()=>{if(item)item();c.scale(1.05,1.05);hand10(0,0,a,'#f2d3bb',m);at(-4,0,()=>{line(()=>{c.moveTo(0,-11);c.lineTo(0,11)},13);line(()=>{c.moveTo(0,-9);c.lineTo(0,9)},7,'#e3b740')},a)})};
const watch=(s=1,t=0)=>at(0,0,()=>{line(()=>{c.moveTo(0,-34);c.lineTo(0,34)},24);line(()=>{c.moveTo(0,-34);c.lineTo(0,34)},15,'#d9a53a');shape(()=>c.arc(0,0,27,0,7),'#f2c84b',6);shape(()=>c.arc(0,0,18,0,7),'#fffdf2',3.5);line(()=>{c.moveTo(0,0);c.lineTo(Math.cos(t)*12,Math.sin(t)*12);c.moveTo(0,0);c.lineTo(0,-9)},4);al(.9,()=>shape(()=>c.arc(-14,-14,5,0,7),'#fff',0))},0,s);
const wallet=(s=1)=>at(0,0,()=>{shape(()=>{c.moveTo(-26,-30);c.bezierCurveTo(-64,0,-54,50,0,50);c.bezierCurveTo(54,50,64,0,26,-30);c.closePath()},gL(-50,0,50,0,[0,'#7a4826'],[.4,'#b0703e'],[1,'#6b3d1f']),6.5);line(()=>{c.moveTo(-28,-28);c.lineTo(28,-28)},12);line(()=>{c.moveTo(-28,-28);c.lineTo(28,-28)},6,'#e3b740');shape(()=>{c.moveTo(-22,-34);c.quadraticCurveTo(-34,-56,-12,-50);c.quadraticCurveTo(0,-62,12,-50);c.quadraticCurveTo(34,-56,22,-34);c.closePath()},'#a8683a',5.5);shape(()=>c.arc(0,12,14,0,7),'#f2c84b',4)},0,s);
const pedestal=()=>{shade(1420,1012,140,.3);const g=gL(1320,0,1520,0,[0,'#cbb894'],[.35,'#fff8e6'],[1,'#c0ab86']);shape(()=>c.rect(1328,862,184,150),g,7);for(const x of [1360,1396,1444,1480])line(()=>{c.moveTo(x,890);c.lineTo(x,982)},5,'#b9a27a');shape(()=>c.rect(1312,848,216,30),g,7);shape(()=>c.rect(1312,988,216,28),g,7)};
const furn=(k=3)=>{if(k>1){shade(1215,790,150,.25);at(1215,735,()=>IT.table[2](0));at(1165,622,()=>IT.pot[2](1),0,.8);at(1262,622,()=>IT.pot[2](0),0,.8)}if(k>2){shade(1660,842,70,.25);at(1660,765,()=>IT.chair[2](0),0,1,1)}};
const rm=()=>{D('room');furn()};
// ---------- 1 the birth
const TB=7.85;
const birth=t=>{const sp=t>=TB,e=sp?0:(t<1.25?.5:t>5.9&&t<7.5?.35:0)+1.6*IO((t-7.5)/.3);
 sh5(t,e*3+24*Math.exp(-Math.max(0,t-TB)*9)*(sp?1:0)+7*Math.exp(-Math.max(0,t-8.42)*10)*(t>8.42?1:0),()=>{rm();pedestal();
 // father behind
 {const bk=t>TB?jolt(t,TB+.05,-70,10,3):t>1.9&&t<2.6?-20*Math.sin((t-1.9)/.7*3.14):0;shade(1070,962,112);per('da1',t,{x:1070,y:960,s:.6,f:t<TB+.3?1:0,bd:bk,look:t<2.1?[640,860]:t<4?[800,700]:t<5?[1000,860]:t<TB?[500,700]:t<9.4?[1420,760]:[1600,900],near:t<TB?[520,612+Math.sin(t*24)*6,40,0,0,undefined,-60]:undefined,far:t>TB&&t<9?[790,560,-30,0,'o']:undefined,nt:t<TB,hd:t<TB?5:0})}
 const lump=Math.exp(-(((t-1.35)/.16)**2))+Math.exp(-(((t-4.02)/.16)**2));
 bed9(t,{big:sp?mix(1.5,-1.35,BK(t,TB,7)):.6+.25*lump+.05*Math.sin(t*5)+1.0*IO((t-7.5)/.33)+Math.sin(t*37)*.06*e,sh:Math.min(1.6,e)+lump*.4,flap:sp&&t<TB+1?Math.sin(cl((t-TB)/.5)*Math.PI)*1.4:lump*.35,hd:t<1.25?Math.sin(t*9)*5:sp?jolt(t,TB,20,12,4):t>5.8?10:-4,bd:-e*6,look:t<1.3?[1000,200]:t<4.6?[700,860]:t<TB?[860,500]:[1400,620],near:t>5.9&&t<7.6?[280,690+Math.sin(t*11)*22,-20,0,'o']:0,far:0});
 // hand one: takes the watch
 const WX=[716,806],P1=[[600,880],[650,930],[690,900],WX],h1=t<1.3?0:t<1.72?BK(t,1.3,10):t<1.9?1:1-IO((t-1.9)/.24);
 // hand one again: looks for more
 const P2=[[600,880],[660,940],[720,930],[742,840]],h2=t<3.95?0:t<4.95?BK(t,3.95,9):1-IO((t-4.95)/.25);
 // hand two: round the back
 const P3=[[560,985],[820,1060],[1130,1030],[1012,868]],h3=t<4.45?0:t<4.8?IO((t-4.45)/.32):t<4.93?1:1-IO((t-4.93)/.34);
 // he flies
 const a=cl((t-TB)/.1),b=cl((t-TB-.1)/.66),bx=b>0?mix(836,1420,b):mix(640,836,a),by=b>0?mix(690,850,b)-Math.sin(b*Math.PI)*330:mix(890,690,a),land=TB+.76;
 const baby=()=>{if(!sp)return;if(b>=1)shade(1420,850,82,.28);per('jb',t,{W:{},pac:1,x:bx,y:b>=1?850:by,s:.52,f:1,r:b>=1?0:b>0?-720*b-60:-70,bd:b>=1?jolt(t,land,34,13,5):0,mod:q=>{q.sy*=1+jolt(t,land,-.2,22,7)},look:t<11?[1100,560]:[960,500],near:b<1?0:undefined,far:b<1?0:undefined})};
 // the doctor
 const f=cl((t-TB-.07)/.5),fl=t>TB+.07,X=fl?mix(870,1160,E3(f)):870,Y=fl?mix(1012,1062,f)-Math.sin(f*Math.PI)*210:1012,rr=fl?84*E3(f*1.15)+(f>=1?jolt(t,TB+.57,-9,20,7):0):0,hup=IO((t-9.55)/.6);
 if(!fl)shade(870,1014,130);else shade(X+230,1066,260,.22);if(h3>0&&!fl)tiny(P3,h3,t<4.8?'o':0,t>=4.85?()=>at(4,22,()=>wallet(.9)):0);
 const give=()=>at(-4,0,()=>watch(1,t*.6),1.57),back=t>4.12?IO((t-4.12)/.22):0;
 const doc=()=>per('doc',t,{x:X,y:Y,s:.66,f:1,r:rr,bd:fl?(f<1?-50*Math.sin(f*3.14):0):t<1.25?28+Math.sin(t*12)*12:t<2.3?20:t<4?6-26*IO((t-2.9)/.14)*(t<3.4?1:0):t<5?mix(6,-34,back):t<5.6?-20:t<7.5?-8:24,look:t<1.25?[620,860]:t<1.95?[600,860]:t<2.35?[690,880]:t<3?[716,820]:t<3.95?[590,860]:t<4.95?[650,880]:t<5.9?[1040,880]:t<TB?[380,640]:f<1?undefined:t<9.5?undefined:[1420,720],hd:(t>4.95&&t<5.8?-14:0)+44*hup+(t>2.3&&t<2.9?8:0),
  nw:fl?undefined:t<1.3?[690,830+Math.sin(t*12)*18,10,0,'o']:t<2.9?[WX[0]+20,WX[1]+6,10,t<1.72?give:0,t<1.72?'o':0]:t<5?[770,860,20,0,0]:t<5.9?[690,760+Math.sin(t*30)*6,-10,0,'o']:undefined,
  near:fl?(f<1?[200,640,-20,0,'o']:hup>0?undefined:[250,760,-20,0,'o']):undefined,
  fw:fl?undefined:t<1.3?[730,770-Math.sin(t*12)*18,0,0,'o']:t<3.95?undefined:t<5.2?[mix(760,1012,back),mix(850,850,back),mix(10,60,back),t<4.85?()=>at(6,24,()=>wallet(.95)):0,t<4.85?0:'o']:t<5.9?[1010,760+Math.cos(t*30)*6,-10,0,'o']:undefined,
  far:fl?(f<1?[800,640,-20,0,'o']:[740,760,-20,0,'o']):undefined,mod:fl&&t<9.6?k=>{if(f>=1){k.lid=t%.6<.3?1.25:1.9;k.px=Math.cos(t*12)*13;k.py=Math.sin(t*12)*11}}:0});
 if(b>=1)baby();doc();
 if(!fl){if(h1>0)tiny(P1,h1,t<1.72?'o':0,t>=1.72?()=>at(6,0,()=>watch(1,t*.6),.4):0);if(h2>0)tiny(P2,h2,'o',0,Math.sin(t*19)*.5)}
 if(f>=1&&t<9.5)for(let i=0;i<4;i++){const s=t*5+i*1.57;at(X+395+Math.cos(s)*92,930+Math.sin(s)*26,()=>shape(()=>{for(let k=0;k<10;k++){const z=k/10*6.283-1.57,d=k%2?7:17;k?c.lineTo(Math.cos(z)*d,Math.sin(z)*d):c.moveTo(Math.cos(z)*d,Math.sin(z)*d)}c.closePath()},'#ffd95e',4),t*3)}
 if(b<1)baby();
 puff(660,860,(t-TB)/.5,3.2,'#fff');puff(1420,852,(t-land)/.4,1.5,'#e6d2b4');puff(1330,1060,(t-TB-.57)/.5,2.6,'#e6d2b4')})};
const mumC=t=>cam(430,690,1.85,()=>birth(t));
// two people close
const show=(t,n,W,o={})=>{rm();pedestal();shade(1420,850,82,.28);const u=t-o.a;per(n,t,{x:1120,y:1012,s:.66,bd:o.bd??(18+jolt(t,o.a,16,12,5)),look:o.look||[1420,690],far:o.far||[mix(700,800,IO(u/.25)),mix(880,640,IO(u/.25)),-10,0,'o'],near:o.near,mod:o.mod,hd:o.hd||0});per('jb',t,{W,pac:pk(t),x:1420,y:850,s:.52,f:1,look:[1100,620]})};
const solo=(t,W,z=2.2,o={})=>cam(1416,690,z,()=>{rm();if(o.dark)al(.62*o.dark,()=>box(0,-30,1920,1140,'#1a0d14'));pedestal();if(o.dark)glow(1416,640,420,'255,214,120',.55*o.dark);per('jb',t,{W,pac:pk(t),x:1420,y:850,s:.52,f:1,look:o.look||[1200,600]})},o.r||0);
const dadC=(t,n,o)=>cam(960,o.cy||590,o.z||1.5,()=>{rm();shade(960,1010,190);per(n,t,{x:960,y:1010,s:.9,...o})});
// ---------- 3 the house
const RF=34.15,WL=37.4,F1=37.8,F2=37.97,F3=38.14,FL=38.5,BD=39.72;
const clipP=(L,f)=>{c.save();c.beginPath();poly(L);c.clip();f();c.restore()};
const house=(t,o={})=>{const roof=t<RF,walls=t<WL,hgt=128;D('field');
 if(t<FL){if(walls){if(roof)D('room');else{clipP([[-50,hgt],[1970,hgt],[1970,1140],[-50,1140]],()=>D('room'));box(-50,hgt-10,2020,15,gL(0,hgt-10,0,hgt+5,[0,'#f0dfc0'],[1,'#a88b62']));const k=(t-RF)/.3;if(k<1)c.save(),c.translate(0,-700*k*k),c.rotate(k*.12),clipP([[-50,-60],[1970,-60],[1970,hgt],[-50,hgt]],()=>D('room')),c.restore()}}else clipP([[150,700],[1770,700],[1925,752],[1925,1140],[-5,1140],[-5,752]],()=>D('roomF'))}
 furn(t<F1?3:t<F2?0:0);if(t>=F1&&t<F2)0;
 if(t<F3){pedestal();per('jb',t,{W:JB3,pac:1,x:1420,y:850,s:.52,f:1,look:t<34?[780,600]:t<36?[1100,560]:[780,700]})}
 // bed and mother
 const bk=t<BD?0:cl((t-BD)/.16);if(bk<1){NOAUR=bk>0?1:0;c.save();c.translate(bk*bk*2400,0);bed9(t,{big:-1.35,near:0,far:0,look:t<34.1?[800,600]:t<35?[700,-100]:t<39?[900,500]:[820,500]});c.restore();NOAUR=0}
 if(t>=BD){const g=cl((t-BD-.16)/.22),G=g*g;shade(470,1000,150,.25*G);per('aur',t,{x:mix(560,620,G),y:mix(868,1010,G),s:.62,r:mix(-52,-78,G),sy:1,near:g<1?[240,560,-20,0,'o']:undefined,far:g<1?[760,560,-20,0,'o']:undefined,mod:q=>{q.sy*=1+jolt(t,BD+.38,-.12,22,8)},look:g<1?[600,200]:[960,300]});puff(420,1005,(t-BD-.38)/.45,2.6,'#c9d79a')}
 // father on his stool
 const sit=t<31.35?IO((t-31.05)/.25):1,drop=t<F3?0:cl((t-F3-.16)/.16),yy=mix(mix(1010,948,sit),1012,drop*drop)-(t<31.35?Math.sin(sit*3.14)*40:0);shade(770,1012,125);if(t<F3)at(770,980,()=>{shape(()=>c.rect(-62,0,18,36),'#7a4f2d',6);shape(()=>c.rect(44,0,18,36),'#7a4f2d',6);shape(()=>c.rect(-96,-36,192,36),gL(0,-36,0,0,[0,'#c08a54'],[1,'#8a5a34']),7)});
 per('da3',t,{x:770,y:yy,s:.66,bd:t<RF?22+3*Math.sin(t*2):t<35?-22*IO((t-RF-.15)/.2):t<WL?4:t<F3?12*Math.sin(t*16):0,hd:t<RF?9:t<35?-16*IO((t-RF-.15)/.2):0,look:t<RF?(t<32.6?[820,1100]:[1000,700]):t<35?[780,-200]:t<37.2?[960,560]:t<F3?[1500,600]:t<BD?[960,560]:[520,900],near:t<RF?[440,900,30]:undefined,far:t<RF?[570,890,30]:t>WL&&t<FL?[780,620,-20,0,'o']:undefined,mod:q=>{q.sy*=1+jolt(t,31.35,-.12,20,8)+jolt(t,F3+.32,-.17,22,8)}});
 shade(1060,1012,120);per('do2',t,{x:1060,y:1012,s:.66,f:t<37.3?1:t<39.6?0:1,look:t<RF?[780,600]:t<37?[900,-200]:t<39.6?[1700,700]:[500,900],bd:t>WL&&t<WL+.9?-26*Math.sin((t-WL)/.9*3.14):0,far:t>WL&&t<39.4?[760,600,-20,0,'o']:undefined});
 for(const [a,x,y,s] of [[RF,960,40,2.6],[WL,420,400,3],[WL,1500,400,3],[F1,1215,680,1.7],[F1+.06,1660,760,1.3],[F3,1420,800,2],[F3,770,960,1.1],[FL,560,1040,2],[FL,1400,1040,2]])poof(t-a,x,y,s)};
const star=(u,x,y,s=1)=>{if(u<0||u>.3)return;const k=K(u,0,3);al(1-IO((u-.16)/.14),()=>{shape(()=>{for(let i=0;i<20;i++){const a=i/20*6.283+.1,q=(i%2?330:180)*s*k;i?c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q*.85):c.moveTo(x+Math.cos(a)*q,y+Math.sin(a)*q*.85)}c.closePath()},'#fff3c0',9);shape(()=>{for(let i=0;i<20;i++){const a=i/20*6.283+.1,q=(i%2?210:120)*s*k;i?c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q*.85):c.moveTo(x+Math.cos(a)*q,y+Math.sin(a)*q*.85)}c.closePath()},'#f5b23c',0)})};
const sandalG=(x,y,s=1,r=0)=>at(x,y,()=>{shape(()=>{c.moveTo(-110,0);c.bezierCurveTo(-120,-46,-50,-48,0,-34);c.bezierCurveTo(50,-52,122,-46,118,2);c.bezierCurveTo(112,48,40,42,0,28);c.bezierCurveTo(-50,40,-106,40,-110,0)},gL(0,-46,0,46,[0,'#d9a25c'],[1,'#a06a34']),9);al(.35,()=>shape(()=>c.ellipse(0,0,80,18,0,0,7),'#7a4a20',0));for(const [a,b] of [[-20,30],[40,86]])line(()=>{c.moveTo(a,-40);c.quadraticCurveTo(b,0,a+6,38)},17);for(const [a,b] of [[-20,30],[40,86]])line(()=>{c.moveTo(a,-40);c.quadraticCurveTo(b,0,a+6,38)},9,'#6b3f1c');shape(()=>c.arc(36,0,9,0,7),'#e3b740',4)},r,s);
// ---------- the horse with its rider. rear: 0..1 on the back legs
const horseR=(t,x,y,s,o={})=>{const g=o.go?1:0,i=g?Math.floor((t*26))%12:12,ph=(t*26/12)*6.283,bob=g?Math.sin(ph)*16*s:0;shade(x+50*s,y,330*s,.26*(1-(o.air||0)));at(x,y,()=>{c.scale(o.f?-s:s,s);c.translate(-230,-700);c.translate(0,bob/s);c.rotate(0);D('ha'+i);if(o.rider){const m=per;at(0,0,()=>o.rider(ph))}D('hb'+i)},0);};
const riderG=(t,o={})=>ph=>per('gen',t,{x:402,y:330+(o.go?Math.sin(ph+1)*16:0),s:.62,clip:1010,bd:(o.go?Math.sin(ph)*16+14:0)+(o.bd||0),hd:o.go?Math.sin(ph+.8)*7:0,far:o.far||[760,800+(o.go?Math.sin(ph)*18:0),20],near:o.near||[700,850+(o.go?Math.sin(ph)*18:0),40],look:o.look,mod:o.mod,mute:o.mute});
const rear=(t,x,y,s,k,f,g)=>{c.save();c.translate(x-(f?-1:1)*40*s,y);c.rotate((f?1:-1)*k*.62);c.translate(-x+(f?-1:1)*40*s,-y);g();c.restore()};
const dust=(t,x,y,n=6,s=1,col='#d9c79a')=>{for(let i=0;i<n;i++){const a=((t*1.7+i/n)%1);puff(x+Math.sin(i*5.3)*60*s-a*80*s,y-a*16,a,1.7*s,col)}};
const so=(t,i,x,y,s,o={})=>{const h=o.go?Math.abs(Math.sin(t*(o.hz||9)+i*1.3))*(o.hop||40)*s:0;if(!o.noSh)shade(x,y,150*s,.24);if(o.spear)at(x+(o.f?-1:1)*-120*s,y-h,()=>{line(()=>{c.moveTo(0,-40*s);c.lineTo(0,-1240*s)},16*s);line(()=>{c.moveTo(0,-40*s);c.lineTo(0,-1240*s)},9*s,'#94673f');shape(()=>poly([[0,-1370*s],[34*s,-1235*s],[-34*s,-1235*s]]),'#dfe2dc',6*s)},(o.go?Math.sin(t*9+i)*.05:0));
 per(SN[i%3],t,{x,y:y-h,s,f:o.f,r:o.r??(o.go?Math.sin(t*(o.hz||9)+i*1.3)*4:0),off:i*.77,mute:o.mute??1,look:o.look,bd:o.bd,far:o.far,near:o.near,mod:o.mod,nt:o.nt,ft:o.ft})};
// ---------- 4 the army
const arrive=t=>{const k=cl((t-41.9)/.85),x=mix(2700,1610,k),go=k<1,re=t<42.75?0:Math.sin(cl((t-42.75)/.9)*Math.PI),y=1020;sh5(t,go?4:0,()=>{D('field');shade(470,1002,150);per('aur',t,{x:620,y:1010,s:.62,r:-78,look:[960,100],hd:-10});shade(560,962,110);per('do2',t,{x:600,y:900,s:.54,look:[1400,500]});shade(800,1012,120);per('da3',t,{x:800,y:1010,s:.64,look:[1400,480],bd:jolt(t,42.7,-34,9,4),far:undefined});
 rear(t,x,y,.95,re,1,()=>horseR(t,x,y,.95,{f:1,go,air:re,rider:riderG(t,{go,bd:re*20+(go?0:10*Math.sin(t*5)),look:t>43.5?[820+Math.sin(t*5)*500,700]:undefined,far:t>43.7?[700+Math.sin(t*9)*40,560,-20,0,'o']:undefined})}));
 if(go)dust(t,x+220,1020,9,1.9);if(t>42.6)puff(1510,1020,(t-42.68)/.5,3.4,'#d9c79a');puff(1680,1020,(t-43.66)/.4,3,'#d9c79a')})};
const SCR=q=>{q.mo=.85+.15*Math.sin(T*22);q.es=1.26;q.ps=.5;q.bt=-1;q.lid=-.1;q.sw=1};
// soldiers far away are small ready pictures
const BK_=['bk0','bk1','bk2'];const bake=()=>{[0,1,2].forEach(i=>{const q=.5,k=document.createElement('canvas');k.width=1100*q;k.height=1300*q;const o=c;c=k.getContext('2d');c.scale(q,q);c.translate(75,160);per(SN[i],0,{x:475,y:1084,s:1,f:1,still:'proud',near:0,far:[740,470,-20,0,0],mod:q=>{q.mo=.55;q.lid=.2}});c=o;lad('bk'+i,k,[-550,-1244,1100,1300],q)})};
const PLX=1180,PLY=668;
const ROWS=[...Array(15)].map((_,r)=>{const k=r/14;return{y:642+300*Math.pow(k,1.7),s:.062+.30*Math.pow(k,1.35)}});
const bottle=(s=1)=>at(0,0,()=>{line(()=>{c.moveTo(0,120);c.lineTo(0,-130)},20);line(()=>{c.moveTo(0,120);c.lineTo(0,-130)},11,'#94673f');at(0,-330,()=>{shape(()=>c.roundRect(-92,-120,184,320,44),gL(-92,0,92,0,[0,'#cfe3ee'],[.3,'#ffffff'],[1,'#a9c4d4']),9);c.save();c.beginPath();c.roundRect(-86,-20,172,214,38);c.fillStyle='#fff6e0';c.fill();c.restore();for(let i=0;i<4;i++)line(()=>{c.moveTo(34,10+i*42);c.lineTo(78,10+i*42)},7,'#b8323c');shape(()=>c.roundRect(-100,-160,200,52,14),'#e3b740',8);shape(()=>{c.moveTo(-58,-160);c.bezierCurveTo(-50,-200,-24,-196,-22,-236);c.bezierCurveTo(-20,-262,20,-262,22,-236);c.bezierCurveTo(24,-196,50,-200,58,-160);c.closePath()},'#f2b98f',8);al(.7,()=>line(()=>{c.moveTo(-60,-70);c.lineTo(-60,120)},16,'#fff'))})},0,s);
const cushion=(s=1)=>at(0,0,()=>{shape(()=>{c.moveTo(-110,-30);c.quadraticCurveTo(0,-62,110,-30);c.quadraticCurveTo(130,10,104,36);c.quadraticCurveTo(0,56,-104,36);c.quadraticCurveTo(-130,10,-110,-30)},gL(0,-50,0,50,[0,'#c8404a'],[1,'#8a1f2c']),7);for(const x of [-112,112])shape(()=>c.arc(x,34,11,0,7),'#e3b740',5);c.save();c.translate(-580,-606-62);pacOn();c.restore();al(.5+.2*Math.sin(T*5),()=>{for(let i=0;i<8;i++){const a=i/8*6.283+T*.4;line(()=>{c.moveTo(Math.cos(a)*84,-62+Math.sin(a)*64);c.lineTo(Math.cos(a)*112,-62+Math.sin(a)*86)},7,'#ffe08a')}})},0,s);
const pacOn=()=>{at(580,606,()=>{shape(()=>{c.moveTo(-50,-4);c.bezierCurveTo(-48,-38,-18,-30,0,-24);c.bezierCurveTo(18,-30,48,-38,50,-4);c.bezierCurveTo(48,34,18,30,0,26);c.bezierCurveTo(-18,30,-48,34,-50,-4)},'#3fa7b8',6.5);line(()=>c.arc(0,22,19,-.3,3.45),12);line(()=>c.arc(0,22,19,-.3,3.45),6,'#f6d873');shape(()=>c.ellipse(0,2,17,14,0,0,7),'#f6d873',5.5)})};
const throne=(t,hz,o={})=>{const Y=PLY-Math.abs(Math.sin(t*hz))*10;
 for(const [j,d] of [[0,-170],[1,-58],[2,58],[1,170]])so(t,j,PLX+d,960,.44,{f:1,go:1,hz,hop:20,look:[PLX,200],near:[330,300,-10,0,'o'],far:[640,300,-10,0,'o'],nt:1,ft:2,mod:q=>{if(o.fr)o.fr(q);else{q.mo=.3;q.sw=.8;q.grit=j===1?1:0}}});
 at(PLX,Y,()=>{shape(()=>c.rect(-250,0,500,38),gL(0,0,0,38,[0,'#ffe08a'],[.5,'#e3b740'],[1,'#a87a24']),8);for(let i=0;i<9;i++)shape(()=>c.arc(-220+i*55,19,8,0,7),i%2?'#b8323c':'#3fa7b8',4);shape(()=>{c.moveTo(-108,0);c.bezierCurveTo(-140,-190,-70,-250,0,-262);c.bezierCurveTo(70,-250,140,-190,108,0);c.closePath()},gL(-110,0,110,0,[0,'#8a1f2c'],[.5,'#c8404a'],[1,'#8a1f2c']),8);line(()=>{c.moveTo(-88,-6);c.bezierCurveTo(-114,-170,-58,-222,0,-232);c.bezierCurveTo(58,-222,114,-170,88,-6)},7,'#e3b740')});
 per('jb',t,{W:JB3,pac:1,x:PLX,y:Y+4,s:.5,f:o.f??1,look:o.look||[400,700],r:Math.sin(t*hz)*1.5,mod:o.jm,far:o.fr?undefined:[740,700+Math.sin(t*5)*30,-10]})};
// whole army. t0 = the time at which everybody freezes
const army=(t,o={})=>{const fz=o.fz&&t>o.fz,tt=fz?o.fz:t,hz=7;D('field');
 ROWS.forEach((R,r)=>{const sp=R.s*330,n=Math.ceil(2200/sp)+2,sh=(tt*260*R.s+r*sp*.37)%(sp*3),by=Math.abs(Math.sin(tt*hz+r*.5))*52*R.s;for(let i=-3;i<n;i++){const x=-80+i*sp-sh+sp*3;if(r>8&&x<700&&!o.all)continue;const ph=Math.sin(tt*hz+r*.5+i)*.05;if((i+r)%3===0&&r>3)line(()=>{c.moveTo(x-120*R.s,R.y-by);c.lineTo(x-120*R.s,R.y-by-1300*R.s)},Math.max(2,13*R.s),'#7a5230');at(x,R.y-by,()=>D(BK_[((i%3)+3+r)%3],0,0,R.s),ph)}});
 if(fz){}
 const Fq=fz?q=>{q.es=1.25;q.ps=.5;q.bt=-1;q.lid=-.1;q.mo=0;q.grit=0;q.ms=-.7;q.sw=1;q.px=-15}:null;
 throne(tt,hz,{fr:Fq,...(o.th||{})});
 // in front: the holy bottle and the holy pacifier
 const st=fz?Math.sin(t*9)*3:0,ch=q=>{const b=Math.max(0,Math.sin((t-47.8)*6.283+.4));if(Fq)Fq(q);else{q.mo=.2+b*.6;q.bt=-.5}};
 so(tt,0,1640,1050,.6,{f:1,go:1,hz,look:[300,500],mod:ch,far:[700,520,-20,()=>bottle(.95),0],near:[560,640,10],ft:2});
 so(tt,2,860,1050,.6,{f:1,go:1,hz,look:fz?[200,400]:[820,800],r:fz?st-7:undefined,mod:fz?ch:q=>{q.lid=1.9;q.ms=.6;q.bt=-.5},near:[520,800,20],far:[770,790,20,()=>at(-30,-30,()=>cushion(1)),0],ft:2,nt:1})};
const GX=340,GY=1012;
const armyA=t=>{const gone=t>51.2,f=cl((t-51.85)/.22),y=gone?mix(790,GY,f*f):0,s=.62*.72;army(t,{});
 if(!gone)horseR(t,GX,GY,.72,{rider:riderG(t,{look:[PLX,560],mute:1,bd:-6})});else{shade(GX+120,GY+2,f<1?60:96);per('gen',t,{x:GX+123,y,s,look:t<51.3?[PLX,560]:t<51.84?[GX+123,1400]:t<52.9?[960,760]:[GX+300,560],hd:t>51.3&&t<51.84?10:0,far:f<1?(t<51.5?[700,850,40]:[800,560,-20,0,'o']):undefined,near:f<1?(t<51.5?[640,880,40]:[210,560,-20,0,'o']):undefined,bd:f<1&&t>51.5?Math.sin(t*34)*10:0,mod:q=>{q.sy*=1+jolt(t,52.07,-.24,20,8)}});puff(GX+123,GY,(t-52.07)/.45,2,'#d9c79a')}poof(t-51.2,GX+20,GY-260,1.7)};
const laurel=s=>at(0,0,()=>{for(let i=0;i<9;i++){const a=-1.5+i*.36;for(const z of [-1,1])at(Math.cos(a)*62,Math.sin(a)*24,()=>shape(()=>{c.moveTo(0,0);c.quadraticCurveTo(14,-16,44,0);c.quadraticCurveTo(14,14,0,0)},i%2?'#ecc24e':'#cf9f34',4),a+1.57+z*.5)}},0,s);
const proudH=t=>{D('field');const hz=7;for(let i=0;i<9;i++)so(t,i,120+i*230-((t-53)*60),800,.4,{f:0,go:1,hz,look:[1900,500],mod:q=>{q.mo=.25+.5*Math.max(0,Math.sin(t*12+i))}});const x=mix(700,960,(t-53.5)/1.6),s=1.05,i=Math.floor(t*13)%12;shade(x+40,1030,330);rear(t,x,1030,s,.07+.03*Math.sin(t*13),0,()=>at(x,1030-Math.abs(Math.sin(t*6.8))*16,()=>{c.scale(s,s);c.translate(-430,-700);D('ha'+i);D('hb'+i);at(722,8,()=>laurel(1),.5);
  // proud closed eye
  shape(()=>c.ellipse(786,98,31,31,0,0,7),'#7a4a2c',0);line(()=>{c.moveTo(758,98);c.quadraticCurveTo(786,118,814,96)},8);line(()=>{c.moveTo(758,58);c.quadraticCurveTo(786,40,814,60)},9,'#2b1c15')}));for(let i=0;i<5;i++)so(t,i+1,60+i*470-((t-53)*40),1085,.52,{f:0,go:1,hz,look:[x,500],far:[740,470,-20,0,'o'],mod:q=>{q.mo=.3;q.ms=.8}})};
// ---------- 5 Mom
const night=a=>al(a,()=>box(-60,-60,2040,1240,'#141a3a'));
const turn=t=>cam(PLX,520,2.0,()=>{const k=cl((t-56.95)/.75);D('field');ROWS.slice(0,12).forEach((R,r)=>{const sp=R.s*330;for(let i=0;i<2200/sp;i++)at(-40+i*sp+r*17,R.y,()=>D(BK_[(i+r)%3],0,0,R.s))});throne(55.55,7,{f:k<.5?0:1,fr:q=>{q.es=1.25;q.ps=.5;q.bt=-1;q.lid=-.1;q.px=-15;q.sw=1},look:k<1?[PLX+600*(k<.5?1:-1),520]:[300,560],jm:q=>{q.sx*=Math.max(.3,Math.abs(Math.cos(k*Math.PI)));q.lid=k<1?.9:.2;q.es=k<1?1:1.12;q.ps=k<1?1:.7;q.bt=k<1?0:-.6}})});
const momR=t=>{const k=IO((t-58.0)/.35)*(1-IO((t-58.65)/.35)),up=IO((t-58.65)/.4);D('field');night(.5);glow(960,520,760,'255,200,150',.26);per('aur',t,{x:880,y:1120,s:1.02,bd:64*k,look:k>.4?[1100,1060]:[1500,560],far:t<58.35?[mix(652,820,k),mix(898,960,k),20,0,'o']:[mix(820,720,up),mix(960,830,up),mix(20,30,up),()=>sandalG(10,-10,.82,mix(0,-.5,up)),0,-.4],near:undefined})};
const ecu=t=>{const u=t-59.3;box(-60,-60,2040,1240,gR(960,540,1150,[0,'#5a2a30'],[1,'#120810']));for(let i=0;i<14;i++){c.save();c.translate(960,560);c.rotate(i/14*6.283+.1);pf([[0,0],[1400,-50],[1400,50]],'rgba(255,210,130,.07)');c.restore()}const y=mix(860,560,E3(u/.28));sandalG(960,y,5.4,-.34);const g=cl((u-.3)/.42);if(g>0&&g<1){c.save();c.translate(960,560);c.rotate(-.34);c.beginPath();c.moveTo(-594,0);c.bezierCurveTo(-648,-248,-270,-260,0,-184);c.bezierCurveTo(270,-280,658,-248,637,10);c.bezierCurveTo(605,260,216,226,0,151);c.bezierCurveTo(-270,216,-572,216,-594,0);c.clip();pf([[mix(-900,900,g)-60,-400],[mix(-900,900,g)+90,-400],[mix(-900,900,g)-60,400],[mix(-900,900,g)-210,400]],'rgba(255,255,240,.42)');c.restore()}const q=(u-.62)/.4;if(q>0&&q<1){const s=Math.sin(q*3.14);at(1500,330,()=>shape(()=>{for(let i=0;i<8;i++){const a=i/8*6.283,r=i%2?18:150;i?c.lineTo(Math.cos(a)*r,Math.sin(a)*r):c.moveTo(Math.cos(a)*r,Math.sin(a)*r)}c.closePath()},'#fffbe0',0),q*1.2,s)}};
const vetC=t=>{D('field');night(.2);for(let i=0;i<4;i++)so(t,i,260+i*470,900,.54,{f:1,look:[200,600],noSh:1,mod:q=>{q.ps=.5;q.es=1.2;q.lid=0;q.bt=-.9}});const k=IO((t-60.5)/.18);per('rb',t,{x:960,y:1330,s:1.5,f:1,look:[200,480],mod:q=>{q.ps=mix(1.25,.28,k);q.es=mix(1,1.3,k);q.lid=mix(.5,-.1,k);q.bt=-.9*k;q.ms=-.6;q.sw=k;q.hr=-3*k},hd:0})};
const swordC=t=>{const k=cl((t-62.14)/.3);D('field');night(.14);for(let i=0;i<4;i++)so(t,i+1,300+i*440,900,.56,{f:1,look:[200,600],mod:q=>{q.ps=.5;q.es=1.2;q.lid=0;q.bt=-.9},noSh:1});const pt=t>62.5;per('ra',t,{x:960,y:1190,s:1.16,f:1,look:[200,560],bd:pt?jolt(t,62.5,-30,15,4):0,near:pt?[420,640+Math.sin(t*40)*6,20,0,'o']:undefined,far:pt?[830,690+Math.sin(t*40)*6,-20,0,'p',-.15]:[780,800,0,k>0?0:()=>at(6,-10,()=>D('swordI',-24,-280,1.1),.3),k>0?'o':0],mod:q=>{q.es=1.3;q.ps=.5;q.bt=-1;q.lid=-.1;q.sw=1;q.hat=pt?22+Math.sin(t*40)*5:0}});if(k>0)at(mix(610,560,k),mix(850,1150,k*k),()=>at(6,-10,()=>D('swordI',-24,-280,1.1)),.3-k*2.2)};
const RUNS=[];{let a=3;const rn=()=>{a=(a*16807)%2147483647;return a/2147483647};for(let i=0;i<46;i++){const y=770+rn()*300,late=i>30;RUNS.push({i,L:i%2?-1:1,y,s:.30+(y-770)/300*.38,x:150+rn()*1620,v:640+rn()*560,d:rn()*.5+(late?.9+rn()*1.1:0),late})}RUNS.sort((p,q)=>p.y-q.y)}
const bush=(x,y,s,sh)=>at(x+sh,y,()=>{for(const [a,b,r,q] of [[-60,-30,46,'#4f7a3a'],[58,-28,48,'#5a8742'],[0,-62,56,'#679a4a'],[-24,-22,44,'#6fa44f'],[30,-16,40,'#5f9046']])shape(()=>c.arc(a,b,r,0,7),q,6);for(const [a,b,r,q] of [[-48,-28,34,'#4f7a3a'],[46,-26,36,'#5a8742'],[0,-52,42,'#679a4a']])shape(()=>c.arc(a,b,r,0,7),q,0)},0,s);
const R0=63.5;
const run=t=>{const u=t-R0;sh5(t,9*cl(3.6-u),()=>{D('field');
 const fl=(n,x0,y,s,v,d,o={})=>{const w=Math.max(0,u-d),p=w>0,tr=o.trip&&w>o.trip?w-o.trip:0,x=x0+v*(tr?Math.min(w,o.trip+.25)+Math.max(0,tr-1):w),hz=17;if(x<-260||x>2180)return;const dn=tr?IO(tr/.18)*(1-IO((tr-.75)/.25)):0;per(n,t,{x,y:y-(p&&!dn?Math.abs(Math.sin(t*hz+x0))*62*s:0),s,f:v<0,r:(v<0?-1:1)*82*dn+(p&&!dn?Math.sin(t*hz+x0)*7:Math.sin(t*60)*1.2),bd:p&&!dn?34:0,mod:o.mod||SCR,mute:1,look:v<0?[x-900,y-300]:[x+900,y-300],near:o.near||[230,430+Math.sin(t*23+x0)*90,-20,0,'o'],far:o.far||[760,430+Math.cos(t*21+x0)*90,-20,0,'o'],off:x0*.01});if(p)puff(x-Math.sign(v)*70*s,y,(t*3+x0*.01)%1,2.4*s,'#d9c79a')};
 let g=0;for(const q of RUNS){if(!g&&q.y>880){g=1;fl('da3',1260,900,.56,-820,.6);fl('do2',1000,930,.58,880,.8);
}
  fl(SN[q.i%3],q.late?(q.L<0?2150:-240):q.x,q.y,q.s,q.L*q.v*(q.late?1.5:1),q.d,{trip:q.i===7||q.i===20?.35:0})}
 // a shield nobody wants any more
 {const k=cl((u-.55)/.95);if(k>0&&k<1)at(mix(760,1500,k),mix(760,900,k)-Math.sin(k*3.14)*560,()=>at(-496*.5,-898*.5,()=>{c.scale(.5,.5);D('shl')}),k*11)}
 {const w=Math.max(0,u-.4),x=420+720*w,hp=w>0?Math.abs(Math.sin(t*17+420))*40:0;if(x<2300){fl('gen',420,1050,.64,720,.4,{near:[330,250,-10,0,'o',undefined,-90],far:[640,250,-10,0,'o',undefined,90]});at(x+30,1050-590-hp,()=>{c.scale(.7,.7);c.translate(-430,-420);const h=w>0?Math.floor(t*30)%12:12;D('ha'+h);D('hb'+h)},Math.sin(t*17)*.07)}}
 {   const sh=Math.sin(t*48)*3;shade(1600,1066,150);per('rb',t,{x:1600+sh,y:1060,s:.56,f:1,look:u%1.1<.6?[200,600]:[960,560],near:[420,930,20],far:[560,930,20],mod:k=>{k.es=1.25;k.ps=.45;k.lid=-.1;k.bt=-1;k.ms=-.5;k.mo=0;k.sw=1;k.grit=1}});bush(1600,1074,.72,-sh*.5)}
 if(u>1.3)per('jb',t,{W:JB3,pac:1,x:960,y:1035,s:.56,look:u%1<.5?[200,700]:[1800,700]})})};
const left=(t)=>{for(const [x,y,r,s] of [[250,900,.9,.42],[1420,930,2.4,.42],[1690,1060,-.3,.52]]){shade(x,y+4,70*s*2);at(x,y-46*s,()=>at(-476*s,-330*s,()=>D('ra_h'),0,s),r)}};
const alone=t=>{const u=t-67.4;TILT=t>68.45?1:0;D('field');left(t);for(let i=0;i<9;i++){const a=cl(u/2+i*.06);soft(200+i*190,980-a*130,190,90,'#e9dab4',.34*(1-a))}shade(960,1037,100);per('jb',t,{W:JB3,pac:1,x:960,y:1035,s:.66,look:u<.5?[300,700]:u<1?[1700,700]:[960,420],mod:q=>{q.sy*=1+jolt(t,68.45,-.05,26,8)}});TILT=0};
const well=t=>{TILT=1;D('field');left(t);shade(640,1032,170);per('aur',t,{x:640,y:1030,s:.86,look:[1230,800],bd:10,near:[300,880,-40,()=>sandalG(-6,24,.8,1.5)],far:t>69.15?[mix(652,800,IO((t-69.15)/.3)),mix(898,760,IO((t-69.15)/.3)),20,0,'o',.1]:undefined});shade(1230,1037,100);const o=IO((t-70.85)/.45)*.5+IO((t-71.35)/.4)*.5;
 per('jb',t,{W:{w:1,b:1,n:t<70.85?1:0},pac:pk(t),x:1230,y:1035,s:.62,f:1,look:t<70?[640,520]:t<71.2?[1200,1200]:[700,560],hd:t>70.2&&t<71.2?-6:0,far:o>0?[mix(640,985,o),mix(700,640,o),-14,()=>at(20-590*.9,-16-516*.9,()=>bigNose(),0,.9)]:undefined});TILT=0};
// ---------- 6 the punchline
const ill=(t,i,u)=>{box(-60,-60,2040,1240,gR(960,540,1200,[0,'#6a4023'],[1,'#2a170c']));const r=[-.02,.016,-.012][i];at(960,540+40*Math.pow(1-cl(u/.14),2),()=>{soft(14,24,900,540,'#000',.6);box(-830,-470,1660,940,'#f3e4bd');c.save();c.beginPath();c.rect(-790,-430,1580,860);c.clip();c.translate(-960,-560);
 if(i===0){D('field');for(let j=0;j<6;j++)per(j%2?'gau':'ver',t,{x:1040+j*140,y:900+(j%2)*120,s:.5,f:1,still:undefined,r:-8-j*2,look:[500,600],mod:SCR,near:[230,430+Math.sin(t*23+j)*80,-20,0,'o'],far:[760,430+Math.cos(t*21+j)*80,-20,0,'o'],mute:1})}
 if(i===1){box(-60,-60,2040,800,gL(0,0,0,700,[0,'#7fc0d8'],[1,'#ffe6b0']));soft(1500,230,300,300,'#fff3c0',.9);for(const [x,w,h] of [[1250,520,380],[1640,420,300],[880,300,210]]){pf([[x-w/2,710],[x,710-h],[x+w/2,710]],gL(x-w/2,0,x+w/2,0,[0,'#f0cf86'],[.5,'#e3b765'],[.51,'#b9884a'],[1,'#a87a40']));for(let q=1;q<8;q++)line(()=>{const y=710-h*q/8,z=w/2*(1-q/8);c.moveTo(x-z,y);c.lineTo(x+z,y)},2,'rgba(110,70,30,.25)')}box(-60,690,2040,500,gL(0,690,0,1100,[0,'#f0d79a'],[1,'#d3a75f']));for(let q=0;q<12;q++)soft(q*180,760+(q*67)%300,240,22,q%2?'#fff3cf':'#a87a40',.2);for(let j=0;j<5;j++)per(j%2?'gua':'cou',t,{x:1080+j*165,y:930+(j%2)*100,s:.52,f:1,r:-6,look:[500,600],mod:SCR,near:[230,430+Math.sin(t*23+j)*80,-20,0,'o'],far:[760,430+Math.cos(t*21+j)*80,-20,0,'o'],mute:1})}
 if(i===2){D('street2');for(let j=0;j<7;j++)per(j%2?'ra':'rc',t,{x:1020+j*130+u*140,y:900+(j%2)*120,s:.5,r:6*Math.sin(t*17+j),look:[1900,600],bd:30,mod:SCR,near:[230,430+Math.sin(t*23+j)*80,-20,0,'o'],far:[760,430+Math.cos(t*21+j)*80,-20,0,'o'],mute:1})}
 shade(560,1000,190);per('jm',t,{x:560,y:1000,s:.84,look:[1300,600],bd:jolt(t,t-u+.1,30,12,5)+8,far:[790,430,-20,()=>at(0,0,()=>D('swordI',-24,-280,1.05),.5)],near:0,mute:1});c.restore();
 c.save();c.globalCompositeOperation='multiply';box(-790,-430,1580,860,'rgba(244,214,150,.42)');c.restore();c.strokeStyle='#8a5a2a';c.lineWidth=9;c.strokeRect(-790,-430,1580,860);words(['GAUL','EGYPT','ROME'][i],-760+150,360,104,BK(u,.1,6),{c:'#ffd95e'});if(u>.3)at(560,-290,()=>{shape(()=>c.roundRect(-170,-62,340,124,18),'rgba(200,52,42,.14)',11,'#c8342a');words('WON',0,5,100,1,{ne:1,c:'#c8342a'})},-.16,mix(2,1,K(u,.3,4)))},r)};
const shadowS=t=>{const w=t>78.15;cam(w?820:960,w?560:470,w?1.05:1.6,()=>{D('field');if(w){shade(480,1052,190);per('aur',t,{x:480,y:1050,s:.94,look:[1050,480],near:undefined,far:[740,600+Math.sin(t*6)*8,-20,()=>sandalG(0,-46,.84,-1.3),0,-1.4]})}shade(1060,1060,210);per('jm',t,{x:1060,y:1060,s:.96,look:!w?[1500,400]:t<78.75?[1500,500]:[500,480],near:!w?[330,930,-50]:[330,820,-20],far:!w?[790,430,-20,()=>at(0,0,()=>D('swordI',-24,-280,1.05),.4)]:[mix(790,720,IO((t-78.75)/.3)),mix(430,880,IO((t-78.75)/.3)),20,()=>at(0,0,()=>D('swordI',-24,-280,1.05),mix(.4,2.6,IO((t-78.75)/.3)))]})})};
const broc=(s=1)=>at(0,0,()=>{shape(()=>{c.moveTo(-12,40);c.lineTo(-9,-4);c.lineTo(9,-4);c.lineTo(12,40);c.closePath()},'#a9cf72',5.5);for(const [a,b,r] of [[-22,-12,20],[22,-12,20],[0,-28,24],[0,-8,18]])shape(()=>c.arc(a,b,r,0,7),'#4f8f3f',5.5);for(const [a,b] of [[-24,-16],[20,-16],[-2,-34]])shape(()=>c.arc(a,b,8,0,7),'#6fb055',0)},0,s);
const dinner=(t)=>{rm();const mo=q=>{const ch=t>80.2&&t<81.7||t>83.95&&t<84.75;if(ch){q.mo=.12+.3*Math.abs(Math.sin(t*13));q.ms=-.6;q.mw=1.2}};const sit=BK(t,79.75,7);
 shade(640,1032,170);per('aur',t,{x:640,y:1030,s:.9,look:[1180,640],near:undefined,far:[740,560+Math.sin(t*6)*(t<81.5?8:16),-20,()=>sandalG(0,-46,.84,-1.3),0,-1.4]});
 const last=t>=83.3,g=t<79.95?0:t<82?cl(Math.sin((t-80)*5.2)*.5+.5):cl((t-83.35)/.45);
 per('jm',t,{x:1210,y:mix(900,1046,sit)+0,s:.84,f:1,near:undefined,look:t<79.9?[700,560]:g>.5?[1000,900]:[690,480],mod:mo,hd:last&&t<84?6:0,far:t>79.95&&t<84.05?[mix(790,640,g),mix(860,640,g),20,()=>at(0,0,()=>{line(()=>{c.moveTo(0,36);c.lineTo(0,-30)},12);line(()=>{c.moveTo(0,36);c.lineTo(0,-30)},6,'#d9dcd6');if(g<.96)at(0,-58,()=>broc(1.1))})]:undefined,ft:2});
 at(1120,880,()=>D('table1',-350,0,1),0,1.0);at(1060,872,()=>{shape(()=>c.ellipse(0,0,150,26,0,0,7),'#fffaf0',7);shape(()=>c.ellipse(0,-3,108,16,0,0,7),'#e6dcc8',0);const n=t<80.6?5:t<81.5?3:t<82.5?2:t<83.3?1:0;for(let i=0;i<n;i++)at(-70+i*35,-34-(i%2)*8,()=>broc(1.05),(i-2)*.14)})};
const apple=(x,y,s=1,col='#c8342a',txt)=>at(x,y,()=>{shape(()=>{c.moveTo(0,-34);c.bezierCurveTo(-60,-60,-66,40,-14,42);c.bezierCurveTo(-4,36,4,36,14,42);c.bezierCurveTo(66,40,60,-60,0,-34)},col,6);al(.45,()=>shape(()=>c.ellipse(-22,-8,8,15,.4,0,7),'#fff',0));line(()=>{c.moveTo(0,-32);c.quadraticCurveTo(2,-52,12,-58)},7);shape(()=>c.ellipse(24,-50,16,8,-.4,0,7),'#6f9a3a',4);if(txt)words(txt,0,4,txt.length>5?20:26)},0,s);
const klass=(b1,o={})=>{D('class');const X=620,Y=160,W=680,H=340;soft(X+W/2,Y+H+14,W*.56,26,'#2a1a08',.4);box(X-20,Y-20,W+40,H+40,gL(0,Y-20,0,Y+H+20,[0,'#a8713f'],[1,'#6a4023']));box(X,Y,W,H,gL(X,Y,X+W,Y+H,[0,'#3f5a4b'],[1,'#2b4136']));for(let i=0;i<9;i++)soft(X+90+i*62,Y+60+(i*97)%230,90,26,'#dfe8dc',.07);box(X+20,Y+H+4,W-40,14,'#8a5730');box(X+W-120,Y+H-4,46,10,'#fff');words(b1,X+W/2,Y+(o.b2?120:170),o.sz||118,1,{ne:1,c:'#f4f1ea'});if(o.b2)words(o.b2,X+W/2,Y+242,58,1,{ne:1,c:'#e6d6a0'})};
const desk=(x,y,s=1)=>{shade(x,y+150*s,260*s,.22);at(x,y,()=>D('table1',-350,0,1),0,s)};
const kid=(t,n,x,y,s,o={})=>per(n,t,{x,y,s,f:1,look:[300,520],...o});
const title=(t,u)=>{const k=IO((u-.55)/.5),Z=[[960,-20],[900,140],[1010,280],[920,430],[1000,590],[910,760],[990,900],[940,1100]];const half=s=>{c.save();c.translate(s*k*170,k*30*s);c.rotate(s*k*.05);c.beginPath();poly([[s<0?-900:2820,-300],...Z.map((q,i)=>i?q:[q[0],-300]),[s<0?-900:2820,1400]]);c.clip();mcam(12.5,41.8,.72,()=>{gmap({f:()=>{for(const r of ['rome','gaul','spain','prov','greece','asia','africa','egypt'])region(r,'#c0402e',.8)}})});c.restore()};box(0,0,1920,1080,'#1a0f0c');sh5(t,u>.35?12*Math.exp(-(u-.35)*3):0,()=>{half(-1);half(1);if(u>.35)line(()=>{const n=Math.ceil(cl((u-.35)/.2)*Z.length);Z.slice(0,Math.max(2,n)).forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q))},k>.05?.01:14)});if(u>1){al(.35*IO((u-1)/.3),()=>box(0,0,1920,1080,'#1a0f0c'));slam(t,t-u+1.05,'JULIUS CAESAR',960,400,215);if(u>1.5)words('THE MAN WHO BROKE ROME',960,600,108,BK(u,1.5));if(u>2.1)per('jb',t,{pac:1,x:960,y:mix(1420,1100,BK(u,2.1,9)),s:.56,look:[960,300]})}};
// ---------- 7 school
add('shl',pb(shield2()),.8);
const stick=()=>{line(()=>{c.moveTo(0,40);c.lineTo(0,-150)},14);line(()=>{c.moveTo(0,40);c.lineTo(0,-150)},8,'#b8834f')};
const pile=(x,y,s=.9)=>{for(const [a,b] of [[-36,0],[36,0],[0,-44],[72,-44]])apple(x+a*s*1.1,y+b*s,s)};
const mini=(t,i,x,y,s,f)=>{const h=Math.abs(Math.sin(t*8+i))*10*s*2;shade(x,y,120*s);at(x,y-h,()=>{c.scale(f?1:-1,1);D(BK_[i%3],0,0,s)})};
const tower=(t,x,y,s)=>{shade(x,y,110*s);at(x,y+Math.sin(t*11)*2,()=>{shape(()=>{c.moveTo(-70,-20);c.lineTo(-54,-330);c.lineTo(54,-330);c.lineTo(70,-20);c.closePath()},gL(-70,0,70,0,[0,'#8a5a30'],[.4,'#c08a54'],[1,'#7a4b29']),8);for(let i=1;i<5;i++)line(()=>{c.moveTo(-68+i*3,-20-i*62);c.lineTo(68-i*3,-20-i*62)},5);line(()=>{c.moveTo(-60,-84);c.lineTo(52,-262);c.moveTo(60,-84);c.lineTo(-52,-262)},6);shape(()=>{for(const q of [-66,-22,22]){c.rect(q,-372,44,44)}},'#b9834f',7);shape(()=>c.rect(-24,-214,48,54),'#2a1a10',6);at(0,-372,()=>{line(()=>{c.moveTo(0,0);c.lineTo(0,-86)},8);shape(()=>{c.moveTo(0,-86);c.lineTo(62,-70+Math.sin(t*7)*4);c.lineTo(0,-48);c.closePath()},'#c8322c',6)});at(-96,-300,()=>{shape(()=>c.rect(-50,0,90,16),'#a8713f',6)});for(const q of [-48,48])at(q,-14,()=>{shape(()=>c.arc(0,0,30,0,7),'#a8713f',7);line(()=>{for(let i=0;i<4;i++){const a=i*.785;c.moveTo(Math.cos(a)*26,Math.sin(a)*26);c.lineTo(-Math.cos(a)*26,-Math.sin(a)*26)}},5)},-t*3)},0,s)};
const cata=(t,x,y,s,k)=>{shade(x,y,110*s);at(x,y,()=>{const a=mix(-1.25,.25,k);line(()=>{c.moveTo(0,-60);c.lineTo(Math.sin(a)*150,-60-Math.cos(a)*150)},18);line(()=>{c.moveTo(0,-60);c.lineTo(Math.sin(a)*150,-60-Math.cos(a)*150)},10,'#b9834f');at(Math.sin(a)*150,-60-Math.cos(a)*150,()=>{shape(()=>{c.arc(0,0,26,0,3.14);c.closePath()},'#8a5a30',6);if(k<.9)apple(0,-20,.62)},a);shape(()=>c.rect(-90,-50,180,24),'#a8713f',7);line(()=>{c.moveTo(-50,-46);c.lineTo(0,-120);c.lineTo(50,-46)},12);for(const q of [-62,62])shape(()=>c.arc(q,-20,24,0,7),'#8a5a30',7)},0,s)};
const class1=t=>{klass('4 - 2 = ?');per('te1',t,{x:330,y:1000,s:.78,near:undefined,far:[740,560+Math.sin(t*3)*16,-20,stick],look:t%2.4<1.5?[1060,700]:[960,540]});kid(t,'pu1',1440,905,.5,{look:[330,500]});kid(t,'pu2',1740,905,.5,{look:[330,500]});desk(1440,800,.5);desk(1740,800,.5);kid(t,'mar',1560,1010,.62,{look:t>86.8?[1100,850]:[330,500]});desk(1560,895,.62);kid(t,'jk',1060,1010,.68,{look:[330,500]});desk(1060,880,.72);pile(1130,868,.72)};
const teach=t=>cam(430,560,1.55,()=>{klass('4 - 2 = ?');per('te1',t,{x:430,y:1060,s:.94,near:t>90.3?[250,640+Math.sin(t*8)*14,-20,0,'o']:undefined,far:[780,560+Math.sin(t*7)*20,-20,()=>apple(6,-44,.95),0],look:t<90.3?[1300,760]:t<91.1?[1800,760]:[1300,760],bd:t>91.4?24:4})});
const jkC=(t,o={})=>cam(1060,680,1.9,()=>{klass('4 - 2 = ?');per('jk',t,{x:1060,y:1030,s:.82,f:1,look:o.look||[300,600],hd:o.hd||0});desk(1060,880,.86);pile(1170,866,.8)});
const siege=t=>{const u=t-95.95;cam(1400,640,1.4,()=>{klass('4 - 2 = ?');for(let i=0;i<7;i++)mini(t,i,1180+i*86,812,.16,i<3?0:1);per('mar',t,{x:1420,y:1000,s:.66,f:1,look:u<.5?[1200,900]:t<97.9?[960,560]:[1000,700],near:[240,560+Math.sin(t*22)*12,-20,0,'o'],far:[740,560+Math.cos(t*22)*12,-20,0,'o'],mod:q=>{q.sw=1}});desk(1420,880,.64);for(let i=0;i<6;i++)mini(t,i+1,1130+i*(i>2?118:100)+(i>2?30:0),1015+(i%2)*26,.22,i<3?0:1);tower(t,mix(960,1120,cl(u/1.9)),1000,.72)})};
const shot=t=>{const k=E3((t-99.65)/.14),f=cl((t-99.72)/.42),hit=t>100.14;sh5(t,hit?8*Math.exp(-(t-100.14)*8):0,()=>{klass('4 - 2 = ?');const X=mix(900,420,f),Y=mix(770,470,f)-Math.sin(f*3.14)*200;
 per('te1',t,{x:360-(hit?30*E3((t-100.14)/.2):0),y:1000,s:.8,bd:hit?jolt(t,100.14,-70,9,2.6):0,hd:hit?-10:0,look:hit?undefined:[900,600],near:hit?[220,600,-20,0,'o']:undefined,far:hit?[800,560,-20,0,'o']:undefined,mod:q=>{if(hit){q.px=-10;q.py=-12}}});
 kid(t,'mar',1560,1010,.62,{look:[1000,700],near:[280,620,-20,0,'o'],far:[720,620,-20,0,'o']});desk(1560,895,.62);for(let i=0;i<5;i++)mini(t,i,1330+i*104,1040,.2,i<2?0:1);tower(t,1290,1000,.62);
 kid(t,'jk',1060,1010,.7,{look:t<99.9?[900,800]:[400,520]});desk(1060,880,.74);pile(1130,868,.7);cata(t,900,838,.56,k);
 if(f>0&&!hit)apple(X,Y,.75);if(hit){const q=t-100.14;apple(470+q*260,500-q*300+q*q*1500,.8);star(q,440,500,.4)}})};
// ---------- 8 whose city
const romeChalk=()=>{const W='#eef2ea',L=(p,w=6)=>line(p,w,W);const tp=(x,y,w,h)=>{L(()=>{c.rect(x-w/2,y-h,w,h);for(let i=1;i<5;i++){c.moveTo(x-w/2+w*i/5,y-h);c.lineTo(x-w/2+w*i/5,y)}c.moveTo(x-w/2-14,y-h);c.lineTo(x,y-h-w*.3);c.lineTo(x+w/2+14,y-h);c.closePath()})};tp(960,400,170,100);tp(770,430,110,66);tp(1150,430,110,66);L(()=>{c.moveTo(680,442);c.quadraticCurveTo(960,404,1250,442)});words('ROME',960,218,70,1,{ne:1,c:W})};
const whose=t=>{klass('');romeChalk();per('te1',t,{x:400,y:1000,s:.8,near:t>104?[260,640,-20,0,'o']:undefined,far:t<103.7?[790,490+Math.sin(t*5)*18,-20,stick,0]:[760,680,-20,0,'o'],look:t<103.9?(t%1.9<.9?[960,330]:[1200,700]):[1200,700],over:0});kid(t,'pu1',1560,905,.48,{look:[400,500]});desk(1560,805,.48);kid(t,'jk',1230,1010,.7,{look:t<103.5?[960,330]:[400,500]});desk(1230,880,.74)};
const FR=[1060,560];const slow=t=>{const k=IO((t-105.5)/1.5);cam(1060,mix(660,600,k),mix(1.5,2.15,k),()=>{klass('');per('jk',t,{x:1060,y:1010,s:.9,f:1,look:[1040,430],near:undefined})})};
const grown=t=>cam(1060,600,2.15,()=>{D('field');night(.28);glow(1060,520,520,'255,190,120',.4);for(let i=0;i<7;i++)at(560+i*170,900,()=>D(BK_[i%3],0,0,.3));per('jm',t,{x:1060,y:1010,s:.9,f:1,look:[1040,430],far:[652,898,0]})});
// ---------- the real story
const frameP=(x,y,w,h,f)=>{soft(x+8,y+16,w*.66,h*.62,'#3a1a08',.4);box(x-w/2-20,y-h/2-20,w+40,h+40,gL(x-w/2,y-h/2,x+w/2,y+h/2,[0,'#f3d27a'],[.5,'#c9942e'],[1,'#8a5f1e']));c.save();c.beginPath();c.rect(x-w/2,y-h/2,w,h);c.clip();box(x-w/2,y-h/2,w,h,gR(x,y-20,h*.8,[0,'#8a6a5a'],[1,'#3a2420']));f();c.restore();line(()=>c.rect(x-w/2-20,y-h/2-20,w+40,h+40),6);line(()=>c.rect(x-w/2,y-h/2,w,h),4)};
const fam=t=>{D('villaR');const S=(n,x,y,o)=>per(n,0,{still:'flat',x,y,s:.44,near:0,far:0,...o});frameP(430,300,210,270,()=>S('sen',430,590));frameP(730,270,210,270,()=>S('cas',730,560));frameP(1030,300,210,270,()=>S('cou',1030,590));words('100 BC',1480,0,0);
 shade(700,1032,160);per('aur',t,{x:700,y:1030,s:.8,look:[970,820],far:[760,760,-20,0,'o']});shade(1270,1032,160);per('da1',t,{x:1270,y:1030,s:.8,f:1,look:[970,820],near:undefined,far:[760,740+Math.sin(t*3)*8,-20,0,'o']});
 at(980,1016,()=>{shape(()=>c.rect(-120,-80,240,76),gL(0,-80,0,0,[0,'#b9834f'],[1,'#7a4f2d']),8);line(()=>c.arc(0,-165,178,.8,2.34),16);line(()=>c.arc(0,-165,178,.8,2.34),8,'#8a5a30')},Math.sin(t*2)*.05);per('jb',t,{W:{},pac:1,x:980+Math.sin(t*2)*4,y:940,s:.5,clip:1060,near:0,far:0,look:t%3<1.8?[960,500]:[700,600],r:Math.sin(t*2)*3});at(980,1016,()=>shape(()=>{c.rect(-128,-94,256,62)},gL(0,-94,0,-30,[0,'#f4ead2'],[1,'#d9c8a4']),7),Math.sin(t*2)*.05);
 card(t,113.9,119.6,'100 BC','ROME',80,80)};
const loaf=(x,y,s=1)=>at(x,y,()=>{shape(()=>c.ellipse(0,0,74,44,0,0,7),gL(0,-44,0,44,[0,'#e6b063'],[1,'#a86a2c']),6.5);for(const a of [-34,0,34])line(()=>{c.moveTo(a-10,-26);c.lineTo(a+12,8)},6,'#8a5220')},0,s);
const knife=(s=1)=>at(0,0,()=>{shape(()=>{c.moveTo(0,-8);c.lineTo(110,-12);c.quadraticCurveTo(132,0,104,12);c.lineTo(0,10);c.closePath()},'#dfe5e6',5.5);shape(()=>c.roundRect(-58,-12,62,24,8),'#6b4226',5.5)},0,s);
const table=()=>{shade(960,1060,760,.28);shape(()=>{c.moveTo(250,830);c.lineTo(1670,830);c.lineTo(1740,905);c.lineTo(180,905);c.closePath()},gL(0,830,0,905,[0,'#c89058'],[1,'#9a6538']),8);shape(()=>c.rect(180,905,1560,40),gL(0,905,0,945,[0,'#8a5730'],[1,'#5f3a1f']),8);for(const x of [260,1600])shape(()=>c.rect(x,945,60,180),'#6b4326',8);for(const x of [520,1400]){shape(()=>c.ellipse(x,862,108,20,0,0,7),'#fffaf0',6);shape(()=>c.ellipse(x,860,70,11,0,0,7),'#d9cdb4',0)}at(1222,850,()=>IT.pot[2](1),0,.8)};
const supper=t=>{D('villaR');const kn=IO((t-127.95)/1.2),stop=t>129.75,sl=t>130.95?IO((t-130.95)/.55):0;
 // the children and the aunt pretend that everything is fine
 kid(t,'pu1',860,880,.42,{f:0,look:t%2<1?[400,600]:[1500,600],mod:q=>{q.bt=-.8;q.sw=.5}});per('aur',t,{x:1090,y:900,s:.56,f:1,look:t%2.6<1.3?[400,600]:[1500,600],near:0,far:0});
 shade(430,1040,150);per('cas',t,{x:430,y:1020,s:.86,look:t>128&&t<129.7?[960,860]:[1480,560],bd:t<127.9?16:12,hd:0});per('sen',t,{x:1490,y:1020,s:.86,f:1,look:t>129.6&&t<131?[960,840]:[440,560],bd:t<127.9?16:6});
 table();
 // the knife, and then the bread
 const kx=mix(880,880,0);if(!(kn>=1&&t<130.85))at(900,848,()=>knife(1),.04);loaf(mix(1060,1060,0)+(sl>0?0:0),846,sl>0?0:1);
 const S=[500,842],H=t<130.85?[mix(500,838,kn),mix(880,846,kn)]:t<131.0?[838+IO((t-130.85)/.15)*190,836]:[mix(1028,1290,sl),mix(836,800,sl)];
 if(t>127.95){line(()=>{c.moveTo(498,820);c.quadraticCurveTo((498+H[0])/2,760,H[0],H[1])},17);if(kn>=1&&t<130.85)at(H[0]+62,H[1]-4+(stop?0:Math.sin(t*40)*2),()=>knife(1),-.12-.25*IO((t-129.2)/.3)*(stop?0:1));if(sl>0||t>130.97)loaf(H[0]+40,H[1]-4,1);at(H[0],H[1],()=>hand10(0,0,0,'#e2b490',0),0,1.25)}
 if(t>131.3)at(1380,800,()=>hand10(0,0,3.14,'#eec3a0','o'),0,1.25),line(()=>{c.moveTo(1440,800);c.quadraticCurveTo(1450,820,1462,850)},0.01)};
const versus=(t,u)=>{const k=E3(u/.22),m=E3((u-.1)/.22);const H=(s,a,b,n,nm,sb)=>{c.save();c.translate(s*(1-(s<0?k:m))*1100,0);c.beginPath();poly(s<0?[[-20,-20],[1040,-20],[880,1100],[-20,1100]]:[[1040,-20],[1940,-20],[1940,1100],[880,1100]]);c.clip();box(-20,-20,1960,1120,gR(s<0?480:1440,500,900,[0,a],[1,b]));for(let i=0;i<12;i++)at(s<0?480:1440,560,()=>pf([[0,0],[1300,-60],[1300,60]],'rgba(255,240,200,.08)'),i/12*6.283+t*.1);for(let i=0;i<7;i++)at((s<0?60:1000)+i*150,1010-(i%2)*40,()=>{c.scale(s,1);D(BK_[i%3],0,0,.34)});per(n,t,{x:s<0?480:1440,y:1180,s:1.02,f:s>0,look:[960,560],near:[330,700,-20,()=>D('swordI',-24,-280,.9),0]});c.restore();if((s<0?k:m)>=1){words(nm,s<0?470:1450,110,140,BK(u,s<0?.22:.32,6),{c:'#ffd95e'});words(sb,s<0?470:1450,214,58,BK(u,.5,6))}};box(0,0,1920,1080,'#1a0f0c');H(-1,'#3f6ea8','#142a4a','mrs','MARIUS',"CAESAR'S UNCLE");H(1,'#b8323c','#4a0f14','sul','SULLA',"THE UNCLE'S ENEMY");line(()=>{c.moveTo(1040,-20);c.lineTo(880,1100)},20)};
// ---------- the film
CP={a5:[470,985],a6:[960,985],j1:[960,985,130],j2:[960,985,130],a3:[960,985,140],f2:[960,985,140],f3:[960,985,112],s2:[960,985,124],w1:[960,150,130],m3:[960,985,150],c7:[960,985,140]};
film([
[0,t=>cam(700,640,1.32,()=>birth(t))],
[2.28,t=>cam(850,640,2.05,()=>birth(t))],
[3.9,t=>cam(800,670,1.45,()=>birth(t))],
[5.1,t=>cam(880,620,2.0,()=>birth(t))],
[5.92,mumC],
[7.5,t=>cam(960,540,1.04,()=>birth(t))],
[9.35,t=>cam(1500,790,1.75,()=>birth(t))],
[12.1,t=>solo(t,{},2.3,{dark:IO((t-12.12)/.1),look:[1416,520],r:-.03})],
[14.1,t=>cam(1290,650,1.66,()=>show(t,'doc',J,{a:14.2}))],
[16.5,t=>{const k=IO((t-17.45)/.5);dadC(t,'da2',{z:1.55,look:t<17?[1700,640]:t<17.9?[1010,770]:[1600,640],near:t>17.45?[mix(512,556,k),mix(876,t>17.95?600:556,k),60,0,t<18?'p':0,t<18?-1.2:-.6,-110]:undefined,nt:t>17.45,bd:t>18?-8:0})}],
[19.38,t=>solo(t,J,2.15,{look:t<20.5?[1100,560]:[1416,560]})],
[20.65,t=>cam(430,690,1.95,()=>{rm();bed9(t,{big:-1.35,near:[330,700+Math.sin(t*9)*10,-20,0,'o'],far:0,look:[1400,500],hd:-8+6*Math.sin(t*7),bd:Math.sin(t*7)*8});for(let i=0;i<5;i++){const a=(t*.8+i*.2)%1;al(1-a,()=>at(400+i*46+Math.sin(t*4+i)*16,590-a*190,()=>shape(()=>{c.moveTo(0,16);c.bezierCurveTo(-34,-8,-18,-30,0,-10);c.bezierCurveTo(18,-30,34,-8,0,16)},'#e0505a',4),0,.7+.3*Math.sin(i)))}})],
[22.2,t=>cam(1290,650,1.66,()=>show(t,'doc',J,{a:22.3}))],
[23.8,t=>{const q=t>24.1;dadC(t,q?'da3':'da2',{z:1.5,cy:560,look:t<24.35?[1700,640]:[960,120],near:t>24.38?[330,mix(800,330,E3((t-24.38)/.15))+Math.sin(t*34)*12,-10,0,'o',-.5,-190]:undefined,far:t>24.38?[640,mix(800,322,E3((t-24.38)/.15))+Math.cos(t*34)*12,-10,0,'o',-2.6,190]:undefined,nt:t>24.38,ft:t>24.38?2:undefined,bd:jolt(t,24.38,-24,13,5)});cam(960,560,1.5,()=>poof(t-24.1,965,330,1.3))}],
[25.2,t=>cam(1290,650,1.66,()=>show(t,'doc',JW,{a:25.3}))],
[26.5,t=>dadC(t,'da3',{z:1.6,cy:600,look:[1700,600],near:[590,mix(880,760,E3((t-26.5)/.12))+Math.sin(t*30)*4,60,0,'o',-.3],far:[400,mix(880,850,E3((t-26.5)/.12))+Math.cos(t*30)*4,60,0,'o',3.3],ft:2,nt:1,bd:-16+jolt(t,26.6,-20,14,5)})],
[28.3,t=>{const q=t>28.9;cam(1290,650,1.66,()=>{show(t,q?'do2':'doc',q?JB3:JW,{a:20,bd:q?jolt(t,28.95,-20,14,5)+(t>29.4?10:0):6,look:q?(t<29.3?[1160,800]:[1420,700]):[900,600],far:undefined,near:q?(t>29.05&&t<29.5?[560,690,50,0,'o',-.9,-70]:undefined):[520,760,40,0,'o',-.3],hd:0});poof(t-28.9,1150,760,.9)})}],
[31.0,t=>cam(880,640,1.3,()=>house(t))],
[34.1,t=>house(t)],
[34.92,t=>cam(770,560,1.75,()=>house(t))],
[37.2,t=>house(t)],
[40.3,t=>{D('field');cam(960,560,1,()=>{shade(900,1060,300);per('aur',t,{x:960,y:1150,s:1.1,look:t<40.55?[300,300]:[1700,620],near:undefined,far:[652,898,0],hd:-3,over:()=>{for(const [x,y,r] of [[420,300,-.5],[560,288,.4],[350,380,-1]])at(x,y,()=>line(()=>{c.moveTo(0,0);c.quadraticCurveTo(6,-22,0,-46)},8,'#6f9a3c'),r)}})})}],
[41.9,t=>cam(1100,560,1.1,()=>arrive(t))],
[45.0,t=>cam(800,620,1.9,()=>arrive(t))],
[46.0,t=>cam(1560,470,1.5,()=>arrive(t))],
[47.55,t=>{const k=E3((t-47.62)/.42);cam(mix(470,960,k),mix(560,540,k),mix(2.4,1,k),()=>armyA(t))}],
[51.1,t=>cam(470,740,1.75,()=>armyA(t))],
[53.5,t=>proudH(t)],
[55.1,t=>cam(1160,600,1.2,()=>army(t,{fz:55.56,all:1}))],
[56.6,turn],
[57.9,t=>cam(960,540,1.1,()=>momR(t))],
[59.3,ecu],
[60.35,vetC],[62.0,swordC],[R0,t=>cam(960,545,1.03,()=>run(t))],[67.4,alone],[69.1,t=>cam(940,620,1.2,()=>well(t))],[70.3,t=>cam(1180,750,2.0,()=>well(t))],
[72.5,(t,u)=>ill(t,0,u)],[74.1,(t,u)=>ill(t,1,u)],[75.7,(t,u)=>ill(t,2,u)],
[77.3,shadowS],
[79.4,t=>cam(930,600,1.15,()=>dinner(t))],
[81.8,t=>cam(660,560,1.8,()=>dinner(t))],
[83.15,t=>cam(1180,690,1.8,()=>dinner(t))],
[85.05,class1],[88.35,teach],[92.1,t=>jkC(t,{look:t<93.2?[900,100]:[300,600],hd:t<93.2?6:0})],
[95.95,siege],[97.95,t=>jkC(t,{look:[1900,620]})],[99.35,shot],
[100.9,whose],[105.5,slow],[107.05,grown],
[108.6,(t,u)=>title(t,u)],
[113.3,t=>cam(960,540,1.0,()=>fam(t))],[117.2,t=>cam(980,760,1.8,()=>fam(t))],
[120.05,t=>cam(960,600,1.0,()=>fam(t))],[123.3,t=>cam(960,600,1.06,()=>supper(t))],
[125.15,t=>cam(440,600,2.0,()=>supper(t))],[126.5,t=>cam(1480,600,2.0,()=>supper(t))],[127.85,t=>cam(790,680,1.5,()=>supper(t))],
[129.6,t=>cam(1460,620,1.7,()=>supper(t))],[130.8,t=>cam(960,680,1.28,()=>supper(t))],[132.65,t=>cam(960,600,1.06,()=>supper(t))],
[134.25,(t,u)=>versus(t,u)]
]);FA=[];
READY=boot().then(()=>{lad('room',mkBirth(),[0,-30,1920,1140],2);lad('roomF',mkRoom({...ROOMS9.villaP,frames:[],things:[]}),[0,-30,1920,1140],2);lad('class',mkClass(),[0,-30,1920,1140],2);lad('field',mkField(),[0,-30,1920,1140],2);lad('villaR',mkRoom({...ROOMS9.villa,win:[1330,160,320,310],frames:[]}),[0,-30,1920,1140],2);bake()});
}
