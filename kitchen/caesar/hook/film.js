// the hook, 59 s. frame(t) draws one picture. READY = pictures loaded. Faces: ../look/rig.js, places: places.js
const cv=document.getElementById('c'),main=cv.getContext('2d');let c=main;const M=TL.M,LN=Object.fromEntries(TL.L.map(l=>[l.id,l]));
const T_=q=>{const m=/^([a-z]\w*?)([+-][\d.]+)?$/i.exec(q);return (m[1] in M?M[m[1]]:LN[m[1]].a)+(+m[2]||0)},B_=i=>LN[i].b;
const cl=(k,a=0,b=1)=>Math.max(a,Math.min(b,k)),E3=k=>1-Math.pow(1-cl(k),3),K=(t,t0,n=7)=>E3((t-t0)*30/n),BK=(t,t0,n=8)=>back((t-t0)*30/n),mix=(a,b,k)=>a+(b-a)*k,IO=k=>{k=cl(k);return k*k*(3-2*k)};
const jolt=(t,t0,a=1,w=26,d=7)=>t<t0?0:a*Math.exp(-(t-t0)*d)*Math.cos((t-t0)*w);
const lev=(id,t)=>{const l=LN[id];if(!l||t<l.a||t>l.b)return 0;const x=(t-l.a)*30,i=Math.floor(x);return mix(l.m[i]||0,l.m[i+1]||0,x-i)};
const WHO={cp:'CP',sc:'SC',jc:'JC',pi:'PI'},LOUD={j3:1.35,c1:1.25,j5:1.15,p1:1.2,c4:1.15,s1:1.2,s2:1.15};
const speak=(n,t)=>{for(const l of TL.L)if(l.w===WHO[n]&&t>=l.a&&t<l.b)return{v:lev(l.id,t),id:l.id,g:LOUD[l.id]||.85};return{v:0,g:1}};
// ---------- marching clock: a step every half second. HALT falls on a step
const W=t=>t<M.halt?t-M.halt:t<M.march?0:t-M.march,mv=t=>!(t>=M.halt&&t<M.march);
const hit=t=>{if(!mv(t))return t<M.halt+.5?Math.exp(-(t-M.halt)*9)*1.6:0;const p=((W(t)%.5)+.5)%.5;return Math.exp(-p*11)};
// ---------- pictures
const SP={},Q={};const add=(n,s,q=1)=>Q[n]=[s,q];const PB=[60,20,840,1090],HB=[-20,-70,960,840];
const pb=(s,d=DEF2,f=1)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${PB.join(' ')}" width="840" height="1090">${d}${f?`<g filter="url(#hand)">${s}</g>`:s}</svg>`;
{const z=czParts();add('jc_b',pb(z.body,z.defs,0),2);add('jc_s',pb(z.skull,z.defs,0),2.2);
 for(const [n,o,q] of [['cp',captain({parts:1}),2.3],['sc',scout({parts:1}),2.3],['s0',soldier2({parts:1,v:0}),1.3],['s1',soldier2({parts:1,v:1}),1.3],['s2',soldier2({parts:1,v:2}),1.3],['pi',pirate({parts:1}),1.8],['pm',mate(),1.6]]){add(n+'_b',pb(o.body),q);add(n+'_s',pb(o.skull),q);add(n+'_h',pb(o.hat),q)}
 for(let v=0;v<3;v++)add('sm'+v,pb(soldier2({v})),.45)}
const NH=12;for(let i=0;i<=NH+1;i++){const p=i/NH*2*Math.PI,f=q=>{const a=.36*Math.sin(p+q);return[a,a-.62*Math.max(0,Math.cos(p+q))]},h=q=>{const a=.30*Math.sin(p+q);return[.42+a*.8,-.02+a-.42*Math.max(0,Math.cos(p+q))]};
 const po=i<NH?[...f(0),...f(3.14),...h(3.9),...h(.76)]:[.02,.0,.10,.04,.50,.02,.36,-.06];const [a,b]=horse2({pose:po,rider:'<!--R-->',lid:i===NH+1?0:1}).split('<!--R-->');add('ha'+i,sv(a,HB),1.3);add('hb'+i,sv(b,HB),1.3)}
for(const [n,f,q] of [['room',room2,1.7],['map',map2,1.4],['desk',desk2,1.8],['door',door2,1.4],['lamp',lampO,1.4],['sky',sky,1],['mount',mount,1.2],['hills',hills2,1.3],['ground',ground2,1.2],['house',house2,1.8],['sill',sill2,1.6],['sign',sign2,1.4],['ship',ship2,1.9],['deck',deck2,1.6],['isle',isle,1],['cup',cup,1.6],['pear',pear,1.8],['note',note,1.8],['rope',rope,1.6],['b1',()=>banner('<text x="130" y="150" font-size="72">I ♥</text><text x="130" y="226" font-size="60">ROME</text>'),2],['b2',()=>banner('<text x="130" y="150" font-size="56">SORRY</text><text x="130" y="222" font-size="60">ROME</text>','#8f2f24'),2],['b0',()=>banner('<text x="130" y="206" font-size="96">XIII</text>'),1]])add(n,f(),q);
const READY=(async()=>{await document.fonts.load('700 50px Talk');const font=await fetch('../../rest/talk.woff2').then(r=>r.arrayBuffer()).then(a=>btoa([...new Uint8Array(a)].map(x=>String.fromCharCode(x)).join(''))).catch(()=>null);
 await Promise.all(Object.entries(Q).map(async([n,[s,q]])=>{const b=/viewBox="([^"]+)"/.exec(s)[1].split(' ').map(Number);let u=s.replace(/ width="[\d.]+" height="[\d.]+"/,` width="${Math.round(b[2]*q)}" height="${Math.round(b[3]*q)}"`);if(font&&/font-family/.test(u))u=u.replace('<defs>',`<style>@font-face{font-family:Talk;font-weight:700;src:url(data:font/woff2;base64,${font})}</style><defs>`);
  const im=new Image();im.src='data:image/svg+xml;charset=utf8,'+encodeURIComponent(u);await im.decode();const L=[];let w=Math.round(b[2]*q),h=Math.round(b[3]*q),src=im;for(let i=0;i<5;i++){const k=document.createElement('canvas');k.width=w;k.height=h;const x=k.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(src,0,0,w,h);L.push(k);src=k;w=Math.max(1,w>>1);h=Math.max(1,h>>1)}SP[n]={b,q,L}}))})();
const D=(n,x=0,y=0,s=1)=>{const p=SP[n];if(!p)throw Error('no '+n);const m=c.getTransform(),e=Math.hypot(m.a,m.b)*s;let i=0;while(i<4&&p.q/2**(i+1)>=e)i++;c.imageSmoothingQuality='high';c.drawImage(p.L[i],x+p.b[0]*s,y+p.b[1]*s,p.b[2]*s,p.b[3]*s)};
const cam=(x,y,z,f,r=0)=>{c.save();c.translate(960,540);if(r)c.rotate(r);c.scale(z,z);c.translate(-x,-y);f();c.restore()};
const box=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)};
const line=(p,w,col=INK)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.beginPath();p();c.stroke()};
const at=(x,y,f,r=0,sx=1,sy=sx)=>{c.save();c.translate(x,y);if(r)c.rotate(r);c.scale(sx,sy);f();c.restore()};
const puff=(x,y,a,s,col='#d9c08e')=>{if(a<=0||a>=1)return;for(let i=0;i<5;i++){const q=i*2.4+x;c.globalAlpha=(1-a)*.55;c.fillStyle=col;c.beginPath();c.arc(x+Math.cos(q)*s*(20+60*a),y-Math.abs(Math.sin(q))*s*(10+40*a),s*(16+22*a)*(1-i*.1),0,7);c.fill()}c.globalAlpha=1};
// ---------- ACTING. values stay until the next key
const s2e=B_('s2'),KT={
 cp:[[0,{lid:.75,px:4,py:8}],[.07,{lid:-.1,es:1.2,ps:.6,px:-28,py:0,br:12,bt:-.7,hat:34,hy:-14,sy:1.05},4],[.32,{hat:0,hy:0,sy:1},7],[T_('c1')-.16,{sy:.93,hy:10,lid:.4,bt:1,br:0,ps:1,es:1},4],[T_('c1'),{sy:1.07,hy:-8,lid:.1,es:1.08,hat:14},4],[B_('c1'),{sy:1,hy:0,hat:0},7],[s2e-.45,{px:26,bt:.4},4],[s2e-.05,{lid:-.1,es:1.24,ps:.55,bt:-.5,br:8,ms:-.2},4],
  [M.chew+.05,{px:0,lid:.35,es:1.05,ps:.8,bt:0,br:0},8,1],[M.chew+.62,{lid:-.1,es:1.16,ps:.6,px:25},6],[M.chew+1.0,{px:0,es:1.28,ps:.42,bt:-1,br:14,sw:1,grit:1,hat:22},5],
  [M.write,{grit:0,px:14,py:18,es:1.05,ps:.75,br:0,hat:0,hr:5,ms:-.6},5],[T_('c2')-.08,{px:20,py:0,hr:0,hx:14,es:1.12,bt:-.4},5],[T_('c3')-.05,{bt:.8,lid:.15,hx:26},5],[T_('c4')-.05,{bt:.2,hx:18},5],[T_('c4')+LN.c4.b*0+1.55,{hx:46,bt:1,es:1.22,ps:.5,lid:-.1,hr:-4},5],[B_('c4')+.02,{grit:1,bt:-1},5],
  [M.step,{grit:0,ms:.9,mw:1.2,bt:-1,es:1.12,ps:.7,hx:0,hr:0,px:22,lid:0},6],[M.lean+.12,{ms:0},10,1],[T_('s3')+.2,{ms:-.8,bt:-.2,lid:.25},8,1],
  [M.halt,{lid:-.1,es:1.2,ps:.55,bt:-.6,ms:-.2,px:24,py:0,sw:0,hat:26,hy:-12},4],[M.halt+.3,{hat:0,hy:0},8],[M.pear+.05,{px:6,es:1.1},10,1],[M.pear+.32,{px:24,py:10},6],[M.pear+.95,{px:26,py:20},5],[M.pear+1.3,{px:0,py:0,ms:.3,bt:-.6,ps:.8},7,1],
  [M.out,{ms:1,lid:.3,es:1.05,ps:1,px:18,bt:-.8,mw:1.2},6],[T_('j4'),{lid:.5},8],[M.back+.4,{py:10},6],[T_('j5')-.05,{py:0,px:16,ms:1},5],[M.march+.22,{ms:.4,es:1.2,lid:-.1,ps:.7},5],[M.march+.55,{ms:-.9,bt:-1,ps:.45,es:1.28,sw:1,br:10},6],
  [M.study,{lid:.55,es:1,ps:1,px:4,py:17,bt:-.5,br:0,sw:0,ms:-.7,mw:1},8,1],[T_('c6')-.2,{lid:1,py:4,px:12},8,1],[T_('c6')+.95,{hr:3},8,1],[B_('c6')+.25,{lid:2,hy:12,sy:.97},9,1],[B_('c6')+.75,{lid:1.2,px:0},7,1]],
 sc:[[0,{lid:-.1,es:1.12,ps:.6,bt:-1,sw:1,px:22,py:0,br:6}],[.3,{sy:1.05},5],[B_('s1'),{ms:-.6,sy:1},6],[T_('s2')-.24,{px:-22,sy:.92},5],[T_('s2')-.02,{px:20,sy:1.04,es:1.2},5],[T_('s2')+.45,{es:1.28,ps:.45,hr:4},4],[s2e+.05,{grit:1,hr:0,sy:1},5],
  [M.chew+1,{grit:0,mw:.9},5],[M.write,{px:22,py:10},6],[T_('c2')+.45,{py:16,px:8,es:1.08,ps:.8},6],[T_('c3'),{px:22,py:-2,bt:-.2,lid:.05},6],[T_('c4')+.4,{bt:.7,sw:0,ms:-.4,ps:1,es:1.05},7],[M.step,{bt:.9,lid:.2,ms:-.3},4],[M.lean+.05,{bt:-.5,lid:0,es:1.14},5],
  [M.hand,{px:10,bt:-.7,ms:-.2,ps:.75},5],[M.hand+.6,{px:16,py:-4,es:1.24,ps:.5,br:8},5],[T_('j1'),{es:1.08,ps:.8,br:0,ms:.2,bt:-1},7],[T_('j2')+.2,{ms:1,mw:1.2},7],[M.halt,{es:1.25,ps:.5,ms:.4,hat:36,sy:1.07},4],[M.halt+.3,{hat:0,sy:1},7],
  [M.out,{ms:1,es:1.05,ps:1,bt:-.6,lid:.2},6],[M.march+.3,{ms:-.8,es:1.25,ps:.5,lid:-.1,bt:-1},5],[M.study,{es:1.05,ps:.9,px:20,py:4,ms:-.3,sw:0,mw:1},6],[T_('c6')+1.0,{px:14,py:10},7,1],[B_('c6')+.4,{px:0,py:16,lid:.7,bt:-.8},8,1]],
 jc:[[M.hand,{}],[M.hand+1.0,{px:15,py:0}],[T_('j1')-.12,{px:12,py:14,lid:.95},6],[T_('j1')+1.1,{b2:12},6],[B_('j1')+.05,{b2:0,py:-4,px:14},7],[T_('j2')-.12,{ms:.7,mw:1.1},7],[T_('j2')+.12,{lid:2},4],[B_('j2')+.02,{lid:1,ms:-.2},5],
  [T_('j3')-.3,{sy:.9,hr:-9,hy:10,lid:1.3},7,1],[T_('j3')-.02,{sy:1.1,hr:7,hy:-10,lid:-.1,es:1.22,ps:.6,bt:1,mw:1.5,px:16,py:0},3],[M.halt+.35,{sy:1,hr:0,hy:0,lid:1,es:1,ps:1,bt:0,mw:1,ms:-.75,px:13,py:-6},7],
  [M.out,{ms:.5},6],[T_('j4')-.05,{lid:1.9,ms:.7,hr:4},6],[B_('j4'),{lid:1,hr:0,ms:.2},7],[T_('j5')-.22,{sy:.92,hr:-6},5,1],[T_('j5')-.02,{sy:1.08,hr:5,lid:.1,es:1.12,bt:.7,mw:1.3},3],[B_('j5')+.05,{sy:1,hr:0,lid:1,es:1,bt:0,mw:1,ms:-.6},7],
  [M.track,{ms:-.75}],[T_('n3')+2.5,{px:-6,py:2},9,1],[T_('n3')+3.05,{b2:20,ms:.5},7],[M.rope,{b2:0,ms:-.75,px:13,py:-6,lid:.6,es:1.1,sy:.92}],[M.rope+.3,{lid:1,es:1,sy:1},8],[T_('p1')+.2,{px:14,py:-2},6],[T_('j6')-.35,{px:14,py:-14,lid:.8,hy:-6},7,1],[T_('j6')-.05,{hy:4,py:0,lid:1},6],[T_('j7')-.15,{py:14,px:4,hr:3},6],[T_('j7')+.5,{py:0,px:14,hr:0},6],[B_('j7')+.75,{px:-7,py:3},8,1],[B_('j7')+1.05,{b2:18},6]],
 pi:[[0,{bt:1}],[M.rope-.1,{grit:0,lid:.1,ms:.8}],[T_('p1')-.12,{sy:.93,hy:8},4],[T_('p1')+.25,{sy:1.08,hy:-8,es:1.1,lid:0},4],[B_('p1'),{sy:1,hy:0,ms:1,mw:1.1},7],[T_('j6')+.1,{ms:0,lid:.5,bt:.4},7],[T_('j7')+.3,{bt:-.3,es:1.1,lid:0,ps:.8,ms:-.4},7],[B_('j7')+.5,{py:18,px:14},5],[B_('j7')+1.0,{px:-24,py:0,bt:-1,ps:.6,es:1.18},7]],
 pm:[[0,{lid:.5,ms:.2,bt:.5}],[M.rope+.2,{ms:.8,lid:.2},6],[T_('j6')+.1,{ms:-.3,bt:-.5,lid:0},6],[B_('j7')+.5,{py:18,px:12,es:1.15},5],[B_('j7')+.95,{px:-24,py:2,bt:-1,ps:.6},6]],
 s0:[],s1:[],s2:[]};
const OFF={cp:0,sc:1.1,jc:2.0,pi:.7,pm:1.9,s0:.4,s1:1.6,s2:2.4};
// a person: {x,y,s,f flip,r degrees,sk lean,far,near hand [x,y,sag,item] or 0 = hidden,st extra values}
function per(n,t,p){const q=pose(n,t,KT[n]);Object.assign(q,p.st||{});if(p.mod)p.mod(q);const v=speak(n,t),s=p.s||.62,o=OFF[n]+(p.off||0);
 if(v.v>.05){q.mo=Math.max(q.mo,cl(v.v*v.g*1.05));q.hy-=v.v*9;q.sy*=1+v.v*.025;q.hr+=Math.sin(t*9)*1.6;q.grit=0}
 const bl=((t+o)%3.3);if(bl<.13&&q.lid<1.6&&!(p.nb))q.lid=2;q.sy*=1+.006*Math.sin(t*3+o);
 c.save();c.translate(p.x,p.y);if(p.r)c.rotate(p.r*Math.PI/180);c.scale((p.f?-s:s)/Math.sqrt(q.sy)*q.sx,s*q.sy);if(p.sk)c.transform(1,0,p.sk,1,0,0);c.translate(-475,-1084);
 const arm=(a,h,df)=>{if(h===0)return;line(()=>{if(!h){df();return}const dx=h[0]-a[0],dy=h[1]-a[1];c.moveTo(...a);c.quadraticCurveTo(a[0]+dx*.4,a[1]+dy*.45+(h[2]??70),h[0],h[1])},14);if(h&&h[3])h[3](h[0],h[1])};
 arm([606,770],p.far,()=>{const d=n==='sc'?-26:0;c.moveTo(612+d,762);c.bezierCurveTo(644+d,800,658+d,846,652+d,898)});D(n+'_b');if(p.mid)p.mid();
 const nr=()=>arm([386,800],p.near,()=>{c.moveTo(386,800);c.bezierCurveTo(370,850,378,890,410,904);c.bezierCurveTo(444,914,480,900,512,876)});if(!p.nt)nr();
 c.save();c.translate(478+q.hx,650+q.hy);c.rotate(q.hr*Math.PI/180);c.translate(-478,-650);D(n+'_s');c.save();c.translate(-10,78);c.scale(1.03,.93);faceLive(c,n,q,t);if(p.face)p.face();c.restore();if(SP[n+'_h']){c.save();c.translate(478,420-q.hat);c.rotate(q.hat*.12*Math.PI/180);c.translate(-478,-420);D(n+'_h');c.restore()}c.restore();if(p.nt)nr();c.restore()}
const loc=(p,wx,wy)=>{const s=p.s||.62;let x=wx-p.x,y=wy-p.y;if(p.r){const a=-p.r*Math.PI/180,q=x*Math.cos(a)-y*Math.sin(a);y=x*Math.sin(a)+y*Math.cos(a);x=q}return[(p.f?-1:1)*x/s+475,y/s+1084]};
// ---------- soldiers: hop and rock from side to side, no legs
const sol=(x,y,s,w,v,go,o={})=>{const h=go?Math.abs(Math.sin(w*2*Math.PI))*46*s:0,r=go?3.6*Math.cos(w*2*Math.PI):0;
 c.globalAlpha=.22;c.fillStyle='#3a2408';c.beginPath();c.ellipse(x+10*s,y,190*s,26*s,0,0,7);c.fill();c.globalAlpha=1;
 if(o.sp)at(x-150*s,y-h,()=>{line(()=>{c.moveTo(0,-60*s);c.lineTo(0,-1130*s)},Math.max(1.6,12*s),'#5a3820');c.fillStyle='#b8bab4';c.strokeStyle=INK;c.lineWidth=Math.max(1,5*s);c.beginPath();c.moveTo(0,-1240*s);c.lineTo(24*s,-1130*s);c.lineTo(-24*s,-1130*s);c.closePath();c.fill();c.stroke()},r*.6*Math.PI/180);
 if(s>.3||o.live)per('s'+v,T,{x,y:y-h,s,f:o.f,r,far:0,near:0,off:x*.01,st:o.st,mod:o.mod});else at(x,y-h,()=>{c.translate(-475*s,-1084*s);D('sm'+v,0,0,s)},r*Math.PI/180);
 if(go&&s>.12){const a=(((w%.5)+.5)%.5)/.42;puff(x,y,a,s*1.5)}};let T=0;
// ---------- words
function say(t,id,x,y,parts,size=62,o={}){const l=LN[id];if(t<l.a||t>l.b+(o.hold??.18)||TL.L.some(q=>q.a>l.a&&t>=q.a))return;let i=0;parts.forEach((p,j)=>{if(t>=l.a+p[0]*(l.b-l.a))i=j});const t0=l.a+parts[i][0]*(l.b-l.a);const sh=o.shake&&t<t0+.35?o.shake*(1-(t-t0)/.35):0;words(parts[i][1],x+Math.sin(t*140)*sh,y+Math.cos(t*113)*sh,size,mix(.6,1,BK(t,t0,6)),o)}
function words(s,x,y,size,k=1,o={}){c.save();c.translate(x,y);c.scale(k,k);c.rotate((o.r||0)*Math.PI/180);c.font=`700 ${size}px Talk`;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';s.split('\n').forEach((q,i,a)=>{const yy=(i-(a.length-1)/2)*size*1.12;c.strokeStyle=o.edge||'#1a1410';c.lineWidth=size*.26;c.strokeText(q,0,yy);c.fillStyle=o.c||'#fff';c.fillText(q,0,yy)});c.restore()}
const tag=(t,a,b,s1,s2,x,y)=>{if(t<a||t>b)return;const k=BK(t,a,9),e=K(t,b-.2,6),X=mix(-900,x,k)-e*1300;c.save();c.translate(X,y);c.font='700 74px Talk';let w=c.measureText(s1).width;if(s2){c.font='700 40px Talk';w=Math.max(w,c.measureText(s2).width);c.font='700 74px Talk'}w+=100;const h=s2?160:112;c.fillStyle='#1a1410';c.fillRect(-8,-8,w+16,h+16);c.fillStyle='#f7efdb';c.fillRect(0,0,w,h);c.fillStyle='#a3242c';c.fillRect(0,0,18,h);c.fillStyle='#1a1410';c.textBaseline='middle';c.fillText(s1,52,60);if(s2){c.font='700 40px Talk';c.fillStyle='#a3242c';c.fillText(s2,54,122)}c.restore()};
// ---------- INSIDE. every step of the army shakes the room
const land=(sc=0,k=1)=>{D('sky');at(-sc*.02,60,()=>D('mount'));at(0,130,()=>{const o=((sc*.10)%1920+1920)%1920;D('hills',-o);if(o>0)D('hills',1920-o)});at(0,590,()=>{const o=((sc*k)%1920+1920)%1920;D('ground',-o);if(o>0)D('ground',1920-o)})};
const outside=t=>{c.save();c.beginPath();c.rect(280,150,1330,560);c.clip();at(0,-90,()=>land(300));const go=mv(t),w=W(t),sp=172,v=w*290,o=((v)%sp+sp)%sp,n=Math.floor(v/sp);
 for(let i=-1;i<7;i++)sol(1000+i*108+((w*150)%108+108)%108,470,.17,w+.25,((i%3)+3)%3,go,{sp:1});
 for(let i=-1;i<5;i++)sol(1010+i*sp+o,585,.43,w,(((i-n)*2)%3+3)%3,go,{sp:1});
 if(go||t<M.march)at(1010+((w*290)%1500+1500)%1500,120,()=>D('b0',0,0,.62));c.restore()};
const pearAt=t=>{const hops=Math.max(0,Math.floor((Math.min(t,M.halt)-.0)/.5)),x=mix(1085,1196,cl(hops/40)),p=((W(t)%.5)+.5)%.5,k=mv(t)?Math.abs(Math.sin(cl(p/.26)*Math.PI))*17:0;return[x,k,mv(t)?Math.sin(cl(p/.4)*6.28)*.1:0]};
const room=(t,f,o={})=>{const h=hit(t);outside(t);const sh=h*3.2;
 // door
 const op=mix(1,.13,BK(t,-.02,7))+jolt(t,.2,.05,22,6);D('room');at(287,192,()=>D('door',0,0,1),0,Math.max(.1,op),1);if(t>.1){}
 at(590,190,()=>{c.rotate((t<1.2?jolt(t,.12,.09,16,3.4):0)+h*.012);D('map',-131,0,.64)});at(700,190,()=>{});
 at(1085,-30,()=>{c.rotate(Math.sin(t*2.6)*.05+jolt(t,.12,.16,8,1.6)+h*.03);line(()=>{c.moveTo(0,0);c.lineTo(0,96)},5,'#3a2415');at(0,88,()=>D('lamp',-54,0,.9))});
 // light from the window and the door
 c.save();c.globalCompositeOperation='screen';for(const [a,b,d,e,A] of [[1130,1590,1010,1720,.20],[285,540,150,640,.16]]){const g=c.createLinearGradient(0,300,0,1080);g.addColorStop(0,`rgba(255,214,140,${A*1.4})`);g.addColorStop(1,'rgba(255,200,120,0)');c.fillStyle=g;c.beginPath();c.moveTo(a,A>.18?165:190);c.lineTo(b,A>.18?165:190);c.lineTo(e,1100);c.lineTo(d,1100);c.fill()}c.restore();
 for(let i=0;i<34;i++){const x=(i*197+t*13*(1+i%3))%1500+220,y=(i*131+Math.sin(t*.7+i)*30+t*9)%620+170;c.globalAlpha=.32+.25*Math.sin(t*2+i);c.fillStyle='#fff0c4';c.beginPath();c.arc(x,y,2.2+i%3,0,7);c.fill()}c.globalAlpha=1;
 f(sh);
 // dust falls from the ceiling at every step
 if(mv(t)){const a=((W(t)%.5)+.5)%.5;for(let i=0;i<9;i++){const x=[430,520,770,1010,1180,1500,1600,900,330][i]+((Math.floor(W(t)*2)*53)%60),y=30+i%3*20+a*620*(.7+i%4*.12);c.globalAlpha=.75*(1-a*2);c.fillStyle='#d8bd8c';c.beginPath();c.arc(x,y,3+i%3,0,7);c.fill()}c.globalAlpha=1}};
const CX=900,CY=872;
const capt=(t,o={})=>{per('cp',t,{x:CX,y:CY-hit(t)*2,s:.66,near:0,far:0,...o});const h=hit(t);D('desk',545,690+h*2);at(655+0,650-h*9,()=>D('cup',0,0,.85),h*.05);if(!o.noPear){const [x,k,r]=pearAt(t);at(x,736-k,()=>D('pear',-38,-116,.56),r)}};
const eat=t=>[560,650,60,(x,y)=>at(x,y,()=>D('pear',-70,-150,1.2),.45)];
const quake=(t,z=1)=>{const h=hit(t);return[Math.sin(t*61)*h*3/z,h*6/z]};
const S={},HO=T_('c3')+.42;
S.a=t=>{const c1=T_('c1'),s2=T_('s2'),k1=K(t,c1-.14,8),k2=K(t,s2-.22,9),z=mix(mix(1.18,1.55,k1),1.36,k2)+.02*t,cx=mix(mix(690,900,k1),1190,k2),cy=mix(mix(560,520,k1),540,k2),[qx,qy]=quake(t),bang=jolt(t,.05,18,50,8)+jolt(t,c1,12,55,8);
 cam(cx+qx,cy+qy+bang,z,()=>room(t,()=>{
  const e=K(t,.0,11),x=mix(mix(400,470,e),1330,IO((t-s2+.25)*30/10)),y=mix(mix(735,985,e),915,k2),run=t>s2-.25&&t<s2+.1;
  const pt=t>s2;const S1=()=>{per('sc',t,{x,y:y-(e<1?Math.sin(e*3.14)*70:0)-(run?Math.sin(cl((t-s2+.25)/.33)*3.14)*60:0)-Math.abs(Math.sin(t*15))*(pt?0:3),s:mix(.5,.66,e),f:pt?1:0,sk:run?-.25:e<1?-.2:Math.sin(t*22)*.006,far:pt?[640,900,30]:t>.2&&t<B_('s1')?[790,560+Math.sin(t*20)*40,-50]:undefined,near:pt?[130+Math.sin(t*24)*16,600+Math.cos(t*20)*14,-40]:undefined});puff(x-60,y,(t-.02)/.5,1.1)};
  if(t<s2-.05)capt(t,{near:t<c1-.12?eat(t):0,nt:1,far:t>c1-.05?[850,560+Math.sin(t*26)*14,-70]:0,noPear:t<c1-.12,mod:q=>{q.hy+=t<c1-.1?Math.sin(t*22)*2:0}});else capt(t,{});S1()}));
 say(t,'s1',1250,890,[[0,'Sir!'],[.22,"Someone's\ninvading"],[.72,'ROME!']],100,{shake:10});say(t,'c1',480,230,[[0,'Send'],[.35,'Send the\nARMY!']],104,{shake:14,c:'#ffe08a'});say(t,'s2',520,850,[[0,"The army's"],[.4,"The army's\nDOING it!"]],96,{shake:14})};
S.b=t=>{const u=t-M.chew,z=2.0+.55*IO(u/1.35)+(u>1?.12*BK(t,M.chew+1,5):0),[qx,qy]=quake(t,z);cam(960+qx-30*IO(u),440+qy,z,()=>room(t,()=>capt(t,{nb:u>.4,mod:q=>{if(u<.55){q.hy+=Math.sin(u*26)*6;q.ms=Math.sin(u*26)*.5;q.mw=.8+.2*Math.sin(u*13)}if(u>1)q.hx+=Math.sin(t*95)*2.2}})),-.02*IO(u/1.3))};
S.c=t=>{const g=T_('c2'),wr=t<g,c3=T_('c3'),c4=T_('c4'),any=c4+1.55,ka=K(t,any-.1,6),k1=K(t,g,7),k3=K(t,c3-.05,7);const z=mix(mix(mix(1.5,1.32,k1),1.45,k3)+.03*(t-g),2.35,ka),[qx,qy]=quake(t,z),trem=t>any?Math.sin(t*88)*3:0;
 cam(mix(mix(930,1080,k1),930,ka)+qx,mix(mix(560,560,k1),440,ka)+qy,z,()=>room(t,()=>{
  const giv=t<g+.42,hand=wr?[760+Math.sin(t*52)*34,770+Math.cos(t*41)*8,30]:giv?[mix(760,960,BK(t,g,7)),mix(770,880,K(t,g,6)),20,(x,y)=>at(x,y,()=>D('note',-60,-110,1),Math.sin(t*30)*.08)]:t<c4?[850,560+Math.sin(t*16)*36,-50]:t<any?[830+Math.sin(t*22)*34,530,-40]:[800,600+Math.sin(t*60)*10,-50];
  if(!(t>any))per('sc',t,{x:1385,y:930,s:.66,f:1,far:undefined,near:t>g+.36?[420,820+Math.sin(t*25)*3,30,(x,y)=>D('note',x-70,y-150,.85)]:undefined,mod:q=>{if(t>c3)q.hy+=Math.abs(Math.sin((t-c3)*8))*-16*(t<c4+1.2?1:0)}});
  capt(t,{far:hand,near:t>c3&&t<any?[300,600+Math.sin(t*16+1)*36,-50]:0,sk:wr?-.05:-.10*k1,mod:q=>{q.hx+=trem;if(wr)q.hy+=Math.sin(t*52)*3}});if(wr)at(1062,742,()=>D('note',-60,-60,.55),1.45,1,.6)}));
 if(t<any){say(t,'c2',560,930,[[0,'Get this to'],[.38,'Julius\nCaesar.']],96);say(t,'c3',560,930,[[0,'Take the\nfastest horse'],[.66,"we've got."]],90);}say(t,'c4',t<any?560:960,930,[[0,'Ride day\nand night.'],[.42,"Don't stop,"],[.68,'for ANYTHING.']],t<any?90:120,{shake:t>any?16:0,c:t>any?'#ffe08a':'#fff'})};
const tort=(x,y,s,w)=>at(x,y,()=>{c.strokeStyle=INK;c.lineWidth=6;c.lineJoin='round';const leg=(a,p)=>at(a,-34,()=>{c.fillStyle='#8fa050';c.beginPath();c.roundRect(-15,-6,30,44,10);c.fill();c.stroke()},.4*Math.sin(w+p));leg(-62,0);leg(58,3.1);
 const n=Math.sin(w)*4;c.fillStyle='#a3b45c';c.beginPath();c.moveTo(80,-62);c.quadraticCurveTo(112,-66,120,-104+n);c.quadraticCurveTo(134,-140+n,170,-128+n);c.quadraticCurveTo(200,-112+n,186,-88+n);c.quadraticCurveTo(160,-74+n,146,-66);c.quadraticCurveTo(128,-28,84,-32);c.fill();c.stroke();
 c.fillStyle='#fff';c.lineWidth=4;c.beginPath();c.arc(160,-110+n,13,0,7);c.fill();c.stroke();c.fillStyle=INK;c.beginPath();c.arc(165,-110+n,5,0,7);c.fill();line(()=>{c.moveTo(146,-127+n);c.lineTo(176,-120+n)},5);line(()=>{c.moveTo(166,-88+n);c.lineTo(182,-93+n)},4);
 c.lineWidth=6;c.strokeStyle=INK;c.fillStyle='#8a5e2c';c.beginPath();c.moveTo(-112,-36);c.bezierCurveTo(-108,-150,84,-156,100,-36);c.closePath();c.fill();c.stroke();c.fillStyle='#b9853f';for(const [a,b,d] of [[-62,-72,20],[-6,-90,25],[50,-72,20]]){c.beginPath();for(let i=0;i<6;i++)c.lineTo(a+d*Math.cos(i*1.047),b+d*Math.sin(i*1.047));c.closePath();c.fill();c.stroke()}c.fillStyle='#d9b468';c.beginPath();c.roundRect(-118,-46,226,18,9);c.fill();c.stroke()},0,s);
S.t=t=>{const u=t-HO;cam(960,560,1.06+.05*u,()=>{land(120);const x=520,y=978,h=1.0;c.globalAlpha=.25;c.fillStyle='#3a2408';c.beginPath();c.ellipse(x+400,y+4,400,30,0,0,7);c.fill();c.globalAlpha=1;
 at(x,y-735*h,()=>{D('ha'+NH,0,0,h);D('hb'+NH,0,0,h)},0,1,1+.008*Math.sin(t*4));tort(mix(120,1560,u/(T_('c4')-HO)),1040+Math.abs(Math.sin(t*9))*-5,1.35,t*18)});
 tag(t,HO+.02,T_('c4')+.2,'FASTEST HORSE','',90,90);say(t,'c3',330,400,[[0,'Take the\nfastest horse'],[.66,"we've got."]],90)};
const ins=(t,t0,a,b,f)=>{const g=c.createRadialGradient(960,540,100,960,540,1150);g.addColorStop(0,a);g.addColorStop(1,b);box(0,0,1920,1080,g);c.save();c.translate(960,540);c.rotate((t-t0)*.25);for(let i=0;i<24;i++){c.save();c.rotate(i*Math.PI/12);c.fillStyle='rgba(255,240,200,.13)';c.beginPath();c.moveTo(0,0);c.lineTo(1500,-90);c.lineTo(1500,90);c.fill();c.restore()}c.restore();const j=jolt(t,t0+.22,16,70,11);cam(960,540+j,mix(1.7,1,K(t,t0,5))+(t-t0)*.09,f,mix(-.09,0,K(t,t0,5)))};
S.d=t=>ins(t,M.drum,'#f0a04a','#9c4a1c',()=>{const q=K(t,M.drum+.2,3);per('sc',M.step+.3,{x:930,y:1930+(1-q)*34,s:2.35,nb:1,far:0,near:[mix(250,430,q),mix(860,690,q),60],nt:1,mod:v=>{v.sy=mix(.95,1,q)*(1+jolt(t,M.drum+.24,.03,50,12));v.bt=1;v.lid=.35}})});
S.e=t=>ins(t,M.d2,'#5fa0b8','#1f4a60',()=>{const q=K(t,M.d2+.2,3);per('sc',t,{x:960,y:1160,s:3.0,far:[mix(700,512,q),mix(940,900,q),40],near:[mix(260,440,q),mix(960,896,q),40],mod:v=>{v.sx=1-.035*q+jolt(t,M.d2+.24,.02,50,12)}})});
S.f=t=>ins(t,M.d3,'#c9503a','#5c1712',()=>{const q=K(t,M.d3+.14,4);per('sc',M.step+.3,{x:960,y:1960,s:2.5,nb:1,far:0,near:0,face:hair,mod:v=>{v.hat=mix(330,-26,q)+jolt(t,M.d3+.28,14,45,9);v.hy=jolt(t,M.d3+.28,16,40,9);v.bt=1;v.lid=t>M.d3+.45?.7:.3;v.py=t>M.d3+.3?-12:-26}})});
const hair=()=>{c.save();c.translate(474,392);c.scale(1.2,1.12);c.translate(-486,-428);c.fillStyle='#8a5226';c.strokeStyle=INK;c.lineWidth=7;c.lineJoin='round';c.beginPath();c.moveTo(322,470);c.bezierCurveTo(300,330,380,262,480,266);c.lineTo(500,226);c.lineTo(524,266);c.lineTo(566,236);c.lineTo(572,284);c.bezierCurveTo(630,310,650,370,642,430);c.lineTo(606,384);c.lineTo(578,420);c.lineTo(536,374);c.lineTo(498,416);c.lineTo(458,378);c.lineTo(420,424);c.lineTo(386,402);c.lineTo(362,474);c.closePath();c.fill();c.stroke();c.restore()};
S.g=t=>{const go=K(t,M.step+.42,8),le=BK(t,M.lean,8),x=mix(1345,1400,go),y=mix(925,775,go),k=IO((t-M.step)/1.9),[qx,qy]=quake(t);cam(mix(1010,1210,k)+qx,mix(550,470,k)+qy,mix(1.1,1.5,k),()=>room(t,()=>{capt(t,{far:t>M.lean?0:[860,640,-40]});
  per('sc',t,{x,y:y-(go>0&&go<1?Math.sin(go*3.14)*46:0)-le*26,s:mix(.66,.56,go),r:le*17,sk:t<M.step+.42&&t>M.step+.2?.08:0,far:[mix(700,850,le),mix(800,560,le),10,(X,Y)=>D('note',X-40,Y-140,.85)]})}));
 say(t,'s3',1500,130,[[0,'Julius?']],116,{hold:.1})};
// ---------- OUTSIDE: road, army, house, Caesar
const PATH=(()=>{const P=[[1240,586,.03],[960,592,.045],[640,604,.07],[380,628,.11],[215,672,.17],[190,748,.25],[270,860,.35],[395,1000,.45]],L=[];const f=(u)=>{const i=Math.min(P.length-2,Math.floor(u)),k=u-i,g=j=>P[Math.max(0,Math.min(P.length-1,j))];return[0,1,2].map(a=>{const p0=g(i-1)[a],p1=g(i)[a],p2_=g(i+1)[a],p3=g(i+2)[a];return .5*((2*p1)+(-p0+p2_)*k+(2*p0-5*p1+4*p2_-p3)*k*k+(-p0+3*p1-3*p2_+p3)*k*k*k)})};
 let u=P.length-1,q=f(u-1e-6);L.push(q);while(u>.02&&L.length<150){let v=u;const need=L[L.length-1][2]*290;let r;do{v-=.004;r=f(Math.max(0,v))}while(v>0&&Math.hypot(r[0]-q[0],(r[1]-q[1])*1.6)<need);u=v;q=r;L.push(r)}return L})();
const onPath=d=>{if(d>=0){const [x,y,s]=PATH[0];return[x+d*290*s,y,s]}const i=Math.min(PATH.length-2,Math.floor(-d)),k=-d-i;return[0,1,2].map(a=>mix(PATH[i][a],PATH[i+1]?.[a]??PATH[i][a],k))};
const road=()=>{const L=[[2300,985,.46],...PATH],a=[],b=[];for(const [x,y,s] of L){a.push([x+s*60,y-s*250]);b.push([x-s*170,y+s*170])}c.fillStyle='#dcc48e';c.beginPath();a.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));b.reverse().forEach(q=>c.lineTo(...q));c.fill();line(()=>{a.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q))},4,'#a98a55');line(()=>{b.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q))},5,'#94763f')};
const army=(t,d)=>{const go=mv(t),w=W(t),L=[];for(let i=PATH.length-3;i>=0;i--){const dd=-i-.9+d;if(dd<-PATH.length+2)continue;const [x,y,s]=onPath(dd);for(const r of[-1,0,1])L.push([x-r*s*150+(r?0:s*20),y+r*s*135,s*(1+r*.05),((i*2+r*4+i%4)%3+3)%3,i,r])}
 for(const [x,y,s,v,i,r] of L){if(x>2100)continue;const late=t>M.halt&&i===2&&r===1?26*K(t,M.halt+.62,4):0,hop=late&&t<M.halt+.78?Math.sin(cl((t-M.halt-.6)/.16)*3.14)*20:0;const lk=t>M.halt+.8&&t<M.march&&r===1&&(i===1||i===3)?q=>{q.px=i===1?-24:24;q.lid=0;q.bt=-.4}:t>M.halt+.7&&t<M.march&&i===2&&r===1?q=>{q.lid=0;q.es=1.15;q.ps=.6;q.sw=1;q.px=-6}:null;
  if(i%7===2&&r===-1)at(x-s*160,y-s*1500,()=>D('b0',0,0,s*1.5));sol(x+late,y-hop,s,w+(s<.2?i*.0:0),v,go,{sp:r<1||s<.25?1:0,mod:lk})}};
const HX=1190,HY=54,HS=.95;
const horseF=(t,go)=>go?((Math.floor(W(t)*NH)%NH)+NH)%NH:t>T_('j3')&&t<M.halt+.7?NH+1:NH;
const rider=(t,x0,gy,o={})=>{const h=.8,y0=gy-h*735,fr=horseF(t,o.walk),b=o.walk?Math.abs(Math.sin(W(t)*2*Math.PI))*-9:0,k=!o.walk&&t>=T_('j3')&&t<M.halt+.6?jolt(t,T_('j3'),.03,30,7):0;c.globalAlpha=.25;c.fillStyle='#3a2408';c.beginPath();c.ellipse(x0+330,gy+4,330,26,0,0,7);c.fill();c.globalAlpha=1;
 at(x0,y0+b,()=>D('ha'+fr,0,0,h),k);const p={x:x0+420*h,y:y0+b*1.3+218*h,s:.55,r:o.walk?Math.cos(W(t)*2*Math.PI)*2:0,far:o.far,near:o.near,f:o.f,mod:o.mod};if(o.arm)p.far=[...loc(p,...o.arm),o.sag??40];per('jc',t,p);at(x0,y0+b,()=>D('hb'+fr,0,0,h),k)};
const JX=500,JY=992;
const winClip=f=>{c.save();c.beginPath();c.rect(900,-200,1300,HY+580*HS+200);c.clip();f();c.restore()};
const street=(t,win,ride,d)=>{at(-140,-82,()=>land(0),0,1.14);road();box(HX+170*HS,HY+240*HS,470*HS,340*HS,'#4a3322');const g=c.createLinearGradient(HX+160,0,HX+600,0);g.addColorStop(0,'rgba(0,0,0,.45)');g.addColorStop(1,'rgba(255,190,100,.12)');box(HX+170*HS,HY+240*HS,470*HS,340*HS,g);if(d>0){}D('house',HX,HY,HS);if(win)winClip(win);D('sill',HX,HY,HS);if(!ride.front)army(t,d);ride()};
const noteAt=(x,y,s=.62,r=0)=>at(x,y,()=>D('note',-75*s,-100*s,s),r);
S.h=t=>{const t0=M.hand,gr=t0+.62,pull=t0+.98,k=IO((t-pull)*30/17),got=t>gr,sh=quake(t)[1]*.4;cam(mix(1400,890,k),mix(300,540,k)+sh,mix(3.0,1.0,k)+.015*(t-t0),()=>{const a=got?[mix(1240,1120,K(t,pull,9)),mix(322,360,K(t,pull,9))]:[mix(1000,1228,BK(t,t0+.32,8)),mix(420,322,K(t,t0+.32,8))],w=Math.sin(t*22)*.03;
  street(t,()=>{const p={x:1540,y:781,s:.6,f:1,r:-14};per('sc',t,{...p,far:got?0:[...loc(p,1290,322),20],near:0})},()=>{rider(t,JX,JY,{arm:a,sag:got?46:10});noteAt(got?a[0]+22:1262,got?a[1]:318,.62,got?-.05:w)},t-M.halt)})};
S.i=t=>{const u=t-T_('j1'),rd=t<B_('j1')+.12,k=K(t,B_('j1')+.05,8);const a=[mix(1040,1080,k),mix(345,440,k)];cam(895+u*10,330,1.95+.05*u,()=>street(t,()=>per('sc',t,{x:1560,y:781,s:.6,f:1,r:-8,near:0,far:0}),()=>{rider(t,JX,JY,{arm:a,sag:46});noteAt(a[0]+22,a[1],.7,Math.sin(t*2)*.03)},t-M.halt));
 say(t,'j1',700,935,[[0,'“Please stop'],[.33,'“Please stop\nthe army'],[.66,'immediately.”']],92);say(t,'j2',700,935,[[0,'Certainly.']],112,{hold:.05})};
S.j=t=>{const hl=t>=M.halt,k=K(t,M.halt,8),sh=jolt(t,T_('j3'),14,80,6)+jolt(t,M.halt,26,70,7),z0=mix(1.95,2.3,K(t,T_('j3')-.05,4));cam(mix(860,930,k),mix(300,540,k)+sh,mix(z0,1.02,k),()=>street(t,()=>per('sc',t,{x:1560,y:781,s:.6,f:1,r:-8,near:0,far:0}),()=>rider(t,JX,JY,{near:t>T_('j3')-.04&&t<M.halt+.5?[250,470,-30]:undefined,arm:[1080,440],sag:40}),t<M.halt?t-M.halt:0));if(t<M.halt+.7&&t>T_('j3'))noteless();
 if(t>T_('j3')&&t<M.halt+.85){const q=mix(.5,1,BK(t,T_('j3'),6));words('HALT!',hl?1535:1610,hl?880:190,hl?250:165*q,1,{c:'#ffd95e',r:-5+jolt(t,T_('j3'),5,60,6)})}};const noteless=()=>{};
S.k=t=>{const t0=M.pear,fall=t0+.72,r=IO((t-t0-.12)/.6),dy=t>fall?Math.min(262,1700*(t-fall)**2):0,ld=fall+.393,bn=t>ld?Math.abs(Math.sin((t-ld)*11))*34*Math.exp(-(t-ld)*7):0,[x0]=pearAt(M.halt);cam(1040,600,1.5+.05*(t-t0),()=>room(t,()=>{capt(t,{noPear:1,nb:1});
  if(t<t0+.12)at(x0,736,()=>D('pear',-38,-116,.56),Math.sin((t-t0)*40)*.05);else at(x0+r*92+(t>ld?Math.min(1,(t-ld)*4)*46:0),690+dy-bn+(r>=1&&t<fall?0:0),()=>D('pear',-38,-66,.56),r*2.1+(t>fall?(Math.min(t,ld)-fall)*5+(t>ld?Math.min(1,(t-ld)*4)*1.1:0):0));if(t>ld)puff(x0+100,985,(t-ld)/.5,.5)}))};
S.l=t=>{const m=Math.max(0,t-M.march),go=t>=M.march,k=BK(t,M.back+.12,8),done=t>M.back+.5,X=JX+m*150+IO(m)*m*60;const cu=t>M.march+.42;
 cam(cu?1560:mix(1090,1120,IO((t-M.out)/3)),cu?430:mix(520,500,IO((t-M.out)/3)),cu?2.25:mix(1.3,1.4,IO((t-M.out)/3)),()=>street(t,()=>{per('sc',t,{x:1712,y:785,s:.58,f:1,near:0,far:0});const p={x:1520,y:792,s:.62,f:1,sk:T_('c5')<t&&t<B_('c5')?.06:0};per('cp',t,{...p,nb:t>M.march+.2,near:0,far:done?[...loc(p,1356,500),30]:t<M.back?[830,560+Math.sin(t*12)*(t<B_('c5')?26:4),-40]:[...loc(p,mix(1450,1330,k),mix(560,440,k)),20]});if(done)noteAt(1350,486,.6,m>.5?Math.sin(t*50)*.05:0)},()=>{if(cu)return;const a=[mix(1080,1310,k),mix(440,420,k)];rider(t,X,JY,{walk:go,near:t>T_('j5')-.02&&t<B_('j5')+.15?[260,500,-30]:undefined,arm:done?undefined:a});if(!done)noteAt(a[0]+20,a[1],.6)},go?m*1.12:0));
 say(t,'c5',1500,105,[[0,'Oh!'],[.4,'Thank you.']],104);say(t,'j4',262,560,[[0,"You're very\nwelcome."]],84);if(!cu)say(t,'j5',250,560,[[0,'Carry\non!']],130,{c:'#ffd95e',shake:12})};
S.m=t=>{const u=t-M.study,z=1.75+.22*IO(u/3.6),[qx,qy]=quake(t,z);cam(1000+qx,500+qy,z,()=>room(t,()=>{per('sc',t,{x:1335,y:925,s:.66,f:1,near:0,far:0});capt(t,{noPear:1,far:[736,800,50],near:0});at(CX+118,CY-236,()=>D('note',-50,-60,.72),Math.sin(t*3)*.02+.05)}));
 say(t,'c6',700,930,[[0,'I should have put'],[.55,'“PERMANENTLY.”']],100)};
// ---------- yesterday / today / along the army
const trio=(t,td)=>{const w=W(t),t0=td?T_('n2')-.06:M.track,flip=td?cl((t-t0-.35)*30/9):0,sx=Math.cos(flip*Math.PI);land(td?t*260:200);if(!td){c.globalAlpha=.18;box(0,0,1920,1080,'#9fd0ff');c.globalAlpha=1}
 for(let i=0;i<13;i++)sol(-60+i*170,800,.24,w+.25,i%3,td,{sp:1});
 at(1000,120+(td?-Math.abs(Math.sin(w*6.28))*34:Math.sin(t*3)*6),()=>{c.translate(150,0);c.scale(Math.max(.06,Math.abs(sx)),1);c.translate(-150,0);D(sx>0?'b1':'b2',0,0,1.35)},td?.05*Math.cos(w*6.28):Math.sin(t*2)*.03);
 const F=td?q=>{q.bt=1;q.lid=.3;q.ms=-.7;q.b2=0}:q=>{q.bt=-1;q.lid=.1;q.es=1.12;q.py=-14;q.px=14;q.ms=1;q.mw=1.25;q.sw=1;q.mo=.25+.2*Math.sin(t*9)};
 [[330,1210,0],[760,1250,1],[1530,1230,2]].forEach(([x,y,v],i)=>sol(x,y,1.0,w,v,td,{mod:q=>{F(q);if(!td)q.hr=Math.sin(t*2.4+i)*5}}))};
S.n=t=>{const u=t-M.track;cam(960,540,1.04+.05*IO(u/2.5),()=>trio(t,0));tag(t,M.track+.05,T_('n2')-.1,'YESTERDAY','',90,90);};
S.q=t=>{cam(960+quake(t)[0]*2,540+quake(t)[1]*1.3,1.06,()=>trio(t,1));tag(t,T_('n2')-.04,M.front-.1,'TODAY','',90,90)};
S.r=t=>{const u=t-M.front,w=W(t),go=IO(u/1.95),zz=IO((u-1.55)/.9),X=mix(-1350,900,go),z=mix(1.12,1.95,zz)+.05*Math.max(0,u-2.4),v=u*190;cam(X,mix(560,335,zz)+quake(t)[1]*.8,z,()=>{at(X-960,0,()=>land(X*.8+v+4000));
  const vis=(x,m=260)=>x>X-960/z-m&&x<X+960/z+m;const sg=-330-u*190;if(vis(sg))D('sign',sg,250,1.0);
  for(let i=-42;i<7;i++){const x=i*92;if(vis(x))sol(x,742,.22,w+.25,((i%3)+3)%3,1,{sp:1})}for(let i=-26;i<4;i++){const x=i*150+40;if(i%9===-7)D('b0',x-60,120,.9);if(vis(x))sol(x,850,.36,w,(((i*2)%3)+3)%3,1,{sp:1})}
  for(let i=-18;i<2;i++){const x=i*212+20;if(vis(x)&&x<420){const zz_=i===-7,hi=i===-3;sol(x,1010,.52,w,((i%3)+3)%3,1,{mod:q=>{if(zz_)q.lid=2;if(hi){q.px=-4;q.py=4;q.ms=1;q.lid=.1}}});if(zz_)for(let j=0;j<3;j++){const a=((t*.7+j/3)%1);c.globalAlpha=1-a;words('z',x+110+a*70,560-a*150,40+a*40,1);c.globalAlpha=1}}}
  rider(t,520,1000,{walk:1})});
 const q1=T_('n3')+3.0,q2=T_('n3')+3.66;if(t>q1)words('HIM',1545,300,190,BK(t,q1,6),{c:'#ffd95e',r:-4});if(t>q2){words('ROME',1545,520,170,BK(t,q2,6),{c:'#f2ece0',r:3});const k=K(t,q2+.24,5);if(k>0)line(()=>{c.moveTo(1310,555);c.lineTo(1310+470*k,555-60*k)},28,'#c0211f')}};
// ---------- the row of shields becomes the shields on a ship
const sea=(t,y0,f=1)=>{for(let i=0;i<5;i++){const y=y0+i*46,A=8+i*3;c.fillStyle=['#3c8299','#33748c','#2b667e','#23586f','#1b4a60'][i];c.beginPath();c.moveTo(-900,y);const h=x=>y+Math.sin(x*.0105+t*(1.9-i*.25)+i*2)*A+Math.sin(x*.023-t*1.3+i)*A*.4;for(let x=-900;x<=2900;x+=30)c.lineTo(x,h(x));c.lineTo(2900,1800);c.lineTo(-900,1800);c.fill();line(()=>{for(let x=-900;x<=2900;x+=30)x<-880?c.moveTo(x,h(x)):c.lineTo(x,h(x))},3.4,'rgba(255,255,255,.38)');for(let j=0;j<9;j++){const x=((j*431+i*170-t*(40+i*30))%3600+3600)%3600-800;line(()=>{c.moveTo(x,y+26);c.quadraticCurveTo(x+30,y+18,x+62,y+26)},4,'rgba(255,236,190,.4)')}}};
const SZ=.36;
S.o=t=>{const ship=t>=M.oars,k=IO((t-M.title+.12)*30/20),w=W(t),bob=Math.abs(Math.sin(w*2*Math.PI))*46*SZ;const cx=mix(960,960-Math.max(0,t-M.title-.6)*22,k),z=mix(3.1,.97,k)+Math.max(0,t-M.title-.6)*.014;
 cam(cx,mix(668,470,k),z,()=>{if(!ship){at(0,-120,()=>land(t*300));for(let i=0;i<26;i++)sol(330+i*50,690,.2,w+.25,i%3,1,{sp:1});for(let i=2;i<11;i++)sol(356+i*97-21*SZ,668+186*SZ,SZ,w,i%3,1)}
 else{at(-420,-330,()=>D('sky',0,0,1.5));at(1240,520,()=>D('isle',0,0,1.3));for(let i=0;i<4;i++){const x=300+i*140+t*26%200,y=150+i%2*60+Math.sin(t*2+i)*10,f=Math.sin(t*8+i)*12;line(()=>{c.moveTo(x-24,y-f);c.quadraticCurveTo(x-8,y-6,x,y+4);c.quadraticCurveTo(x+8,y-6,x+24,y-f)},4.5,'#f7efe0')}c.save();c.beginPath();c.rect(-900,0,3800,640);c.restore();
  const rk=Math.sin(t*1.7)*.018*k,by=mix(-bob,Math.sin(t*1.9)*12,k);at(960,640+by,()=>{c.translate(-960,-640);
   D('ship');for(let i=0;i<12;i++){c.fillStyle='#24120a';c.beginPath();c.arc(400+i*97,806,15,0,7);c.fill()}
   const a=.42*Math.sin((t-M.oars)*2*Math.PI);for(let i=0;i<12;i++)at(400+i*97,800,()=>{c.fillStyle='#c79a5e';c.strokeStyle=INK;c.lineWidth=4;c.beginPath();c.roundRect(-8,-4,16,170,5);c.fill();c.stroke();c.beginPath();c.roundRect(-19,150,38,90,12);c.fill();c.stroke()},a+.15);
   if(t>M.title-.05){c.textAlign='center';c.textBaseline='middle';at(960,270,()=>{c.font='700 134px Talk';c.strokeStyle='#2b0d08';c.lineWidth=20;c.lineJoin='round';c.strokeText('JULIUS CAESAR',0,0);c.fillStyle='#e8b93c';c.fillText('JULIUS CAESAR',0,0);c.save();c.beginPath();c.rect(-600,-80,1200,72);c.clip();c.fillStyle='#ffe28a';c.fillText('JULIUS CAESAR',0,0);c.restore()},0,Math.max(.01,BK(t,M.title+.05,9)));const q=K(t,M.title+.6,6);c.globalAlpha=q;at(960,398,()=>{c.font='700 68px Talk';c.fillStyle='#8f1f1a';c.fillText('THE MAN WHO BROKE ROME',0,0)},0,mix(2.4,1,q));c.globalAlpha=1}
  },rk);sea(t,870);
  for(let i=0;i<12;i++){const a=((t-M.oars)*1+.25)%1;if(a<.5)puff(330+i*97,884,a/.5,.8,'#e8f6fa')}}},jolt(t,M.title+.64,.012,50,7))};
// ---------- the pirates
const PT0=T_('n4')+1.75;
S.p=t=>{const j6=T_('j6'),j7=T_('j7'),r=IO((t-M.rope+.05)*30/10),fall=B_('j7')+.35,fd=t>fall,cu=t>j6-.42&&t<j7-.1,fin=t>=j7-.1;const nq=t-(T_('n4')+2.3),nod=nq>0&&nq<1.3?Math.sin(nq*16)*11*Math.min(1,(1.3-nq)*4):0,rk=Math.sin(t*1.5)*.010;
 let cx=mix(705,960,r),cy=mix(520,570,r),z=mix(1.45+.05*(t-PT0),1.1,r);if(cu){cx=1240;cy=500;z=2.0+.08*(t-j6)}if(fin){cx=1010;cy=570;z=1.14+.03*(t-j7)}
 cam(cx,cy+jolt(t,M.rope+.15,14,60,7),z,()=>{at(0,0,()=>{D('sky',0,-60);at(300,452+Math.sin(t*1.5)*8,()=>D('isle',0,0,1.1));at(0,Math.sin(t*1.5)*10,()=>sea(t,560))});at(960,640,()=>{c.translate(-960,-640);D('deck');
  const pull=t<M.rope?0:Math.max(0,1-(t-M.rope-.15)*2.2)*BK(t,M.rope-.02,5),P1={x:745,y:1000,s:.76,sk:0,r:-pull*13};
  const J={x:1330,y:985,s:.66,f:1},fy=fd?cl(((t-fall)/.26)**2):0,sq=mix(1.9,1,BK(t,M.rope+.08,6));
  per('pm',t,{x:375,y:912,s:.62,r:-pull*8,mod:q=>{q.hr-=nod*.8;if(t<M.rope)q.sy*=1+.012*Math.sin(t*6)}});
  if(t>M.rope-.05){per('jc',t,{...J,far:fy>.5?undefined:0,near:fy>.5?undefined:0,r:jolt(t,M.rope+.1,7,20,5),mid:()=>{c.save();c.translate(476,mix(780,1044,fy)-(fd&&t<fall+.5?0:0));c.scale(mix(sq,1.16,fy),mix(1,.34,fy));c.translate(-476,-780);D('rope');c.restore()}});if(fd)puff(1330,985,(t-fall-.24)/.5,.8)}
  per('pi',t,{...P1,far:pull>.1?[860,700,20]:t>T_('p1')&&t<B_('p1')+.35?[850,600+Math.sin(t*18)*12,-40]:undefined,near:pull>.1?[800,740,30]:undefined,mod:q=>{q.hr+=nod;if(nod)q.lid=.7}});
  if(pull>.05&&t<M.rope+.5)line(()=>{c.moveTo(1010,720);c.quadraticCurveTo(1110,770+60*(1-pull),1240,790)},13,'#d1a866');
 },rk)});
 tag(t,PT0+.2,M.rope-.02,'PIRATES','ABOUT 25 YEARS EARLIER',90,850);
 say(t,'p1',560,140,[[0,"We've"],[.3,"We've\nKIDNAPPED you!"]],108,{shake:12,c:'#ffd95e'});say(t,'j6',620,190,[[0,'Yes.']],150,{hold:.25});say(t,'j7',700,140,[[0,"You're doing\nit wrong."]],104,{hold:.3})};
const SH=[[0,'a'],[M.chew,'b'],[M.write,'c'],[HO,'t'],[T_('c4')-.06,'c'],[M.drum,'d'],[M.d2,'e'],[M.d3,'f'],[M.step,'g'],[M.hand,'h'],[T_('j1')-.05,'i'],[T_('j3')-.34,'j'],[M.pear,'k'],[M.out,'l'],[M.study,'m'],[M.track,'n'],[T_('n2')-.06,'q'],[M.front,'r'],[M.feet,'o'],[PT0,'p']];
// fast moments get real motion blur
const FA=[[0,8],[T_('c1')-.14,6],[T_('s2')-.25,10],[T_('c4')+1.45,5],[M.drum,5],[M.d2,5],[M.d3,8],[M.step+.42,7],[M.lean,5],[M.hand+.98,17],[T_('j3')-.03,4],[M.halt,8],[M.title-.12,18],[M.rope-.05,10]];
const off=document.createElement('canvas');off.width=1920;off.height=1080;const oc=off.getContext('2d');
const VG=document.createElement('canvas');VG.width=1920;VG.height=1080;{const v=VG.getContext('2d'),g=v.createRadialGradient(960,520,560,960,540,1180);g.addColorStop(0,'rgba(40,18,4,0)');g.addColorStop(1,'rgba(30,12,4,.34)');v.fillStyle=g;v.fillRect(0,0,1920,1080)}
function one(t,i){T=t;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.fillStyle='#3a2415';c.fillRect(0,0,1920,1080);S[SH[i][1]](t);tag(t,M.hand+1.5,T_('j1')+1.7,'JULIUS CAESAR','ROMAN GENERAL',70,70)}
function frame(t){let i=0;while(i<SH.length-1&&t>=SH[i+1][0]-1e-4)i++;const f=FA.some(([a,n])=>t>a&&t<a+n/30);if(!f){c=main;one(t,i)}else{const N=6;main.setTransform(1,0,0,1,0,0);for(let j=0;j<N;j++){c=oc;one(cl(t+(j/N-.5)*.7/30,SH[i][0],TL.dur),i);main.globalAlpha=1/(j+1);main.drawImage(off,0,0)}main.globalAlpha=1;c=main}main.setTransform(1,0,0,1,0,0);main.drawImage(VG,0,0)}
