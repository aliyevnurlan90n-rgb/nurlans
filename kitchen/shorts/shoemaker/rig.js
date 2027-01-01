// Simple block people: ball head, two dots, plain block body, foot strip, thin line arms without hands. Only the leads get a detailed grumpy face.
// Root of a person = point on the ground between the feet. y goes up as negative numbers. About 610 units tall.
const cv=document.getElementById('c');let c=cv.getContext('2d');const INK='#1b1412';
const cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,mix=(a,b,k)=>a+(b-a)*k,sm=u=>(u=cl(u),u*u*(3-2*u)),sg=x=>x<0?-1:1;
const EZ={s:sm,o:u=>1-(1-u)**3,i:u=>u*u*u,b:u=>{const v=u-1;return 1+2.5*v*v*v+1.5*v*v},l:u=>u,e:u=>1-Math.exp(-5*u)*Math.cos(u*11)};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),hx=(h,k)=>{const q=rgb(h).map(v=>Math.round(k<0?v*(1+k):v+(255-v)*k));return '#'+q.map(v=>v.toString(16).padStart(2,'0')).join('')};
const hash=s=>{let h=7;for(const q of s)h=(h*31+q.charCodeAt(0))%9973;return h};
// keyframes: TR(t,[[time,{..}],[time,{..},duration,ease]..]). Numbers and arrays of numbers glide, words switch early in the move.
const lp=(a,b,k)=>Array.isArray(b)&&Array.isArray(a)?b.map((v,i)=>lp(a[i],v,k)):typeof a==='number'&&typeof b==='number'?mix(a,b,k):k>.3?b:a;
const TR=(t,L)=>{const q={...L[0][1]};for(let i=1;i<L.length;i++){const [a,v,d=.25,e='s']=L[i];if(t<a)break;const u=cl((t-a)/d),k=u>=1&&e!=='e'?1:EZ[e](u);for(const p in v)q[p]=p in q?lp(q[p],v[p],k):v[p]}return q};
const at=(x,y,f,r=0,sx=1,sy=sx)=>{c.save();c.translate(x,y);if(r)c.rotate(r);if(sx!==1||sy!==1)c.scale(sx,sy);f();c.restore()};
const P2=s=>typeof s==='string'?new Path2D(s):s;
// filled shape with outline and one clean shadow on the right (light comes from the upper left)
const S=(p,col,lw=7,o={})=>{p=P2(p);c.fillStyle=col;c.fill(p);if(o.in||o.sh){c.save();c.clip(p);if(o.sh){const [x,y,rx,ry,a=.17]=o.sh;const q=new Path2D();q.rect(-2000,-2000,4000,4000);q.ellipse(x,y,rx,ry,0,0,7);c.fillStyle=`rgba(40,14,30,${a})`;c.fill(q,'evenodd')}if(o.in)o.in();c.restore()}if(lw){c.strokeStyle=INK;c.lineWidth=lw;c.lineJoin=c.lineCap='round';c.stroke(p)}};
const Ln=(p,w,col=INK)=>{c.strokeStyle=col;c.lineWidth=w;c.lineJoin=c.lineCap='round';c.stroke(P2(p))};
const El=(x,y,rx,ry=rx,r=0)=>{const p=new Path2D();p.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),r,0,7);return p};
const RR=(x,y,w,h,r=8)=>{const p=new Path2D();p.roundRect(x,y,w,h,r);return p};
const mir=(pts,f)=>f(pts);

// ---------- expressions: u upper lid (0 open,1 shut) l lower lid, br brow lift, ba brow angle (+ angry), b2 one brow up, sm smile, mw mouth width, mo mouth open, es eye size, ps pupil size
const E0={u:.16,l:0,br:0,ba:0,b2:0,sm:.1,mw:1,mo:0,es:1,ps:1,ch:0,sw:0,tw:0};
const EX={neutral:{},confident:{u:.34,l:.12,br:5,ba:.25,b2:7,sm:.75,mw:1.15},suspicious:{u:.5,l:.34,br:-4,ba:.55,b2:16,sm:-.25,mw:.75,tw:.5},confused:{u:.05,l:0,br:8,ba:-.35,b2:20,sm:-.35,mw:.7,tw:-.7},shocked:{u:-.1,br:24,ba:-.3,sm:-.3,mw:.8,mo:.75,es:1.18,ps:.55},angry:{u:.22,l:.16,br:-10,ba:1.25,sm:-.85,mw:1.1,ps:.85},nervous:{u:0,l:.1,br:10,ba:-.9,sm:-.35,mw:1.2,ps:.7,tw:.35},embarrassed:{u:.3,l:.2,br:8,ba:-.75,sm:.35,mw:1.25,ch:1,tw:.5},relieved:{u:1,l:.1,br:12,ba:-.55,sm:.95,mw:1.2},deadpan:{u:.46,l:0,br:-3,ba:0,sm:-.06,mw:.9},
 furious:{u:.06,l:.2,br:-14,ba:1.6,sm:-1,mw:1.3,es:1.06,ps:.62},sincere:{u:-.02,l:0,br:12,ba:-.25,sm:.5,mw:.95,es:1.06},proud:{u:.12,l:.2,br:13,ba:-.1,sm:1,mw:1.2},tired:{u:.52,l:.1,br:2,ba:-.45,sm:-.3,mw:.95},sly:{u:.42,l:.24,br:0,ba:.3,b2:15,sm:.8,mw:.95,tw:.7},shut:{u:1,br:-2,ba:.1,sm:-.5,mw:1},despair:{u:.95,br:8,ba:-1,sm:-.9,mw:1.1},blank:{u:.08,br:6,sm:0,mw:.7}};
const ex=n=>({...E0,...EX[n]});
const face=(t,L)=>{let q=ex(L[0][1]);for(let i=1;i<L.length;i++){const [a,n,d=.18]=L[i];if(t<a)break;const k=EZ.b(cl((t-a)/d)),z=ex(n);for(const p in z)q[p]=mix(q[p],z[p],k)}return q};
// ---------- mouth shapes for speech
const VI={'.':{o:0,w:1,r:0,t:0,g:0},M:{o:-.1,w:.86,r:0,t:0,g:0},F:{o:.2,w:.8,r:0,t:2,g:0},A:{o:1,w:1,r:.25,t:.55,g:.7},E:{o:.48,w:1.22,r:0,t:1,g:.3},O:{o:.8,w:.62,r:1,t:0,g:.2},U:{o:.38,w:.42,r:1,t:0,g:0},S:{o:.24,w:1.05,r:0,t:3,g:0},L:{o:.5,w:.92,r:.1,t:.7,g:1}};
let SAY=[];// [line id, start]
const talk=(who,t)=>{for(const [i,a] of SAY){const l=LN[i];if(l.w!==who||t<a-.06||t>a+l.d+.12)continue;const u=t-a+.03;let k=0;while(k+1<l.m.length&&l.m[k+1][0]<=u)k++;const A=VI[l.m[k][1]],B=l.m[k+1]?VI[l.m[k+1][1]]:VI['.'],e=l.m[k+1]?l.m[k+1][0]:u+1,z=sm((u-(e-.055))/.055),q={};for(const p in A)q[p]=p==='t'?(z>.5?B.t:A.t):mix(A[p],B[p],z);q.on=1;q.loud=/[A-Z]{4}/.test(l.x)?1.3:1;return q}return null};
const said=(i,w=0)=>{const a=SAY.find(q=>q[0]===i)[1];return a+(LN[i].wd[w]||0)};

// ---------- people. b half body width, W/H head, lead 1 = detailed face, everybody else = two dots
const mk=o=>({leg:110,len:220,arm:[98,96],chin:4,b:88,...o,sh:o.b||88,wa:o.b||88,he:o.b||88});
const WIL={lead:1,sk:'#edc3a0',W:116,J:96,H:250,hair:'bald',hc:'#b5b0a8',nose:1.15,must:'droop',mc:'#c9c4bb',bc:'#8d887f',old:1,len:216,b:84};
const CH={wil:mk({...WIL,v:'WI',body:'apron'}),cap:mk({...WIL,v:'WI',hat:'pick',hs:1.1,body:'officer',len:232}),
 po:mk({lead:1,v:'PO',sk:'#eab18f',W:134,J:132,H:258,hair:'brush',hc:'#4b2c20',nose:1,must:'walrus',mc:'#4b2c20',bc:'#2a1713',thick:1,leg:120,len:250,b:124,body:'police'}),
 so:mk({cut:'curl',v:'SO',sk:'#fbe0c8',W:130,H:250,hair:'sides',hc:'#c27a3c',hat:'krat',hs:1.1,hy:-8,leg:108,len:210,b:84,body:'soldier'}),
 fat:mk({cut:'bowl',sk:'#f6cdb0',W:156,H:262,hair:'sides',hc:'#5a3520',hat:'krat',hs:1,leg:104,len:232,b:138,body:'soldier'}),
 thin:mk({cut:'slick',sk:'#f8dcc0',W:104,H:262,hair:'sides',hc:'#2c2120',hat:'krat',hs:1,leg:170,len:236,b:58,body:'soldier'}),
 sho:mk({cut:'mop',sk:'#efc39c',W:122,H:218,hair:'sides',hc:'#6b3c1e',hat:'krat',hs:1.16,leg:76,len:150,b:80,body:'soldier'}),
 mus:mk({sk:'#f0c29f',W:126,H:248,hair:'sides',hc:'#2a1a14',must:'handle',mc:'#2a1a14',hat:'krat',hs:1,leg:120,len:226,b:92,body:'soldier'}),
 may:mk({v:'MY',sk:'#f9d2b8',W:138,H:252,hair:'wave',hc:'#8a5427',leg:112,len:226,b:112,body:'mayor'}),
 tre:mk({v:'TR',sk:'#f9e0c8',W:108,H:256,hair:'part',hc:'#55453a',gl:1,leg:120,len:214,b:66,body:'clerk'}),
 off:mk({sk:'#f6d0b0',W:122,H:248,hair:'sides',hc:'#c79a4e',must:'handle',mc:'#c79a4e',hat:'pick',hs:1,leg:130,len:236,b:90,body:'officer'}),
 gen:mk({sk:'#f8d6b8',W:118,H:246,hair:'sides',hc:'#40291c',must:'handle',mc:'#40291c',hat:'top',hs:1,leg:124,len:228,b:86,body:'coat',cc:'#6a5b78'}),
 lad:mk({sk:'#fbe0ca',W:118,H:240,hair:'bun',hc:'#9a5429',lash:1,hat:'lady',hs:1,leg:116,len:210,b:72,body:'dress',cc:'#a04f5f'}),
 old:mk({sk:'#f4cfb2',W:124,H:244,hair:'sides',hc:'#8c8279',must:'walrus',mc:'#9a9087',hat:'bowl',hs:1,leg:106,len:212,b:100,body:'coat',cc:'#83714c'})};
const ik=(x,y,tx,ty,a,b,d)=>{let dx=tx-x,dy=ty-y,D=Math.hypot(dx,dy)||1;const m=a+b-2;if(D>m){tx=x+dx/D*m;ty=y+dy/D*m;dx=tx-x;dy=ty-y;D=m}const q=cl((a*a+D*D-b*b)/(2*a*D),-1,1),g=Math.atan2(dy,dx)+d*Math.acos(q);return {ex:x+Math.cos(g)*a,ey:y+Math.sin(g)*a,x:tx,y:ty,r:Math.atan2(ty-(y+Math.sin(g)*a),tx-(x+Math.cos(g)*a))}};
const btn=(x,y,r=8,col='#eebf45')=>S(El(x,y,r),col,3.5);
// ball head; leads have a jaw
const headPath=(g,jy,yw)=>{const {W,H}=g,J=g.J||0;return J?new Path2D(`M0,${-H} C${W*.66},${-H} ${W},${-H*.82} ${W},${-H*.5} C${W},${-H*.2} ${J*.94},${jy} ${J*.42},${jy} L${-J*.42},${jy} C${-J*.94},${jy} ${-W},${-H*.2} ${-W},${-H*.5} C${-W},${-H*.82} ${-W*.66},${-H} 0,${-H}Z`):new Path2D(`M0,${-H} C${W*.58},${-H} ${W},${-H*.79} ${W},${-H*.49} C${W},${-H*.18} ${W*.58},${jy} 0,${jy} C${-W*.58},${jy} ${-W},${-H*.18} ${-W},${-H*.49} C${-W},${-H*.79} ${-W*.58},${-H} 0,${-H}Z`)};
// hats sit on the skull; yw slides badge, visor and brim round with the head
const HAT={
 krat:(g,yw,fx)=>{const {W,H}=g,y=-H*.785;S(`M${-W-4},${y-30} C${-W-34},${y-80} ${-W*.7},${y-116} 0,${y-119} C${W*.75},${y-116} ${W+34},${y-80} ${W+4},${y-30}Z`,'#3c5c8f',7,{sh:[-26,y-90,W*1.05,90]});S(`M${-W-5},${y+8} C${-W*.5},${y+22} ${W*.5},${y+22} ${W+5},${y+8} L${W+4},${y-36} C${W*.5},${y-22} ${-W*.5},${y-22} ${-W-4},${y-36}Z`,'#c23a34',7,{sh:[-26,y,W*1.08,60]});S(El(fx*1.25,y-62,13),'#f4efe0',5);S(El(fx*1.25,y-62,5),INK,0);S(El(fx*1.25,y-8,11),'#eebf45',5)},
 pick:(g,yw,fx)=>{const {W,H}=g,y=-H*.71,X=fx*.5;S(`M${X-9},${y-136} L${X},${y-222} L${X+9},${y-136}Z`,'#eebf45',6);S(El(X,y-222,7),'#fff0b8',4.5);S(`M${X-34},${y-120} Q${X},${y-164} ${X+34},${y-120}Z`,'#eebf45',6);
  S(`M${-W-10},${y+4} C${-W-16},${y-92} ${-W*.6},${y-132} 0,${y-134} C${W*.6},${y-132} ${W+16},${y-92} ${W+10},${y+4} C${W*.5},${y+22} ${-W*.5},${y+22} ${-W-10},${y+4}Z`,'#2b2d35',7,{sh:[-30,y-50,W*1.04,98,.35],in:()=>{c.fillStyle='rgba(255,255,255,.1)';c.fill(new Path2D(`M${-W*.78},${y-28} C${-W*.74},${y-84} ${-W*.5},${y-108} ${-W*.2},${y-114} C${-W*.44},${y-88} ${-W*.56},${y-62} ${-W*.6},${y-26}Z`))}});
  const l=-W-10+Math.max(0,yw)*26,r=W+10+Math.min(0,yw)*26;S(`M${l-(yw<0?-yw*40:0)},${y+6+(yw<0?6:0)} C${-W*.5+fx*.4},${y+30} ${W*.5+fx*.4},${y+30} ${r+(yw>0?yw*40:0)},${y+6+(yw>0?6:0)} C${W*.66},${y-10} ${-W*.66},${y-10} ${l-(yw<0?-yw*40:0)},${y+6+(yw<0?6:0)}Z`,'#2b2d35',7);Ln(`M${l+10},${y+10} C${-W*.5+fx*.4},${y+24} ${W*.5+fx*.4},${y+24} ${r-10},${y+10}`,5,'#eebf45');
  const q=fx*1.1;let z='';for(let i=0;i<16;i++){const a=i/16*6.2832-1.5708,R=i%2?24:i%4?36:46;z+=(i?'L':'M')+(q+Math.cos(a)*R)+','+(y-58+Math.sin(a)*R)}S(z+'Z','#eebf45',5);S(El(q,y-58,15),'#f6f1e4',4.5);S(El(q,y-58,6),'#c23a34',4)},
 top:(g,yw,fx)=>{const {W,H}=g,y=-H*.7;S(`M${-W*.8},${y} L${-W*.88},${y-186} Q0,${y-204} ${W*.88},${y-186} L${W*.8},${y}Z`,'#33303a',7,{sh:[-34,y-90,W*.9,190,.3],in:()=>{c.fillStyle='#8c3a3f';c.fillRect(-W,y-44,W*2,40)}});S(`M${-W-34},${y-8} Q0,${y+26} ${W+34},${y-8} Q${W+30},${y+16} ${W*.7},${y+20} Q0,${y+38} ${-W*.7},${y+20} Q${-W-30},${y+16} ${-W-34},${y-8}Z`,'#33303a',7)},
 bowl:(g,yw,fx)=>{const {W,H}=g,y=-H*.7;S(`M${-W*.92},${y+4} C${-W},${y-130} ${W},${y-130} ${W*.92},${y+4}Z`,'#5b4630',7,{sh:[-30,y-20,W,100,.25],in:()=>{c.fillStyle='#3b2c1d';c.fillRect(-W,y-34,W*2,30)}});S(`M${-W-30},${y-12} Q0,${y+24} ${W+30},${y-12} Q${W+26},${y+14} ${W*.6},${y+18} Q0,${y+34} ${-W*.6},${y+18} Q${-W-26},${y+14} ${-W-30},${y-12}Z`,'#5b4630',7)},
 lady:(g,yw,fx)=>{const {W,H}=g,y=-H*.74;S(`M${-W*.8},${y} C${-W*.8},${y-90} ${W*.8},${y-90} ${W*.8},${y}Z`,'#d9b56c',7,{in:()=>{c.fillStyle='#7e3f4c';c.fillRect(-W,y-30,W*2,34)}});S(`M${-W-56},${y+2} Q0,${y-26} ${W+56},${y+2} Q0,${y+52} ${-W-56},${y+2}Z`,'#e6c37c',7,{sh:[-30,y-10,W*1.3,40]});for(const [a,b,q] of [[-44,-36,'#c9535a'],[-14,-46,'#f0e6d2'],[12,-34,'#c9535a']])S(El(a+fx,y+b,19),q,5)}};

// ---------- hair: one soft mass, ink only on the outside, a ragged edge of strands on the skin, fine strokes inside
// a0..a1 = degrees round the skull (0 top, minus = back, plus = front), v = volume, e = hairline points [x toward the front / W, y / H]
const rnd=s=>{let x=hash(s)+1;return()=>(x=(x*16807)%2147483647)/2147483647};
const pl=(P,t)=>{const k=t*(P.length-1),i=Math.min(P.length-2,Math.floor(k)),f=k-i,g=q=>{const p0=P[Math.max(0,i-1)][q],p1=P[i][q],p2=P[i+1][q],p3=P[Math.min(P.length-1,i+2)][q];return .5*(2*p1+(p2-p0)*f+(2*p0-5*p1+4*p2-p3)*f*f+(3*p1-p0-3*p2+p3)*f*f*f)};return [g(0),g(1)]};
const mane=(g,d,o)=>{const {W,H}=g,R=rnd(o.id||'h'),N=o.n||34,col=o.c||g.hc,out=[],inn=[],dk=hx(col,-.42),lt=hx(col,.28);
 for(let i=0;i<=N;i++){const t=i/N,a=mix(o.a0,o.a1,t)*Math.PI/180,bp=o.curl?Math.abs(Math.sin(t*o.curl*Math.PI))*12:(o.ruff||2.5)*(R()**2)*1.5,v=(typeof o.v==='function'?o.v(t):o.v)*Math.sin(Math.min(1,Math.min(t,1-t)*6)*1.57)+bp;
  out.push([d*Math.sin(a)*(W+v),-H*.49-Math.cos(a)*(H*.5+v)]);const q=pl(o.e,t);inn.push([d*q[0]*W,q[1]*H])}
 const L=A=>A.map(p=>p.map(v=>v.toFixed(1)).join()).join('L');
 S(`M${L(out)}L${L(inn.slice().reverse())}Z`,col,0);
 // strands over the skin: each one leans the way the hair is combed
 const ln=o.len||20,sl=(o.lean||0)*d;c.fillStyle=col;for(let i=0;i<=N*2;i++){const t=cl(.05+.95*i/(N*2)+(R()-.5)*.02),p=pl(o.e,t),a=mix(o.a0,o.a1,t)*Math.PI/180,ox=d*Math.sin(a)*W,oy=-H*.49-Math.cos(a)*H*.5,x=d*p[0]*W,y=p[1]*H;let ux=x-ox+sl*40,uy=y-oy;const D=Math.hypot(ux,uy)||1;ux/=D;uy/=D;const l=ln*(.35+R()*.9),w=5+R()*4;c.beginPath();c.moveTo(x-uy*w-ux*8,y+ux*w-uy*8);c.quadraticCurveTo(x+ux*l*.5+sl*3,y+uy*l*.5,x+ux*l+sl*7,y+uy*l);c.quadraticCurveTo(x+ux*l*.4,y+uy*l*.4,x+uy*w-ux*8,y-ux*w-uy*8);c.fill()}
 // combed strokes
 for(let i=0;i<(o.st||26);i++){const t=(i+.5)/(o.st||26)+(R()-.5)*.03,a=mix(o.a0,o.a1,cl(t))*Math.PI/180,p=pl(o.e,cl(t)),u0=.06+R()*.3,u1=.7+R()*.38,X0=d*Math.sin(a)*(W+2),Y0=-H*.49-Math.cos(a)*(H*.5+2),X1=d*p[0]*W,Y1=p[1]*H,x0=mix(X0,X1,u0),y0=mix(Y0,Y1,u0),x1=mix(X0,X1,u1),y1=mix(Y0,Y1,u1);c.globalAlpha=i%3?.55:.5;Ln(`M${x0},${y0} Q${(x0+x1)/2+d*(o.bend??10)},${(y0+y1)/2-4} ${x1},${y1}`,i%3?2.4:3,i%3?dk:lt);c.globalAlpha=1}
 if(o.ink!==0)Ln(`M${L(out)}`,o.ink||4.8)};
const loose=(d,L,col,w=3.2)=>{for(const p of L)Ln(`M${d*p[0]},${p[1]} Q${d*p[2]},${p[3]} ${d*p[4]},${p[5]}`,w,col)};
const BK=(x=-.72,y0=-.74,y1=-.2)=>[[-.86,y1],[x-.04,y1-.08],[x+.05,(y0+y1)/2+.04],[x,(y0+y1)/2-.08],[x+.06,y0+.04],[x-.06,y0]];// patch behind the temple
const HAIR={
 // Wilhelm: bald on top, a rough grey patch at the back, a few hairs combed over and fooling nobody
 bald:(g,d)=>{mane(g,d,{id:'w',a0:-128,a1:-54,v:5,ruff:5,e:BK(-.62,-.82,-.2),len:20,st:20,n:22,bend:-6});if(!g.hat)loose(d,[[-88,-206,-20,-262,58,-238],[-92,-194,-20,-250,66,-226],[-84,-216,-24,-272,40,-250]],hx(g.hc,-.28),2.8)},
 // short back and sides under a cap, each soldier different
 sides:(g,d)=>{const k=g.cut||'short';
  if(k==='curl')mane(g,d,{id:'c',a0:-132,a1:-42,v:13,curl:6,e:[[-.84,-.16],[-.66,-.26],[-.6,-.4],[-.5,-.52],[-.42,-.64],[-.3,-.72]],len:15,st:16,bend:14});
  else if(k==='bowl')mane(g,d,{id:'b',a0:-116,a1:58,v:7,e:[[-.9,-.3],[-.62,-.34],[-.5,-.5],[-.1,-.64],[.4,-.64],[.86,-.66]],len:24,st:30,bend:3});
  else if(k==='slick')mane(g,d,{id:'s',a0:-122,a1:-40,v:3,ruff:1,e:[[-.88,-.24],[-.7,-.3],[-.5,-.44],[-.56,-.56],[-.34,-.7],[-.2,-.78]],len:12,st:16,bend:-10});
  else if(k==='mop')mane(g,d,{id:'m',a0:-122,a1:66,v:11,ruff:6,e:[[-.96,-.24],[-.66,-.28],[-.46,-.46],[-.1,-.56],[.36,-.58],[.84,-.6]],len:34,st:30,lean:.5});
  else mane(g,d,{id:'z'+g.W,a0:-124,a1:-48,v:5,ruff:3,e:[[-.84,-.2],[-.52,-.24],[-.5,-.4],[-.62,-.5],[-.46,-.66],[-.4,-.74]],len:13,st:18})},
 // mayor: parted on the side and combed over with a lot of pomade
 wave:(g,d)=>{const {W,H}=g;mane(g,d,{id:'y1',a0:-124,a1:-22,v:8,ruff:1,e:[[-.92,-.22],[-.56,-.26],[-.58,-.46],[-.52,-.66],[-.4,-.8],[-.34,-.94]],len:16,st:18,bend:-8});mane(g,d,{id:'y2',a0:-26,a1:60,v:t=>10+14*Math.sin(cl(t*1.1)*3.14),ruff:1,e:[[-.36,-.9],[-.22,-.78],[.1,-.72],[.48,-.74],[.8,-.76]],len:14,st:22,lean:.35,bend:14})},
 // treasurer: thin hair, parted in the middle
 part:(g,d)=>{mane(g,d,{id:'t',a0:-122,a1:68,v:6,e:[[-.94,-.24],[-.66,-.3],[-.6,-.5],[-.3,-.72],[.08,-.9],[.44,-.74],[.9,-.58]],len:18,st:30,bend:0});Ln(`M${d*g.W*.08},${-g.H*.9} L${d*g.W*.04},${-g.H-4}`,4,hx(g.hc,-.5))},
 // police officer: brush cut, every hair stands up
 brush:(g,d)=>{const {W,H}=g;mane(g,d,{id:'p',a0:-124,a1:62,v:10,ruff:7,e:[[-.9,-.22],[-.56,-.26],[-.6,-.5],[-.5,-.74],[0,-.8],[.5,-.79],[.86,-.72]],len:13,st:40,n:46,bend:0})},
 // lady: hair put up, a few curls let go
 bun:(g,d)=>{const {W,H}=g;at(-d*W*.72,-H*.98,()=>{S(El(0,0,46,42),g.hc,5.5);for(let i=0;i<4;i++){c.globalAlpha=.6;Ln(`M${-34+i*7},${10-i*9} Q0,${-34+i*9} ${34-i*5},${6-i*4}`,2.6,hx(g.hc,i%2?.28:-.42));c.globalAlpha=1}});mane(g,d,{id:'l',a0:-126,a1:64,v:12,ruff:4,e:[[-.94,-.2],[-.66,-.26],[-.58,-.44],[-.3,-.6],[.2,-.68],[.56,-.66],[.88,-.58]],len:20,st:34,lean:-.5,bend:-16});loose(d,[[-W*.66,-H*.28,-W*.86,-H*.16,-W*.6,-H*.1],[-W*.72,-H*.3,-W*.98,-H*.14,-W*.76,-H*.06]],g.hc,5)}};
const MUST={droop:(y,w,c1)=>`M0,-9 C-16,-20 -42,-16 -56,4 C-68,22 -70,46 -82,62 C-62,64 -46,46 -34,32 C-22,24 -8,22 0,18 C8,22 22,24 34,32 C46,46 62,64 82,62 C70,46 68,22 56,4 C42,-16 16,-20 0,-9Z`,walrus:()=>`M0,-14 C-30,-26 -74,-14 -84,18 C-90,40 -78,52 -66,50 C-50,42 -34,42 0,40 C34,42 50,42 66,50 C78,52 90,40 84,18 C74,-14 30,-26 0,-14Z`,handle:()=>`M0,-8 C-18,-18 -42,-12 -56,2 C-70,14 -86,8 -84,-14 C-104,10 -88,34 -60,28 C-36,24 -18,18 0,12 C18,18 36,24 60,28 C88,34 104,10 84,-14 C86,8 70,14 56,2 C42,-12 18,-18 0,-8Z`};

const head=(g,n,t,q,f,tk)=>{const {W,H,sk}=g,yw=cl(q.yaw,-1,1),d=yw<0?-1:1,fx=d*Math.pow(Math.abs(yw),.55)*W*(g.lead?.37:.44),hp=q.hp||0,ey=-H*(g.lead?.5:.43)+hp*16+(g.hat?6:0),op=Math.max(0,tk?tk.o*(tk.loud||1):f.mo),jy=(g.chin||4)+op*(g.lead?10:5),dk=hx(sk,-.26),L=g.lead;
  S(headPath(g,jy,yw),sk,6.5,{in:()=>{const r=c.createLinearGradient(-d*W,0,-d*W*.35,0);r.addColorStop(0,'rgba(120,50,30,.2)');r.addColorStop(1,'rgba(120,50,30,0)');c.fillStyle=r;c.fillRect(-300,-400,600,500);const r2=c.createLinearGradient(0,jy,0,jy-50);r2.addColorStop(0,'rgba(120,50,30,.2)');r2.addColorStop(1,'rgba(120,50,30,0)');c.fillStyle=r2;c.fillRect(-300,-400,600,500)}});
 if(f.ch>.05){c.globalAlpha=.4*f.ch;c.fillStyle='#e0523f';for(const s of [-1,1])c.fill(El(fx+s*W*.42,ey+H*.15,22,13));c.globalAlpha=1}
 HAIR[g.hair](g,d);
 if(L)at(-d*(W-16),-H*.36-hp*5,()=>{S(El(0,0,25,33,-d*.12),sk,6);S(El(-d*2,2,11,17,-d*.12),hx(sk,-.13),0)});
 const bl=q.nb?0:(()=>{const h=hash(n),per=3.1+h%17/10,z=(t+h%31/9)%per;return z<.12?1:0})(),u=Math.max(f.u,bl),gx=q.gx,gy=q.gy;
 if(L){// white eyes cut by a flat heavy lid, big nose
  const e=W*.37,rx0=W*.27,ry=W*.27*f.es;
  for(const s of [-1,1]){const far=s*d>0?Math.abs(yw):0,x=fx+s*e*(1-.12*far),rx=rx0*(1-.22*far)*f.es,uu=cl(Math.max(u,f.es>1.1?.02:.14)),ty=ey-ry+2*ry*uu,sl=s*f.ba*9*(uu<.9?1:0),by=f.l>.06?ey+ry-2*ry*f.l*.4:ey+ry+12;
   if(uu>.9){Ln(`M${x-rx},${ey+ry*.3} Q${x},${ey+ry*.62} ${x+rx},${ey+ry*.3}`,6)}
   else{const p=El(x,ey,rx,ry),cut=new Path2D(`M${x-90},${ty-sl*2} L${x+90},${ty+sl*-2*-1} L${x+90},${by} L${x-90},${by}Z`);const yl=X=>ty-sl*(X-x)/rx*1;const q2=new Path2D(`M${x-90},${yl(x-90)} L${x+90},${yl(x+90)} L${x+90},${by} L${x-90},${by}Z`);c.save();c.clip(q2);S(p,'#fffefa',0);c.save();c.clip(p);const r=W*.088*(.6+.4*f.ps);S(El(x+gx*rx*.5,cl(ey+gy*ry*.5+2,ty+r*.55,by-r*.5),r),INK,0);c.restore();Ln(p,6);c.restore();
    c.save();c.clip(El(x,ey,rx+5,ry+5));Ln(`M${x-rx-9},${yl(x-rx-9)} L${x+rx+9},${yl(x+rx+9)}`,7);if(f.l>.06)Ln(`M${x-rx-9},${by} L${x+rx+9},${by}`,5);c.restore()}
   if(g.old)Ln(`M${x-rx*.7},${ey+ry+10} Q${x},${ey+ry+17} ${x+rx*.6},${ey+ry+9}`,3.5,dk);
   const w=W*.27*(1-.2*far),y=ey-ry-12-f.br*.8-(s*d<0?f.b2*.8:0);Ln(`M${x-w},${y-(-s*f.ba*11)*-1*-1} L${x+w},${y-s*f.ba*11*1}`.replace(/M([-\d.e]+),([-\d.e]+) L([-\d.e]+),([-\d.e]+)/,(m,a,b1,c1,d1)=>`M${a},${y+s*f.ba*11} L${c1},${y-s*f.ba*11}`),g.thick?17:9,g.bc)}
  const k=g.nose,X=fx+d*2,ny=ey+4,tx=X+d*30*k;S(`M${X-d*6},${ny} C${X+d*6},${ny+18*k} ${tx-d*4},${ny+26*k} ${tx},${ny+46*k} C${tx+d*3},${ny+62*k} ${tx-d*14},${ny+66*k} ${tx-d*24},${ny+60*k} C${tx-d*42},${ny+66*k} ${tx-d*48},${ny+44*k} ${tx-d*36},${ny+40*k}Z`,hx(sk,-.05),0);Ln(`M${X+d*3},${ny+4} C${X+d*8},${ny+20*k} ${tx-d*3},${ny+26*k} ${tx},${ny+46*k} C${tx+d*3},${ny+62*k} ${tx-d*14},${ny+66*k} ${tx-d*24},${ny+60*k} M${tx-d*36},${ny+38*k} C${tx-d*50},${ny+44*k} ${tx-d*44},${ny+66*k} ${tx-d*24},${ny+60*k}`,5)}
 else{const e=W*.29,wh=cl((f.es-1.07)/.09);
  for(const s of [-1,1]){const far=s*d>0?Math.abs(yw):0,x=fx+s*e*(1-.16*far),x1=x+gx*7,y1=ey+gy*6;
   if(wh>.05){const r=27*wh;S(El(x,ey,r,r*1.05),'#fffefa',5);S(El(x+gx*6,ey+gy*6,7.5),INK,0)}
   else if(u>.85)Ln(`M${x-15},${ey} Q${x},${ey+8} ${x+15},${ey}`,6);
   else{c.save();const cut=u>.3?(u-.3)*18:-20;c.beginPath();c.rect(x1-40,y1-(u>.3?9-cut:40),80,80);c.clip();S(El(x1,y1,10.5,13),INK,0);c.restore();if(u>.3)Ln(`M${x1-17},${y1-9+cut} L${x1+17},${y1-9+cut}`,5.5)}
   if(g.lash)Ln(`M${x1+s*9},${y1-9} l${s*11},-8 M${x1+s*11},${y1-2} l${s*12},-3`,4);
   const a=cl(Math.max(Math.abs(f.ba)*1.6,f.br/11,f.b2/12)-.25);if(a>.05){const w=19*a,y=ey-25-wh*14-f.br*.7-(s*d<0?f.b2*.7:0)+(f.ba>.8?8:0),z=s*f.ba*10;Ln(`M${x-w},${y+z} L${x+w},${y-z}`,6.5)}
   if(g.gl)Ln(El(x,ey,29,30),4.5,'#7a5c24')}
  if(g.gl)Ln(`M${fx-e*.1-5},${ey-4} L${fx-e*.1+9},${ey-4}`,4.5,'#7a5c24')}
 // small mouth, pushed to the front
 {const v=tk||{o:f.mo,w:1,r:f.mo>.5?.6:0,t:0,g:.2,loud:1},my=L?ey+H*.335+(g.must?10:0):ey+H*.19,X=fx+d*(L?8:5),w=W*(L?.2:.155)*f.mw*(tk?mix(1,v.w,.6):1),o=Math.max(0,v.o)*(tk?v.loud:1)*(L?27:23)*(tk&&v.loud>1?1.25:1),tw=f.tw*5;
  if(o<3)Ln(`M${X-w},${my+tw-f.sm*5} Q${X},${my+f.sm*(tk?7:12)} ${X+w},${my-tw-f.sm*5}`,5.5);
  else{const p=new Path2D(`M${X-w},${my-2} Q${X},${my-o*mix(.3,1,v.r)} ${X+w},${my-2} C${X+w},${my+o*1.5} ${X-w},${my+o*1.5} ${X-w},${my-2}Z`);S(p,'#7a1f24',0);if(v.loud>1||v.t>.9){c.save();c.clip(p);c.fillStyle='#fff';c.fillRect(X-w,my-o,w*2,o*1.15);c.restore()}Ln(p,5)}
  if(g.must){const sc=W/116*(L?.84:.62);at(fx+d*(L?11:7),L?ey+62*g.nose+18-op*3:ey+H*.125-op*2,()=>S(MUST[g.must](),g.mc,5.5/sc,{in:()=>{const R=rnd('mu');for(const z of [-1,1])for(let i=0;i<9;i++){const x=6+i*8.5,y=-12+i*i*.25+R()*6;c.globalAlpha=.55;Ln(`M${z*x},${y} q${z*9},${12+R()*6} ${z*(12+i*1.2)},${26+i*3}`,2.4,hx(g.mc,i%3?-.4:.35));c.globalAlpha=1}}}),d*.03,sc,sc*(1-.15*Math.max(0,f.sm)))}}
 if(g.hat&&!q.nohat)at(0,g.hy||0,()=>HAT[g.hat]({...g,W:W*1.01},yw,d*Math.abs(yw)*W*.34),0,g.hs,1)};
// ---------- block bodies: y from -T (shoulders) to 0 (ground)
const block=(g,T,lo=1,fl=0)=>{const b=g.b,w=b*(.93+.07*(1-lo))+fl;return `M${-b*.9},${-T} L${b*.9},${-T} C${b*.95},${-T*.6} ${b},${-T*.3} ${w*1.06},${-T*(1-lo)} L${-w*1.06},${-T*(1-lo)} C${-b},${-T*.3} ${-b*.95},${-T*.6} ${-b*.9},${-T}Z`};
const soft=(g,T,d)=>{const b=g.b,r=c.createLinearGradient(-d*b*1.05,0,-d*b*.25,0);r.addColorStop(0,'rgba(20,8,20,.34)');r.addColorStop(1,'rgba(20,8,20,0)');c.fillStyle=r;c.fillRect(-300,-T-20,600,T+40)};
const band=(g,y,h,col,lw=5)=>S(`M${-g.b-3},${y} Q0,${y+9} ${g.b+3},${y} L${g.b+4},${y+h} Q0,${y+h+9} ${-g.b-4},${y+h}Z`,col,lw);
const lower=(g,T,d,col)=>{S(block(g,T),col,6,{in:()=>soft(g,T,d)});};
const collar=(g,T,col)=>S(`M${-g.b*.72},${-T-10} L${g.b*.72},${-T-10} L${g.b*.66},${-T+22} Q0,${-T+36} ${-g.b*.66},${-T+22}Z`,col,5.5);
const epau=(g,T)=>{for(const k of [-1,1])S(El(k*g.b*.95,-T+12,31,15,k*.1),'#eebf45',5.5)};
const coatTop=(g,T,d,col,cutK,inn)=>S(block(g,T,cutK),col,6,{in:()=>{if(inn)inn();soft(g,T,d)}});
const BODY={
 soldier:(g,k,T,d)=>{const b=g.b,x=k*b*.42;lower(g,T,d,'#3a4150');coatTop(g,T,d,'#4a6fa8',.72,()=>Ln(`M${x+13},${-T} L${x+15},0`,4.5,'#c8443c'));for(let i=0;i<4;i++)btn(x,-T+46+i*T*.125,6.5);S(block({...g,b:b},0),'#000',0);at(0,0,()=>{c.save();c.clip(P2(block(g,T)));band(g,-T*.45,20,'#2a2422');c.restore()});S(RR(x-15,-T*.45+4,30,24,4),'#eebf45',4.5);collar(g,T,'#c8443c')},
 officer:(g,k,T,d)=>{const b=g.b,x=k*b*.42;lower(g,T,d,'#3a4150');coatTop(g,T,d,'#3a5a96',.74,()=>{S(`M${-d*b*1.1},${-T-10} L${-d*b*.5},${-T-10} L${d*b*1.2},${-T*.48} L${d*b*1.2},${-T*.36}Z`,'#f3ecda',5)});for(let i=0;i<4;i++)btn(x,-T+40+i*T*.13,7);band(g,-T*.42,22,'#eebf45');S(`M${-d*b*.36},${-T*.64} l7,14 15,2 -11,11 3,15 -14,-7 -14,7 3,-15 -11,-11 15,-2z`,'#eebf45',4);collar(g,T,'#c8443c');epau(g,T)},
 police:(g,k,T,d)=>{const b=g.b,x=k*b*.34;lower(g,T,d,'#39433f');coatTop(g,T,d,'#5f7d74',.78);for(const s of [-1,1])for(let i=0;i<4;i++)btn(x+s*30,-T+56+i*T*.13,8,'#e6e6da');band(g,-T*.36,24,'#2a2422');S(RR(x-18,-T*.36+5,36,28,4),'#d9d9cc',4.5);collar(g,T,'#3f5a54')},
 apron:(g,k,T,d)=>{const b=g.b,x=k*b*.3;lower(g,T,d,'#6a5847');coatTop(g,T,d,'#f1e8d4',.78);c.save();c.clip(P2(block(g,T,.9)));S(`M${x-b*.5},${-T*.8} L${x+b*.5},${-T*.8} L${x+b*.56},${-T*.56} L${x+b*.98},${-T*.5} L${x+b},${-T*.14} L${x-b},${-T*.14} L${x-b*.98},${-T*.5} L${x-b*.56},${-T*.56}Z`,'#a0683a',5.5);c.restore();Ln(`M${x-b*.44},${-T*.8} L${x-b*.3},${-T+6} M${x+b*.44},${-T*.8} L${x+b*.3},${-T+6}`,6,'#6f4524');Ln(`M${x-24},${-T*.42} h48 v36 h-48z`,4,'#6f4524')},
 mayor:(g,k,T,d)=>{const b=g.b,x=k*b*.34;lower(g,T,d,'#57535f');coatTop(g,T,d,'#45424f',.84,()=>{S(`M${x-36},${-T-10} L${x+36},${-T-10} L${x+30},${-T*.1} L${x-30},${-T*.1}Z`,'#a5523f',5);S(`M${x-30},${-T-10} L${x+30},${-T-10} L${x},${-T*.72}Z`,'#fbf7ec',4.5)});S(`M${x},${-T+10} L${x-24},${-T-2} L${x-24},${-T+24}Z M${x},${-T+10} L${x+24},${-T-2} L${x+24},${-T+24}Z`,'#2a2a33',4.5);Ln(`M${x-b*.62},${-T+14} Q${x-10},${-T*.5} ${x},${-T*.48} Q${x+10},${-T*.5} ${x+b*.56},${-T+14}`,15);Ln(`M${x-b*.62},${-T+14} Q${x-10},${-T*.5} ${x},${-T*.48} Q${x+10},${-T*.5} ${x+b*.56},${-T+14}`,7,'#eebf45');S(El(x,-T*.45,20),'#eebf45',5);S(El(x,-T*.45,9),'#c8443c',3.5)},
 clerk:(g,k,T,d)=>{const b=g.b,x=k*b*.34;lower(g,T,d,'#6a5b4e');coatTop(g,T,d,'#6f8a62',.7,()=>S(`M${x-26},${-T-10} L${x+26},${-T-10} L${x},${-T*.66}Z`,'#fbf7ec',4.5));for(let i=0;i<3;i++)btn(x,-T*.58+i*28,5);S(`M${x},${-T+12} L${x-24},${-T-2} L${x-24},${-T+26}Z M${x},${-T+12} L${x+24},${-T-2} L${x+24},${-T+26}Z`,'#a8434a',4.5)},
 coat:(g,k,T,d)=>{const b=g.b,x=k*b*.34;lower(g,T,d,'#5d554e');coatTop(g,T,d,g.cc,.84,()=>{S(`M${x-30},${-T-10} L${x+30},${-T-10} L${x},${-T*.6}Z`,'#fbf7ec',4.5);Ln(`M${x},${-T*.6} L${x+3},0`,4)});S(`M${x},${-T+10} l10,16 -10,34 -10,-34z`,'#a8434a',4);for(let i=0;i<2;i++)btn(x-14,-T*.5+i*34,5.5,hx(g.cc,-.45))},
 dress:(g,k,T,d)=>{const b=g.b;S(`M${-b*.84},${-T} L${b*.84},${-T} C${b*.8},${-T*.6} ${b*1.3},${-T*.3} ${b*1.42},-8 Q0,10 ${-b*1.42},-8 C${-b*1.3},${-T*.3} ${-b*.8},${-T*.6} ${-b*.84},${-T}Z`,g.cc,6,{in:()=>soft({b:b*1.35},T,d)});Ln(`M${-b*.3},${-T*.5} L${-b*.5},-22 M${b*.4},${-T*.5} L${b*.66},-22`,4,hx(g.cc,-.35));S(`M${-b*.88},${-T*.6} L${b*.88},${-T*.6} L${b*.92},${-T*.6+18} L${-b*.92},${-T*.6+18}Z`,'#f0d28a',4.5);collar(g,T,'#fbf3e2')}};
// a person. o: x,y ground point, s size, pose values q (see D0), ex face, walk distance. Hand targets count from the hip point (0,-leg)
const D0={yaw:.45,by:.35,hp:0,hr:0,gx:.3,gy:0,lean:0,hx:0,hy:0,hd:0,sq:1,A:[0,0,'rel',null,1],B:[0,0,'rel',null,-1],az:1,bz:1,fa:null,fb:null};
const stride=(d,k,S0,h)=>{const u=(((d/S0+k)%1)+1)%1;if(u<.5)return [S0*(.25-u),0,0];const v=(u-.5)*2;return [S0*(-.25+.5*sm(v)),-Math.sin(v*3.1416)*h,Math.sin(v*6.283)*.35]};
const rest=(n,k,dx=0,dy=0,h='rel')=>{const g=CH[n];return [k*(g.b+16)+dx,-g.len+176+dy,h,null,k]};
const per=(n,t,o)=>{const g=CH[n],q={...D0,...(o.q||{})},f=o.f||ex('neutral'),tk=o.mute?null:g.v?talk(g.v,t):null,d=sg(q.by),b=g.b,T=Math.max(60,g.leg+g.len-q.hy),sit=q.fa&&q.hy>50;
 at(o.x,o.y,()=>{if(!o.noshadow){c.fillStyle='rgba(25,12,18,.22)';c.fill(El(sit?d*18:0,3,b*1.3+(sit?16:0),15))}
  // walking: the block rocks from one foot corner to the other, so the standing corner never slides
  const ph=o.walk!=null?o.walk/(o.S0||150)*6.283:null,rk=ph!=null?Math.sin(ph)*.062:0,pv=rk>0?b*.9:-b*.9,hop=ph!=null?-Math.abs(Math.cos(ph))*5:0,br=Math.sin(t*2.3+hash(n))*.0045;
  const shoe=(x,y,w,r=0)=>at(x,y,()=>S(`M${-w},-24 L${w*.7},-24 Q${w+d*9},-22 ${w+4},2 L${-w-2},2Z`,'#241c1c',5.5),r);
  c.save();c.translate(pv,hop);c.rotate(rk);c.translate(-pv,0);c.translate(0,0);c.rotate(q.lean*.62);c.scale(2-(q.sq+br),q.sq+br);
  const M0=c.getTransform();
  const back=q.lean*.62+rk,cs=Math.cos(-back),sn=Math.sin(-back);
  const arm=k=>{const h0=k?q.B:q.A,h=!h0[0]&&!h0[1]?rest(n,k?1:-1):h0,X=q.hx+h[0],Y=-g.leg+q.hy*(h[1]>-60&&!sit?1:1)+h[1],tx=X*cs-Y*sn,ty=X*sn+Y*cs,sx=(k?1:-1)*b*.86,sy=-T+46,D=Math.hypot(tx-sx,ty-sy)||1,hang=Math.abs(tx-sx)<50&&ty>sy,bo=(hang?(k?1:-1)*26:(h[4]||1)*(h[2]==='flat'?84:Math.sqrt(Math.max(260,9800-D*D/4))*.72)),nx=-(ty-sy)/D,ny=(tx-sx)/D,w=hang?-1:1,ex_=(sx+tx)/2+nx*bo*w*(hang?1:1),ey_=(sy+ty)/2+ny*bo*w,hr=h[3]==null?Math.atan2(ty-ey_,tx-ex_):h[3]-back,p=`M${sx},${sy} Q${ex_},${ey_} ${tx},${ty}`;
   Ln(p,11);const pr=k?o.pB:o.pA;if(pr){at(tx,ty,()=>pr(t),hr);Ln(`M${mix(ex_,tx,.86)},${mix(ey_,ty,.86)} L${tx},${ty}`,11)}};
  for(const k of [0,1])if((k?q.bz:q.az)<=0)arm(k);
  BODY[g.body](g,q.by,T,d);
  if(g.body!=='dress'){const w=b*.46;if(sit)for(const s of [-1,1])at(s*b*.5+d*12,0,()=>{S(El(0,-14,w*.72,27),'#241c1c',5.5);Ln(`M${-w*.4},-8 Q0,4 ${w*.4},-8`,4,'#5a4a48')});else for(const s of [-d,d])shoe(s*b*.5,0,w)}
  for(const k of [0,1])if((k?q.bz:q.az)===1)arm(k);
  const hq=o.hq||q;at((q.hd||0)+q.by*9,-T+8,()=>head(g,n,t,hq,f,tk),(hq.hr||0)-q.lean*.3-rk*.6);
  for(const k of [0,1])if((k?q.bz:q.az)>=2)arm(k);
  c.restore()},0,o.s||1)};
const act=(n,t,o,K,F)=>{const K0=[[K[0][0],{...D0,A:rest(n,-1),B:rest(n,1),...K[0][1]}],...K.slice(1)],q=TR(t,K0),e=TR(t+.09,K0),h={...q,...TR(t-.035,K0)};const hq={...h,gx:e.gx??D0.gx,gy:e.gy??D0.gy};per(n,t,{...o,q,hq,f:face(t,F)})};
