// HistoryLite: round logo + channel background. node ../brand/brand.js  (in rest)
const{chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.route('**/people6.js',r=>r.fulfill({contentType:'text/javascript',body:fs.readFileSync('/home/user/nurlans/kitchen/rest/people6.js','utf8').replace('const FRV=[null,',"const FRV=[null,{x:1,y:1,noh:1,w:'crop',H:'#5a3820',f:[]},")}));await p.goto('file:///home/user/nurlans/kitchen/rest/f.html');const R=await p.evaluate(async()=>{await document.fonts.load('700 50px Talk');CALM=1;TT=1;const INK='#17120f';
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
const G='#eebb3c';
const tilt=(x,y,r,s,f)=>{c.save();c.translate(x,y);c.rotate(r*Math.PI/180);c.scale(s,s);f();c.restore()};
const soft={b:4,e:7,s:'rgba(110,60,5,.38)'};
const leaf=(a,R,lean,s)=>{c.save();c.translate(Math.cos(a)*R,Math.sin(a)*R);c.rotate(a+1.5708+lean);c.scale(s,s);sh('M0,3 C-14,-8 -13,-30 0,-43 C13,-30 14,-8 0,3Z',G,{...soft,w:2.7});ink('M0,-4 L0,-30',1.7,'rgba(120,70,10,.7)',{taper:1});c.restore()};
const laurel=(sides=[-1,1])=>{for(const s of sides)for(let i=0;i<6;i++)leaf(-1.5708+s*(1.62-i*.27),103,-s*.95,1)};
const crown=()=>{sh('M-66,8 L-78,-60 L-38,-32 L0,-80 L38,-32 L78,-60 L66,8 C26,-4 -26,-4 -66,8Z',G,{...soft,w:2.9});for(const[x,y]of[[-78,-62],[0,-82],[78,-62]])sh(el(x,y,7.5,7.5),'#fff3d6',{e:0,w:2.4});for(const[x,y,f]of[[-34,-13,'#3f78b8'],[0,-17,'#c23b32'],[34,-13,'#3f78b8']])sh(el(x,y,6.5,7),f,{e:0,w:2})};
const explorer=()=>{sh('M-76,4 C-80,-44 -62,-84 -30,-84 C-14,-84 -8,-74 4,-74 C16,-74 24,-84 40,-82 C68,-76 78,-42 76,4 C36,14 -36,14 -76,4Z','#a87c4a',{b:7,e:12,w:2.9});
 sh('M-78,-16 C-36,-4 36,-4 78,-16 L77,6 C36,16 -36,16 -77,6Z','#5d3d22',{b:4,e:6,w:2.5});
 sh('M-146,4 C-120,-14 -100,-2 -66,3 C-22,10 22,10 66,3 C100,-2 122,-14 146,2 C122,26 66,34 0,34 C-66,34 -122,26 -146,4Z','#b98b55',{b:7,e:12,w:2.9})};
const nap=(x,y,s,r)=>tilt(x,y,r,s,()=>hat(0,0,1));
const pigeon=()=>{for(const x of[-8,12]){ink(`M${x},-4 L${x+1},12`,3.4,'#c9604a');ink(`M${x-7},14 L${x+1},11 L${x+10},14`,3.2,'#c9604a')}
 sh('M-92,-30 C-70,-34 -58,-52 -30,-58 C-12,-62 6,-62 16,-76 C16,-100 34,-114 52,-108 C70,-102 72,-82 66,-66 C62,-34 42,-4 4,-2 C-30,0 -52,-12 -64,-18 L-94,-16Z','#c3c8d0',{b:6,e:10,s:'rgba(40,50,80,.35)',w:2.9});
 sh('M-74,-26 C-52,-32 -36,-50 -10,-48 C14,-46 14,-24 -6,-18 C-28,-12 -52,-16 -74,-26Z','#9aa3b1',{b:4,e:6,s:'rgba(40,50,80,.35)',w:2.4});ink('M-46,-24 Q-26,-22 -10,-32',2,K,{taper:1});
 sh('M68,-92 L88,-84 L67,-79Z','#e0a23c',{e:0,w:2.3});dot0(54,-90)};
const dot0=(x,y)=>{c.fillStyle='#0c0908';c.beginPath();c.arc(x,y,4.6,0,7);c.fill()};
const BR='#6b4326',OR={hair:BR,top:'#d9743a',leg:'#5a6a86'};

const out={};let v;
let AF=0;window.ARMS_=()=>AF;
// one film character + costume pieces. c frame inside pieces: head centre 0,0 feet y=292
const Z=(kind,x,y,k,l,o={})=>{const{pre,mid,top_,g:ge,rot=0,sh_=1,...r}=o;const F=f=>{c.save();c.translate(x,y);c.rotate(rot);c.scale(l?-k:k,k);c.translate(0,-292);f();c.restore()};
 if(sh_){c.save();c.fillStyle='rgba(20,60,10,.22)';c.beginPath();c.ellipse(x,y+1,92*k,12*k,0,0,7);c.fill();c.restore()}
 if(pre)F(pre);AF=ge?1:0;act(kind,x,y,{k,l,rot,z:1.35,cst:1,gun:0,ns:1,...(kind==='man'?{w:'civ'}:{}),...r,...(ge?{ag:1}:{}),...(mid?{mid:()=>{c.save();c.translate(0,-292);mid();c.restore()}}:{})});AF=0;if(ge)F(()=>{const q=G1[ge]||ge;armL(AL,q[1]);armL(AR,q[0])});if(top_)F(top_)};
const nemesF=()=>{sh('M-104,40 C-122,-62 -80,-124 4,-124 C84,-124 120,-62 102,-12 C72,-42 26,-54 -18,-47 C-42,-30 -54,0 -54,36 L-52,112 L-116,122 C-110,92 -106,66 -104,40Z','#efc04a',{b:5,e:8,s:'rgba(110,60,5,.38)',w:2.8,in:()=>{c.strokeStyle='#2f5fa8';c.lineWidth=9;for(let i=0;i<6;i++){c.beginPath();c.moveTo(-124,96-i*30);c.quadraticCurveTo(-84,92-i*32,-44,104-i*31);c.stroke()}for(const X of[-34,-4,28,60]){c.beginPath();c.moveTo(X*.6,-128);c.quadraticCurveTo(X,-90,X*1.18,-44);c.stroke()}}});
 sh('M-60,-14 C-44,-56 40,-68 103,-24 L101,-10 C50,-50 -30,-46 -54,4Z','#f7d777',{b:2,e:3,w:2.3});sh('M44,-46 C40,-70 36,-86 50,-96 C64,-104 78,-94 74,-82 C70,-76 64,-80 62,-74 C62,-62 66,-54 64,-42Z','#efc04a',{b:2,e:3,w:2.4})};
const collar=()=>{sh('M-50,70 C-34,100 34,100 50,70 L72,104 C36,142 -36,142 -72,104Z','#efc04a',{b:4,e:6,s:'rgba(110,60,5,.35)',w:2.5,in:()=>{c.strokeStyle='#2f5fa8';c.lineWidth=7;c.beginPath();c.moveTo(-64,92);c.quadraticCurveTo(0,140,64,92);c.stroke()}})};
const dome=(f,band,h=0)=>{sh('M-108,-22 C-110,-92 -64,-132 0,-134 C66,-134 108,-92 108,-26 C56,-42 -50,-42 -108,-22Z',f,{b:9,e:14,s:'rgba(30,30,50,.42)',w:3,in:()=>blur(9,()=>{c.fillStyle='rgba(255,255,255,.34)';c.fill(E(-44,-88,34,17,-.6))})});sh('M-112,-36 C-50,-58 58,-58 112,-40 L110,-16 C58,-34 -50,-34 -110,-10Z',band,{b:3,e:5,w:2.6})};
const vikB=()=>{sh('M-64,8 C-58,52 -30,85 28,87 C66,87 90,58 98,4 C116,62 104,122 66,150 C52,148 46,160 32,170 C22,160 12,162 2,156 C-52,136 -84,66 -64,8Z','#d9762b',{b:6,e:9,s:'rgba(110,40,0,.42)',w:2.7,on:()=>{for(const X of[-18,14,46,72])fold(`M${X},${106-Math.abs(X-20)*.2} Q${X+2},124 ${X-2},140`,1.8,.5)}});dome('#a9b2bd','#8a5a2c');sh('M-10,-134 L12,-134 L10,-46 L-6,-46Z','#8a5a2c',{b:2,e:3,w:2.3})};
const fur=()=>sh('M-56,66 C-84,84 -86,112 -76,124 L-62,114 L-50,130 L-34,118 L-18,134 L0,120 L18,134 L34,118 L50,130 L62,114 L76,124 C86,110 82,84 54,66Z','#8c7a66',{b:5,e:8,w:2.5});
const axe=()=>{ink('M88,20 L80,250',9,K);ink('M88,21 L80,249',5.2,'#8a5b30');sh('M84,28 C104,22 120,12 128,-2 C140,28 138,62 122,88 C114,72 100,64 82,64Z','#c4ccd4',{b:4,e:6,w:2.6})};
const coif=()=>sh('M-104,30 C-122,-62 -80,-120 4,-120 C84,-120 116,-62 103,-4 C76,-36 26,-52 -16,-46 C-44,-30 -56,4 -46,40 C-36,72 -8,90 24,96 L20,122 C-40,128 -100,92 -104,30Z','#98a0aa',{b:5,e:8,s:'rgba(30,30,50,.4)',w:2.7,in:()=>{c.strokeStyle='rgba(50,55,70,.5)';c.lineWidth=1.6;for(let a=0;a<15;a++)for(let b=0;b<8;b++){c.beginPath();c.arc(-116+b*13+(a%2)*6,-60+a*13,5,0,3.14);c.stroke()}}});
const knightH=()=>{coif();sh('M-4,-128 C-20,-176 -72,-190 -112,-166 C-98,-164 -92,-156 -96,-146 C-74,-154 -52,-146 -30,-118Z','#cf3a32',{b:5,e:8,s:'rgba(70,0,0,.4)',w:2.6});dome('#c2cad3','#8f99a5');sh('M-44,-78 C0,-96 70,-92 122,-62 L132,-92 C96,-126 20,-138 -40,-114Z','#dbe1e7',{b:4,e:7,s:'rgba(30,30,50,.35)',w:2.7,on:()=>{ink('M0,-104 Q50,-112 100,-84',4,K)}});sh(el(-44,-94,9,9),'#8f99a5',{e:0,w:2.4})};
const tabard=()=>{sh('M-42,72 C-46,120 -50,190 -52,240 L6,246 L6,86Z','#c8362f',{b:4,e:7,w:2.4});sh('M44,72 C50,120 52,190 52,240 L6,246 L6,86Z','#f0bf45',{b:4,e:7,w:2.4});ink('M-72,204 Q0,216 70,203',8,'#4a2f1c')};
const romArm=()=>{for(let i=0;i<4;i++)sh(`M${-66-i*2},${104+i*25} Q0,${120+i*25} ${64+i*2},${102+i*25} L${66+i*2},${127+i*25} Q0,${146+i*25} ${-68-i*2},${130+i*25}Z`,'#c2c9d0',{b:3,e:5,s:'rgba(30,30,50,.35)',w:2.3});sh('M-50,70 C-86,80 -90,108 -86,124 C-70,128 -56,122 -46,112Z','#d3a441',{b:3,e:5,w:2.4});sh('M48,70 C80,80 84,104 80,120 C66,126 54,120 46,110Z','#d3a441',{b:3,e:5,w:2.4})};
const romH=()=>{sh('M-104,-120 C-92,-196 84,-214 112,-126 C84,-150 30,-160 0,-158 C-40,-158 -78,-146 -104,-120Z','#cf3a32',{b:6,e:9,s:'rgba(70,0,0,.42)',w:2.8,on:()=>{for(let i=0;i<7;i++)fold(`M${-70+i*24},${-150-(3-Math.abs(i-3))*3} L${-80+i*28},${-168-(3-Math.abs(i-3))*7}`,1.8,.5)}});sh('M-102,-26 C-108,24 -92,66 -56,88 C-46,72 -44,44 -40,16 C-38,2 -42,-14 -46,-28Z','#dca93f',{b:5,e:8,s:'rgba(90,50,0,.42)',w:2.6});dome('#dca93f','#b57d26')};
const toga=()=>sh('M-48,70 C-20,84 34,120 72,186 L76,240 C30,236 -20,150 -70,112 C-66,92 -58,80 -48,70Z','#b8322c',{b:5,e:9,s:'rgba(60,0,0,.4)',w:2.6,on:()=>{fold('M-30,88 Q30,130 62,206');fold('M-44,100 Q10,150 44,218')}});
const erm=()=>{sh('M-50,68 C-84,80 -92,112 -84,132 C-40,150 -10,134 6,112 C22,134 50,150 82,130 C88,110 80,80 50,68Z','#fff8ea',{b:4,e:6,s:'rgba(110,90,60,.35)',w:2.6});for(const[x,y]of[[-66,110],[-42,122],[-50,94],[40,122],[62,108],[46,92]])ink(`M${x},${y-4} l1,8`,4.4,K)};
const scope=()=>{c.save();c.translate(58,32);c.rotate(-.12);sh('M0,-11 L44,-13 L44,13 L0,11Z','#c7902f',{b:3,e:5,w:2.6});sh('M42,-16 L92,-19 L92,19 L42,16Z','#e0ad45',{b:3,e:5,w:2.6});sh('M88,-22 L102,-23 L102,23 L88,22Z','#8a5a2c',{b:2,e:4,w:2.5});c.restore()};
const R0={hair:'#6b4326'};
const CH={
 guy:(x,y,k,l,o)=>Z('man',x,y,k,l,{hair:'#6b4326',top:'#d9743a',leg:'#5a6a86',f:'smug',...o}),
 pharaoh:(x,y,k,l,o={})=>Z('man',x,y,k,l,{hair:'#2a2020',sk:'#cf9a6b',top:'#fbf5e6',leg:'#cf9a6b',f:'smug',...o,mid:collar,top_:nemesF,pre:()=>sh('M70,-10 L104,-8 L122,112 L74,106Z','#d9a83a',{b:4,e:7,w:2.6})}),
 emperor:(x,y,k,l,o={})=>{const{pig,...r}=o;Z('man',x,y,k,l,{...R0,top:'#fbf3e0',leg:'#e8dcc0',f:'smug',mid:toga,top_:()=>{tilt(0,-4,-6,1,()=>laurel());if(pig)tilt(4,-122,0,.72,pigeon)},...r})},
 viking:(x,y,k,l,o={})=>Z('man',x,y,k,l,{hair:'#d9762b',top:'#4f6b8a',leg:'#5a4030',f:'smug',mid:()=>{fur();ink('M-74,206 Q0,218 72,205',9,'#4a2f1c')},top_:()=>{if(!o.g)axe();vikB()},...o}),
 knight:(x,y,k,l,o={})=>Z('man',x,y,k,l,{hair:'#6b4326',top:'#a7afb9',leg:'#7f8894',f:'smug',mid:tabard,top_:knightH,...o}),
 roman:(x,y,k,l,o={})=>Z('man',x,y,k,l,{hair:'#3a2a20',sk:'#efc8a8',top:'#b8322c',leg:'#efc8a8',f:'angry',mid:romArm,top_:romH,...o}),
 king:(x,y,k,l,o={})=>Z('man',x,y,k,l,{hair:'#c49a4a',top:'#8f2430',leg:'#5a1a22',f:'smug',mid:erm,top_:()=>tilt(18,-84,13,.95,crown),...o}),
 explorer:(x,y,k,l,o={})=>{const{sc,...r}=o;Z('man',x,y,k,l,{...R0,top:'#c9b283',leg:'#6d5a42',f:'smile',top_:()=>{tilt(0,-60,-5,1,explorer);if(sc){scope()}},...(sc?{g:[[96,130,128,96,112,44],[-88,150,-90,176,-62,196]]}:{}),...r})},
 mongol:(x,y,k,l,o)=>Z('mongol',x,y,k,l,{f:'grit',...o}),
 farmer:(x,y,k,l,o)=>Z('farmer',x,y,k,l,{f:'smile',...o}),
 gi:(x,y,k,l,o)=>Z('gi',x,y,k,l,{f:'huh',...o}),
 general:(x,y,k,l,o)=>Z('general',x,y,k,l,{f:'smug',...o}),
 officer:(x,y,k,l,o)=>Z('french',x,y,k,l,{f:'angry',...o}),
 china:(x,y,k,l,o)=>Z('china',x,y,k,l,{sol:1,f:'smile',...o}),
 woman:(x,y,k,l,o)=>Z('man',x,y,k,l,{long:1,hair:'#7a3f1f',top:'#5f86b5',f:'smile',...o})};
// ---- background
const LN2='rgba(40,52,64,.62)';
const glow=(x,y,a,b,p,q)=>{const g=c.createRadialGradient(x,y,a,x,y,b);g.addColorStop(0,p);g.addColorStop(1,q);return g};
const hill=(y,a,f,f2,ph,lw,st=INK)=>{c.beginPath();c.moveTo(-20,1500);for(let x=-20;x<=2580;x+=10)c.lineTo(x,y+a*Math.sin(x/310+ph)+a*.4*Math.sin(x/130+ph*2));c.lineTo(2580,1500);const q=c.createLinearGradient(0,y-a,0,y+420);q.addColorStop(0,f);q.addColorStop(1,f2);c.fillStyle=q;c.fill();if(lw){c.lineWidth=lw;c.strokeStyle=st;c.stroke()}};
const L3=(x,y,s,f)=>{c.save();c.translate(x,y);c.scale(s,s);f();c.restore()};
const LM={
 pyr:()=>{const t=(x,w,h)=>{P([[x-w,0],[x,-h],[x+w,0]],'#f3d68e',5,LN2);P([[x,-h],[x+w,0],[x+w*.32,0]],'#dcb669',3.5,LN2)};t(150,120,150);t(-30,175,225)},
 col:()=>{P([[-190,0],[-196,-96],[-170,-172],[-60,-190],[-40,-150],[40,-132],[90,-128],[176,-120],[196,-92],[190,0]],'#efdfc0',5,LN2);for(let r=0;r<2;r++)for(let i=0;i<8;i++){const x=-168+i*45,y=-12-r*62;c.beginPath();c.moveTo(x,y);c.lineTo(x,y-26);c.arc(x+12,y-26,12,Math.PI,0);c.lineTo(x+24,y);c.closePath();c.fillStyle='#c4a882';c.fill();c.lineWidth=3;c.strokeStyle=LN2;c.stroke()}for(let i=0;i<3;i++){const x=-158+i*38;c.fillStyle='#c4a882';c.fillRect(x,-162+i*-3,16,22)}P([[-194,-64],[194,-64]],0,3.5,LN2);P([[-194,-124],[70,-126]],0,3.5,LN2)},
 wall:()=>{const w=(x)=>-70-46*Math.sin(x/92)-26*Math.sin(x/41+1);c.beginPath();for(let x=-260;x<=260;x+=6)c.lineTo(x,w(x));for(let x=260;x>=-260;x-=6)c.lineTo(x,w(x)+40);c.closePath();c.fillStyle='#d9ceb4';c.fill();c.lineWidth=4.5;c.strokeStyle=LN2;c.stroke();for(let x=-250;x<=250;x+=20){c.fillStyle='#d9ceb4';c.fillRect(x,w(x)-10,10,12);c.lineWidth=2.6;c.strokeRect(x,w(x)-10,10,11)}for(const x of[-190,10,200]){const y=w(x);P([[x-27,y+46],[x-24,y-52],[x+24,y-52],[x+27,y+46]],'#e6dcc4',4.5,LN2);P([[x-34,y-52],[x-34,y-70],[x-20,y-70],[x-20,y-60],[x-7,y-60],[x-7,y-70],[x+7,y-70],[x+7,y-60],[x+20,y-60],[x+20,y-70],[x+34,y-70],[x+34,y-52]],'#e6dcc4',4,LN2);c.fillStyle='#93866c';c.fillRect(x-6,y-34,12,20)}},
 castle:()=>{const t=(x,w,h,f)=>{const n=5,s=w/n;const p=[[x,0],[x,-h]];for(let i=0;i<n;i++)p.push([x+i*s,-h-(i%2?0:16)],[x+(i+1)*s,-h-(i%2?0:16)]);p.push([x+w,-h],[x+w,0]);P(p,f,5,LN2)};t(-70,150,110,'#ccd0d4');t(-124,62,180,'#dde0e2');t(70,62,220,'#dde0e2');for(const[x,y]of[[-124,-196],[70,-236]]){P([[x-6,y],[x+31,y-74],[x+68,y]],'#d3604f',5,LN2)}c.beginPath();c.moveTo(-16,0);c.lineTo(-16,-40);c.arc(6,-40,22,Math.PI,0);c.lineTo(28,0);c.closePath();c.fillStyle='#7c6552';c.fill();c.lineWidth=4;c.strokeStyle=LN2;c.stroke();for(const[x,y]of[[-98,-130],[96,-160]]){c.fillStyle='#7d8791';c.fillRect(x,y,11,28)}},
 city:()=>{for(const[x,w,h,f]of[[-190,74,170,'#a9c0d2'],[-118,62,250,'#bccfdd'],[-50,86,200,'#9db6ca'],[40,66,300,'#b4c9d9'],[110,88,190,'#a9c0d2']]){if(h===300)P([[x+33,-h],[x+33,-h-46]],0,5,LN2);P([[x,0],[x,-h],[x+w,-h],[x+w,0]],f,5,LN2);c.fillStyle='#fff3bf';for(let a=0;a<3;a++)for(let b=0;b<Math.floor(h/42);b++)if((a*7+b*5+x*x)%4)c.fillRect(x+11+a*(w-24)/3,-h+17+b*40,9,15)}}};
const cloud=(x,y,s,a=1)=>{c.save();c.globalAlpha=a;c.translate(x,y);c.scale(s,s);c.beginPath();for(const[u,w,r]of[[-120,0,46],[-60,-26,62],[14,-40,76],[88,-16,58],[140,4,40]]){c.moveTo(u+r,w);c.arc(u,w,r,0,7)}c.rect(-120,-10,262,52);c.fillStyle='#ffffff';c.fill();c.restore()};
const RY=745;
const bg=(lm,cl)=>{v=mk(2560,1440);let g=c.createLinearGradient(0,0,0,800);g.addColorStop(0,'#2f9be0');g.addColorStop(.55,'#7fd0f2');g.addColorStop(1,'#d9f3f7');c.fillStyle=g;c.fillRect(0,0,2560,1440);
 c.save();c.globalAlpha=.20;c.fillStyle='#fffbe0';for(let i=0;i<36;i+=2){c.beginPath();c.moveTo(1280,RY);c.arc(1280,RY,2100,i*6.2832/36,(i+1)*6.2832/36);c.fill()}c.restore();
 c.fillStyle=glow(1280,RY-20,40,820,'rgba(255,246,196,.90)','rgba(255,248,205,0)');c.fillRect(0,0,2560,1440);
 for(const q of cl)cloud(...q);
 hill(668,26,'#a9d8b4','#b9e0a6',.6,3,'rgba(40,80,60,.45)');
 for(const[n,x,y,s]of lm)L3(x,y,s,LM[n]);
 hill(742,16,'#9bd468','#6fbb45',3,4.5);
 c.fillStyle=glow(1280,800,60,900,'rgba(255,255,200,.20)','rgba(255,255,200,0)');c.fillRect(0,0,2560,1440)};
const lower=()=>{hill(1010,10,'#82c754','#55a03a',5,0);for(let i=0;i<26;i++){const x=(i*397+90)%2540,y=1030+(i*211)%380;ink(`M${x},${y} q3,-12 -3,-18 M${x+7},${y}`,3,'rgba(40,110,30,.5)');ink(`M${x+8},${y} q1,-10 7,-15`,3,'rgba(40,110,30,.5)')}};
// ---- branding: title + slogan, everything inside y 508..931
const title=(s,y,sl,sy)=>{const X=1280;c.lineJoin='round';c.textAlign='left';c.textBaseline='alphabetic';c.font=`700 ${s}px Talk`;const A='History',B='Lite',wa=c.measureText(A).width,wb=c.measureText(B).width,x0=X-(wa+wb)/2;
 const st=(dx,dy,lw,col)=>{c.lineWidth=lw;c.strokeStyle=col;c.strokeText(A,x0+dx,y+dy);c.strokeText(B,x0+wa+dx,y+dy)};
 for(let d=9;d>0;d-=3)st(0,d,s*.15,'#9c3a30');st(0,0,s*.15,INK);
 let g=c.createLinearGradient(0,y-s*.75,0,y);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#fff0cf');c.fillStyle=g;c.fillText(A,x0,y);g=c.createLinearGradient(0,y-s*.75,0,y);g.addColorStop(0,'#ffe25a');g.addColorStop(1,'#ffb21f');c.fillStyle=g;c.fillText(B,x0+wa,y);
 c.font=`700 ${sl}px Talk`;c.textAlign='center';const T='Big History. Made Simple.';c.lineWidth=sl*.25;c.strokeStyle=INK;c.strokeText(T,X,sy);c.fillStyle='#fff3cf';c.fillText(T,X,sy);const m=c.measureText(T).width;c.textAlign='left';return[x0,x0+wa+wb,m]};
const napo=(k,y,hs=.86)=>{c.save();c.beginPath();c.rect(900,300,760,424);c.clip();act('french',1280,y,{k,z:1.6,l:0,n6:HN,f:'smug',ns:1});const q=k/1.3;hat(1280,y-388*q,q*hs);c.restore()};
const NAP=[.85,877];
const info=[];
const mascot=()=>{const k=.78,x=1276,y=864;c.save();c.beginPath();c.rect(900,300,760,424);c.clip();act('man',x,y,{k,z:1.6,l:0,cst:1,gun:0,f:'smug',w:'civ',hair:'#6b4326',top:'#d9743a',leg:'#5a6a86',ns:1});c.translate(x,y-292*k);c.scale(k,k);tilt(24,-105,12,.56,crown);c.restore()};
CH.nap=(x,y,k,l,o={})=>Z('french',x,y,k,l,{n6:HN,cst:0,f:'smug',top_:()=>hat(0,-6.5,.60),...o});
// ===== A
bg([['pyr',215,690,1.0],['col',640,672,.92],['wall',1010,668,.8],['castle',1930,672,.95],['city',2350,690,1.0]],[[300,190,1.3],[860,110,.85,.92],[1700,140,1.05,.95],[2270,240,1.4],[1280,300,.6,.75]]);
CH.pharaoh(130,905,.70,0);CH.viking(330,915,.70,0);CH.roman(592,908,.66,0,{f:'angry'});CH.mongol(747,914,.66,1,{f:'smug'});
CH.gi(1977,906,.64,1,{f:'huh'});CH.farmer(1833,914,.63,1,{f:'smile'});CH.explorer(2215,908,.70,1);CH.general(2430,914,.70,1);
mascot();info.push(title(176,807,58,908));
lower();CH.emperor(230,1400,.86,0);CH.knight(560,1378,.86,0);CH.nap(890,1404,.86,0);CH.king(1280,1384,.90,0,{f:'huh',top_:null});CH.woman(1660,1404,.86,1);CH.china(1990,1380,.86,1);CH.officer(2320,1400,.86,1,{f:'flat'});
out.banner_A=v.toDataURL('image/png');
// ===== B comedy
bg([['pyr',200,690,1.0],['col',560,672,.9],['wall',1018,668,.8],['castle',1960,672,.95],['city',2370,690,1.0]],[[330,170,1.25],[900,120,.8,.92],[1720,130,1.0,.95],[2260,230,1.4],[1280,300,.6,.75]]);
CH.king(112,908,.70,0,{f:'huh',g:'chin',top_:null});CH.pharaoh(330,914,.70,1,{f:'flat',g:'cross'});
CH.roman(592,908,.66,0,{f:'angry',g:[[88,134,110,126,132,112],[-98,142,-92,172,-62,186]]});CH.mongol(748,914,.66,1,{f:'grit'});
CH.nap(1975,906,.63,1,{f:'worry',g:[[122,110,126,20,92,-34],[-122,110,-126,20,-92,-34]]});CH.farmer(1832,914,.63,1,{f:'bliss'});
CH.gi(2230,912,.70,0,{f:'huh'});CH.knight(2430,908,.70,1,{f:'smug',g:'hip'});
mascot();info.push(title(176,807,58,908));
lower();
{const x=330;P([[x-120,1420],[x-120,1392],[x-92,1392],[x-92,1300],[x-112,1300],[x-112,1276],[x+112,1276],[x+112,1300],[x+92,1300],[x+92,1392],[x+120,1392],[x+120,1420]],'#e3e0d8',5);CH.emperor(x,1282,.66,0,{pig:1,g:'hip',sh_:0});}
CH.explorer(700,1404,.84,1,{sc:1});
{c.save();henAt(1215,1408,1.0,0,1.3,1,0);c.restore()}
CH.viking(1480,1392,.84,0,{f:'sad',g:'both',rot:.07});CH.officer(1760,1412,.84,0,{f:'shock',g:'both',rot:.09});CH.general(2040,1390,.84,0,{f:'worry',rot:.08});CH.china(2330,1408,.84,0,{f:'worry',rot:.09});
out.banner_B=v.toDataURL('image/png');
// ===== C minimalist
bg([['pyr',330,690,1.0],['castle',2230,684,1.05]],[[420,230,1.25],[2130,200,1.3],[1280,250,.7,.75]]);
CH.nap(655,912,.78,0);CH.farmer(1905,914,.78,1,{f:'smile'});CH.emperor(250,910,.80,0);CH.knight(2310,910,.80,1);
mascot();info.push(title(180,808,58,908));
lower();{c.save();henAt(1290,1290,.8,0,1.3,0,0);c.restore()}
out.banner_C=v.toDataURL('image/png');out.info=JSON.stringify(info);
return out});console.log(R.info);delete R.info;for(const k in R)fs.writeFileSync('../brand/'+k+'.png',Buffer.from(R[k].split(',')[1],'base64'));await b.close()})()
