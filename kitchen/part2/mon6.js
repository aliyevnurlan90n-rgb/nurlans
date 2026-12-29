// the Mongol map: emperor on the map, the empire grows in three big bursts
{
const khan=eval('('+mongol.toString().replace("'#2f6f86'","'#8e2a35'").replace("S1='#c9803a'","S1='#e0b040'").split("'#8d8a80'").join("'#e3bf58'").split("'#6b4a2c'").join("'#f1e8d6'").replace("'#c0a05a'","'#e0aa2c'").split("'#1f1a19'").join("'#8f8a84'").replace("sh('M-90,-40 C-70,-104","sh('M-10,84 C6,92 34,92 50,84 C52,112 40,146 22,168 C4,146 -10,114 -10,84Z','#a7a29b',{b:5,e:8,w:3});sh('M-90,-40 C-70,-104")+')');
KIND.khan=khan;
const ST=[[[111,47],[110,45],[107,43.6],[103,43],[99,43.4],[96,44.6],[95,47],[96,49.4],[99,50.6],[103,51],[107,50.6],[110,49.2]],
[[135,46],[124,38],[112,34.5],[100,35],[90,36],[72,37],[58,36],[50,42],[52,50],[75,55],[100,57],[125,55]],
[[136,45],[126,36],[114,32.5],[100,32],[88,31],[68,31],[46,34],[23,44],[21,57],[75,62],[100,62],[130,62]],
[[142,44],[131,31],[125,17],[102,17],[86,24],[62,20],[38,26],[17,40],[17,63],[75,64],[100,64],[142,64]]];
const T1=.72,T2=M.m2+.35,T3=M.m2+1.75,BT=[T1,T2,T3],out3=u=>1-Math.pow(1-u,3),gr=(t,a,d)=>{const u=cl((t-a)/d);return out3(u)+.05*Math.sin(u*3.1416)};
const front=t=>ST[0].map((p,i)=>{let x=p[0],y=p[1];const g0=back(cl((t-.05)/.3));x=mix(103,x,g0);y=mix(47,y,g0);[[T1,1.5],[T2,1.15],[T3,1.0]].forEach(([a,d],j)=>{const u=gr(t,a,d);x=mix(x,ST[j+1][i][0],u);y=mix(y,ST[j+1][i][1],u)});return[EX(x)+5*Math.sin(t*3+i*2),EY(y)+5*Math.cos(t*2.6+i)]});
const loop6=P=>{const p=new Path2D(),n=P.length;p.moveTo(...P[0]);for(let i=0;i<n;i++){const a=P[(i+n-1)%n],b=P[i],d=P[(i+1)%n],e=P[(i+2)%n];p.bezierCurveTo(b[0]+(d[0]-a[0])/6,b[1]+(d[1]-a[1])/6,d[0]-(e[0]-b[0])/6,d[1]-(e[1]-b[1])/6,d[0],d[1])}p.closePath();return p};
const rclip=()=>{c.beginPath();for(let a=0;a<=50;a++){const q=a/50;c.lineTo(EX(26+q*114),EY(56+3*Math.sin(q*9)+1.4*Math.sin(q*23)))}c.lineTo(EX(140),EY(40));for(let a=0;a<=12;a++)c.lineTo(EX(24+2.5*Math.sin(a*1.3)),EY(40+a*1.35));c.closePath();c.clip()};
const land6=t=>{MONP=MONP||[polys(EU.mon,EX,EY),polys(EU.rus,EX,EY)];EVN=EVN||polys(EU.vn,EX,EY);const L=loop6(front(t)),h=Math.max(...BT.map(a=>t>a?Math.exp(-(t-a)*3.2):0));MONP.forEach((p,i)=>{c.save();if(i)rclip();c.clip(p);c.fillStyle='#7d3fa3';c.fill(L);if(h>.03){c.globalAlpha=.5*h;c.fillStyle='#ffd9ff';c.fill(L);c.globalAlpha=1}c.lineJoin='round';c.lineWidth=26;c.strokeStyle='rgba(255,196,60,.55)';c.stroke(L);c.lineWidth=11;c.strokeStyle='#fff4d8';c.stroke(L);c.restore();c.save();c.clip(L);c.lineWidth=2.2;c.strokeStyle='rgba(255,244,216,.75)';if(i)rclip();c.stroke(p);c.restore()})};
// [start lon,lat, end lon,lat, bend, burst, width]
const AW=[[96,46,60,42,.10,T1,40],[104,44,110,36,-.1,T1,34],[112,47,130,46,.12,T1,34],[74,50,34,51,.10,T2,48],[70,44,50,34,-.12,T2,38],[106,40,109,26,-.10,T3,44],[78,38,48,31,-.08,T3,38],[116,42,124,39,.1,T3,28]];
const RD=[[64,47,T1+.15,-20,1],[118,45,T1+.3,12,0],[44,53,T2+.2,-22,1],[60,37,T2+.4,-14,1],[112,30,T3+.2,8,0]];
const shk=t=>BT.reduce((s,a)=>t>a?s+.006*Math.exp(-(t-a)*7)*Math.sin((t-a)*70):s,0);
put5(0,M.mg1-.12,t=>{const o6=ease(lin(t,.5,1.5)),z=ease(lin(t,M.brake-.1,M.brake+.36)),d=t-M.brake,sh1=d>.36?.012*Math.exp(-(d-.36)*7)*Math.sin(d*70):0;
 const z0=Math.exp(mix(Math.log(2.5),Math.log(1.05),o6)),x0=mix(EX(97),960,o6),y0=mix(EY(45),540,o6);
 cam(mix(z0,3.9,z),mix(x0,EX(106),z),mix(y0,EY(21),z),()=>{put(eu());land6(t);fac(EVN,'#ffb52e',0);brd(EVN,2);
  AW.forEach(([a,b,e,f,bn,s,w])=>{const u=out(cl((t-s+.05)/.42)),g=1-cl((t-s-.95)/.3);if(u>0&&g>0){c.globalAlpha=g;arrow(EX(a),EY(b),EX(e),EY(f),bn,u,'#ffc21c',w);c.globalAlpha=1}});
  if(d<.2)RD.forEach(([lo,la,a,v,l],i)=>{const u=pop1(t,a);if(u>0)rider(t,EX(lo)+(t-a)*v,EY(la)+34,.34*Math.max(.05,u),l,{sol:i%2?undefined:1,f:'smile'})});
  if(t>T2&&d<0)for(let i=0;i<90;i++){const q=(t*.5+i*.137)%1;c.globalAlpha=.95*cl((t-T2)*3);c.fillStyle='#fff';c.fill(E(EX(24+(i*37%92))+14*Math.sin(t*2+i),EY(67)+q*230,4.4,4.4))}c.globalAlpha=1},sh1+shk(t));
 // the emperor, always on top of the map
 const e=back(cl((t-.12)/.28)),gone=ease(cl((t-M.brake-.02)/.26)),nm=t>=M.m2;
 if(gone<1){const p=pose(t,[[0,{f:'smug',ht:0,lk:12}],[T1-.12,{f:'laugh',ht:-.08,point:1}],[T1+1.1,{f:'smug',ht:.02,lk:12}],[T2-.12,{f:'angry',ht:-.06,point:1}],[T2+1.0,{f:'smug',ht:.04,lk:12}],[T3-.12,{f:'laugh',ht:-.10,point:1}],[M.brake-.35,{f:'smug',ht:.05,lk:12}]]);
  act('khan',255-700*gone,1090+(1-e)*760-14*BT.reduce((s,a)=>t>a?Math.max(s,Math.sin(cl((t-a)/.3)*3.14)):s,0),{k:1.5,z:2.4,ns:1,...p});
  const pu=out(cl((t-.3)/.22))*(1-gone);if(pu>0){c.save();c.translate(300-900*(1-pu),1004);c.rotate(-.02);pr('gk6',640,170,320,85,1.5,()=>sh('M-270,-62 L266,-66 L272,62 L-274,66Z','#2d3134',{b:6,e:9,w:4.4}),0,0);TXT('GENGHIS KHAN',0,-8,62);TXT(nm?'then his sons and grandsons':'first Mongol emperor',0,42,36,'#ffd98a');c.restore()}}
 if(t<M.brake){const yr=t<T1?'1206':t<T2?'1227':t<T3?'1241':'1279',a=t<T1?.2:t<T2?T1:t<T3?T2:T3;at4(1700,960,Math.max(.01,back(cl((t-.2)/.2)))*(1+.25*Math.exp(-Math.max(0,t-a)*7)),-.03,()=>{pr('yr6',360,190,180,95,1.5,()=>sh('M-150,-72 L146,-76 L152,70 L-154,74Z','#8c2f39',{b:6,e:9,w:4.6}),0,0);TXT(yr,0,30,104)})}
 {const u=pop1(t,wt('m1','Largest'));if(u>0&&t<M.m2)at4(1080,130,u,0,()=>tag('THE MONGOL EMPIRE',0,0,900,72))}
 {const w=wt('m2','on purpose')-.05;if(t>w&&t<M.brake)at4(1000,130,pop1(t,w),-.03,()=>TXT('IN WINTER. ON PURPOSE.',0,0,96,'#ffd23f'))}
 if(d>.32)at(960,300,pop1(t,M.brake+.32),-.04,()=>TXT('...',0,0,200));
},0);
}
