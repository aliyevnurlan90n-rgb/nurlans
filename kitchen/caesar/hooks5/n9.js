BODYS.shirt=o=>S2('M350,612 C334,740 318,900 308,1084 L648,1084 C640,900 626,740 604,612Z','#f7f2e4',{inside:feet(o.sk)+ln('M420,760 L404,1030 M540,770 L556,1030',4,'#cfc7b4')+[[400,800],[540,830],[460,905],[590,950],[365,950],[515,1005]].map(([x,y])=>`<path d="M${x},${y+20} C${x-34},${y-4} ${x-20},${y-26} ${x},${y-8} C${x+20},${y-26} ${x+34},${y-4} ${x},${y+20}Z" fill="#d8404a"/>`).join('')})+S2('M356,640 C400,706 560,706 606,640 L606,676 C560,740 400,740 352,676Z','#e9e1cd',{sw:10,lw:5});
// the father's nose: one big round nose. on=1: part of a face
const nose9=(on)=>{if(on)line(()=>{c.moveTo(586,430);c.quadraticCurveTo(592,452,604,470)},5.5);c.beginPath();c.ellipse(590,516,66,53,0,0,7);c.fillStyle='#efb493';c.fill();c.save();c.clip();soft(604,540,84,56,'#dd7a5c',.75);al(.8,()=>shape(()=>c.ellipse(566,492,15,10,-.5,0,7),'#fff3e6',0));c.restore();line(()=>c.ellipse(590,516,66,53,0,0,7),6.5)};
bigNose=()=>nose9(0);NOSE.bn=()=>nose9(1);for(const k of ['da1']){NOSE[k]=()=>nose9(1)}
// one room, one shot, real physics: everything tiny Caesar steals flies over and piles up under him (matter.js, MIT)
addP('da4',{...DAD,b:'shirt',hair:'none'});CO.FA='da1 da2 da3 da4';
const PX=1420;// where he stands
const IT={// name: [w,h,draw]
 sol:[112,262,(i,t,l)=>{const a=t*17+i;per('s'+i%3,t,{x:0,y:444*.31,s:.31,near:l?0:[290,640+Math.sin(a)*120,-10],far:l?0:[720,640+Math.cos(a)*120,-10],mute:1,off:i*.37,look:l?undefined:[300,-200],mod:put(l?{lid:i%3?1:.5,ms:-.6,hy:0}:{es:1.25,ps:.55,bt:-1,mo:.9,lid:-.1})})}],
 gen:[150,330,()=>{}],dad:[150,330,()=>{}],
 horse:[330,210,()=>{const s=.42;D('ha12',-470*s,-340*s,s);D('hb12',-470*s,-340*s,s)}],
 pot:[96,120,i=>{shape(()=>{c.moveTo(-24,-60);c.bezierCurveTo(-70,-20,-50,56,-22,60);c.lineTo(22,60);c.bezierCurveTo(50,56,70,-20,24,-60);c.closePath()},['#c0703a','#4a8280','#b8862c'][i%3],7);line(()=>{c.moveTo(-42,-6);c.lineTo(42,-6)},6,'#f2e6c4')}],
 chair:[120,150,()=>{shape(()=>c.rect(-56,-75,20,150),'#94673f',6);shape(()=>c.rect(40,0,18,75),'#94673f',6);shape(()=>c.rect(-58,-8,118,22),'#b9834f',6);shape(()=>c.rect(-50,-60,8,50),'#b9834f',0)}],
 table:[260,110,()=>{shape(()=>c.rect(-110,-40,24,95),'#7a4f2d',6);shape(()=>c.rect(86,-40,24,95),'#7a4f2d',6);shape(()=>c.rect(-130,-55,260,26),'#a8713f',7)}],
 pic:[150,170,()=>{shape(()=>c.rect(-75,-85,150,170),'#e3b740',7);shape(()=>c.rect(-58,-68,116,136),'#6fa0b0',5);shape(()=>{c.moveTo(-40,68);c.quadraticCurveTo(-36,26,0,26);c.quadraticCurveTo(36,26,40,68);c.closePath()},'#fff',5);shape(()=>c.arc(0,-6,32,0,7),'#f0c4a0',5);shape(()=>{c.moveTo(-33,-8);c.quadraticCurveTo(-34,-48,4,-44);c.quadraticCurveTo(36,-40,32,-10);c.quadraticCurveTo(4,-30,-33,-8)},'#a8521f',4);for(const a of [-6,16])shape(()=>c.arc(a,-6,3.5,0,7),INK,0);shape(()=>c.ellipse(8,5,8,6,0,0,7),'#efb493',3)}],
 col:[84,330,()=>{shape(()=>c.rect(-30,-140,60,280),'#f0e6d0',7);for(const a of [-12,10])line(()=>{c.moveTo(a,-130);c.lineTo(a,130)},5,'#b9a27a');shape(()=>c.rect(-42,-165,84,30),'#fff6e2',7);shape(()=>c.rect(-42,135,84,30),'#fff6e2',7)}],
 wheel:[130,130,()=>{shape(()=>c.arc(0,0,65,0,7),'#a8713f',8);shape(()=>c.arc(0,0,46,0,7),'#d9b27a',6);for(let i=0;i<4;i++)line(()=>{const a=i*.785;c.moveTo(Math.cos(a)*46,Math.sin(a)*46);c.lineTo(-Math.cos(a)*46,-Math.sin(a)*46)},9,'#7a4f2d')}],
 sheep:[180,120,()=>{for(const a of [-50,-24,30,54])line(()=>{c.moveTo(a,30);c.lineTo(a,62)},12);shape(()=>{for(let i=0;i<=12;i++){const a=i/12*6.283,q=a-.26;c.quadraticCurveTo(Math.cos(q)*92,Math.sin(q)*62,Math.cos(a)*74,Math.sin(a)*46)}},'#fffaf0',7);shape(()=>c.ellipse(78,-22,30,26,.2,0,7),'#3a2f2a',6);for(const a of [70,92]){shape(()=>c.arc(a,-28,9,0,7),'#fff',0);shape(()=>c.arc(a+2,-27,4,0,7),INK,0)}}],
 bath:[250,120,()=>{shape(()=>{c.moveTo(-125,-55);c.lineTo(125,-55);c.bezierCurveTo(115,60,70,58,0,58);c.bezierCurveTo(-70,58,-115,60,-125,-55)},'#e9eef0',8);for(let i=0;i<7;i++)shape(()=>c.arc(-96+i*32,-62-(i%2)*10,20,0,7),'#fff',5)}],
 cloth:[190,70,()=>{shape(()=>{c.moveTo(-100,34);c.bezierCurveTo(-112,4,-84,-6,-70,-16);c.bezierCurveTo(-56,-40,-26,-30,-14,-38);c.bezierCurveTo(8,-52,34,-34,46,-26);c.bezierCurveTo(66,-26,76,-6,92,0);c.bezierCurveTo(112,10,108,28,98,34);c.closePath()},'#f4f1ea',6);line(()=>{c.moveTo(-66,-8);c.quadraticCurveTo(-30,8,-34,32);c.moveTo(-10,-30);c.quadraticCurveTo(14,-2,2,32);c.moveTo(44,-18);c.quadraticCurveTo(56,8,48,32)},4,'#b9b2a2');line(()=>{c.moveTo(-92,20);c.quadraticCurveTo(-30,-2,10,8);c.quadraticCurveTo(50,18,94,12)},8,'#8a1f2c')}]};
// [time, what, from x, from y, flight time]
const SP8=[[16.99,'cloth',PX-170,930,.3]];{const a=(t,n,x,y,f=.62)=>SP8.push([t,n,x,y,f]);
 a(17.2,'pot',1180,548,.5);a(17.42,'pic',905,300,.55);a(17.62,'pot',1290,548,.5);a(17.8,'table',1235,655,.5);a(18.0,'chair',1600,690,.5);a(18.2,'col',-140,500,.7);a(18.4,'bath',-180,640,.66);a(18.6,'wheel',-100,800);a(18.75,'sheep',-130,620);a(18.95,'horse',-240,560,.7);
 let i=0;for(let t=19.15;t<21.5;t+=.1){const L=i%2;a(t,i===17?'horse':i===11?'sheep':'sol',L?-120:980+(i*137)%760,L?480+(i*71)%240:-190,L?.6:.5);i++}
 a(19.8,'gen',-160,330,.85);a(21.75,'dad',820,800,.55);SP8.sort((p,q)=>p[0]-q[0])}
const SIM=(()=>{const {Engine,Bodies,Body,Composite}=Matter,e=Engine.create({positionIterations:10,velocityIterations:8});e.gravity.y=1;e.gravity.scale=.0034;
 const S=(x,y,w,h)=>Bodies.rectangle(x,y,w,h,{isStatic:true,friction:.9});Composite.add(e.world,[S(960,1100,4000,140),S(2010,300,120,2200),S(PX,945,190,170)]);const lw=S(985,820,60,500);
 const B=[],F=[],hits=[];let n=0;const t0=12.6,dt=1/120;for(let k=0;k<(25.2-t0)*120;k++){const t=t0+k*dt;if(k===Math.round((17.05-t0)*120))0;
  while(n<SP8.length&&SP8[n][0]<=t){const [ts,w,x,y,f]=SP8[n],d=IT[w],b=Bodies.rectangle(x,y,d[0]*.9,d[1]*.9,{friction:.75,frictionStatic:1.2,restitution:.16,density:w==='horse'?.0016:.001,frictionAir:0,chamfer:{radius:w==='wheel'?55:18}});
   const tx=PX+((n*173)%420)-190,ty=Math.min(700,820),N=f*60,g=.0034*16.667*16.667;Body.setVelocity(b,{x:(tx-x)/N,y:(ty-y)/N-g*N/2});Body.setAngularVelocity(b,((n%2?1:-1)*(.06+(n%4)*.035)));b.w8=w;b.i8=n;b.t8=ts;Composite.add(e.world,b);B.push(b);n++}
  const V=B.map(b=>b.speed);Engine.update(e,dt*1000);B.forEach((b,i)=>{if(!b.h8&&t-b.t8>.25&&V[i]-b.speed>5){b.h8=1;hits.push([t,b.position.x,b.position.y+40])}});
  if(k%4===0)F.push(B.map(b=>[b.position.x,b.position.y,b.angle,b.w8,b.i8,b.bounds.min.y,b.t8,b.h8||0]))}
 // the height of the pile under his feet, made smooth
 const H=F.map(L=>{let y=860;for(const q of L)if(Math.abs(q[0]-PX)<75&&q[7]&&q[1]>200)y=Math.min(y,q[5]+44);return y});const top=[];let y=860;H.forEach((h,i)=>{const L=F[i].filter(q=>i/30+t0-q[6]<.55).length;const m=Math.min(...H.slice(Math.max(0,i-3),i+1).map(v=>v));const tgt=H.slice(i,i+6).sort((a,b)=>b-a)[0];y+=(tgt-y)*(tgt<y?.3:.16);top.push(Math.max(y,405))});
 return{at:t=>{const i=Math.max(0,Math.min(F.length-1,Math.floor((t-t0)*30)));return t<t0?[]:F[i]},top:t=>t<t0?860:top[Math.min(top.length-1,Math.floor((t-t0)*30))],hits}})();
const shakeAt=t=>SIM.hits.reduce((a,h)=>t>h[0]&&t<h[0]+.25?a+7*Math.exp(-(t-h[0])*14):a,0);

// ---------- the bed: she really lies in it, under a sheet
const fold9=(L,w,a=.5)=>al(a,()=>line(()=>{c.moveTo(L[0],L[1]);c.quadraticCurveTo(L[2],L[3],L[4],L[5])},w,'#9c95a6'));
const bed9=(t,o={})=>{const big=o.big||0,sh=o.sh||0,wob=(a,s)=>Math.sin(t*a+s)*sh;
 shade(330,1003,350,.34);
 // headboard and frame
 shape(()=>{c.moveTo(10,985);c.lineTo(10,640);c.bezierCurveTo(6,560,70,560,72,640);c.lineTo(78,985);c.closePath()},gL(10,0,78,0,[0,'#6a4023'],[.5,'#a06a3c'],[1,'#7a4b29']),7);shape(()=>c.arc(41,590,26,0,7),'#c89a4a',6);
 shape(()=>{c.moveTo(60,842);c.lineTo(640,858);c.lineTo(640,912);c.lineTo(60,900);c.closePath()},gL(0,842,0,912,[0,'#a8713f'],[1,'#7a4b29']),7);for(const x of [84,598])shape(()=>{c.moveTo(x,890);c.bezierCurveTo(x-12,930,x+34,940,x+6,1000);c.lineTo(x+34,1000);c.bezierCurveTo(x+52,940,x+16,930,x+36,890);c.closePath()},'#8a5730',6);
 // mattress and pillows
 shape(()=>{c.moveTo(66,790);c.quadraticCurveTo(350,770,650,800);c.lineTo(648,862);c.quadraticCurveTo(350,856,64,850);c.closePath()},gL(0,780,0,862,[0,'#fbf6ea'],[1,'#d8cfc4']),6);
 shape(()=>{c.moveTo(74,800);c.bezierCurveTo(40,700,60,610,120,620);c.bezierCurveTo(190,628,250,720,262,800);c.quadraticCurveTo(160,822,74,800)},gL(60,0,262,0,[0,'#c9a2a6'],[.5,'#dcb9ba'],[1,'#b98b92']),7);
 // the mother
 per('aur',t,{x:470+wob(41,0)*.5,y:868,s:.56,r:-52,hd:30+(o.hd||0),bd:o.bd||0,near:o.near??0,far:o.far??0,look:o.look,sy:1});POS.aur={x:250,y:1010,s:.56};
 // the sheet, with her body below it
 const B=104+big*40+wob(37,1)*5,k=o.flap||0,top=[[196,800],[222,742],[300,790-B*.72],[372+wob(29,2)*5,792-B],[450,786-B*.72],[516,724-big*12+wob(33,3)*5],[574,716+wob(31,5)*4],[640,780-k*44]];
 const path=()=>{c.moveTo(...top[0]);for(let i=1;i<top.length-1;i++){const m=[(top[i][0]+top[i+1][0])/2,(top[i][1]+top[i+1][1])/2];c.quadraticCurveTo(...top[i],...m)}c.lineTo(672+k*46,786-k*70);c.quadraticCurveTo(668+k*20,850-k*40,664,918-k*40);for(let i=0;i<8;i++){const x=664-i*58;c.quadraticCurveTo(x-29,944+(i%2)*10-(i===0?k*50:0),x-58,920+(i%3)*5)}c.quadraticCurveTo(190,850,196,800);c.closePath()};
 if(k>.02)shape(()=>{c.moveTo(600,800);c.lineTo(664+k*40,790-k*60);c.lineTo(664,880);c.lineTo(600,870);c.closePath()},'#3a2430',0);
 c.beginPath();path();c.fillStyle=gL(0,640,0,930,[0,'#fffdf7'],[.45,'#f1ece8'],[1,'#c9c1cc']);c.fill();c.save();c.clip();soft(340,790-B*.7,120,90,'#ffffff',.9);soft(470,830,150,120,'#8f86a0',.2);soft(610,870,130,90,'#8f86a0',.2);
 fold9([300,760,360,800,350,900],6);fold9([420,742,450,810,430,905],7);fold9([520,750,508,830,530,910],6);fold9([572,742,606,820,592,905],6);fold9([250,790,270,840,262,896],5);fold9([372,800-B*.8,392,800-B*.45,388,800-B*.2],4,.35);fold9([470,800-B*.35,486,780,480,800],5,.4);
 c.restore();line(path,7);
 // a red blanket folded back on top
 shape(()=>{c.moveTo(192,806);c.quadraticCurveTo(206,746,236,728);c.lineTo(280,748);c.quadraticCurveTo(252,800,262,905);c.lineTo(206,902);c.quadraticCurveTo(188,850,192,806)},gL(190,0,280,0,[0,'#8a2230'],[.5,'#b8323c'],[1,'#8f2431']),6);line(()=>{c.moveTo(226,762);c.quadraticCurveTo(208,820,226,900)},5,'#e3b740')};

// tiny Caesar with his father's red hair under the crown (instead of his own hair)
{const o=OLD.jb;OLD.jb2=()=>{const z=o(),cr=openCrown(),a=cr.indexOf('<path d="M306,470'),b=cr.indexOf(EAR);if(a<0||b<0)throw Error('crown');const mid=cr.slice(a,b);if(!z[1].includes(mid))throw Error('hair');return[z[0],z[1].replace(mid,HAIRS.quiff('#a8521f')),z[2],z[3]]}}
per=function(n,t,p){if(n==='jb'&&WEAR){const W=WEAR,k=SP.jb_s;if(W.w)SP.jb_s=SP.jb2_s;p={...p,face:W.n?bigNose:p.face,mid:W.t?toga9:p.mid};try{per9('jb',t,p)}finally{SP.jb_s=k}}else per9(n,t,p)};
// the father's clothes are much too big for him
const toga9=()=>{shape(()=>{c.moveTo(392,812);c.bezierCurveTo(330,900,250,1180,150,1376);c.bezierCurveTo(200,1420,300,1384,360,1404);c.bezierCurveTo(430,1424,520,1384,590,1406);c.bezierCurveTo(680,1424,760,1400,812,1372);c.bezierCurveTo(700,1180,630,900,566,812);c.closePath()},gL(0,812,0,1400,[0,'#fbf8f0'],[1,'#d6cfc4']),12);for(const q of [[430,860,340,1120,300,1370],[470,880,440,1150,440,1390],[520,870,570,1140,590,1390],[548,850,660,1120,712,1380]])line(()=>{c.moveTo(q[0],q[1]);c.quadraticCurveTo(...q.slice(2))},8,'#b9b2a2');line(()=>{c.moveTo(556,822);c.bezierCurveTo(480,1000,330,1180,196,1330)},20,'#8a1f2c')};
