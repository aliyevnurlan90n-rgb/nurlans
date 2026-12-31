// the hook, 59 s. frame(t) draws one picture. READY = pictures loaded.
const cv=document.getElementById('c'),main=cv.getContext('2d');let c=main;const M=TL.M,LN=Object.fromEntries(TL.L.map(l=>[l.id,l]));
const T_=q=>{const m=/^([a-z]\w*?)([+-][\d.]+)?$/i.exec(q);return (m[1] in M?M[m[1]]:LN[m[1]].a)+(+m[2]||0)};
const E3=k=>1-Math.pow(1-Math.max(0,Math.min(1,k)),3),K=(t,t0,n=7)=>E3((t-t0)*30/n),mix=(a,b,k)=>a+(b-a)*k,IO=k=>{k=Math.max(0,Math.min(1,k));return k*k*(3-2*k)};
const lev=(id,t)=>{const l=LN[id];if(!l||t<l.a||t>l.b)return 0;return l.m[Math.floor((t-l.a)*30)]||0},on=(id,t)=>t>=LN[id].a&&t<LN[id].b;
const talk=(ids,t)=>{for(const i of ids)if(on(i,t)){const v=lev(i,t);return{o:v>.3,y:-7*v,r:Math.sin((t-LN[i].a)*7)*1.3}}return{o:false,y:0,r:0}};
// ---------- pictures
const SP={},Q={};const add=(n,s,q=1)=>Q[n]=[s,q];
const HV={n:{},no:{mouth:'open'},up:{brow:'up'},upo:{brow:'up',mouth:'open'},oh:{brow:'up',mouth:'o'},sad:{brow:'sad',mouth:'sad'},sado:{brow:'sad',mouth:'open'},mad:{brow:'mad'},mado:{brow:'mad',mouth:'open'},chew:{mouth:'chew',lx:0},smile:{brow:'up',mouth:'smile'},shut:{shut:1},side:{lx:-24,brow:'up'},down:{ly:12,brow:'up'},downo:{ly:12,brow:'up',mouth:'open'}};
for(const k in HV){add('sc_'+k,wrap(scoutHead(HV[k])),2);add('cp_'+k,wrap(capHead(HV[k])),2);add('pi_'+k,wrap(pirHead(HV[k])),1.4);add('pm_'+k,wrap(pirHead(HV[k],{beard:0,cloth:'#3f7d8a',patch:1,sk:'#e8bb98'})),1.4)}
add('px_mad',wrap(pirHead({brow:'mad',mouth:'sad'},{beard:0,cloth:'#a8742e',sk:'#c99069'})),1.4);add('px_down',wrap(pirHead({brow:'up',ly:12,mouth:'o'},{beard:0,cloth:'#a8742e',sk:'#c99069'})),1.4);
add('sc',wrap(scoutBody()),2.2);add('cp',wrap(capBody()),1.6);add('pi',wrap(pirBody()),1.4);add('pm',wrap(pirBody('#8a4b3a',0)),1.4);add('px',wrap(pirBody('#5a7391')),1.4);
const CZ={n:{},o:{open:1},read:{px:10,py:12},reado:{px:10,py:12,open:1},cam:{px:-3,py:2},smile:{mouth:'M546,576 C558,588 584,588 602,574'},back:{px:-20,py:0}};for(const k in CZ){const z=cz(CZ[k]);add('jc_'+k,z.head,2);if(k==='n')add('jc',z.body,2)}
for(let v=0;v<6;v++)add('so_'+v,wrap(solHead(v)),.9);add('so_l',wrap(solHead(2,{lx:-26,mouth:'flat'})),.9);add('so',wrap(solBody()+shield()),.9);
for(const [n,f,q] of [['room',room,1.5],['doorway',doorway,1],['door',door,1],['desk',desk,1.7],['hills',hills,1],['house',house,1.5],['sill',sill,1.5],['sign',sign,1.2],['boot',boot,1.5],['ship',ship,1.6],['deck',deck,1.5],['horse',horse,1.3],['hleg',hleg,1],['pear',pear,1.6],['note',note,1.4],['rope',rope,1.4]])add(n,f(),q);
const READY=(async()=>{await document.fonts.load('700 50px Talk');const font=await fetch('../../rest/talk.woff2').then(r=>r.arrayBuffer()).then(a=>btoa([...new Uint8Array(a)].map(x=>String.fromCharCode(x)).join(''))).catch(()=>null);
 await Promise.all(Object.entries(Q).map(async([n,[s,q]])=>{const b=/viewBox="([^"]+)"/.exec(s)[1].split(' ').map(Number);let u=s.replace(/ width="\d+" height="\d+"/,` width="${Math.round(b[2]*q)}" height="${Math.round(b[3]*q)}"`);if(font&&/font-family/.test(u))u=u.replace('<defs>',`<style>@font-face{font-family:Talk;font-weight:700;src:url(data:font/woff2;base64,${font})}</style><defs>`);
  const im=new Image();im.src='data:image/svg+xml;charset=utf8,'+encodeURIComponent(u);await im.decode();const L=[];let w=Math.round(b[2]*q),h=Math.round(b[3]*q),src=im;for(let i=0;i<4;i++){const k=document.createElement('canvas');k.width=w;k.height=h;const x=k.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(src,0,0,w,h);L.push(k);src=k;w=Math.max(1,w>>1);h=Math.max(1,h>>1)}SP[n]={b,q,L}}))})();
const D=(n,x=0,y=0,s=1,o)=>{const p=SP[n];if(!p)throw Error('no '+n);const m=c.getTransform(),e=Math.hypot(m.a,m.b)*s;let i=0;while(i<3&&p.q/2**(i+1)>=e)i++;c.imageSmoothingQuality='high';c.drawImage(p.L[i],x+(o?0:p.b[0]*s),y+(o?0:p.b[1]*s),p.b[2]*s,p.b[3]*s)};
const cam=(x,y,z,f)=>{c.save();c.translate(960,540);c.scale(z,z);c.translate(-x,-y);f();c.restore()};
const box=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)};
const grad=(y0,y1,a,b)=>{const g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,a);g.addColorStop(1,b);return g};
const line=(p,w,col=INK)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.beginPath();p();c.stroke()};
// ---------- a person: p={b,h,x,y,s,f,r,hr,hy,far,near,item,mid}. far/near = hand place in his own box, or 0 = hidden
function P(p){const s=p.s||.62;c.save();c.translate(p.x,p.y);if(p.r)c.rotate(p.r*Math.PI/180);c.scale(p.f?-s:s,s);c.translate(-475,-1084);
 const arm=(a,h,df)=>{if(h===0)return;line(()=>{if(!h){df();return}const dx=h[0]-a[0],dy=h[1]-a[1];c.moveTo(...a);c.quadraticCurveTo(a[0]+dx*.4,a[1]+dy*.45+(h[2]??70),h[0],h[1])},13.5);if(h&&h[3])h[3](h[0],h[1])};
 arm([606,770],p.far,()=>{c.moveTo(612,762);c.bezierCurveTo(644,800,658,846,652,898)});
 D(p.b);if(p.mid)p.mid();
 const nr=()=>arm([386,800],p.near,()=>{c.moveTo(386,800);c.bezierCurveTo(370,850,378,890,410,904);c.bezierCurveTo(444,914,480,900,512,876)});
 if(!p.nearTop)nr();
 c.save();c.translate(478+(p.hx||0),650+(p.hy||0));c.rotate((p.hr||0)*Math.PI/180);if(p.hs)c.scale(...p.hs);c.translate(-478,-650);D(p.h);c.restore();if(p.nearTop)nr();c.restore()}
const loc=(p,wx,wy)=>{const s=p.s||.62;let x=wx-p.x,y=wy-p.y;if(p.r){const a=-p.r*Math.PI/180,q=x*Math.cos(a)-y*Math.sin(a);y=x*Math.sin(a)+y*Math.cos(a);x=q}return[(p.f?-1:1)*x/s+475,y/s+1084]};
// ---------- words
function say(t,id,x,y,parts,size=62,o={}){const l=LN[id];if(t<l.a||t>l.b+(o.hold??.18)||TL.L.some(q=>q.a>l.a&&t>=q.a))return;let i=0;parts.forEach((p,j)=>{if(t>=l.a+p[0]*(l.b-l.a))i=j});const t0=l.a+parts[i][0]*(l.b-l.a);words(parts[i][1],x,y,size,mix(.82,1,K(t,t0,4)),o)}
function words(s,x,y,size,k=1,o={}){c.save();c.translate(x,y);c.scale(k,k);c.rotate((o.r||0)*Math.PI/180);c.font=`700 ${size}px Talk`;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';s.split('\n').forEach((q,i,a)=>{const yy=(i-(a.length-1)/2)*size*1.12;c.strokeStyle=o.edge||'#1a1410';c.lineWidth=size*.24;c.strokeText(q,0,yy);c.fillStyle=o.c||'#fff';c.fillText(q,0,yy)});c.restore()}
const tag=(t,a,b,s1,s2,x,y)=>{if(t<a||t>b)return;const k=K(t,a,7),e=K(t,b-.2,6),X=mix(-900,x,k)-e*1200;c.save();c.translate(X,y);c.font='700 74px Talk';let w=c.measureText(s1).width;if(s2){c.font='700 40px Talk';w=Math.max(w,c.measureText(s2).width);c.font='700 74px Talk'}w+=100;c.fillStyle='#1a1410';c.fillRect(-8,-8,w+16,(s2?160:112)+16);c.fillStyle='#f7efdb';c.fillRect(0,0,w,s2?160:112);c.fillStyle='#a3242c';c.fillRect(0,0,18,s2?160:112);c.fillStyle='#1a1410';c.textBaseline='middle';c.fillText(s1,52,60);if(s2){c.font='700 40px Talk';c.fillStyle='#a3242c';c.fillText(s2,54,122)}c.restore()};
// ---------- marching clock: a step every half second, HALT falls on a step
const W=t=>t<M.halt?t-M.halt:t<M.march?0:t-M.march,bob=(w,k=0)=>-13*Math.abs(Math.sin(w*2*Math.PI/1+k)),mv=t=>!(t>=M.halt&&t<M.march);
const boots=(x,y,s,w,k)=>{const a=Math.sin(w*2*Math.PI+k);for(const d of[-1,1]){const up=Math.max(0,d*a)*22*s*1.6;c.fillStyle='#5a3820';c.strokeStyle=INK;c.lineWidth=5*s;c.beginPath();c.roundRect(x+d*78*s-62*s+d*a*20*s,y-26*s-up,132*s,36*s,10*s);c.fill();c.stroke()}};
const soldier=(x,y,s,w,v,k=0,o={})=>{const b=mv0?bob(w,k)*s*1.4:0;if(o.spear)line(()=>{c.moveTo(x-128*s,y);c.lineTo(x-128*s,y-1130*s)},11*s,'#4a2f1e');if(o.spear){c.fillStyle='#9aa09c';c.strokeStyle=INK;c.lineWidth=4*s;c.beginPath();c.moveTo(x-128*s,y-1220*s);c.lineTo(x-104*s,y-1120*s);c.lineTo(x-152*s,y-1120*s);c.closePath();c.fill();c.stroke()}boots(x,y,s,w,k);P({b:'so',h:'so_'+v,x,y:y+b-8*s,s,far:0,near:0,hr:o.hr||0,f:o.f})};let mv0=true;
// ---------- INSIDE
const outside=(t)=>{box(1200,100,560,520,grad(120,560,'#a9d3e6','#e6eedd'));D('hills',900,180,.62);box(1200,470,560,130,'#c9ae78');mv0=mv(t);const w=W(t),sp=235,off=((w*300)%sp+sp)%sp,n=Math.floor(w*300/sp);for(let i=-2;i<5;i++)soldier(1130+i*sp+off,705,.56,w,(((i-n)*5)%6+6)%6)};
const inside=(t,f)=>{outside(t);D('room');f()};
const CX=840,CY=812;
const capt=(t,o={})=>{const k=talk(['c1','c2','c3','c4','c6'],t);P({b:'cp',x:CX,y:CY,s:.66,h:'cp_'+(o.face||'n')+(k.o?'o':''),hy:k.y,hr:k.r+(o.hr||0),far:o.far??0,near:o.near??0,f:o.f,nearTop:o.nt});D('desk',538,600,1)};
const S={};
S.a=t=>{const st=M.chew,mvR=K(t,T_('s2-.25'),9),sx=mix(mix(60,410,K(t,.02,8)),1225,mvR),k=talk(['s1','s2'],t),eat=t<T_('c1-.1');
 const z=mix(1,1.05,IO(t/3.7));cam(960,540,z,()=>inside(t,()=>{D('doorway',0,0);
  c.save();c.translate(70,120);const op=mix(1,.12,K(t,-.03,5));c.scale(op,1);D('door',-10,0);c.restore();
  capt(t,{face:eat?(t>.3?'up':'chew'):'mad',f:t<T_('s2'),near:eat?[560,640,60,(x,y)=>{c.save();c.translate(x,y);c.rotate(.5);D('pear',-65,-150,1.15);c.restore()}]:0,nt:1,far:t>T_('c1')&&t<T_('s2')?[830,640,-40]:0});
  if(!eat)D('pear',985,512,.55);
  const p={b:'sc',x:sx,y:905,s:.62,f:mvR>.4,h:'sc_'+(k.o?(t>T_('s2-.2')?'sado':'upo'):'up'),hy:k.y,hr:k.r+(mvR>0&&mvR<1?-8:0),r:t<.3?8*(1-K(t,.1,8)):0,far:t<T_('c1')?[760,600,-40]:undefined,near:t>T_('s2')?[170,680,-60]:undefined};
  if(t>T_('s2')){p.near=[180,660,-60]}P(p);
 }));
 say(t,'s1',800,900,[[0,'Sir!'],[.22,"Someone's\ninvading"],[.72,'ROME!']],84);say(t,'c1',1130,190,[[0,'Send the\nARMY!']],80);say(t,'s2',800,900,[[0,"The army's"],[.4,"The army's\nDOING it!"]],84)};
S.b=t=>{const st=M.chew,stop=t>st+.45,z=2.05+.1*IO((t-st)/1.3);cam(870,420,z,()=>inside(t,()=>{const b=stop?0:Math.sin(t*26)*5;capt(t,{face:!stop?'chew':t>st+.85?'up':'n',hy:b});if(t<0)0;D('pear',985,512,.55)}))};
S.c=t=>{const giv=T_('c2-.02'),k=talk(['c2','c3','c4'],t),wr=t<giv;const z=mix(1.28,1.4,IO((t-M.write)/6.5));cam(1000,500,z,()=>inside(t,()=>{
  const hand=wr?[740+Math.sin(t*60)*26,735+Math.cos(t*47)*7,40]:t<giv+.42?[mix(740,960,K(t,giv,7)),mix(735,640,K(t,giv,7)),30,(x,y)=>D('note',x-40,y-110,.95)]:t<T_('c4')?0:[790,520+Math.sin(t*9)*22,40];
  capt(t,{face:wr?'down':'n',far:hand,hr:wr?4:0});D('pear',985,512,.55);if(wr)D('note',905,560,.42);
  P({b:'sc',x:1230,y:905,s:.62,f:1,h:'sc_'+(t<giv+.4?'up':t>T_('c4')?'smile':'mad'),hy:t>giv+.5?-9*Math.abs(Math.sin((t-giv)*5))*(on('c3',t)||on('c4',t)?1:0):0,near:t>giv+.36?[410,840,30,(x,y)=>D('note',x-60,y-130,.8)]:undefined});
 }));
 say(t,'c2',800,920,[[0,'Get this to'],[.38,'Julius\nCaesar.']],80);say(t,'c3',800,920,[[0,'Take the\nfastest horse'],[.66,"we've got."]],74);say(t,'c4',800,920,[[0,'Ride day\nand night.'],[.42,"Don't stop,"],[.7,'for\nANYTHING.']],80)};
const ins=(t,t0,col,f)=>{box(0,0,1920,1080,col);const k=K(t,t0,5);c.save();c.translate(960,540);c.rotate((1-k)*-.05);for(let i=0;i<24;i++){c.save();c.rotate(i*Math.PI/12);c.fillStyle='rgba(255,255,255,.10)';c.beginPath();c.moveTo(0,0);c.lineTo(1500,-90);c.lineTo(1500,90);c.fill();c.restore()}c.restore();cam(960,540,mix(1.5,1,k)+(t-t0)*.06,f)};
S.d=t=>ins(t,M.drum,'#d0843c',()=>{const q=K(t,M.drum+.22,3);P({b:'sc',x:910,y:1930+ (q<1?(1-q)*26:0),s:2.35,h:'sc_mad',hs:[1,mix(1.035,1,q)],far:0,near:[mix(300,446,q),mix(760,640,q),70],nearTop:1})});
S.e=t=>ins(t,M.d2,'#4f8296',()=>{const q=K(t,M.d2+.2,3);P({b:'sc',x:960,y:1190,s:2.9,h:'sc_mad',far:0,near:[mix(300,420,q),mix(960,872,q),60]})});
S.f=t=>ins(t,M.d3,'#a3473a',()=>{const q=K(t,M.d3+.16,4),y=mix(-420,0,q),j=q>=1?Math.max(0,1-(t-M.d3-.29)*8)*14*Math.sin(t*90):0;box(-200,850,2400,500,'#7d5a3c');line(()=>{c.moveTo(-200,850);c.lineTo(2200,850)},8);D('boot',300,172+y+j,1.2);box(604,-700+y+j,364,1000,'#f0cfb4');line(()=>{c.moveTo(601,-700+y+j);c.lineTo(601,302+y+j);c.moveTo(971,-700+y+j);c.lineTo(971,302+y+j)},9);if(q>=.98){const g=K(t,M.d3+.29,9);c.globalAlpha=1-g*.9;for(const d of[-1,1])for(let i=0;i<3;i++){c.fillStyle='#d9c7a6';c.beginPath();c.arc(960+d*(430+g*170+i*50),830-i*22-g*30,34-i*7,0,7);c.fill()}c.globalAlpha=1}});
S.g=t=>{const go=K(t,M.step+.35,9),le=K(t,M.lean,6),k=talk(['s3'],t),x=mix(1225,1405,go);cam(mix(960,1120,IO((t-M.step)/2)),mix(540,470,IO((t-M.step)/2)),mix(1.05,1.3,IO((t-M.step)/2)),()=>inside(t,()=>{capt(t,{face:t>M.lean?'side':'smile',near:0});D('pear',985,512,.55);
  P({b:'sc',x,y:mix(905,800,le)-(go>0&&go<1?Math.sin(go*3.14)*26:0),s:.62,h:'sc_'+(k.o?'upo':t>M.lean?'up':'mad'),r:le*24,hy:k.y,far:[mix(700,840,le),mix(800,600,le),20,(X,Y)=>D('note',X-40,Y-140,.8)]})}));
 say(t,'s3',1130,110,[[0,'Julius?']],100,{hold:.1})};
// ---------- OUTSIDE
const HX=1190,HY=54,HS=.95;
const land=(sc,w)=>{box(-400,-300,2900,1100,grad(-100,620,'#8fc6e0','#eaf0dc'));const o=((sc*.12)%1920+1920)%1920;for(let i=-1;i<2;i++)D('hills',i*1920-o,330,1);box(-400,760,2900,700,grad(760,1080,'#cdb27c','#b3935c'));line(()=>{c.moveTo(-400,760);c.lineTo(2500,760)},4,'#8f7446')};
const horseAt=(x,y,s,w,walk)=>{const A=(px,k,back)=>{c.save();c.translate(x+px*s,y+400*s);c.rotate(walk?.34*Math.sin(w*2*Math.PI+k):0);if(back)c.filter='brightness(.72)';D('hleg',-62*s,0,s);c.filter='none';c.restore()};A(230,3.14,1);A(600,.2,1);D('horse',x,y,s);A(170,0);A(540,3.3)};
const rider=(t,X,Y,o={})=>{const s=o.s||.55,w=W(t),b=o.walk?Math.abs(Math.sin(w*2*Math.PI))*-7:0;
 // Caesar sits behind the horse's back, so his legs stay hidden
 const k=talk(['j1','j2','j3','j4','j5','j6','j7'],t),r=/^read/.test(o.face||'');const p={b:'jc',x:X,y:Y+b,s,h:'jc_'+(o.face||'')+(r?(k.o?'o':''):o.face?'':k.o?'o':'n'),hy:k.y,hr:k.r*.8+(o.hr||0),far:o.far,near:o.near,r:o.r,f:o.f};if(o.arm)p.far=[...loc(p,...o.arm),o.sag??40,o.item];
 P(p);horseAt(X-385*.6,Y-690+456,.6,w,o.walk)};
const winMan=(t,p,f)=>{c.save();c.beginPath();c.rect(900,-200,1200,HY+580*HS+200);c.clip();P({y:781,s:.6,f:1,...p});c.restore()};
const street=(t,sc,win,ride,front=true)=>{land(sc,0);const hx=HX-sc;c.save();c.translate(-sc,0);box(HX+170*HS,HY+240*HS,460*HS,340*HS,'#5a4030');c.restore();
 // back row of the army, far behind
 mv0=mv(t);const w=W(t);for(let i=0;i<9;i++)soldier(-330+i*140+((w*90)%140+140)%140,800,.3,w,(i*5)%6,0,{spear:1});
 D('house',hx,HY,HS);if(win)win(hx);D('sill',hx,HY,HS);ride();
 if(front){const sp=262,v=w*230,off=((v)%sp+sp)%sp,n=Math.floor(v/sp);for(let i=-2;i<9;i++){const id=(((i-n)*5)%6+6)%6,late=t>M.halt&&t<M.march&&i===2;let x=i*sp+off-120;if(late)x+=26*K(t,M.halt+.6,5);soldier(x,1262+(late&&t<M.halt+.75&&t>M.halt+.55?-16:0),.56,w,t>M.halt+.85&&t<M.march&&(i===1||i===3)?(i===1?2:'l'):id,0,{})}}};
const noteAt=(x,y,s=.62)=>D('note',x-75*s,y-120*s,s);
S.h=t=>{const t0=M.hand,gr=t0+.55,pull=t0+.95,k=K(t,pull,11),got=t>gr;const cx=mix(1375,980,k),cy=mix(330,520,k),z=mix(3.1,1.04,k);
 cam(cx,cy,z+.02*(t-t0),()=>street(t,0,()=>{const p={b:'sc',h:'sc_up',x:1530,y:781,s:.6,f:1,r:-15};winMan(t,{...p,far:got?undefined:[...loc(p,1262,430),20],near:0})},()=>{const a=got?[mix(1235,1130,K(t,pull,9)),mix(430,440,K(t,pull,9))]:[mix(1010,1226,K(t,t0+.3,7)),mix(640,430,K(t,t0+.3,7))];rider(t,900,690,{face:'n'.replace('n','smile'),arm:a,sag:got?50:30});noteAt(got?a[0]+26:1250,got?a[1]:428)}))};
S.i=t=>{const z=mix(1.62,1.78,IO((t-T_('j1'))/3));const rd=t<T_('j1')+2.45;cam(1010,430,z,()=>street(t,0,()=>winMan(t,{b:'sc',h:'sc_up',x:1560,r:-6,near:0,far:0}),()=>{const a=rd?[1080,420]:[1100,560];rider(t,900,690,{face:rd?'read':undefined,arm:a,item:0});noteAt(a[0]+24,a[1],.7)}));
 say(t,'j1',620,950,[[0,'“Please stop'],[.33,'“Please stop\nthe army'],[.66,'immediately.”']],80);say(t,'j2',620,950,[[0,'Certainly.']],92,{hold:.05})};
S.j=t=>{const hl=t>=M.halt,k=K(t,M.halt,8),sh=hl&&t<M.halt+.3?Math.sin(t*120)*16*(1-(t-M.halt)/.3):0;cam(mix(960,960,k),mix(400,560,k)+sh,mix(1.85,1,k),()=>street(t,0,()=>winMan(t,{b:'sc',h:'sc_'+(hl?'oh':'up'),x:1560,r:-6,near:0,far:0}),()=>rider(t,900,690,{near:[250,430,-30],f:1,far:0,hr:0})));
 if(t<M.halt+.75)words('HALT!',hl?470:1450,hl?210:200,mix(120,190,K(t,T_('j3'),5)),1,{c:'#ffe08a',r:-4})};
S.k=t=>{const t0=M.pear,fall=t0+.72,roll=IO((t-t0-.1)/.62),y0=512,dy=t>fall?Math.min(355,1500*(t-fall)**2):0,land=t0+1.21;cam(960,560,1.42+.03*(t-t0),()=>inside(t,()=>{capt(t,{face:t>fall?'down':'side'});
  c.save();c.translate(1016+roll*122+(t>land?Math.min(1,(t-land)*5)*30:0),y0+58+dy);c.rotate(roll*3.3+(t>fall?(Math.min(t,land)-fall)*4:0));D('pear',-38,-55,.55);c.restore();}))};
S.l=t=>{const sy=t>=M.march,m=Math.max(0,t-M.march),sc=IO(m/1.0)*330*m;const giv=t>M.back,k=K(t,M.back+.12,7),done=t>M.back+.55,kc=talk(['c5'],t);
 cam(mix(1110,1080,IO((t-M.out)/4)),500,mix(1.24,1.3,IO((t-M.out)/4)),()=>street(t,0,()=>{winMan(t,{b:'sc',h:'sc_'+(t>T_('j5')?'oh':'smile'),x:1690,near:0,far:0});const p={b:'cp',x:1500,y:792,s:.62,f:1};winMan(t,{...p,h:'cp_'+(kc.o?'upo':sy?'oh':done?'n':'smile'),hy:kc.y,hr:kc.r,near:0,far:done?[...loc(p,1330,520),30]:0});if(done)noteAt(1322,500,.62)},()=>{const a=[mix(1080,1290,k),mix(570,500,k)];c.save();c.translate(sc,0);rider(t,900,690,{walk:sy,face:t<T_('j4')?'smile':undefined,arm:done?undefined:a});if(!done)noteAt(a[0]+22,a[1],.62);c.restore()}));
 say(t,'c5',1500,92,[[0,'Oh!'],[.4,'Thank you.']],84);say(t,'j4',400,190,[[0,"You're very\nwelcome."]],80);say(t,'j5',385,200,[[0,'Carry on!']],104,{c:'#ffe08a'})};
S.m=t=>{const t0=M.study,z=mix(1.55,1.75,IO((t-t0)/4)),af=t>LN.c6.b+.35;cam(930,470,z,()=>inside(t,()=>{P({b:'sc',x:1235,y:905,s:.62,f:1,h:'sc_'+(t>LN.c6.b+.55?'down':'up'),near:0,far:0,hr:t>LN.c6.b+.55?6:0});capt(t,{face:af?'n':'down',hr:af?0:5,far:[730,730,60],near:[520,716,60]});D('note',830,500,.66)}));
 say(t,'c6',560,860,[[0,'I should have put'],[.55,'“PERMANENTLY.”']],80)};
// ---------- along the army
const TX=i=>i*236;
S.n=t=>{const t0=M.track,w=W(t),go=IO((t-t0)/(M.front-t0-.15)),zz=IO((t-M.front+.1)/1.1),x=mix(700,4330,go),z=mix(1.12,1.72,zz)+.04*Math.max(0,t-M.front-1),v=w*130;mv0=true;const cy=mix(590,440,zz);
 box(0,0,1920,1080,grad(0,700,'#8fc6e0','#eaf0dc'));c.save();c.translate(960,540);c.scale(z,z);c.translate(-960,-cy);land((x*3+v*3));
 const ox=x-960,vis=X=>X>ox-300&&X<ox+2200;c.translate(-ox,0);
 for(let i=-2;i<48;i++){const X=i*92+20;if(vis(X)&&X<4260)soldier(X,778,.27,w,(i*5+36)%6,0,{spear:1})}
 for(let i=-2;i<34;i++){const X=i*130+60;if(vis(X)&&X<4180)soldier(X,840,.38,w,(i*7+36)%6,0,{spear:1})}
 const sx=2700-(t-t0)*130;D('sign',sx,262,1.05);
 for(let i=-1;i<17;i++){const X=TX(i);if(vis(X)&&X<4000){soldier(X,1000,.56,w,i===5?3:i===10?5:[0,1,4,0,2][((i%5)+5)%5]);if(i===5)words('z',X+70+((t*50)%60),610-((t*60)%90),46,1);}}
 const cl=t>T_('n3')+3.0;c.save();c.translate(4330-900,90);rider(t,900,690,{walk:1,face:cl?'cam':'n'});c.restore();c.restore();
 const q1=T_('n3')+3.05,q2=T_('n3')+3.72;if(t>q1)words('HIM ✓'.replace(' ✓',''),1500,330,150,K(t,q1,5),{c:'#ffe08a',r:-4});if(t>q2){words('ROME',1500,510,150,K(t,q2,5),{c:'#f2ece0',r:3});const k=K(t,q2+.28,5);if(k>0)line(()=>{c.moveTo(1290,535);c.lineTo(1290+420*k,535-46*k)},24,'#c02a2a')}};
// ---------- boots become oars, then the ship and the title
const sea=(t,y,h)=>{for(let i=0;i<4;i++){c.fillStyle=['#3f86a3','#357890','#2c6a82','#235a70'][i];c.beginPath();const yy=y+i*52;c.moveTo(-900,yy);for(let x=-900;x<=2900;x+=40)c.lineTo(x,yy+Math.sin(x*.012+t*(1.7-i*.3)+i*2)*9);c.lineTo(2900,1700);c.lineTo(-900,1700);c.fill();line(()=>{for(let x=-900;x<=2900;x+=40)c.lineTo(x,yy+Math.sin(x*.012+t*(1.7-i*.3)+i*2)*9)},3,'rgba(255,255,255,.35)')}};
const swing=t=>.42*Math.sin((t-M.oars)*2*Math.PI);
S.o=t=>{const oar=t>=M.oars,k=K(t,M.title-.1,16),a=swing(t);cam(960-Math.max(0,t-M.title-.4)*26,mix(860,500,k),mix(2.2,.98,k)+Math.max(0,t-M.title-.4)*.012,()=>{
 if(!oar){box(-900,-300,3700,1310,grad(500,1010,'#a9d3e6','#eaf0dc'));box(-900,985,3700,900,'#c2a470');line(()=>{c.moveTo(-900,985);c.lineTo(2900,985)},3,'#8f7446');
  for(const bk of[1,0])for(let i=-1;i<11;i++){const x=470+i*109+(bk?30:0);c.save();c.translate(x,752);c.rotate(bk?-a:a);c.fillStyle=bk?'#b98a66':'#e8bb98';c.strokeStyle=INK;c.lineWidth=4;c.beginPath();c.roundRect(-17,0,34,250,8);c.fill();c.stroke();c.fillStyle=bk?'#4a2f1c':'#7a4c2a';c.beginPath();c.moveTo(-20,196);c.lineTo(20,196);c.lineTo(22,232);c.quadraticCurveTo(58,236,60,262);c.lineTo(-22,262);c.closePath();c.fill();c.stroke();c.restore()}
  for(let i=-2;i<12;i++){const x=470+i*109;c.fillStyle='#b4643c';c.strokeStyle=INK;c.lineWidth=4;c.beginPath();c.moveTo(x-50,500);c.lineTo(x+50,500);c.lineTo(x+54,784);c.lineTo(x-54,784);c.closePath();c.fill();c.stroke();for(const d of[-26,0,26])line(()=>{c.moveTo(x+d,700);c.lineTo(x+d,784)},3);c.fillStyle='#9a9d98';c.fillRect(x-48,600,96,84);line(()=>{c.moveTo(x-50,684);c.lineTo(x+50,684)},4)}}
 else{box(-900,-600,3700,2300,grad(-100,760,'#7fbcd9','#f3ead0'));c.fillStyle='#fff3c4';c.beginPath();c.arc(1640,190,80,0,7);c.fill();const b=Math.sin(t*1.6)*5;c.save();c.translate(960,b);c.rotate(Math.sin(t*1.1)*.006*k);c.translate(-960,0);D('ship');
  const q=K(t,M.title+.1,8);c.save();c.beginPath();c.rect(455,100,1010,500);c.clip();if(t>M.title-.1){c.textAlign='center';c.textBaseline='middle';c.save();c.translate(960,268);c.scale(q,q);c.font='700 124px Talk';c.fillStyle='#a3242c';c.strokeStyle=INK;c.lineWidth=14;c.lineJoin='round';c.strokeText('JULIUS CAESAR',0,0);c.fillText('JULIUS CAESAR',0,0);c.restore();const q2=K(t,M.title+.55,6);c.save();c.translate(960,388);c.scale(mix(2.2,1,q2),mix(2.2,1,q2));c.globalAlpha=q2;c.font='700 62px Talk';c.fillStyle=INK;c.fillText('THE MAN WHO BROKE ROME',0,0);c.restore()}c.restore();
  for(let i=0;i<10;i++){const x=470+i*109;c.save();c.translate(x,760);c.rotate(a);c.fillStyle='#c79a5e';c.strokeStyle=INK;c.lineWidth=4;c.beginPath();c.roundRect(-10,-6,20,190,6);c.fill();c.stroke();c.beginPath();c.roundRect(-20,150,40,110,12);c.fill();c.stroke();c.restore();c.fillStyle='#3a2415';c.beginPath();c.arc(x,760,17,0,7);c.fill()}
  c.restore();c.save();c.globalAlpha=.94;sea(t,900,0);c.restore()}})};
// ---------- the pirates
const PT0=T_('n4')+1.75;
S.p=t=>{const r=K(t,M.rope,9),k7=T_('j6'),cu=t>k7&&t<T_('j7')-.12,fin=t>=T_('j7')-.12,fall=T_('j7')+LN.j7.b-LN.j7.a+.35,fd=t>fall;const kp=talk(['p1'],t);
 let cx=mix(690,960,r),cy=mix(560,560,r),z=mix(1.42,1.04,r);if(cu){cx=1330;cy=560;z=1.75}if(fin){cx=1000;cy=570;z=1.1+.02*(t-T_('j7'))}
 cam(cx,cy,z,()=>{box(-300,-300,2600,1000,grad(-100,520,'#7fbcd9','#f3ead0'));box(-300,470,2600,300,'#3f86a3');for(let i=0;i<9;i++)line(()=>{const x=-200+i*270+Math.sin(t+i)*14,y=500+i%3*28;c.moveTo(x,y);c.quadraticCurveTo(x+45,y-12,x+90,y)},4,'rgba(255,255,255,.4)');D('deck');
  const dn=fd&&t>fall+.3,ey=dn?'down':0;const st=t>M.rope,nq=t-(T_('n4')+2.35),sk=nq>0&&nq<1.1?Math.sin(nq*17)*9*Math.min(1,(1.1-nq)*4):0;
  P({b:'px',h:'px_'+(ey||'mad'),x:240,y:905,s:.58,hr:sk*.9});
  P({b:'pm',h:'pm_'+(ey?'down':t>T_('j6')?'oh':'mad'),x:930,y:910,s:.58,hr:-sk});
  P({b:'pi',h:'pi_'+(kp.o?'mado':ey?'down':t>T_('j7')?'up':'mad'),x:590,y:985,s:.7,hy:kp.y,hr:kp.r+sk,far:on('p1',t)?[840,620,-30]:undefined});
  if(st||r>0){const q=mix(1.7,1,K(t,M.rope+.12,5)),fy=fd?Math.min(1,((t-fall)/.24)**2):0;P({b:'jc',h:'jc_'+(on('j6',t)||on('j7',t)?(talk(['j6','j7'],t).o?'o':'n'):fd&&t>fall+.75?'cam':t<M.rope+.5?'back':'n'),x:1330,y:960,s:.62,f:1,hy:talk(['j6','j7'],t).y,far:fy>.5?undefined:0,near:fy>.5?undefined:0,mid:()=>{c.save();c.translate(476,mix(780,1040,fy));c.scale(mix(q,1.12,fy),mix(1,.36,fy));c.translate(-476,-780);D('rope');c.restore()}})}
 });
 tag(t,PT0+.25,M.rope-.02,'PIRATES','ABOUT 25 YEARS EARLIER',90,840);
 say(t,'p1',620,150,[[0,"We've"],[.3,"We've\nKIDNAPPED you!"]],86);say(t,'j6',960,120,[[0,'Yes.']],120,{hold:.25});say(t,'j7',820,140,[[0,"You're doing\nit wrong."]],88,{hold:.3})};
const SH=[[0,'a'],[M.chew,'b'],[M.write,'c'],[M.drum,'d'],[M.d2,'e'],[M.d3,'f'],[M.step,'g'],[M.hand,'h'],[T_('j1')-.05,'i'],[T_('j3')-.05,'j'],[M.pear,'k'],[M.out,'l'],[M.study,'m'],[M.track,'n'],[M.feet,'o'],[PT0,'p']];
// fast moments get real motion blur
const FA=[[0,9],[T_('s2-.25'),9],[M.drum,5],[M.d2,5],[M.d3,9],[M.step+.35,9],[M.lean,6],[M.hand+.95,11],[M.halt,8],[M.title-.1,14],[M.rope,9]];
const off=document.createElement('canvas');off.width=1920;off.height=1080;const oc=off.getContext('2d');
function one(t,i){c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.fillStyle='#000';c.fillRect(0,0,1920,1080);S[SH[i][1]](t);tag(t,M.hand+1.25,T_('j1')+1.7,'JULIUS CAESAR','ROMAN GENERAL',90,110)}
function frame(t){let i=0;while(i<SH.length-1&&t>=SH[i+1][0]-1e-4)i++;const f=FA.some(([a,n])=>t>a&&t<a+n/30);if(!f){c=main;one(t,i);return}const N=7;main.setTransform(1,0,0,1,0,0);for(let j=0;j<N;j++){c=oc;one(Math.max(SH[i][0],t+(j/N-.5)*.7/30),i);main.globalAlpha=1/(j+1);main.drawImage(off,0,0)}main.globalAlpha=1;c=main}
