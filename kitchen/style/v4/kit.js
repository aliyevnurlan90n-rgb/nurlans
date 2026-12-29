let c,SC=1,LX=1;const K='#14100e';let seed=1;const R=()=>{seed=(seed*16807)%2147483647;return seed/2147483647},rr=(a,b)=>a+(b-a)*R();
const P=s=>s instanceof Path2D?s:new Path2D(s),E=(x,y,a,b=a,t=0)=>{const p=new Path2D();p.ellipse(x,y,a,b,t,0,7);return p};
const blur=(n,f)=>{c.save();c.filter=`blur(${n*SC}px)`;f();c.restore()},inside=(p,f)=>{c.save();c.clip(p);f();c.restore()};
const line=(s,w=2.7,col=K)=>{c.lineWidth=w;c.strokeStyle=col;c.lineCap=c.lineJoin='round';c.stroke(P(s))};
// flat colour + one soft airbrushed edge + thin outline. Nothing else.
function sh(s,f,o={}){const p=P(s);c.fillStyle=f;c.fill(p);inside(p,()=>{o.in&&o.in();const b=o.b??11;if(b)blur(b,()=>{c.lineWidth=o.e??15;c.strokeStyle=o.s||'rgba(45,25,5,.34)';c.stroke(p)});if(o.hl)blur(o.hb||9,()=>{for(const[x,y,a,b2,t]of o.hl){c.fillStyle='rgba(255,250,225,.34)';c.fill(E(x,y,a,b2,t||0))}})});if(o.w!==0)line(p,o.w?o.w*.85:2.9)}
