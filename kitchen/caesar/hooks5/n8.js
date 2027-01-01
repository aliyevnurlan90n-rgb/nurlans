// one room, one shot, real physics: everything tiny Caesar steals flies over and piles up under him (matter.js, MIT)
addP('da4',{...DAD,b:'shirt',hair:'none'});CO.FA='da1 da2 da3 da4';
const PX=1420;// where he stands
const IT={// name: [w,h,draw]
 sol:[112,262,i=>{const s=.31;D('sm'+i%3,-475*s,-640*s,s)}],
 gen:[150,330,()=>{}],dad:[150,330,()=>{}],
 horse:[330,210,()=>{const s=.42;D('ha12',-470*s,-340*s,s);D('hb12',-470*s,-340*s,s)}],
 pot:[96,120,i=>{shape(()=>{c.moveTo(-24,-60);c.bezierCurveTo(-70,-20,-50,56,-22,60);c.lineTo(22,60);c.bezierCurveTo(50,56,70,-20,24,-60);c.closePath()},['#c0703a','#4a8280','#b8862c'][i%3],7);line(()=>{c.moveTo(-42,-6);c.lineTo(42,-6)},6,'#f2e6c4')}],
 chair:[120,150,()=>{shape(()=>c.rect(-56,-75,20,150),'#94673f',6);shape(()=>c.rect(40,0,18,75),'#94673f',6);shape(()=>c.rect(-58,-8,118,22),'#b9834f',6);shape(()=>c.rect(-50,-60,8,50),'#b9834f',0)}],
 table:[260,110,()=>{shape(()=>c.rect(-110,-40,24,95),'#7a4f2d',6);shape(()=>c.rect(86,-40,24,95),'#7a4f2d',6);shape(()=>c.rect(-130,-55,260,26),'#a8713f',7)}],
 pic:[150,170,()=>{shape(()=>c.rect(-75,-85,150,170),'#e3b740',7);shape(()=>c.rect(-58,-68,116,136),'#6fa0b0',5);shape(()=>c.arc(0,-8,32,0,7),'#f0c4a0',5);shape(()=>c.rect(-38,24,76,44),'#fff',5)}],
 col:[84,330,()=>{shape(()=>c.rect(-30,-140,60,280),'#f0e6d0',7);for(const a of [-12,10])line(()=>{c.moveTo(a,-130);c.lineTo(a,130)},5,'#b9a27a');shape(()=>c.rect(-42,-165,84,30),'#fff6e2',7);shape(()=>c.rect(-42,135,84,30),'#fff6e2',7)}],
 wheel:[130,130,()=>{shape(()=>c.arc(0,0,65,0,7),'#a8713f',8);shape(()=>c.arc(0,0,46,0,7),'#d9b27a',6);for(let i=0;i<4;i++)line(()=>{const a=i*.785;c.moveTo(Math.cos(a)*46,Math.sin(a)*46);c.lineTo(-Math.cos(a)*46,-Math.sin(a)*46)},9,'#7a4f2d')}],
 sheep:[180,120,()=>{for(const a of [-50,-24,30,54])line(()=>{c.moveTo(a,30);c.lineTo(a,62)},12);shape(()=>{for(let i=0;i<=12;i++){const a=i/12*6.283,q=a-.26;c.quadraticCurveTo(Math.cos(q)*92,Math.sin(q)*62,Math.cos(a)*74,Math.sin(a)*46)}},'#fffaf0',7);shape(()=>c.ellipse(78,-22,30,26,.2,0,7),'#3a2f2a',6);for(const a of [70,92]){shape(()=>c.arc(a,-28,9,0,7),'#fff',0);shape(()=>c.arc(a+2,-27,4,0,7),INK,0)}}],
 bath:[250,120,()=>{shape(()=>{c.moveTo(-125,-55);c.lineTo(125,-55);c.bezierCurveTo(115,60,70,58,0,58);c.bezierCurveTo(-70,58,-115,60,-125,-55)},'#e9eef0',8);for(let i=0;i<7;i++)shape(()=>c.arc(-96+i*32,-62-(i%2)*10,20,0,7),'#fff',5)}],
 cloth:[170,80,()=>{shape(()=>{c.moveTo(-90,30);c.bezierCurveTo(-100,-20,-50,-50,-10,-34);c.bezierCurveTo(30,-60,96,-20,90,32);c.closePath()},'#f4f1ea',7);line(()=>{c.moveTo(-70,10);c.quadraticCurveTo(0,-22,74,12)},8,'#8a1f2c')}]};
// [time, what, from x, from y, flight time]
const SP8=[[12.75,'cloth',830,780,.55]];{const a=(t,n,x,y,f=.62)=>SP8.push([t,n,x,y,f]);
 a(17.2,'table',-150,760);a(17.5,'pot',-90,560);a(17.65,'chair',-120,700);a(17.9,'pic',560,300,.5);a(18.05,'pot',-90,600);a(18.2,'col',-140,500,.7);a(18.4,'bath',-180,640,.66);a(18.6,'wheel',-100,800);a(18.75,'sheep',-130,620);a(18.95,'horse',-240,560,.7);
 let i=0;for(let t=19.15;t<21.5;t+=.1){const L=i%2;a(t,i===17?'horse':i===11?'sheep':i===16?'pot':'sol',L?-120:980+(i*137)%760,L?480+(i*71)%240:-190,L?.6:.5);i++}
 a(19.8,'gen',-160,330,.85);a(21.75,'dad',820,800,.55);SP8.sort((p,q)=>p[0]-q[0])}
const SIM=(()=>{const {Engine,Bodies,Body,Composite}=Matter,e=Engine.create({positionIterations:10,velocityIterations:8});e.gravity.y=1;e.gravity.scale=.0034;
 const S=(x,y,w,h)=>Bodies.rectangle(x,y,w,h,{isStatic:true,friction:.9});Composite.add(e.world,[S(960,1100,4000,140),S(2010,300,120,2200),S(PX,945,190,170)]);const lw=S(985,820,60,500);
 const B=[],F=[],hits=[];let n=0;const t0=12.6,dt=1/120;for(let k=0;k<(25.2-t0)*120;k++){const t=t0+k*dt;if(k===Math.round((17.05-t0)*120))0;
  while(n<SP8.length&&SP8[n][0]<=t){const [ts,w,x,y,f]=SP8[n],d=IT[w],b=Bodies.rectangle(x,y,d[0]*.9,d[1]*.9,{friction:.75,frictionStatic:1.2,restitution:.16,density:w==='horse'?.0016:.001,frictionAir:0,chamfer:{radius:w==='wheel'?55:18}});
   const tx=PX+((n*173)%420)-190,ty=Math.min(700,820),N=f*60,g=.0034*16.667*16.667;Body.setVelocity(b,{x:(tx-x)/N,y:(ty-y)/N-g*N/2});Body.setAngularVelocity(b,((n%2?1:-1)*(.06+(n%4)*.035)));b.w8=w;b.i8=n;b.t8=ts;Composite.add(e.world,b);B.push(b);n++}
  const V=B.map(b=>b.speed);Engine.update(e,dt*1000);B.forEach((b,i)=>{if(!b.h8&&t-b.t8>.25&&V[i]-b.speed>5){b.h8=1;hits.push([t,b.position.x,b.position.y+40])}});
  if(k%4===0)F.push(B.map(b=>[b.position.x,b.position.y,b.angle,b.w8,b.i8,b.bounds.min.y,b.t8]))}
 // the height of the pile under his feet, made smooth
 const H=F.map(L=>{let y=860;for(const q of L)if(Math.abs(q[0]-PX)<120&&F.length&&q[1]>200)y=Math.min(y,q[5]+26);return y});const top=[];let y=860;H.forEach((h,i)=>{const L=F[i].filter(q=>i/30+t0-q[6]<.55).length;const m=Math.min(...H.slice(Math.max(0,i-3),i+1).map(v=>v));const tgt=H.slice(i,i+6).sort((a,b)=>b-a)[0];y+=(tgt-y)*.3;top.push(Math.max(y,405))});
 return{at:t=>{const i=Math.max(0,Math.min(F.length-1,Math.floor((t-t0)*30)));return t<t0?[]:F[i]},top:t=>t<t0?860:top[Math.min(top.length-1,Math.floor((t-t0)*30))],hits}})();
const shakeAt=t=>SIM.hits.reduce((a,h)=>t>h[0]&&t<h[0]+.25?a+7*Math.exp(-(t-h[0])*14):a,0);
