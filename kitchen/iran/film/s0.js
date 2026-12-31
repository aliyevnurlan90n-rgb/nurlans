// ================= the new opening: who gave Iran a bomb? =================
const sat0=(x,y,k,r)=>pr('sat',540,410,270,205,1.6,satP,x,y,k,r);
const CR0=[['O2',150,800,.8,0],['O3',395,775,.74,0],['O4',800,770,.72,1],['O1',1130,775,.74,0],['O3',1640,785,.76,1],['O1',1810,815,.84,1]];
const aw=t=>ease(cl((t-T_('away'))/.8)),hopa=(t,s)=>{const d=t-T_('away')-s*.03;return d>0&&d<.8?-26*Math.abs(Math.sin(d*11.8)):0};
const room0=t=>{ops9(t);const u=aw(t),sh0=t>T_('shoes')-.1&&t<T_('h2')-.1,h5=t>T_('h3')&&t<T_('away');CR0.forEach(([w,x,y,k,l],i)=>who(w,x<1420?x-u*(i*40+30):x+u*230,y+hopa(t,i),k,{l:u>.05&&t>T_('away')?(x<1420?0:1):l,still:1,g:u>.1?'hands':'hang',f:sh0?'shut':h5?'gog':u>.05?'side':t<T_('h1')?'gog':'flat',ht:sh0?.22:0}))};
const desk0=t=>{const j=jolt(t,T_('slam'),16,8);sh('M-120,905 L2040,900 L2040,1300 L-120,1300Z','#5a4030',{b:14,e:22,br:6,w:4});c.save();c.translate(700,962+j);c.transform(1,0,-.22,.45,0,0);c.rotate(-.05);if(t>T_('slam')-.03)sat0(0,0,.84,0);c.restore()};
const s0A=o=>({cast:{TR:['TR',560,1010,1.36,0,'angry'],AV:['AV',1080,1000,1.12,1,'flat'],G:['G',1430,1000,1.2,1,'flat']},order:['AV','G','TR'],bg:room0,front:t=>{const d=t-T_('away')-.8;if(d>0){for(let i=0;i<4;i++){const q=(d*.9+i/4)%1;at(1430+[-70,60,-40,84][i],610+q*170,.5*(1-q*.4),0,()=>drop9(-84,30))}}desk0(t)},wide:[1.08,960,570],keep:1,blur:0,...o});
scn(s0A({end:'fly',move:{TR:t=>{const d=t-T_('slam');return{y:1010+(d<0?-50*Math.sin(cl((d+.28)/.28)*3.14):0),r:d<0?-.1:.12*Math.exp(-d*7)}},AV:t=>({x:1080-aw(t)*150,y:1000+hopa(t,2)}),G:t=>({x:1430})},
 beats:[[0,(t,d)=>[1.5,700,690+jolt(t,T_('slam'),34)],{TR:{f:'rage',g:'slam'},AV:'gog',G:'gog'}],
 ['h1',(t,d)=>[1.5+.03*d,700,690],{TR:{f:'rage',g:'slam'},AV:'gog',G:'flat'}],
 ['shoes',(t,d)=>[1.08+.05*d,960,570],{TR:'angry',AV:{f:'shut',g:'wring'},G:{f:'side',g:'hip'}}],
 ['h2',hold(1.7,1080,680),{AV:{f:'worry',g:'wring'},G:{f:'side',g:'hip'}}],
 ['h3',(t,d)=>[2.6+.25*Math.min(d,.4),610+9*Math.sin(t*61),660+9*Math.sin(t*53)],{TR:{f:'rage',g:'fist'},AV:'dread'}],
 ['away','W',{G:[[0,'flat'],[.75,{f:'sweat',g:'hang'}]],TR:{f:'side',g:'cross'},AV:{f:'side',g:'hands'}}],
 ['h4',hold(2.3,1440,680),{G:{f:'sweat',g:'wring'}}]]}));
// ---------- the present flies: America -> Iran ----------
const M0=mp9('mp0',-30,34,9.5);
nar('fly','y67',t=>{const u=ease(cl((t-T_('fly+.75'))/2.3)),A=[-97,39],B=[53.5,32.5],X=v=>mix(M0.X(A[0]),M0.X(B[0]),v),Y=v=>mix(M0.Y(A[1]),M0.Y(B[1]),v)-300*Math.sin(v*3.14),z=1.04+.55*ease(cl((t-T_('fly+2.7'))/.7));
 cam(z,mix(960,1620,cl((z-1.04)/.55)),mix(540,520,cl((z-1.04)/.55)),()=>{map9(M0);one9(M0,'United States of America',C9.us);one9(M0,'Iran',C9.ir);L9(t,'fly+.1','AMERICA',M0.X(-99),M0.Y(39)+140,72);L9(t,'fly+.3','IRAN',M0.X(54),M0.Y(32.5)+112,72);
 c.lineCap='round';for(let i=0;i<34;i++){const v=i/34;if(v<u-.03){c.fillStyle=K;c.fill(E(X(v),Y(v),9,9));c.fillStyle='#fff';c.fill(E(X(v),Y(v),6,6))}}
 const p=pop1(t,T_('fly+.35'));if(p>0){const w=u>0&&u<1?.10*Math.sin(t*16):0;c.save();c.translate(X(u)+7,Y(u)+92);c.globalAlpha=.25;c.fillStyle='#000';c.fill(E(0,0,80,18));c.restore();at(X(u),Y(u)+66,p*(u>=1?1+.12*Math.exp(-(t-T_('fly+3.05'))*6)*Math.sin((t-T_('fly+3.05'))*20):1),w,()=>{c.scale(.42,.42);pr('reac',560,380,280,360,1.6,reacP,0,0,1)})}});tag9(t,'fly+.1','1967',830,800,140)});
// ---------- 1967 ----------
const LAND=.34;
const conf0=(t,a)=>{const d=t-T_(a);if(d<0)return;for(let i=0;i<70;i++){const x=(i*173)%1920,y=-80+d*(260+(i*37%200))+30*Math.sin(d*4+i);c.save();c.translate(x+30*Math.sin(d*3+i),y);c.rotate(d*5+i);c.fillStyle=['#d8473d','#ffd23f','#3f8fc4','#fff'][i%4];c.fillRect(-9,-5,18,10);c.restore()}};
const bump=(t,s=1)=>{const d=t-T_('drop')-LAND;return d>0&&d<.45?-90*s*Math.sin(d/.45*3.14):0};
scn({cast:{LJ:['LJ',470,1020,1.55,0,'smile'],SH:['SH',1500,1010,1.2,1,'flat'],G:['G',1790,900,.86,1,'smile',{young:1}]},order:['G','LJ','SH'],keep:1,blur:0,wide:[1.05,960,560],end:'old1',
 bg:t=>{teh9(t);const q=cl((t-T_('drop')+.85)/.85);if(q>0){c.fillStyle=`rgba(40,28,8,${.12+.3*q})`;c.fill(E(1010,925,60+300*q*q,14+58*q*q))}folk(t,7,700,1350,850,.5,{sd:3,f:t>T_('drop')-.6?'gog':'smile'});},
 front:t=>{const d=t-T_('drop');if(d>0){const u=cl(d/LAND),y=mix(-600,948,u*u),b=d>LAND?Math.exp(-(d-LAND)*8)*Math.cos((d-LAND)*24)*.16:-.06;at(1010,y,1,0,()=>{c.scale(1.18*(1+b*.6),1.18*(1-b));pr('reac',560,380,280,360,1.6,reacP,0,0,1)});if(d>LAND&&d<LAND+.6)for(let i=0;i<14;i++){const q=(d-LAND)/.6,s=i%2?1:-1;c.globalAlpha=.6*(1-q);c.fillStyle='#efe0b8';c.fill(E(1010+s*(260+q*(120+i*18)),948-q*(20+i*5),24+q*40,16+q*24));c.globalAlpha=1}}conf0(t,'drop+.34');},
 move:{SH:t=>({y:1010+bump(t)}),LJ:t=>({y:1020+bump(t,.4)}),G:t=>({y:900+bump(t,.8)})},
 beats:[['y67',(t,d)=>[1.05,960,560+jolt(t,T_('drop')+LAND,46,7)],{LJ:{f:'smile',g:'hip'},SH:[[0,'flat'],[.35,{f:'huh',g:'chin'}]],G:'smile'}],
 ['h6',(t,d)=>[1.05,960,560+jolt(t,T_('drop')+LAND,46,7)],{LJ:{f:'beam',g:'cheer'},SH:[[0,'huh'],[.35,'gog']],G:'laugh'}],
 ['h7',hold(1.9,1480,680),{SH:{f:'worry',g:'point'},LJ:{f:'beam',g:'hip'}}],
 ['h8',(t,d)=>[2.0+.25*Math.min(1,d),560,580],{LJ:{f:'beam',g:'point'}}]]});
nar('old1','back',t=>full('#000'));
// ---------- the cake question ----------
scn(s0A({cast:{TR:['TR',560,1010,1.36,0,'huh'],AV:['AV',1200,1000,1.2,1,'flat']},order:['AV','TR'],bg:t=>{ops9(t);CR0.forEach(([w,x,y,k,l])=>who(w,x,y,k,{l,still:1,g:'hang',f:'flat'}));who('G',1640,960,1.0,{l:1,f:t>T_('h10')-.1?'sweat':'side',g:'hip',tk:0})},end:'hide',beats:[['back',(t,d)=>[1.7+.05*d,600,660],{TR:{f:'rage',g:'both'},AV:'gog'}],['h9',(t,d)=>[1.7+.05*d,600,660],{TR:{f:'rage',g:'both'},AV:'gog'}],['h10',hold(2.1,1640,640),{TR:'side',AV:'shut'}],[T_('h10')+1.35,(t,d)=>[1.5+.4*ease(cl(d/2)),640,640],{TR:{f:'flat',g:'chin'}}],['h11',hold(2.2,590,650),{TR:{f:'flat',g:'chin'},AV:'dread'}]]}));
// ---------- meanwhile in Tehran: somebody has it ----------
nar('hide','end',t=>{const d=t-T_('hide');cam(1.5+.05*d,1010,590,()=>{shop(t,{u:.985,nc:1,port:'turb'});who('CS',1010,960,1.24,{f:d<.5?'side':d<1.0?'flat':d<1.6?'lid':'shut',lk:d<.5?9:d<1.0?-26:0,g:'none'});const v=ease(cl((d-.95)/.7));if(d<1.7)recp(1190,mix(690,900,v),.62,.06-.2*v,'','');counter(t,{})});tag9(t,'hide+.05','MEANWHILE, IN TEHRAN',960,120,70)});
crd('h1+.7',1.9,'us','DONALD TRUMP','US President',1400,880,'#8c2f39');crd('y67+.1',1.5,'us','LYNDON B. JOHNSON','US President, 1967',560,880,'#2d4a78');crd('h7+.05',1.1,'ir','THE SHAH','king of Iran',1420,880,'#1f6a4a');
