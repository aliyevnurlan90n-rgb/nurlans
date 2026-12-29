// Paper cut-out character art (Canvas2D). Units: 1 = 1 metre, origin at feet, y up.
export const C={cream:'#fbf0d8',ink:'#33201c',skin:'#e9a878',skinD:'#d08a5e',khaki:'#b59a55',khakiD:'#8f7638',hat:'#8c6b3e',hatD:'#5f4527',
 emu:'#6b4a38',emuD:'#4a3128',emuL:'#8d6750',neck:'#7fa3b5',beak:'#3d3634',eye:'#ff9a1f',leg:'#8a7264'};
export function mk(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
let tmp,sil;
// draw art with fn, then add the cream paper border around the whole silhouette
export function cutout(cv,ppm,ox,oy,border,fn){
  const w=cv.width,h=cv.height;
  if(!tmp||tmp.width!==w||tmp.height!==h){tmp=mk(w,h);sil=mk(w,h)}
  const t=tmp.getContext('2d');t.setTransform(1,0,0,1,0,0);t.clearRect(0,0,w,h);
  t.setTransform(ppm,0,0,-ppm,ox*w,h-oy*ppm);t.lineCap=t.lineJoin='round';fn(t);
  const s=sil.getContext('2d');s.globalCompositeOperation='source-over';s.clearRect(0,0,w,h);s.drawImage(tmp,0,0);
  s.globalCompositeOperation='source-in';s.fillStyle=C.cream;s.fillRect(0,0,w,h);
  const g=cv.getContext('2d');g.clearRect(0,0,w,h);const r=border*ppm;
  for(let i=0;i<28;i++){const a=i/28*6.2832;g.drawImage(sil,Math.cos(a)*r,Math.sin(a)*r)}
  g.drawImage(tmp,0,0);
}
const layer=(c,on=true)=>{c.shadowColor=on?'rgba(40,15,10,.5)':'transparent';c.shadowBlur=on?9:0;c.shadowOffsetX=on?2:0;c.shadowOffsetY=on?5:0};
const path=(c,p,fill,close=true)=>{c.beginPath();p(c);if(close)c.closePath();c.fillStyle=fill;c.fill()};
const ell=(c,x,y,rx,ry,f,rot=0)=>{c.beginPath();c.ellipse(x,y,rx,ry,rot,0,7);c.fillStyle=f;c.fill()};
const line=(c,pts,w,col)=>{c.beginPath();c.moveTo(...pts[0]);if(pts.length===3)c.quadraticCurveTo(...pts[1],...pts[2]);else for(const p of pts.slice(1))c.lineTo(...p);c.lineWidth=w;c.strokeStyle=col;c.stroke()};
const limb=(c,pts,w,col)=>{c.beginPath();c.moveTo(...pts[0]);for(const p of pts.slice(1))c.lineTo(...p);c.lineWidth=w;c.strokeStyle=col;c.stroke()};

export function hat(c,x,y,s,rot=0){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);layer(c);
  path(c,c=>{c.moveTo(-.36,.02);c.quadraticCurveTo(-.2,-.05,0,-.03);c.quadraticCurveTo(.16,-.03,.24,.02);c.quadraticCurveTo(.36,.12,.3,.27);c.quadraticCurveTo(.22,.18,.16,.08);c.lineTo(-.2,.06)},C.hatD);
  path(c,c=>{c.moveTo(-.2,.03);c.bezierCurveTo(-.22,.3,-.12,.29,-.02,.25);c.bezierCurveTo(.1,.31,.22,.26,.19,.03)},C.hat);
  layer(c,false);path(c,c=>{c.moveTo(-.203,.03);c.lineTo(-.2,.1);c.lineTo(.2,.1);c.lineTo(.192,.03)},'#d9b46a');
  ell(c,.27,.19,.032,.032,'#f2c14e');c.restore()}

export function human(c,o={}){
  const {look=[0,0],lid=0,brow=0,mouth='flat',moust=true,hatOn=true,back=false,lean=0,bob=0,armL=[[-.34,1.0],[-.2,.8]],armR=[[.34,1.0],[.2,.8]],stick=0,sweat=0,legs=true,prop}=o;
  c.save();c.rotate(lean);
  if(legs){layer(c);for(const s of[-1,1]){limb(c,[[s*.09,.72],[s*.12,.1]],.15,C.khakiD);path(c,c=>{c.moveTo(s*.05,.0);c.lineTo(s*.05,.26);c.lineTo(s*.19,.26);c.lineTo(s*.2,.1);c.lineTo(s*.27,.06);c.lineTo(s*.27,0)},'#5a3825')}}
  c.translate(0,bob);prop&&prop(c);
  const arm=(sx,a)=>{layer(c);limb(c,[[sx*.21,1.17],a[0],a[1]],.125,C.khaki);ell(c,...a[1],.075,.075,C.skin)};
  if(back){arm(-1,armL);arm(1,armR)}
  layer(c);path(c,c=>{c.moveTo(-.2,.64);c.lineTo(-.27,1.17);c.quadraticCurveTo(-.24,1.27,-.1,1.28);c.lineTo(.1,1.28);c.quadraticCurveTo(.24,1.27,.27,1.17);c.lineTo(.2,.64)},C.khaki);
  layer(c,false);
  if(back){line(c,[[0,1.2],[0,.72]],.012,C.khakiD);line(c,[[-.2,1.22],[.2,.7]],.05,'#5a3825')}
  else{line(c,[[0,1.2],[0,.72]],.012,C.khakiD);for(const y of[1.08,.95])ell(c,.035,y,.016,.016,'#f2d27a');
    for(const s of[-1,1]){path(c,c=>{c.rect(s*.13-.06,.96,.12,.13)},C.khakiD)}
    line(c,[[-.2,1.22],[.18,.78]],.045,'#5a3825');if(moust)for(let i=0;i<3;i++)path(c,c=>c.rect(-.19+i*.045,1.11,.038,.035),['#c8412f','#f2c14e','#3f6fa3'][i])}
  path(c,c=>c.rect(-.215,.72,.43,.075),'#5a3825');path(c,c=>c.rect(-.045,.715,.09,.085),'#e0b04a');
  // head: big square jaw
  layer(c);path(c,c=>c.rect(-.08,1.22,.16,.14),C.skinD);
  path(c,c=>{c.moveTo(-.2,1.75);c.lineTo(-.215,1.45);c.quadraticCurveTo(-.2,1.3,-.08,1.29);c.lineTo(.08,1.29);c.quadraticCurveTo(.2,1.3,.215,1.45);c.lineTo(.2,1.75);c.quadraticCurveTo(0,1.9,-.2,1.75)},back?'#5a3825':C.skin);
  for(const s of[-1,1])ell(c,s*.225,1.55,.042,.06,C.skinD);
  layer(c,false);
  if(!back){
    if(!hatOn){path(c,c=>{c.moveTo(-.21,1.62);c.quadraticCurveTo(-.24,1.84,-.1,1.83);c.quadraticCurveTo(-.17,1.72,-.21,1.62)},'#7a4a2b');path(c,c=>{c.moveTo(.21,1.62);c.quadraticCurveTo(.24,1.84,.1,1.83);c.quadraticCurveTo(.17,1.72,.21,1.62)},'#7a4a2b');line(c,[[-.04,1.82],[-.02,1.9],[.05,1.93]],.014,'#7a4a2b')}
    for(const s of[-1,1]){const x=s*.09;ell(c,x,1.6,.064,.075,'#fff');ell(c,x+look[0]*.03,1.6+look[1]*.035,.029,.033,C.ink);
      if(lid>0){c.save();c.beginPath();c.ellipse(x,1.6,.067,.078,0,0,7);c.clip();c.fillStyle=C.skinD;c.fillRect(x-.08,1.68-.16*lid,.16,.2);c.restore()}
      line(c,[[x-s*.055,1.695+brow*.03-(brow<0?.03:0)],[x+s*.06,1.7+(brow<0?.015:-brow*.012)]],.03,'#7a4a2b')}
    path(c,c=>{c.moveTo(-.02,1.58);c.quadraticCurveTo(-.085,1.46,0,1.455);c.quadraticCurveTo(.085,1.46,.02,1.58)},C.skinD);
    if(mouth==='o')ell(c,0,1.365,.045,.05,'#6d1f1f');
    else if(mouth==='grit'){path(c,c=>c.roundRect(-.085,1.335,.17,.06,.02),'#fff');for(let i=-2;i<3;i++)line(c,[[i*.03,1.335],[i*.03,1.395]],.007,C.ink);line(c,[[-.08,1.365],[.08,1.365]],.007,C.ink)}
    else if(mouth==='sad')line(c,[[-.07,1.34],[0,1.4],[.07,1.34]],.02,C.ink);
    else line(c,[[-.06,1.37],[.02,1.36],[.08,1.385]],.02,C.ink);
    if(moust){layer(c);const m=mouth==='sad'?-.05:.045;path(c,c=>{c.moveTo(0,1.465);c.bezierCurveTo(-.08,1.5,-.13,1.4,-.22,1.42+m);c.bezierCurveTo(-.15,1.35,-.06,1.37,0,1.415);c.bezierCurveTo(.06,1.37,.15,1.35,.22,1.42+m);c.bezierCurveTo(.13,1.4,.08,1.5,0,1.465)},'#7a4a2b');layer(c,false)}
    if(sweat)for(const[i,x]of[[0,.29],[1,-.3]]){const y=1.75-((sweat*1.3+i*.4)%1)*.25;path(c,c=>{c.moveTo(x,y+.06);c.quadraticCurveTo(x+.04,y,x,y-.02);c.quadraticCurveTo(x-.04,y,x,y+.06)},'#8fd0ee')}
  }
  if(hatOn)hat(c,0,1.72,back?1.12:1.12);
  if(!back){arm(-1,armL);arm(1,armR)}
  c.restore();
}
const tuft=(c,x,y,s,w)=>{for(let i=-7;i<=7;i++){const a=i*.15+w*.1*Math.sin(i*2.1);line(c,[[x+i*.011*s,y],[x+Math.sin(a)*.05*s,y+.06*s],[x+Math.sin(a*1.35)*.13*s,y+(.1+((i*i*7)%5)*.016)*s]],.0105*s,i%3?C.ink:C.emu)}};
// front-facing emu head; deadpan
export function emuHead(c,x,y,s,o={}){const{lid=.35,look=[0,0],w=0,open=0,tilt=0}=o;c.save();c.translate(x,y);c.rotate(tilt);c.scale(s,s);
  tuft(c,0,.12,1,w);layer(c);
  path(c,c=>{c.moveTo(-.12,.1);c.bezierCurveTo(-.17,-.02,-.1,-.12,-.05,-.17);c.lineTo(.05,-.17);c.bezierCurveTo(.1,-.12,.17,-.02,.12,.1);c.bezierCurveTo(.07,.2,-.07,.2,-.12,.1)},C.neck);
  layer(c,false);path(c,c=>{c.moveTo(-.115,.105);c.quadraticCurveTo(0,.03,.115,.105);c.bezierCurveTo(.07,.2,-.07,.2,-.115,.105)},'#4b3a38');
  for(const q of[-1,1]){const ex=q*.105,ey=.035;layer(c);ell(c,ex,ey,.068,.068,C.ink);layer(c,false);ell(c,ex,ey,.056,.056,C.eye);ell(c,ex+look[0]*.02,ey+look[1]*.02,.027,.027,'#1c1010');ell(c,ex-.012+look[0]*.02,ey+.014,.008,.008,'#fff');
    if(lid>0){c.save();c.beginPath();c.arc(ex,ey,.06,0,7);c.clip();c.fillStyle='#5f8090';c.fillRect(ex-.07,ey+.06-.125*lid,.14,.2);c.restore();line(c,[[ex-.058,ey+.06-.125*lid],[ex+.058,ey+.06-.125*lid]],.014,C.ink)}}
  if(open){path(c,c=>{c.moveTo(-.05,-.12);c.lineTo(0,-.2-open*.09);c.lineTo(.05,-.12)},'#b5433a')}
  layer(c);path(c,c=>{c.moveTo(-.06,-.05);c.quadraticCurveTo(0,.03,.06,-.05);c.quadraticCurveTo(.055,-.16,0,-.21);c.quadraticCurveTo(-.055,-.16,-.06,-.05)},C.beak);
  layer(c,false);for(const q of[-1,1])ell(c,q*.022,-.075,.008,.015,'#15100f',q*.3);line(c,[[-.04,-.145],[0,-.16],[.04,-.145]],.007,'#7a6d66');c.restore()}
const shag=(c,cx,cy,rx,ry,n,l,col,ph=0)=>{c.beginPath();for(let i=0;i<=n;i++){const a=i/n*6.2832,k=i&1?1:1+l*(.7+.5*Math.sin(i*3.7+ph));const X=cx+Math.cos(a)*rx*k,Y=cy+Math.sin(a)*ry*k;i?c.lineTo(X,Y):c.moveTo(X,Y)}c.closePath();c.fillStyle=col;c.fill()};
export function emuBust(c,o){layer(c);path(c,c=>{c.moveTo(-.075,.62);c.bezierCurveTo(-.06,.4,-.13,.25,-.3,0);c.lineTo(.3,0);c.bezierCurveTo(.13,.25,.06,.4,.075,.62)},C.neck);
  layer(c);for(let r=0;r<4;r++)for(let i=-6;i<=6;i++){const k=.33-r*.055,y=.02+r*.085,x=i/6*k;line(c,[[x*.8,y+.14],[x*1.02,y]],.035,[C.emuD,C.emu,C.emuL,C.emu][(r+i+12)%4])}
  layer(c,false);emuHead(c,0,.74,1,o)}
// side-view emu. run: phase 0..1 or null; peck 0..1
export function emuSide(c,o={}){const{run=null,peck=0,front=false,head={},hatY=null,hatRot=0,w=0}=o;
  const by=.98+(run!=null?Math.abs(Math.sin(run*6.283))*.08:0),leg=(ph,col)=>{layer(c);let kx,ky,fx,fy;const hx=-.03,hy=by-.2;
    if(run==null){kx=ph?.12:-.1;ky=.44;fx=kx+(ph?-.02:.02);fy=.03}else{const a=(run+ph*.5)*6.2832;fx=Math.cos(a)*.46;fy=.03+Math.max(0,Math.sin(a))*.36;kx=(hx+fx)/2-.13;ky=(hy+fy)/2+.02}
    limb(c,[[hx,hy],[kx,ky]],.12,C.emuD);limb(c,[[kx,ky],[fx,fy]],.05,col);limb(c,[[fx-.05,fy],[fx+.13,fy-.005]],.04,col)};
  leg(1,'#6d5a4f');
  const nx=.33,ny=by+.12;const hx=.5+peck*.32+(run!=null?.14:0)-(front?.08:0),hy=(1-peck)*(by+.72-(run!=null?.12:0))+peck*.24;
  layer(c);line(c,[[nx-.08,ny-.05],[nx+.2+peck*.15,ny+.18],[hx,hy]],.15,C.emu);line(c,[[(nx+hx)/2+.07,(ny+hy)/2+.02],[(nx+hx)/2+.09,(ny+hy)/2+.15],[hx,hy]].slice(peck>.5?1:0),.1,C.neck);
  shag(c,-.03,by,.46,.3,46,.12,C.emuD,w);layer(c,false);shag(c,-.01,by+.04,.4,.23,40,.12,C.emu,w+1);
  for(let r=0;r<3;r++)for(let i=0;i<8;i++){const x=.26-i*.085-r*.03,y=by+.16-r*.12-i*.008;line(c,[[x,y],[x-.05,y-.02],[x-.1,y-.1]],.018,r&1?C.emuL:C.emuD)}
  leg(0,C.leg);
  if(front){emuHead(c,hx,hy+.06,1.12,{...head,w});if(hatY!=null)hat(c,hx,hy+.17+hatY,.98,hatRot)}
  else{const r=peck*-1.1;c.save();c.translate(hx,hy);c.rotate(r);tuft(c,-.03,.05,.75,w);layer(c);path(c,c=>{c.moveTo(.07,.05);c.lineTo(.27,-.03);c.lineTo(.06,-.06)},C.beak);ell(c,0,0,.105,.09,C.neck);layer(c,false);ell(c,.035,.02,.042,.042,C.ink);ell(c,.035,.02,.032,.032,C.eye);ell(c,.042,.02,.015,.015,'#1c1010');c.restore()}
}
