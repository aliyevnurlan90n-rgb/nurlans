// Faces that act. Body, skull and hat are pictures; eyes, lids, brows, nose, mouth and sweat are drawn live, so everything can move between poses.
const PD={};const p2=d=>PD[d]||(PD[d]=new Path2D(d));
const pen=(c,p,w,col=INK)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke(typeof p==='string'?p2(p):p)};
let NK=null;const fil=(c,p,col,a=1)=>{c.globalAlpha=a;c.fillStyle=NK&&col!==INK&&a===1?NK:col;c.fill(typeof p==='string'?p2(p):p);c.globalAlpha=1};
const NOSE={
 jc:c=>{fil(c,'M560,432 C562,470 536,500 536,524 C538,546 560,546 574,542 C590,548 622,546 624,524 C622,500 592,476 584,432Z','#edc4a6');fil(c,'M560,440 C560,476 540,498 538,520 C546,512 566,500 568,440Z','#c98a63',.45);pen(c,'M583,434 C590,474 622,498 624,522 C622,542 598,546 584,540',5.5);pen(c,'M548,508 C532,518 534,544 556,544',5);fil(c,'M556,540 C560,528 576,528 584,540 C576,546 564,546 556,540Z',INK)},
 cp:c=>{fil(c,'M556,432 C558,466 524,494 522,526 C524,558 552,560 574,554 C596,562 636,560 640,528 C638,496 596,478 586,432Z','#e6b08c');fil(c,'M556,440 C556,480 528,500 526,524 C540,512 566,500 566,440Z','#b9724c',.4);pen(c,'M585,436 C594,476 638,494 640,528 C638,558 602,564 586,552',6);pen(c,'M540,508 C516,520 518,558 552,558',5.5);fil(c,'M552,554 C556,540 576,540 584,554 C574,560 562,560 552,554Z',INK)},
 sc:c=>{fil(c,'M566,470 C552,498 546,512 550,526 C556,540 590,542 604,530 C612,516 604,500 588,494Z','#efc2a0');pen(c,'M590,490 C612,498 616,524 600,532 C586,540 566,538 556,532',5.5);pen(c,'M552,516 C546,524 550,534 558,534',5)},
 s0:c=>{fil(c,'M560,432 C562,470 536,500 536,524 C538,546 560,546 574,542 C590,548 620,546 622,524 C620,500 592,476 584,432Z','#dba47f',.55);pen(c,'M583,440 C590,474 620,498 622,522 C620,542 598,546 584,540',5.5);pen(c,'M548,508 C532,518 534,544 556,544',5)},
 s1:c=>pen(c,'M584,440 C606,462 584,480 604,500 C624,522 610,544 586,540 M552,512 C536,522 540,544 558,542',5.5),
 s2:c=>{fil(c,'M548,486 C530,506 534,540 560,544 C590,552 624,544 624,516 C622,494 596,480 582,476Z','#dba47f',.5);pen(c,'M590,482 C620,490 632,520 614,538 C596,548 566,548 552,540',5.5);pen(c,'M546,512 C536,522 540,538 552,540',5)},
 pi:c=>{fil(c,'M560,440 C574,470 540,490 532,520 C530,550 560,552 576,546 C600,554 634,548 632,520 C628,494 604,486 594,462 C590,450 588,440 586,434Z','#dba47f');pen(c,'M586,438 C586,462 606,470 598,486 C626,494 640,520 628,540 C614,552 592,550 582,544',6);pen(c,'M546,506 C526,518 530,550 556,550',5.5);fil(c,'M558,546 C562,532 580,532 586,546 C576,552 566,552 558,546Z',INK)},
 pm:c=>{fil(c,'M560,440 C560,490 530,520 534,548 C540,566 566,566 576,560 C590,566 612,562 612,544 C610,516 588,480 584,440Z','#dfa983',.7);pen(c,'M584,444 C590,490 614,516 612,544 C608,562 590,564 580,558',5.5);pen(c,'M546,530 C530,540 534,564 554,562',5)}};
const CH={jc:{lid:'#e3b797',br:'#33261f',bw:12,m:[573,583,28],bags:1,def:{lid:1,px:13,py:-6,ms:-.75}},cp:{lid:'#dba888',br:'#9b948c',bw:17,m:[575,604,40],bags:1,def:{lid:.6}},sc:{lid:'#e8bc9c',br:'#8a5a34',bw:9,m:[568,588,32],es:1.06,def:{lid:.1}},
 s0:{lid:'#dcb08f',br:'#3a2a20',bw:12,m:[571,586,31],bags:1,def:{lid:.8}},s1:{lid:'#b98562',br:'#3a2a20',bw:14,m:[570,588,34],bags:1,def:{lid:.5,bt:.8}},s2:{lid:'#dcb08f',br:'#3a2a20',bw:12,m:[572,584,32],bags:1,def:{lid:1,ms:.5}},
 pi:{lid:'#b98562',br:'#1d1512',bw:19,m:[569,598,38],bags:1,def:{lid:.5,bt:.8}},pm:{lid:'#d3a380',br:'#3a2a20',bw:10,m:[566,616,32],patch:1,def:{lid:.3,bt:-.3}}};
const BASE={px:12,py:-3,lid:.6,es:1,ps:1,bt:0,br:0,b2:0,mo:0,ms:-.25,mw:1,grit:0,sw:0,hat:0,hx:0,hy:0,hr:0,sx:1,sy:1};
// px,py pupils; lid 0 open 1 bored 2 shut; es eye size; ps pupil size; bt brows -1 worried +1 angry; br brows up; b2 only near brow up; mo mouth open; ms smile; sw sweat; hat = lift
function faceLive(c,n,q,t){const h=CH[n],E=(x,y,rx,ry,k,far)=>{rx*=q.es*(h.es||1);ry*=q.es*(h.es||1);const L=Math.max(-.1,Math.min(2,q.lid));
  const e=new Path2D();e.ellipse(x,y,rx,ry,0,0,7);fil(c,e,'#fff');pen(c,e,5.5);c.save();c.clip(e);const pr=(far?12:13)*q.ps;c.fillStyle=INK;c.beginPath();c.arc(x+q.px*k,y+5+q.py,pr,0,7);c.fill();c.fillStyle='#fff';if(q.ps>=1.12){c.beginPath();c.arc(x+q.px*k+4,y+1+q.py,3.4,0,7);c.fill()}c.restore();
  if(L>1.7){const cl=new Path2D();cl.ellipse(x,y-1,rx+3,ry+3,0,0,7);fil(c,cl,h.lid);const l=new Path2D(),yy=y+ry*.25;l.moveTo(x-rx,yy-4);l.quadraticCurveTo(x,yy+(q.ms>.3?-26:24),x+rx,yy-4);pen(c,l,8)}else if(L>.12){const ly=y-ry+L*ry*1.04,b=(1-Math.abs(L-1))*0-ry*.34*(L<1.6?1:1-(L-1.6)*3.6),ex=rx*Math.sqrt(Math.max(0,1-((ly-y)/ry)**2))+2;c.save();const cl=new Path2D();cl.ellipse(x,y-1,rx+4,ry+4,0,0,7);c.clip(cl);const p=new Path2D();p.moveTo(x-rx-8,y-ry-10);p.lineTo(x+rx+8,y-ry-10);p.lineTo(x+rx+8,ly);p.quadraticCurveTo(x,ly+b,x-rx-8,ly);fil(c,p,h.lid);c.restore();const l=new Path2D();l.moveTo(x-ex-3,ly+1);l.quadraticCurveTo(x,ly+b,x+ex+3,ly-1);pen(c,l,7)}
  if(h.bags){const g=new Path2D();g.moveTo(x-rx*.72,y+ry+11);g.quadraticCurveTo(x,y+ry+22,x+rx*.7,y+ry+10);pen(c,g,4,'#b9724c')}};
 E(484,432,46,45,1);if(h.patch){fil(c,'M556,412 L652,416 C652,462 634,482 606,482 C578,480 556,460 556,412Z',INK);pen(c,'M300,352 L560,416 M650,418 L664,408',8)}else E(608,434,37,42,.75,1);
 if(h.lash){pen(c,'M440,418 C430,414 424,408 420,398 M446,404 C438,398 434,392 432,384 M646,416 C654,412 658,406 660,398',6);if(h.lash>1||n==='cle')pen(c,'M438,436 L408,446',7)}
 const B=(x0,x1,y,up,inner)=>{const o=q.bt,yi=y-up+o*20*(o>0?1:.9),yo=y-up-o*13,a=inner==='r'?yo:yi,b=inner==='r'?yi:yo;const p=new Path2D();p.moveTo(x0,a);p.quadraticCurveTo((x0+x1)/2,Math.min(a,b)-20+Math.abs(o)*8,x1,b);pen(c,p,h.bw+5);pen(c,p,h.bw,h.br)};
 B(432,540,408,q.br+q.b2,'r');if(!h.patch)B(574,650,410,q.br,'l');
 NOSE[n](c);
 const [mx,my,w0]=h.m,w=w0*q.mw,mo=q.mo;
 if(q.grit>.5){const H=23+mo*8,p=new Path2D();p.roundRect(mx-w*1.25,my-H-6,w*2.5,H*2,16);fil(c,p,'#fffaf0');c.save();c.clip(p);c.beginPath();for(let i=-3;i<4;i++){c.moveTo(mx+i*w*.38,my-H-6);c.lineTo(mx+i*w*.38,my+H)}c.moveTo(mx-w*1.3,my-6);c.lineTo(mx+w*1.3,my-6);c.lineWidth=3;c.strokeStyle=INK;c.stroke();c.restore();pen(c,p,5.5)}
 else if(mo<.1){const p=new Path2D();p.moveTo(mx-w,my-q.ms*7+2);p.quadraticCurveTo(mx,my+q.ms*22,mx+w,my-q.ms*9);pen(c,p,7)}
 else{const H=mo*66,W=w*(.82+mo*.35),y=my-H*.42-3,p=new Path2D();p.moveTo(mx-W,y+4);p.quadraticCurveTo(mx,y-10-q.ms*-8,mx+W,y+2);p.bezierCurveTo(mx+W*1.06,y+H*.75,mx+W*.55,y+H,mx,y+H);p.bezierCurveTo(mx-W*.6,y+H,mx-W*1.06,y+H*.75,mx-W,y+4);fil(c,p,'#571a18');c.save();c.clip(p);c.fillStyle='#c9605a';c.beginPath();c.ellipse(mx,y+H*1.02,W*.62,H*.34,0,0,7);c.fill();if(mo>.35){c.fillStyle='#fffaf0';c.beginPath();c.roundRect(mx-W*.8,y-14,W*1.6,14+Math.min(15,H*.26),6);c.fill();c.strokeStyle=INK;c.lineWidth=2.5;c.stroke()}c.restore();pen(c,p,6)}
 if(n==='jc'){pen(c,'M530,560 C520,574 518,588 522,600',4,'#b9724c')}
 if(q.sw>0)for(let i=0;i<4;i++){const k=((t*.55+i*.29)%1),x=[352,432,664,398][i]+(i===2?2:0),y=[470,500,470,540][i]+k*110,s=q.sw*Math.min(1,k*6)*Math.min(1,(1-k)*5)*1.25;if(s<=.02)continue;c.save();c.translate(x,y);c.scale(s,s);fil(c,'M0,-22 C6,-8 13,-1 13,8 C13,17 7,22 0,22 C-7,22 -13,17 -13,8 C-13,-1 -6,-8 0,-22Z','#a9dcf2');pen(c,'M0,-22 C6,-8 13,-1 13,8 C13,17 7,22 0,22 C-7,22 -13,17 -13,8 C-13,-1 -6,-8 0,-22Z',4);fil(c,'M-6,4 C-7,12 -3,16 1,16 C-2,12 -4,8 -6,4Z','#fff');c.restore()}
}
const back=k=>{k=Math.max(0,Math.min(1,k));const s=1.5;return 1+(s+1)*Math.pow(k-1,3)+s*Math.pow(k-1,2)};
// keys: [time, {values}, frames, 'soft'?]. Values stay until the next key.
function pose(n,t,keys){const q={...BASE,...CH[n].def};for(const [a,v,f=6,soft] of keys){if(t<a)break;const u=(t-a)*30/f,k=soft?u>=1?1:u*u*(3-2*u):back(u);for(const p in v)q[p]=q[p]+(v[p]-q[p])*k}return q}
// Caesar without eyes, brows, nose and mouth
const czParts=()=>{const s=caesar({crown:openCrown}),d=s.match(/<defs>[\s\S]*?<\/defs>/)[0],[a,b]=s.replace(d,'').split('<!-- head -->');const i=b.indexOf('<!-- eyes'),j=b.indexOf('<!-- the crown');
 return{defs:d,body:a.replace(ln('M612,762 C644,800 658,846 652,898',10),'').replace(ln('M386,800 C370,850 378,890 410,904 C444,914 480,900 512,876',11),'')+'</g>',skull:'<g filter="url(#hand)">'+(b.slice(0,i)+b.slice(j)).replace(/<path d="M428,400[^>]*fill="#33261f"\/>/,'')}};

// Caesar about 25 years younger: no wreath, fuller hair, no lines. Same head, nose and hair locks.
const cyParts=()=>{const z=czParts(),k=z.skull,i=k.indexOf('<path d="M306,470'),g=k.lastIndexOf('<g>',i),j=k.indexOf('<path d="M452,372 C500,362');if(i<0||g<0||j<0)throw Error('young');
 const LK='M-17,-6 C-19,14 -13,34 2,46 C10,52 20,54 30,50 C20,44 17,34 18,20 C19,6 14,-8 0,-12 C-8,-14 -15,-12 -17,-6Z',lk=([x,y,a,k=1])=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})"><path d="${LK}" fill="#5a4336"/><path d="M-10,-3 C-11,16 -4,32 10,43 C4,30 1,14 3,-6 C-2,-9 -8,-8 -10,-3Z" fill="#9c7f69" opacity=".75"/>${ln(LK,4.2,'#17100c')}</g>`;
 const top=[[300,392,-92,1.25],[306,342,-88,1.3],[330,290,-84,1.35],[368,250,-78,1.4],[414,222,-70,1.4],[464,206,-60,1.4],[516,202,-50,1.4],[566,212,-40,1.35],[610,234,-28,1.3]],fr=[[452,322,-30,1.12],[492,322,-20,1.15],[534,322,-8,1.15],[576,324,6,1.1],[614,322,14,1]];
 return{defs:z.defs,body:z.body,skull:k.slice(0,g)+top.map(lk).join('')+k.slice(i,j)+fr.map(lk).join('')+'</g></g>'}};
CH.jy={lid:'#ecc5a8',br:'#33261f',bw:11,m:[573,581,27],es:1.07,def:{lid:.85,px:13,py:-5,ms:-.55}};NOSE.jy=NOSE.jc;
