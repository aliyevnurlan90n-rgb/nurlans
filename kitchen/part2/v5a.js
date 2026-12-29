// ================= version 5: shared by all three parts. scenes added here win over the older ones =================
var put5=(a,b,f,bl)=>S.unshift([a,b,f,bl??.18]);
var pp=(t,a,d=.2)=>back(cl((t-a)/d)),W5=(id,q)=>wt(id,q)-.06;
// flags on poles: v = whole Vietnam/farmers, s = South, n = North, vc, cn, us, fr, su, nv (after 1976 same as n)
var FLG5={n:()=>{sh('M0,0 L96,-3 L98,60 L2,63Z','#d1473c',{b:4,e:6,w:3.4});STAR(49,31,18,1)},s:()=>{sh('M0,0 L96,-3 L98,60 L2,63Z','#f2c04a',{b:4,e:6,w:3.4});for(const y of[18,30,42])ink(`M3,${y} L96,${y-3}`,6,'#c8342c')},
 vc:()=>{sh('M0,0 L96,-3 L98,60 L2,63Z','#4a86c5',{b:3,e:5,w:3.4});c.fillStyle='#d1473c';c.fillRect(3,1,92,29);STAR(49,31,18,1)},cn:()=>{sh('M0,0 L96,-3 L98,60 L2,63Z','#93434b',{b:4,e:6,w:3.4});STAR(24,24,15,1);for(const[x,y]of[[48,12],[58,24],[58,38],[48,50]])STAR(x,y,5,1)},
 su:()=>{sh('M0,0 L96,-3 L98,60 L2,63Z','#b5342e',{b:4,e:6,w:3.4});STAR(26,24,15,1)},
 us:()=>{sh('M0,0 L96,-3 L98,60 L2,63Z','#f6f1e4',{b:3,e:5,w:3.4});for(let i=0;i<4;i++)ink(`M4,${8+i*16} L94,${5+i*16}`,7,'#c0463c');c.fillStyle='#3d5f94';c.fillRect(2,1,42,32)},
 fr:()=>{sh('M0,0 L96,-3 L98,60 L2,63Z','#f6f1e4',{b:3,e:5,w:3.4});c.fillStyle='#4a62a0';c.fillRect(2,0,30,61);c.fillStyle='#c0463c';c.fillRect(65,-1,31,61)},
 kr:()=>{sh('M0,0 L96,-3 L98,60 L2,63Z','#f3efe4',{b:3,e:5,w:3.4})},han:()=>{sh('M0,0 L96,-3 L84,30 L98,60 L2,63Z','#7d3038',{b:4,e:6,w:3.4});sh(el(40,30,17,17),'#e0ae45',{b:3,e:5,w:3})}};
var flag5=(t,q,x,y,k=1,h=130)=>{c.save();c.translate(x,y);c.scale(k,k);ink(`M0,0 L0,${-h}`,8);ink(`M0,0 L0,${-h}`,4,'#8a5b30');c.translate(3,-h);c.transform(1,.045*Math.sin(t*3.2+x),0,1+.03*Math.sin(t*4+x),0,0);pr('fl5'+q,120,84,8,10,2.4,FLG5[q],0,0);c.restore()};
// a date card that is easy to read on a phone
var date5=(t,a,b,txt,x=960,y=150,s=1,col='#8c2f39')=>{const u=pp(t,a,.22)*(b?1-ease(cl((t-b)/.2)):1);if(u<=.01)return;at4(x,y,u*s,0,()=>{c.font='700 78px Talk';const w=c.measureText(txt).width+96;pr('d5'+txt+col,w+60,170,w/2+30,85,1.5,()=>sh(`M${-w/2},-62 L${w/2-5},-65 L${w/2+3},60 L${-w/2-4},64Z`,col,{b:5,e:8,w:5}),0,0);TXT(txt,0,27,78)})};
var note5=(t,a,txt,x,y,s=56,col='#fff',w=0)=>{const u=pp(t,a);if(u>0)at4(x,y,u,0,()=>txt.split('|').forEach((q,i)=>TXT(q,0,i*s*1.08,s,col)))};
// name + job, big, at the bottom
var who5=(t,a,n,job,x=960,y=940,col='#2d3134')=>{const u=out(cl((t-a)/.22));if(u<=0)return;c.save();c.translate(x,y+(1-u)*260);c.font='700 74px Talk';const w=Math.max(c.measureText(n).width,job?(c.font='700 48px Talk',c.measureText(job).width):0)+90;pr('w5'+n+job,w+60,230,w/2+30,115,1.4,()=>sh(`M${-w/2},-88 L${w/2-4},-92 L${w/2+3},${job?84:22} L${-w/2-3},${job?88:26}Z`,col,{b:6,e:9,w:4.8}),0,0);TXT(n,0,job?-14:-6,74);if(job)TXT(job,0,56,48,'#ffe2a0');c.restore()};
// moving dots = supplies, solid arrows = armies
var dotted=(P,u,col,t,w=11)=>{if(u<=0)return;const L=[];for(let i=0;i<P.length-1;i++)for(let j=0;j<14;j++)L.push([mix(P[i][0],P[i+1][0],j/14),mix(P[i][1],P[i+1][1],j/14)]);L.push(P[P.length-1]);let q=[[...L[0],0]],s=0;for(let i=1;i<L.length;i++){s+=Math.hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]);q.push([...L[i],s])}const at=d=>{let i=1;while(i<q.length-1&&q[i][2]<d)i++;const a=q[i-1],b=q[i],f=(d-a[2])/Math.max(.01,b[2]-a[2]);return[mix(a[0],b[0],f),mix(a[1],b[1],f)]},st=w*2.5,o=(t*46)%st;for(let d=o;d<s*u;d+=st){const[x,y]=at(d);c.fillStyle=K;c.fill(E(x,y,w*.72,w*.72));c.fillStyle=col;c.fill(E(x,y,w*.47,w*.47))}};
// a guerrilla on the map: small round badge with a star, clearly not a soldier in uniform
var vcb=(x,y,k=1)=>pr('vcb',60,60,30,30,3,()=>{sh(el(0,0,22,22),'#2f3a36',{b:3,e:5,w:4});STAR(0,0,12,1)},x,y,k);
// portrait in a round frame
var face5=(x,y,k,f,col)=>{c.save();c.translate(x,y);c.scale(k,k);c.fillStyle=K;c.fill(E(0,0,112,112));c.fillStyle=col;c.fill(E(0,0,104,104));c.save();c.clip(E(0,0,104,104));f();c.restore();c.lineWidth=5;c.strokeStyle=K;c.stroke(E(0,0,104,104));c.restore()};
var dark5=a=>{if(a>0){c.fillStyle=`rgba(16,14,20,${a})`;c.fillRect(-400,-400,2900,2100)}};
// small check of what is new and silent: used by the temporary film for captions
