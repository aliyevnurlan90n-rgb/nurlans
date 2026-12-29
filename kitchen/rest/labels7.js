// labels for the two sides (rest of the film only)
{const pp7=(t,a,b)=>back(cl((t-a)/.2))*(1-ease(cl((t-b)/.18)));
const plate=(t,a,b,fl,txt,x,y,s=1,col='#2d3134')=>{if(t<a||t>b+.2)return;const u=pp7(t,a,b);if(u<=.01)return;at4(x,y,u*s,0,()=>{c.font='700 58px Talk';const tw=c.measureText(txt).width,w=tw+fl.length*96+70;pr('pl7'+txt+col,w+60,150,w/2+30,75,1.5,()=>sh(`M${-w/2},-50 L${w/2-4},-53 L${w/2+3},50 L${-w/2-3},53Z`,col,{b:5,e:8,w:5}),0,0);
 fl.forEach((q,i)=>{c.save();c.translate(-w/2+30+i*96,-27);c.scale(.84,.84);pr('f7'+q,120,84,8,10,2.4,FL7[q]||FLG5[q],0,0);c.restore()});TXT(txt,-w/2+30+fl.length*96+tw/2+6,20,58)})};
window.plate7=plate;const S='#8a6a12',N='#a3322a',B='#2f4a78';
const w=(id,q)=>W8(id,q);
const L7=[
 // generals who turned on Diem
 [()=>w('c11','By November')+.1,()=>w('c11','And America')-.05,t=>[['s'],'SOUTH VIETNAM\'S OWN GENERALS',960,120,1.05,S]],
 // Tet
 [()=>w('i5','The North')-.05,()=>w('i5','A small')-.1,t=>[['n','vc'],'THE NORTH + VIET CONG ATTACK',1290,980,.95,N]],
 [()=>w('i5','A small')+.1,()=>w('i5','And here')-.15,t=>[['vc'],'VIET CONG',1040,1010,.8,N]],
 // the South alone in Laos, then the North attacks
 [()=>w('j12','the South went'),()=>w('j12','It went'),t=>[['s'],'SOUTH VIETNAM ATTACKS',1330,960,1.05,S]],
 [()=>M.j12b+.1,()=>w('j12b','The South held')-.1,t=>[['n'],'THE NORTH ATTACKS',960,150,1.15,N]],
 [()=>w('j12b','The South held'),()=>w('j12b','Everyone')-.1,t=>[['s','us'],'SOUTH VIETNAM + AMERICAN PLANES',1140,120,.92,S]],
 // the last attack
 [()=>M.k1c+.2,()=>w('k1c','the South picked')-.1,t=>[['n'],'THE NORTH ATTACKS',960,130,1.1,N]],
 // who the soldiers are
 [()=>w('h1','The average')+.1,()=>M.h2-.2,t=>[['us'],'AMERICAN',480,110,1,B]],
 [()=>w('h1','The average')+.1,()=>M.h2-.2,t=>[['n'],'NORTH VIETNAMESE',1440,110,.9,N]],
 [()=>M.h2+.15,()=>w('h2','And from the')-.1,t=>[['s'],'SOUTH VIETNAM\'S ARMY',960,120,1.05,S]],
 [()=>w('h2','And from the')+.2,()=>M.h3-.2,t=>[['n'],'NORTH VIETNAM\'S ARMY',960,120,1.05,N]]];
frame=(f=>t=>{f(t);c=main;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;for(const[a,b,g]of L7){const A=a(),Z=b();if(t>=A&&t<Z+.2)plate(t,A,Z,...g(t))}})(frame);
window.L7=L7.map(([a,b,g])=>[+a().toFixed(2),+b().toFixed(2),g(0)[1]])}
