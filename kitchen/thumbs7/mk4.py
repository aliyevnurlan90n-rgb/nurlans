s=open('fin.js').read()
i=s.index("{const v=mk()");j=s.index("return out});",i)
A="""{const v=mk();full(G(0,0,0,1080,[0,'#0c5b50'],[.45,'#2fa06a'],[1,'#0d5a48']));
 c.fillStyle=RG(1090,520,900,[0,'#fff3a0'],[.30,'#f3e76a'],[.62,'rgba(150,205,90,.75)'],[1,'rgba(30,130,90,0)']);c.fillRect(0,0,1920,1080);
 c.fillStyle='rgba(255,250,190,.20)';for(const[x,w]of[[560,90],[860,150],[1230,110],[1500,170]]){c.beginPath();c.moveTo(x+260,-10);c.lineTo(x+260+w*.6,-10);c.lineTo(x+w*1.3-160,1080);c.lineTo(x-160,1080);c.fill()}
 const soft=q=>['#4fb56c','#41a562','#1f9a66','#178757'].includes(q);const leaf=(x,y,r,L,w,col,ed)=>{if(soft(col))ed=2;c.save();c.translate(x,y);c.rotate(r);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(L*.42,-w,L,0);c.quadraticCurveTo(L*.42,w*.8,0,0);c.fillStyle=col;c.fill();if(ed!==0){c.lineWidth=ed===2?2.5:5;c.strokeStyle=ed===2?'rgba(4,60,40,.45)':'#06140f';c.stroke();if(ed===2){c.restore();return}c.lineWidth=3;c.strokeStyle='rgba(5,30,20,.35)';c.beginPath();c.moveTo(10,0);c.lineTo(L*.84,0);c.stroke()}c.restore()};
 const tree=(x,w,col,ed)=>{const g=new Path2D(`M${x-w*.42},-20 C${x-w*.5},400 ${x-w*.36},760 ${x-w*.85},1100 L${x+w*.85},1100 C${x+w*.38},760 ${x+w*.52},400 ${x+w*.44},-20Z`);c.fillStyle=col;c.fill(g);if(ed){c.lineWidth=7;c.strokeStyle='#0d0a07';c.stroke(g);c.save();c.clip(g);c.lineWidth=4;c.strokeStyle='rgba(0,0,0,.25)';for(let i=0;i<6;i++){c.beginPath();const a=x-w*.3+i*w*.12;c.moveTo(a,230+i*60);c.quadraticCurveTo(a+8,330+i*50,a-4,430+i*70);c.stroke()}c.restore()}};
 for(const[x,w]of[[250,44],[730,36],[1330,40],[1600,50]])tree(x,w,'rgba(38,120,78,.55)');
 // canopy behind the title
 sd=5;for(const[col,y,n]of[['#1a7a58',150,22],['#0d5444',70,24]])for(let k=0;k<n;k++)leaf(k*88-40,y-70,1.57+(rn()-.5)*1.3,170+rn()*70,42,col,0);
 const bush=(x,y,n,L,w,cols,sp=.2)=>{const o=[...Array(n).keys()].sort((a,b)=>Math.abs(b-(n-1)/2)-Math.abs(a-(n-1)/2));for(const i of o)leaf(x+(i-(n-1)/2)*20,y,-1.57+(i-(n-1)/2)*sp,L*(1-.035*Math.abs(i-(n-1)/2)),w,cols[i%cols.length])};
 const peek=(x,y,k,l,n,f,hz,cols,L,hid)=>{lit(()=>act('farmer',x,y+230*k,{k,ns:1,l,n6:n,f,t:-.02,nb:1}),{haze:hz,out:2.5});bush(x+(l?-14:14)*k,y+(hid??50)*k+L*.96,11,L,46+k*8,cols,.17)};
 const g1=['#4fb56c','#41a562'],g2=['#1f9a66','#178757'],g3=['#0f7a5a','#0b684c'];
 peek(715,400,.56,0,0,'tcalm','rgba(120,190,100,.30)',g1,210);peek(1478,392,.62,1,0,'tcalm','rgba(120,190,100,.30)',g1,210);
 for(const x of[560,880,1330,1640])bush(x,820,7,260,46,g1);
 peek(1790,470,.98,1,0,'tser','rgba(20,110,80,.10)',g2,300);
 peek(110,500,.98,0,2,'tcalm','rgba(20,110,80,.10)',g2,300);
 for(const x of[720,1420])bush(x,960,7,280,50,g2);
 // right behind him, having lunch
 lit(()=>act('farmer',440,1092,{k:1.84,ns:1,f:'tknow',t:-.02}),{out:4});
 peek(1620,745,1.26,1,0,'tknow',null,g3,320,72);
 for(const x of[60,1880])bush(x,1130,7,330,56,g3);
 const Q={k:2.76,ns:1,sk:'d',f:'tfront',gun:0,br:12,t:-.03,n6:0,lk:-20},sx=1090,sy=1404;
 lit(()=>act('gi',sx,sy,Q),{out:5});
 for(const[x,y,L]of[[450,1150,170],[330,1165,200],[180,1190,230],[690,1190,220],[1440,1190,250],[1760,1200,260]])bush(x,y,7,L,52,['#0b5a46','#094c3c'],.24);
 save('A_Jungle',v,44,1034)}
"""
C="""{const v=mk();full(G(0,0,0,760,[0,'#c81e1c'],[.40,'#f4501c'],[.74,'#ff9526'],[1,'#ffd257']));
 c.fillStyle='rgba(255,216,96,.16)';for(let i=0;i<13;i++){const a=Math.PI+(i+.25)*.2417;c.beginPath();c.moveTo(960,730);c.lineTo(960+1700*Math.cos(a),730+1700*Math.sin(a));c.lineTo(960+1700*Math.cos(a+.12),730+1700*Math.sin(a+.12));c.fill()}
 // paratroopers, far off
 for(const[x,y,k]of[[80,300,.95],[640,455,.6],[1275,470,.6],[1850,330,.85],[560,520,.42]]){c.save();c.translate(x,y);c.scale(k,k);c.fillStyle='#8e2a1c';c.strokeStyle='#8e2a1c';c.lineWidth=3;c.beginPath();c.arc(0,0,44,Math.PI,0);c.quadraticCurveTo(30,-12,15,0);c.quadraticCurveTo(0,-12,-15,0);c.quadraticCurveTo(-30,-12,-44,0);c.fill();for(const q of[-42,-15,15,42]){c.beginPath();c.moveTo(q,0);c.lineTo(0,52);c.stroke()}c.fill(E(0,56,8,9));c.fillRect(-7,62,14,22);c.restore()}
 c.fillStyle='#c23c22';c.beginPath();c.moveTo(-20,640);for(const[x,y]of[[110,520],[260,580],[430,480],[640,600],[960,640],[1270,600],[1470,500],[1660,575],[1830,470],[1960,550]])c.quadraticCurveTo(x-70,y,x,y+8);c.lineTo(1960,1100);c.lineTo(-20,1100);c.fill();
 fire(250,455,.80,77,-.5);fire(1700,480,.66,1234,.7);
 heliAt(470,335,.50,-.10,0,'rgba(80,24,20,.22)');heliAt(1500,335,.70,.10,1,'rgba(80,24,20,.12)');
 // the army goes on forever: flat rows of helmets and rifles
 [[640,30,'#b8401f',60],[676,37,'#96321b',74],[722,46,'#742817',92],[782,58,'#531f14',116]].forEach(([y,r,col,st],q)=>{c.fillStyle=c.strokeStyle=col;c.lineWidth=5+q;for(let x=-30+(q%2)*st/2;x<1960;x+=st){c.beginPath();c.moveTo(x+r*.95,y+r*.4);c.lineTo(x+r*1.25,y-r*1.25);c.stroke();c.beginPath();c.arc(x,y,r,Math.PI,0);c.lineTo(x+r*1.12,y+6);c.lineTo(x+r*.8,y+12);c.lineTo(x+r*.8,y+400);c.lineTo(x-r*.8,y+400);c.lineTo(x-r*.8,y+12);c.lineTo(x-r*1.12,y+6);c.fill()}});
 c.fillStyle=G(0,800,0,1080,[0,'rgba(74,30,18,0)'],[1,'rgba(74,30,18,.75)']);c.fillRect(0,800,1920,280);
 c.fillStyle=RG(945,760,470,[0,'rgba(255,214,96,.92)'],[.5,'rgba(255,160,56,.50)'],[1,'rgba(255,120,40,0)']);c.fillRect(300,100,1300,980);
 const sol=(x,y,k,l,n,sk,f,hz,ou=2.5,lk=0)=>lit(()=>act('gi',x,y,{k,l,n6:n,sk,br:9+n,f,ns:1,lk,t:l?-.03:-.05}),{haze:hz,out:ou});
 for(const q of[[60,985,1.22,0,0,'b','tcalm'],[345,965,1.22,0,7,'c','tser'],[1545,965,1.22,1,2,'b','tcalm'],[1850,985,1.22,1,0,'d','tser']])sol(...q,'rgba(150,52,26,.38)');
 for(const q of[[120,1235,1.74,0,4,'d','tser'],[492,1262,1.68,0,0,'d','tstart2'],[1478,1262,1.68,1,0,'b','tworry'],[1838,1235,1.74,1,7,'c','tconf']])sol(...q,null,4);
 const F={k:2.34,ns:1,f:'ttired',t:-.03},fx=945,fy=1262;
 lit(()=>act('farmer',fx,fy,F),{out:6});
 {const y=fy-(292-124)*2.34;for(const[a,h2]of[[10,64],[46,84]]){c.save();c.filter='blur(3px)';c.globalAlpha=.75;c.lineWidth=9;c.strokeStyle='#fffaf0';c.beginPath();const x=fx+a*2.34;c.moveTo(x,y);c.bezierCurveTo(x-20,y-h2*.35,x+22,y-h2*.62,x-2,y-h2);c.stroke();c.restore()}}
 save('C_Farmer',v,40,1034)}
"""
s=s[:i]+A+C+s[j:]
s=s.replace(" tstart:"," tfront:(X,Y)=>{eye(X-26,Y-4,23,26,-10,2);eye(X+27,Y-5,22,26,-10,2);sh(`M${X-13},${Y+48} C${X-14},${Y+30} ${X+18},${Y+29} ${X+18},${Y+47} C${X+20},${Y+72} ${X-13},${Y+73} ${X-13},${Y+48}Z`,'#5d0f1b',{e:0,w:2.8,in:()=>{c.fillStyle='#fff';c.fillRect(X-20,Y+28,50,10);c.fillStyle='#d9596b';c.fill(E(X+3,Y+69,12,8))}})},\n tstart:",1).replace(" tstart:"," tstart2:(X,Y)=>{eye(X-24,Y-3,20,23,6,2);eye(X+25,Y-4,19,23,6,2);sh(el(X+6,Y+44,10,13),'#5d0f1b',{e:0,w:2.8})},\n tstart:",1).replace("/f_${k}.png","/g_${k}.png")
open('fin4.js','w').write(s)
