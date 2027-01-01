// "He has his father's nose": the father loses his nose, then his hair; tiny Caesar wears both
const bigNose=()=>{shape(()=>{c.moveTo(562,430);c.bezierCurveTo(556,462,500,470,500,520);c.bezierCurveTo(500,574,566,580,590,566);c.bezierCurveTo(622,580,682,566,680,514);c.bezierCurveTo(678,470,610,466,592,430);c.bezierCurveTo(584,424,570,424,562,430)},'#e58a6c',7);al(.45,()=>shape(()=>c.ellipse(548,494,15,22,.5,0,7),'#fff',0));shape(()=>c.ellipse(560,556,14,8,.2,0,7),INK,0);shape(()=>c.ellipse(622,555,14,8,-.2,0,7),INK,0)};
NOSE.bn=bigNose;NOSE.no=()=>{};
const DAD={b:'toga',stripe:'#8a1f2c',hc:'#a8521f',sk:'#f0c4a0',n:'no',F:{lid:.35,ms:.3},m:[575,606,34],bw:14};
addP('da1',{...DAD,hair:'quiff',n:'bn'});addP('da2',{...DAD,hair:'quiff'});addP('da3',{...DAD,hair:'none'});
add('wig',pb(HAIRS.quiff('#a8521f')),1.7);
addP('gra',{b:'dress',c:'#8a6a9a',c2:'#f2e0ea',hair:'parted',back:'bun',old:1,hc:'#e4dfd6',sk:'#f2cfb4',head:FEM,earring:1,blush:1,n:'sc',F:{lid:.5,ms:.9,bt:-.5},m:[568,588,30],bw:10,br:'#b9b2a6'});
BODYS.shirt=o=>S2('M350,750 C326,860 318,980 312,1084 L646,1084 C640,980 628,860 606,750Z','#f7f2e4',{inside:feet(o.sk)+[[400,830],[540,850],[460,920],[590,950],[370,960],[520,1010]].map(([x,y])=>`<path d="M${x},${y+20} C${x-34},${y-4} ${x-20},${y-26} ${x},${y-8} C${x+20},${y-26} ${x+34},${y-4} ${x},${y+20}Z" fill="#d8404a"/>`).join('')});
addP('gnr',{b:'shirt',hair:'short',hat:'felix',hc:'#4a3325',sk:'#eac09a',stub:1,n:'cp',F:{lid:.1},m:[572,600,32],bw:15});
Object.assign(CO,{GR:'gra',FA:'da1 da2 da3',NB:'pro',GE:'gnr',JB:'jb'});
let WEAR=null;// what tiny Caesar has stolen: {n nose, w wig 0..1}
const per9=per;per=function(n,t,p){if(n==='jb'&&WEAR){const W=WEAR;p={...p,face:W.n?bigNose:p.face,over:W.w?()=>at(0,-118*1,()=>D('wig'),0,1):p.over}}per9(n,t,p)};
const wear=(w,f)=>{const o=WEAR;WEAR=w;f();WEAR=o};
const BOTH={n:1,w:1};
// rain in front of the camera
const rain=(t,n=90)=>{al(.5,()=>{for(let i=0;i<n;i++){const s=1+(i%4)*.3,y=((i*197+t*1900*s)%1300)-120,x=(i*271+t*-120)%2100;const X=(x+2100)%2100-60;line(()=>{c.moveTo(X,y);c.lineTo(X-9*s,y+62*s)},3*s,'#dcecf6')}})};
const gray=(a=.34)=>{al(a,()=>box(-200,-200,2400,1500,'#26385a'))};
const wetS=(x,y,w,t)=>{al(.5,()=>shape(()=>c.ellipse(x,y+6,w,w*.14,0,0,7),'#9cc4dc',0));for(let i=0;i<3;i++){const k=(t*2.3+i*.33)%1;al(.8*(1-k),()=>line(()=>c.ellipse(x+(i-1)*w*.5,y+6,26*k+3,8*k+1,0,0,7),3,'#e6f4fb'))}};
// a noble little Rome on its hill. It is afraid of him
const romeC=(t,x,y,s,f=0)=>at(x,y,()=>{al(.35,()=>{for(const r of [420,320,230])shape(()=>c.arc(0,-120,r,0,7),'#ffe9a0',0)});shape(()=>{c.moveTo(-460,60);c.bezierCurveTo(-320,-70,320,-70,460,60);c.closePath()},'#7f9a55',7);const tm=(a,b,w,h,i)=>at(a+Math.sin(t*26+i*2)*4*f,b-Math.abs(Math.sin(t*13+i))*7*f,()=>{shape(()=>c.rect(-w/2,-h,w,h),'#f3e6c8',6);for(let q=0;q<4;q++)line(()=>{const X=-w/2+w*(q+.5)/4;c.moveTo(X,-h+6);c.lineTo(X,-4)},7,'#c9b48a');shape(()=>poly([[-w/2-14,-h],[0,-h-w*.34],[w/2+14,-h]]),'#d98a5a',6)});tm(-250,20,130,100,1);tm(260,20,140,110,2);tm(-95,-14,140,130,3);tm(110,-14,130,120,4);tm(0,8,190,190,5);if(f){for(const a of [-32,32]){shape(()=>c.ellipse(a,-110,23,27,0,0,7),'#fff',6);shape(()=>c.arc(a-9,-102,8,0,7),INK,0)}line(()=>{c.moveTo(-22,-56);c.quadraticCurveTo(0,-72,22,-56)},7)}},0,s);
