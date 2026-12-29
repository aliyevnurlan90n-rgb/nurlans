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
const out={};let v;
// ---- round logo
const logo=(txt,draw)=>{v=mk(1600,1600);const X=800,Y=800;c.fillStyle='#7d1f22';c.fillRect(0,0,1600,1600);c.save();c.beginPath();c.arc(X,Y,745,0,7);c.clip();rays(X,Y+60,800,'#2e8a8f','#37a0a3');
 const g=c.createRadialGradient(X,Y,250,X,Y,780);g.addColorStop(0,'rgba(255,240,190,.45)');g.addColorStop(.6,'rgba(255,240,190,0)');g.addColorStop(1,'rgba(0,0,0,.28)');c.fillStyle=g;c.fillRect(0,0,1600,1600);
 draw(X-10,txt?1700:1800,txt?3.05:3.35);
 if(txt){P([[-20,1200],[800,1100,1620,1200],[1620,1700],[-20,1700]],'#a5262a',14);P([[-20,1230],[800,1130,1620,1230]],0,8,'#e0b64c');word(X,1372,172)}
 c.restore();c.lineWidth=62;c.strokeStyle=INK;c.beginPath();c.arc(X,Y,750,0,7);c.stroke();c.lineWidth=44;const gg=c.createLinearGradient(0,0,1600,1600);gg.addColorStop(0,'#ffe38a');gg.addColorStop(.5,'#d99f2f');gg.addColorStop(1,'#a8701c');c.strokeStyle=gg;c.stroke();return v.toDataURL('image/png')};

// real film character (act), only zoomed; h(k,cx,cy,opts) puts the HEAD centre at cx,cy. Accessories use the film pen (sh/ink) in head units.
const G='#eebb3c',M=(k,cx,cy,o,acc,kind='man')=>{act(kind,cx,cy+292*k,{k,z:k,l:0,cst:1,gun:0,f:'smug',...(kind==='man'?{w:'civ'}:{}),...o});if(acc){c.save();c.translate(cx,cy);c.scale(k,k);acc();c.restore()}};
const tilt=(x,y,r,s,f)=>{c.save();c.translate(x,y);c.rotate(r*Math.PI/180);c.scale(s,s);f();c.restore()};
const soft={b:4,e:7,s:'rgba(110,60,5,.38)'};
const leaf=(a,R,lean,s)=>{c.save();c.translate(Math.cos(a)*R,Math.sin(a)*R);c.rotate(a+1.5708+lean);c.scale(s,s);sh('M0,3 C-14,-8 -13,-30 0,-43 C13,-30 14,-8 0,3Z',G,{...soft,w:2.7});ink('M0,-4 L0,-30',1.7,'rgba(120,70,10,.7)',{taper:1});c.restore()};
const laurel=(sides=[-1,1])=>{for(const s of sides)for(let i=0;i<6;i++)leaf(-1.5708+s*(1.62-i*.27),103,-s*.95,1)};
const crown=()=>{sh('M-66,8 L-78,-60 L-38,-32 L0,-80 L38,-32 L78,-60 L66,8 C26,-4 -26,-4 -66,8Z',G,{...soft,w:2.9});for(const[x,y]of[[-78,-62],[0,-82],[78,-62]])sh(el(x,y,7.5,7.5),'#fff3d6',{e:0,w:2.4});for(const[x,y,f]of[[-34,-13,'#3f78b8'],[0,-17,'#c23b32'],[34,-13,'#3f78b8']])sh(el(x,y,6.5,7),f,{e:0,w:2})};
const explorer=()=>{sh('M-76,4 C-80,-44 -62,-84 -30,-84 C-14,-84 -8,-74 4,-74 C16,-74 24,-84 40,-82 C68,-76 78,-42 76,4 C36,14 -36,14 -76,4Z','#a87c4a',{b:7,e:12,w:2.9});
 sh('M-78,-16 C-36,-4 36,-4 78,-16 L77,6 C36,16 -36,16 -77,6Z','#5d3d22',{b:4,e:6,w:2.5});
 sh('M-146,4 C-120,-14 -100,-2 -66,3 C-22,10 22,10 66,3 C100,-2 122,-14 146,2 C122,26 66,34 0,34 C-66,34 -122,26 -146,4Z','#b98b55',{b:7,e:12,w:2.9})};
const pigeon=()=>{for(const x of[-8,12]){ink(`M${x},-4 L${x+1},12`,3.4,'#c9604a');ink(`M${x-7},14 L${x+1},11 L${x+10},14`,3.2,'#c9604a')}
 sh('M-92,-30 C-70,-34 -58,-52 -30,-58 C-12,-62 6,-62 16,-76 C16,-100 34,-114 52,-108 C70,-102 72,-82 66,-66 C62,-34 42,-4 4,-2 C-30,0 -52,-12 -64,-18 L-94,-16Z','#c3c8d0',{b:6,e:10,s:'rgba(40,50,80,.35)',w:2.9});
 sh('M-74,-26 C-52,-32 -36,-50 -10,-48 C14,-46 14,-24 -6,-18 C-28,-12 -52,-16 -74,-26Z','#9aa3b1',{b:4,e:6,s:'rgba(40,50,80,.35)',w:2.4});ink('M-46,-24 Q-26,-22 -10,-32',2,K,{taper:1});
 sh('M68,-92 L88,-84 L67,-79Z','#e0a23c',{e:0,w:2.3});dot0(54,-90)};
const dot0=(x,y)=>{c.fillStyle='#0c0908';c.beginPath();c.arc(x,y,4.6,0,7);c.fill()};
const BR='#6b4326',OR={hair:BR,top:'#d9743a',leg:'#5a6a86'};

// hair tweaks: same shape call, only the outline string is swapped
const H0='M-98,28 C-116,-50 -80,-112 6,-112 C80,-112 110,-60 97,-20 C70,-44 30,-56 -16,-50 C-40,-34 -52,-10 -58,14 C-70,34 -86,38 -98,28Z';let HM=null,hits=0;const sh1=sh;sh=(d,...r)=>{if(HM&&d===H0){hits++;d=HM}return sh1(d,...r)};
const STR=H0.replace('6,-112 C80,-112 110,-60 97,-20','2,-112 C-6,-132 6,-150 38,-152 C24,-142 20,-126 26,-110 C84,-104 109,-60 97,-20');
const SWP='M-98,28 C-116,-50 -88,-108 -22,-113 C12,-132 66,-138 114,-113 C106,-111 101,-106 98,-97 C108,-74 107,-44 97,-20 C74,-46 38,-60 -8,-58 C-36,-42 -51,-16 -58,14 C-70,34 -86,38 -98,28Z';
const B=(k,cx,cy,acc,{hm=null,mid=null,pre=null}={})=>{HM=hm;const T=f=>{c.save();c.translate(cx,cy);c.scale(k,k);f();c.restore()};if(pre)T(pre);act('man',cx,cy+292*k,{k,z:k,l:0,cst:1,gun:0,f:'smug',w:'civ',...OR,...(hm?{hv:hm.length}:{}),ns:1,...(mid?{mid:()=>{c.save();c.translate(0,-292);mid();c.restore()}}:{})});HM=null;if(acc)T(acc)};
const ring=(x,y)=>ink(el(x,y,17,16),4.4,K,{wb:.4});
const scroll=()=>tilt(0,0,-40,1,()=>{sh('M-25,-60 L-25,-150 L25,-150 L25,-60Z','#f0dfb4',{b:5,e:9,s:'rgba(120,75,20,.42)',w:2.8});sh(el(0,-150,25,9.5),'#d9bf86',{e:0,w:2.7});ink('M-13,-150 C-10,-155 12,-155 13,-150 C12,-146 -4,-146 -4,-150',2,K);sh('M-26,-124 C-10,-118 10,-118 26,-124 L26,-111 C10,-105 -10,-105 -26,-111Z','#b8322c',{b:3,e:4,w:2.4})});
const feather=()=>tilt(-58,-70,-42,.80,()=>{sh('M-3,20 C-22,-10 -26,-52 4,-92 C24,-58 24,-14 5,20Z',G,{...soft,w:2.8});ink('M1,24 C-3,-14 -2,-46 3,-78',2.1,'rgba(110,62,8,.85)',{taper:1});ink('M-18,-30 L-6,-22',2.4,K,{taper:1});ink('M20,-44 L7,-34',2.4,K,{taper:1})});
const capeBack=()=>sh('M-46,62 C-92,78 -122,170 -134,300 L136,300 C124,170 94,78 48,62Z','#9e2329',{b:7,e:12,s:'rgba(50,0,5,.45)',w:2.8});
const capeFront=()=>{sh('M-52,64 C-84,84 -102,160 -110,300 L-60,300 C-56,200 -44,138 8,118Z','#c4302f',{b:6,e:10,s:'rgba(80,0,5,.4)',w:2.7});sh('M52,64 C86,84 106,160 114,300 L64,300 C62,200 52,138 8,118Z','#c4302f',{b:6,e:10,s:'rgba(80,0,5,.4)',w:2.7});sh(el(8,117,10,10),G,{...soft,w:2.6})};
const arrow=()=>tilt(-36,-86,-38,.86,()=>{ink('M0,0 L0,-78',10,K);ink('M0,-1 L0,-78',5.4,'#c08a4c');sh('M0,-32 L-19,-47 L-19,-86 L0,-72Z','#cf3a32',{b:3,e:4,w:2.7});sh('M0,-32 L19,-47 L19,-86 L0,-72Z','#e0524a',{b:3,e:4,w:2.7})});
window.ARMS_=()=>1;const D=[
 ()=>B(5.75,790,765),
 ()=>B(5.0,785,895,null,{hm:STR}),
 ()=>B(5.05,840,850,()=>{for(const q of[1.32,.94,.56])leaf(-1.5708-q,96,.80,1.05)}),
 ()=>B(4.95,790,905,()=>tilt(24,-105,12,.54,crown)),
 ()=>B(4.95,790,910,()=>tilt(2,-92,-9,.335,()=>hat(0,0,1))),
 ()=>B(4.85,755,890,null,{hm:SWP}),
 ()=>B(4.8,850,870,null,{mid:scroll}),
 ()=>B(4.65,785,965,()=>{tilt(-2,-107,0,.5,()=>{pigeon();tilt(45,-106,-5,.56,crown)})}),
 ()=>B(5.75,790,765,()=>{ink('M-5,30 L-58,20',4.2,K);ring(13,32);ring(62,29.5);ink('M30,30 Q37,24 45,28',4,K)}),
 ()=>B(5.15,790,740,null,{pre:capeBack,mid:capeFront}),
 ()=>B(4.8,865,895,null,{mid:feather}),
 ()=>B(4.75,860,905,arrow)];
D.forEach((d,i)=>{out['m'+(i+1)]=logo(0,d)});out.hits=hits;
return out});
console.log('hair swaps',R.hits);delete R.hits;for(const k in R)fs.writeFileSync('../brand/'+k+'.png',Buffer.from(R[k].split(',')[1],'base64'));await b.close()})()
