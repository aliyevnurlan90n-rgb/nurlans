// painted rooms: depth, soft light, no black outlines, so the people stand out. Drawn once, then used as a picture
let RS=7;const rnd=()=>{RS=(RS*16807)%2147483647;return RS/2147483647};
const hx=(h,k)=>{const n=parseInt(h.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(k>=0?v+(255-v)*k:v*(1+k))));return`rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`};
const gL=(x0,y0,x1,y1,...s)=>{const g=c.createLinearGradient(x0,y0,x1,y1);s.forEach(([k,v])=>g.addColorStop(k,v));return g},gR=(x,y,r,...s)=>{const g=c.createRadialGradient(x,y,0,x,y,r);s.forEach(([k,v])=>g.addColorStop(k,v));return g};
const pf=(L,f)=>{c.beginPath();poly(L);c.fillStyle=f;c.fill()};
const clr0=q=>{if(q[0]==='r')return q.replace('rgb(','rgba(').replace(')',',0)');const h=q.length<6?[...q.slice(1)].map(x=>x+x).join(''):q.slice(1),n=parseInt(h,16);return`rgba(${n>>16},${n>>8&255},${n&255},0)`};
const soft=(x,y,w,h,col,a)=>{c.save();c.translate(x,y);c.scale(w,h);c.globalAlpha=a;const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,col);g.addColorStop(1,clr0(col));c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();c.globalAlpha=1};
// Rome in the sun, seen from a window
const view9=(x,y,w,h)=>{c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.translate(x,y);c.scale(w/360,h/330);box(0,0,360,330,gL(0,0,0,230,[0,'#6fb0d8'],[.55,'#bfdfe6'],[1,'#ffe7bd']));soft(250,170,200,150,'#fff3c8',.9);
 for(const [a,b,s] of [[70,50,1],[210,34,.8],[300,78,1.1],[130,92,.7]])for(const [d,e,r] of [[-30,4,17],[-10,-6,22],[14,-2,19],[34,5,14]]){c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.ellipse(a+d*s,b+e*s,r*1.3*s,r*.72*s,0,0,7);c.fill()}
 const hill=(Y,a,col,f=.02,o=0)=>{c.beginPath();c.moveTo(0,330);for(let i=0;i<=360;i+=6)c.lineTo(i,Y-Math.sin(i*f+o)*a-Math.sin(i*f*2.3+o)*a*.3);c.lineTo(360,330);c.fillStyle=col;c.fill()};
 hill(176,16,'#a9c3cf',.017,1);hill(194,12,'#a3bfae',.023,3);
 // aqueduct
 c.fillStyle='#d9c7a8';c.fillRect(0,178,190,9);for(let i=0;i<12;i++){c.fillRect(i*16,186,5,26)}c.fillStyle='#c4b08f';c.fillRect(0,185,190,2);
 hill(222,20,'#93ad78',.018,4.4);
 const hs=(a,b,s,k)=>{c.fillStyle=['#f0dfc0','#e8cfa8','#f5e8d0'][k%3];c.fillRect(a,b-14*s,20*s,14*s);c.fillStyle='rgba(120,80,50,.22)';c.fillRect(a+13*s,b-14*s,7*s,14*s);pf([[a-2*s,b-14*s],[a+10*s,b-22*s],[a+22*s,b-14*s]],['#c9744c','#d5855a','#b9623f'][k%3]);c.fillStyle='rgba(80,50,40,.5)';c.fillRect(a+5*s,b-9*s,3*s,5*s)};
 const tp=(a,b,w,h,n)=>{c.fillStyle='#fbf3df';c.fillRect(a-w/2,b-h,w,h);c.fillStyle='rgba(150,110,70,.35)';for(let i=0;i<n;i++)c.fillRect(a-w/2+w*(i+.62)/n,b-h+3,w/n*.42,h-3);pf([[a-w/2-5,b-h],[a,b-h-w*.27],[a+w/2+5,b-h]],'#f3dfb4');pf([[a-w/2+6,b-h-2],[a,b-h-w*.21],[a+w/2-6,b-h-2]],'#d98f56');c.fillStyle='#e5d3ad';c.fillRect(a-w/2-7,b,w+14,5)};
 for(let i=0;i<46;i++){const a=rnd()*350-8,d=Math.sin(a*.018+4.4)*20+Math.sin(a*.0414+4.4)*6;hs(a,226-d+rnd()*22,.55+rnd()*.25,i)}
 tp(176,203,92,44,7);tp(78,226,54,27,5);tp(282,232,60,30,5);
 hill(262,10,'#7d9c5f',.02,2);for(let i=0;i<26;i++)hs(i*15-6+rnd()*6,272+rnd()*12,.9+rnd()*.3,i);
 for(let i=0;i<17;i++){const a=rnd()*350,b=270+rnd()*26,s=.8+rnd()*.7;c.fillStyle=i%2?'#4f7148':'#5d8152';c.beginPath();c.ellipse(a,b-20*s,5*s,21*s,0,0,7);c.fill()}
 hill(306,7,'#6c8d50',.03,0);c.fillStyle='rgba(255,236,190,.16)';c.fillRect(0,0,360,330);c.restore()};
const mkRoom=o=>{const Q=2,k=document.createElement('canvas');k.width=1920*Q;k.height=1140*Q;const keep=c;c=k.getContext('2d');c.scale(Q,Q);c.translate(0,30);RS=o.seed||7;
 const L=150,R=1770,Tp=52,B=700,vx=960,vy=430,f=(vx)/(vx-L),out=(x,y)=>[vx+(x-vx)*f,vy+(y-vy)*f],W=o.wall,DD=o.dado,dy=505;
 // back wall: plaster
 box(0,-30,1920,1140,W);box(L,Tp,R-L,B-Tp,gL(0,Tp,0,B,[0,hx(W,-.1)],[.35,hx(W,.1)],[1,W]));for(let i=0;i<240;i++)soft(L+rnd()*(R-L),Tp+rnd()*470,40+rnd()*130,20+rnd()*70,rnd()>.5?'#fff':hx(W,-.5),.05);
 for(let i=0;i<900;i++){c.fillStyle=rnd()>.5?'rgba(255,255,255,.16)':'rgba(90,60,30,.10)';c.fillRect(L+rnd()*(R-L),Tp+rnd()*(dy-Tp),1+rnd()*2.4,1+rnd()*2.4)}
 // painted frames on the wall
 const fr=(x,y,w,h)=>{box(x,y,w,h,hx(o.panel,0));box(x,y,w,h,gL(x,y,x+w,y+h,[0,'rgba(255,255,255,.18)'],[1,'rgba(70,30,20,.14)']));c.strokeStyle=hx(o.gold,-.18);c.lineWidth=7;c.strokeRect(x,y,w,h);c.strokeStyle=hx(o.gold,.25);c.lineWidth=3;c.strokeRect(x-2,y-2,w,h);c.strokeStyle='rgba(255,240,205,.55)';c.lineWidth=2;c.strokeRect(x+16,y+16,w-32,h-32);
  const n=Math.round((w-50)/26);for(let i=0;i<=n;i++){const u=i/n,X=x+30+(w-60)*u,Y=y+44+Math.sin(u*Math.PI)*34;c.save();c.translate(X,Y);c.rotate(i*2.1);c.fillStyle=i%2?'rgba(120,140,80,.75)':'rgba(150,165,100,.7)';c.beginPath();c.ellipse(0,0,12,5,0,0,7);c.fill();c.restore();if(i%3===1){c.fillStyle='rgba(215,130,90,.85)';c.beginPath();c.arc(X,Y+5,5,0,7);c.fill()}}};
 for(const p of o.frames||[])fr(...p);
 // lower wall
 box(L,dy,R-L,B-dy,gL(0,dy,0,B,[0,hx(DD,.08)],[1,hx(DD,-.16)]));for(let i=0;i<70;i++)soft(L+rnd()*(R-L),dy+rnd()*190,40+rnd()*120,10+rnd()*30,rnd()>.5?'#fff':'#200',.05);
 for(let x=L+30;x<R-60;x+=180){c.strokeStyle='rgba(255,235,200,.28)';c.lineWidth=3;c.strokeRect(x,dy+36,150,B-dy-78)}
 box(L,dy-12,R-L,16,hx(o.gold,.3));box(L,dy+4,R-L,5,hx(o.gold,-.25));box(L,dy+9,R-L,14,'rgba(40,10,0,.13)');box(L,B-26,R-L,26,hx(DD,-.34));box(L,B-28,R-L,4,hx(DD,.25));box(L,Tp,R-L,20,hx(o.gold,.34));box(L,Tp+20,R-L,5,hx(o.gold,-.2));box(L,Tp+25,R-L,26,gL(0,Tp+25,0,Tp+51,[0,'rgba(50,25,10,.22)'],[1,'rgba(50,25,10,0)']));
 // side walls
 for(const s of [L,R]){const e=q=>out(s,q),A=(a,b,col)=>pf([[s,a],e(a),e(b),[s,b]],col),sh=s===L?-.2:-.1;A(Tp,B,gL(s,0,s===L?0:1920,0,[0,hx(W,sh-.1)],[1,hx(W,sh+.04)]));A(dy,B,gL(s,0,s===L?0:1920,0,[0,hx(DD,sh-.18)],[1,hx(DD,sh-.04)]));A(dy-12,dy+4,hx(o.gold,.02));A(Tp,Tp+20,hx(o.gold,.05));A(B-26,B,hx(DD,-.5))}
 // ceiling with beams
 pf([[L,Tp],[R,Tp],out(R,Tp),out(L,Tp)],'#5d4430');for(let i=0;i<9;i++){const x=L+(R-L)*(i+.5)/9;pf([[x-16,Tp],[x+16,Tp],out(x+16,Tp),out(x-16,Tp)],'#7d5d40')}
 // floor: stone tiles in perspective
 const F=o.floor,N=15;for(let r=0;r<8;r++){const a=1*Math.pow(1.145,r),b=Math.pow(1.145,r+1),y0=vy+(B-vy)*a,y1=vy+(B-vy)*b;for(let i=-8;i<N+8;i++){const x0=L+(R-L)*i/N,x1=L+(R-L)*(i+1)/N,P=(x,a)=>vx+(x-vx)*a,v=(rnd()-.5)*.1+((i+r)%2?-.07:.05);pf([[P(x0,a),y0],[P(x1,a),y0],[P(x1,b),y1],[P(x0,b),y1]],hx(F,v));c.strokeStyle='rgba(90,60,35,.22)';c.lineWidth=2;c.stroke()}}
 for(let i=0;i<60;i++)soft(rnd()*1920,B+rnd()*400,60+rnd()*160,10+rnd()*30,rnd()>.5?'#fff':'#421',.06);
 box(0,B,1920,120,gL(0,B,0,B+120,[0,'rgba(60,30,12,.34)'],[1,'rgba(60,30,12,0)']));
 if(o.rug){const r=o.rug;const P=(x,y)=>{const a=(y-vy)/(B-vy);return[vx+(x-vx)*a,y]};const qd=(m,n,col)=>pf([P(r[0]+m,r[2]+n),P(r[1]-m,r[2]+n),P(r[1]-m,r[3]-n*1.7),P(r[0]+m,r[3]-n*1.7)],col);qd(-5,-3,'rgba(50,25,10,.22)');qd(0,0,r[4]);qd(16,9,hx(o.gold,.1));qd(24,13,hx(r[4],-.16));qd(60,30,hx(r[4],.1));for(let i=0;i<34;i++){const u=i/33,X=r[0]+(r[1]-r[0])*u;for(const Y of [r[2],r[3]]){const q=P(X,Y);c.strokeStyle=hx(o.gold,.25);c.lineWidth=3;c.beginPath();c.moveTo(...q);c.lineTo(q[0],q[1]+(Y===r[2]?-7:11));c.stroke()}}}
 // window: a deep hole in the wall, view, light
 const [x,y,w,h]=o.win;soft(x+w/2,y+h/2,w*1.3,h*1.2,'#fff2cc',.55);box(x-26,y-26,w+52,h+52,hx(W,.38));box(x-26,y-26,w+52,6,hx(W,-.12));box(x-12,y-12,w+24,h+24,hx(W,-.24));pf([[x-12,y-12],[x,y],[x,y+h],[x-12,y+h+12]],hx(W,-.34));pf([[x+w+12,y-12],[x+w,y],[x+w,y+h],[x+w+12,y+h+12]],hx(W,.3));view9(x,y,w,h);box(x+w/2-5,y,10,h,'#8a6242');box(x+w/2-5,y,3,h,'#b58a62');box(x,y+h*.36,w,9,'#8a6242');box(x,y+h*.36,w,3,'#b58a62');
 box(x-44,y+h+14,w+88,24,hx(W,.5));box(x-44,y+h+34,w+88,7,hx(W,-.26));box(x-36,y+h+41,w+72,18,'rgba(50,25,10,.16)');
 if(o.cur){box(x-70,y-54,w+140,9,'#6e4a2c');for(const s of [0,1]){const X=s?x+w+2:x-62,C=o.cur;for(let i=0;i<6;i++){const a=X+i*10.5;c.beginPath();c.moveTo(a,y-48);c.bezierCurveTo(a+(s?6:-6),y+h*.4,a+(s?12:-12),y+h*.7,a+(s?4:-4),y+h+66);c.lineTo(a+12+(s?4:-4),y+h+66);c.bezierCurveTo(a+12+(s?12:-12),y+h*.7,a+12+(s?6:-6),y+h*.4,a+12,y-48);c.fillStyle=hx(C,i%2?-.16:.1);c.fill()}}}
 // things along the wall
 const am=(X,Y,s,col)=>{soft(X,Y+4,70*s,13*s,'#200f05',.5);c.save();c.translate(X,Y);c.scale(s,s);c.beginPath();c.moveTo(-18,-170);c.bezierCurveTo(-24,-140,-70,-120,-62,-72);c.bezierCurveTo(-56,-30,-24,-14,-20,0);c.lineTo(20,0);c.bezierCurveTo(24,-14,56,-30,62,-72);c.bezierCurveTo(70,-120,24,-140,18,-170);c.closePath();c.fillStyle=gL(-62,0,62,0,[0,hx(col,-.3)],[.35,hx(col,.18)],[1,hx(col,-.38)]);c.fill();c.strokeStyle='rgba(60,25,10,.4)';c.lineWidth=5;c.beginPath();c.moveTo(-60,-86);c.quadraticCurveTo(0,-70,60,-86);c.moveTo(-60,-66);c.quadraticCurveTo(0,-50,60,-66);c.stroke();c.fillStyle=hx(col,-.15);c.fillRect(-26,-178,52,12);c.restore()};
 const plant=(X,Y,s)=>{am(X,Y,s,'#b9714a');for(let i=0;i<15;i++){const a=-1.57+(i-7)*.2;c.save();c.translate(X,Y-172*s);c.rotate(a);c.fillStyle=['#5f7f4a','#6f9156','#4d6b3e'][i%3];c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(70*s,-22*s,(130+i%4*16)*s,(Math.abs(i-7)*4)*s);c.quadraticCurveTo(70*s,14*s,0,0);c.fill();c.restore()}};
 const lamp=(X,Y)=>{soft(X,Y-330,190,190,'#ffcf7a',.5);soft(X,Y+3,60,10,'#200f05',.5);box(X-4,Y-290,8,286,gL(X-4,0,X+4,0,[0,'#d9b25c'],[1,'#8a6426']));box(X-30,Y-8,60,9,'#a67a32');pf([[X-28,Y-300],[X+28,Y-300],[X+14,Y-284],[X-14,Y-284]],'#c79a45');c.fillStyle='#ffe9a8';c.beginPath();c.moveTo(X-8,Y-300);c.quadraticCurveTo(X-12,Y-320,X,Y-338);c.quadraticCurveTo(X+12,Y-320,X+8,Y-300);c.fill()};
 for(const p of o.things||[])({am,plant,lamp})[p[0]](...p.slice(1));
 // light from the window over the room
 c.globalCompositeOperation='screen';const d=x<960?1:-1;for(const [a,b,al_] of [[0,.46,.2],[.54,1,.17]]){const g=gL(x,y,x+d*620,1000,[0,`rgba(255,226,160,${al_})`],[1,'rgba(255,226,160,0)']);pf([[x+w*a,y],[x+w*b,y],[x+w*b+d*640,1010],[x+w*a+d*520,1010]],g)}c.globalCompositeOperation='source-over';
 // soft dark corners
 for(const s of [L,R])box(s-60,-30,120,B+30,gL(s-60,0,s+60,0,[0,'rgba(60,30,12,0)'],[.5,'rgba(60,30,12,.17)'],[1,'rgba(60,30,12,0)']));
 c=keep;return k};
const ROOMS9={villaP:{seed:11,wall:'#e3d3ba',dado:'#a2646a',panel:'#d9c0a6',gold:'#c9a462',floor:'#cdb597',win:[330,160,370,310],cur:'#8d4a52',rug:[520,1420,790,1020,'#9c4b4b'],frames:[[1330,150,300,290]],things:[['lamp',196,735],['plant',1735,770,.95]]},
 villa:{seed:23,wall:'#ecd7ab',dado:'#a65f47',panel:'#e3c594',gold:'#c79f54',floor:'#d0b48c',win:[1210,160,370,310],cur:'#a8553c',rug:[430,1500,790,1030,'#8f4a38'],frames:[[250,140,290,300],[640,140,290,300]],things:[['plant',1720,760,.9],['am',210,745,.85,'#a8633f']]},
 villaE:{seed:31,wall:'#dfe2c8',dado:'#7f9370',panel:'#cfd6b4',gold:'#c0a866',floor:'#cfbb96',win:[1400,160,300,310],frames:[[230,150,280,280]],things:[['am',1725,760,.9,'#6f8f8a'],['am',195,750,.8,'#b9714a']]}};
