// ================= the new opening: who gave Iran a bomb? =================
const sat0=(x,y,k,r)=>pr('sat',540,410,270,205,1.6,satP,x,y,k,r);
const CR0=[['O2',150,800,.8,0],['O3',395,775,.74,0],['O4',800,770,.72,1],['O1',1130,775,.74,0],['O3',1640,785,.76,1],['O1',1810,815,.84,1]];
const aw=t=>ease(cl((t-T_('away'))/.8)),hopa=(t,s)=>{const d=t-T_('away')-s*.03;return d>0&&d<.8?-26*Math.abs(Math.sin(d*11.8)):0};
const room0=t=>{ops9(t);const u=aw(t),sh0=t>T_('shoes')-.1&&t<T_('h4'),h5=t>T_('h5')&&t<T_('away');CR0.forEach(([w,x,y,k,l],i)=>who(w,x<1420?x-u*(i*40+30):x+u*230,y+hopa(t,i),k,{l:u>.05&&t>T_('h6')-.3?(x<1420?0:1):l,still:1,g:u>.1?'hands':'hang',f:sh0?'shut':h5?'gog':u>.05?'side':t<T_('h1')?'gog':'flat',ht:sh0?.22:0}))};
const desk0=t=>{const j=jolt(t,T_('slam'),16,8);sh('M-120,905 L2040,900 L2040,1300 L-120,1300Z','#5a4030',{b:14,e:22,br:6,w:4});c.save();c.translate(700,962+j);c.transform(1,0,-.22,.45,0,0);c.rotate(-.05);if(t>T_('slam')-.03)sat0(0,0,.84,0);c.restore()};
const s0A=o=>({cast:{TR:['TR',560,1010,1.36,0,'angry'],AV:['AV',1080,1000,1.12,1,'flat'],G:['G',1430,1000,1.2,1,'flat']},order:['AV','G','TR'],bg:room0,front:t=>{const d=t-T_('away')-.8;if(d>0){for(let i=0;i<4;i++){const q=(d*.9+i/4)%1;at(1430+[-70,60,-40,84][i],610+q*170,.5*(1-q*.4),0,()=>drop9(-84,30))}}desk0(t)},wide:[1.08,960,570],keep:1,blur:0,...o});
scn(s0A({end:'y67',move:{TR:t=>{const d=t-T_('slam');return{y:1010+(d<0?-50*Math.sin(cl((d+.28)/.28)*3.14):0),r:d<0?-.1:.12*Math.exp(-d*7)}},AV:t=>({x:1080-aw(t)*260,y:1000+hopa(t,2)}),G:t=>({x:1430})},
 beats:[[0,(t,d)=>[1.5,700,690+jolt(t,T_('slam'),34)],{TR:{f:'rage',g:'slam'},AV:'gog',G:'gog'}],
 ['h1',(t,d)=>[1.5+.03*d,700,690],{TR:{f:'rage',g:'slam'},AV:'gog',G:'flat'}],
 ['h2','W',{AV:{f:'flat',g:'hands'},TR:'huh',G:'flat'}],
 ['h3','W',{TR:{f:'angry',g:'point'},AV:'flat',G:'side'}],
 ['shoes',(t,d)=>[1.08+.05*d,960,570],{TR:'huh',AV:{f:'shut',g:'wring'},G:{f:'side',g:'hip'}}],
 ['h4',hold(1.7,1080,680),{AV:{f:'worry',g:'wring'},G:{f:'side',g:'hip'}}],
 ['h5',(t,d)=>[2.9+.25*Math.min(d,.4),610+9*Math.sin(t*61),660+9*Math.sin(t*53)],{TR:{f:'rage',g:'fist'},AV:'dread'}],
 ['away','W',{G:[[0,'flat'],[.75,{f:'sweat',g:'hang'}]],TR:{f:'pout',g:'cross'},AV:{f:'side',g:'hands'}}],
 ['h6',hold(2.3,1440,680),{G:{f:'sweat',g:'wring'}}]]}));
// ---------- 1967 ----------
const LAND=.34;
const conf0=(t,a)=>{const d=t-T_(a);if(d<0)return;for(let i=0;i<70;i++){const x=(i*173)%1920,y=-80+d*(260+(i*37%200))+30*Math.sin(d*4+i);c.save();c.translate(x+30*Math.sin(d*3+i),y);c.rotate(d*5+i);c.fillStyle=['#d8473d','#ffd23f','#3f8fc4','#fff'][i%4];c.fillRect(-9,-5,18,10);c.restore()}};
const bump=(t,s=1)=>{const d=t-T_('drop')-LAND;return d>0&&d<.45?-90*s*Math.sin(d/.45*3.14):0};
scn({cast:{LJ:['LJ',470,1020,1.55,0,'smile'],SH:['SH',1500,1010,1.2,1,'flat'],G:['G',1790,900,.86,1,'smile',{young:1}]},order:['G','LJ','SH'],keep:1,blur:0,wide:[1.05,960,560],end:'old1',
 bg:t=>{teh9(t);const q=cl((t-T_('drop')+2.2)/2.2);if(q>0){c.fillStyle=`rgba(40,28,8,${.12+.3*q})`;c.fill(E(1010,925,60+300*q*q,14+58*q*q))}folk(t,7,700,1350,850,.5,{sd:3,f:t>T_('drop')-1.2?'gog':'smile'});},
 front:t=>{const d=t-T_('drop');if(d>0){const u=cl(d/LAND),y=mix(-600,948,u*u),b=d>LAND?Math.exp(-(d-LAND)*8)*Math.cos((d-LAND)*24)*.16:-.06;at(1010,y,1,0,()=>{c.scale(1.18*(1+b*.6),1.18*(1-b));pr('reac',560,380,280,360,1.6,reacP,0,0,1)});if(d>LAND&&d<LAND+.6)for(let i=0;i<14;i++){const q=(d-LAND)/.6,s=i%2?1:-1;c.globalAlpha=.6*(1-q);c.fillStyle='#efe0b8';c.fill(E(1010+s*(260+q*(120+i*18)),948-q*(20+i*5),24+q*40,16+q*24));c.globalAlpha=1}}conf0(t,'drop+.34');if(t<T_('drop'))tag9(t,'y67+.05','1967',220,130,130)},
 move:{SH:t=>({y:1010+bump(t)}),LJ:t=>({y:1020+bump(t,.4)}),G:t=>({y:900+bump(t,.8)})},
 beats:[['y67',(t,d)=>[1.05,960,560+jolt(t,T_('drop')+LAND,46,7)],{LJ:{f:'smile',g:'hip'},SH:[[0,'flat'],[3.4,{f:'huh',g:'chin'}]],G:'smile'}],
 ['h8',(t,d)=>[1.05,960,560+jolt(t,T_('drop')+LAND,46,7)],{LJ:{f:'beam',g:'cheer'},SH:[[0,'huh'],[.35,'gog']],G:'laugh'}],
 ['h9',hold(1.9,1480,680),{SH:{f:'bliss',g:'hands2'},LJ:{f:'beam',g:'hip'}}],
 ['h10',(t,d)=>[2.2+.25*Math.max(0,d-.7),520,560],{LJ:[[0,{f:'smug',g:'point'}],[.75,{f:'beam',g:'point'}]]}]]});
nar('old1','back',t=>full('#000'));
// ---------- the cake question ----------
scn(s0A({cast:{TR:['TR',560,1010,1.36,0,'huh'],AV:['AV',1200,1000,1.2,1,'flat']},order:['AV','TR'],bg:t=>{ops9(t);CR0.forEach(([w,x,y,k,l])=>who(w,x,y,k,{l,still:1,g:'hang',f:'flat'}));who('G',1640,960,1.0,{l:1,f:'side',g:'hip'})},end:'end',beats:[['back','W',{TR:'huh',AV:'flat'}],['h11','W',{TR:{f:'huh',g:'shrug'},AV:'flat'}],['h12','W',{AV:{f:'worry',g:'hands'}}],[T_('h12')+1.35,(t,d)=>[1.5+.4*ease(cl(d/2)),640,640],{TR:{f:'pout',g:'chin'}}],['h13',hold(2.4,590,640),{TR:{f:'pout',g:'chin'},AV:'dread'}]]}));
crd('h1+.7',2.0,'us','DONALD TRUMP','US President',1400,880,'#8c2f39');crd('y67+1.0',1.6,'us','LYNDON B. JOHNSON','US President, 1967',560,880,'#2d4a78');crd('y67+2.75',1.6,'ir','THE SHAH','king of Iran',1420,880,'#1f6a4a');
