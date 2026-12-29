const{chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>console.log(m.text()));await p.goto('file:///home/user/nurlans/kitchen/rest/f.html');
const R=await p.evaluate(async()=>{await document.fonts.load('700 50px Talk');CALM=1;TT=1;const S=4/3,out={};
const mk=()=>{const v=document.createElement('canvas');v.width=2560;v.height=1440;c=v.getContext('2d');c.lineJoin=c.lineCap='round';c.scale(S,S);return v};
const G=(x0,y0,x1,y1,...s)=>{const g=c.createLinearGradient(x0,y0,x1,y1);s.forEach(([a,b])=>g.addColorStop(a,b));return g},RG=(x,y,r,...s)=>{const g=c.createRadialGradient(x,y,0,x,y,r);s.forEach(([a,b])=>g.addColorStop(a,b));return g};
const full=f=>{c.fillStyle=f;c.fillRect(0,0,1920,1080)};
// big title: letters with depth, black edge, light rim, two-colour face
const title=(s,x,y,z,a,b,r=0,al='center')=>{c.save();c.translate(x,y);c.rotate(r);c.font=`700 ${z}px Talk`;c.textAlign=al;c.lineJoin='round';for(let i=16;i>=0;i-=2){c.lineWidth=z*.21;c.strokeStyle='#0b0806';c.strokeText(s,i*.35,i)}c.lineWidth=z*.075;c.strokeStyle='#0b0806';c.strokeText(s,0,0);c.lineWidth=z*.035;c.strokeStyle=a;c.strokeText(s,0,0);c.fillStyle=G(0,-z*.74,0,z*.03,[0,a],[.48,a],[.52,b],[1,b]);c.fillText(s,0,0);c.restore()};
const brand=(x,y,z=104)=>title('HistoryLite',x,y,z,'#ffffff','#e9e4d8');
// rim glow behind a figure
const glow=(col,n,f)=>{const T=c.getTransform(),v=document.createElement('canvas');v.width=2560;v.height=1440;const o=c;c=v.getContext('2d');c.lineJoin=c.lineCap='round';c.setTransform(T);f();c=o;c.save();c.setTransform(1,0,0,1,0,0);c.shadowColor=col;c.shadowBlur=n;c.drawImage(v,0,0);c.shadowBlur=n*.45;c.drawImage(v,0,0);c.restore()};
const heliAt=(x,y,k,r=0,l=0,dark=0)=>at(x,y,1,r,()=>{c.scale(l?-k:k,k);if(dark)c.filter='brightness(.42)';put(lay('heliT',760,340,250,180,2.6,heli));c.fillStyle='rgba(20,16,14,.5)';c.fill(E(0,-142,440,9))});
const pop=v=>{const w=document.createElement('canvas');w.width=2560;w.height=1440;const x=w.getContext('2d');x.filter='saturate(1.28) contrast(1.07) brightness(1.03)';x.drawImage(v,0,0);return w.toDataURL('image/png')};
const vig=(a=.55)=>{c.fillStyle=RG(960,560,1250,[0,'rgba(0,0,0,0)'],[.62,'rgba(0,0,0,0)'],[1,`rgba(8,4,16,${a})`]);c.fillRect(0,0,1920,1080)};
const boom=(x,y,k,o={})=>{c.save();c.translate(x,y);c.fillStyle=RG(0,0,430*k,[0,'rgba(255,225,110,.95)'],[.5,'rgba(255,130,30,.55)'],[1,'rgba(255,90,20,0)']);c.fillRect(-430*k,-430*k,860*k,860*k);let i=0;for(const[r0,cc,sp]of[[250,o.s||'#7a1f2b',.13],[205,'#e8321a',.2],[150,'#ff8a1c',.24],[98,'#ffd83a',.26],[52,'#fffbe0',.2]]){c.beginPath();for(let j=0;j<=44;j++){const q=j/44*6.2832,w=r0*k*(1+sp*(j%2?-1:1)+.09*Math.sin(q*5+i*2));c.lineTo(Math.cos(q)*w,Math.sin(q)*w)}c.closePath();c.fillStyle=cc;c.fill();if(!i){c.lineWidth=7;c.strokeStyle='#17120f';c.stroke()}i++}c.restore()};
// 1 ---- all of them came. he is still eating.
{const v=mk();full(G(0,0,0,800,[0,'#3b1550'],[.35,'#b32a3c'],[.68,'#ff7a22'],[1,'#ffd257']));c.fillStyle=RG(960,600,760,[0,'rgba(255,245,170,.95)'],[.4,'rgba(255,200,80,.5)'],[1,'rgba(255,160,40,0)']);c.fillRect(0,0,1920,1080);
 c.save();c.globalAlpha=.16;c.fillStyle='#fff3b0';for(let i=0;i<26;i+=2){c.beginPath();c.moveTo(960,620);c.arc(960,620,1500,i*6.2832/26,(i+1)*6.2832/26);c.fill()}c.restore();
 for(const[x,w,h]of[[120,260,190],[460,220,130],[1430,240,150],[1800,280,210]]){c.fillStyle='rgba(74,22,60,.75)';c.beginPath();c.moveTo(x-w,690);c.quadraticCurveTo(x-w*.4,690-h*2,x,690-h*1.5);c.quadraticCurveTo(x+w*.5,690-h*1.7,x+w,690);c.fill()}
 for(const[x,y,k,l]of[[250,330,.62,0],[1690,320,.66,1],[600,410,.34,0],[1330,400,.36,1]])heliAt(x,y,k,l?.08:-.08,l,1);
 boom(330,600,1.0);boom(1600,590,1.1);boom(1230,620,.55);boom(690,625,.5);
 full(G(0,640,0,1080,[0,'rgba(0,0,0,0)'],[.02,'#5b6f2c'],[1,'#2f4418']));
 for(let r=0;r<5;r++){const k=.42+r*.135,y=715+r*r*13+r*28;for(let i=0;i<24-r*3;i++){const n=23-r*3,x=960+(i-n/2)*(88+r*30)+(r%2)*36;act('gi',x,y,{k,n6:(i*5+r*7)%24,br:9+(i+r)%9,f:['angry','flat','angry','grit'][(i+r)%3],l:x>960,sk:['b','c','b','d'][(i*3+r)%4]})}if(r===1){tnk(330,790,.62);tnk(1590,790,.62,1)}if(r===3){tnk(70,985,1.05);tnk(1850,985,1.05,1)}}
 c.fillStyle=RG(960,1000,820,[0,'rgba(255,190,80,.50)'],[1,'rgba(255,150,50,0)']);c.fillRect(0,0,1920,1080);
 glow('rgba(255,236,150,.95)',60,()=>act('farmer',940,1212,{k:2.12,ns:1,f:'flat',lk:4,t:-.03}));
 c.fillStyle=G(0,880,0,1080,[0,'rgba(20,6,10,0)'],[1,'rgba(20,6,10,.55)']);c.fillRect(0,880,1920,200);vig(.42);
 title('THE VIETNAM WAR',960,205,204,'#ffe23a','#ffb300');brand(340,1035,112);out.a=pop(v)}
// 2 ---- the patrol and what is watching it
{const v=mk();full(G(0,0,0,1080,[0,'#04222b'],[.45,'#0a5a4c'],[.75,'#063a33'],[1,'#02110f']));c.fillStyle=RG(960,470,820,[0,'rgba(140,255,190,.75)'],[.45,'rgba(60,200,140,.32)'],[1,'rgba(0,60,50,0)']);c.fillRect(0,0,1920,1080);
 seed=5;const leaf=(x,y,r,L,w,col)=>{c.save();c.translate(x,y);c.rotate(r);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(L*.45,-w,L,0);c.quadraticCurveTo(L*.45,w,0,0);c.fillStyle=col;c.fill();c.lineWidth=5;c.strokeStyle='#020c0b';c.stroke();c.beginPath();c.moveTo(8,0);c.lineTo(L*.86,0);c.lineWidth=3;c.strokeStyle='rgba(2,14,12,.55)';c.stroke();c.restore()};
 for(const[x,w]of[[210,60],[520,40],[1390,44],[1700,66]]){c.fillStyle='#04211f';c.beginPath();c.moveTo(x-w/2,0);c.quadraticCurveTo(x-w*.2,540,x-w,1080);c.lineTo(x+w,1080);c.quadraticCurveTo(x+w*.3,540,x+w/2,0);c.fill()}
 for(let i=0;i<16;i++)leaf(i*130-20,1010-((i*37)%60),-1.57+((i*29)%17-8)*.06,430,58,'#07443b');
 // the watchers: hats and eyes in the dark
 const wat=(x,y,k,l,n)=>{const T=c.getTransform(),v=document.createElement('canvas');v.width=2560;v.height=1440;const o=c;c=v.getContext('2d');c.lineJoin=c.lineCap='round';c.setTransform(T);act('farmer',x,y+230*k,{k,ns:1,l,n6:n,f:n%2?'flat':'angry',lk:4,t:-.02,nb:1});c=o;c.save();c.setTransform(1,0,0,1,0,0);c.shadowColor='rgba(150,255,190,.9)';c.shadowBlur=26;c.filter='brightness(.82) saturate(1.1) hue-rotate(14deg)';c.drawImage(v,0,0);c.restore()};
 for(const q of[[590,520,.60,0,3],[1350,520,.60,1,4],[250,560,.86,0,0],[1675,560,.86,1,1],0,[470,760,1.0,0,2],[1480,770,1.0,1,5],[110,810,1.12,0,1],[1815,810,1.12,1,2]]){if(q)wat(...q);else for(let i=0;i<11;i++){leaf(20+i*62,1000+(i%3)*14,-1.57+((i*29)%9-4)*.06,405,54,i%2?'#0a7a55':'#086048');leaf(1900-i*62,1000+(i%3)*14,-1.57-((i*29)%9-4)*.06,405,54,i%2?'#0a7a55':'#086048')}}
 for(let i=0;i<9;i++){leaf(i*74-50,1110,-1.2+i*.02-((i*13)%7)*.09,250,56,i%2?'#0b8a5c':'#0c6a50');leaf(1970-i*74,1110,-1.95-i*.02+((i*13)%7)*.09,250,56,i%2?'#0b8a5c':'#0c6a50')}
 for(let i=0;i<7;i++){leaf(-30,i*70-40,.12+i*.13,300-i*24,50,'#0a6350');leaf(1950,i*70-40,3.02-i*.13,300-i*24,50,'#0a6350')}
 glow('rgba(190,255,190,.95)',64,()=>{const G6={k:2.72,ns:1,sk:'d',f:'shock',br:12,t:-.02,n6:0};const I0=ink;ink=(d,...q)=>{if(typeof d==='string'&&d.startsWith('M-84,-6 C-88,44'))return I0('M-84,-6 C-88,44 -40,92 12,98 C20,95 26,92 31,89',...q);return I0(d,...q)};act('gi',950,1445,G6);ink=I0});
 for(const[x,y,r]of[[705,730,.3],[1262,640,-.35],[1232,800,-.2]])at(x,y,1.9,r,()=>sh('M0,-20 C10,-4 13,4 10,12 C6,20 -6,20 -10,12 C-13,4 -10,-4 0,-20Z','#a9ecff',{b:2,e:3,w:3}));
 for(let i=0;i<10;i++)leaf(110+i*190,1130,-1.57+((i*31)%9-4)*.09,150,40,'#063a31');vig(.65);
 title('THE VIETNAM WAR',960,205,204,'#ffffff','#ffe23a');brand(350,1035,112);out.b=pop(v)}
// 3 ---- face-off over the map
{const v=mk();const M3=(z,lo,la,f)=>{c.save();c.translate(960,610);c.scale(z,z);c.translate(-AX(lo),-AY(la));f();c.restore()};
 full('#0b1450');M3(.92,107.2,17.0,()=>{c.save();c.shadowColor='#4aa8ff';c.shadowBlur=60;for(const n in ASIA){const q=polys(ASIA[n],AX,AY);c.fillStyle=n==='China'?'#7a2bd0':'#2f49b8';c.fill(q)}c.restore();for(const n in ASIA){const q=polys(ASIA[n],AX,AY);c.lineWidth=5;c.strokeStyle='#0a0f38';c.stroke(q)}
  const q=VNP();c.save();c.shadowColor='#fff3a0';c.shadowBlur=90;c.fillStyle='#ffd21f';c.fill(q);c.fill(q);c.restore();c.save();c.clip(q);c.fillStyle='#e8231c';c.fillRect(0,-200,1920,AY(17)+200);c.restore();c.lineWidth=9;c.strokeStyle='#fff';c.stroke(q);c.lineWidth=4;c.strokeStyle='#17120f';c.stroke(q)});
 c.fillStyle=RG(960,590,900,[0,'rgba(255,240,180,.16)'],[1,'rgba(5,5,40,.55)']);c.fillRect(0,0,1920,1080);
 boom(975,625,.62);
 // colliding arrows
 const arr=(x0,x1,y,h,col,d)=>{c.beginPath();const s=Math.sign(x1-x0);c.moveTo(x0,y-h*.42);c.quadraticCurveTo((x0+x1)/2,y-h*.95,x1-s*120,y-h*.42);c.lineTo(x1-s*132,y-h*.95);c.lineTo(x1,y);c.lineTo(x1-s*132,y+h*.95);c.lineTo(x1-s*120,y+h*.42);c.quadraticCurveTo((x0+x1)/2,y-h*.1,x0,y+h*.5);c.closePath();c.lineWidth=20;c.strokeStyle='#0b0806';c.stroke();c.fillStyle=G(0,y-h,0,y+h,[0,col],[1,d]);c.fill();c.lineWidth=5;c.strokeStyle='rgba(255,255,255,.55)';c.stroke()};
 
 glow('rgba(120,190,255,1)',56,()=>act('general',300,1450,{k:2.75,ns:1,gl:1,f:'angry',t:-.04,cig:1}));
 glow('rgba(255,120,80,1)',56,()=>act('farmer',1625,1440,{k:2.6,ns:1,l:1,f:'angry',t:-.04,nb:1}));arr(610,900,700,74,'#6aa5ff','#1b48c4');arr(1330,1050,700,74,'#ff6a4a','#b3140f');vig(.5);
 title('THE VIETNAM WAR',960,205,204,'#ffe23a','#ff9d00');brand(960,1035,112);out.c=pop(v)}
return out});
for(const k in R)fs.writeFileSync(__dirname+'/'+k+'.png',Buffer.from(R[k].split(',')[1],'base64'));await b.close()})()
