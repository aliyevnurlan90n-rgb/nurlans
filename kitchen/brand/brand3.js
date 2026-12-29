// HistoryLite: round logo + channel background. node ../brand/brand.js  (in rest)
const{chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.route('**/people6.js',r=>r.fulfill({contentType:'text/javascript',body:fs.readFileSync('/home/user/nurlans/kitchen/rest/people6.js','utf8').replace('const FRV=[null,',"const FRV=[null,{x:1,y:1,noh:1,w:'crop',H:'#5a3820',f:['cheek']},")}));await p.goto('file:///home/user/nurlans/kitchen/rest/f.html');const R=await p.evaluate(async()=>{await document.fonts.load('700 50px Talk');CALM=1;TT=1;const INK='#17120f';
const mk=(w,h)=>{const v=document.createElement('canvas');v.width=w;v.height=h;c=v.getContext('2d');c.lineJoin=c.lineCap='round';return v};
const P=(pts,fill,lw,st=INK)=>{c.beginPath();for(const q of pts)q.length===2?(c._s?c.lineTo(...q):c.moveTo(...q),c._s=1):q.length===4?c.quadraticCurveTo(...q):c.bezierCurveTo(...q);c._s=0;if(fill){c.closePath();c.fillStyle=fill;c.fill()}if(lw){c.lineWidth=lw;c.strokeStyle=st;c.stroke()}};
// the host: a small, very sure of himself emperor-type with a huge hat (own design)
const hat=(x,y,k)=>{c.save();c.translate(x,y);c.scale(k,k);c.rotate(-.05);
 const g=c.createLinearGradient(0,-190,0,-20);g.addColorStop(0,'#3d4a78');g.addColorStop(1,'#1c2443');
 const sh=[[-196,-22],[-214,-74,-150,-92],[-104,-196,4,-196],[112,-196,152,-92],[216,-76,198,-24],[100,-58,0,-56],[-100,-56,-196,-22]];P(sh,g,7);
 c.save();c.beginPath();c.moveTo(-196,-22);c.quadraticCurveTo(-214,-74,-150,-92);c.quadraticCurveTo(-104,-196,4,-196);c.quadraticCurveTo(112,-196,152,-92);c.quadraticCurveTo(216,-76,198,-24);c.quadraticCurveTo(100,-58,0,-56);c.quadraticCurveTo(-100,-56,-196,-22);c.clip();
 c.globalAlpha=.18;c.fillStyle='#fff';c.filter='blur(14px)';c.beginPath();c.ellipse(-60,-140,62,26,-.5,0,7);c.fill();c.filter='none';c.globalAlpha=1;c.restore();
 P([[-150,-90],[-104,-184,4,-184],[108,-184,150,-90]],0,9,'#e0b64c');P([[-188,-34],[-96,-70,0,-70],[96,-70,190,-36]],0,9,'#e0b64c');
 for(const[r,f]of[[30,'#c0392b'],[20,'#f3ead2'],[10,'#2f4f9a']]){c.beginPath();c.arc(8,-124,r,0,7);c.fillStyle=f;c.fill();c.lineWidth=r===30?6:2.5;c.strokeStyle=INK;c.stroke()}c.restore()};
const HN=1;
const host=(x,y,k,o={})=>{act('french',x,y,{k,l:0,n6:HN,f:'smug',...o});
 // cover the old cap: hair, then the big hat
 const q=k/1.3;hat(x,y-392*q,q*1.12)};
const rays=(x,y,r,a,d,n=24)=>{c.fillStyle=a;c.fillRect(x-r,y-r,2*r,2*r);c.fillStyle=d;for(let i=0;i<n;i+=2){c.beginPath();c.moveTo(x,y);c.arc(x,y,r*1.6,i*6.2832/n+.13,(i+1)*6.2832/n+.13);c.fill()}};
const word=(x,y,s,two=1)=>{c.font=`700 ${s}px Talk`;c.textAlign='left';c.textBaseline='alphabetic';const A='History',B='Lite',wa=c.measureText(A).width,wb=c.measureText(B).width,x0=x-(wa+wb)/2;for(const[lw,st]of[[s*.24,INK]]){c.lineWidth=lw;c.strokeStyle=st;c.strokeText(A,x0,y);c.strokeText(B,x0+wa,y)}c.fillStyle='#fff8e6';c.fillText(A,x0,y);c.fillStyle='#ffcf3f';c.fillText(B,x0+wa,y);return wa+wb};
const out={};let v;

const glow=(X,Y,r0,r1,a,b)=>{const g=c.createRadialGradient(X,Y,r0,X,Y,r1);g.addColorStop(0,a);g.addColorStop(1,b);return g};
const word2=(x,y,s)=>{c.font=`700 ${s}px Talk`;c.textAlign='left';c.textBaseline='alphabetic';const A='History',B='Lite',wa=c.measureText(A).width,wb=c.measureText(B).width,x0=x-(wa+wb)/2;c.lineJoin='round';
 for(let d=16;d>=0;d-=2){c.lineWidth=s*.25;c.strokeStyle=d?'#5a1518':INK;c.strokeText(A,x0,y+d*s/215);c.strokeText(B,x0+wa,y+d*s/215)}
 c.lineWidth=s*.15;c.strokeStyle='#17120f';c.strokeText(A,x0,y);c.strokeText(B,x0+wa,y);
 let g=c.createLinearGradient(0,y-s*.75,0,y);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#f3dfb4');c.fillStyle=g;c.fillText(A,x0,y);g=c.createLinearGradient(0,y-s*.75,0,y);g.addColorStop(0,'#ffe36b');g.addColorStop(1,'#f59a1c');c.fillStyle=g;c.fillText(B,x0+wa,y);return wa+wb};
const EB=[[6,-280],[54,-278]];const logo=(txt)=>{v=mk(1600,1600);const X=800,Y=800;rays(X,Y+120,1200,'#f7b32b','#ffcb4d',28);c.fillStyle=glow(X,Y,200,900,'rgba(255,250,215,.65)','rgba(255,250,215,0)');c.fillRect(0,0,1600,1600);c.fillStyle=glow(X,Y,620,1150,'rgba(150,50,10,0)','rgba(150,50,10,.55)');c.fillRect(0,0,1600,1600);
 const hk=txt?3.15:3.85,hx=txt?X-14:X-10,hy=txt?1615:1965;host(hx,hy,hk,{f:'smug'});
 // one lifted eyebrow, one low: very sure of himself
 {const q=hk,E=(x,y)=>[hx+x*q,hy+y*q];c.lineCap='round';c.lineWidth=5.2*q;c.strokeStyle='#4a2d1a';const[a,b]=EB;c.beginPath();c.moveTo(...E(a[0]-17,a[1]+2));c.quadraticCurveTo(...E(a[0]+1,a[1]+1),...E(a[0]+16,a[1]+9));c.stroke();c.beginPath();c.moveTo(...E(b[0]-14,b[1]-4));c.quadraticCurveTo(...E(b[0]+2,b[1]-17),...E(b[0]+16,b[1]-5));c.stroke()}
 if(txt){P([[-20,1180],[800,1070,1620,1180],[1620,1700],[-20,1700]],'#b3262b',18);P([[-20,1216],[800,1106,1620,1216]],0,10,'#f0c251');word2(X,1395,205)}
 return v.toDataURL('image/png')};
out.opt1=logo(0);
const bg=(a,b,sh)=>{v=mk(1600,1600);rays(800,880,1300,a,b,28);c.fillStyle=glow(800,820,150,900,'rgba(255,255,235,.5)','rgba(255,255,235,0)');c.fillRect(0,0,1600,1600);c.fillStyle=glow(800,800,620,1150,'rgba(0,0,0,0)',sh);c.fillRect(0,0,1600,1600)};
const A2=(k,x,y,s,l,o)=>act(k,x,y,{k:s,l,cst:1,gun:0,...o});
// 2 the farmer
bg('#c8372f','#dc4a3c','rgba(70,0,0,.5)');A2('farmer',800,1960,3.5,0,{f:'flat'});out.opt2=v.toDataURL('image/png');
// 3 letters HL with the emperor's hat
bg('#1f8a8f','#2fa3a4','rgba(0,40,50,.55)');{c.font='700 770px Talk';c.textAlign='left';c.textBaseline='alphabetic';const wa=c.measureText('H').width,wb=c.measureText('L').width,g0=-10,x0=800-(wa+wb+g0)/2-8,y=1200;c.lineJoin='round';
 for(let d=56;d>=0;d-=4){c.lineWidth=150;c.strokeStyle=d?'#0d3b45':INK;c.strokeText('H',x0,y+d);c.strokeText('L',x0+wa+g0,y+d)}
 let q=c.createLinearGradient(0,y-620,0,y);q.addColorStop(0,'#fff');q.addColorStop(1,'#f0d9a8');c.fillStyle=q;c.fillText('H',x0,y);q=c.createLinearGradient(0,y-620,0,y);q.addColorStop(0,'#ffe36b');q.addColorStop(1,'#f3921a');c.fillStyle=q;c.fillText('L',x0+wa+g0,y);
 c.save();c.translate(x0+wa/2+20,y-500);c.rotate(-.10);hat(0,0,1.62);c.restore()}out.opt3=v.toDataURL('image/png');
// 4 a very old, very smug planet
bg('#5b3f8c','#6c4ea0','rgba(20,0,50,.6)');{const X=800,Y=930,Q=455;c.save();c.beginPath();c.arc(X,Y,Q,0,7);let q=c.createRadialGradient(X-150,Y-170,60,X,Y,Q*1.1);q.addColorStop(0,'#7fd0ea');q.addColorStop(1,'#2a7fb4');c.fillStyle=q;c.fill();c.clip();
 const L=(p)=>{c.save();c.translate(X,Y);P(p,'#7fb955',11);c.restore()};
 L([[-470,-240],[-380,-420,-200,-400],[-90,-380,-150,-300],[-200,-250,-180,-190],[-240,-120,-310,-110],[-340,-40,-300,20],[-400,40,-420,-60],[-450,-120,-480,-140]]);
 L([[-330,60],[-220,50,-190,130],[-170,200,-230,260],[-260,340,-250,430],[-330,420,-350,300],[-400,180,-330,60]]);
 L([[90,-440],[260,-430,360,-330],[470,-230,480,-120],[400,-130,370,-190],[300,-170,270,-230],[180,-220,150,-290],[60,-330,90,-440]]);
 L([[300,120],[400,60,480,110],[480,260,390,330],[330,300,330,220],[270,190,300,120]]);
 c.fillStyle=glow(X-120,Y-140,300,640,'rgba(0,20,60,0)','rgba(0,20,60,.45)');c.fillRect(0,0,1600,1600);c.restore();c.beginPath();c.arc(X,Y,Q,0,7);c.lineWidth=24;c.strokeStyle=INK;c.stroke();
 const e=(x)=>{c.beginPath();c.ellipse(X+x,Y+30,58,70,0,0,7);c.fillStyle='#fff';c.fill();c.lineWidth=13;c.strokeStyle=INK;c.stroke();c.beginPath();c.arc(X+x+18,Y+42,27,0,7);c.fillStyle=INK;c.fill()};e(-95);e(95);
 c.lineCap='round';c.lineWidth=26;c.strokeStyle=INK;c.beginPath();c.moveTo(X-175,Y-85);c.lineTo(X-45,Y-55);c.stroke();c.beginPath();c.moveTo(X+35,Y-105);c.quadraticCurveTo(X+100,Y-160,X+170,Y-105);c.stroke();
 c.lineWidth=20;c.beginPath();c.moveTo(X-70,Y+205);c.quadraticCurveTo(X+60,Y+265,X+165,Y+165);c.stroke();c.beginPath();c.moveTo(X+148,Y+145);c.quadraticCurveTo(X+185,Y+158,X+180,Y+192);c.stroke();
 hat(X-5,Y-300,2.5)}out.opt4=v.toDataURL('image/png');
// 5 old against new
v=mk(1600,1600);c.fillStyle='#d9423a';c.fillRect(0,0,1600,1600);P([[930,-20],[1620,-20],[1620,1620],[670,1620]],'#2d6fa8');c.fillStyle=glow(800,800,150,950,'rgba(255,250,220,.4)','rgba(255,250,220,0)');c.fillRect(0,0,1600,1600);
c.save();c.beginPath();c.moveTo(-20,-20);c.lineTo(925,-20);c.lineTo(665,1620);c.lineTo(-20,1620);c.clip();A2('china',440,1810,2.75,0,{f:'grit'});c.restore();c.save();c.beginPath();c.moveTo(935,-20);c.lineTo(1620,-20);c.lineTo(1620,1620);c.lineTo(675,1620);c.clip();A2('general',1165,1810,2.75,1,{f:'smug'});c.restore();
P([[930,-20],[670,1620]],0,46,INK);P([[930,-20],[670,1620]],0,24,'#ffd23f');out.opt5=v.toDataURL('image/png');
v=mk(2560,1440);{let g=c.createLinearGradient(0,0,0,1000);g.addColorStop(0,'#1f5f86');g.addColorStop(.38,'#58a9b8');g.addColorStop(.66,'#ffd98a');g.addColorStop(1,'#ffb35a');c.fillStyle=g;c.fillRect(0,0,2560,1440);
 c.save();c.globalAlpha=.17;c.fillStyle='#fff3c4';for(let i=0;i<36;i+=2){c.beginPath();c.moveTo(1280,820);c.arc(1280,820,2000,i*6.2832/36,(i+1)*6.2832/36);c.fill()}c.restore();c.fillStyle=glow(1280,800,60,900,'rgba(255,246,200,.95)','rgba(255,246,200,0)');c.fillRect(0,0,2560,1440);
 const cloud=(x,y,s,a=.9)=>{c.save();c.globalAlpha=a;c.translate(x,y);c.scale(s,s);c.fillStyle='#fff6e2';c.beginPath();for(const[u,w,r]of[[-120,0,46],[-60,-26,62],[14,-40,76],[88,-16,58],[140,4,40]]){c.moveTo(u+r,w);c.arc(u,w,r,0,7)}c.rect(-120,-10,262,52);c.fill();c.restore()};
 cloud(330,210,1.35);cloud(900,120,.9,.8);cloud(1690,170,1.1,.85);cloud(2270,280,1.5);cloud(1280,330,.8,.6);
 const hill=(y,a,f,f2,ph,lw)=>{c.beginPath();c.moveTo(-20,1500);for(let x=-20;x<=2580;x+=20)c.lineTo(x,y+a*Math.sin(x/310+ph)+a*.4*Math.sin(x/130+ph*2));c.lineTo(2580,1500);const q=c.createLinearGradient(0,y-a,0,y+340);q.addColorStop(0,f);q.addColorStop(1,f2);c.fillStyle=q;c.fill();if(lw){c.lineWidth=lw;c.strokeStyle=INK;c.stroke()}};
 hill(690,40,'#8fb7a8','#a9c9a0',1,3);
 const tri=(x,y,w,h)=>{P([[x-w,y],[x,y-h],[x+w,y]],'#e6c67c',6);P([[x,y-h],[x+w,y],[x+w*.3,y]],'#c4995a',4)};tri(250,760,210,260);tri(470,775,150,180);
 // aqueduct arches, temple, castle, modern skyline: old on the left, new on the right
 {const x=760,y=770;P([[x-150,y],[x-150,y-20],[x+150,y-20],[x+150,y]],'#ece3cf',5);for(let i=0;i<5;i++)P([[x-132+i*60,y-20],[x-132+i*60,y-140],[x-106+i*60,y-140],[x-106+i*60,y-20]],'#f8f1e0',4);P([[x-156,y-140],[x-156,y-164],[x+156,y-164],[x+156,y-140]],'#ece3cf',5);P([[x-156,y-164],[x,y-232],[x+156,y-164]],'#f8f1e0',5)}
 {const x=1830,y=775;P([[x-120,y],[x-120,y-200],[x-92,y-200],[x-92,y-182],[x-64,y-182],[x-64,y-200],[x-36,y-200],[x-36,y-130],[x+50,y-130],[x+50,y-250],[x+78,y-250],[x+78,y-232],[x+106,y-232],[x+106,y-250],[x+134,y-250],[x+134,y]],'#b7b2aa',6);P([[x+0,y],[x+0,y-50],[x+16,y-74,x+32,y-50],[x+32,y]],'#3a2f2a',4)}
 for(const[x,w,h,f]of[[2090,74,190,'#7f8fa0'],[2170,64,270,'#93a3b1'],[2246,90,225,'#74859a'],[2350,70,310,'#8b9bab'],[2432,96,200,'#7f8fa0']]){P([[x,785],[x,785-h],[x+w,785-h],[x+w,785]],f,5);c.fillStyle='#ffe9a0';for(let a=0;a<3;a++)for(let b=0;b<Math.floor(h/44);b++)if((a*7+b*5+x)%4)c.fillRect(x+12+a*(w-24)/3,785-h+18+b*42,9,16)}
 hill(790,18,'#86b257','#5d8f43',3,5);
 const A=(k,x,y,s,l,o)=>act(k,x,y,{k:s,l,cst:1,gun:0,...o});
 // heads behind the name
 host(1280,868,.74,{f:'smug'});
 A('china',1010,852,.70,0,{f:'grit'});A('mongol',700,858,.70,0,{f:'laugh'});A('general',1545,852,.70,1,{f:'smug'});A('farmer',1800,866,.70,1,{f:'flat'});
 // the two sides, full figures, in the strip computers show
 A('french',378,922,.78,0,{f:'angry'});A('china',150,922,.78,0,{sol:1,f:'grit'});
 A('gi',2182,922,.78,1,{f:'shock',up:1});A('man',2412,922,.78,1,{w:'civ',h:'cow',top:'#b69a6c',leg:'#5a6a86',hair:'#6b4326',f:'laugh'});
 word2(1280,850,196);c.font='700 46px Talk';c.textAlign='center';c.lineWidth=15;c.strokeStyle=INK;const TG='Big history. Light version.';c.strokeText(TG,1280,908);c.fillStyle='#ffe9a8';c.fillText(TG,1280,908);
 // crowd below, only on TVs
 hill(1010,10,'#6fa04b','#4c7c3a',5,0);
 [['french',{f:'angry'}],['mongol',{f:'grit'}],['china',{sol:1,f:'smile'}],['man',{w:'civ',long:1,hair:'#7a3f1f',top:'#5f86b5',f:'smile'}],['man',{w:'civ',hair:'#231d1c',top:'#d8b04a',sk:'#a9714b',f:'laugh'}],['man',{w:'civ',hair:'#c49a4a',top:'#d9743a',f:'shock',up:1}],['man',{w:'civ',hair:'#b9b4aa',top:'#6d8f5a',f:'smile'}],['man',{h:'sail',w:'civ',top:'#f1efe8',leg:'#f1efe8',hair:'#8a5a30',f:'smile'}],['farmer',{f:'smile',nb:1}],['gi',{f:'smile'}],['general',{f:'laugh'}]].forEach(([k,o],i)=>A(k,150+i*226,1412+(i%2?0:-26),.90,i>5?1:0,o));
 c.fillStyle=glow(1280,760,900,1700,'rgba(60,20,0,0)','rgba(60,20,0,.35)');c.fillRect(0,0,2560,1440)}
out.banner3=v.toDataURL('image/png');return out});
for(const k in R)fs.writeFileSync('../brand/'+k+'.png',Buffer.from(R[k].split(',')[1],'base64'));await b.close()})()
