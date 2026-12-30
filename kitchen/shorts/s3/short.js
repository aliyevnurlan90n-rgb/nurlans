// ================= SHORT 3: "Not long." one door, one farmer, 2,000 years =================
{
// the door always swings: you can see it move, open and shut
const swing=(t,a,d)=>{const u=cl((t-a+d)/d);return 1-u*u};
// the hut again, built tall: door in the middle of the wall, table in front, everything visible at once
const DX=440,DY=480,DS=1.46;            // doorway: 540 x 864, ends at y 1344
const HUTV=()=>lay('hutV',1680,2360,300,220,1.7,()=>{seed=31;const W9=new Path2D('M-300,-220 H1380 V1344 H980 V480 H440 V1344 H-300Z');c.fillStyle='#c79a5b';c.fill(W9);
 inside(W9,()=>{for(let i=0;i<29;i++){const x=-300+i*58;c.fillStyle=['#cda163','#c0924f','#c99c5d','#bb8c4a'][(i*7)%4];c.fillRect(x,-220,58,1600);blur(6,()=>{c.fillStyle='rgba(90,52,12,.28)';c.fillRect(x-5,-220,11,1600)});ink(`M${x},-220 L${x+rr(-3,3)},1360`,3,'rgba(60,32,6,.75)');for(let j=0;j<6;j++)ink(`M${x+3},${rr(-200,1330)} l52,${rr(-3,3)}`,2.2,'rgba(70,40,8,.5)')}
  for(const y of[250,930])sh(`M-320,${y} L1400,${y-5} L1400,${y+34} L-320,${y+39}Z`,'#8a5a2a',{b:8,e:12,w:3.6,br:y});blur(90,()=>{c.fillStyle='rgba(50,24,2,.42)';c.fillRect(-400,-300,1900,260);c.fillRect(-420,-220,190,1700);c.fillRect(1290,-220,200,1700)});blur(70,()=>{c.fillStyle='rgba(255,236,180,.26)';c.fill(E(300,860,300,380))})});
 sh('M-320,1344 L1400,1344 L1400,2160 L-320,2160Z','#9a7446',{b:26,e:40,br:9,w:3.6});for(const y of[1420,1540,1700,1900])ink(`M-320,${y} C300,${y+8} 900,${y-9} 1400,${y+3}`,2.4,'rgba(50,26,4,.4)');blur(30,()=>{c.fillStyle='rgba(255,240,190,.30)';c.fill(new Path2D('M440,1344 L980,1344 L800,1900 L-100,1900Z'))});
 for(const d of['M390,444 L440,452 L440,1350 L388,1356Z','M980,452 L1032,444 L1035,1356 L980,1350Z','M372,416 L1050,410 L1042,480 L382,483Z'])sh(d,'#7b4d22',{b:9,e:14,w:4.4,br:7});
 // jars on a shelf to the right
 sh('M1080,900 L1360,894 L1360,926 L1080,931Z','#7b4d22',{b:5,e:8,w:3.6});c.save();c.translate(-1360,310);c.scale(1.46,1.46);sh('M1712,398 C1694,370 1700,340 1722,334 L1764,334 C1784,342 1788,372 1772,398Z','#5f7f8a',{b:6,e:10,w:2.6});c.restore()});
// inside the doorway the film's own street, field and visitors are used, in the film's own numbers
const outV=f=>{c.save();c.beginPath();c.rect(DX,DY,540,866);c.clip();c.translate(DX-1220*DS,DY-250*DS);c.scale(DS,DS);put(RO());f&&f();c.restore()};
// k = who; big sharp drawings because the camera goes close
const vis=(t,kind,o={})=>vis7(t,kind,{z:2.7,who:{CN:'C',MG:'MG',FR:'FR',MR:'MR',BP:'BP'}[kind],...o,ht:(o.ht||0)+(o.id?talk(t,o.id)*.045:0)});
const doorV=(op,sl=0)=>{if(op>=.985)return;c.save();c.translate(DX,DY);c.scale(DS,DS);c.transform(Math.cos(op*1.45),op*.10,0,1,0,0);put(lay('doorV',390,612,10,10,2.4,doorP));c.restore()};
const farmer=(t,F,x=285,y=1905,k=1.98)=>{const id=F.id;act('farmer',x,y,{who:'F',k,ns:1,...F,id:undefined,ht:(F.ht||0)+(id?talk(t,id)*.03:0),hy:id?-4*talk(t,id):0})};
const steam=(x,y)=>{for(let i=0;i<3;i++){const q=(TT*.45+i/3)%1;c.save();c.globalAlpha=.42*Math.sin(q*3.14);c.lineCap='round';c.lineWidth=13;c.strokeStyle='#fff';c.beginPath();for(let j=0;j<=6;j++)c[j?'lineTo':'moveTo'](x+i*27+10*Math.sin(j*1.1+TT*3+i),y-q*50-j*9);c.stroke();c.restore()}};
const tableV=(x=300,y=1762)=>{c.save();c.translate(x,y);c.scale(1.5,1.5);put(lay('tbV',760,310,380,100,2.4,table));c.restore()};
const signV=(n,sw=0)=>{c.save();c.translate(205,700);c.rotate(.02+sw);c.scale(1.12,1.12);put(lay('sgV'+n,330,210,165,105,2.6,()=>sign(n)));c.restore()};
// o: n sign, sw swing, open, out(), F farmer pose, front(), nf = no farmer
const hutS=(t,o)=>{outV(o.out);put(HUTV());doorV(o.open??1);signV(o.n??'9',o.sw||0);motes(t);o.mid&&o.mid();if(o.nf)o.nf();else{farmer(t,o.F);tableV();if(!o.F.nb)steam(330,1560)}o.front&&o.front()};
const CAMS={two:[1.0,540,960],vis:[1.62,712,985],face:[2.15,712,985],far:[1.62,262,1240],rea:[2.3,300,1222]};
const H=(t,q,o)=>{const[z,x,y]=Array.isArray(q)?q:CAMS[q];vcam(z*(o.m||1),x+(o.dx||0),y+(o.dy||0),()=>hutS(t,o),o.r||0)};
const popD=(t,a)=>ease(cl((t-a+.07)/.24)),bz=(t,a,k=.06)=>{const d=t-a;return d>0?k*Math.exp(-d*5)*Math.sin(d*22):0};
const EAT={f:'bliss',up:1,ht:.03},smash=(t,a)=>{const s=shk(t,a,8);return{m:1+.02*Math.abs(s),dx:9*s,r:.006*s}};
const bigT=(t,a,s,x,y,z,col='#ffd91f',r=-.05)=>{const u=popv(t,a,.13);if(u>0){c.save();c.translate(x,y);c.rotate(r);c.scale(u,u);TXT(s,0,z*.35,z,col,K,.2);c.restore()}};
// dust puffs when the door hits the wall
const burst=(t,a)=>{const d=t-a;if(d<0||d>.4)return;const g=1-d/.4;for(let i=0;i<7;i++){const q=i<4?-1:1,k=i<4?i:i-4,X=712+q*(236+90*out(d/.4)*(.5+.3*k)),Y=1290-k*46*out(d/.4)-(k%2)*20,r=(54-9*k)*g;if(r<4)continue;const e=E(X,Y,r*1.25,r);c.fillStyle='#f0ddb0';c.fill(e);c.lineWidth=4;c.strokeStyle=K;c.stroke(e)}};
// ---------- the same bit for everybody: the door bursts, he stops eating ----------
const enter=(a,kind,n,o={})=>{const OP=a+(o.op??.16);vshot(a,(t,d)=>{const s=smash(t,OP);H(t,'two',{dy:o.dy||0,n:typeof n==='function'?n(t):n,sw:bz(t,OP)+(o.sw?o.sw(t):0),open:popD(t,OP),...s,dy:o.dy||0,out:()=>{o.pre&&o.pre(t);if(t>OP-.02)vis(t,kind,{f:o.f||'smile',up:o.up??1,ht:-.05,id:o.id});o.post&&o.post(t)},F:pose(t,[[a-1,EAT],[OP+.06,{f:'gog',up:1,lk:7,ht:-.04}],[OP+.42,{f:o.ff||'',up:0,lk:12,ht:.02}]])})},{whip:o.whip||0,...o.o})};
const L=LN;
// ---------- 0. America first ----------
enter(Q.mr,'MR','9',{id:'w1',op:.10,dy:105});
vshot(wd('w1','here')-.05,t=>H(t,'vis',{n:'9',F:{f:'',lk:12},out:()=>vis(t,'MR',{...pose(t,[[0,{f:'smile',up:1,ht:-.05}],[wd('w1','protect'),{f:'smile',ht:.06}]]),id:'w1'}),m:1+.03*(t-L.w1.a)}),{whip:[300,60]});
vshot(L.wf.a-.12,t=>H(t,'far',{n:'9',out:()=>vis(t,'MR',{f:'smile'}),F:{f:'flat',lk:13,ht:.03,brow:1,id:'wf'},m:1+.05*(t-L.wf.a)}),{whip:[-420,-80]});
vshot(L.w2.a-.12,t=>H(t,'face',{n:'9',out:()=>vis(t,'MR',{f:'smile',ht:.05,id:'w2'}),F:{f:'flat',lk:13},m:1+.05*(t-L.w2.a)}),{whip:[420,60]});
vshot(Q.lk4,t=>H(t,'rea',{n:'9',out:()=>vis(t,'MR',{f:'smile'}),F:pose(t,[[0,{f:'flat',lk:13,ht:.03}],[Q.lk4+.20,{f:'shut',lk:13,ht:.06}],[Q.lk4+.42,{f:'flat',lk:0,ht:.05}]]),m:1+.06*(t-Q.lk4)}));
vshot(Q.y4,t=>cardV(t,Q.y4,['4 YEARS','LATER']),{novig:1,cap:0});
// one soldier. then all of them
const GS=t=>({f:'smile',ht:.06*Math.sin(t*3.2)});
vshot(Q.rv,t=>crowd69(t,ease(cl((t-Q.zm)/1.05)),pose(t,[[Q.rv-1,{f:'',lk:4}],[Q.rv+.34,{f:'',lk:12,ht:.03}],[Q.zm-.12,{f:'flat',lk:12,ht:.02}]]),GS(t)),{cap:0,over:t=>{const u=popv(t,Q.cnt,.18);if(u<=0)return;const n=Math.round(543*out(cl((t-Q.cnt)/.55)));c.save();c.translate(540,430);const k=u*(1+.06*Math.exp(-Math.max(0,t-Q.cnt-.55)*7)*(t>Q.cnt+.55));c.scale(k*.90,k*.90);pr('n543',1160,360,580,180,1.5,()=>sh('M-540,-150 L534,-156 L543,146 L-545,152Z','#f3ead2',{b:8,e:12,w:7}),0,0);TXT(n+',000',0,26,225,'#a3322a',K,0);TXT('AMERICAN SOLDIERS IN VIETNAM',0,116,62,'#2d3134',K,0);c.restore()}});
vshot(Q.lk7,t=>{const a=Q.lk7,e=L.ai.b,z=ease(cl((t-L.ai.a+.12)/.3));near69(t,mix(1.0,1.36,z)*(1+.01*(t-a)),mix(740,610,z),mix(1230,1500,z),{...pose(t,[[a-1,{f:'',lk:-26,ht:-.03}],[a+.26,{f:'',lk:22,ht:.03}],[a+.50,{f:'flat',lk:13,ht:.02}],[e+.20,{f:'shut',lk:13,ht:.02}],[e+.34,{f:'flat',lk:0,ht:.04}]]),id:undefined,ht:.02+.03*talk(t,'ai'),hy:-4*talk(t,'ai')},pose(t,[[a-1,{f:'smile',ht:.03}],[L.ai.a+.5,{f:'smile',ht:-.04}],[e+.1,{f:'smile',ht:.05}]]))},{whip:[0,500]});
vshot(Q.ye,t=>cardV(t,Q.ye,['2,000 YEARS','EARLIER']),{novig:1,cap:0});
// ---------- 1. China ----------
const arm9=t=>army(t);
enter(Q.cn,'CN','9',{pre:arm9,id:'c1'});
vshot(L.c1b.a-.08,t=>H(t,'vis',{out:()=>{arm9(t);vis(t,'CN',{...pose(t,[[0,{f:'smile',up:1,ht:-.04}],[wd('c1b','own'),{f:'smug',hip:1,ht:.05}]]),id:'c1b'})},n:t>wd('c1b','own')?'0':'9',F:{f:'flat',lk:12},m:1+.03*(t-L.c1b.a)}),{whip:[260,120]});
vshot(L.f2b.a-.12,t=>H(t,'far',{n:'0',sw:bz(t,L.f2b.a,.1),out:()=>{arm9(t);vis(t,'CN',{f:'smile'})},F:{f:'',lk:13,ht:.02,id:'f2b'},m:1+.03*(t-L.f2b.a)}),{whip:[-420,-120]});
vshot(L.c2.a-.12,t=>H(t,'face',{n:'0',out:()=>{arm9(t);vis(t,'CN',{f:'smile',ht:.05,id:'c2'})},F:{f:'',lk:13},m:1+.05*(t-L.c2.a)}),{whip:[420,80]});
const sus=(t,a)=>pose(t,[[a-1,{f:'',lk:13,ht:.02}],[a+.10,{f:'flat',lk:13,ht:.03}],[a+.40,{f:'flat',lk:0,ht:.05,brow:1}]]);
vshot(Q.lk1,t=>H(t,'rea',{n:'0',out:()=>{arm9(t);vis(t,'CN',{f:'smile'})},F:sus(t,Q.lk1),m:1+.05*(t-Q.lk1)}));
vshot(Q.y1,t=>cardV(t,Q.y1,['1,000 YEARS','LATER']),{novig:1,cap:0});
// a thousand years on both of them: long white beards, spider webs
const beard=(x,y,k)=>{c.save();c.translate(x,y);c.scale(k,k);put(lay('brdV',240,260,110,30,4,()=>sh('M-66,-22 C-84,20 -70,58 -52,84 C-50,104 -34,112 -30,134 C-14,140 -8,164 12,196 C18,166 34,156 36,134 C52,122 50,104 62,92 C82,60 90,18 74,-22 C62,2 44,10 30,8 C16,2 -4,2 -16,8 C-36,12 -54,2 -66,-22Z','#f1ede2',{b:7,e:11,s:'rgba(110,100,80,.4)',w:3.4,on:()=>{for(const[q,h]of[[-44,70],[-22,110],[4,150],[28,120],[50,76]])ink(`M${q},22 C${q+7},${h*.4} ${q-7},${h*.7} ${q*.6+5},${h}`,2,'rgba(70,60,50,.45)',{taper:1})}})));c.restore()};
const web=(x,y,k,r)=>{c.save();c.translate(x,y);c.rotate(r);c.scale(k,k);c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=2.4;c.beginPath();for(let i=0;i<5;i++){const a=i*.39;c.moveTo(0,0);c.lineTo(Math.cos(a)*170,Math.sin(a)*170)}for(let q=40;q<170;q+=34)for(let i=0;i<4;i++){const a=i*.39,b=a+.39;c.moveTo(Math.cos(a)*q,Math.sin(a)*q);c.quadraticCurveTo(Math.cos(a+.2)*q*.86,Math.sin(a+.2)*q*.86,Math.cos(b)*q,Math.sin(b)*q)}c.stroke();c.restore()};
const oldC=(t,p)=>{vis(t,'CN',p);beard(V7[0]-22,V7[1]-196+(p.hyb||0),.86)},oldF=()=>{beard(285+16,1905-428,1.98*.62)},webs=()=>{web(442,482,1.5,0);web(978,482,1.2,1.57);web(40,560,1.1,0)};
const old=(t,q,o)=>H(t,q,{n:'0',...o,out:()=>{arm9(0);oldC(t,o.C)},front:()=>{webs();oldF()}});
vshot(Q.y1+.95,t=>old(t,'two',{C:{f:'smile'},F:{f:'flat',lk:12,ht:.02},m:1+.03*(t-Q.y1-.95)}));
vshot(L.c3.a-.12,t=>old(t,'face',{C:{f:'smile',ht:.04,id:'c3'},F:{f:'flat',lk:12},m:.93+.04*(t-L.c3.a)}),{whip:[420,60]});
vshot(Q.lk2,t=>old(t,'rea',{C:{f:'smile'},F:pose(t,[[Q.lk2-1,{f:'flat',lk:13,ht:.03}],[Q.lk2+.26,{f:'flat',lk:0,ht:.06,brow:1}]]),m:.92+.05*(t-Q.lk2)}),{whip:[-420,-60]});
// ---------- 2. the Mongols: he is faster now ----------
enter(Q.mg,'MG','2',{id:'mh',ff:'flat',whip:[0,-700],pre:t=>[[1262,.55],[1548,.55]].forEach(([x,k],i)=>act('mongol',x,842,{n6:i+1,k,l:1,sol:1,z:1.6,who:'-',f:''}))});
const PU=Q.slam-.46;
vshot(PU,t=>{const u=out(cl((t-PU)/.18)),q=1-swing(t,Q.slam,.24),d=t-Q.slam,s=d>0?shk(t,Q.slam,7,70):0;H(t,[1.28,590,1060],{n:'2',sw:.2*s,dx:16*s,dy:9*s,r:.012*s,open:1-q,out:()=>vis(t,'MG',{f:q>.3?'shock':'smile'}),nf:()=>{farmer(t,{nb:1,...pose(t,[[PU-1,{f:'flat',lk:12,rot:.05}],[Q.slam-.24,{f:'angry',lk:12,up:1,rot:.12}],[Q.slam+.32,{f:'flat',lk:12,rot:0}],[Q.slam+.62,{f:'flat',lk:0,ht:.05,brow:1}]])},mix(300,455,u),1770);tableV(150,1885);},front:()=>{const k=popv(t,Q.slam,.1);if(k>0&&d<.75){c.save();c.translate(700,790);c.rotate(-.08);c.scale(k,k);TXT('SLAM!',0,60,170,'#ffd23f',K,.18);c.restore()}}})},{over:t=>stampV(t,Q.slam+.62,'CAME BACK','TWICE MORE',540,1580,-.06)});
// ---------- 3. France: at least he is honest ----------
enter(Q.fr,'FR','12',{id:'fb0',ff:'flat',whip:[0,700]});
vshot(wd('fb0','we')-.06,t=>{const FL=wd('fb0','stay')-.02;H(t,'vis',{n:t>FL?'0':'12',F:{f:'flat',lk:12},out:()=>vis(t,'FR',{...pose(t,[[0,{f:'smile',up:1,ht:-.05}],[FL,{f:'smug',hip:1,ht:.07}]]),id:'fb0'}),m:1+.05*(t-L.fb0.a)})},{whip:[300,60]});
vshot(L.fh.a-.12,t=>H(t,'far',{n:'0',out:()=>vis(t,'FR',{f:'smug',hip:1}),F:{...pose(t,[[0,{f:'flat',lk:13,ht:.02}],[wd('fh','at'),{f:'',lk:4,ht:-.04}],[wd('fh','honest'),{f:'huh',lk:13,ht:.05}]]),id:'fh'},m:1+.03*(t-L.fh.a)}),{whip:[-420,-80],over:t=>stampV(t,Q.st3,'STAYED','ALMOST 100 YEARS',540,1590,-.07,.92)});
// ---------- 4. America ----------
vshot(Q.y2,t=>cardV(t,Q.y2,['115 YEARS','LATER']),{novig:1,cap:0});
vshot(Q.y2+.80,t=>H(t,'vis',{n:'0',F:{f:'flat',lk:13},out:()=>act('man',V7[0],V7[1],{cst:1,k:.98,z:2.7,l:1,who:'MR',...WHO.MR8[1],...pose(t,[[0,{f:'smile',ht:.02}],[wd('j24','not')-.05,{f:'smile',ht:-.06,up:1}]])}),m:1+.03*(t-L.j24.a)}));
vshot(Q.st4,t=>H(t,'rea',{n:'0',out:()=>{},F:pose(t,[[0,{f:'flat',lk:13,ht:.03}],[Q.st4+.25,{f:'grit',lk:0,ht:.05}]]),m:1+.05*(t-Q.st4)}),{whip:[-420,-60]});
// ---------- 5. China again: nobody is even surprised ----------
vshot(Q.cn2,t=>{const o=ease(cl((t-Q.cn2-.12)/.5));H(t,'two',{n:'0',open:o,out:()=>{arm9(t);vis(t,'CN',{f:'smile',up:1,ht:-.04})},F:pose(t,[[Q.cn2-1,EAT],[Q.cn2+.35,{f:'flat',up:1,lk:13,ht:.03}]])})},{whip:[0,700]});
vshot(L.l5.a-.10,t=>H(t,'face',{n:'0',F:{f:'flat',lk:13},out:()=>{arm9(t);vis(t,'CN',{f:'smile',up:1,ht:-.03,id:'l5'})},m:.92+.05*(t-L.l5.a)}),{whip:[420,60]});
const cp7=(x0,y0,x1,y1)=>{for(const o of[0,9]){ink(`M${x0+o},${y0} L${x1+o},${y1}`,6);ink(`M${x0+o},${y0} L${x1+o},${y1}`,3,'#a8552a')}};
const DN={nb:1,lk:13},bw=()=>{c.save();c.translate(300,1762);c.scale(1.5,1.5);c.translate(-520,-884);bowlT(585,846);cp7(665,852,770,842);c.restore()};
vshot(L.l5.b+.12,t=>{const a=L.l5.b+.12;H(t,'rea',{n:'0',out:()=>{arm9(t);vis(t,'CN',{f:'smile'})},F:pose(t,[[0,{f:'flat',lk:13,up:1}],[a+.34,{f:'flat',...DN,ht:.05}]]),front:()=>{if(t>a+.34)bw()},dy:60,m:1+.05*(t-a)})},{whip:[-420,-60]});
vshot(L.l7.a-.10,t=>H(t,'vis',{n:'0',F:{f:'flat',...DN},front:bw,out:()=>{arm9(t);vis(t,'CN',{f:'smile',ht:.04,up:1,id:'l7'})},m:1+.05*(t-L.l7.a)}),{whip:[420,60]});
vshot(L.l8.a-.07,t=>H(t,[2.9,300,1215],{n:'0',out:()=>{arm9(t);vis(t,'CN',{f:'smile'})},F:{f:'angry',...DN,ht:.05,id:'l8'},front:bw,m:1+.04*(t-L.l8.a)}),{capz:190});
vshot(L.l8.b+.10,t=>{const a=L.l8.b+.10,w=ease(cl((t-a-.32)/.5));H(t,'two',{n:'0',open:1-w,out:()=>{arm9(t);vis(t,'CN',{f:'worry',lk:0,dx:14*w})},F:{f:'flat',...DN},front:bw})},{over:t=>stampV(t,Q.st5+.12,'STAYED','4 WEEKS',700,930,-.07)});
// ---------- 6. two tourists ----------
const tour=(t,p,q={})=>()=>{cityD(t);vis(t,'BP',{dx:-85,...p});bp2(t,1512,852,.93,{z:2.4,who:'-',f:'smile',ht:.04*Math.sin(t*2.3),...q})};
{const a=Q.bp,OP=a+.16;vshot(a,t=>H(t,'two',{n:'1,000',sw:bz(t,OP),open:popD(t,OP),...smash(t,OP),out:tour(t,{f:'laugh',up:1,id:'t1'},{up:1}),F:pose(t,[[a-1,EAT],[OP+.06,{f:'gog',up:1,lk:7}],[OP+.42,{f:'flat',lk:13,ht:.03}]])}),{whip:[0,-700]})}
vshot(wd('t1','visiting')-.06,t=>H(t,'vis',{n:'1,000',F:{f:'flat',lk:13},out:tour(t,{f:'laugh',ht:.03,id:'t1'}),m:1+.03*(t-L.t1.a)}),{whip:[300,60]});
vshot(L.l11.a-.14,t=>H(t,'far',{n:'1,000',out:tour(t,{f:'smile'}),F:{f:'flat',lk:13,ht:.04,brow:1,id:'l11'},m:1+.05*(t-L.l11.a)}),{whip:[-420,-80]});
vshot(L.t2.a-.12,t=>H(t,'vis',{n:'1,000',F:{f:'flat',lk:13},out:tour(t,{f:'smile',ht:.05,id:'t2'}),m:1.12+.05*(t-L.t2.a)}),{whip:[420,60]});
vshot(L.t2.b+.08,t=>H(t,'rea',{n:'1,000',out:tour(t,{f:'smile'}),F:{f:'gog',lk:13,ht:.02},m:1+.6*Math.pow(cl((t-L.t2.b)/.42),2)}));
// what he remembers: four faces, brown and fast
const sep=()=>{c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=.86;c.globalCompositeOperation='color';c.fillStyle='#a8793c';c.fillRect(0,0,1080,1920);c.globalCompositeOperation='multiply';c.globalAlpha=.35;c.fillStyle='#e8c78e';c.fillRect(0,0,1080,1920);c.globalCompositeOperation='source-over';c.globalAlpha=1;const g=c.createRadialGradient(540,1000,420,540,960,1150);g.addColorStop(0,'rgba(246,232,200,0)');g.addColorStop(1,'rgba(246,232,200,.92)');c.fillStyle=g;c.fillRect(0,0,1080,1920);c.restore()};
const FD=(Q.ter-Q.fbk)/4;[['CN','NOT LONG.'],['MG',"JUST HERE TO--"],['FR',"HERE TO STAY."],['MR','NOT LONG.']].forEach(([k,w],i)=>{const a=Q.fbk+i*FD;vshot(a,t=>{const d=t-a;H(t,'face',{n:'0',F:{f:''},out:()=>{if(k==='CN')arm9(0);vis(t,k,{f:'smile',ht:.05+.05*Math.abs(Math.sin(d*13))})},m:1+.10*Math.exp(-d*14)+.12*d});sep()},{novig:1,over:t=>bigT(t,a,w,540,345,130,'#fff',-.03)})});
vshot(Q.ter,t=>{const d=t-Q.ter,s=Math.sin(d*46)*Math.exp(-d*1.5);H(t,[2.7,300,1215],{n:'1,000',out:tour(t,{f:'smile'}),F:pose(t,[[Q.ter-1,{f:'shock',lk:6,ht:-.02}],[Q.ter+.62,{f:'worry',lk:9,ht:.03}]]),m:1+.05*d,r:.010*s,dx:6*s})});
vshot(Q.y3,t=>cardV(t,Q.y3,['1 WEEK','LATER']),{novig:1,cap:0});
vshot(Q.y3+.80,t=>H(t,'vis',{n:'1,007',F:{f:'',lk:13},out:tour(t,{f:'laugh',up:1,ht:.05*Math.sin(t*5),id:'t3'},{up:1}),m:1+.03*(t-L.t3.a)}));
vshot(Q.go,t=>{const d=t-Q.go,w=Math.max(0,d-.05),X=w*w*160+w*330;H(t,'two',{n:'1,007',m:1+.03*d,F:pose(t,[[Q.go-1,{f:'',lk:13,ht:.02}],[Q.go+.40,{f:'huh',lk:14,ht:-.05}]]),out:()=>{cityD(t);if(X<460){act('man',1310+X,846-7*Math.abs(Math.sin(t*10+1)),{cst:1,k:.98,z:2,who:'-',...WHO.BP[1],f:'smile',rot:.03*Math.sin(t*10+1)});bp2(t,1512+X,852-7*Math.abs(Math.sin(t*10)),.93,{z:2,who:'-',l:0,f:'smile',rot:.03*Math.sin(t*10)})}}})},{whip:[-300,-40]});
vshot(L.l16.a-.12,t=>H(t,'rea',{n:'1,007',out:()=>cityD(t),F:{...pose(t,[[0,{f:'',lk:12,ht:-.03}],[wd('l16','actually'),{f:'gog',lk:0,ht:.02}],[L.l16.b+.12,{f:'smile',lk:0,ht:.05}]]),id:'l16'},m:1+.04*(t-L.l16.a)}),{whip:[-300,-40]});
// he finally eats. knock, knock. and the short starts again
const DR=t=>shk(t,Q.kn,16,60)+shk(t,Q.kn+.24,16,60)+shk(t,Q.kn+.48,16,60);
vshot(Q.eat,t=>{const s=DR(t);H(t,'two',{n:'1,007',open:0,sw:.04*s,dx:9*s,out:()=>{},F:pose(t,[[Q.eat-1,{f:'smile',up:0,ht:.05}],[Q.eat+.3,{f:'smile',up:1,ht:.05}],[Q.eat+.62,EAT],[Q.kn+.10,{f:'gog',up:1,lk:7,ht:-.04}],[Q.kn+.62,{f:'flat',up:1,lk:0,ht:.04}]]),front:()=>{[0,.24,.48].forEach((q,i)=>{const d=t-Q.kn-q;if(d<0)return;const u=popv(t,Q.kn+q,.1);c.save();c.translate([640,760,690][i],[620,830,1050][i]);c.rotate([-.14,.1,-.05][i]);c.scale(u,u);TXT('KNOCK',0,40,130,'#ffd23f',K,.2);c.restore()})}})},{whip:[0,500],over:t=>{if(t<Q.kn-.04)stampV(t,Q.eat+.12,'STAYED','EXACTLY 1 WEEK',670,930,-.06,.80)}});
vshot(Q.cta,t=>endV(t,Q.cta,t=>H(t,'two',{n:'1,007',open:0,F:{f:''},nf:()=>{}}),t=>act('farmer',770,1890,{who:'F',k:1.75*popv(t,Q.cta+.02),z:3,ns:1,f:'smile',up:1,ht:.05*Math.sin(t*6)})),{cap:0,novig:1});
window.CAPCUT=[Q.slam];CPset({c1:'*Hello!*',c1b:'We *own* *this* now.',f2b:'How long are you *staying?*',c2:'*Not* *long.*',c3:'Any *day* now.',mh:"Hello! We're|just here *to--*",fb0:"Bonjour!|We're here to *stay.*",fh:"Well...|at least you're *honest.*",w1:"Hi!|We're here to protect the *airport.*",ai:'Must be a pretty|*important* *airport.*',wf:'How long are you *staying?*',w2:'*Not* *long.*',j24:'Told you.|*Not* *long.*',l5:'Hello *again.*',l7:"Don't worry.|We won't *be--*",l8:"*DON'T.*",t1:"Hi!|We're visiting *Vietnam!*",l11:'How long are you *staying?*',t2:'*Not* *long.*|Just a week.',t3:'Bye!|Thanks for having us!',l16:'They *actually* *left.*'});
// date and guest, always in the same place
const DT=[[0,Q.y4,'1965: AMERICA','#3e6b3a'],[Q.rv,Q.ye,'1969: AMERICA','#3e6b3a'],[Q.cn,Q.y1,'111 BC: CHINA','#8c2f39'],[Q.y1+.95,Q.mg,'STILL CHINA','#8c2f39'],[Q.mg,Q.fr,'1258: THE MONGOLS','#5a4a2a'],[Q.fr,Q.y2,'1858: FRANCE','#2f4a78'],[Q.y2+.80,Q.cn2,'1973: AMERICA','#3e6b3a'],[Q.cn2,Q.bp,'1979: CHINA. AGAIN.','#8c2f39'],[Q.bp,Q.fbk,'TODAY: TOURISTS','#b8651e'],[Q.ter,Q.y3,'TODAY: TOURISTS','#b8651e'],[Q.y3+.80,Q.eat,'TODAY: TOURISTS','#b8651e'],[Q.eat,Q.cta,'TODAY: TOURISTS','#b8651e']];
// who sent them
const hd=(k,x,y,s,o)=>()=>act(k,x,y,{k:s,z:2.6,ns:1,cst:1,f:'',...o}),US='#2d4a78',LD=[
 [L.wf.a+.05,Q.lk4,{fl:'us',n:'LYNDON B. JOHNSON',job:'U.S. President, 1965',col:US}],
 [Q.rv+.12,Q.lk7-.1,{fl:'us',n:'RICHARD NIXON',job:'U.S. President, 1969',tab:'NEW PRESIDENT',col:US}],
 [L.c1b.a+.1,Q.lk1,{n:'EMPEROR WU',job:'of Han China, 111 BC',col:'#8c2f39',face:()=>hd('china',95,212,.50,{f:'smug'})()}],
 [Q.mg+.40,Q.slam-.05,{n:'MONGKE KHAN',job:'of the Mongol Empire, 1258',col:'#5a4a2a',face:()=>hd('mongol',95,212,.50,{f:'angry'})()}],
 [wd('fb0','we'),Q.st3-.1,{fl:'fr',n:'NAPOLEON III',job:'Emperor of France, 1858',col:'#2f4a78'}],
 [L.j24.a-.02,Q.st4,{fl:'us',n:'RICHARD NIXON',job:'U.S. President, 1973',col:US}],
 [L.l5.a-.05,L.l8.a-.1,{fl:'cn',n:'DENG XIAOPING',job:"China's leader, 1979",col:'#8c2f39'}],
 [wd('t1','visiting')-.05,L.t2.b,{n:'TWO TOURISTS',job:'Army: none',col:'#b8651e',bg:'#a9d2dc',face:()=>act('man',95,212,{cst:1,k:.52,z:2.6,ns:1,...WHO.BP[1],f:'smile'})}]];
window.HUD=t=>{for(const q of LD)leadV(t,...q);const hk=1-ease(cl((t-L.wf.a+.16)/.10));if(hk>0){c.save();c.translate(540,1560);c.scale(hk*(1+.012*Math.sin(t*6)),hk);c.rotate(-.025);TXT('2,000 YEARS OF',0,-34,112,'#fff',K,.22);TXT('THE SAME LIE',0,100,138,'#ffd91f',K,.2);c.restore()}for(const[a,b,s,col]of DT)if(t>=a&&t<b)plateV(t,a?a+.05:-1,s,col)};
}
