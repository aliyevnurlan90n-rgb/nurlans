{const v=mk();full(G(0,0,0,600,[0,'#0a5a6a'],[.5,'#2fae8e'],[1,'#e9ee7a']));
 c.fillStyle=RG(960,470,900,[0,'rgba(255,246,150,.95)'],[.5,'rgba(240,230,110,.45)'],[1,'rgba(60,160,110,0)']);c.fillRect(0,0,1920,600);
 const leaf=(x,y,r,L,w,col)=>{c.save();c.translate(x,y);c.rotate(r);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(L*.42,-w,L,0);c.quadraticCurveTo(L*.42,w*.8,0,0);c.fillStyle=col;c.fill();c.lineWidth=4;c.strokeStyle='rgba(4,40,28,.7)';c.stroke();c.restore()};
 for(const[x,w]of[[120,54],[560,34],[760,26],[1190,28],[1400,36],[1800,56]]){c.fillStyle='rgba(28,110,84,.6)';c.beginPath();c.moveTo(x-w*.5,-20);c.lineTo(x+w*.5,-20);c.lineTo(x+w*.8,600);c.lineTo(x-w*.8,600);c.fill()}
 sd=5;for(const[col,y,n]of[['#1a7a58',120,22],['#0d5444',50,24]])for(let k=0;k<n;k++)leaf(k*88-40,y-70,1.57+(rn()-.5)*1.3,150+rn()*60,40,col);
 const bush=(x,y,n,L,w,cols,sp=.22)=>{for(let j=0;j<n;j++){const i=j%2?(n-1)/2+Math.ceil(j/2)*0+((n-1)/2-(j>>1)):(j>>1);leaf(x+(i-(n-1)/2)*18,y,-1.57+(i-(n-1)/2)*sp,L,w,cols[j%cols.length])}};
 for(const x of[-10,330,960,1590,1930])bush(x,590,9,200,36,['#2f9a63','#217f55']);
 const GY=560;
 // the earth, and the room under it
 const cave='M-40,812 C120,790 250,800 330,760 C420,650 640,622 960,618 C1290,616 1500,646 1590,752 C1680,800 1800,792 1960,806 L1960,1120 L-40,1120Z';
 sh('M-40,566 C300,548 700,572 960,560 C1300,548 1600,570 1960,556 L1960,1120 L-40,1120Z','#6d4526',{b:18,e:26,w:7,br:9});
 for(const[x,y,r]of[[90,690,30],[250,650,18],[1700,670,34],[1850,730,20],[420,625,14],[1540,628,16]]){sh(el(x,y,r*1.2,r),'#9a8a78',{b:4,e:7,w:5})}
 c.save();c.lineWidth=7;c.strokeStyle='#3f2614';for(const[x,q]of[[180,1],[520,-1],[1450,1],[1640,-1]]){c.beginPath();c.moveTo(x,566);c.quadraticCurveTo(x+24*q,600,x+6*q,640);c.moveTo(x+12*q,600);c.quadraticCurveTo(x+40*q,612,x+46*q,632);c.stroke()}c.restore();
 // grass edge
 sd=9;for(let x=-10;x<1940;x+=26){c.fillStyle=(x/26|0)%2?'#3fa85f':'#2c8a50';c.strokeStyle='#0c2a1a';c.lineWidth=4;c.beginPath();c.moveTo(x-20,578);c.quadraticCurveTo(x-6,560,x-10+rn()*20,528+rn()*14);c.quadraticCurveTo(x+12,560,x+22,578);c.closePath();c.stroke();c.fill()}
 {const cp=new Path2D(cave);c.fillStyle='#24140c';c.fill(cp);c.save();c.clip(cp);c.fillStyle=RG(960,850,760,[0,'#ffd76a'],[.38,'#e8973a'],[.72,'#8a4a20'],[1,'#2c180d']);c.fillRect(0,600,1920,520);
  c.lineWidth=5;c.strokeStyle='rgba(60,28,10,.35)';for(let i=0;i<11;i++){const x=120+i*170;c.beginPath();c.moveTo(x,690);c.quadraticCurveTo(x+18,830,x-8,1080);c.stroke()}c.restore();c.lineWidth=11;c.strokeStyle='#140b06';c.stroke(cp)}
 // wooden props
 for(const x of[452,1470]){sh(`M${x-17},690 L${x+15},688 L${x+18},1100 L${x-19},1100Z`,'#9b6b3a',{b:6,e:9,w:5})}
 sh('M400,668 L1520,662 L1524,700 L398,706Z','#a87542',{b:7,e:11,w:5.5});
 // ladder up to a hatch, exactly where a soldier stands
 for(const x of[1572,1652])sh(`M${x-8},572 L${x+8},572 L${x+9},1100 L${x-9},1100Z`,'#b98852',{b:4,e:6,w:4.5});for(let y=640;y<1080;y+=62)sh(`M1562,${y} L1664,${y-3} L1664,${y+13} L1562,${y+16}Z`,'#b98852',{b:3,e:5,w:4});
 // soldiers looking everywhere but down
 const sol=(x,k,l,n,sk,f,lk,t)=>lit(()=>act('gi',x,GY+8,{k,l,n6:n,sk,br:9+n,f,ns:1,lk,t}),{out:3.5});
 sol(170,.80,0,0,'b','tser',10,-.04);sol(560,.80,1,7,'c','tconf',-8,.02);sol(1290,.80,0,4,'d','tconf',10,-.04);sol(1690,.80,1,2,'b','tworry',-6,.03);
 sh('M1540,556 L1690,552 L1692,574 L1540,578Z','#a87542',{b:4,e:7,w:5});
 // lantern
 c.lineWidth=6;c.strokeStyle='#17100b';c.beginPath();c.moveTo(1250,700);c.lineTo(1250,752);c.stroke();c.save();c.fillStyle=RG(1250,800,190,[0,'rgba(255,240,160,.95)'],[1,'rgba(255,200,80,0)']);c.fillRect(1050,600,400,400);c.restore();sh('M1222,762 L1278,762 L1288,836 L1212,836Z','#fff0a0',{e:0,w:6});sh('M1214,748 L1286,748 L1280,766 L1220,766Z','#4a4038',{e:0,w:5});sh('M1206,834 L1294,834 L1290,852 L1210,852Z','#4a4038',{e:0,w:5});
 // neighbours, further back
 lit(()=>act('farmer',625,1290,{k:1.22,ns:1,n6:2,nb:1,f:'tcalm',t:.02}),{haze:'rgba(120,60,20,.22)',out:3});
 lit(()=>act('farmer',1395,1300,{k:1.22,l:1,ns:1,n6:0,nb:1,f:'tcalm',t:.02}),{haze:'rgba(120,60,20,.22)',out:3});
 const F={k:1.95,ns:1,f:'tknow',t:-.02},fx=975,fy=1420;
 lit(()=>act('farmer',fx,fy,F),{out:6});steam(fx+60,fy-(292-124)*1.95);
 vig(.35);save('D_Tunnel',v,44,1034)}
return out});
