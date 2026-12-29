// ================= camera: hold still, then snap =================
// a cut inside the same place becomes a fast blurred whip from the old framing to the new one
var W4={on:1,no:[],D:.30,cache:new Map(),rec:null,sh:null,t:0,depth:0};
var cam4=cam;
cam=(z,fx,fy,f,r=0,B)=>{const R=W4.rec,F=W4.frz;if(R){if(!R.n++){R.z=z;R.x=fx;R.y=fy;R.B=B}else R.multi=1;R.in=1;cam4(z,fx,fy,f,r,B);R.in=0;return}
 if(F&&!W4.depth){z=F.z;fx=F.x;fy=F.y}const g=W4.go;if(g&&!W4.depth){W4.depth=1;const u=g.u;cam4(Math.exp(mix(Math.log(g.p.z),Math.log(z),u)),mix(g.p.x,fx,u),mix(g.p.y,fy,u),f,r,B);W4.depth=0;return}cam4(z,fx,fy,f,r,B)};
var put4=put;var KBG=/^(asia|world|eu$|off|hal|fancy|fld|sqr|gate|par|gal|ri$|war|jung|pal|val|deck|bri|home|tun|sen|court|room|town|cam|stg|str|sky|bea|road|field|cab)/;
put=l=>{const R=W4.rec;if(R&&R.key===undefined&&l.w>1500)R.key=l.k||l;put4(l)};
var probe=(s,t)=>{const o=c,T=TT,R={n:0};c=document.createElement('canvas').getContext('2d');W4.rec=R;TT=t;try{s[2](t)}catch(e){R.multi=1}finally{W4.rec=null;c=o;TT=T}return R};
var whip=s=>{if(W4.cache.has(s))return W4.cache.get(s);let g=null;const i=S4.indexOf(s),p=S4[i-1];if(p&&s[1]-s[0]>.55&&p[1]-p[0]>.3&&!W4.no.some(([a,b])=>s[0]>=a&&s[0]<=b)){const a=probe(p,s[0]-.001),b=probe(s,s[0]+W4.D);if(a.n===1&&b.n===1&&a.key&&a.key===b.key){const zr=Math.abs(Math.log(a.z/b.z)),d=Math.hypot(a.x-b.x,a.y-b.y)*Math.min(a.z,b.z);if((zr>.06||d>50)&&d<1150&&zr<1.1&&!S4.slice(Math.max(0,i-6),i).some(q=>s[0]-q[0]<1.4&&whip(q))){const fz=still4(p);g={p:fz||a,big:zr*600+d}}}}W4.cache.set(s,g);return g};
// a camera that only creeps through a whole shot stands still instead
var still4=s=>{const k='f'+s[0];if(W4.cache.has(k))return W4.cache.get(k);let o=null;const L=s[1]-s[0];if(L>.4&&!W4.no.some(([a,b])=>s[0]>=a&&s[0]<=b)){const P=[];for(let i=0;i<7;i++){const p=probe(s,s[0]+.002+(L-.004)*i/6);if(p.n!==1){P.length=0;break}P.push(p)}if(P.length){const z=P.map(p=>Math.log(p.z)),dz=Math.max(...z)-Math.min(...z),m=P[3],dx=Math.max(...P.map(p=>p.x))-Math.min(...P.map(p=>p.x)),dy=Math.max(...P.map(p=>p.y))-Math.min(...P.map(p=>p.y));if(dz<Math.min(.13,.05*L+.02)&&(dx+dy)*m.z<30+22*L)o=P[4]}}W4.cache.set(k,o);return o};
var S4=null;
var out4=u=>u>=1?1:1.02*(1-Math.pow(2,-9*u))-.02*u*u*u+.0;
var draw4=(s,t)=>{const g=W4.g4;W4.go=g&&t-s[0]<W4.D?{p:g.p,u:Math.min(1,out4((t-s[0])/W4.D))}:null;W4.depth=0;s[2](t);W4.go=null};
// still picture between moves: no drifting frame any more
var DR4=t=>{c.fillStyle=window.MG||'#2a241f';c.fillRect(0,0,1920,1080);c.translate(960,540);c.scale(1.012,1.012);c.translate(-960,-540)};
var acc4;
frame=function(t){S4=S4||[...S].sort((a,b)=>a[0]-b[0]);const s=pick(t);if(W4.sh!==s){W4.sh=s;W4.frz=null;W4.g4=W4.on?whip(s):null;W4.frz=W4.on?still4(s):null}const g=W4.g4,d=t-s[0],mv=g&&d<W4.D*.62,bl=mv||(s[3]&&(s[3]===1||d<s[3]));c=main;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';
 if(bl){acc4=acc4||document.createElement('canvas');if(acc4.width!==W){acc4.width=W;acc4.height=H}const n=mv?12:5;for(let i=0;i<n;i++){c=acc4.getContext('2d');c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;DR4(t);TT=t;draw4(s,Math.max(s[0],t-i*(mv?.0026:.0065)));main.globalAlpha=1/(i+1);main.drawImage(acc4,0,0)}c=main;c.globalAlpha=1}else{TT=t;DR4(t);draw4(s,t)}
 c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;put4(VIG())};
