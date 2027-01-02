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
const LW=.6;// every ink line is thin, about 1.4% of a head
const S=(p,col,lw=7,o={})=>{p=P2(p);c.fillStyle=col;c.fill(p);if(o.in||o.sh){c.save();c.clip(p);if(o.sh){const [x,y,rx,ry,a=.17]=o.sh;const q=new Path2D();q.rect(-2000,-2000,4000,4000);q.ellipse(x,y,rx,ry,0,0,7);c.fillStyle=`rgba(40,14,30,${a})`;c.fill(q,'evenodd')}if(o.in)o.in();c.restore()}if(lw>=4.5){c.save();c.clip(p);c.lineJoin='round';const k=lw>=6?1:.6;c.strokeStyle='rgba(45,24,12,.021)';for(let w=54;w>2;w-=5){c.lineWidth=w*k;c.stroke(p)}c.restore()}if(lw){c.strokeStyle=INK;c.lineWidth=lw*LW;c.lineJoin=c.lineCap='round';c.stroke(p)}};
const Ln=(p,w,col=INK)=>{c.strokeStyle=col;c.lineWidth=col===INK&&w<10?w*LW:w;c.lineJoin=c.lineCap='round';c.stroke(P2(p))};
const El=(x,y,rx,ry=rx,r=0)=>{const p=new Path2D();p.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),r,0,7);return p};
const RR=(x,y,w,h,r=8)=>{const p=new Path2D();p.roundRect(x,y,w,h,r);return p};
const mir=(pts,f)=>f(pts);

// ---------- expressions: u upper lid (0 open,1 shut) l lower lid, br brow lift, ba brow angle (+ angry), b2 one brow up, sm smile, mw mouth width, mo mouth open, es eye size, ps pupil size
const E0={ha:0,u:.16,l:0,br:0,ba:0,b2:0,sm:.1,mw:1,mo:0,es:1,ps:1,ch:0,sw:0,tw:0};
const EX={neutral:{},confident:{u:.34,l:.12,br:5,ba:.25,b2:7,sm:.75,mw:1.15},suspicious:{u:.5,l:.34,br:-4,ba:.55,b2:16,sm:-.25,mw:.75,tw:.5},confused:{u:.05,l:0,br:8,ba:-.35,b2:20,sm:-.35,mw:.7,tw:-.7},shocked:{u:-.1,br:24,ba:-.3,sm:-.3,mw:.8,mo:.75,es:1.18,ps:.55},angry:{u:.22,l:.16,br:-10,ba:1.25,sm:-.85,mw:1.1,ps:.85},nervous:{u:0,l:.1,br:10,ba:-.9,sm:-.35,mw:1.2,ps:.7,tw:.35},embarrassed:{u:.3,l:.2,br:8,ba:-.75,sm:.35,mw:1.25,ch:1,tw:.5},relieved:{u:1,l:.1,br:12,ba:-.55,sm:.95,mw:1.2},deadpan:{u:.46,l:0,br:-3,ba:0,sm:-.06,mw:.9},
 furious:{u:.06,l:.2,br:-10,ba:1.5,sm:-1,mw:1.3,es:1.17,ps:.62},sincere:{u:-.02,l:0,br:12,ba:-.25,sm:.5,mw:.95,es:1.06},proud:{u:.12,l:.2,br:13,ba:-.1,sm:1,mw:1.2},tired:{u:.52,l:.1,br:2,ba:-.45,sm:-.3,mw:.95},sly:{u:.42,l:.24,br:0,ba:.3,b2:15,sm:.8,mw:.95,tw:.7},shut:{u:1,br:-2,ba:.1,sm:-.5,mw:1},despair:{u:.95,br:8,ba:-1,sm:-.9,mw:1.1},blank:{u:.08,br:6,sm:0,mw:.7},disbelief:{u:.1,br:14,ba:.5,b2:14,sm:-.6,mw:.8,es:1.1},laugh:{u:1,br:10,ba:-.3,sm:1,mw:1.5,mo:.95,ha:1},regret:{u:.5,br:6,ba:-.9,sm:-.7,mw:.8}};
const ex=n=>({...E0,...EX[n]});
const face=(t,L)=>{let q=ex(L[0][1]);for(let i=1;i<L.length;i++){const [a,n,d=.18]=L[i];if(t<a)break;const k=EZ.b(cl((t-a)/d)),z=ex(n);for(const p in z)q[p]=mix(q[p],z[p],k);q.nm=n}q.nm=q.nm||L[0][1];return q};
// ---------- mouth shapes for speech
const VI={'.':{o:0,w:1,r:0,t:0,g:0},M:{o:-.1,w:.86,r:0,t:0,g:0},F:{o:.2,w:.8,r:0,t:2,g:0},A:{o:1,w:1,r:.25,t:.55,g:.7},E:{o:.48,w:1.22,r:0,t:1,g:.3},O:{o:.8,w:.62,r:1,t:0,g:.2},U:{o:.38,w:.42,r:1,t:0,g:0},S:{o:.24,w:1.05,r:0,t:3,g:0},L:{o:.5,w:.92,r:.1,t:.7,g:1}};
let SAY=[],FT=0;// FT = film time, set by frame()// [line id, start]
const talk=(who,t)=>{t=FT;for(const [i,a] of SAY){const l=LN[i];if(l.w!==who||t<a-.06||t>a+l.d+.12)continue;const u=t-a+.03;let k=0;while(k+1<l.m.length&&l.m[k+1][0]<=u)k++;const A=VI[l.m[k][1]],B=l.m[k+1]?VI[l.m[k+1][1]]:VI['.'],e=l.m[k+1]?l.m[k+1][0]:u+1,z=sm((u-(e-.055))/.055),q={};for(const p in A)q[p]=p==='t'?(z>.5?B.t:A.t):mix(A[p],B[p],z);q.on=1;q.loud=/[A-Z]{4}/.test(l.x)?1.3:1;return q}return null};
const said=(i,w=0)=>{const a=SAY.find(q=>q[0]===i)[1];return a+(LN[i].wd[w]||0)};

// ---------- people. b half body width, W/H head, lead 1 = detailed face, everybody else = two dots
const mk=o=>({W:130,H:260,leg:90,len:200,arm:[82,82],chin:0,b:92,sk:'#fbe3d3',...o,sh:o.b||88,wa:o.b||88,he:o.b||88});
const WIL={lead:1,sk:'#f3d2b6',W:122,J:78,H:254,hair:'bald',hc:'#b5b0a8',nose:.95,must:'droop',mc:'#c9c4bb',bc:'#8d887f',old:1,len:194};
// everybody has the same ball head and the same narrow body. People differ by hair, moustache, hat and clothes, never by a strange body
const CH={wil:mk({...WIL,v:'WI',body:'apron'}),wci:mk({...WIL,v:'WI',body:'coat',cc:'#5f5b4e'}),wch:mk({...WIL,v:'WI',hat:'pick',hs:1.1,body:'coat',cc:'#5f5b4e'}),
 kai:mk({sk:'#f6d3ba',W:132,H:262,hair:'sides',cut:'slick',hc:'#9a7a52',must:'kai',ms:.84,mc:'#33200f',hat:'pick',hs:1,len:214,b:100,body:'officer'}),cap:mk({...WIL,v:'WI',hat:'pick',hs:1.1,body:'officer'}),
 po:mk({v:'PO',sk:'#f6cfb6',hair:'brush',hc:'#4b2c20',must:'walrus',ms:1.3,mc:'#4b2c20',thick:1,len:206,b:98,body:'police'}),
 so:mk({cut:'curl',v:'SO',hair:'sides',hc:'#b9703a',hat:'krat',hs:1,body:'soldier'}),
 fat:mk({cut:'bowl',sk:'#f9dac8',W:134,H:264,hair:'sides',hc:'#5a3520',hat:'krat',hs:1,b:102,body:'soldier'}),
 thin:mk({cut:'slick',sk:'#fbe6d6',W:125,H:256,hair:'sides',hc:'#2c2120',hat:'krat',hs:1,len:214,b:84,body:'soldier'}),
 sho:mk({cut:'mop',sk:'#f1cdb0',W:127,H:254,hair:'sides',hc:'#6b3c1e',hat:'krat',hs:1,len:172,b:88,body:'soldier'}),
 mus:mk({sk:'#f3d0b4',hair:'sides',hc:'#2a1a14',must:'handle',mc:'#2a1a14',hat:'krat',hs:1,body:'soldier'}),
 k6:mk({cut:'short',sk:'#f6d5bd',hair:'sides',hc:'#8a5a2c',must:'walrus',mc:'#8a5a2c',ms:.8,hat:'krat',hs:1,body:'soldier'}),
 k7:mk({cut:'mop',W:132,hair:'sides',hc:'#c9a253',hat:'krat',hs:1,len:206,body:'soldier'}),
 k8:mk({cut:'slick',sk:'#eec6a6',hair:'sides',hc:'#3b2a22',must:'handle',mc:'#3b2a22',hat:'krat',hs:1,len:190,body:'soldier'}),
 k9:mk({cut:'curl',sk:'#f8dcca',W:126,hair:'sides',hc:'#35251f',hat:'krat',hs:1,len:182,body:'soldier'}),
 ka:mk({cut:'bowl',hair:'sides',hc:'#a8632f',hat:'krat',hs:1,len:210,body:'soldier'}),
 may:mk({v:'MY',sk:'#fadccb',W:132,H:262,hair:'wave',hc:'#7d4d27',b:98,body:'mayor'}),
 tre:mk({v:'TR',W:125,H:254,hair:'part',hc:'#55453a',gl:1,len:190,b:84,body:'clerk'}),
 off:mk({sk:'#f9dcc6',hair:'sides',hc:'#b98f4a',must:'handle',mc:'#b98f4a',hat:'pick',hs:1,len:206,body:'officer'}),
 gen:mk({hair:'sides',hc:'#40291c',must:'handle',mc:'#40291c',hat:'top',hs:1,body:'coat',cc:'#5b5066'}),
 lad:mk({hair:'bun',hc:'#8a4c28',lash:1,hat:'lady',hs:1,len:190,b:84,body:'dress',cc:'#8d4a58'}),
 old:mk({sk:'#f6d8c0',hair:'sides',hc:'#8c8279',must:'walrus',mc:'#9a9087',hat:'bowl',hs:1,body:'coat',cc:'#756646'})};
const ik=(x,y,tx,ty,a,b,d)=>{let dx=tx-x,dy=ty-y,D=Math.hypot(dx,dy)||1;const m=a+b-2;if(D>m){tx=x+dx/D*m;ty=y+dy/D*m;dx=tx-x;dy=ty-y;D=m}const q=cl((a*a+D*D-b*b)/(2*a*D),-1,1),g=Math.atan2(dy,dx)+d*Math.acos(q);return {ex:x+Math.cos(g)*a,ey:y+Math.sin(g)*a,x:tx,y:ty,r:Math.atan2(ty-(y+Math.sin(g)*a),tx-(x+Math.cos(g)*a))}};
const btn=(x,y,r=8,col='#eebf45')=>S(El(x,y,r),col,3.5);
// ball head; leads have a jaw
const headPath=(g,jy,yw)=>{const {W,H}=g,J=g.J||0;return J?new Path2D(`M0,${-H} C${W*.66},${-H} ${W},${-H*.82} ${W},${-H*.5} C${W},${-H*.2} ${J*.94},${jy} ${J*.42},${jy} L${-J*.42},${jy} C${-J*.94},${jy} ${-W},${-H*.2} ${-W},${-H*.5} C${-W},${-H*.82} ${-W*.66},${-H} 0,${-H}Z`):new Path2D(`M0,${-H} C${W*.58},${-H} ${W},${-H*.79} ${W},${-H*.49} C${W},${-H*.18} ${W*.58},${jy} 0,${jy} C${-W*.58},${jy} ${-W},${-H*.18} ${-W},${-H*.49} C${-W},${-H*.79} ${-W*.58},${-H} 0,${-H}Z`)};
// hats sit on the skull; yw slides badge, visor and brim round with the head
const HAT={
 krat:(g,yw,fx)=>{const {W,H}=g,y=-H*.68;S(`M${-W-2},${y-30} C${-W-22},${y-74} ${-W*.66},${y-112} 0,${y-114} C${W*.7},${y-112} ${W+22},${y-74} ${W+2},${y-30}Z`,'#34507c',7,{sh:[-26,y-90,W*1.05,90]});S(`M${-W-5},${y+8} C${-W*.5},${y+22} ${W*.5},${y+22} ${W+5},${y+8} L${W+4},${y-36} C${W*.5},${y-22} ${-W*.5},${y-22} ${-W-4},${y-36}Z`,'#a9342f',7,{sh:[-26,y,W*1.08,60]});S(El(fx*1.25,y-62,13),'#f4efe0',5);S(El(fx*1.25,y-62,5),INK,0);S(El(fx*1.25,y-8,11),'#eebf45',5)},
 pick:(g,yw,fx)=>{const {W,H}=g,y=-H*.63,X=fx*.5;S(`M${X-9},${y-136} L${X},${y-222} L${X+9},${y-136}Z`,'#eebf45',6);S(El(X,y-222,7),'#fff0b8',4.5);S(`M${X-34},${y-120} Q${X},${y-164} ${X+34},${y-120}Z`,'#eebf45',6);
  S(`M${-W-10},${y+4} C${-W-16},${y-92} ${-W*.6},${y-132} 0,${y-134} C${W*.6},${y-132} ${W+16},${y-92} ${W+10},${y+4} C${W*.5},${y+22} ${-W*.5},${y+22} ${-W-10},${y+4}Z`,'#2b2d35',7,{sh:[-30,y-50,W*1.04,98,.35],in:()=>{c.fillStyle='rgba(255,255,255,.1)';c.fill(new Path2D(`M${-W*.78},${y-28} C${-W*.74},${y-84} ${-W*.5},${y-108} ${-W*.2},${y-114} C${-W*.44},${y-88} ${-W*.56},${y-62} ${-W*.6},${y-26}Z`))}});
  const l=-W-10+Math.max(0,yw)*26,r=W+10+Math.min(0,yw)*26;S(`M${l-(yw<0?-yw*40:0)},${y+6+(yw<0?6:0)} C${-W*.5+fx*.4},${y+30} ${W*.5+fx*.4},${y+30} ${r+(yw>0?yw*40:0)},${y+6+(yw>0?6:0)} C${W*.66},${y-10} ${-W*.66},${y-10} ${l-(yw<0?-yw*40:0)},${y+6+(yw<0?6:0)}Z`,'#2b2d35',7);Ln(`M${l+10},${y+10} C${-W*.5+fx*.4},${y+24} ${W*.5+fx*.4},${y+24} ${r-10},${y+10}`,5,'#eebf45');
  const q=fx*1.1;let z='';for(let i=0;i<16;i++){const a=i/16*6.2832-1.5708,R=i%2?24:i%4?36:46;z+=(i?'L':'M')+(q+Math.cos(a)*R)+','+(y-58+Math.sin(a)*R)}S(z+'Z','#eebf45',5);S(El(q,y-58,15),'#f6f1e4',4.5);S(El(q,y-58,6),'#c23a34',4)},
 top:(g,yw,fx)=>{const {W,H}=g,y=-H*.64;S(`M${-W*.8},${y} L${-W*.88},${y-186} Q0,${y-204} ${W*.88},${y-186} L${W*.8},${y}Z`,'#33303a',7,{sh:[-34,y-90,W*.9,190,.3],in:()=>{c.fillStyle='#8c3a3f';c.fillRect(-W,y-44,W*2,40)}});S(`M${-W-34},${y-8} Q0,${y+26} ${W+34},${y-8} Q${W+30},${y+16} ${W*.7},${y+20} Q0,${y+38} ${-W*.7},${y+20} Q${-W-30},${y+16} ${-W-34},${y-8}Z`,'#33303a',7)},
 bowl:(g,yw,fx)=>{const {W,H}=g,y=-H*.64;S(`M${-W*.92},${y+4} C${-W},${y-130} ${W},${y-130} ${W*.92},${y+4}Z`,'#5b4630',7,{sh:[-30,y-20,W,100,.25],in:()=>{c.fillStyle='#3b2c1d';c.fillRect(-W,y-34,W*2,30)}});S(`M${-W-30},${y-12} Q0,${y+24} ${W+30},${y-12} Q${W+26},${y+14} ${W*.6},${y+18} Q0,${y+34} ${-W*.6},${y+18} Q${-W-26},${y+14} ${-W-30},${y-12}Z`,'#5b4630',7)},
 lady:(g,yw,fx)=>{const {W,H}=g,y=-H*.69;S(`M${-W*.8},${y} C${-W*.86},${y-130} ${W*.86},${y-130} ${W*.8},${y}Z`,'#cda95f',7,{in:()=>{c.fillStyle='#7e3f4c';c.fillRect(-W,y-30,W*2,34)}});S(`M${-W-56},${y+2} Q0,${y-26} ${W+56},${y+2} Q0,${y+52} ${-W-56},${y+2}Z`,'#e6c37c',7,{sh:[-30,y-10,W*1.3,40]});for(const [a,b,q] of [[-44,-36,'#c9535a'],[-14,-46,'#f0e6d2'],[12,-34,'#c9535a']])S(El(a+fx,y+b,19),q,5)}};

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
 for(let i=0;i<(o.st||26);i++){const t=(i+.5)/(o.st||26)+(R()-.5)*.03,a=mix(o.a0,o.a1,cl(t))*Math.PI/180,p=pl(o.e,cl(t)),u0=.06+R()*.3,u1=.7+R()*.38,X0=d*Math.sin(a)*(W+2),Y0=-H*.49-Math.cos(a)*(H*.5+2),X1=d*p[0]*W,Y1=p[1]*H,x0=mix(X0,X1,u0),y0=mix(Y0,Y1,u0),x1=mix(X0,X1,u1),y1=mix(Y0,Y1,u1);c.globalAlpha=i%3?.42:.3;Ln(`M${x0},${y0} Q${(x0+x1)/2+d*(o.bend??10)},${(y0+y1)/2-4} ${x1},${y1}`,i%3?1.8:2,i%3?dk:lt);c.globalAlpha=1}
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
const MUST={kai:()=>`M0,-6 C-18,-18 -40,-12 -58,-4 C-78,-2 -98,-40 -104,-112 C-136,-40 -116,32 -64,28 C-38,26 -18,20 0,12 C18,20 38,26 64,28 C116,32 136,-40 104,-112 C98,-40 78,-2 58,-4 C40,-12 18,-18 0,-6Z`,droop:(y,w,c1)=>`M0,-9 C-16,-20 -42,-16 -56,4 C-68,22 -70,46 -82,62 C-62,64 -46,46 -34,32 C-22,24 -8,22 0,18 C8,22 22,24 34,32 C46,46 62,64 82,62 C70,46 68,22 56,4 C42,-16 16,-20 0,-9Z`,walrus:()=>`M0,-14 C-30,-26 -74,-14 -84,18 C-90,40 -78,52 -66,50 C-50,42 -34,42 0,40 C34,42 50,42 66,50 C78,52 90,40 84,18 C74,-14 30,-26 0,-14Z`,handle:()=>`M0,-8 C-18,-18 -42,-12 -56,2 C-70,14 -86,8 -84,-14 C-104,10 -88,34 -60,28 C-36,24 -18,18 0,12 C18,18 36,24 60,28 C88,34 104,10 84,-14 C86,8 70,14 56,2 C42,-12 18,-18 0,-8Z`};

const head=(g,n,t,q,f,tk)=>{const {W,H,sk}=g,yw=cl(q.yaw,-1,1),d=yw<0?-1:1,fx=d*Math.pow(Math.abs(yw),.55)*W*(g.lead?.37:.5),hp=q.hp||0,ey=-H*(g.lead?.455:.335)+hp*16+(g.lead&&g.hat?4:0),op=Math.max(0,tk?tk.o*(tk.loud||1):f.mo),jy=(g.chin||4)+op*(g.lead?10:5),dk=hx(sk,-.26),L=g.lead;if(g.spr)return trumpHead(g,n,t,q,f,tk,d);
  S(headPath(g,jy,yw),sk,6.5,{in:()=>{const r=c.createLinearGradient(-d*W,0,-d*W*.35,0);r.addColorStop(0,'rgba(120,60,40,.13)');r.addColorStop(1,'rgba(120,50,30,0)');c.fillStyle=r;c.fillRect(-300,-400,600,500);const r2=c.createLinearGradient(0,jy,0,jy-50);r2.addColorStop(0,'rgba(120,60,40,.13)');r2.addColorStop(1,'rgba(120,50,30,0)');c.fillStyle=r2;c.fillRect(-300,-400,600,500)}});
 if(q.back>.5){if(g.hair==='bald')mane(g,1,{id:'bk2',a0:-118,a1:118,v:5,ruff:5,e:[[-.84,-.3],[-.6,-.14],[0,-.12],[.6,-.14],[.84,-.3]],len:14,st:30});else mane(g,1,{id:'bk'+g.cut,a0:-118,a1:118,v:g.cut==='curl'?12:6,...(g.cut==='curl'?{curl:13}:{ruff:4}),e:[[-.84,-.3],[-.6,-.14],[-.3,-.1],[0,-.14],[.3,-.1],[.6,-.14],[.84,-.3]],len:16,st:40});if(g.hat)at(0,g.hy||0,()=>HAT[g.hat]({...g,W:W*1.01},0,1e5),0,g.hs,1);return}
 if(f.ch>.05){c.globalAlpha=.4*f.ch;c.fillStyle='#e0523f';for(const s of [-1,1])c.fill(El(fx+s*W*.42,ey+H*.15,22,13));c.globalAlpha=1}
 HAIR[g.hair](g,d);
 if(L)at(-d*(W-16),-H*.36-hp*5,()=>{S(El(0,0,25,33,-d*.12),sk,6);S(El(-d*2,2,11,17,-d*.12),hx(sk,-.13),0)});
 const bl=q.nb?0:(()=>{const h=hash(n),per=3.1+h%17/10,z=(t+h%31/9)%per;return z<.12?1:0})(),u=Math.max(f.u,bl),gx=q.gx,gy=q.gy;
 if(L){// white eyes cut by a flat heavy lid, big nose
  const e=W*.33,rx0=W*.225,ry=W*.225*f.es;
  for(const s of [-1,1]){const far=s*d>0?Math.abs(yw):0,x=fx+s*e*(1-.12*far),rx=rx0*(1-.22*far)*f.es,uu=cl(Math.max(u,f.es>1.1?.02:.14)),ty=ey-ry+2*ry*uu,sl=s*f.ba*9*(uu<.9?1:0),by=f.l>.06?ey+ry-2*ry*f.l*.4:ey+ry+12;
   if(uu>.9){Ln(`M${x-rx},${ey+ry*.3} Q${x},${ey+ry*.62} ${x+rx},${ey+ry*.3}`,6)}
   else{const p=El(x,ey,rx,ry),cut=new Path2D(`M${x-90},${ty-sl*2} L${x+90},${ty+sl*-2*-1} L${x+90},${by} L${x-90},${by}Z`);const yl=X=>ty-sl*(X-x)/rx*1;const q2=new Path2D(`M${x-90},${yl(x-90)} L${x+90},${yl(x+90)} L${x+90},${by} L${x-90},${by}Z`);c.save();c.clip(q2);S(p,'#fffefa',0);c.save();c.clip(p);const r=W*.075*(.6+.4*f.ps);S(El(x+gx*rx*.5,cl(ey+gy*ry*.5+2,ty+r*.55,by-r*.5),r),INK,0);c.restore();Ln(p,6);c.restore();
    c.save();c.clip(El(x,ey,rx+5,ry+5));Ln(`M${x-rx-9},${yl(x-rx-9)} L${x+rx+9},${yl(x+rx+9)}`,7);if(f.l>.06)Ln(`M${x-rx-9},${by} L${x+rx+9},${by}`,5);c.restore()}
   if(g.old)Ln(`M${x-rx*.7},${ey+ry+10} Q${x},${ey+ry+17} ${x+rx*.6},${ey+ry+9}`,3.5,dk);
   const w=W*.27*(1-.2*far),y=ey-ry-12-f.br*.8-(s*d<0?f.b2*.8:0);Ln(`M${x-w},${y-(-s*f.ba*11)*-1*-1} L${x+w},${y-s*f.ba*11*1}`.replace(/M([-\d.e]+),([-\d.e]+) L([-\d.e]+),([-\d.e]+)/,(m,a,b1,c1,d1)=>`M${a},${y+s*f.ba*11} L${c1},${y-s*f.ba*11}`),g.thick?17:9,g.bc)}
  const k=g.nose,X=fx+d*2,ny=ey+4,tx=X+d*30*k;S(`M${X-d*6},${ny} C${X+d*6},${ny+18*k} ${tx-d*4},${ny+26*k} ${tx},${ny+46*k} C${tx+d*3},${ny+62*k} ${tx-d*14},${ny+66*k} ${tx-d*24},${ny+60*k} C${tx-d*42},${ny+66*k} ${tx-d*48},${ny+44*k} ${tx-d*36},${ny+40*k}Z`,hx(sk,-.05),0);Ln(`M${X+d*3},${ny+4} C${X+d*8},${ny+20*k} ${tx-d*3},${ny+26*k} ${tx},${ny+46*k} C${tx+d*3},${ny+62*k} ${tx-d*14},${ny+66*k} ${tx-d*24},${ny+60*k} M${tx-d*36},${ny+38*k} C${tx-d*50},${ny+44*k} ${tx-d*44},${ny+66*k} ${tx-d*24},${ny+60*k}`,5)}
 else{const e=W*.27,wh=cl((f.es-1.07)/.09);
  for(const s of [-1,1]){const far=s*d>0?Math.abs(yw):0,x=fx+s*e*(1-.12*far),x1=x+gx*7,y1=ey+gy*6;
   if(wh>.05){const r=27*wh;S(El(x,ey,r,r*1.05),'#fffefa',5);S(El(x+gx*6,ey+gy*6,7.5),INK,0)}
   else if(u>.85)Ln(f.ha>.5?`M${x-22},${ey+8} Q${x},${ey-22} ${x+22},${ey+8}`:`M${x-16},${ey} Q${x},${ey+8} ${x+16},${ey}`,7);
   else S(El(x1,y1,10.4,11),INK,0);
   if(g.lash)Ln(`M${x1+s*9},${y1-9} l${s*11},-8 M${x1+s*11},${y1-2} l${s*12},-3`,4);
   const a=Math.max(u>.3&&u<.85?.85:0,cl(Math.max(Math.abs(f.ba)*1.6,f.br/11,f.b2/12)-.25));if(a>.05){const w=(g.thick?25:20)*a,y=ey-22-(g.thick?9:0)-wh*17-Math.max(0,f.br)*.7-(s*d<0?f.b2*.7:0)+(f.ba>.8&&!g.thick?8:0),z=s*f.ba*9*(g.thick?1.15:1);Ln(`M${x-w},${y+z} Q${x},${y-2} ${x+w},${y-z}`,g.thick?15:10)}
   if(g.gl)Ln(El(x,ey,29,30),4.5,'#7a5c24')}
  if(g.gl)Ln(`M${fx-e*.1-5},${ey-4} L${fx-e*.1+9},${ey-4}`,4.5,'#7a5c24')}
 if(g.beard)beard(g,d,fx,ey,op);
 // small mouth, pushed to the front
 {const v=tk||{o:f.mo,w:1,r:f.mo>.5?.6:0,t:0,g:.2,loud:1},my=L?ey+H*.3+(g.must?10:0):ey+H*(g.must?.2:.155),X=fx+d*(L?8:5),w=W*(L?.2:.18)*f.mw*(tk?mix(1,v.w,.6):1),o=Math.max(0,v.o)*(tk?v.loud:1)*(L?27:23)*(tk&&v.loud>1?1.25:1),tw=f.tw*5;
  if(g.beard){S(El(X,my+o*.35,w*1.25,9+o*.75),hx(sk,-.08),0)}
  if(o<3)Ln(`M${X-w},${my+tw-f.sm*5} Q${X},${my+f.sm*(tk?7:12)} ${X+w},${my-tw-f.sm*5}`,5.5);
  else{const p=new Path2D(`M${X-w},${my-2} Q${X},${my-o*mix(.3,1,v.r)} ${X+w},${my-2} C${X+w},${my+o*1.5} ${X-w},${my+o*1.5} ${X-w},${my-2}Z`);S(p,'#7a1f24',0);if(v.loud>1||v.t>.9){c.save();c.clip(p);c.fillStyle='#fff';c.fillRect(X-w,my-o,w*2,o*1.15);c.restore()}Ln(p,5)}
  if(g.must){const sc=W/116*(L?.78:.62)*(g.ms||1);at(fx+d*(L?11:7),L?ey+62*g.nose+18-op*3:ey+H*.118*(g.ms?1.12:1)-op*2,()=>S(MUST[g.must](),g.mc,5.5/sc,{in:()=>{const R=rnd('mu');for(const z of [-1,1])for(let i=0;i<9;i++){const x=6+i*8.5,y=-12+i*i*.25+R()*6;c.globalAlpha=.55;Ln(`M${z*x},${y} q${z*9},${12+R()*6} ${z*(12+i*1.2)},${26+i*3}`,2.4,hx(g.mc,i%3?-.4:.35));c.globalAlpha=1}}}),d*.03,sc,sc*(1-.15*Math.max(0,f.sm)))}}
 if(g.hat&&!q.nohat)at(0,g.hy||0,()=>HAT[g.hat]({...g,W:W*1.01},yw,d*Math.abs(yw)*W*.34),0,g.hs,1)};
// ---------- the body: small sloping shoulders under the ball, slowly wider to the ground. y from -T (shoulders) to 0
const block=(g,T,lo=1)=>{const b=g.b,y=-T*(1-lo),w=b*(lo<1?1:.94),h=s=>`${s*b*.84},${-T*.62}`;return `M${-b*.42},${-T} C${-b*.68},${-T+4} ${-b*.78},${-T*.86} ${h(-1)} C${-b*.9},${-T*.4} ${-w*.97},${mix(-T*.4,y,.6)} ${-w},${y} Q0,${y+(lo<1?9:3)} ${w},${y} C${w*.97},${mix(-T*.4,y,.6)} ${b*.9},${-T*.4} ${h(1)} C${b*.78},${-T*.86} ${b*.68},${-T+4} ${b*.42},${-T}Z`};
const soft=(g,T,d)=>{const b=g.b,r=c.createLinearGradient(-d*b*1.05,0,-d*b*.3,0);r.addColorStop(0,'rgba(20,8,20,.2)');r.addColorStop(1,'rgba(20,8,20,0)');c.fillStyle=r;c.fillRect(-300,-T-20,600,T+40);const q=c.createLinearGradient(0,-T+24,0,-T+84);q.addColorStop(0,'rgba(20,8,20,.26)');q.addColorStop(1,'rgba(20,8,20,0)');c.fillStyle=q;c.fillRect(-300,-T,600,90)};
const fold=(p,w=2.4)=>Ln(p,w,'rgba(20,10,8,.42)');
const band=(g,T,y,h,col,lw=5)=>{c.save();c.clip(P2(block(g,T,.8)));S(`M${-g.b-9},${y-3} Q0,${y+10} ${g.b+9},${y-3} L${g.b+9},${y+h-3} Q0,${y+h+10} ${-g.b-9},${y+h-3}Z`,col,lw);c.restore()};
const legs=(g,T,d,col)=>{const b=g.b,L=g.lg,dr=L.drop;for(const k of d>0?[0,1]:[1,0]){const s=k?1:-1,f=L.F[k],hx_=s*b*.34*(1-.35*L.ft),hy=-T*mix(.3,.14,L.ft),n_=L.ft>.5?Math.hypot(f[0]-hx_,f[1]-dr-16-hy)/2+1.6:L.n,i=ik(hx_,hy,f[0],f[1]-dr-16,n_,n_,L.kd?L.kd*s:-d),p=`M${hx_},${hy} L${i.ex},${i.ey} L${i.x},${i.y}`,w=b*mix(.66,.5,L.ft);Ln(p,w+11);Ln(p,w,col);
 at(i.x,i.y+16,()=>S(`M${-b*.36},-17 Q0,-20 ${b*.36},-17 L${b*.38+(d>0?9:0)},2 L${-b*.38-(d<0?9:0)},2Z`,'#1d1816',5),f[2]||0)}};
const lower=(g,T,d,col)=>{if(g.lg){g.lg.col=col;if(g.lg.ft<.3)legs(g,T,d,col);return}S(block(g,T),col,6,{in:()=>soft(g,T,d)});Ln(`M${d*6},${-T*.2} L${d*7},-4`,4)};
const collar=(g,T,col)=>S(`M${-g.b*.56},${-T+6} Q0,${-T+58} ${g.b*.56},${-T+6} L${g.b*.62},${-T+21} Q0,${-T+84} ${-g.b*.62},${-T+21}Z`,col,5);
// open jacket: shirt, tie, two lapels
const lapel=(g,T,x,col,deep=.46)=>{const b=g.b,y=-T*deep;S(`M${x-b*.34},${-T+4} L${x+b*.34},${-T+4} L${x+2},${y}Z`,'#f1ede2',4.5);return ()=>{for(const s of [-1,1])S(`M${x+s*b*.22},${-T+8} L${x+s*b*.5},${-T+14} L${x+s*b*.52},${-T*.77} L${x+s*b*.38},${-T*.74} L${x+2},${y+4} C${x+s*b*.1},${-T*.62} ${x+s*b*.2},${-T*.8} ${x+s*b*.22},${-T+8}Z`,col,4.5)}};
const epau=(g,T)=>{for(const k of [-1,1])at(k*g.b*.74,-T+34,()=>{S(El(0,0,25,12),'#dcae3c',5);for(let i=-3;i<4;i++)Ln(`M${i*6},4 v9`,2.6,'#9a7420')},k*.3)};
const coatTop=(g,T,d,col,cutK,inn)=>S(block(g,T,cutK),col,6,{in:()=>{if(inn)inn();soft(g,T,d)}});
const wrinkle=(g,T,x)=>{const b=g.b;fold(`M${-b*.78},${-T*.36} Q${-b*.6},${-T*.3} ${-b*.66},${-T*.22}`);fold(`M${b*.8},${-T*.4} Q${b*.64},${-T*.33} ${b*.7},${-T*.24}`)};
const BODY={
 soldier:(g,k,T,d)=>{const b=g.b,x=k*b*.34;if(g.back){lower(g,T,d,'#33363f');coatTop(g,T,d,'#3f5f92',.8,()=>{wrinkle(g,T);Ln(`M0,${-T} L0,0`,3.4)});band(g,T,-T*.38,16,'#2c2522');for(const s of [-1,1])btn(s*18,-T*.31,5.5,'#dcae3c');collar(g,T,'#a9342f');return}lower(g,T,d,'#33363f');coatTop(g,T,d,'#3f5f92',.8,()=>{Ln(`M${x+11},${-T} C${x+14},${-T*.6} ${x+13},${-T*.4} ${x+15},0`,3.6,'#a9342f');wrinkle(g,T)});for(let i=0;i<4;i++)btn(x,-T*.74+i*T*.105,5.5,'#dcae3c');band(g,T,-T*.38,16,'#2c2522');S(RR(x-13,-T*.38+4,26,20,3),'#dcae3c',4);collar(g,T,'#a9342f')},
 officer:(g,k,T,d)=>{const b=g.b,x=k*b*.34;lower(g,T,d,'#33363f');coatTop(g,T,d,'#33507f',.8,()=>{wrinkle(g,T);S(`M${-d*b*.9},${-T-4} L${-d*b*.36},${-T-4} L${d*b*1.1},${-T*.45} L${d*b*1.1},${-T*.31}Z`,'#ece4d0',5)});for(let i=0;i<4;i++)btn(x,-T*.74+i*T*.105,5.5,'#dcae3c');band(g,T,-T*.36,17,'#dcae3c');const q=-d*b*.4,y=-T*.52;let z='';for(let i=0;i<10;i++){const a=i*.6283-1.571,R=i%2?6.5:15;z+=(i?'L':'M')+(q+Math.cos(a)*R)+','+(y+Math.sin(a)*R)}S(z+'Z','#dcae3c',4);collar(g,T,'#a9342f');epau(g,T)},
 police:(g,k,T,d)=>{const b=g.b,x=k*b*.26;lower(g,T,d,'#333a37');coatTop(g,T,d,'#56736a',.8,()=>{wrinkle(g,T);Ln(`M${x+24},${-T} L${x+28},0`,3.4)});for(const s of [-1,1])for(let i=0;i<3;i++)btn(x+s*17,-T*.7+i*T*.12,5.5,'#dcdccf');band(g,T,-T*.34,18,'#2c2522');S(RR(x-15,-T*.34+4,30,23,3),'#d2d2c4',4);collar(g,T,'#3d5650')},
 apron:(g,k,T,d)=>{const b=g.b,x=k*b*.2;lower(g,T,d,'#5d4f41');coatTop(g,T,d,'#ece3cf',.8,()=>{wrinkle(g,T);fold(`M${-b*.7},${-T*.66} q8,26 0,52`)});c.save();c.clip(P2(block(g,T,.9)));S(`M${x-b*.4},${-T*.74} Q${x},${-T*.72} ${x+b*.4},${-T*.74} C${x+b*.42},${-T*.6} ${x+b*.6},${-T*.54} ${x+b*.84},${-T*.5} L${x+b*.9},${-T*.12} Q${x},${-T*.08} ${x-b*.96},${-T*.12} L${x-b*.9},${-T*.5} C${x-b*.62},${-T*.54} ${x-b*.42},${-T*.6} ${x-b*.4},${-T*.74}Z`,'#91603a',5.5,{in:()=>{fold(`M${x-b*.5},${-T*.3} q10,24 4,48`);fold(`M${x+b*.56},${-T*.34} q-8,26 0,50`)}});c.restore();for(const s of [-1,1])Ln(`M${x+s*b*.37},${-T*.735} L${x+s*b*.3},${-T+22}`,5,'#5f3c20');Ln(`M${x-22},${-T*.4} q22,5 44,0 v30 q-22,7 -44,0z`,3.4,'#5f3c20')},
 mayor:(g,k,T,d)=>{const b=g.b,x=k*b*.26;lower(g,T,d,'#3d3a45');coatTop(g,T,d,'#3e3b48',.8,()=>{wrinkle(g,T);S(`M${x-b*.3},${-T} L${x+b*.3},${-T} L${x+b*.26},0 L${x-b*.24},0Z`,'#8c4535',4.5)});const f=lapel(g,T,x,'#3e3b48',.58);S(`M${x},${-T+48} L${x-20},${-T+38} L${x-20},${-T+60}Z M${x},${-T+48} L${x+20},${-T+38} L${x+20},${-T+60}Z`,'#2a2a33',4);for(let i=0;i<2;i++)btn(x+1,-T*.38+i*24,4.5,'#dcae3c');const ch=`M${x-b*.5},${-T+26} Q${x-b*.3},${-T*.5} ${x},${-T*.46} Q${x+b*.3},${-T*.5} ${x+b*.5},${-T+26}`;Ln(ch,10.5);Ln(ch,6,'#dcae3c');S(El(x,-T*.43,15),'#dcae3c',4.5);S(El(x,-T*.43,6.5),'#a9342f',3)},
 clerk:(g,k,T,d)=>{const b=g.b,x=k*b*.26;lower(g,T,d,'#5a4d42');coatTop(g,T,d,'#5f7856',.8,()=>{wrinkle(g,T);Ln(`M${x+2},${-T*.5} L${x+5},0`,3.6)});lapel(g,T,x,'#5f7856',.52)();for(let i=0;i<2;i++)btn(x-7,-T*.42+i*26,4.5,'#d8d0bc');S(`M${x},${-T+48} L${x-20},${-T+38} L${x-20},${-T+60}Z M${x},${-T+48} L${x+20},${-T+38} L${x+20},${-T+60}Z`,'#8f3a40',4)},
 coat:(g,k,T,d)=>{const b=g.b,x=k*b*.26;lower(g,T,d,'#4a443f');coatTop(g,T,d,g.cc,.8,()=>{wrinkle(g,T);Ln(`M${x+2},${-T*.46} L${x+5},0`,3.6)});const f=lapel(g,T,x,g.cc,.48);S(`M${x-7},${-T+40} L${x+9},${-T+39} L${x+6},${-T+52} L${x+11},${-T*.64} L${x+2},${-T*.56} L${x-7},${-T*.64} L${x-3},${-T+52}Z`,'#8f3a40',4);f();btn(x-8,-T*.38,5,hx(g.cc,-.45))},
 dress:(g,k,T,d)=>{const b=g.b;S(`M${-b*.42},${-T} C${-b*.7},${-T+4} ${-b*.72},${-T*.8} ${-b*.66},${-T*.6} C${-b*.72},${-T*.4} ${-b*1.06},${-T*.18} ${-b*1.1},-3 Q0,8 ${b*1.1},-3 C${b*1.06},${-T*.18} ${b*.72},${-T*.4} ${b*.66},${-T*.6} C${b*.72},${-T*.8} ${b*.7},${-T+4} ${b*.42},${-T}Z`,g.cc,6,{in:()=>{soft(g,T,d);fold(`M${-b*.2},${-T*.5} L${-b*.44},-14`);fold(`M${b*.3},${-T*.5} L${b*.56},-14`);fold(`M${b*.02},${-T*.46} L${b*.06},-14`)}});S(`M${-b*.67},${-T*.62} Q0,${-T*.59} ${b*.67},${-T*.62} L${b*.67},${-T*.56} Q0,${-T*.53} ${-b*.67},${-T*.56}Z`,'#e2c98a',4);collar(g,T,'#f3ead8')}};
// a person. o: x,y ground point, s size, pose values q (see D0), ex face, walk distance. Hand targets count from the hip point (0,-leg)
const D0={yaw:.45,by:.35,hp:0,hr:0,gx:.3,gy:0,lean:0,hx:0,hy:0,hd:0,sq:1,A:[0,0,'rel',null,1],B:[0,0,'rel',null,-1],az:1,bz:1,fa:null,fb:null};
const stride=(d,k,S0,h)=>{const u=(((d/S0+k)%1)+1)%1;if(u<.5)return [S0*(.25-u),0,0];const v=(u-.5)*2;return [S0*(-.25+.5*sm(v)),-Math.sin(v*3.1416)*h,Math.sin(v*6.283)*.35]};
const rest=(n,k,dx=0,dy=0,h='rel')=>{const g=CH[n];return [k*(g.b*.9)+dx,-g.len+170+dy,h,null,k]};
const per=(n,t,o)=>{const g=CH[n],q={...D0,...(o.q||{})},f=o.f||ex('neutral'),tk=o.mute?null:g.v?talk(g.v,t):null,d=sg(q.by),b=g.b,T=Math.max(60,g.leg+g.len-q.hy),sit=q.fa&&q.hy>50;
 at(o.x,o.y,()=>{if(q.fall)c.translate(0,0);if(!o.noshadow){c.fillStyle='rgba(25,12,18,.22)';c.fill(El(sit?d*18:-d*14,3,b*1.25+(sit?16:0),12))}
  // walking: the block rocks from one foot corner to the other, so the standing corner never slides
  const ph=o.walk!=null?o.walk/(o.S0||150)*6.283:null,rk=ph!=null?Math.sin(ph)*.02:0,pv=rk>0?b*.9:-b*.9,hop=ph!=null?-Math.abs(Math.sin(ph))*6:0,br=Math.sin(t*2.3+hash(n))*.0045;
  const shoe=(x,y,w,r=0)=>at(x,y,()=>S(`M${-w},-15 Q0,-12 ${w},-15 L${w+3},2 L${-w-3},2Z`,'#1d1816',5),r);
  if(q.fall){const px=sg(q.fall)*b;c.translate(px,0);c.rotate(q.fall);c.translate(-px,0)}
  c.save();c.translate(pv,hop);c.rotate(rk);c.translate(-pv,0);c.translate(0,0);c.rotate(q.lean*.62);c.scale(2-(q.sq+br),q.sq+br);
  const M0=c.getTransform();
  const back=q.lean*.62+rk,cs=Math.cos(-back),sn=Math.sin(-back);
  const arm=k=>{if(k&&o.noB)return;const h0=k?q.B:q.A,h=!h0[0]&&!h0[1]?rest(n,k?1:-1):h0,X=q.hx+h[0],Y=-g.leg+q.hy*(h[1]>-60&&!sit?1:1)+h[1],tx=X*cs-Y*sn,ty=X*sn+Y*cs,sx=(k?1:-1)*b*.72,sy=-T+72,D=Math.hypot(tx-sx,ty-sy)||1,hang=Math.abs(tx-sx)<50&&ty>sy,bo=(hang?(k?1:-1)*20:(h[4]||1)*(h[2]==='flat'?84:Math.sqrt(Math.max(260,9800-D*D/4))*.72)),nx=-(ty-sy)/D,ny=(tx-sx)/D,w=hang?-1:1,ex_=(sx+tx)/2+nx*bo*w*(hang?1:1),ey_=(sy+ty)/2+ny*bo*w,hr=h[3]==null?Math.atan2(ty-ey_,tx-ex_):h[3]-back,p=`M${sx},${sy} Q${ex_},${ey_} ${tx},${ty}`;
   Ln(p,8.4,'#1b1a22');if(h[2]==='thumb')at(tx,ty,()=>{S(RR(-15,-50,17,42,8),g.sk,5);S(RR(-23,-20,42,38,13),g.sk,5.5);Ln('M2,-8 h13 M2,2 h14 M2,11 h12',3.2)},-back,1.15);const pr=k?o.pB:o.pA;if(pr){at(tx,ty,()=>pr(t),hr);Ln(`M${mix(ex_,tx,.86)},${mix(ey_,ty,.86)} L${tx},${ty}`,8.4,'#1b1a22')}};
  for(const k of [0,1])if((k?q.bz:q.az)<=0)arm(k);
  const dr=q.drop||0,ft=q.ft||0,S0=o.S0||150,wk=o.walk!=null,up=q.up||0,us=q.us||1,foot=s=>{if(wk){const z=stride(o.walk,s>0?0:.5,S0,o.lift||30);return [z[0]+s*b*.1,z[1],z[2]*.8]}const U=s===us?up:0;return [mix(s*b*.5+us*up*-b*.34*(s===us?0:1)+s*U*26,d*(s===d?150:112),ft),mix(-U*44,s===d?-4:14,ft),mix(U*s*.5,-d*1.2,ft)]},lg=wk||up>.02||dr>1?{F:[foot(-1),foot(1)],drop:dr,ft,n:mix(wk?51:54,66,ft),kd:up>.02||(dr>1&&ft<.3)?-1:0}:null;
  c.translate(0,dr);const G={...g,lg,back:q.back>.5};BODY[g.body](G,q.by,T,d);if(lg&&ft>=.3)legs(G,T,d,lg.col);
  if(g.body!=='dress'){const w=b*.46;if(sit)for(const s of [-1,1])at(s*b*.5+d*12,0,()=>{S(El(0,-11,w*.62,18),'#1d1816',5.5);Ln(`M${-w*.34},-7 Q0,1 ${w*.34},-7`,2.6,'#5a4a48')});else if(!lg&&!o.noshoe)for(const s of [-d,d])shoe(s*b*.5,0,w)}
  for(const k of [0,1])if((k?q.bz:q.az)===1)arm(k);
  const hq=o.hq||q;at((q.hd||0)+q.by*9,-T+(g.lead?24:32),()=>head(g,n,t,hq,f,tk),(hq.hr||0)-q.lean*.3-rk*.6);
  for(const k of [0,1])if((k?q.bz:q.az)>=2)arm(k);
  c.restore()},0,o.s||1)};
const act=(n,t,o,K,F)=>{const K0=[[K[0][0],{...D0,A:rest(n,-1),B:rest(n,1),...K[0][1]}],...K.slice(1)],q=TR(t,K0),e=TR(t+.09,K0),h={...q,...TR(t-.035,K0)};const hq={...h,gx:e.gx??D0.gx,gy:e.gy??D0.gy};per(n,t,{...o,q,hq,f:face(t,F)})};
