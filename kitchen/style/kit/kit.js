// Shared helpers for the new look. Plain canvas, no library.
// ease: fast start, soft stop (what the reference films do; no bounce)
const easeOut=(k,p=3)=>1-Math.pow(1-Math.max(0,Math.min(1,k)),p);
// value at time t for a move a -> b that starts at t0 and lasts n frames (30 fps). Still before, still after.
const snapTo=(t,t0,a,b,n=6)=>a+(b-a)*easeOut((t-t0)*30/n);
// real motion blur: draws fn(time) several times inside one frame's shutter. Costs nothing while things stand still.
let _lc=null;
function smear(c,t,fn,moving,s=8,shutter=.7){
  if(!moving){fn(c,t);return}
  const W=c.canvas.width,H=c.canvas.height;
  if(!_lc){_lc=[document.createElement('canvas'),document.createElement('canvas')]}
  const [A,B]=_lc;for(const q of _lc)if(q.width!==W||q.height!==H){q.width=W;q.height=H}
  const a=A.getContext('2d'),b=B.getContext('2d');b.setTransform(1,0,0,1,0,0);b.clearRect(0,0,W,H);
  b.globalCompositeOperation='lighter';b.globalAlpha=1/s;
  for(let i=0;i<s;i++){a.setTransform(1,0,0,1,0,0);a.clearRect(0,0,W,H);a.setTransform(c.getTransform());fn(a,t+(i/s-.5)*shutter/30);b.drawImage(A,0,0)}
  b.globalAlpha=1;b.globalCompositeOperation='source-over';
  c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(B,0,0);c.restore();
}
// svg made by trace.py -> list of paths for the canvas
function svgPaths(txt){
  const d=new DOMParser().parseFromString(txt,'image/svg+xml');
  return [...d.querySelectorAll('path')].map(p=>{const m=/translate\(([-\d.]+)[ ,]+([-\d.]+)\)/.exec(p.getAttribute('transform')||'');
    return {p:new Path2D(p.getAttribute('d')),x:m?+m[1]:0,y:m?+m[2]:0,f:p.getAttribute('fill')||'#000'}});
}
function drawPaths(c,L,x,y,s,fill){c.save();c.translate(x,y);c.scale(s,s);for(const q of L){c.save();c.translate(q.x,q.y);c.fillStyle=fill||q.f;c.fill(q.p,'evenodd');c.restore()}c.restore()}
