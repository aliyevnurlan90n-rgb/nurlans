// three vertical thumbnails 1080x1920. Text and faces stay inside y 285-1635 (the 4:5 middle), clear of the Shorts buttons
const tx=(s,y,z,col='#fff',x=540,r=0,mw=1000)=>at(x,y,()=>{c.font=`${z}px Titan`;c.textAlign='center';c.lineJoin='round';const w=c.measureText(s).width,k=Math.min(1,mw/w);c.scale(k,k);c.strokeStyle='#14090c';c.lineWidth=z*.24;c.strokeText(s,0,8);c.fillStyle=col;c.fillText(s,0,0)},r);
const rays=(a,b,x=540,y=1000)=>{c.fillStyle=a;c.fillRect(0,0,1080,1920);c.fillStyle=b;for(let i=0;i<14;i++){const q=i/14*6.2832;c.beginPath();c.moveTo(x,y);c.arc(x,y,1900,q,q+.224);c.fill()}const g=c.createRadialGradient(x,y,250,x,y,1250);g.addColorStop(0,'rgba(255,240,190,.45)');g.addColorStop(1,'rgba(20,5,10,.5)');c.fillStyle=g;c.fillRect(0,0,1080,1920)};
const P1=(n,x,y,s,q,f)=>per(n,0,{x,y,s,noshadow:1,mute:1,q:{...D0,nb:1,A:rest(n,-1),B:rest(n,1),...q},f:ex(f)});
const TH=[
()=>{rays('#b32d2a','#c83d33',540,1050);
 [['mus',90],['thin',290],['fat',790],['sho',990]].forEach(([n,x],i)=>P1(n,x,1560+(i%3?0:40),1.2,{...attn(n),yaw:x<540?.4:-.4,by:x<540?.3:-.3,gx:x<540?.6:-.6,gy:.05,A:sal(n,.3),az:2},'sincere'));
 P1('cap',540,1850,1.9,{yaw:.12,by:.05,gx:.75,gy:.02,hp:-.2,hr:-.04,A:[-120,-120,'rel',null,1],B:[120,-120,'rel',null,-1]},'confident');
 at(205,1860,()=>sack(2.1),-.06);at(875,1860,()=>sack(2.1),.06);
 tx('THIS HAT',415,210,'#ffd84d');tx('ROBBED A TOWN',572,128)},
()=>{c.fillStyle='#56606b';c.fillRect(0,0,1080,1920);c.save();c.beginPath();c.moveTo(600,0);c.lineTo(1080,0);c.lineTo(1080,1920);c.lineTo(480,1920);c.closePath();c.clip();rays('#d79a1e','#e9b43a',810,1000);c.restore();Ln('M600,-10 L480,1930',26);Ln('M600,-10 L480,1930',13,'#fff');
 P1('wil',262,1530,1.62,{yaw:.3,by:.2,gx:.2,gy:.5,hp:.15,lean:.03},'tired');P1('cap',812,1530,1.62,{yaw:-.08,by:0,gx:-.2,hp:-.3,A:sal('cap',0),az:2},'confident');
 tx('SHOEMAKER',1655,92,'#fff',248,0,420);tx('CAPTAIN',1655,112,'#ffd84d',800,0,470);tx('SAME GUY.',440,185,'#fff')},
()=>{rays('#1f6f8b','#2a86a3',540,1000);
 [['mus',95],['thin',318],['so',540],['fat',762],['sho',985]].forEach(([n,x],i)=>P1(n,x,1350+(i%2)*26,1.3,{...attn(n),yaw:(540-x)/1100,by:(540-x)/1400,gx:(540-x)/600,gy:.75,hp:.2,A:sal(n,.1),az:2},n==='so'?'proud':'shocked'));
 c.fillStyle='rgba(20,8,14,.25)';c.fill(El(500,1735,470,55));
 dog(0,{x:465,y:1730,s:2.45,f:1,yaw:.1,gx:.05,gy:0,lid:.42,br:-4,hat:1,nb:1,tail:-.1});
 tx('THEY OBEYED',395,150);tx('A DOG?!',590,225,'#ffd84d')}];
const thumb=i=>{FT=0;cv.width=1080;cv.height=1920;c.setTransform(1,0,0,1,0,0);TH[i]()};
