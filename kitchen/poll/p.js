const{chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file://'+__dirname+'/f.html');
await p.evaluate(()=>document.fonts.load('700 50px Talk'));
const r=await p.evaluate(()=>{const out={};
const C=[['1_Imperial_China','IMPERIAL CHINA','china',{f:'smug',n6:0},'#d8453a','#8e1f22'],['2_Mongol_Empire','MONGOL EMPIRE','mongol',{f:'angry',n6:0},'#f0b13c','#a8601c'],['3_France','FRANCE','french',{f:'smile',hip:1,n6:0},'#5b8fd8','#22407f'],['4_United_States','UNITED STATES','general',{f:'smug'},'#7fa65a','#36522c'],['5_Farmer','','farmer',{cst:1,f:'flat'},'','']];
const mk=(w,h)=>{const e=document.createElement('canvas');e.width=w;e.height=h;c=e.getContext('2d');c.textAlign='center';c.lineJoin='round';return e};
const flag=(n,x,y)=>{c.save();c.translate(x,y);c.rotate(.04);ink('M-6,-10 L-6,330',16);ink('M-6,-10 L-6,330',9,'#8a5b30');const W=250,H=160;if(n===2)['#2a4fa0','#fff','#d2362f'].forEach((q,i)=>{c.fillStyle=q;c.fillRect(i*W/3,0,W/3+1,H)});else{for(let i=0;i<13;i++){c.fillStyle=i%2?'#fff':'#c4342a';c.fillRect(0,i*H/13,W,H/13+.6)}c.fillStyle='#2b3f7a';c.fillRect(0,0,W*.42,H*7/13);c.fillStyle='#fff';for(let j=0;j<5;j++)for(let i=0;i<6;i++){c.beginPath();c.arc(11+i*17,10+j*16.5,3.6,0,7);c.fill()}}c.lineWidth=7;c.strokeStyle=K;c.strokeRect(0,0,W,H);c.restore()};
const drop=(l,o,k,x,y)=>{TT=905;TKF=null;act(l,x,y,{k,ns:1,z:3,...o})};
C.forEach(([n,t,a,o,c1,c2],i)=>{let e;
 if(t){e=mk(1080,1080);const g=c.createRadialGradient(540,520,60,540,540,800);g.addColorStop(0,c1);g.addColorStop(1,c2);c.fillStyle=g;c.fillRect(0,0,1080,1080);c.fillStyle='rgba(255,255,255,.10)';for(let j=0;j<16;j++){const q=j*Math.PI/8;c.beginPath();c.moveTo(540,560);c.lineTo(540+1200*Math.cos(q),560+1200*Math.sin(q));c.lineTo(540+1200*Math.cos(q+.2),560+1200*Math.sin(q+.2));c.fill()}
 if(i>1)flag(i,800,90);drop(a,o,2.15,i>1?470:540,1085);c.fillStyle='rgba(15,10,8,.55)';c.fillRect(0,880,1080,200);TXT(t,540,1012,t.length>13?106:122,'#ffd91f',K,.18);out[n]=e.toDataURL('image/jpeg',.93)}
 e=mk(1000,1200);drop(a,o,2.1,500,1130);out['character_'+n.slice(2)]=e.toDataURL('image/png')});return out});
for(const k in r)fs.writeFileSync(`out/${k}.${r[k].includes('jpeg')?'jpg':'png'}`,Buffer.from(r[k].split(',')[1],'base64'));await b.close()})()
