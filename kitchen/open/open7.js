// ================= version 6: the opening =================
{
const PO7=M.d0;
bit7({a:M.d0,hi:['w1'],q:'wf',r:'w2',end:M.y4,kind:'MR',n:'9',last:sus7});
over4(M.d0,LN.wf.a-.14,t=>{if(t>.12)date5(t,.12,0,'DA NANG, VIETNAM  -  MARCH 1965',960,1010,.80)});
put5(M.y4,M.rv,t=>black7(t,M.y4+.02,'FOUR YEARS LATER',185),0);
// ---------- one soldier. then all of them ----------
const BW=3840,BH=2200,HZ=760;let BC=null;
const inC=(w,h,f)=>{const q=document.createElement('canvas');q.width=w;q.height=h;const o=c,s=SC;c=q.getContext('2d');SC=1;f();c=o;SC=s;return q};
const gy=u=>HZ+70+(BH-HZ-150)*u,gk=y=>.10+.60*Math.pow(cl((y-HZ)/(BH-HZ)),1.05);
const tent7=(x,y,k)=>{c.save();c.translate(x,y);c.scale(k,k);pr('tn7',240,150,110,100,1.6,tent,0,0);c.restore()};
const base7=()=>BC||(BC=inC(BW,BH,()=>{seed=61;c.save();c.scale(2,2);sky(1920,HZ/2);c.restore();for(const[x,w,h]of[[300,300,230],[900,230,170],[1500,280,250],[2400,300,220],[2950,220,170],[3500,300,260]])karst(x,HZ+20,w,h,x%2?'#b4cbc8':'#9fbab4');
 c.fillStyle='#8fae5c';c.fillRect(0,HZ,BW,BH);blur(18,()=>{for(let i=0;i<46;i++){c.fillStyle=i%2?'rgba(214,180,120,.55)':'rgba(190,160,100,.5)';c.fill(E(rr(0,BW),rr(HZ+80,BH),rr(260,700),rr(24,90)))}});
 for(let i=0;i<30;i++)mass(i*135,HZ+4,rr(50,90),rr(14,30),G3[i%3],10);
 // runway far away, with aeroplanes in a row
 sh(`M-40,${HZ+66} L${BW+40},${HZ+56} L${BW+40},${HZ+118} L-40,${HZ+132}Z`,'#7b7f83',{b:8,e:12,w:3});for(let i=0;i<26;i++)c.fillStyle='#efe9d6',c.fillRect(i*150,HZ+92,70,5);
 for(let i=0;i<13;i++){c.save();c.translate(170+i*290,HZ+74);c.scale(i%2?-.36:.36,.36);pr('pl7',560,200,280,110,1,plane,0,0);c.restore()}
 const put=[];
 for(let i=0;i<34;i++){const x=70+i*113,y=HZ+186+(i%3)*12;put.push([y,()=>tent7(x,y,.62)])}
 // blocks of soldiers with streets between them; the farmer keeps his little island
 let n=0;for(let r=0;r<17;r++){const y=gy(.10+.90*Math.pow(r/16,1.25)),k=gk(y),st=172*k+9;let j=0;for(let x=30+(r%2)*st*.5;x<BW-20;x+=st,j++){const inb=Math.abs(x-1985)<560-(BH-y)*.08&&y>1290&&y<2010,street=(j+r*2)%13>10||(r%5===3);if(inb||street)continue;const m=n++;put.push([y,()=>act('gi',x+(m*37%11)-5,y,{n6:m%22,k,z:k>.45?1.2:.7,ns:k<.3,l:x>1960?1:0,sk:'abcd'[(m*3)%4],f:['','flat','','smile'][m%4],gun:m%5===1?0:undefined,ht:.05*Math.sin(m*2.4)})])}}
 // vehicles stand in the empty rows
 [3,8,13].forEach((r,q)=>{const y=gy(.10+.90*Math.pow(r/16,1.25)),k=gk(y)*.92,st=690*k;for(let x=st*.4,i=0;x<BW+200;x+=st,i++){if(Math.abs(x-1960)<620&&y>1250)continue;put.push([y+2,()=>{c.save();c.translate(x,y-70*k);c.scale((i%2?-1:1)*k*1.25,k*1.25);if((i+q)%3===1)pr('tk7',760,420,380,230,1.1,tank,0,-60);else pr('jp7',620,300,310,180,1.1,jeep,0,0);c.restore()}])}});
 for(const[x,y]of[[1330,1500],[2660,1500],[1230,1720],[2760,1730]])put.push([y,()=>{for(let i=0;i<5;i++)pr('cr7',120,100,60,50,1.6,()=>{sh('M-50,-36 L48,-39 L52,36 L-52,40Z','#8a7a4a',{b:6,e:9,w:4});ink('M-50,0 L50,-2',3)},x+(i%3)*78+(i>2?40:0),y-(i>2?66:0))}]);
 put.sort((a,b)=>a[0]-b[0]).forEach(q=>q[1]());window.N7=n;
 // his house, with a bit of green left round it
 blur(16,()=>{c.fillStyle='rgba(110,150,66,.95)';c.fill(E(1960,1690,430,170))});c.save();c.translate(1880,1700);c.scale(1.75,1.75);hut(0,0,1);c.restore()}));
const hel7=(t,x,y,k,l,i)=>{c.save();c.translate(x+16*Math.sin(t*1.4+i),y+12*Math.sin(t*1.9+i*2));c.scale(l?-k:k,k);c.rotate(-.05+.02*Math.sin(t*2+i));put(lay('heli',760,340,250,180,1.6,heli));for(let j=0;j<3;j++){const a=Math.cos(t*34+j*1.05);c.fillStyle='rgba(30,28,26,.42)';c.beginPath();c.ellipse(0,-142,430*Math.abs(a)+20,7,0,0,7);c.fill()}ink('M-34,-142 L34,-142',9);c.restore()};
const Z0=M.rv+1.35,Z1=Z0+1.25,GI7={gun:0,sk:undefined};
put5(M.rv,M.lk7-.02,t=>{base7();const d=t-M.rv,u=ease(lin(t,Z0,Z1)),z=Math.exp(mix(Math.log(2.75),Math.log(.502),Math.pow(u,.9))),dr=cl(d/.28);
 cam(z,mix(2040,1920,u),mix(1560,1078,u),()=>{c.drawImage(BC,0,0);
  // he comes out with his lunch
  act('farmer',mix(1985,2010,ease(dr)),1716,{k:.62*mix(.92,1,dr),z:2.4,cst:1,...pose(t,[[0,{f:'',lk:4}],[M.rv+.55,{f:'',lk:12,ht:.03}],[Z0-.25,{f:'flat',lk:12,ht:.02}]])});
  act('gi',2205,1722,{k:.64,z:2.4,cst:1,gun:0,l:1,f:'smile',ht:.06*Math.sin(t*3.2),thumb:d>.5?1:undefined});
  if(u>0){const v=lin(t,Z0,Z1+.2);[[420,420,1.0,0],[1060,250,.72,0],[3300,380,1.1,1],[2800,190,.7,1],[1750,120,.55,0],[3560,860,.62,1],[240,900,.6,0]].forEach(([x,y,k,l],i)=>hel7(t,x+(l?-1:1)*(t-Z0)*(46+i*7),y,k*mix(1.4,1,v),l,i));
   for(let i=0;i<3;i++){const X=((t-Z0)*1500+i*300)-900;c.save();c.translate(X,560-i*70);c.scale(-.8,.8);pr('pl7',560,200,280,110,1,plane,0,0);c.restore()}
   for(let i=0;i<9;i++){const X=((t*150+i*470)%(BW+600))-300,y=2168,k=1.02;c.save();c.translate(X,y-70*k);c.scale(k,k);pr('jp7',620,300,310,180,1.1,jeep,0,3*Math.sin(t*20+i));c.restore()}}
 },(u>0&&u<1?.004*Math.sin(t*60):0),[0,0,BW,BH]);
 const a=Z1-.05;date5(t,a,0,'APRIL 1969',960,96,1.0);const q=pp(t,a+.35,.2);if(q>0)at4(960,322,q*(1+.05*Math.exp(-Math.max(0,t-a-.5)*6)),0,()=>{pr('n543',1160,330,580,165,1.5,()=>sh('M-540,-138 L534,-144 L543,136 L-545,142Z','#f3ead2',{b:8,e:12,w:6}),0,0);TXT('543,000',0,24,196,'#a3322a',K,0);TXT('AMERICAN TROOPS IN VIETNAM',0,104,66,'#2d3134',K,0)})},0);
// ---------- left, right, at him. then the only possible conclusion ----------
const nearB=()=>lay('nr7',2120,1180,100,50,1.1,()=>{seed=67;c.save();c.translate(-100,-50);sky(2120,440);c.restore();for(const[x,w,h]of[[200,190,170],[900,170,120],[1500,200,190]])karst(x,420,w,h,'#9fbab4');sh('M-120,400 L2040,392 L2040,1150 L-120,1150Z','#8fae5c',{b:10,e:14,w:3,br:5});blur(14,()=>{for(let i=0;i<20;i++){c.fillStyle='rgba(210,178,118,.55)';c.fill(E(rr(-60,2000),rr(470,1080),rr(160,420),rr(14,46)))}});for(let i=0;i<16;i++)pr('tn7',240,150,110,100,1.6,tent,-60+i*135,440,.72);
 let m=0;for(const[y,k,st]of[[520,.26,62],[580,.33,78],[660,.43,100],[765,.56,132]])for(let x=-70+(m%3)*20;x<2010;x+=st){const g=m++;act('gi',x+(g*31%13),y,{n6:g%22,k,z:1.3,ns:0,l:x>960?1:0,sk:'abcd'[(g*3)%4],f:['','flat','smile',''][g%4],gun:g%5===1?0:undefined,ht:.05*Math.sin(g*2.4)})}
 c.save();c.translate(1750,720);c.scale(-1.0,1.0);jeep();c.restore();c.save();c.translate(250,700);c.scale(.9,.9);tank();c.restore()});
put5(M.lk7-.02,M.mess,t=>{const a=M.lk7,p=pose(t,[[0,{f:'',lk:0,ht:.03}],[a+.22,{f:'',lk:-26,ht:-.03}],[a+.72,{f:'',lk:22,ht:.03}],[a+1.14,{f:'flat',lk:13,ht:.02}],[LN.ai.b+.35,{f:'shut',lk:13,ht:.02}],[LN.ai.b+.5,{f:'flat',lk:13,ht:.02}]]),u=talk(t,'ai'),z=ease(lin(t,M.ai-.2,M.ai+.12)),e=LN.ai.b;
 cam(mix(1.12,1.42,z)*(1+.008*(t-a)),mix(960,860,z),mix(580,560,z),()=>{put(nearB());hel7(t,430+(t-a)*60,150,.42,0,1);hel7(t,1500-(t-a)*50,110,.36,1,3);act('gi',1340,1060,{k:1.42,cst:1,gun:0,l:1,...pose(t,[[0,{f:'smile',ht:.03}],[a+1.2,{f:'smile',ht:-.04}],[e+.15,{f:'smile',ht:.05}]])});act('farmer',640,1060,{k:1.42,cst:1,...p,ht:(p.ht||0)+.03*u,hy:-4*u})},0,[-60,-20,1990,1120]);
 speak(t,['ai'],1130,110,[960,215],[800,300],78,.7,1000)},0);
// ---------- the plan, four years later: film.js draws it. then Saigon, short ----------
// ---------- where it all started ----------
const WD=q=>wt('nv1',q)-.06,FE=WD('fertile'),RI=WD('rice'),UN=WD('one rather'),CH=M.nch-.06;
const vnW=(w=14)=>{vnp=vnp||VNP();c.save();c.lineJoin='round';c.lineWidth=w;c.strokeStyle='#fff';c.stroke(vnp);fac(vnp,'#ffb52e',1);brd(vnp);c.restore()};
put5(M.nv1-.06,M.nv2-.05,t=>{const d=t-M.nv1,a=ease(cl(d/1.2)),b=ease(lin(t,UN,CH-.25)),h=t-CH,k=h>0?Math.exp(-h*7):0,Z=mix(mix(1.05,1.5,a),mix(1.5,1.32,cl(h*4)),b);
 cam(Z,mix(mix(960,AX(108.9),a),AX(106.6),b),mix(mix(560,AY(15.6),a),AY(25.4),b),()=>{put(asia(2));vnW(mix(12,6,b));
  [[105.5,10.1],[106.3,20.4],[106.6,10.9],[107.6,13.4]].forEach(([lo,la],i)=>{const q=pp(t,FE+i*.12);if(q>0)pr('mt7',90,80,45,60,3,()=>leaves(0,-16,30,20,6),AX(lo)+(i%2?34:-30),AY(la),q*.85)});
  [[105.6,10.4],[106.0,20.1],[108.0,14.6]].forEach(([lo,la],i)=>{const q=pp(t,RI+i*.1);if(q>0)at4(AX(lo),AY(la)+24,q*.17,0,()=>put(lay('mh',460,320,250,240,.9,()=>hut(0,0,1))))});if(t>RI&&t<UN+.5)note5(t,RI,'RICE',AX(103.1),AY(11.3),40,'#ffe9a8');
  if(d>.35)TXT('VIETNAM',AX(113.6),AY(13.2),64*pp(t,M.nv1+.35));
  if(h>0){cnp=cnp||CNP();c.save();c.globalAlpha=.18+.5*k+.08*Math.sin(h*7);c.fillStyle='#d8261a';c.fill(cnp);c.restore();c.lineJoin='round';c.lineWidth=20*k+9;c.strokeStyle='#ffd23f';c.stroke(cnp);c.lineWidth=4;c.strokeStyle=K;c.stroke(cnp);at4(AX(104.2),AY(28.0),mix(2.2,1,out(cl(h/.18))),0,()=>TXT('CHINA',0,30,190,'#ffd23f'))}
 },.012*Math.sin(h*60)*k,[0,0,1920,1220])},.2);
// 111 BC: they are coming, on foot, all of them
const G2=M.nv2+.5;
const cmdr=(t,x,y,k,o)=>act('china',x,y,{k,z:2,ns:1,...o});
put5(M.nv2-.05,M.n7,t=>{const u=ease(lin(t,G2+.1,G2+1.25));cam(1.42,AX(108.2),AY(22.6),()=>{put(asia(2));vnp=vnp||VNP();north(vnp,mix(AY(23.6),AY(16.2),ease(lin(t,G2+.4,G2+1.7))));TXT('CHINA',AX(103.6),AY(26.6),88);TXT('VIETNAM',AX(111.2),AY(17.2),48);for(let i=0;i<3;i++)arrow(AX(104.6+i*1.9),AY(25.1),AX([104.6,105.8,106.9][i]),AY([21.4,19.6,21][i]),[-.08,.02,.10][i],cl(u*1.25-i*.12),'#7d2f38',34);
  cmdr(t,AX(113.4),AY(21.7),.95,{l:1,...pose(t,[[0,{f:'',ht:0}],[M.nv2+.7,{f:'',ht:.14,lk:9}],[G2,{f:'smug',ht:.03,lk:9,point:1}]])})},0,[0,0,1920,1220]);date5(t,M.nv2,0,'111 BC',330,930,1.2)},0);
// the same house, the same lunch, the same door, the same smile
const tru7=(t,a)=>pose(t,[[0,{f:'',lk:13,ht:.02}],[a+.30,{f:'smile',lk:13,ht:.03}],[a+.80,{f:'smile',lk:2,ht:.06}],[a+1.10,{f:'smile',lk:2,ht:.07,up:1}],[a+1.45,{f:'smile',lk:2,ht:.03,up:1}]]);
bit7({a:M.n7,hi:['c1','c1b'],q:'f2b',r:'c2',end:M.y1000,kind:'CN',n:'47',n2:'0',flip:M.c1b+.35,pre:t=>army(t),last:tru7,mid:{a:M.f2-.12,f:(t,o7,n,sw)=>{const u=talk(t,'f2');door7(t,'rea',{n:'0',farm:{f:'',lk:13,ht:.02+u*.03,hy:-4*u},out:o7(t,{f:'smile'},[]),m:.88});say7(t,'rea','f2',{s:130,h:.25})}}});
// ---------- one thousand years later ----------
// the farmer after a thousand years. the beard grows out of his face: sideburns, cheeks, chin, then over the table and on to the floor
const beard7=()=>{const G='rgba(105,100,95,.5)',C='#efede7';
 // the long part
 sh('M-94,4 C-108,46 -100,92 -86,132 C-76,160 -70,176 -66,196 C-58,232 -70,266 -60,304 C-54,334 -40,352 -8,360 C52,374 120,366 188,378 C236,386 288,380 300,352 C306,330 286,316 270,328 C262,336 270,348 258,350 C226,352 176,342 146,322 C120,304 124,268 128,232 C132,190 124,154 116,122 C112,92 112,52 103,5 L91,8 C90,34 84,58 72,70 C54,64 20,64 4,72 C-28,74 -54,48 -60,10 C-70,2 -84,-2 -94,4Z',C,{b:13,e:20,s:G,br:12,dk:'rgba(120,115,105,.05)',lt:'rgba(255,255,255,.2)',w:3.4,on:()=>{
  fold('M-84,14 C-92,60 -84,110 -72,160',1.7,.4);fold('M-72,12 C-74,60 -66,110 -56,150',1.6,.36);for(const[a,b]of[[-58,-50],[-36,-30],[-12,-8],[14,14],[40,36],[64,60],[88,84],[104,106]])fold(`M${a},${88+Math.abs(a-24)*-.12} C${a-10},150 ${b+8},220 ${b-4},${300-Math.abs(a)*.05} C${b+2},332 ${b+30},348 ${b+70},352`,1.9,.42);
  fold('M96,340 C140,356 200,360 262,364',1.8,.42);fold('M60,352 C120,364 180,366 240,372',1.6,.36);ink('M36,96 C28,160 44,230 34,310',5,'rgba(255,255,255,.55)',{taper:1});ink('M-34,120 C-44,180 -28,240 -34,300',5,'rgba(255,255,255,.5)',{taper:1})}});
 // moustache: two long tails, over the mouth
 for(const s of[1,-1]){c.save();c.translate(39,0);c.scale(s,1);sh('M-1,50 C14,38 40,42 56,60 C70,78 74,104 90,120 C70,124 54,110 42,94 C30,80 12,72 -1,66Z','#f8f7f3',{b:5,e:8,s:G,w:2.8,on:()=>{fold('M10,54 C34,56 52,84 72,112',1.5,.35);fold('M8,62 C28,68 42,86 56,104',1.4,.3)}});c.restore()}};
const brow7=()=>{for(const[x,s]of[[11,-1],[67,1]]){c.save();c.translate(x,14);c.scale(s,1);sh('M-22,4 C-14,-10 8,-12 24,-4 C36,2 42,12 46,24 C34,18 26,14 18,14 C4,14 -10,16 -22,4Z','#f8f7f3',{b:3,e:5,s:'rgba(105,100,95,.45)',w:2.4});c.restore()}};
const web7=()=>pr('web',420,320,0,0,1.6,()=>{for(let i=0;i<7;i++)ink(`M0,0 L${Math.cos(i*.26)*380},${Math.sin(i*.26)*270}`,1.8,'rgba(245,245,240,.8)');for(let j=1;j<6;j++){let d='';for(let i=0;i<7;i++){const a=i*.26,r=j/6;d+=`${i?'Q'+(Math.cos(a-.13)*380*r*.92)+','+(Math.sin(a-.13)*270*r*.9)+' ':'M'}${Math.cos(a)*380*r},${Math.sin(a)*270*r} `}ink(d,1.6,'rgba(245,245,240,.75)')}},0,0);
const old7=(t,o)=>roomS(t,{dead:1,n:'0',open:1,farm:{still:1,v6:window.OLD7,f:o.f,lk:o.lk,ht:o.ht||0},outside:()=>{army(t,0);vis7(t,'CN',{f:'smile',hip:1},['c3'])},front:()=>{
 c.save();c.translate(520,968);c.scale(1.32,1.32);c.translate(0,-230);c.rotate(o.ht||0);c.translate(0,230);c.translate(0,-292);pr('bw7',220,70,60,24,2.4,brow7,o.lk*.9,0);put(lay('beard7',520,440,150,30,2.4,beard7));c.restore();web7();
 for(const[x,y]of[[1640,842],[1186,842],[60,850]])pr('ivy',200,300,100,290,1.6,()=>{ink('M0,0 C-30,-80 30,-150 -6,-250',6,'#3f6b22');for(let i=0;i<9;i++)leaves(-10+22*Math.sin(i*1.3),-18-i*27,24,14,6)},x,y)}});
const BR=M.y1000+1.5,N9=wt('n9','China')-.12;
put5(BR,N9,t=>{const z=ease(lin(t,M.f3z+.05,M.f3z+.75)),lk=mix(14,0,ease(lin(t,M.f3z+.45,M.f3z+1.15))),d=t-BR,bl=t>M.f3z+1.45&&t<M.f3z+1.62;
 cam(mix(1.10+.02*d,1.95,z),mix(935,585,z),mix(600,668,z),()=>old7(t,{f:bl?'shut':'flat',lk:Math.round(lk),ht:-.02+.02*z}));if(t<M.f3z+.12)speak(t,['c3'],1015,560,[1170,535],[1330,480],84,.2,440)},0);
W4.no.push([M.d0,M.y4],[M.rv,M.mess],[M.nv1-.1,M.n7],[M.n7,M.y1000]);
}
