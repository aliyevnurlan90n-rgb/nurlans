// ================= the hook: a boy is born, and he raises his own price =================
{
const FX=1130,FY=990,NX=790,CH=[1580,930];let t0=0;
const S=(id,x,y,f,to,s=84,w=760)=>gone20(t0,id)||speak(t0,[id],x,y,f,to,s,.35,w);
const ff=(t,L)=>{let f=L[0][1];for(const[a,v]of L)if(t>=T_(a))f=v;return f};
const FAF=t=>ff(t,[[0,{f:'worry',g:'wring'}],['cry+.1',{f:'smile',g:'hands'}],['a3-.25',{f:'smile',g:'hold'}],['a4+.5',{f:'huh',g:'hold'}],['stop+.3',{f:'huh',g:'hold',lk:6}],['a5+.2',{f:'gog',g:'hold'}],['a7',{f:'rage',g:'hold'}],['a8',{f:'gog',g:'hold'}],['a9',{f:'rage',g:'hold'}],['b1',{f:'gog',g:'hold'}],['chair',{f:'side',g:'hold'}],['chair+.6',{f:'worry',g:'hold'}],['c1',{f:'worry',g:'hold'}],['c2',{f:'gog',g:'hold'}],['c3',{f:'gog',g:'hold'}],['empty',{f:'flat',g:'hold'}],['b4',{f:'sad',g:'hold'}],['b5',{f:'flat',g:'hold'}]]);
const NUF=t=>ff(t,[[0,{f:'angry',g:'cheer'}],['cry',{f:'laugh',g:'hold'}],['a3-.25',{f:'laugh',g:'hang'}],['a4',{f:'smile',g:'point'}],['stop+.4',{f:'huh',g:'hang'}],['a5+.2',{f:'gog',g:'hang'}],['a6',{f:'gog',g:'mouth'}],['a8',{f:'gog',g:'hang'}],['a8+.4',{f:'smile',g:'hang'}],['b1',{f:'smug',g:'cross'}]]);
const MOF=t=>ff(t,[[0,{f:'shock',g:'both'}],['cry',{f:'bliss',g:'hang'}],['a2',{f:'smile',g:'hang'}],['a5+.1',{f:'gog',g:'hang'}],['a6',{f:'gog',g:'mouth'}],['a9',{f:'worry',g:'hang'}],['c1',{f:'worry',g:'hang'}],['c2',{f:'gog',g:'hang'}],['c3',{f:'flat',g:'hang'}],['b3',{f:'worry',g:'hang'}]]);
const BBF=t=>{const m=Math.max(...['a5','a6','a8'].map(i=>talk(t,i)));const e=T_('eye');if(t<T_('stop'))return{f:'cry',a:'cry'};if(t<e)return{f:'shut'};if(t<T_('a6'))return{f:'one',o:ease(cl((t-e-.05)/.7)),g:-4,m};if(t<T_('a8'))return{f:'angry',g:0,m,a:'me'};if(t<T_('chair'))return{f:t<T_('b1')?'flat':'smug',g:0,m,a:t<T_('a9')+.3?'up':'cross'};if(t<T_('b2'))return{f:'flat',g:9};if(t<T_('turn'))return{f:'smug',g:0};return{f:'flat',g:9}};
// what is still in the room
const bedR=(b)=>put(lay('bedR'+(b?1:0),1920,1080,0,0,1.6,()=>bedPC(b)));
const room=(t,o={})=>{t0=t;bedR(o.bare);if(!o.bare)lampc(t,560,650,.8);
 if(o.table)tablec(915,800,.86);
 if(o.bed){at(70,900,1,0,()=>bedc(t));act('rom',220,930,{k:.98,cst:1,ns:1,...WHO.MO[1],...MOF(t)});at(70,900,1,0,()=>{blkc();const w=t<T_('cry')?1+.05*Math.sin(t*30):Math.max(0,1-(t-T_('cry'))/.12);if(w>0)at(330,-118,1,0,()=>{c.scale(1,w);sh('M-130,26 C-110,-90 100,-96 128,24 C60,44 -70,44 -130,26Z','#3f6f8f',{br:7,b:14,e:20,w:4.4});ink('M-96,-22 Q0,-96 98,-24',10,GLD)})})}
 if(o.chair)chairc(...CH,.95);if(o.cat)cat_c(1780,905,.85,t,1)};
const dad=(t,o={})=>{say20(t,'FA',FX,FY,1.06,{...FAF(t),...o},['a3','a7','a9','b2','b4','b5']);if(t>T_('a3')-.25){const j=t<T_('stop')?4*Math.sin(t*22):0;babyc(t,FX+58,FY-118+j,.66,BBF(t))}};
const nurse=t=>{say20(t,'NU',NX,FY-5,1.0,NUF(t),['a1','a2','a4','b1']);const cry=T_('cry');if(t>cry&&t<T_('a3')-.25){const u=cl((t-cry)/.42);if(u<1)babyc(t,mix(400,NX+56,u),mix(790,FY-118,u)-300*Math.sin(u*Math.PI),.66,{f:'flat',a:'cross',t:0});else babyc(t,NX+56,FY-118+(t>cry+.6?4*Math.sin(t*22):0),.66,t<cry+.75?{f:'flat',a:'cross'}:{f:'cry',a:'cry'})}
 // the towel on her shoulder falls when he speaks
 const d=t-T_('tow')-.05,X=NX-64,Y=FY-196;if(d<0)at(X,Y,1,0,()=>sh('M-26,-8 C-10,-20 16,-20 28,-8 L30,70 L-24,74Z','#fffaf0',{b:6,e:9,w:3.6}));else{const u=Math.min(1,d*d*5);at(X-20*u,mix(Y,FY-12,u),1,-.7*u,()=>sh(u<1?'M-26,-8 C-10,-20 16,-20 28,-8 L30,70 L-24,74Z':'M-60,6 C-40,-24 40,-22 58,4 C40,18 -40,20 -60,6Z','#fffaf0',{b:6,e:9,w:3.6}))}};
const lines=t=>{if(t<T_('stop')&&t>T_('cry')+.75){const h=t>T_('a3')-.25,x=(h?FX+60:NX+58),y=FY-170;for(let i=0;i<6;i++){const a=-2.75+i*.45,r=88+12*Math.sin(t*20+i);ink(`M${x+Math.cos(a)*r},${y+Math.sin(a)*r} l${Math.cos(a)*30},${Math.sin(a)*30}`,7,'#fff')}}};
const full_={bed:1,table:1,chair:1,cat:1};
const CM=[[0,t=>[1.32+.05*cl(t/1.3),600+6*Math.sin(t*34)*Math.exp(-1.5*t),650]],['a2-.05',t=>[1.14+.03*cl((t-T_('a2'))/4),860,600]],['stop+.05',t=>[1.5+.9*ease(cl((t-T_('stop')-.1)/1.5)),mix(1100,1185,ease(cl((t-T_('stop')-.1)/1.5))),mix(680,790,ease(cl((t-T_('stop')-.1)/1.5)))]],['tow',t=>[1.14,880,610]],['a6-.05',t=>[2.2,1185,790]],['a7-.05',t=>[1.45,1130,690]],['a8-.12',t=>[2.7,1190,800]],['a9-.05',t=>[1.4,1060,680]],['b1-.05',t=>[1.75,800,690]],['chair',t=>[1.35,mix(1180,1340,ease(cl((t-T_('chair')-.2)/.4))),690]]];
nar(0,'purse',t=>{let m=CM[0];for(const q of CM)if(t>=T_(q[0])-.001)m=q;cam(...m[1](t),()=>{room(t,full_);nurse(t);dad(t);lines(t)});
 S('a1',930,200,[880,250],[860,350],116,1000);S('a2',960,150,[860,200],[830,330],104,1500);S('a3',1330,190,[1300,240],[1230,340],120);S('a4',640,190,[660,240],[720,340],96,900);
 S('a5',1470,230,[1350,280],[1110,440],150);S('a6',1500,190,[1360,300],[1110,440],104,700);S('a7',960,160,[960,210],[960,300],116,1500);S('a8',1470,250,[1330,310],[1120,440],210);S('a9',960,160,[1000,210],[1050,300],112,1500);S('b1',1180,230,[1080,270],[960,380],110)});
// the purse, close: one coin, one moth
nar('purse','chair',t=>{const d=t-T_('purse');cam(1.03+.02*d,960,540,()=>{bedR();c.fillStyle='rgba(30,14,20,.42)';c.fillRect(-60,-60,2060,1220);const sk=d>.2&&d<.95?10*Math.sin(d*42):0;
 for(const q of[-1,1])ink(`M${960+q*330},-80 C${960+q*330},120 ${960+q*230},${190+sk} ${960+q*120},${200+sk}`,26,K);
 at(960,370+sk,1.25,0,()=>{sh('M-52,120 C-150,70 -170,-70 -110,-140 C-60,-172 60,-172 110,-140 C170,-70 150,70 52,120Z','#b5713c',{br:9,b:14,e:20,w:5,on:()=>{fold('M-30,96 Q-90,30 -84,-60',3.4);fold('M34,96 Q88,30 80,-70',3.4);fold('M2,92 Q-6,40 4,-10',3)}});sh('M-52,112 L52,112 L84,176 C30,192 -30,192 -84,176Z','#c98a4c',{b:7,e:11,w:4.6});sh(el(0,178,78,15),'#2a1712',{e:0,w:4});ink('M-58,114 Q0,130 58,114',13,'#f3e2b8');ink('M52,116 q40,10 44,50',7,'#f3e2b8');});
 const q=d-.95;if(q>0){const g=q*q*2600,y=Math.min(930,580+g),b=q>.37?-70*Math.abs(Math.sin((q-.37)*9))*Math.exp(-(q-.37)*4):0;at(930,y+b,1,q*3*Math.exp(-q),()=>{sh(el(0,0,44,44),GLD,{b:9,e:13,w:4.6});sh(el(0,0,30,30),'#f3d684',{b:4,e:6,w:3})})}
 const w=d-1.35;if(w>0)mothc(t,1000+w*560+30*Math.sin(w*9),640-w*330+40*Math.sin(w*13),1.15)})});
nar('chair','c1',t=>{const u=ease(cl((t-T_('chair')-.25)/.4));cam(1.45,mix(1190,1330,u),710,()=>{room(t,full_);dad(t,t>T_('chair+.6')?{lk:9}:{})});S('b2',960,190,[960,240],[930,330],130)});
// three hard cuts, same camera: things disappear
const cutc=(a,b,o,f)=>nar(a,b,t=>cam(1.24,800,660,()=>{room(t,o);dad(t);f&&f(t)}));
cutc('c1','c2',{bed:1,table:1,cat:1});cutc('c2','c3',{bed:1,cat:1});
nar('c3','empty',t=>{const d=t-T_('c3'),b3e=T_('b3')+(LN.b3.b-LN.b3.a)+.35,st=t>T_('b3')-.25&&t<b3e,X=30-50*Math.min(d,T_('b3')-.25-T_('c3'))-Math.max(0,t-b3e)*620,Y=-46-(st?0:8)*Math.abs(Math.sin(t*9));t0=t;cam(1.24,800,660,()=>{room(t,{});dad(t,{l:1,lk:4});cartman(t,70+X,985,1.0,1,1,{st});at(70+X,900+Y,1,0,()=>bedc(t));act('rom',220+X,930+Y,{k:.98,cst:1,ns:1,...WHO.MO[1],...MOF(t),ht:talk(t,'b3')*.05});at(70+X,900+Y,1,0,()=>blkc());cartman(t,800+X,1000,1.0,1,0,{st,lk:st?-6:0})});S('b3',760,180,[560,220],[260,430],104,1200)});
nar('empty','smile',t=>{t0=t;const d=t-T_('empty'),u=ease(cl((t-T_('turn')+.1)/.6));cam(t<T_('b4')-.05?1.0:t<T_('b5')-.05?1.28:1.42,mix(1040,960,u*.5),t<T_('b4')-.05?560:mix(640,600,u),()=>{room(t,{bare:1});dad(t)});
 S('b4',960,150,[1010,200],[1080,300],88,1880);S('b5',960,150,[1010,200],[1080,300],80,1880);
 const e=T_('b4')+(LN.b4.b-LN.b4.a);for(let i=0;i<3;i++){const q=t-e-.25-i*.5;if(q>0&&q<.9&&t<T_('b5'))at([400,1540,560][i],[420,470,640][i],1-.18*i,0,()=>{c.globalAlpha=cl(3*(.9-q))*(.8-.2*i);TXT('BROKE...',0,0,84,'#fff',K,.18);c.globalAlpha=1})}});
// he looks at Rome, and smiles at us
const lookR=(t,o)=>cam(1.0+.03*cl((t-T_('smile'))/4),960,540,()=>{romeN();babyc(t,930,850,2.5,{a:'cross',...o})});
nar('smile','title',t=>{const d=t-T_('smile');lookR(t,{f:d<.75?'flat':'smug',g:d<.6?10:mix(10,0,cl((d-.6)/.12)),t:d<.6?.10:mix(.10,-.03,ease(cl((d-.6)/.2)))})});
nar('title','n1',t=>{lookR(t,{f:'smug',t:-.03});c.fillStyle='rgba(12,10,34,.34)';c.fillRect(0,0,1920,1080);const p=a=>pop1(t,T_(a));at(960,104,p('title+.05'),0,()=>TXT('HISTORYLITE PRESENTS',0,0,54,'#ffe27a',K,.18));at(960,300,p('title+.3'),-.02,()=>TXT('JULIUS CAESAR',0,0,230,'#fff',K,.14));at(960,1010,p('title+.8'),-.02,()=>TXT('THE MAN WHO BROKE ROME',0,0,126,'#ff5a4a',K,.16))});
nar('n1','city',t=>{cam(1.3,1130,660,()=>{room(t,{bare:1});say20(t,'FA',FX,FY,1.06,{f:'sad',g:'hold'});babyc(t,FX+58,FY-118,.66,{f:t>T_('n1+1.9')?'one':'shut',o:ease(cl((t-T_('n1+1.9'))/.2)),g:0})});tag9(t,'n1+.7','NOT TRUE',400,170,110,'#ffe27a');tag9(t,'n1+2.0','THE REST IS WORSE',1330,170,92,'#ff8a7a')});
// Rome sells its things, then the picture cracks
nar('city','end',t=>{const b=T_('n4+.75'),d=t-b,j=jolt(t,b,24,5);cam(1.03+.02*cl((t-T_('city'))/6),960+j,560,()=>{romeN();
 const n=Math.floor(cl((t-T_('n2+.4'))/2.0)*26);for(let i=0;i<n;i++){const x=60+(i*.618034%1)*1800,y=[600,745,900][i%3];at(x,y,.8+.2*(i%3),((i*13)%7-3)*.03,()=>{pr('soldc',190,110,95,55,1.6,()=>{sh('M-80,-34 L80,-38 L82,34 L-82,38Z','#fbf3dc',{b:7,e:10,w:4});TXT('SOLD',0,20,56,'#c4302b',K,0)},0,0)})}
 const r=t-T_('n3+.1');if(r>0){c.save();c.globalAlpha=.5*cl(r/.5);const g=c.createLinearGradient(0,240,0,640);g.addColorStop(0,'rgba(196,32,43,0)');g.addColorStop(1,'rgba(196,32,43,1)');c.fillStyle=g;c.fillRect(-60,240,2060,960);c.restore()}
 if(d>0){const u=out(cl(d/.25)),Q=[[960,-20],[900,160],[1010,300],[920,470],[1040,640],[930,820],[1000,1140]];for(const[w,q]of[[34,K],[19,'#fff6d2']]){c.lineWidth=w;c.strokeStyle=q;c.lineJoin='miter';c.beginPath();Q.forEach(([x,y],i)=>{if(i/6<=u)c[i?'lineTo':'moveTo'](x,y)});c.stroke();c.lineWidth=w*.6;c.beginPath();c.moveTo(1010,300);c.lineTo(1010+240*u,250);c.lineTo(1010+380*u,380);c.moveTo(1040,640);c.lineTo(1040-300*u,600);c.lineTo(1040-460*u,730);c.stroke()}}})});
}
