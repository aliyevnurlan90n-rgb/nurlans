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
const logo=(txt,draw)=>{v=mk(1600,1600);const X=800,Y=800;c.fillStyle='#7d1f22';c.fillRect(0,0,1600,1600);c.save();c.beginPath();c.arc(X,Y,745,0,7);c.clip();rays(X,Y+60,800,'#2e8a8f','#37a0a3');
 const g=c.createRadialGradient(X,Y,250,X,Y,780);g.addColorStop(0,'rgba(255,240,190,.45)');g.addColorStop(.6,'rgba(255,240,190,0)');g.addColorStop(1,'rgba(0,0,0,.28)');c.fillStyle=g;c.fillRect(0,0,1600,1600);
 draw(X-10,txt?1700:1800,txt?3.05:3.35);
 if(txt){P([[-20,1200],[800,1100,1620,1200],[1620,1700],[-20,1700]],'#a5262a',14);P([[-20,1230],[800,1130,1620,1230]],0,8,'#e0b64c');word(X,1372,172)}
 c.restore();c.lineWidth=62;c.strokeStyle=INK;c.beginPath();c.arc(X,Y,750,0,7);c.stroke();c.lineWidth=44;const gg=c.createLinearGradient(0,0,1600,1600);gg.addColorStop(0,'#ffe38a');gg.addColorStop(.5,'#d99f2f');gg.addColorStop(1,'#a8701c');c.strokeStyle=gg;c.stroke();return v.toDataURL('image/png')};
const LW=22,Q=335;const bez=(d,f,w=LW,st=INK)=>{const p=new Path2D(d);if(f){c.fillStyle=f;c.fill(p)}if(w){c.lineWidth=w;c.strokeStyle=st;c.stroke(p)}return p};
const dot=(x,y,r,f,w=0)=>{c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=f;c.fill();if(w){c.lineWidth=w;c.strokeStyle=INK;c.stroke()}};

const A2=(k,x,y,s,o)=>act(k,x,y,{k:s,l:0,cst:1,gun:0,f:'smug',...o});
const on=(x,y,k,f)=>{const q=k/3.35;c.save();c.translate(x,y-292*k);c.scale(q,q);f(0,0);c.restore()};
FL7.us=()=>{};const D=[
 (x,y,k)=>A2('man',x,y-60,k*1.04,{w:'civ',hair:'#6b4326',top:'#d9743a',leg:'#5a6a86'}),
 (x,y,k)=>A2('farmer',x,y+70,k*.97,{f:'smile'}),
 (x,y,k)=>A2('gi',x,y,k,{f:'smile'}),
 (x,y,k)=>{A2('man',x,y,k,{w:'civ',hair:'#6b4326',top:'#f4ecd9',leg:'#f4ecd9'});on(x,y,k,(X,Y)=>{{const leaf=(x,y,r,s)=>{c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);bez('M0,0 C-44,-36 -36,-104 0,-140 C36,-104 44,-36 0,0Z','#f5c542',19);bez('M0,-16 L0,-96',0,8,'#b9801c');c.restore()};
 for(const s of[-1,1])for(let k=0;k<6;k++){const a=-1.5708+s*(1.62-k*.27),R=Q+18;leaf(X+Math.cos(a)*R,Y-26+Math.sin(a)*R,a+1.5708+s*(-1.0),1.05);}dot(X,Y-26-Q-26,34,'#e2463a',16)}})},
 (x,y,k)=>{A2('man',x,y+60,k,{w:'civ',hair:'#c49a4a',top:'#8f2430',leg:'#5a1a22'});on(x,y+60+26*k,k,(X,Y)=>{bez(`M${X-235},${Y-330} L${X-270},${Y-570} L${X-130},${Y-465} L${X},${Y-630} L${X+130},${Y-465} L${X+270},${Y-570} L${X+235},${Y-330} C${X+90},${Y-372} ${X-90},${Y-372} ${X-235},${Y-330}Z`,'#f6c63f');for(const[x,y]of[[-270,-572],[0,-632],[270,-572]])dot(X+x,Y+y,28,'#fff6e2',16);for(const[x,f]of[[-120,'#2f8fd0'],[0,'#e2463a'],[120,'#2f8fd0']])dot(X+x,Y-418+Math.abs(x)*.04,26,f,14);})}];
D.forEach((d,i)=>{out['s'+(i+1)+'_face']=logo(0,d);out['s'+(i+1)+'_name']=logo(1,d)});
return out});
for(const k in R)fs.writeFileSync('../brand/'+k+'.png',Buffer.from(R[k].split(',')[1],'base64'));await b.close()})()
