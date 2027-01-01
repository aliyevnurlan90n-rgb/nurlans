// A LIVE HORSE and key-by-key acting
{const B='M96,236 C120,176 200,160 276,170 C350,184 420,194 500,178 C560,166 604,120 648,70 C680,34 712,20 744,28 C764,60 770,108 752,150 C730,206 716,250 716,300 C716,352 690,400 640,412 C560,432 440,430 360,408 C300,396 250,408 200,420 C130,420 74,330 96,236Z',C='#7a4a2c',DK='#54301b',W=[-20,-90,960,860];
const hs=(n,s,b=W)=>add(n,sv(s,b),.9);
hs('hT',S2('M104,214 C50,214 30,270 34,340 C36,410 26,470 6,520 C36,512 52,500 62,486 C62,506 58,524 50,542 C96,516 116,440 112,360 C110,310 112,270 126,240Z','#2b1c15',{sh:'#000',sw:16,inside:ln('M70,240 C58,300 74,380 58,470 M96,250 C84,320 98,400 80,490',4,'#5b4335')}));
hs('hB',S2(B,C,{sh:'#2a150a',so:.5,sw:54,lw:7,inside:flat('M150,190 C240,170 330,200 420,204 C480,204 540,190 580,160 L584,186 C520,226 420,234 330,226 C250,216 190,214 140,240Z','#fff',.13)}));
hs('hS',S2('M292,162 C350,182 430,186 500,170 C512,220 510,276 498,322 C430,342 360,338 300,322 C286,270 284,214 292,162Z','#b52c34',{sh:'#4a0c10',so:.5,sw:30,inside:`<path d="M280,286 C350,306 440,308 512,288 V302 C440,322 350,320 280,300Z" fill="#e3b740"/>`}));
hs('hM',S2('M716,8 C660,-4 600,40 566,100 C546,140 524,166 492,182 C520,200 548,196 566,186 C560,204 552,216 544,226 C584,218 606,196 618,172 C618,190 614,206 606,220 C640,204 656,170 660,138 C684,110 716,70 724,40Z','#2b1c15',{sh:'#000',sw:18,inside:ln('M690,20 C630,60 610,130 560,176 M706,40 C660,80 644,140 612,196 M660,20 C610,50 580,110 536,170',4,'#5b4335')}));
hs('hE1',S2('M676,34 C668,2 676,-26 694,-46 C710,-26 720,4 714,34Z',DK,{sw:10}));
hs('hE2',S2('M706,34 C704,0 716,-28 736,-46 C752,-24 758,8 746,36Z',C,{sw:12,inside:flat('M720,30 C720,6 728,-10 736,-20 C742,-2 744,14 738,32Z','#c69877')}));
hs('hF',S2('M742,14 C770,10 792,22 800,46 C784,44 776,48 772,60 C762,46 748,40 734,44Z','#2b1c15',{sw:10,lw:5}));
hs('hH',S2('M664,60 C672,18 728,2 776,18 C812,30 832,64 846,110 C858,146 884,168 890,196 C894,228 868,248 838,244 C812,240 796,222 778,204 C752,196 716,194 694,170 C666,140 656,100 664,60Z',C,{sh:'#2a150a',so:.45,sw:36,lw:7,inside:flat('M790,16 C818,60 836,120 868,160 C880,150 850,60 812,20Z','#efe6d8')+flat('M838,150 C862,158 892,170 900,200 C896,250 850,262 822,240 C806,214 812,176 838,150Z','#c69877')})+ln('M722,120 C728,148 726,170 716,186',4,'#3d2212'));
}
const legL=(J,Wd,col,sock)=>{const L=[],R=[];J.forEach((p,i)=>{const a=J[i-1]||p,b=J[i+1]||p,x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y)||1;L.push([p[0]+y/l*Wd[i][0],p[1]-x/l*Wd[i][0]]);R.push([p[0]-y/l*Wd[i][1],p[1]+x/l*Wd[i][1]])});
 const n=J.length-1,d=smooth(L)+' L'+smooth([...R].reverse()).slice(1)+'Z',[hx,hy]=J[n],a=Math.atan2(J[n][1]-J[n-1][1],J[n][0]-J[n-1][0])-1.5708,w=Wd[n],P=new Path2D(d);
 at(hx,hy,()=>shape(()=>{c.moveTo(-w[1]-1,-6);c.lineTo(w[0]+1,-10);c.lineTo(w[0]+17,26);c.quadraticCurveTo(w[0]+6,33,-w[1]-5,26);c.closePath()},'#4a4540',5),a*.6);
 c.fillStyle=col;c.fill(P);c.save();c.clip(P);if(sock){c.save();c.translate(hx,hy);c.rotate(a);c.fillStyle='#efe6d8';c.fillRect(-60,-46,120,80);c.restore()}c.strokeStyle='rgba(42,21,10,.3)';c.lineWidth=20;c.stroke(new Path2D(smooth(R.slice(2))));c.restore();
 c.strokeStyle=INK;c.lineWidth=6.5;c.lineCap='round';c.stroke(new Path2D(smooth(L.slice(1))));c.stroke(new Path2D(smooth(R.slice(R.length>7?1:2))))};
// gaits: p = phase. returns [front near a,b, front far a,b, hind near a,b, hind far a,b]
const GAIT={idle:()=>[.02,0,.1,.04,.5,.02,.36,-.06],
 gallop:p=>{const f=q=>{const a=.78*Math.sin(q);return[a,a-1.25*Math.max(0,Math.cos(q))]},h=q=>{const a=.42+.62*Math.sin(q);return[a,a-.44-.7*Math.max(0,Math.cos(q))]};return[...f(p),...f(p-.55),...h(p+2.5),...h(p+2.0)]},
 prance:p=>{const f=q=>{const k=Math.max(0,Math.sin(q));return[.12+.95*k,.06-.75*k]},h=q=>{const k=Math.max(0,Math.sin(q));return[.42+.5*k,0-.45*k]};return[...f(p),...f(p+Math.PI),...h(p+Math.PI),...h(p)]},
 paw:p=>{const f=q=>[1.15+.35*Math.sin(q),.25+.75*Math.sin(q-.9)];return[...f(p),...f(p+2.2),.5,.02,.3,-.12]},
 skid:()=>[.72,.62,.55,.5,1.02,.62,.9,.5]};
// o: g gait, g2 + k a second gait mixed in, ph, rear 0..1, nk neck down(+)/up(-), hr head turn, mo mouth, ear, tail, lid, px py eye, br brow, tg tongue, rider, sq squash
const LH=(t,x,y,s,o={})=>{const A=GAIT[o.g||'idle'](o.ph||0),B=o.g2?GAIT[o.g2](o.ph2??o.ph??0):A,Z=A.map((v,i)=>mix(v,B[i],o.k||0)),R=o.rear||0,fi=-R*.62-(o.pitch||0);for(const i of [4,5,6,7])Z[i]+=fi;
 const br=Math.sin(t*(o.pant?11:2.4))*(o.pant?3.5:2),nk=(o.nk||0)+br*.8,hr=o.hr||0,NY=v=>v<=500?0:nk*Math.pow((v-500)/200,1.5),sq=o.sq||1;
 at(x,y,()=>{c.scale((o.f?-s:s)/Math.sqrt(sq),s*sq);c.translate(-430,-700-(o.up||0));c.translate(216,330);c.rotate(fi);c.translate(-216,-330);
  const tl=(o.tail||0)+Math.sin(t*3.1)*.1;c.save();c.translate(112,232);c.rotate(tl);c.translate(-112,-232);D('hT');c.restore();
  const fy=NY(620)*.3;legL(FR(612,392+fy,Z[2],Z[3]),FW,'#54301b');legL(HI(236,300,Z[6],Z[7]),HW,'#54301b');
  // body in slices: the neck moves
  const sp=SP.hB,b=sp.b,m=c.getTransform(),e=Math.hypot(m.a,m.b);let i=0;while(i<4&&sp.q/2**(i+1)>=e)i++;const im=sp.L[i],q=im.width/b[2],S=(a,z,d0,d1)=>{const sx=(a-b[0])*q,w=Math.min(im.width-sx,(z-a)*q+1);if(w<=0)return;c.save();c.transform(1,(d1-d0)/(z-a),0,1,0,d0-a*(d1-d0)/(z-a));c.drawImage(im,sx,0,w,im.height,a,b[1],w/q,b[3]);c.restore()};S(b[0],500,0,0);for(let j=0;j<20;j++){const a=500+j*15,z=a+15;S(a,z,NY(a),NY(z))}
  if(o.rider)o.rider();D('hS');legL(FR(646,384+fy,Z[0],Z[1]),FW,'#7a4a2c',1);legL(HI(196,304,Z[4],Z[5]),HW,'#7a4a2c');
  const fl=o.flow||0;c.save();c.translate(0,NY(650));c.translate(690,90);c.rotate(hr*.5+Math.sin(t*9)*.02*(1+fl*3)+fl*.1);c.translate(-690,-90);D('hM');c.restore();
  c.save();c.translate(0,NY(705));c.translate(702,120);c.rotate(hr);c.translate(-702,-120);
  const ear=(n,px,a)=>{c.save();c.translate(px,34);c.rotate(a);c.translate(-px,-34);D(n);c.restore()},E=o.ear||0,tw=Math.max(0,Math.sin(t*2.3)-.93)*4;ear('hE1',694,E-tw);
  const mo=o.mo||0;if(mo>.02||o.tg){const d=mo*74;shape(()=>{c.moveTo(786,206);c.quadraticCurveTo(800,238+d,836,246+d);c.quadraticCurveTo(872,246+d,872,222);c.closePath()},'#7a4a2c',7);shape(()=>{c.moveTo(800,214);c.quadraticCurveTo(810,230+d*.8,836,232+d*.82);c.quadraticCurveTo(862,232+d*.8,870,218);c.closePath()},'#5a1f24',0);if(mo>.2){c.fillStyle='#fffaf0';c.beginPath();c.roundRect(818,222+d*.66,40,10+d*.1,4);c.fill()}}
  if(o.tg)o.tg();
  D('hH');if(mo>.2){c.fillStyle='#fffaf0';c.strokeStyle=INK;c.lineWidth=4;c.beginPath();c.roundRect(822,238,46,14,5);c.fill();c.stroke()}
  const nz=o.nz||0;shape(()=>c.ellipse(866,190,9+nz*4,7+nz*5,.5,0,7),INK,0);if(mo<.05)line(()=>{c.moveTo(826,222);c.quadraticCurveTo(848,(o.sm?236:214),872,o.sm?216:226)},6);
  ear('hE2',726,E*.8+tw*1.3);c.save();c.translate(742,20);c.rotate(Math.sin(t*7)*.06+fl*-.3);c.translate(-742,-20);D('hF');c.restore();
  const es=o.es||1,lid=((t*1+.4)%2.7<.12)&&o.lid===undefined?1:o.lid??.18;c.save();c.beginPath();c.ellipse(764,94,31*es,33*es,0,0,7);c.fillStyle='#fff';c.fill();c.save();c.clip();c.fillStyle=INK;c.beginPath();c.arc(766+(o.px||0),97+(o.py||0),(o.pu||12),0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(770+(o.px||0),92+(o.py||0),3.6,0,7);c.fill();c.fillStyle='#54301b';c.fillRect(720,54,90,lid*84);c.restore();c.strokeStyle=INK;c.lineWidth=5.5;c.beginPath();c.ellipse(764,94,31*es,33*es,0,0,7);c.stroke();if(lid>.9)line(()=>{c.moveTo(736,98);c.quadraticCurveTo(764,120,792,96)},7);else{c.save();c.beginPath();c.ellipse(764,94,31*es,33*es,0,0,7);c.clip();c.lineWidth=7;c.beginPath();c.moveTo(725,54+lid*84);c.lineTo(805,54+lid*84);c.stroke();c.restore()}c.restore();
  line(()=>{c.moveTo(740,50-(o.br||0)-(o.bt||0));c.quadraticCurveTo(764,38-(o.br||0),790,52-(o.br||0)+(o.bt||0))},8,'#2b1c15');
  if(o.over)o.over();c.restore()});};
// acting tracks: [[time,{values},duration,kind]...]. b overshoots, s smooth, e springs, i speeds up
const EZ={b:u=>{const s=1.9,v=u-1;return 1+(s+1)*v*v*v+s*v*v},s:u=>u*u*(3-2*u),e:u=>1-Math.exp(-5.5*u)*Math.cos(u*13),i:u=>u*u,l:u=>u};
const TR=(t,L)=>{const q={...L[0][1]};for(let i=1;i<L.length;i++){const [a,v,d=.22,e='b']=L[i];if(t<a)break;const u=cl((t-a)/d),k=u>=1&&e!=='e'?1:EZ[e](u);for(const p in v){const A=q[p],B=v[p];q[p]=Array.isArray(B)&&Array.isArray(A)?Array.from({length:Math.max(A.length,B.length)},(_,j)=>typeof B[j]==='number'&&typeof A[j]==='number'?mix(A[j],B[j],k):u>.35?B[j]:A[j]):typeof B==='number'&&typeof A==='number'?mix(A,B,k):u>.35?B:A}}return q};
const N0=[512,876,60,0,0,-.45,0],F0=[652,898,0,0,0,1.6,0];
// a living person: tracks + breathing + weight from foot to foot
const act=(n,t,p,L)=>{const k=TR(t,[[L[0][0],{dx:0,dy:0,r:0,bd:0,hd:0,sy:1,near:N0,far:F0,...L[0][1]}],...L.slice(1)]),o=n.charCodeAt(0)+n.charCodeAt(1),sway=p.calm?0:1;const {dx,dy,sy,...z}=k;per(n,t,{...p,...z,x:p.x+dx+sway*3*Math.sin(t*1.6+o),y:p.y+dy,r:(p.r||0)+k.r+sway*.9*Math.sin(t*1.6+o+.5),bd:(p.bd||0)+k.bd,hd:(p.hd||0)+k.hd+sway*1.6*Math.sin(t*2.1+o),mod:q=>{q.sy*=sy*(1+.008*Math.sin(t*3.2+o));if(p.mod)p.mod(q)}})};
