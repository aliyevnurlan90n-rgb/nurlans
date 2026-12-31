// ================= opening A: a boy is born, and he takes the house =================
{
const S=(id,x,y,f,to,s=80,w=760)=>gone20(t0,id)||speak(t0,[id],x,y,f,to,s,.35,w);let t0=0;
const CH=[1090,920],SEAT=CH[1]-150;
const FL=[['flag',CH[0]+72,CH[1]-352,.95],['bed',560,770,1.0]];
const RED=[['map+.1',330,430-0,.0]];
const ff=(t,L)=>{let f=L[0][1];for(const[a,v]of L)if(t>=T_(a))f=v;return typeof f==='string'?{f}:f};
const knk=t=>{let s=0;for(const q of[0,.24,.48])s+=jolt(t,T_('knk')+q,7,16);return s};
const FAF=t=>ff(t,[[0,{f:'worry',g:'wring'}],['cry+.1',{f:'smile',g:'hands'}],['a2',{f:'smile',g:'cheer'}],['sit',{f:'smile',g:'hang'}],['flag+.1',{f:'huh',g:'chin'}],['a6',{f:'gog',g:'point'}],['bed',{f:'gog',g:'hang'}],['back',{f:'angry',g:'fist'}],['a9',{f:'gog',g:'hang'}],['knk+.2',{f:'side',g:'hang'}],['b2',{f:'huh',g:'hang'}],['b3',{f:'rage',g:'both'}],['b4',{f:'gog',g:'hang'}],['goat+.3',{f:'sad',g:'hang'}]]);
const NUF=t=>ff(t,[[0,{f:'angry',g:'cheer'}],['cry',{f:'laugh',g:'hang'}],['a2',{f:'laugh',g:'up'}],['a3',{f:'smile',g:'hang'}],['look',{f:'smile',g:'belly'}],['flag+.1',{f:'gog',g:'hang'}],['a5',{f:'worry',g:'chin'}],['a6',{f:'side',g:'hang'}],['back',{f:'worry',g:'wring'}],['a9',{f:'shock',g:'hang'}],['b1',{f:'gog',g:'both'}],['knk+.2',{f:'side',g:'hang'}],['door',{f:'gog',g:'mouth'}],['b4',{f:'flat',g:'hang'}]]);
const MOF=t=>ff(t,[[0,{f:'shock',g:'both'}],['cry',{f:'bliss',g:'hang'}],['a2',{f:'smile',g:'hang'}],['bed+.05',{f:'gog',g:'hang'}],['a7',{f:'worry',g:'hang'}],['back',{f:'worry',g:'hang'}],['a9',{f:'gog',g:'mouth'}],['door',{f:'huh',g:'hang'}],['b4',{f:'flat',g:'hang'}]]);
const BBF=t=>ff(t,[[0,{f:'shut'}],['look',{f:'flat',lk:-9}],['look+.5',{f:'flat',lk:8}],['look+.9',{f:'smug'}],['flag+.6',{f:'smile'}],['a4',{f:'flat'}],['a6',{f:'smug'}],['back',{f:'flat'}],['a9',{f:'angry'}],['a9+.5',{f:'flat'}],['door',{f:'smug'}],['b3',{f:'flat'}],['b4+.4',{f:'smug'}],['tok',{f:'smug'}],['turn+.5',{f:'flat',lk:-10}]]);
const IN=t=>t>=T_('sit');
// everything in the room. o.op = door open
const room=(t,o={})=>{t0=t;bedR(t);lampc(t,1500,800,1.05);lampc(t,560,640,.8);
 const op=t<T_('door')?0:ease(cl((t-T_('door'))/.22));
 if(op>0){c.save();c.beginPath();c.rect(1612,200,228,514);c.clip();c.fillStyle='#1d2450';c.fillRect(1600,190,260,540);sh('M1600,690 L1860,686 L1860,740 L1600,740Z','#8a80a0',{e:0,w:3});sh(el(1790,270,26,26),'#fdf3cf',{b:4,e:6,w:2.6});c.restore();rect(1612-30*op,200,mix(228,38,op),514,'#7e4f2e',{b:9,e:13,w:4})}
 if(!o.nob){at(70,900,1,0,()=>bedc(t));act('rom',220,930,{k:.98,cst:1,ns:1,...WHO.MO[1],...MOF(t)});at(70,900,1,0,()=>blkc())}
 for(const s of[CH])chairc(...s,1);
 flg(690,744,1,t,T_('bed'));if(t>T_('map')){flg(1330,206,.8);flg(1540,524,.8);flg(300,132,.8);flg(1726,176,.8);flg(664,76,.8)}
 cat_c(1330,884,.8,t);if(t>T_('map'))flg(1322,762,.62)};
const babyAt=(x,y,k,t,o={})=>who('BB',x,y,k,{ns:1,...BBF(t),...o});
const adults=t=>{const j=knk(t);const cry=T_('cry'),hol=t>cry&&t<T_('sit');
 say20(t,'NU',800,985+j,1.0,{...NUF(t),...(hol?{g:'hold'}:{})},['a1','a2','a5','b1']);
 if(hol){const u=ease(cl((t-T_('sit')+.45)/.45)),y=mix(850,850,u);babyAt(880,y+5*Math.sin(t*3),.62,t,{f:'shut'});if(t<T_('a2')){for(let i=0;i<5;i++){const a=-2.5+i*.45,r=84+16*Math.sin(t*20+i);ink(`M${880+Math.cos(a)*r},${770+Math.sin(a)*r} l${Math.cos(a)*30},${Math.sin(a)*30}`,7,'#fff')}}}
 if(IN(t)){const d=t-T_('sit'),b=d<.3?-90*(1-d/.3)*(1-d/.3):-14*Math.exp(-(d-.3)*7)*Math.abs(Math.sin((d-.3)*18)),fl=t<T_('flag');babyAt(CH[0],SEAT+b,.74,t);
  // he takes the flag out of the blanket, lifts it, and plants it
  const q=cl((t-T_('look')-.75)/.35);if(fl&&q>0){const y=mix(SEAT-60,SEAT-190,q);ink(`M${CH[0]+34},${SEAT-70} Q${CH[0]+70},${SEAT-90} ${CH[0]+72},${y+6}`,8);flg(CH[0]+72,y+20,.8)}flg(CH[0]+78,CH[1]-346,.85,t,T_('flag'))}
 const sitd=t>T_('floor')?ease(cl((t-T_('floor'))/.3)):0;say20(t,'FA',1370,985+j+sitd*46,1.02,{l:1,...FAF(t),sq:sitd*.12},['a3','a4','a6','a8','b3','b5']);if(t>T_('tok')-.01)flg(1362,985+46-352,.8,t,T_('tok'))};
const neigh=t=>{const d=t-T_('door');if(d<0)return;const u=out(cl(d/.45));c.save();c.beginPath();c.rect(1300,190,540,900);c.clip();who('NW',1800,810,.66,{l:1,f:'worry',g:'hang'});who('K1',1768,850,.42,{l:1,f:'worry'});c.restore();say20(t,'NE',1690+60*(1-u),868,.86,{l:1,f:t>T_('b3')?'gog':t>T_('b4')?'smile':'worry',g:'hang'},['b2','b4']);const X=1640+60*(1-u);ink(`M${X},700 L${X-30},470`,9,'#6a4326');const w=6*Math.sin(t*6);sh(`M${X-30},470 C${X-80},${456+w} ${X-120},${486-w} ${X-170},${474+w} L${X-158},${566+w} C${X-110},${580-w} ${X-70},${552+w} ${X-20},${566}Z`,'#fff',{b:7,e:10,s:'rgba(90,100,130,.35)',w:4});const g=t-T_('goat')+.1;if(g>0)goat_c(mix(2060,1770,out(cl(g/.35))),965,.86,t,{m:g>.4&&g<1.1,r:g>.4&&g<1.1?-.12:0})};
const CM=[[0,t=>[1.36+.05*cl(t/1.3),560+6*Math.sin(t*34)*Math.exp(-1.5*t),640]],['a2-.05',t=>[1.12+.03*cl((t-T_('a2'))/3),930,590]],['sit-.1',t=>[1.5,1130,690]],['look+.1',t=>[1.95+.1*cl((t-T_('look'))/2),1090,660]],['a4-.1',t=>[1.22,1090,610]],['a6-.05',t=>[1.75,1330,650]],['bed-.05',t=>[1.5,470,690]],['back',t=>[1.25,1180,620]],['a9-.35',t=>[2.2,1090,650]],['drop',t=>[1.12,1000,590]],['b1-.05',t=>[1.75,800,660]],['knk-.1',t=>[1.02,960,560]],['door+.05',t=>[1.45,1560,640]],['b3-.05',t=>[1.6,1330,650]],['b4-.35',t=>[1.45,1590,650]],['floor-.1',t=>[1.35,1330,700]],['turn-.25',t=>[1.55+.10*cl((t-T_('turn'))/1.7),950,600]]];
const HK=t=>{let m=CM[0];for(const q of CM)if(t>=T_(q[0])-.001)m=q;cam(...m[1](t),()=>{room(t);neigh(t);adults(t)});tok(t,T_('flag')+.05,1280,330,110);tok(t,T_('bed')+.05,1180,330,110);tok(t,T_('tok')+.05,700,260,110);
 S('a1',1010,190,[960,240],[1120,350],112,900);S('a2',960,150,[860,200],[800,330],100,1500);S('a3',1330,150,[1380,200],[1440,330],84);
 S('a4',1330,190,[1360,240],[1390,330],84,900);S('a5',620,150,[600,200],[600,330],76,900);S('a6',700,230,[830,260],[960,330],112,900);S('a7',1080,250,[930,270],[700,350],92,900);
 S('a8',560,190,[900,210],[1130,320],120,1000);S('a9',480,360,[620,380],[770,450],190);S('b1',1300,230,[1190,320],[1070,400],96,800);S('b2',560,240,[780,270],[1010,380],100,900);S('b3',960,170,[1000,215],[1010,290],136,1300);S('b4',560,240,[760,270],[960,370],110);S('b5',560,170,[760,300],[900,400],78,900)};
nar(0,'map',HK);nar('back','smile',HK);
// ---------- the house from above ----------
nar('map','back',t=>{const a=T_('map+.45'),d=t-T_('map');cam(1.02+.012*d,960,560,()=>{roomsC(t,a)});L9(t,'map+.05','THE HOUSE',960,70,84,'#ffe27a')});
// ---------- he looks at Rome, and smiles at us ----------
const lookR=(t,o={})=>{cam(1.0+.03*cl((t-T_('smile'))/4),960,540,()=>{romeN();const k=2.35;who('BB',960,1290,k,{ns:1,...o})})};
nar('smile','title',t=>{const d=t-T_('smile');lookR(t,{f:d<.55?'flat':'smug',lk:d<.55?-10:0,ht:d<.55?-.10:.04})});
nar('title','n1',t=>{lookR(Math.min(t,T_('title')+5),{f:'smug',ht:.04});c.fillStyle='rgba(12,10,34,.58)';c.fillRect(0,0,1920,1080);const p=a=>pop1(t,T_(a));at(960,190,p('title+.05'),0,()=>TXT('HISTORYLITE PRESENTS',0,0,54,'#ffe27a',K,.18));at(960,450,p('title+.3'),-.02,()=>TXT('JULIUS CAESAR',0,0,230,'#fff',K,.14));at(960,640,p('title+.8'),-.02,()=>TXT('THE MAN WHO BROKE ROME',0,0,122,'#ff5a4a',K,.16));for(const[x,q]of[[330,1.3],[1590,1.45]])flg(x-20,900,2,t,T_('title+'+q))});
nar('n1','city',t=>{const d=t-T_('n1');cam(1.32,1090,620,()=>{room(t);neigh(t);const u=cl((t-T_('n1+1.3'))/.3);say20(t,'NU',800,985,1.0,{f:'flat',g:'hang'});say20(t,'FA',1370,1031,1.02,{l:1,f:'sad',g:'hang',sq:.12});babyAt(CH[0],SEAT,.74,t,{f:u>=1?'angry':'smug'});flg(CH[0]+78,CH[1]-346,.85);flg(1362,679,.8)});tag9(t,'n1+.6','NOT TRUE',360,150,110,'#ffe27a');tag9(t,'n1+2.3','THE REST IS WORSE',1330,150,92,'#ff8a7a')});
// every roof gets a flag, then the picture of Rome cracks
const RF=[];seed=21;for(let i=0;i<34;i++)RF.push([60+((i*577)%1800),i%3===0?rr(520,600):i%3===1?rr(600,720):rr(760,860),.6+.35*(i%3),i]);
nar('city','end',t=>{const a=T_('n2+.5'),b=T_('n3+.85'),d=t-b,j=jolt(t,b,24,5);cam(1.03,960+j,560,()=>{romeN();for(const[x,y,k,i]of RF)flg(x,y,k,t,a+i*.045);if(d>0){const u=out(cl(d/.25)),P=[[960,-20],[900,160],[1010,300],[920,470],[1040,640],[930,820],[1000,1110]];for(const[w,q]of[[30,K],[17,'#fff6d2']]){c.lineWidth=w;c.strokeStyle=q;c.lineJoin='miter';c.beginPath();P.forEach(([x,y],i)=>{if(i/6<=u)c[i?'lineTo':'moveTo'](x,y)});c.stroke();c.lineWidth=w*.6;c.beginPath();c.moveTo(1010,300);c.lineTo(1010+240*u,250);c.lineTo(1010+380*u,380);c.moveTo(1040,640);c.lineTo(1040-300*u,600);c.lineTo(1040-460*u,730);c.stroke()}}})});
}
