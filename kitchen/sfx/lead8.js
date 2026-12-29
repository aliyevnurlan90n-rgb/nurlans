// one clear card for every national leader: flag, name, and a gold tab when he is new in the job
{const C8={us:'#2d4a78',s:'#8a6a12',n:'#a3322a'};
const card=(t,a,b,fl,n,job,tab,x,y,s=1)=>{const u=back(cl((t-a)/.24))*(1-ease(cl((t-b)/.18)));if(u<=.01)return;at4(x,y,u*s,0,()=>{
 c.font='700 70px Talk';let w=c.measureText(n).width;c.font='700 44px Talk';w=Math.max(w,c.measureText(job).width);const W=w+290,k=fl+n+job+tab;
 pr('c8'+k,W+80,300,W/2+40,170,1.6,()=>{sh(`M${-W/2},-92 L${W/2-5},-96 L${W/2+4},92 L${-W/2-4},96Z`,C8[fl],{b:7,e:10,w:5.5});
  if(tab){sh(`M${-W/2+26},-150 L${-W/2+446},-154 L${-W/2+449},-84 L${-W/2+22},-80Z`,'#f2c04a',{b:4,e:6,w:5})}},0,0);
 c.save();c.translate(-W/2+34,-57);c.scale(1.72,1.8);pr('f8'+fl,120,84,8,10,3.6,FL7[fl],0,0);c.restore();
 const X=-W/2+232+w/2;TXT(n,X,8,70);TXT(job,X,66,44,'#ffe9a8');
 if(tab){c.save();c.font='700 46px Talk';c.textAlign='center';c.fillStyle='#3a2a12';c.fillText(tab,-W/2+236,-101);c.restore()}})};
const NP='NEW PRESIDENT',US='of the United States';
const L=window.PART8==='part2'?[
 [()=>M.h6+1.6,()=>M.am2-.1,()=>['n','HO CHI MINH','of Vietnam, 1945',NP,700,955,.92]],
 [()=>M.tr1+.05,()=>M.tr2+1.3,()=>['us','HARRY S. TRUMAN',US+', 1945',NP,560,975,.85]]]
:[
 [()=>M.a4-.1,()=>M.drawn-.15,()=>['us','DWIGHT D. EISENHOWER',US+', 1953',NP,960,950,.95]],
 [()=>M.b5+.3,()=>M.env-.1,()=>['s','NGO DINH DIEM','South Vietnam\'s leader','',1330,955,.85]],
 [()=>M.b6+.35,()=>M.b8-.1,()=>['s','NGO DINH DIEM','of South Vietnam, 1955',NP,560,950,.95]],
 [()=>M.c1+.3,()=>M.adv-.1,()=>['us','JOHN F. KENNEDY',US+', 1961',NP,960,950,1]],
 [()=>W8('c12','And the war')+.3,()=>M.s7e-.05,()=>['us','LYNDON B. JOHNSON',US+', 1963',NP,1250,950,.95]],
 [()=>M.sv1+.5,()=>M.car0-.2,()=>['s','SOUTH VIETNAM','a new leader... again','',960,950,.9]],
 [()=>M.d1+.3,()=>W8('d1','He had a')-.1,()=>['us','LYNDON B. JOHNSON','President of the United States','',1480,965,.85]],
 [()=>M.e6+.1,()=>M.e10-.1,()=>['us','JOHNSON','the president','',1440,985,.72]],
 [()=>M.j1+.15,()=>M.yrs-.1,()=>['us','RICHARD NIXON',US+', elected 1968',NP,960,955,1]],
 [()=>M.j9+.6,()=>M.j10z,()=>['us','NIXON','the president','',1500,985,.75]],
 [()=>M.j14+.1,()=>M.j15-.1,()=>['s','NGUYEN VAN THIEU','President of South Vietnam','',760,960,.88]],
 [()=>M.j15+.1,()=>M.j16-.1,()=>['us','NIXON','President of the United States','',1130,960,.88]]];
who5=(f=>(t,a,n,...r)=>/KENNEDY|JOHNSON|DIEM/.test(n)?0:f(t,a,n,...r))(who5);
frame=(f=>t=>{f(t);c=main;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;for(const[a,b,g]of L){const A=a(),Z=b();if(t>=A&&t<Z+.2)card(t,A,Z,...g())}})(frame);
window.L8=L.map(([a,b,g])=>[+a().toFixed(2),+b().toFixed(2),g()[1]])}
