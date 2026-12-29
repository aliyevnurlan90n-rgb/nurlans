// HistoryLite: round logo + channel background. node ../brand/brand.js  (in rest)
const{chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.route('**/people6.js',r=>r.fulfill({contentType:'text/javascript',body:fs.readFileSync('/home/user/nurlans/kitchen/rest/people6.js','utf8').replace('const FRV=[null,',"const FRV=[null,{x:1,y:1,noh:1,w:'crop',H:'#5a3820',f:['cheek']},")}));await p.goto('file:///home/user/nurlans/kitchen/rest/f.html');const R=await p.evaluate(async()=>{await document.fonts.load('700 50px Talk');CALM=1;TT=1;const INK='#17120f';
const mk=(w,h)=>{const v=document.createElement('canvas');v.width=w;v.height=h;c=v.getContext('2d');c.lineJoin=c.lineCap='round';return v};
const P=(pts,fill,lw,st=INK)=>{c.beginPath();for(const q of pts)q.length===2?(c._s?c.lineTo(...q):c.moveTo(...q),c._s=1):q.length===4?c.quadraticCurveTo(...q):c.bezierCurveTo(...q);c._s=0;if(fill){c.closePath();c.fillStyle=fill;c.fill()}if(lw){c.lineWidth=lw;c.strokeStyle=st;c.stroke()}};
// the host: a small, very sure of himself emperor-type with a huge hat (own design)
const hat=(x,y,k)=>{c.save();c.translate(x,y);c.scale(k,k);c.rotate(-.05);
 const g=c.createLinearGradient(0,-190,0,-20);g.addColorStop(0,'#3d4a78');g.addColorStop(1,'#1c2443');
 const sh=[[-196,-22],[-214,-74,-150,-92],[-104,-196,4,-196],[112,-196,152,-92],[216,-76,198,-24],[100,-58,0,-56],[-100,-56,-196,-22]];P(sh,g,7);
 c.save();c.beginPath();c.moveTo(-196,-22);c.quadraticCurveTo(-214,-74,-150,-92);c.quadraticCurveTo(-104,-196,4,-196);c.quadraticCurveTo(112,-196,152,-92);c.quadraticCurveTo(216,-76,198,-24);c.quadraticCurveTo(100,-58,0,-56);c.quadraticCurveTo(-100,-56,-196,-22);c.clip();
 c.globalAlpha=.18;c.fillStyle='#fff';c.filter='blur(14px)';c.beginPath();c.ellipse(-60,-140,62,26,-.5,0,7);c.fill();c.filter='none';c.globalAlpha=1;c.restore();
 P([[-150,-90],[-104,-184,4,-184],[108,-184,150,-90]],0,9,'#e0b64c');P([[-188,-34],[-96,-70,0,-70],[96,-70,190,-36]],0,9,'#e0b64c');
 for(const[r,f]of[[30,'#c0392b'],[20,'#f3ead2'],[10,'#2f4f9a']]){c.beginPath();c.arc(8,-124,r,0,7);c.fillStyle=f;c.fill();c.lineWidth=r===30?6:2.5;c.strokeStyle=INK;c.stroke()}c.restore()};

const out={};let v;const X=800,Y=880,Q=345,LW=24;
const bez=(d,f,w=LW,st=INK)=>{const p=new Path2D(d);if(f){c.fillStyle=f;c.fill(p)}if(w){c.lineWidth=w;c.strokeStyle=st;c.stroke(p)}return p};
const dot=(x,y,r,f,w=0)=>{c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=f;c.fill();if(w){c.lineWidth=w;c.strokeStyle=INK;c.stroke()}};
const base=(col,z=1)=>{v=mk(1600,1600);c.fillStyle=col;c.fillRect(0,0,1600,1600);const g=c.createRadialGradient(X,820,80,X,820,820);g.addColorStop(0,'rgba(255,255,255,.38)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,1600,1600);c.lineCap=c.lineJoin='round';c.translate(800,850);c.scale(z,z);c.translate(-800,-850)};
const body=(f)=>bez('M500,1640 C480,1400 500,1240 600,1170 L1000,1170 C1100,1240 1120,1400 1100,1640Z',f);
const head=(sk='#fde3d3')=>{dot(X,Y,Q,sk,LW);c.save();c.beginPath();c.arc(X,Y,Q-12,0,7);c.clip();const g=c.createRadialGradient(X-60,Y-60,150,X,Y,Q*1.1);g.addColorStop(0,'rgba(120,40,20,0)');g.addColorStop(1,'rgba(120,40,20,.16)');c.fillStyle=g;c.fillRect(0,0,1600,1600);c.restore()};
const face=(o={})=>{const ey=Y+(o.ey??45),dx=70;for(const x of[-95,115]){dot(X+dx+x,ey,30,INK);dot(X+dx+x+9,ey-10,8,'#fff')}
 c.strokeStyle=o.br||'#4a2d1a';c.lineWidth=27;c.beginPath();c.moveTo(X+dx-160,ey-98);c.quadraticCurveTo(X+dx-95,ey-98,X+dx-40,ey-66);c.stroke();c.beginPath();c.moveTo(X+dx+58,ey-92);c.quadraticCurveTo(X+dx+115,ey-148,X+dx+175,ey-96);c.stroke();
 if(!o.nomouth){c.strokeStyle=INK;c.lineWidth=19;c.beginPath();c.moveTo(X+dx-60,ey+125);c.quadraticCurveTo(X+dx+50,ey+172,X+dx+130,ey+88);c.stroke();c.beginPath();c.moveTo(X+dx+112,ey+72);c.quadraticCurveTo(X+dx+146,ey+82,X+dx+144,ey+112);c.stroke()}
 if(!o.nob){c.fillStyle='rgba(235,90,80,.28)';for(const x of[-170,178]){c.beginPath();c.ellipse(X+dx+x,ey+92,46,34,0,0,7);c.fill()}}};
const done=(n)=>{out['c'+n]=v.toDataURL('image/png')};
// 1 Napoleon
base('#f6b52e');body('#2f4a86');bez('M560,1215 L1030,1640',0,64);bez('M560,1215 L1030,1640',0,38,'#fff6e2');for(const s of[-1,1])bez(`M${X+s*330},1290 C${X+s*330},1180 ${X+s*200},1160 ${X+s*165},1205 C${X+s*200},1270 ${X+s*260},1300 ${X+s*330},1290Z`,'#e8b740');
head();bez(`M${X-335},${Y+90} C${X-370},${Y-120} ${X-270},${Y-290} ${X-60},${Y-330} C${X-190},${Y-200} ${X-190},${Y-20} ${X-335},${Y+90}Z`,'#5a3820');face();hat(X-5,Y-92,3.0);done(1);
// 2 Caesar
base('#c9382f',1.2);body('#fbf4e4');bez('M560,1640 C600,1420 760,1260 1000,1170 C1100,1240 1120,1400 1100,1640Z','#8f1f26');bez('M690,1640 C730,1500 850,1370 1010,1290',0,14,'#f0c251');
head('#f6cfae');bez(`M${X-342},${Y+40} C${X-400},${Y-260} ${X-190},${Y-420} ${X+30},${Y-400} C${X+260},${Y-400} ${X+370},${Y-220} ${X+335},${Y-40} C${X+300},${Y-150} ${X+270},${Y-190} ${X+215},${Y-215} L${X+170},${Y-160} L${X+110},${Y-225} L${X+50},${Y-160} L${X-10},${Y-225} L${X-70},${Y-160} L${X-130},${Y-215} C${X-230},${Y-150} ${X-250},${Y-40} ${X-342},${Y+40}Z`,'#6b4326');face();
{const leaf=(x,y,r,s)=>{c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);bez('M0,0 C-44,-36 -36,-104 0,-140 C36,-104 44,-36 0,0Z','#f5c542',19);bez('M0,-16 L0,-96',0,8,'#b9801c');c.restore()};
 for(const s of[-1,1])for(let k=0;k<6;k++){const a=-1.5708+s*(1.62-k*.27),R=Q+18;leaf(X+Math.cos(a)*R,Y-26+Math.sin(a)*R,a+1.5708+s*(-1.0),1.05);}dot(X,Y-26-Q-26,34,'#e2463a',16)}done(2);
// 3 pharaoh
base('#1f9aa0',1.14);bez(`M${X-440},1420 C${X-500},1050 ${X-470},700 ${X-330},560 C${X-180},420 ${X+180},420 ${X+330},560 C${X+470},700 ${X+500},1050 ${X+440},1420 L${X+230},1420 L${X-230},1420Z`,'#f3bf3a');
{const p=new Path2D(`M${X-440},1420 C${X-500},1050 ${X-470},700 ${X-330},560 C${X-180},420 ${X+180},420 ${X+330},560 C${X+470},700 ${X+500},1050 ${X+440},1420Z`);c.save();c.clip(p);for(let k=0;k<9;k++){c.lineWidth=40;c.strokeStyle='#27519b';c.beginPath();c.moveTo(X-560,760+k*88);c.lineTo(X-250,700+k*88);c.stroke();c.beginPath();c.moveTo(X+560,760+k*88);c.lineTo(X+250,700+k*88);c.stroke()}c.restore();c.lineWidth=LW;c.strokeStyle=INK;c.stroke(p)}
body('#c98a55');bez('M520,1330 C640,1180 960,1180 1080,1330 C1000,1500 600,1500 520,1330Z','#f3bf3a');bez('M575,1345 C690,1250 910,1250 1025,1345',0,30,'#27519b');bez('M610,1412 C710,1340 890,1340 990,1412',0,26,'#d2433a');
head('#d79b66');{c.save();c.beginPath();c.arc(X,Y,Q,0,7);c.clip();bez(`M${X-420},${Y-120} C${X-200},${Y-235} ${X+200},${Y-235} ${X+420},${Y-120} L${X+420},${Y-420} L${X-420},${Y-420}Z`,'#f3bf3a');c.restore();dot(X,Y,Q,'rgba(0,0,0,0)',LW)}
for(const x of[-25,185]){bez(`M${X+x+36},${Y+42} L${X+x+92},${Y+30}`,0,17)}face({br:INK,nob:1});
bez(`M${X-34},${Y-190} C${X-50},${Y-300} ${X-78},${Y-330} ${X-40},${Y-410} C${X-14},${Y-452} ${X+52},${Y-440} ${X+52},${Y-392} C${X+48},${Y-330} ${X+30},${Y-300} ${X+34},${Y-190}Z`,'#f7d264',20);dot(X+14,Y-396,11,INK);bez(`M${X+48},${Y-388} L${X+88},${Y-376}`,0,12,'#d2433a');
bez(`M${X+72},${Y+338} L${X+148},${Y+318} L${X+138},${Y+520} C${X+120},${Y+548} ${X+98},${Y+548} ${X+84},${Y+520}Z`,'#27519b',20);done(3);
// 4 Viking (no horns: real Vikings had none)
base('#3f7fb5',1.1);body('#7a5a3c');bez('M470,1300 C560,1130 1040,1130 1130,1300 C1060,1390 1000,1330 940,1390 C880,1330 820,1400 760,1340 C700,1400 640,1330 580,1390 C540,1340 500,1360 470,1300Z','#d8c3a0');
head();bez(`M${X-338},${Y+30} C${X-300},${Y+110} ${X-160},${Y+120} ${X-60},${Y+110} C${X+40},${Y+80} ${X+170},${Y+80} ${X+230},${Y+112} C${X+290},${Y+110} ${X+330},${Y+70} ${X+340},${Y+30} C${X+400},${Y+290} ${X+240},${Y+470} ${X+70},${Y+570} C${X-150},${Y+480} ${X-390},${Y+300} ${X-338},${Y+30}Z`,'#d9692a');
for(const[a,b]of[[-190,250],[-60,330],[80,370],[200,270]])bez(`M${X+a},${Y+b-70} Q${X+a+20},${Y+b} ${X+a+46},${Y+b+50}`,0,14,'#a8481a');face({br:'#a8481a',nomouth:1,nob:1,ey:28});bez(`M${X-10},${Y+190} Q${X+110},${Y+250} ${X+205},${Y+165}`,'',19);
bez(`M${X-385},${Y-125} C${X-370},${Y-400} ${X-160},${Y-520} ${X},${Y-600} C${X+160},${Y-520} ${X+370},${Y-390} ${X+385},${Y-95} C${X+200},${Y-170} ${X-200},${Y-170} ${X-385},${Y-95}Z`,'#aeb9c2');c.save();c.globalAlpha=.4;c.fillStyle='#fff';c.beginPath();c.ellipse(X-170,Y-330,60,110,.55,0,7);c.fill();c.restore();
bez(`M${X-36},${Y-150} L${X-30},${Y-588} L${X+30},${Y-588} L${X+36},${Y-150}Z`,'#d9a441',18);bez(`M${X-395},${Y-190} C${X-200},${Y-275} ${X+200},${Y-275} ${X+395},${Y-190} L${X+392},${Y-110} C${X+200},${Y-188} ${X-200},${Y-188} ${X-392},${Y-110}Z`,'#d9a441');for(let k=-3;k<4;k++)dot(X+k*108,Y-212+Math.abs(k)**2*7.5,13,'#6e4a14');done(4);
// 5 queen
base('#8a4fb0',1.06);bez(`M${X-300},1000 C${X-520},900 ${X-470},520 ${X-230},470 C${X-120},420 ${X+120},420 ${X+230},470 C${X+470},520 ${X+520},900 ${X+300},1000Z`,'#c6521f');body('#1f6f5c');bez(`M${X-60},1640 L${X-90},1230 L${X+90},1230 L${X+60},1640Z`,'#f3d37a',18);
{const n=15;for(let k=0;k<n;k++){const a=.12+k*(Math.PI-.24)/(n-1),x=X+Math.cos(a)*430,y=1050+Math.sin(a)*215;c.beginPath();c.ellipse(x,y,64,78,a-1.57,0,7);c.fillStyle='#fffaf0';c.fill();c.lineWidth=18;c.strokeStyle=INK;c.stroke()}bez(`M${X-300},1090 C${X-250},1240 ${X+250},1240 ${X+300},1090Z`,'#fffaf0',0)}
head('#fdeade');bez(`M${X-330},${Y-20} C${X-360},${Y-260} ${X-180},${Y-385} ${X},${Y-385} C${X+180},${Y-385} ${X+360},${Y-260} ${X+330},${Y-20} C${X+280},${Y-190} ${X+130},${Y-240} ${X},${Y-215} C${X-130},${Y-240} ${X-280},${Y-190} ${X-330},${Y-20}Z`,'#d9622a');face({br:'#a5461a'});
for(const x of[-20,190])for(const d of[-1,1])bez(`M${X+x+d*4+22*d},${Y+24} L${X+x+46*d},${Y+4}`,0,11);
bez(`M${X-235},${Y-330} L${X-270},${Y-570} L${X-130},${Y-465} L${X},${Y-630} L${X+130},${Y-465} L${X+270},${Y-570} L${X+235},${Y-330} C${X+90},${Y-372} ${X-90},${Y-372} ${X-235},${Y-330}Z`,'#f6c63f');for(const[x,y]of[[-270,-572],[0,-632],[270,-572]])dot(X+x,Y+y,28,'#fff6e2',16);for(const[x,f]of[[-120,'#2f8fd0'],[0,'#e2463a'],[120,'#2f8fd0']])dot(X+x,Y-418+Math.abs(x)*.04,26,f,14);done(5);
return out});
for(const k in R)fs.writeFileSync('../brand/'+k+'.png',Buffer.from(R[k].split(',')[1],'base64'));await b.close()})()
