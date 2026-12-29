// who belongs to which side: small flag on every soldier's chest, and clear labels where the two sides are easy to mix up
{const FL={us:()=>{sh('M0,0 L96,-3 L98,60 L2,63Z','#f6f1e4',{b:2,e:3,w:5});for(let i=0;i<4;i++)ink(`M4,${8+i*16} L94,${5+i*16}`,7,'#c0463c');c.fillStyle='#3d5f94';c.fillRect(2,1,44,32);c.fillStyle='#fff';for(const[x,y]of[[12,9],[26,8],[38,10],[18,20],[32,21]])c.fillRect(x-2,y-2,5,5)},
 s:()=>{sh('M0,0 L96,-3 L98,60 L2,63Z','#f2c04a',{b:2,e:3,w:5});for(const y of[18,30,42])ink(`M3,${y} L96,${y-3}`,7,'#c8342c')},
 n:()=>{sh('M0,0 L96,-3 L98,60 L2,63Z','#d1473c',{b:2,e:3,w:5});STAR(49,31,20,1)}};
const side=(k,o)=>{const w=k==='man'?o.w:k;if(k==='general')return'us';if(w==='gi')return o.sk==='a'&&(o.br===21||o.h==='phones')?'s':'us';if(k==='man'&&o.mao&&o.col==='#75804f')return'n';return null};
for(const kind of['gi','man','general']){const D=KIND[kind];KIND[kind]=(x,y,k,o)=>{D(x,y,k,o);if(o.p==='h')return;const s=side(kind,o);if(!s)return;wrap(x,y,k,{...o,rot:0},()=>{c.save();c.translate(kind==='general'?-58:22,kind==='general'?112:118);c.rotate(-.05);c.scale(.40,.42);FL[s]();c.restore()})}}
window.FL7=FL;}
