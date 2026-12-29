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
// ---- round logo
const logo=(txt)=>{v=mk(1600,1600);const X=800,Y=800;c.fillStyle='#7d1f22';c.fillRect(0,0,1600,1600);c.save();c.beginPath();c.arc(X,Y,745,0,7);c.clip();rays(X,Y+60,800,'#2e8a8f','#37a0a3');
 const g=c.createRadialGradient(X,Y,250,X,Y,780);g.addColorStop(0,'rgba(255,240,190,.45)');g.addColorStop(.6,'rgba(255,240,190,0)');g.addColorStop(1,'rgba(0,0,0,.28)');c.fillStyle=g;c.fillRect(0,0,1600,1600);
 host(X-10,txt?1700:1800,txt?3.05:3.35);
 if(txt){P([[-20,1200],[800,1100,1620,1200],[1620,1700],[-20,1700]],'#a5262a',14);P([[-20,1230],[800,1130,1620,1230]],0,8,'#e0b64c');word(X,1372,172)}
 c.restore();c.lineWidth=62;c.strokeStyle=INK;c.beginPath();c.arc(X,Y,750,0,7);c.stroke();c.lineWidth=44;const gg=c.createLinearGradient(0,0,1600,1600);gg.addColorStop(0,'#ffe38a');gg.addColorStop(.5,'#d99f2f');gg.addColorStop(1,'#a8701c');c.strokeStyle=gg;c.stroke();return v.toDataURL('image/png')};
out.logo_with_name=logo(1);out.logo_face=logo(0);
// ---- channel background 2560x1440, everything important in the middle 1546x423
v=mk(2560,1440);{const g=c.createLinearGradient(0,0,0,1440);g.addColorStop(0,'#4aa7c4');g.addColorStop(.62,'#cfeaf0');c.fillStyle=g;c.fillRect(0,0,2560,1440);
 c.save();c.globalAlpha=.16;c.fillStyle='#fff';for(let i=0;i<28;i+=2){c.beginPath();c.moveTo(1280,900);c.arc(1280,900,2000,i*6.2832/28,(i+1)*6.2832/28);c.fill()}c.restore();
 const hill=(y,a,f,ph,lw)=>{c.beginPath();c.moveTo(-20,1500);for(let x=-20;x<=2580;x+=20)c.lineTo(x,y+a*Math.sin(x/310+ph)+a*.4*Math.sin(x/130+ph*2));c.lineTo(2580,1500);c.fillStyle=f;c.fill();c.lineWidth=lw;c.strokeStyle=INK;c.stroke()};
 hill(700,36,'#9cc7a0',1,4);
 // old wonders on the hills: pyramids, columns, castle
 const tri=(x,y,w,h)=>{P([[x-w,y],[x,y-h],[x+w,y]],'#dcbf7a',6);P([[x,y-h],[x+w,y],[x+w*.3,y]],'#c09a55',4)};tri(790,770,190,230);tri(960,785,150,170);
 {const x=1720,y=770;P([[x-190,y],[x-190,y-20],[x+190,y-20],[x+190,y]],'#ece3cf',5);for(let i=0;i<6;i++)P([[x-168+i*62,y-20],[x-168+i*62,y-160],[x-142+i*62,y-160],[x-142+i*62,y-20]],'#f6efdf',4);P([[x-196,y-160],[x-196,y-184],[x+196,y-184],[x+196,y-160]],'#ece3cf',5);P([[x-196,y-184],[x,y-262],[x+196,y-184]],'#f6efdf',5)}
 {const x=2060,y=775;P([[x-110,y],[x-110,y-210],[x-80,y-210],[x-80,y-190],[x-50,y-190],[x-50,y-210],[x-20,y-210],[x-20,y-130],[x+60,y-130],[x+60,y-250],[x+90,y-250],[x+90,y-230],[x+120,y-230],[x+120,y-250],[x+150,y-250],[x+150,y]],'#a9a7a3',6);P([[x+4,y],[x+4,y-50],[x+20,y-74,x+36,y-50],[x+36,y]],'#3a2f2a',4)}
 hill(790,22,'#7cab55',3,5);
 // front row for the strip that computers show (y 508-931)
 [['mongol',110,.72,0,'smile'],['china',330,.76,0,'smile'],['general',2210,.76,1,'smug'],['gi',2430,.72,1,'smile']].forEach(([k,x,s,l,f])=>act(k,x,915,{k:s,l,cst:1,f,gun:0}));
 host(610,915,.80,{f:'smile'});act('farmer',1950,915,{k:.80,l:1,cst:1,f:'flat'});
 // lower row, only seen on TVs
 [['man',{w:'civ',hair:'#c49a4a',top:'#d9743a',leg:'#5a6a86'},420],['french',{},800],['man',{w:'civ',long:1,hair:'#7a3f1f',top:'#5f86b5'},1090],['man',{w:'civ',hair:'#231d1c',top:'#d8b04a',sk:'#a9714b',mus:'#231d1c'},1470],['china',{sol:1},1760],['man',{w:'civ',hair:'#b9b4aa',top:'#6d8f5a'},2130]].forEach(([k,o,x],i)=>act(k,x,1375,{k:.74,l:x>1280?1:0,cst:1,f:i%2?'smile':'smug',...o}));
 word(1280,715,196);c.font='700 58px Talk';c.textAlign='center';c.lineWidth=16;c.strokeStyle=INK;const TG='Big history. Light version.';c.strokeText(TG,1280,815);c.fillStyle='#fff8e6';c.fillText(TG,1280,815)}
out.channel_background=v.toDataURL('image/png');return out});
for(const k in R)fs.writeFileSync('../brand/'+k+'.png',Buffer.from(R[k].split(',')[1],'base64'));await b.close()})()
