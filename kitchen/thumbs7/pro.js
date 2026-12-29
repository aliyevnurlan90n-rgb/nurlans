const{chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>console.log(m.text()));await p.goto('file:///home/user/nurlans/kitchen/rest/f.html');
const R=await p.evaluate(async()=>{await document.fonts.load('700 50px Talk');CALM=1;TT=1;const S=4/3,W=2560,H=1440,out={};
const cv2=()=>{const v=document.createElement('canvas');v.width=W;v.height=H;return v};
const mk=()=>{const v=cv2();c=v.getContext('2d');c.lineJoin=c.lineCap='round';c.scale(S,S);return v};
const layer=f=>{const T=c.getTransform(),o=c,v=cv2();c=v.getContext('2d');c.lineJoin=c.lineCap='round';c.setTransform(T);f();c=o;return v};
const raw=f=>{c.save();c.setTransform(1,0,0,1,0,0);f(c);c.restore()};
const G=(x0,y0,x1,y1,...s)=>{const g=c.createLinearGradient(x0,y0,x1,y1);s.forEach(([a,b])=>g.addColorStop(a,b));return g},RG=(x,y,r,...s)=>{const g=c.createRadialGradient(x,y,0,x,y,r);s.forEach(([a,b])=>g.addColorStop(a,b));return g};
const full=f=>{c.fillStyle=f;c.fillRect(-20,-20,1960,1120)};
// a figure with real light: key side bright, far side in shade, thin rim, soft contact shadow. drawings themselves stay the film's own
const lit=(f,o={})=>{const v=layer(f),x=v.getContext('2d');x.setTransform(1,0,0,1,0,0);const d=o.dir??1,X=o.x*S,R=o.r*S;
 x.globalCompositeOperation='source-atop';
 if(o.haze){x.fillStyle=o.haze;x.fillRect(0,0,W,H)}
 for(const[col,a0,a1]of[[o.sh||'rgba(30,12,50,.36)',X-d*R*1.1,X+d*R*.5],[o.key||'rgba(255,215,140,.14)',X+d*R*1.1,X-d*R*.4]]){const m=col.match(/[\d.]+/g).map(Number),g=x.createLinearGradient(a0,0,a1,0);for(let i=0;i<=10;i++){const u=i/10,e=1-u*u*(3-2*u);g.addColorStop(u,`rgba(${m[0]},${m[1]},${m[2]},${(m[3]*e).toFixed(4)})`)}x.fillStyle=g;x.fillRect(0,0,W,H)}
 if(o.top){x.clearRect(0,0,W,o.top*S)}if(o.rim){const m=cv2(),y=m.getContext('2d');y.drawImage(v,0,0);y.globalCompositeOperation='destination-out';y.drawImage(v,-d*(o.rw||9),o.ry??7);y.globalCompositeOperation='source-in';y.fillStyle=o.rim;y.fillRect(0,0,W,H);x.globalAlpha=.85;x.drawImage(m,0,0);x.globalAlpha=1}
 raw(q=>{if(o.drop!==0){q.shadowColor='rgba(12,6,20,'+(o.drop||.55)+')';q.shadowBlur=34;q.shadowOffsetX=-d*12;q.shadowOffsetY=10}if(o.blur)q.filter=`blur(${o.blur}px)`;q.drawImage(v,0,0)})};
// draw on the head of a figure
const onHead=(x,y,k,o,f)=>wrap(x,y,k,{...o,ns:1},()=>{c.translate(0,62);c.rotate(o.t||0);c.translate(0,-62);f()});
const drop=(x,y,k,r)=>at(x,y,k,r,()=>sh('M0,-20 C10,-4 13,4 10,12 C6,20 -6,20 -10,12 C-13,4 -10,-4 0,-20Z','#a9e4fb',{b:2,e:3,w:2.6,on:()=>{c.fillStyle='rgba(255,255,255,.85)';c.fill(E(-3,6,2.4,5))}}));
const type=(s,x,y,z,a,m,b,al='center')=>{c.save();c.translate(x,y);c.font=`700 ${z}px Talk`;c.letterSpacing=z*.012+'px';c.textAlign=al;c.lineJoin='round';c.strokeStyle='#120d0b';for(let i=12;i>=0;i-=1.5){c.lineWidth=z*.168;c.strokeText(s,0,i)}c.fillStyle=G(0,-z*.72,0,0,[0,a],[.55,m],[1,b]);c.fillText(s,0,0);
 c.globalCompositeOperation='source-atop';c.restore()};
const title=()=>type('THE VIETNAM WAR',960,196,199,'#fff3a6','#ffd42e','#ffae12');
const TX={HistoryLite:[122,46],Simply_Explained:[105,42],Made_Simple:[124,46]},brand=k=>type(k.replace('_',' '),TX[k][1],1034,TX[k][0],'#ffffff','#ffffff','#f1ece0','left');
let sd=1;const rn=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
// irregular fireball with a smoke column, no two alike
const fire=(x,y,k,s,lean=0)=>{sd=s;c.save();c.translate(x,y);c.scale(k,k);const pf=[];for(let i=0;i<9;i++)pf.push([lean*i*16+(rn()-.5)*(110+i*9),-40-i*33,62+rn()*46-i*2]);
 c.fillStyle='#17120f';for(const[a,b2,r]of pf)c.fill(E(a,b2,r+6,r+6));for(const[a,b2,r]of pf){c.fillStyle='#5b2a2c';c.fill(E(a,b2,r,r))}for(const[a,b2,r]of pf){c.fillStyle='#7d3a30';c.fill(E(a+r*.14,b2+r*.2,r*.74,r*.7))}
 const N=22,q=[...Array(N)].map((_,i)=>[i/N*6.2832+(rn()-.5)*.16,(i%2?.62:1)*(.8+rn()*.45)]);for(const[r,col,o]of[[170,'#d8321c',7],[126,'#f7791c',0],[82,'#ffc02e',0],[42,'#fff2b8',0]]){c.beginPath();for(const[a,m]of q)c.lineTo(Math.cos(a)*r*m*1.12,Math.sin(a)*r*m*.86);c.closePath();if(o){c.lineWidth=o*2;c.strokeStyle='#17120f';c.stroke()}c.fillStyle=col;c.fill()}
 c.restore()};
const heliAt=(x,y,k,r,l,sh0,blurN=0)=>{const v=layer(()=>at(x,y,1,r,()=>{c.scale(l?-k:k,k);put(lay(l?'heliTN':'heliT',760,340,250,180,2.6,()=>{const P=CanvasRenderingContext2D.prototype,t=P.fillText;if(l)P.fillText=()=>{};heli();P.fillText=t}));c.fillStyle='rgba(24,16,20,.7)';c.fill(E(0,-142,440,8))}));const q=v.getContext('2d');q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-atop';q.fillStyle=sh0;q.fillRect(0,0,W,H);raw(z=>{if(blurN)z.filter=`blur(${blurN}px)`;z.drawImage(v,0,0)})};
const vig=a=>{c.fillStyle=RG(960,560,1240,[0,'rgba(0,0,0,0)'],[.66,'rgba(0,0,0,0)'],[1,`rgba(10,4,14,${a})`]);c.fillRect(0,0,1920,1080)};
const steam=(x,y)=>{for(const[a,h]of[[-52,62],[-8,84],[34,58]]){c.save();c.filter='blur(5px)';c.globalAlpha=.62;c.lineWidth=11;c.strokeStyle='#fffaf0';c.beginPath();c.moveTo(x+a,y);c.bezierCurveTo(x+a-26,y-h*.35,x+a+28,y-h*.62,x+a-4,y-h);c.stroke();c.restore()}};
const save=(n,v)=>{for(const k in TX){const w=cv2(),o=c;c=w.getContext('2d');c.filter='saturate(1.12) contrast(1.05)';c.drawImage(v,0,0);c.filter='none';c.lineJoin=c.lineCap='round';c.scale(S,S);title();brand(k);out[n+'_'+k]=w.toDataURL('image/png');c=o}};

// ============ 1. an army came. he is having lunch ============
{const v=mk();full(G(0,0,0,760,[0,'#8f2a35'],[.45,'#e0562a'],[.8,'#f79a3a'],[1,'#ffc765']));
 c.fillStyle='#ffd98a';c.fill(E(948,470,390,390));c.fillStyle='#ffe9b4';c.fill(E(948,470,345,345));
 c.fillStyle='#b5442f';c.beginPath();c.moveTo(-20,640);for(const[x,y]of[[110,520],[260,590],[430,480],[640,610],[960,640],[1270,600],[1470,500],[1660,585],[1830,470],[1960,560]])c.quadraticCurveTo(x-70,y,x,y+8);c.lineTo(1960,800);c.lineTo(-20,800);c.fill();
 fire(205,452,1.0,77,-.4);fire(1700,470,.74,1234,.8);
 heliAt(500,345,.50,-.09,0,'rgba(70,18,26,.52)');heliAt(1440,325,.62,.10,1,'rgba(70,18,26,.45)');heliAt(1420,470,.0001,0,1,'rgba(0,0,0,0)');
 // far away: only helmets, as one quiet mass
 for(let r=0;r<2;r++)for(let i=0;i<26;i++){c.fillStyle=r?'#7a4a2c':'#93502f';const x=i*78-20+r*38,y=668+r*26;c.beginPath();c.arc(x,y,34,Math.PI,0);c.lineTo(x+34,y+60);c.lineTo(x-34,y+60);c.fill()}
 c.fillStyle=G(0,680,0,1080,[0,'#c07a34'],[.35,'#8a6a2c'],[1,'#54491f']);c.fillRect(0,712,1920,380);
 const sol=(x,y,k,l,n,sk,f,hz,bl)=>lit(()=>act('gi',x,y,{k,l,n6:n,sk,br:9+n,f,ns:1,lk:f==='worry'?-9:0,t:l?-.03:-.05}),{x,r:120*k,dir:x<950?1:-1,haze:hz,rim:'rgba(255,205,120,.95)',rw:4*k,ry:3*k,blur:bl,drop:.35});
 for(const q of[[110,790,.82,0,1,'b','angry'],[395,780,.82,0,8,'c','flat'],[1500,780,.82,1,3,'b','worry'],[1775,790,.82,1,9,'d','angry']])sol(...q,'rgba(150,70,34,.40)',1.4);
 for(const q of[[-8,985,1.2,0,5,'c','angry'],[262,965,1.2,0,11,'b','worry'],[1398,960,1.18,1,14,'c','worry'],[1642,970,1.2,1,2,'b','angry'],[1915,985,1.2,1,6,'d','flat']])sol(...q,'rgba(120,58,30,.18)',0);
 for(const q of[[118,1235,1.62,0,4,'d','flat'],[455,1250,1.62,0,0,'b','shock'],[1535,1250,1.66,1,10,'b','worry'],[1850,1235,1.62,1,7,'c','angry']])sol(...q,null,0);
 c.fillStyle=RG(948,930,520,[0,'rgba(48,14,10,.62)'],[.5,'rgba(48,14,10,.34)'],[1,'rgba(48,14,10,0)']);c.fillRect(0,0,1920,1080);
 const F={k:2.46,ns:1,f:'flat',lk:3,t:-.03},fx=930,fy=1222;
 lit(()=>{act('farmer',fx,fy,F);onHead(fx,fy,F.k,F,()=>{for(const X of[33-27+2+3,33+27-3+3]){c.fillStyle='#d7a27b';c.fillRect(X-9,27.5,18,8.2);ink(`M${X-10},35.6 L${X+10},35.2`,3.4,K)}ink('M8,49 Q15,53 23,49',1.7,'rgba(70,35,25,.6)');ink('M52,48 Q59,52 67,47',1.7,'rgba(70,35,25,.6)')})},{x:fx,r:300,dir:1,rim:'#fff0b8',rw:9,ry:7,top:64,sh:'rgba(60,14,30,.30)',key:'rgba(255,225,150,.20)',drop:.75});
 steam(fx+40*2.46,fy-172*2.46+18);vig(.34);save('1',v)}

// ============ 2. how did a superpower struggle here? ============
{const v=mk();full(G(0,0,0,1080,[0,'#0a2142'],[1,'#071630']));
 // the map
 const z=1.0,ox=968,oy=640,lo=106.0,la=15.95,PX=l=>ox+(AX(l)-AX(lo))*z,PY=a=>oy+(AY(a)-AY(la))*z,mp0=f=>{c.save();c.translate(ox,oy);c.scale(z,z);c.translate(-AX(lo),-AY(la));f();c.restore()};
 c.lineWidth=2;c.strokeStyle='rgba(130,180,225,.13)';for(let l=90;l<128;l+=2){c.beginPath();c.moveTo(PX(l),0);c.lineTo(PX(l),1080);c.stroke()}for(let a=6;a<30;a+=2){c.beginPath();c.moveTo(0,PY(a));c.lineTo(1920,PY(a));c.stroke()}
 mp0(()=>{for(const[w,a]of[[64,.10],[42,.13],[22,.18]])for(const n in ASIA){c.lineWidth=w;c.strokeStyle=`rgba(70,130,185,${a})`;c.stroke(polys(ASIA[n],AX,AY))}
  for(const n in ASIA)if(n!=='Vietnam'){const q=polys(ASIA[n],AX,AY);c.fillStyle=n==='China'?'#4c4448':n==='Laos'?'#4b5a50':n==='Cambodia'?'#545244':'#465257';c.fill(q);c.lineWidth=5;c.strokeStyle='#0d1826';c.stroke(q)}
  sd=9;for(let i=0;i<46;i++){const x=AX(98+rn()*9),y=AY(13+rn()*11);c.lineWidth=2.6;c.strokeStyle='rgba(15,24,34,.45)';c.beginPath();c.moveTo(x-9,y+8);c.lineTo(x,y-8);c.lineTo(x+9,y+8);c.stroke()}});
 c.save();c.globalCompositeOperation='destination-over';c.restore();
 mp0(()=>{const q=VNP();c.save();c.shadowColor='rgba(0,0,0,.7)';c.shadowBlur=36;c.shadowOffsetX=12;c.shadowOffsetY=16;c.lineWidth=26;c.strokeStyle='#120d0b';c.stroke(q);c.restore();c.lineWidth=15;c.strokeStyle='#fff8e6';c.stroke(q);
  c.save();c.clip(q);c.fillStyle='#e5281f';c.fillRect(-900,-900,3900,AY(17)+900);c.fillStyle='#2f93f5';c.fillRect(-900,AY(17),3900,2000);
  c.lineWidth=26;c.strokeStyle='rgba(20,5,20,.20)';c.stroke(q);sd=21;for(const[l,a]of[[103.6,22.1],[104.7,21.9],[103.9,21.2],[105.2,22.6],[107.4,15.3],[107.9,14.3],[108.3,13.4],[108.2,12.2]]){const x=AX(l),y=AY(a);c.fillStyle='rgba(10,5,20,.26)';c.beginPath();c.moveTo(x-14,y+11);c.lineTo(x,y-13);c.lineTo(x+14,y+11);c.fill()}c.restore();c.lineWidth=3;c.strokeStyle='#120d0b';c.stroke(q)});
 // 17th parallel
 c.setLineDash([24,17]);c.lineCap='butt';for(const[w,q]of[[17,'#120d0b'],[9,'#fff8e6']]){c.lineWidth=w;c.strokeStyle=q;c.beginPath();c.moveTo(PX(105.2),PY(17));c.lineTo(PX(110.2),PY(17));c.stroke()}c.setLineDash([]);c.lineCap='round';
 // staff-map arrows: swallow tail, widening shaft, clean head
 const mil=(P,w0,w1,hw,hl,a,b2)=>{const q=u=>[0,1].map(i=>(1-u)*(1-u)*P[0][i]+2*u*(1-u)*P[1][i]+u*u*P[2][i]),dv=u=>{const e=[0,1].map(i=>2*(1-u)*(P[1][i]-P[0][i])+2*u*(P[2][i]-P[1][i])),m=Math.hypot(...e);return[e[0]/m,e[1]/m]};const len=Math.hypot(P[2][0]-P[0][0],P[2][1]-P[0][1]),ue=1-hl/len,L=[],Rr=[];for(let i=0;i<=24;i++){const u=ue*i/24,[x,y]=q(u),[dx,dy]=dv(u),w=mix(w0,w1,u)/2;L.push([x-dy*w,y+dx*w]);Rr.push([x+dy*w,y-dx*w])}const[ex,ey]=q(ue),[dx,dy]=dv(ue),[t0,t1]=dv(0),tl=[P[0][0]+t0*w0*.55,P[0][1]+t1*w0*.55];const g=new Path2D();L.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.lineTo(ex-dy*hw/2-dx*10,ey+dx*hw/2-dy*10);g.lineTo(...P[2]);g.lineTo(ex+dy*hw/2-dx*10,ey-dx*hw/2-dy*10);Rr.reverse().forEach(([x,y])=>g.lineTo(x,y));g.lineTo(...tl);g.closePath();
  c.save();c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=20;c.shadowOffsetY=9;c.lineWidth=20;c.strokeStyle='#120d0b';c.lineJoin='miter';c.miterLimit=3;c.stroke(g);c.restore();c.lineJoin='miter';c.miterLimit=3;c.lineWidth=10;c.strokeStyle='#fff8e6';c.stroke(g);c.fillStyle=G(P[0][0],P[0][1],P[2][0],P[2][1],[0,b2],[1,a]);c.fill(g);c.lineJoin='round'};
 mil([[PX(104.75),PY(19.3)],[PX(104.4),PY(15.8)],[PX(107.75),PY(13.0)]],38,56,122,92,'#ff3d2b','#a5130f');
 mil([[1375,872],[1290,900],[PX(109.0)-8,PY(12.1)+12]],40,60,126,92,'#4aa8ff','#1450a8');
 heliAt(1290,640,.25,.07,0,'rgba(104,146,190,.62)');
 c.fillStyle=G(0,0,1920,0,[0,'rgba(3,8,20,.62)'],[.30,'rgba(3,8,20,0)'],[.70,'rgba(3,8,20,0)'],[1,'rgba(3,8,20,.62)']);c.fillRect(0,0,1920,1080);
 const A={k:2.62,ns:1,gl:1,f:'sad',t:-.02},ax=305,ay=1272;
 lit(()=>{act('general',ax,ay,A);},{x:ax,r:290,dir:1,rim:'#dff0ff',rw:8,ry:6,sh:'rgba(8,14,44,.42)',key:'rgba(200,225,255,.12)',drop:.8});
 drop(64,560,2.0,.25);drop(92,742,2.6,.3);drop(548,752,2.7,-.35);
 const F={k:2.24,ns:1,l:1,f:'smug',t:-.03,lk:3},fx=1610,fy=1192;
 lit(()=>{act('farmer',fx,fy,F);onHead(fx,fy,F.k,F,()=>{ink('M-9,24 Q5,17 20,22',4.4,K,{taper:1});ink('M46,17 Q60,5 76,13',4.4,K,{taper:1})})},{x:fx,r:300,dir:-1,rim:'#fff0c4',rw:8,ry:6,sh:'rgba(8,14,44,.40)',key:'rgba(255,225,160,.16)',drop:.8});
 vig(.3);save('2',v)}

// ============ 3. he is not alone ============
{const v=mk();full(G(0,0,0,1080,[0,'#0a2a26'],[.5,'#2a6a4a'],[1,'#0b241c']));c.fillStyle=RG(1010,430,760,[0,'rgba(190,215,140,.62)'],[.55,'rgba(110,165,100,.25)'],[1,'rgba(20,70,50,0)']);c.fillRect(0,0,1920,1080);
 const leaf=(x,y,r,L,w,col,ed='#06140f')=>{c.save();c.translate(x,y);c.rotate(r);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(L*.42,-w,L,0);c.quadraticCurveTo(L*.42,w*.8,0,0);c.fillStyle=col;c.fill();c.lineWidth=5;c.strokeStyle=ed;c.stroke();c.lineWidth=3;c.strokeStyle='rgba(5,20,14,.45)';c.beginPath();c.moveTo(10,0);c.lineTo(L*.84,0);c.stroke();c.restore()};
 const trunk=(x,w,col,ed)=>{const g=new Path2D(`M${x-w*.42},-20 C${x-w*.5},400 ${x-w*.36},760 ${x-w*.85},1100 L${x+w*.85},1100 C${x+w*.38},760 ${x+w*.52},400 ${x+w*.44},-20Z`);c.fillStyle=col;c.fill(g);c.save();c.clip(g);c.fillStyle='rgba(0,0,0,.24)';c.fillRect(x-w,0,w*.72,1100);c.lineWidth=4;c.strokeStyle='rgba(0,0,0,.28)';for(let i=0;i<7;i++){c.beginPath();const a=x-w*.3+i*w*.11;c.moveTo(a,60+i*70);c.quadraticCurveTo(a+8,220+i*60,a-4,330+i*80);c.stroke()}c.restore();if(ed){c.lineWidth=7;c.strokeStyle=ed;c.stroke(g)}};
 for(const[x,w]of[[70,70],[330,46],[620,40],[1240,36],[1420,52],[1760,60]])trunk(x,w,'#1d5140');
 const fan=(x,y,n,L,w,cols,sp=.26,r0=-1.57)=>{for(let i=0;i<n;i++)leaf(x+(i-n/2)*9,y,r0+(i-(n-1)/2)*sp,L*(1-.05*Math.abs(i-(n-1)/2)),w,cols[i%cols.length])};
 const vc=(x,y,k,l,n,f,sh0,lk=5)=>lit(()=>act('farmer',x,y+230*k,{k,ns:1,l,n6:n,f,lk,t:-.02,nb:1}),{x,r:130*k,dir:x<1000?1:-1,haze:sh0,rim:'rgba(205,230,160,.8)',rw:3.6*k,ry:3*k,sh:'rgba(4,24,24,.45)',key:'rgba(210,230,150,.10)',drop:.4});
 const far='rgba(10,54,44,.52)',mid='rgba(10,46,38,.30)';
 vc(648,398,.62,0,3,'flat',far);vc(1500,470,.70,1,4,'angry',far);
 for(const x of[40,250,430,1440,1600])fan(x,800,5,300,44,['#1a5c43','#174f3b']);
 vc(1742,560,1.14,1,1,'flat',mid);trunk(1862,150,'#3a3526','#0b0f0a');
 fan(1660,930,5,270,50,['#22714c','#1b6043']);
 vc(1515,845,1.08,1,5,'smug',mid);
 fan(1400,1090,5,270,54,['#2b8354','#22714c'],.3);fan(1600,1100,5,215,54,['#22714c','#2b8354'],.3);
 trunk(20,150,'#3a3526','#0b0f0a');fan(150,1010,4,330,54,['#1f6b49','#1b6043'],.2);
 // the one he has not noticed
 vc(440,684,1.86,0,0,'smug',null,1);
 fan(250,1130,5,330,60,['#2b8354','#22714c'],.24);
 const Q={k:3.0,ns:1,sk:'d',f:'shock',br:12,t:-.05,n6:0},sx=1040,sy=1512;
 lit(()=>{const I0=ink;ink=(d,...q)=>typeof d==='string'&&d.startsWith('M-84,-6 C-88,44')?I0('M-84,-6 C-88,44 -40,92 12,98 C20,95 26,92 31,89',...q):I0(d,...q);act('gi',sx,sy,Q);ink=I0},{x:sx,r:330,dir:1,rim:'#fbffd8',rw:9,ry:7,sh:'rgba(8,30,34,.34)',key:'rgba(255,250,200,.18)',drop:.8});
 drop(768,770,2.6,.3);drop(1378,650,2.4,-.4);drop(1352,800,3.0,-.25);drop(1400,905,1.8,-.4);
 // dark leaves close to the lens
 {const w=layer(()=>{for(const[x,y,r,L,k]of[[-40,330,.35,330,60],[-40,420,.72,300,56],[1960,330,2.8,330,60],[1960,440,2.45,280,56],[1960,1110,-2.35,430,74],[1900,1130,-1.9,330,70],[1260,1130,-1.2,200,56],[1180,1130,-1.65,150,46]])leaf(x,y,r,L,k,'#0c2f24','#04100b')});raw(q=>{q.filter='blur(2.5px)';q.drawImage(w,0,0)})}
 vig(.42);save('3',v)}
return out});
const N={1:'Farmer',2:'Map',3:'Jungle'};for(const k in R)fs.writeFileSync(`${__dirname}/v2_${N[k[0]]}_${k.slice(2)}.png`,Buffer.from(R[k].split(',')[1],'base64'));await b.close()})()
