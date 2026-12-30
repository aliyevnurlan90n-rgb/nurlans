// ================= APRIL 1969: his house, and half a million guests. the film's own picture, built tall =================
{
const BW=2300,BH=4090,HZ=1010,HX=1090,HY=2760;let BC=null;
const inC=(w,h,f)=>{const q=document.createElement('canvas');q.width=w;q.height=h;const o=c,s=SC;c=q.getContext('2d');SC=1;f();c=o;SC=s;return q};
const gy=u=>HZ+90+(BH-HZ-110)*u,gk=y=>.13+.80*Math.pow(cl((y-HZ)/(BH-HZ)),1.05);
const tentB=(x,y,k)=>{c.save();c.translate(x,y);c.scale(k,k);pr('tn7',240,150,110,100,1.6,tent,0,0);c.restore()};
window.base69=()=>BC||(BC=inC(BW,BH,()=>{seed=61;c.save();c.scale(1.25,2);sky(1920,HZ/2);c.restore();for(const[x,w,h]of[[200,300,300],[760,230,220],[1300,280,330],[1900,300,280]])karst(x,HZ+20,w,h,'#9fbab4');
 c.fillStyle='#8fae5c';c.fillRect(0,HZ,BW,BH);blur(18,()=>{for(let i=0;i<50;i++){c.fillStyle=i%2?'rgba(214,180,120,.55)':'rgba(190,160,100,.5)';c.fill(E(rr(0,BW),rr(HZ+80,BH),rr(220,560),rr(30,110)))}});
 for(let i=0;i<20;i++)mass(i*125,HZ+4,rr(50,90),rr(16,34),G3[i%3],10);
 sh(`M-40,${HZ+76} L${BW+40},${HZ+64} L${BW+40},${HZ+140} L-40,${HZ+156}Z`,'#7b7f83',{b:8,e:12,w:3});for(let i=0;i<16;i++)c.fillStyle='#efe9d6',c.fillRect(i*150,HZ+108,70,6);
 for(let i=0;i<7;i++){c.save();c.translate(170+i*330,HZ+80);c.scale(i%2?-.44:.44,.44);pr('pl7',560,200,280,110,1,plane,0,0);c.restore()}
 const put=[];for(let i=0;i<20;i++){const x=60+i*116,y=HZ+226+(i%3)*14;put.push([y,()=>tentB(x,y,.7)])}
 let n=0;for(let r=0;r<21;r++){const y=gy(.10+.90*Math.pow(r/20,1.2)),k=gk(y),st=172*k+9;let j=0;for(let x=20+(r%2)*st*.5;x<BW+30;x+=st,j++){if(Math.abs(x-HX-60)<640-Math.abs(y-HY+20)*.35&&y>HY-420&&y<HY+330)continue;if((j+r*2)%13>11||r%6===4)continue;const m=n++;put.push([y,()=>act('gi',x+(m*37%11)-5,y,{n6:m%22,k,z:k>.45?1.3:.8,ns:k<.3,l:x>HX+60?1:0,sk:'abcd'[(m*3)%4],f:['','flat','','smile'][m%4],gun:m%5===1?0:undefined,ht:.05*Math.sin(m*2.4)})])}}
 [4,10,16].forEach((r,q)=>{const y=gy(.10+.90*Math.pow(r/20,1.2)),k=gk(y)*.92,st=690*k;for(let x=st*.4,i=0;x<BW+200;x+=st,i++){if(Math.abs(x-HX-60)<760&&y>HY-460&&y<HY+400)continue;put.push([y+2,()=>{c.save();c.translate(x,y-70*k);c.scale((i%2?-1:1)*k*1.25,k*1.25);if((i+q)%3===1)pr('tk7',760,420,380,230,1.1,tank,0,-60);else pr('jp7',620,300,310,180,1.1,jeep,0,0);c.restore()}])}});
 put.sort((a,b)=>a[0]-b[0]).forEach(q=>q[1]());
 blur(16,()=>{c.fillStyle='rgba(110,150,66,.95)';c.fill(E(HX+60,HY-10,560,210))});c.save();c.translate(HX,HY);c.scale(1.75,1.75);hut(0,0,1);c.restore()}));
const hel=window.helV=(t,x,y,k,l,i)=>{c.save();c.translate(x+16*Math.sin(t*1.4+i),y+12*Math.sin(t*1.9+i*2));c.scale(l?-k:k,k);c.rotate(-.05+.02*Math.sin(t*2+i));put(lay('heli',760,340,250,180,1.6,heli));for(let j=0;j<3;j++){const a=Math.cos(t*34+j*1.05);c.fillStyle='rgba(30,28,26,.42)';c.beginPath();c.ellipse(0,-142,430*Math.abs(a)+20,7,0,0,7);c.fill()}ink('M-34,-142 L34,-142',9);c.restore()};
// u: 0 = the two of them at the door, 1 = everybody
window.crowd69=(t,u,F,G)=>{base69();const z=Math.exp(mix(Math.log(2.55),Math.log(.4705),Math.pow(u,.9)));vcam(z,mix(HX+232,BW/2,u),mix(HY-140,BH/2,u),()=>{c.drawImage(BC,0,0);
  act('farmer',HX+125,HY+16,{k:.62,z:2.6,cst:1,...F});act('gi',HX+335,HY+22,{k:.64,z:2.6,cst:1,gun:0,l:1,...G});
  if(u>0){[[330,560,1.0,0],[1980,640,1.05,1],[1250,860,.6,0],[1700,900,.5,1]].forEach(([x,y,k,l],i)=>hel(t,x+(l?-1:1)*(t%60)*0+(l?-1:1)*(t-Q.zm)*(30+i*7),y,k,l,i));
   for(let i=0;i<5;i++){const X=((t*170+i*560)%(BW+700))-350;c.save();c.translate(X,BH-120);c.scale(1.25,1.25);pr('jp7',620,300,310,180,1.1,jeep,0,3*Math.sin(t*20+i));c.restore()}}},u>0&&u<1?.004*Math.sin(t*60):0)};
// close: him, the smiling soldier, and all the others looking on
const NB=()=>lay('nrV',1500,2300,0,0,1.2,()=>{seed=67;sky(1500,980);for(const[x,w,h]of[[200,220,230],[760,200,180],[1240,220,260]])karst(x,880,w,h,'#9fbab4');sh('M-60,860 L1560,850 L1560,2360 L-60,2360Z','#8fae5c',{b:10,e:14,w:3,br:5});blur(14,()=>{for(let i=0;i<20;i++){c.fillStyle='rgba(210,178,118,.55)';c.fill(E(rr(-60,1500),rr(960,2200),rr(160,420),rr(20,60)))}});for(let i=0;i<12;i++)pr('tn7',240,150,110,100,1.6,tent,i*135,905,.8);
 let m=0;for(const[y,k,st]of[[985,.30,70],[1060,.40,92],[1160,.54,122],[1300,.74,166],[1480,.98,214]])for(let x=-30+(m%3)*24;x<1530;x+=st){const g=m++;act('gi',x+(g*31%13),y,{n6:g%22,k,z:1.5,l:x>740?1:0,sk:'abcd'[(g*3)%4],f:['','flat','smile',''][g%4],gun:g%5===1?0:undefined,ht:.05*Math.sin(g*2.4)})}
 c.save();c.translate(1330,1440);c.scale(-1.2,1.2);jeep();c.restore()});
window.near69=(t,z,x,y,F,G)=>vcam(z,x,y,()=>{put(NB());hel(t,330+(t-Q.lk7)*60,560,.62,0,1);hel(t,1180-(t-Q.lk7)*50,470,.5,1,3);act('gi',1010,1960,{k:1.75,z:3,cst:1,gun:0,l:1,...G});act('farmer',500,1985,{k:1.9,z:3,cst:1,...F})});
}
