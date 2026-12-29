// one template for everybody: round head (r=100), narrow block body, skin strip, thin arms, two dots
const SK={a:'#d6a077',b:'#fbe3d4',c:'#8a5b3e',d:'#eec6a4'};
const arm=d=>line(d,7.5,'#1c1a20');
function face(f='',o={}){// facing right; dots sit low and toward the front
 const X=o.X??40,Y=o.Y??30;
 if(f==='shock'){for(const q of[-24,24]){sh(E(X+q,Y-4,20,22),'#fff',{b:0,w:3});c.fillStyle=K;c.fill(E(X+q+3,Y-2,5))}sh(E(X+2,Y+42,10,14),'#6d1722',{b:0,w:3});return}
 if(f!=='laugh'){c.fillStyle=K;c.fill(E(X-23,Y,6));c.fill(E(X+23,Y-2,6))}
 if(f==='smile')line(`M${X-10},${Y+22} Q${X+3},${Y+38} ${X+17},${Y+20}`,3.2);
 if(f==='angry'){line(`M${X-40},${Y-22} L${X-12},${Y-11}`,6);line(`M${X+38},${Y-24} L${X+13},${Y-12}`,6);line(`M${X-10},${Y+34} Q${X+3},${Y+22} ${X+16},${Y+33}`,3.6)}
 if(f==='flat'){line(`M${X-37},${Y-14} L${X-10},${Y-14}`,5);line(`M${X+10},${Y-16} L${X+36},${Y-16}`,5);line(`M${X-10},${Y+29} L${X+15},${Y+28}`,3.6)}
 if(f==='laugh'){line(`M${X-32},${Y-7} L${X-16},${Y} L${X-32},${Y+7} M${X+32},${Y-9} L${X+16},${Y-2} L${X+32},${Y+5}`,4.5);const m=P(`M${X-16},${Y+20} L${X+22},${Y+16} Q${X+22},${Y+50} ${X+2},${Y+50} Q${X-14},${Y+48} ${X-16},${Y+20}Z`);sh(m,'#8d1230',{b:0,w:3.2,in:()=>{c.fillStyle='#f05aa8';c.fill(E(X+4,Y+47,14,11))}})}}
const head=sk=>sh(E(0,0,100,99),sk,{e:10,b:8,s:'rgba(120,55,25,.26)'});
const strip=sk=>sh('M-68,252 L66,252 C69,268 68,282 68,291 Q0,297 -70,291 C-70,280 -70,268 -68,252Z',sk,{b:5,e:7,s:'rgba(120,55,25,.3)'});
const coat=(col,o)=>sh('M-52,72 C-66,82 -68,110 -70,150 C-72,196 -76,232 -78,262 Q0,274 76,260 C73,226 70,190 68,150 C67,110 64,82 50,72Z',col,o);
function wrap(x,y,k,o,f){c.save();c.translate(x,y);if(!o.ns)blur(5,()=>{c.fillStyle='rgba(30,40,10,.20)';c.beginPath();c.ellipse(-26*k,-1*k,112*k,11*k,0,0,7);c.fill()});c.rotate(o.rot||0);c.scale(k*(o.l?-1:1),k);c.translate(0,-292);const s=SC;SC*=k;f();SC=s;c.restore()}
function farmer(x,y,k,o={}){wrap(x,y,k,o,()=>{strip(SK.a);sh('M-74,236 L72,236 L72,272 Q0,281 -76,273Z','#35302f',{b:6,e:8});
 coat('#8a5a3c',{hl:[[-30,150,14,50]],in:()=>{c.fillStyle=SK.a;c.fill(P('M-6,60 L22,122 L48,60Z'))}});line('M-8,72 L22,122 L48,72');line('M22,122 C25,170 25,220 25,267');for(const b of[150,186,222]){c.fillStyle='#ead9b0';c.fill(E(34,b,4.6));line(E(34,b,4.6),2)}
 const b=o.b||0;arm('M-46,112 C-76,150 -50,190 -4,178');
 sh('M0,152 C14,126 56,124 72,152Z','#fffef6',{b:4,e:6});sh('M-10,152 L82,152 C80,186 64,200 56,202 L16,202 C6,200 -8,186 -10,152Z','#e9f0f3',{b:7,e:8,in:()=>{c.fillStyle='#3f74b8';c.fillRect(-14,164,100,8)}});
 if(o.up){line('M108,92 L46,64',4,'#a03a28');line('M108,99 L46,73',4,'#a03a28');arm('M62,118 C92,126 108,112 108,95')}else{line('M104,140 L38,122',4,'#a03a28');line('M104,147 L36,131',4,'#a03a28');arm('M62,112 C88,112 104,126 105,143')}
 c.save();c.rotate(o.t||0);head(SK.a);inside(E(0,0,98,97),()=>{sh('M-110,-60 L-40,-60 C-46,-24 -58,2 -64,26 C-74,36 -90,34 -100,24Z','#27211f',{b:4,e:6,w:3})});face(o.f,{X:34,Y:38});
 sh('M-162,-14 C-96,-58 -34,-124 -8,-176 Q0,-188 9,-176 C36,-124 100,-60 164,-20 Q84,8 0,8 Q-88,8 -162,-14Z','#d9b872',{b:15,e:20,s:'rgba(95,60,10,.42)',hl:[[-44,-70,13,52,.72]],in:()=>{for(const X of[-112,-56,0,56,112])line(`M0,-180 Q${X*.42},-90 ${X},14`,1.5,'rgba(95,62,18,.5)');for(const q of[.45,.75])line(`M${-162*q},${-180+166*q} Q0,${-180+196*q} ${164*q},${-180+162*q}`,1.5,'rgba(95,62,18,.5)')}});c.restore()})}
function general(x,y,k,o={}){wrap(x,y,k,o,()=>{strip('#2b2523');sh('M-74,236 L72,236 L72,274 Q0,283 -76,275Z','#74764f',{b:6,e:8});
 coat('#646b45',{hl:[[-34,140,14,44]],in:()=>{c.fillStyle='#e0d6ad';c.fill(P('M-10,60 L22,142 L54,60Z'));c.fillStyle='#25211f';c.fill(P('M15,60 L31,60 L33,126 L23,142 L14,126Z'))}});line('M-12,72 L22,144 L54,74');line('M22,144 L24,267');sh('M-74,196 Q0,208 71,195 L73,216 Q0,229 -76,217Z','#3a2b22',{b:4,e:5,w:3});sh('M10,200 L38,199 L39,224 L10,226Z','#cfa642',{b:4,e:5,w:3});
 [['#b23a31','#3a5f9c','#d9b443'],['#3f7d4c','#efe7d2','#b23a31']].forEach((r,j)=>r.forEach((q,i)=>{c.fillStyle=q;c.fillRect(-56+i*15,122+j*12,15,12);line(`M${-56+i*15},${122+j*12} h15 v12 h-15Z`,1.8)}));
 arm(o.wave?'M62,112 C104,108 126,72 122,28':'M62,112 C86,140 88,170 74,192');arm('M-52,112 C-74,144 -74,176 -58,204');
 c.save();c.rotate(o.t||0);head(SK.b);inside(E(0,0,98,97),()=>sh('M-110,-60 L-44,-60 C-48,-26 -60,0 -66,20 C-76,28 -92,26 -102,16Z','#b9b3aa',{b:4,e:6,w:3}));face(o.f,{X:38,Y:30});
 if(o.cig!==0){sh('M58,56 L94,51 L96,62 L60,67Z','#7c4d2c',{b:3,e:4,w:3});c.fillStyle='#e8642c';c.fill(E(96,56.5,3.6,5.6))}
 sh('M-98,-34 C-128,-74 -116,-110 -86,-120 C-30,-140 60,-140 104,-116 C128,-100 124,-70 102,-38Z','#646b45',{b:15,e:19,hl:[[-30,-104,40,9,-.1]]});sh('M-100,-52 Q0,-34 105,-56 L102,-24 Q0,-4 -98,-20Z','#4a5034',{b:6,e:7});
 sh('M4,-18 C46,-14 80,-18 102,-28 C132,-18 138,2 118,4 C78,4 34,0 4,-18Z','#1d1a19',{b:0});c.fillStyle='#cfa642';const s=new Path2D();for(let i=0;i<10;i++){const a=i*.6283-1.571,q=i%2?7:17;s[i?'lineTo':'moveTo'](34+Math.cos(a)*q,-84+Math.sin(a)*q)}s.closePath();c.fill(s);line(s,3);c.restore()})}
function gi(x,y,k,o={}){wrap(x,y,k,o,()=>{strip('#2b2523');sh('M-74,236 L72,236 L72,274 Q0,283 -76,275Z','#6f7350',{b:6,e:8});coat('#7b8058',{hl:[[-34,140,14,44]]});line('M18,76 L20,267');for(const q of[-50,32])line(`M${q},128 h28 v26 h-28Z M${q},137 h28`,2.4);sh('M-74,196 Q0,208 71,195 L73,212 Q0,225 -76,213Z','#4a4a30',{b:4,e:5,w:3});
 if(o.gun!==0){c.save();c.translate(16,172);c.rotate(-.62);sh('M-84,-9 L-26,-9 L-22,6 L-52,10 L-84,22Z','#2a2827',{b:0,w:3});sh('M-30,-10 L64,-10 L64,5 L-30,7Z','#3a3836',{b:0,w:3});sh('M-4,6 L10,6 L4,34 L-10,31Z','#2a2827',{b:0,w:3});line('M64,-3 L112,-3',6,'#2a2827');c.restore()}arm('M60,112 C88,134 74,156 46,152');arm('M-50,112 C-66,150 -40,186 -8,186');
 c.save();c.rotate(o.t||0);head(SK[o.sk||'d']);face(o.f,{X:38,Y:36});line('M-86,-10 C-84,50 -40,96 14,99',3.4,'#3c3d28');sh('M-116,2 C-112,-88 -62,-126 2,-126 C68,-126 112,-88 114,-6 Q0,-28 -116,2Z','#6a7048',{b:15,e:20,hl:[[-30,-88,30,18,-.4]]});c.restore()})}
