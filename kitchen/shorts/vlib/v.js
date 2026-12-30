// ================= vertical engine, 1080x1920. shared by the shorts. the drawings are the film's own, the staging is new =================
// the short's own lines replace the film's lines, so mouths, talking arms and pushes follow the short's clock
for(const k in LN)delete LN[k];TL.L.length=0;for(const l of TS.L){l.v=l.a;l.e=l.b;TL.L.push(l);LN[l.id]=l;MO[l.id]=TS.MO[l.id]}SOFT7.push('f2b');
const Q=TS.M,VC=document.createElement('canvas');VC.width=1080;VC.height=1920;const vx=VC.getContext('2d');
const vcam=(z,fx,fy,f,r=0)=>{c.save();c.translate(540,960);c.rotate(r);c.scale(z,z);c.translate(-fx,-fy);f();c.restore()};
const popv=(t,a,d=.16)=>{const u=cl((t-a)/d);return u<=0?0:u<1?1+.12*Math.sin(u*3.14)-(1-u)*(1-u):1};
const wd=(id,q,n=0)=>{const w=LN[id].w.filter(z=>z[0].startsWith(q));return w[n][1]};
const shk=(t,a,k=9,f=62)=>{const d=t-a;return d>0?Math.exp(-d*k)*Math.sin(d*f):0};
const fitT=(s,x,y,z,mx,f='#fff',lw=.2)=>{c.font=`700 ${z}px Talk`;const k=Math.min(1,mx/(c.measureText(s).width*1.04));TXT(s,x,y,z*k,f,K,lw)};
// one of the film's face lines floats outside the president's cheek: not in close-ups
ink=(f=>(d,...a)=>d==='M80,60 Q92,76 84,92'?0:f(d,...a))(ink);
// no startle jumps here: seated people left their seats and stood above the car
pose=(f=>(t,L)=>{const p=f(t,L);if(p)delete p.jp;return p})(pose);
// date plate at the top
const plateV=(t,a,s,col='#8c2f39',y=165,b=1e9)=>{const u=popv(t,a)*(1-ease(cl((t-b)/.15)));if(u<=.01)return;c.save();c.translate(540,y);c.scale(u,u);c.rotate(-.012);c.font='700 74px Talk';const w0=c.measureText(s).width+90,w=w0;c.scale(Math.min(1,900/w0),Math.min(1,900/w0));sh(`M${-w/2},-58 L${w/2-4},-61 L${w/2+3},56 L${-w/2-3},60Z`,col,{b:5,e:8,w:5});TXT(s,0,26,74,'#fff',K,0);c.restore()};
// ink stamp
const stampV=(t,a,s1,s2,x,y,r=-.09,k=1)=>{const d=t-a;if(d<0)return;const u=d<.12?mix(2.6,1,out(d/.12)):1;c.save();c.translate(x,y);c.rotate(r);c.scale(u*k,u*k);c.globalAlpha=cl(d/.05);c.font='700 104px Talk';const w=Math.max(c.measureText(s2).width,420)+80;sh(`M${-w/2},-112 L${w/2-6},-116 L${w/2+4},106 L${-w/2-4},112Z`,'#fbf4df',{b:7,e:10,w:6});ink(`M${-w/2+16},-95 L${w/2-20},-99 L${w/2-14},90 L${-w/2+14},95 L${-w/2+16},-95`,6,'#b3261e');TXT(s1,0,-32,58,'#b3261e',K,0);TXT(s2,0,68,104,'#b3261e',K,0);c.restore()};
const cardV=(t,a,L,sub)=>{const d=t-a;c.fillStyle='#15110e';c.fillRect(-10,-10,1100,1940);const u=d<.14?mix(1.9,1,out(d/.14)):1+.025*d;c.save();c.translate(540,900);c.scale(u,u);c.globalAlpha=cl(d/.06);L.forEach((s,i)=>{const z=i?150:200;c.font=`700 ${z}px Talk`;const k=Math.min(1,900/c.measureText(s).width);TXT(s,0,i*200-(L.length-1)*95+60,z*k,i?'#fff':'#ffd23f')});c.restore()};
// captions: every word pops when it is said. '|' = next card, *word* = yellow
const CT=[];const CPset=CP=>{for(const l of TS.L){if(!CP[l.id])continue;let k=0;const P=CP[l.id].split('|').map(p=>p.trim().split(' ').map(s=>[s.replace(/\*/g,''),s[0]==='*',(l.w[Math.min(k++,l.w.length-1)]||[0,l.a])[1]]));if(k!==l.w.length)console.log('CAPTION',l.id,k,l.w.length);P.forEach((p,i)=>CT.push({a:p[0][2]-.04,b:i<P.length-1?P[i+1][0][2]-.04:l.b+.22,p,l}))}CT.sort((a,b)=>a.a-b.a);CT.forEach((q,i)=>{if(CT[i+1])q.b=Math.min(q.b,CT[i+1].a);for(const x of window.CAPCUT||[])if(q.a<x&&q.b>x)q.b=x})};
const capt=(t,y,z=100)=>{const q=CT.find(z=>t>=z.a&&t<z.b);if(!q)return;c.font=`700 ${z}px Talk`;c.textAlign='left';c.lineJoin='round';const sp=z*.27,w=q.p.map(s=>c.measureText(s[0]).width);let L=[[]],x=0;q.p.forEach((s,i)=>{if(x+w[i]>930&&L[L.length-1].length){L.push([]);x=0}L[L.length-1].push(i);x+=w[i]+sp});
 for(const ps of[0,1])L.forEach((l,j)=>{let X=540-(l.reduce((a,i)=>a+w[i]+sp,-sp))/2;const Y=y+(j-(L.length-1)/2)*z*1.12;for(const i of l){const u=cl((t-q.p[i][2]+.04)/.11);if(u>0){const k=u<1?.6+.4*u+.22*Math.sin(u*3.14):1;c.save();c.translate(X+w[i]/2,Y);c.scale(k,k);if(!ps){c.lineWidth=z*.24;c.strokeStyle='#0b0806';c.strokeText(q.p[i][0],-w[i]/2,z*.33)}else{c.fillStyle=q.p[i][1]?'#ffd91f':'#fff';c.fillText(q.p[i][0],-w[i]/2,z*.33)}c.restore()}X+=w[i]+sp}});c.textAlign='center'};
const vig=()=>{const l=lay('vigV',1080,1920,0,0,.5,()=>{const g=c.createRadialGradient(540,900,620,540,960,1260);g.addColorStop(0,'rgba(20,8,0,0)');g.addColorStop(1,'rgba(20,8,0,.36)');c.fillStyle=g;c.fillRect(0,0,1080,1920)});c.drawImage(l.q,0,0,1080,1920)};
// the channel's usual ending: everything goes dark, the film's own picture drops in, somebody waves, the arrow shows the channel name (bottom left on YouTube)
// who is in charge: the film's card (flag, name, job, gold tab when he is new)
const flgLV={fr:()=>{['#2f4a8a','#f6f0e2','#c0392f'].forEach((q,i)=>{c.fillStyle=q;c.fillRect(i*100/3,0,34,62)})},cn:()=>{c.fillStyle='#c4342a';c.fillRect(0,0,100,62);const st=(x,y,r,w)=>{c.beginPath();for(let i=0;i<10;i++){const a=w-Math.PI/2+i*Math.PI/5,k=i%2?r*.4:r;c.lineTo(x+k*Math.cos(a),y+k*Math.sin(a))}c.closePath();c.fillStyle='#f7cf3f';c.fill()};st(18,18,11,0);st(35,7,4,.4);st(42,14,4,.7);st(42,24,4,0);st(35,31,4,.4)}};
const leadV=(t,a,b,o)=>{const u=back(cl((t-a)/.24))*(1-ease(cl((t-b)/.15)));if(u<=.01||t<a)return;c.save();c.setTransform(1,0,0,1,0,0);c.translate(540,o.y||1590);c.scale(u,u);
 c.font='700 78px Talk';let w=c.measureText(o.n).width;c.font='700 52px Talk';w=Math.max(w,c.measureText(o.job).width);const W=w+300,k=Math.min(1,980/W);c.scale(k,k);
 pr('ldV'+o.n+o.job,W+80,330,W/2+40,185,1.5,()=>{sh(`M${-W/2},-102 L${W/2-5},-106 L${W/2+4},102 L${-W/2-4},106Z`,o.col,{b:7,e:10,w:6});if(o.tab)sh(`M${-W/2+26},-166 L${-W/2+486},-170 L${-W/2+489},-94 L${-W/2+22},-90Z`,'#f2c04a',{b:4,e:6,w:5})},0,0);
 c.save();c.translate(-W/2+34,-62);if(flgLV[o.fl]||o.fl==='us'){c.save();c.scale(1.9,2);if(flgLV[o.fl]){c.save();c.beginPath();c.rect(0,0,100,62);c.clip();flgLV[o.fl]();c.restore();c.lineWidth=3;c.strokeStyle=K;c.strokeRect(0,0,100,62)}else pr('f8us',120,84,8,10,3.6,FL7.us,0,0);c.restore()}
 else{c.beginPath();c.rect(0,0,190,124);c.fillStyle=o.bg||'#e9d9ae';c.fill();c.save();c.clip();o.face();c.restore();c.lineWidth=6;c.strokeStyle=K;c.strokeRect(0,0,190,124)}c.restore();
 const X=-W/2+250+w/2;TXT(o.n,X,8,78);TXT(o.job,X,72,52,'#ffe9a8');if(o.tab){c.save();c.font='700 50px Talk';c.textAlign='center';c.fillStyle='#3a2a12';c.fillText(o.tab,-W/2+256,-112);c.restore()}c.restore()};
const TIMG=new Image();TIMG.src=THB;
const endV=(t,a,bg,who)=>{const g=t-a;bg(t);c.save();c.setTransform(1,0,0,1,0,0);c.fillStyle=`rgba(8,14,30,${.62*cl(g/.18)})`;c.fillRect(0,0,1080,1920);
 const e=out4(cl(g/.3)),b=1+.012*Math.sin(t*5);c.save();c.translate(540,mix(-500,650,e));c.rotate(-.015);c.scale(b,b);c.fillStyle='#fff';c.fillRect(-466,-268,932,536);c.drawImage(TIMG,-454,-256,908,512);c.restore();
 const w=popv(t,a+.20);if(w>0){c.save();c.translate(540,205);c.scale(w,w);TXT('WATCH THE FULL',0,0,96,'#fff',K,.2);TXT('VIETNAM WAR STORY',0,104,90,'#ffd23f',K,.2);c.restore()}
 who(t);const q=popv(t,a+.42);if(q>0){c.save();c.translate(540,1040);c.scale(q*(1+.02*Math.sin(t*7)),q*(1+.02*Math.sin(t*7)));sh('M-440,-78 L436,-82 L442,76 L-444,80Z','#c4302b',{b:6,e:9,w:7});fitT('ON MY PROFILE',86,34,104,640,'#fff',.12);c.save();c.beginPath();c.arc(-364,0,96,0,7);c.clip();c.drawImage(LOGOV,-364-98.5,-98.5,197,197);c.restore();c.lineWidth=6;c.strokeStyle='#fff';c.stroke(E(-364,0,98,98));c.restore();
  c.save();c.translate(255,1335+22*Math.sin(t*8));c.scale(2.5*q,2.5*q);sh('M-26,-70 L26,-70 L26,0 L64,0 L0,76 L-64,0 L-26,0Z','#ffd23f',{e:0,w:8});c.restore()}c.restore()};
// shots: [start, draw(t,d), {cap:y, whip:[dx,dy]|0, novig, over(t)}]
const V=[];const vshot=(a,f,o={})=>V.push([a,f,o]);let acV;
const paintV=(s,t,off)=>{c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.fillStyle='#15110e';c.fillRect(0,0,1080,1920);c.save();if(off){const k=1+2.05*Math.max(Math.abs(off[0])/1080,Math.abs(off[1])/1920);c.translate(540+off[0],960+off[1]);c.scale(k,k);c.translate(-540,-960)}s[1](t,t-s[0]);c.restore()};
function vframe(t){V.sort((a,b)=>a[0]-b[0]);let s=V[0];for(const v of V)if(t>=v[0]-1e-6)s=v;const o=s[2],d=t-s[0];TT=t;TKF=null;
 if(o.whip&&d<.17){acV=acV||Object.assign(document.createElement('canvas'),{width:1080,height:1920});const n=15;for(let i=0;i<n;i++){const u=cl((d+.026-i*.0021)/.18),q=Math.pow(1-u,3);c=acV.getContext('2d');paintV(s,t,[o.whip[0]*q*.72,o.whip[1]*q*.72]);vx.setTransform(1,0,0,1,0,0);vx.globalCompositeOperation='source-over';vx.globalAlpha=1/(i+1);vx.drawImage(acV,0,0)}c=vx;c.globalAlpha=1}else{c=vx;paintV(s,t)}
 c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';if(!o.novig)vig();if(o.over)o.over(t,d);if(window.HUD)HUD(t);c.textAlign='center';if(o.cap!==0)capt(t,o.cap||345,o.capz);return VC}
