// ================= Trump, older and easy to recognise: swept hair, tan, pale eyes, heavy jaw, pin on the jacket =================
let TRF=0;const TSK='#f2b685',THR='#efcf85';
// drawn on the head, under the eyes and mouth
const trUnder=(f,X,Y)=>{
 c.fillStyle=window.TRC||TSK;c.fill(new Path2D('M-74,44 C-74,92 -46,112 -6,116 C28,122 70,116 88,92 C98,76 99,56 95,34 L40,10Z'));
 ink('M-80,56 C-72,96 -46,112 -8,116 C28,122 70,116 88,92 C98,76 100,54 97,30',2.9);
 c.save();c.beginPath();c.ellipse(4,8,93,104,0,0,7);c.clip();
 for(const q of[-1,1])blur(5,()=>{c.fillStyle='rgba(255,236,214,.85)';c.fill(E(X+q*28,Y+2,25,19))});
 blur(7,()=>{c.fillStyle='rgba(214,104,62,.30)';c.fill(E(X-44,Y+34,22,15));c.fill(E(X+48,Y+30,14,13))});c.restore();
 const w='rgba(120,62,28,.55)';
 ink(`M${X-24},${Y-37} Q${X+4},${Y-43} ${X+34},${Y-38}`,2,w,{taper:1});
 if(f!=='rage'&&f!=='dread')for(const q of[-1,1])ink(`M${X+q*28-15},${Y+15} Q${X+q*28},${Y+23} ${X+q*28+15},${Y+14}`,2.2,w,{taper:1});
 ink(`M${X-28},${Y+26} Q${X-44},${Y+44} ${X-37},${Y+62}`,2.6,w,{taper:1});ink(`M${X+36},${Y+25} Q${X+50},${Y+40} ${X+44},${Y+58}`,2.6,w,{taper:1});
 ink(`M${X-26},${Y+80} Q${X+2},${Y+90} ${X+30},${Y+79}`,2.4,w,{taper:1});
 ink('M-62,72 Q-54,88 -40,96',2.2,w,{taper:1})};
const trNose=(X,Y)=>{ink(`M${X+3},${Y+4} C${X+12},${Y+12} ${X+17},${Y+18} ${X+13},${Y+23} Q${X+5},${Y+28} ${X-4},${Y+23}`,2.8,K,{taper:1})};
face=(f0=>(f,X,Y)=>{if(!TRF)return f0(f,X,Y);const q=X+LOOK,g=f==='flat'?'pout':f;trUnder(g,q,Y);f0(g,X,Y);if(!['rage','laugh','shock','gog'].includes(g))trNose(q,Y);
 if(!window.NF_.includes(g)&&!['huh','angry','grit','sad','worry'].includes(g))for(const s of[-1,1])ink(`M${q+s*28-19},${Y-(s<0?20:24)} Q${q+s*28},${Y-31} ${q+s*28+19},${Y-(s<0?24:20)}`,8,'#d9b061',{taper:1})})(face);
const trHair=()=>{const s='rgba(150,98,22,.42)';
 sh('M-58,8 C-74,2 -80,24 -72,42 C-66,56 -52,54 -48,42Z',TSK,{b:4,e:6,w:2.8,on:()=>ink('M-68,18 Q-74,32 -62,42',2,'rgba(120,62,28,.7)')});           // ear
 sh('M-40,-34 C-46,-14 -48,0 -54,10 C-66,-2 -80,6 -82,26 C-84,46 -88,58 -98,54 C-116,20 -118,-34 -92,-74 C-70,-98 -44,-80 -40,-34Z','#e9d5a4',{b:7,e:11,s,w:3,on:()=>{for(let i=0;i<6;i++)fold(`M${-46-i*4},${-52+i*7} C${-66-i*3},${-40+i*8} ${-84-i*2},${-20+i*9} ${-100+i},${2+i*9}`,1.8,.4)}}); // side, greyer, combed back
 sh('M-104,-34 C-112,-92 -66,-142 4,-144 C66,-146 118,-122 124,-82 C127,-60 116,-42 100,-38 C104,-52 94,-60 78,-56 C44,-48 8,-54 -22,-40 C-40,-32 -48,-22 -58,-14 C-76,-6 -98,-10 -104,-34Z',THR,{b:10,e:15,s,w:3.3,on:()=>{for(let i=0;i<9;i++)fold(`M${-98+i*7},${-30-i*3} C${-76+i*9},${-92-i*4} ${10+i*8},${-128+i*5} ${116-i*3},${-84+i*4}`,1.8,.42);c.globalAlpha*=.55;ink('M-54,-100 C-20,-128 40,-130 82,-110',9,'#fff3cc',{taper:1})}}); };
KIND.trump=(x,y,k,o={})=>{const q={...o,sk:TSK,hair:THR,col:'#22304d',tie:'#c9261f'};
 if(o.p!=='h'){suit(x,y,k,{...q,p:'b'});wrap(x,y,k,{...o,ns:1},()=>{sh('M-2,108 L20,108 L28,226 L10,252 L-9,226Z','#c9261f',{b:5,e:8,w:2.6,on:()=>ink('M4,120 L2,226',3,'rgba(255,255,255,.22)')});sh('M-44,118 L-24,116 L-23,129 L-43,131Z','#f6f2ea',{e:0,w:1.6,on:()=>{for(let i=0;i<3;i++)ink(`M-44,${120+i*4.4} l21,-1.5`,1.8,'#c4302b');c.fillStyle='#2d4a78';c.fillRect(-44,116,9,8)}})})}
 if(o.p!=='b'){TRF=1;try{suit(x,y,k,{...q,p:'h',ns:o.p!=='h'?1:o.ns})}finally{TRF=0}wrap(x,y,k,{...o,ns:1},()=>hdr(o,trHair))}};
