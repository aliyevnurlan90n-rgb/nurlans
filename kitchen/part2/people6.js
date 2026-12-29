// ================= everybody is somebody: no two people in a crowd look the same =================
// act() counts how many of the same kind are already on screen and gives each one a look (VAR6). Leaders have a fixed look (NAM6).
{
let CM=null;const sh6=sh,ink6=ink;
sh=function(d,f,o){if(CM){const q=CM(f,d,o,0);if(q===null)return;f=q}return sh6(d,f,o)};
ink=function(d,w,col,o){if(CM&&col!==undefined){const q=CM(col,d,o,1);if(q===null)return;col=q}return ink6(d,w,col,o)};
// ---------- things that can be on a head. X = middle of the face ----------
const G='rgba(0,0,0,.4)';
const HR={
 part:H=>{sh6('M-98,26 C-118,-50 -84,-118 6,-118 C78,-118 112,-64 97,-18 C84,-44 62,-60 30,-70 C-6,-44 -44,-28 -58,14 C-70,34 -86,38 -98,26Z',H,{b:7,e:10,s:G,w:2.6,on:()=>{ink6('M30,-72 Q-20,-98 -70,-70',2,'rgba(255,255,255,.28)');ink6('M34,-76 Q70,-86 92,-46',1.8,'rgba(255,255,255,.22)')}})},
 slick:H=>{sh6('M-98,30 C-120,-44 -92,-108 -10,-114 C54,-118 92,-92 96,-54 C60,-70 10,-74 -24,-58 C-48,-42 -56,-10 -58,16 C-70,36 -86,40 -98,30Z',H,{b:7,e:10,s:G,w:2.6,on:()=>{for(let i=0;i<5;i++)ink6(`M${70-i*16},${-84+i*3} Q${-10-i*10},${-104+i*12} ${-72-i*2},${-50+i*16}`,1.8,'rgba(255,255,255,.22)')}})},
 recede:H=>{sh6('M-98,30 C-118,-40 -96,-98 -40,-110 C-10,-116 24,-112 40,-104 C10,-98 -20,-86 -36,-60 C-48,-38 -54,-8 -58,16 C-70,36 -86,40 -98,30Z',H,{b:7,e:10,s:G,w:2.6})},
 curly:H=>{for(let i=0;i<12;i++){const a=2.95+i*.245;sh6(el(Math.cos(a)*86,Math.sin(a)*86-4,25,23),H,{b:4,e:7,w:2.4})}for(let i=0;i<6;i++)c.fillStyle=H,c.fill(E(-70+i*27,-72-10*Math.sin(i*.6),24,20))},
 spiky:H=>{sh6('M-98,28 C-112,-10 -112,-50 -92,-78 L-104,-98 L-74,-96 L-70,-124 L-42,-108 L-26,-136 L-4,-114 L20,-136 L32,-110 L62,-122 L64,-94 L92,-92 L88,-64 L102,-42 L92,-22 C70,-46 30,-56 -16,-50 C-40,-34 -52,-10 -58,14 C-70,34 -86,38 -98,28Z',H,{b:7,e:10,s:G,w:2.6})},
 crop:H=>{sh6('M-97,22 C-110,-50 -76,-106 4,-106 C76,-106 106,-58 96,-26 C70,-58 30,-68 -14,-62 C-44,-50 -60,-26 -66,6 C-76,22 -88,30 -97,22Z',H,{b:6,e:9,s:G,w:2.4})},
 bangs:H=>{sh6('M-98,34 C-118,-50 -84,-120 4,-120 C80,-120 114,-62 98,-14 L78,-22 L58,-12 L36,-22 L14,-12 L-8,-20 L-30,-8 L-50,-14 C-56,4 -56,16 -60,26 C-72,42 -88,44 -98,34Z',H,{b:7,e:10,s:G,w:2.6})},
 bun:H=>{sh6(el(-30,-126,36,30),H,{b:5,e:8,s:G,w:2.6});sh6('M-98,34 C-118,-50 -82,-114 4,-114 C78,-114 112,-60 97,-18 C66,-58 22,-70 -20,-52 C-46,-34 -54,-4 -58,20 C-72,42 -88,44 -98,34Z',H,{b:7,e:10,s:G,w:2.6})},
 bob:H=>{sh6('M-104,74 C-126,-20 -100,-118 4,-118 C84,-118 118,-60 102,20 C98,34 92,38 86,36 C90,0 84,-34 60,-50 C28,-44 0,-52 -22,-62 C-44,-34 -50,0 -52,30 C-54,60 -62,82 -74,84 C-90,86 -100,84 -104,74Z',H,{b:7,e:10,s:G,w:2.6})},
 pony:H=>{sh6('M-88,-40 C-134,-60 -160,0 -140,70 C-136,96 -122,104 -118,84 C-116,40 -110,0 -84,-6Z',H,{b:6,e:9,s:G,w:2.6});HR.crop(H)},
 fringe:H=>{sh6('M-98,32 C-114,-6 -108,-30 -96,-44 C-78,-34 -62,-8 -60,20 C-72,38 -88,42 -98,32Z',H,{b:5,e:8,s:G,w:2.6});ink6('M92,-40 Q102,-16 97,6',7,H)},
 bald:()=>{}};
const HT={
 beret:C=>{sh6('M-98,-34 C-128,-56 -124,-104 -70,-122 C-10,-140 70,-130 104,-92 C124,-66 112,-44 96,-40 Q0,-26 -98,-34Z',C,{b:9,e:14,w:3.2,on:()=>ink6('M-96,-46 Q0,-30 98,-52',2.6)});sh6(el(48,-66,10,11),'#d9b45a',{b:2,e:3,w:2})},
 boonie:C=>{sh6('M-76,-44 C-82,-96 -56,-122 4,-122 C62,-122 88,-94 82,-46Z',C,{b:8,e:13,w:3.2});ink6('M-76,-58 Q4,-42 82,-60',5,'rgba(30,30,14,.6)');sh6('M-134,-34 C-96,-64 94,-68 140,-40 C120,-10 80,-26 4,-24 C-70,-20 -110,-6 -134,-34Z',C,{b:6,e:9,w:3})},
 cap:C=>{sh6('M-94,-40 C-98,-96 -56,-124 4,-124 C62,-124 98,-96 94,-44 Q0,-24 -94,-40Z',C,{b:8,e:13,w:3.2,on:()=>ink6('M4,-124 Q12,-80 6,-34',1.8)});sh6('M8,-34 C46,-28 82,-34 100,-46 C138,-40 150,-24 130,-18 C92,-14 42,-16 8,-34Z',C,{b:4,e:6,w:2.8})},
 scarf:C=>{sh6('M-102,40 C-126,-40 -92,-120 4,-122 C84,-122 116,-66 100,-22 C70,-44 20,-54 -24,-44 C-52,-24 -60,20 -64,66 C-78,86 -96,76 -102,40Z',C,{b:9,e:14,w:3,on:()=>{ink6('M-84,-60 Q-10,-104 84,-64',1.8);ink6('M-92,-20 Q-70,-54 -40,-62',1.8)}});sh6('M-86,66 L-116,104 L-92,112 L-70,84Z',C,{b:4,e:6,w:2.6})},
 band:C=>{sh6('M-101,-30 C-60,-54 60,-60 100,-42 L98,-20 C56,-38 -50,-34 -98,-6Z',C,{b:4,e:6,w:2.6});sh6('M-98,-26 L-134,-10 L-124,6 L-96,-8Z',C,{b:3,e:5,w:2.4})},
 bandage:()=>{sh6('M-103,-20 C-60,-62 60,-68 102,-46 L99,-16 C56,-36 -50,-34 -99,8Z','#f4efe2',{b:4,e:6,s:'rgba(110,100,80,.35)',w:2.6,on:()=>{ink6('M-98,-6 Q0,-46 100,-32',1.5,'rgba(60,50,40,.45)');ink6('M-60,-42 L-44,-16',1.5,'rgba(60,50,40,.45)')}})},
 news:C=>{sh6('M-104,-38 C-120,-84 -70,-128 4,-126 C76,-126 120,-88 106,-44 Q0,-20 -104,-38Z',C,{b:9,e:14,w:3.2,on:()=>{ink6('M2,-124 L4,-34',1.8);ink6('M-52,-114 Q-66,-70 -58,-34',1.8);ink6('M56,-116 Q70,-76 62,-38',1.8)}});sh6('M12,-34 C48,-28 80,-34 100,-44 C124,-36 128,-22 110,-18 C80,-16 40,-18 12,-34Z',C,{b:4,e:6,w:2.8});sh6(el(2,-126,8,6),C,{b:2,e:3,w:2})},
 fedora:C=>{sh6('M-72,-54 C-84,-104 -60,-134 -24,-128 Q4,-116 34,-130 C72,-136 88,-104 78,-56Z',C,{b:8,e:12,w:3.2});sh6('M-76,-74 Q4,-54 82,-76 L80,-54 Q0,-34 -74,-52Z','#2b2622',{b:3,e:5,w:2.4});sh6('M-130,-50 C-92,-70 96,-72 136,-54 C116,-28 -108,-24 -130,-50Z',C,{b:5,e:8,w:3})},
 flower:C=>{for(let i=0;i<5;i++)sh6(el(-70+13*Math.cos(i*1.257),-66+13*Math.sin(i*1.257),9,9),C,{b:2,e:3,w:1.8});sh6(el(-70,-66,6,6),'#e8c13a',{e:0,w:1.6})}};
const FT={
 mus:(X,H,u)=>{if(u)return;sh6(`M${X+3},50 C${X-14},44 ${X-28},56 ${X-32},66 C${X-14},60 ${X-6},62 ${X+3},56 C${X+14},62 ${X+26},60 ${X+38},62 C${X+32},50 ${X+20},42 ${X+3},50Z`,H,{b:3,e:4,w:2.2})},
 thin:(X,H,u)=>{if(!u)ink6(`M${X-16},55 Q${X+3},46 ${X+22},54`,4.6,H,{taper:1})},
 handle:(X,H,u)=>{if(u)return;ink6(`M${X+3},53 C${X-14},48 ${X-24},64 ${X-44},48`,8,H,{taper:1});ink6(`M${X+3},53 C${X+18},48 ${X+30},62 ${X+48},44`,8,H,{taper:1})},
 beard:(X,H)=>{sh6('M-60,30 C-62,84 -26,122 26,120 C72,118 102,76 97,22 C92,44 86,62 74,72 C60,86 48,88 38,87 C10,88 -36,74 -60,30Z',H,{b:6,e:9,s:G,w:2.6})},
 goat:(X,H)=>{sh6(`M${X-14},88 C${X-12},106 ${X-4},126 ${X+4},128 C${X+12},122 ${X+18},104 ${X+18},86 C${X+8},92 ${X-6},93 ${X-14},88Z`,H,{b:3,e:4,s:G,w:2.2})},
 long:(X,H)=>{sh6(`M-40,60 C-40,120 -8,190 24,204 C54,186 86,120 92,50 C76,76 60,86 ${X},88 C10,90 -24,84 -40,60Z`,H,{b:7,e:11,s:'rgba(80,75,70,.45)',w:2.6,on:()=>{for(let i=0;i<4;i++)ink6(`M${-4+i*18},104 Q${2+i*13},140 ${10+i*8},180`,1.6,'rgba(50,45,40,.4)')}})},
 stub:()=>{blur(5,()=>{c.fillStyle='rgba(50,36,30,.24)';c.fill(new Path2D('M-50,46 C-44,84 -12,96 26,96 C64,94 88,68 94,34 C78,54 60,48 40,52 C10,52 -20,40 -50,46Z'))})},
 gl:(X,H)=>{for(const q of[-25,24]){c.fillStyle='rgba(225,240,245,.32)';c.fill(E(X+q,34,22,21));ink6(el(X+q,34,22,21),3.6)}ink6(`M${X-4},33 Q${X},28 ${X+3},33`,3.2);ink6(`M${X-46},32 L-72,24`,3)},
 sq:X=>{for(const q of[-26,25]){const d=`M${X+q-22},18 L${X+q+21},17 L${X+q+20},50 L${X+q-20},51Z`;c.fillStyle='rgba(225,240,245,.30)';c.fill(new Path2D(d));ink6(d,4.4,'#2b1d14')}ink6(`M${X-5},30 L${X+4},30`,4);ink6(`M${X-48},28 L-74,20`,3.4)},
 sun:(X,H,u)=>{if(u)return;for(const q of[-26,25])sh6(`M${X+q-23},20 C${X+q-8},15 ${X+q+10},15 ${X+q+22},20 C${X+q+22},42 ${X+q+10},52 ${X+q},52 C${X+q-14},52 ${X+q-23},40 ${X+q-23},20Z`,'#23222a',{e:0,w:2.4});ink6(`M${X-5},24 L${X+4},24`,3.4);ink6(`M${X-48},24 L-74,16`,3)},
 brow:(X,H,u,f)=>{if(!['','smile','smug','bliss',undefined].includes(f))return;ink6(`M${X-44},${10} Q${X-27},${-3} ${X-10},${7}`,8,H,{taper:1});ink6(`M${X+10},${6} Q${X+26},${-5} ${X+42},${9}`,8,H,{taper:1})},
 bags:X=>{ink6(`M${X-36},48 Q${X-25},55 ${X-14},48`,1.7,'rgba(70,35,25,.6)');ink6(`M${X+13},47 Q${X+24},54 ${X+35},46`,1.7,'rgba(70,35,25,.6)')},
 old:X=>{ink6(`M${X-26},70 Q${X-34},80 ${X-28},92`,1.9,'rgba(70,35,25,.55)');ink6(`M${X+34},66 Q${X+42},76 ${X+36},88`,1.9,'rgba(70,35,25,.55)');ink6(`M${X-50},42 L${X-62},38 M${X-50},48 L${X-62},50`,1.6,'rgba(70,35,25,.5)');FT.bags(X)},
 frec:X=>{c.fillStyle='rgba(150,80,40,.55)';for(const[a,b]of[[-40,54],[-30,60],[-48,62],[-36,68],[36,54],[46,58],[40,65],[50,66]])c.fill(E(X+a,b,2.6,2.6))},
 cheek:X=>{blur(4,()=>{c.fillStyle='rgba(225,90,80,.34)';c.fill(E(X-46,58,15,10));c.fill(E(X+48,55,13,10))})},
 scar:X=>{ink6(`M${X-46},8 L${X-38},62`,2.8,'rgba(140,60,50,.85)');for(const y of[22,38,52])ink6(`M${X-49+(y-8)*.14},${y} l14,-3`,1.8,'rgba(140,60,50,.75)')},
 mole:X=>{c.fillStyle='#4a2a1c';c.fill(E(X+36,60,4,4))},
 plast:X=>{sh6(`M${X-62},56 L${X-34},44 L${X-29},55 L${X-57},67Z`,'#f0d3a6',{b:2,e:3,w:2})},
 lash:(X,H,u,f)=>{if(['','smile','flat','sad','worry','smug',undefined].includes(f)){for(const q of[-1,1]){const x=X+q*25;ink6(`M${x-10},28 Q${x},19 ${x+11},27`,3.2,K,{taper:1});ink6(`M${x+q*9},27 l${q*7},-6`,2.4)}}},
 lips:(X,H,u,f)=>{if(f==='smile'||f===''||f===undefined)ink6(`M${X-8},${f==='smile'?62:62} Q${X+4},${70} ${X+17},${61}`,3.4,'#b8433f',{taper:1})},
 round:X=>{ink6(`M${X-14},86 Q${X+4},96 ${X+24},84`,2.4,'rgba(70,35,25,.5)',{taper:1})},
 lock:(X,H)=>{sh6('M-98,-6 C-126,36 -120,104 -104,136 L-72,128 C-80,84 -76,40 -60,6Z',H,{b:6,e:9,s:G,w:2.6})},
 ear:()=>{sh6(el(-88,58,6,8),'#e0b040',{e:0,w:1.8})},
 net:()=>{for(const[x,y,r]of[[-70,-62,.4],[-24,-104,1.2],[34,-96,2],[74,-52,.2],[8,-58,1.4]]){c.save();c.translate(x,y);c.rotate(r);sh6('M-18,0 C-8,-14 10,-14 22,0 C10,12 -8,12 -18,0Z',x%4?'#4f7a34':'#6a9440',{b:3,e:5,w:2});c.restore()}},
 smoke:X=>{sh6(`M${X+16},66 L${X+46},70 L${X+45},77 L${X+15},73Z`,'#f4efe2',{e:0,w:2});c.fillStyle='#e0602a';c.fill(E(X+46,73.5,3.6,3.8))},
 gog6:()=>{sh6('M-70,-72 C-40,-90 60,-94 92,-70 L88,-40 C56,-56 -36,-52 -68,-38Z','#2b2a2e',{b:3,e:5,w:2.6,on:()=>{for(const x of[-28,46])sh6(el(x,-64,28,15),'#9fc2cc',{b:3,e:5,w:2})}})}};
// ---------- looks: o = other settings, cm = other colours, x/y = body shape, w = hair, h = hat, f = face ----------
const BL='#231d1c',GR='#b9b4aa',WH='#e4e0d6',BR='#5a3a22',RD='#a5522a',YL='#c49a4a',DB='#3a2a20';
const FAR=[null,
 {x:.93,y:1.05,cm:['#3f4f6b','#36445c','#d98a7a','#b98a4a'],sk:'#c98f66',f:['thin']},
 {x:1.06,y:.93,cm:['#6b6f45','#5d613b','#a9c0d6','#dcc48c'],sk:'#dfb089',f:['lash','lock'],H:BL},
 {x:1.0,y:1.0,nohat:1,w:'crop',H:BL,cm:['#3b3a42','#313038','#ece7dc'],sk:'#cf9a70',f:['brow'],h:['band','#ece7dc']},
 {x:.98,y:.96,cm:['#6d7f86','#5f7077','#ece7dc','#a98748'],sk:'#c08a62',f:['goat','old'],H:WH},
 {x:1.10,y:.97,cm:['#9a5a3a','#874d31','#e0c27a','#c9ab6c'],sk:'#d7a27b',f:['mus','round'],H:BL},
 {x:.95,y:.95,nohat:1,h:['scarf','#b8576a'],w:'fringe',H:BL,cm:['#a58345','#93743b','#ece7dc'],sk:'#e0b48d',f:['lash']},
 {x:1.02,y:1.06,nohat:1,h:['boonie','#5f6b3e'],w:'fringe',H:BL,cm:['#2f2f38','#28282f','#d9d2c0'],sk:'#c98f66',f:['stub']},
 {x:.92,y:.99,cm:['#6b4656','#5c3b49','#a9c0d6','#e2d09c'],sk:'#dcab82',f:['lash','cheek','lock'],H:DB},
 {x:1.0,y:.92,nohat:1,w:'recede',H:GR,cm:['#7d7a6a','#6e6b5c','#8fa3b5'],sk:'#c48d64',f:['old','thin']},
 {x:1.05,y:1.02,cm:['#4f6b52','#445c47','#d8b05a','#b18f52'],sk:'#b97f58',f:['scar']},
 {x:.96,y:1.0,nohat:1,w:'spiky',H:BL,cm:['#8a4b3c','#784032','#ece7dc'],sk:'#dcab82',f:['frec']},
 {x:.97,y:.98,nohat:1,w:'bun',H:GR,cm:['#51566e','#464a60','#d98a7a'],sk:'#cf9a70',f:['old','lash']},
 {x:1.08,y:1.0,nohat:1,h:['scarf','#5b7f9a'],w:'fringe',H:BL,cm:['#5a4a3c','#4d3f33','#ece7dc'],sk:'#d19c72',f:['mole','lash']}];
const HC=['#d9c08a','#6f7450','#6f7450','#666c48','#7a7a52'];
const GIV=[null,
 {x:.94,y:1.05,f:['gl']},{x:1.08,y:.97,f:['stub','brow'],H:DB,cm:{'#6f7450':'#666a48'}},{x:.98,y:.95,f:['frec','cheek']},{x:1.0,y:1.02,f:['net']},
 {x:1.05,y:1.0,noh:1,w:'crop',H:'*',f:['brow'],h:['bandage']},{x:.93,y:.98,f:['bags','thin'],H:DB},{x:1.03,y:1.04,noh:1,h:['boonie','#6d7349'],w:'fringe',H:'*'},{x:.97,y:.93,f:['gog6']},
 {x:1.1,y:.99,f:['mus'],H:DB},{x:.96,y:1.03,f:['plast'],cm:{'#6f7450':'#7a7f5a'}},{x:1.0,y:.97,noh:1,w:'curly',H:'*',f:['sq']},{x:1.02,y:1.0,f:['smoke','stub']},{x:.95,y:1.01,f:['scar','net']}];
const FRV=[null,
 {x:.94,y:1.05,H:YL,f:['thin']},{x:1.08,y:.95,noh:1,h:['beret','#8c2f39'],w:'fringe',H:RD,f:['beard','mus']},{x:.98,y:.97,H:BL,f:['stub','bags']},{x:1.02,y:1.03,noh:1,h:['bandage'],w:'crop',H:BR,f:['frec']},
 {x:1.05,y:1.0,H:GR,f:['handle','old']},{x:.93,y:.99,noh:1,h:['beret','#3f5a3c'],w:'fringe',H:BL,f:['gl']},{x:1.0,y:.94,H:DB,f:['goat','thin','brow'],sk:'#c98f66'},{x:.97,y:1.03,noh:1,w:'curly',H:YL,f:['cheek']}];
const CNV=[null,{x:.94,y:1.04,sk:'#e0b48d',f:['thin'],H:BL,a:'#5f4a3a'},{x:1.09,y:.95,sk:'#f0cfae',f:['mus','round'],H:BL,a:'#7c4638'},{x:.98,y:.97,sk:'#d8a67c',f:['goat','brow'],H:BL,a:'#4f5a4a'},{x:1.03,y:1.02,f:['stub'],a:'#8a3f34'},{x:.95,y:.93,sk:'#f0cfae',f:['cheek','frec'],a:'#6a5a34'},
 {x:1.05,y:1.0,sk:'#cf9a70',f:['beard'],H:BL,a:'#5a3a44'},{x:.97,y:1.05,f:['scar','brow'],H:BL,a:'#3f4c5a'},{x:1.0,y:.98,sk:'#e0b48d',f:['old','long'],H:GR,a:'#7c4638'},{x:.93,y:1.0,f:['bags'],a:'#7a5a34'},{x:1.07,y:1.03,sk:'#d8a67c',f:['handle'],H:BL,a:'#4a4038'}];
const MGV=[null,{x:.94,y:1.03,o:{sk:'#cf9a6c'},f:['beard'],H:BL,a:'#5a5f48',b:'#8a4a34'},{x:1.09,y:.95,o:{sk:'#e8c09a'},f:['mus','cheek'],H:BL,a:'#8a5a3a',b:'#4f6b6a'},{x:.98,y:1.05,o:{sk:'#d8a67c'},f:['goat','scar'],H:BL,a:'#5b5470',b:'#b98a3a'},{x:1.04,y:.98,f:['long'],H:GR,a:'#6f4a44',b:'#c9803a'},{x:.95,y:.94,o:{sk:'#e8c09a'},f:['frec','lash'],a:'#44607a',b:'#a5522a'},{x:1.0,y:1.0,f:['handle','brow'],H:BL,a:'#4d5a3a',b:'#7d3b3b'}];
const TOP=['#6f93a8','#c86a4a','#e0c27a','#8fa377','#b98a7a','#7a6a9a','#d8d3c4','#5b9a8b','#c4493a','#8a7a5c'];
const VNC=[null,
 {x:.94,y:1.05,w:'part',f:['gl']},{x:1.05,y:.94,w:'bun',f:['lash','lips'],top:1},{x:1.0,y:.97,w:'spiky',f:['frec']},{x:.97,y:1.0,w:'recede',H:GR,f:['old']},{x:1.08,y:1.0,w:'crop',f:['mus','round']},{x:.95,y:.96,w:'bob',f:['lash','cheek'],top:1},
 {x:1.02,y:1.04,w:'slick',f:['thin']},{x:.98,y:.92,w:'bun',H:WH,f:['old','lash'],top:1},{x:.93,y:1.02,w:'pony',f:['lash','lips']},{x:1.04,y:.99,w:'fringe',h:['news','#6a5a44'],f:['stub']},{x:1.0,y:1.02,w:'bangs',f:['brow']},{x:.96,y:.98,w:'fringe',h:['scarf','#d98a6a'],f:['lash']}];
const VSK=['#d7a27b','#cf9a70','#e0b48d','#c48d64','#dcab82'];
const USC=[null,
 {x:.94,y:1.05,w:'part',H:BL,f:['gl']},{x:1.06,y:.95,w:'curly',H:DB,f:['mus'],sk:'#8d5d40'},{x:.98,y:.97,w:'bangs',H:RD,f:['frec','cheek']},{x:1.0,y:1.02,w:'recede',H:GR,f:['old','sq']},{x:1.08,y:.99,w:'crop',H:YL,f:['beard','mus']},{x:.95,y:1.0,w:'crop',H:BL,h:['band','#c4493a'],f:['stub']},{x:.96,y:.96,w:'curly',H:BL,f:['round'],sk:'#7a4a30'},{x:1.03,y:1.03,w:'fringe',H:DB,h:['news','#59606e'],f:['bags']},{x:.93,y:.99,w:'spiky',H:YL,f:['sun']}];
const USW=[null,{x:.95,y:1.04,w:'bob',H:YL,f:['lash','lips']},{x:1.05,y:.96,w:'curly',H:BL,f:['lash','lips'],sk:'#8d5d40'},{x:1.0,y:.98,w:'bun',H:GR,f:['gl','old']},{x:.94,y:1.0,w:'pony',H:RD,f:['lash','frec']},{x:1.03,y:1.02,w:'bangs',H:DB,f:['sq','lash']}];
const NVA=[null,
 {x:.94,y:1.04,sk:'#c98f66',f:['thin'],c:'#6a7547'},{x:1.07,y:.95,sk:'#e0b48d',f:['round','cheek'],c:'#7c7a4c'},{x:.99,y:.98,sk:'#cf9a70',f:['gl'],c:'#6f7a55'},{x:1.0,y:1.03,noh:1,h:['boonie','#66703f'],w:'fringe',f:['stub'],c:'#75804f'},{x:.95,y:.94,sk:'#dcab82',f:['lash','lock'],c:'#80864f'},{x:1.05,y:1.0,sk:'#b97f58',f:['scar','brow'],c:'#5f6b45'},{x:.97,y:1.01,noh:1,h:['bandage'],w:'crop',f:['bags'],c:'#75804f'},{x:1.02,y:.97,sk:'#cf9a70',f:['old','goat'],H:GR,c:'#6d7350'},{x:.93,y:1.0,noh:1,w:'spiky',f:['frec'],c:'#7a8456'}];
const MNK=[null,{x:.93,y:1.05,sk:'#c48d64',f:['brow'],H:BL},{x:1.09,y:.95,sk:'#e0b48d',f:['round','cheek']},{x:.98,y:.98,sk:'#cf9a70',f:['gl']},{x:1.0,y:1.0,sk:'#c98f66',f:['old','brow'],H:WH},{x:.95,y:.93,sk:'#dcab82',f:['frec']},{x:1.05,y:1.03,sk:'#b97f58',f:['bags']},{x:.97,y:1.02,sk:'#d7a27b',f:['mole','thin'],H:BL},{x:1.03,y:.97,sk:'#cf9a70',f:['old','goat'],H:WH}];
const SAI=[null,{x:.94,y:1.05,H:BL,f:['stub']},{x:1.07,y:.96,sk:'#8d5d40',H:BL,f:['round','thin']},{x:.98,y:.95,H:YL,f:['frec','cheek']},{x:1.02,y:1.02,H:RD,f:['gl']},{x:1.05,y:1.0,sk:'#7a4a30',H:BL,f:['brow']},{x:.96,y:1.0,H:DB,f:['mus']}];
const SEN=[null,{x:1.09,y:.95,w:'part',H:GR,f:['mus','round']},{x:.94,y:1.05,w:'recede',H:DB,f:['bags']},{x:1.0,y:.98,w:'slick',H:BR,f:['sq']},{x:1.04,y:1.02,w:'curly',H:WH,f:['old']},{x:.95,y:1.04,w:'slick',H:BL,f:['mus','bags']}];
const DEP=[null,{x:1.07,y:.95,f:['beard'],H:'#8b8681'},{x:.94,y:1.05,f:['goat'],H:BL},{x:1.0,y:.97,f:['handle'],H:RD},{x:1.03,y:1.02,f:['bags','brow'],H:GR}];
// ---------- leaders and speakers: always the same look, never like each other ----------
const has=(o,q)=>Object.keys(q).every(k=>o[k]===q[k]);
const NAM6=[
 // Diem: short, round, slicked-back hair, white suit
 ['man',{col:'#efeadc',sk:'#d7a27b',leg:'#e6e0d0'},{x:1.12,y:.93,w:'slick',H:BL,f:['round','cheek','brow']}],
 // Thieu: taller, high side parting, thin moustache-free face, green army-man suit with a red tie
 ['man',{col:'#5a4a42',sk:'#d7a27b',tie:'#d9b45a'},{x:.95,y:1.05,w:'recede',H:BL,f:['bags','brow'],o:{col:'#4d5a48',tie:'#a5402f'}}],
 // the South's man in Paris: dark glasses, moustache
 ['man',{col:'#4a3b34',tie:'#d9b45a'},{x:1.05,y:.99,w:'part',H:DB,f:['sq','mus'],o:{col:'#6a4b52'}}],
 // the North's man in Paris: grey crop, thick brows
 ['man',{col:'#59606e',mao:1},{x:1.0,y:1.02,w:'crop',H:'#8b8681',f:['brow','old']}],
 // the Viet Cong delegate: a woman with a bun, as in Paris
 ['man',{col:'#2f3a36',mao:1},{x:.95,y:.96,w:'bun',H:BL,f:['lash','lips'],o:{gl:0}}],
 // Le Duc Tho: white hair parted, high forehead
 ['man',{col:'#5b5f66',mao:1},{x:.96,y:1.04,w:'part',H:'#d9d6cc',f:['old']}],
 ['man',{mao:1,col:'#3b3b40',h:'pith'},{x:1.05,y:1.0,f:['scar','brow'],H:BL}],
 // the American adviser in Saigon: blond, side parting. The other one (glasses): dark curls
 ['man',{hair:'#8a5a30',col:'#5c6b82'},{x:.97,y:1.03,w:'part',H:'#b9823f'}],
 ['man',{hair:'#5a3a22',col:'#6a6f63',gl:1},{x:.93,y:.98,w:'recede',H:DB,f:['bags'],o:{bow:1}}],
 ['man',{bald:1,hair:'#8b8681',gl:1,col:'#f1efe8'},{x:1.06,y:.98,f:['mus'],H:'#8b8681'}],
 ['man',{bald:1,hair:'#c9c2b4',col:'#5a606c'},{x:1.02,y:1.0,f:['old']}],
 ['man',{w:'civ',top:'#b9a878',h:'navy'},{x:1.08,y:1.02,f:['brow','old'],H:GR}],
 ['man',{w:'civ',top:'#b9a878'},{x:.94,y:.98,w:'crop',H:RD,f:['frec'],o:{h:undefined}}],
 ['man',{w:'civ',top:'#f1efe8',h:'phones'},{x:.95,y:.97,w:'crop',H:YL,f:['frec']}],
 ['man',{w:'suit',apron:1},{x:1.1,y:.98,w:'curly',H:'#6b4326',f:['round','cheek']}],
 ['man',{col:'#2a3040',h:'navy'},{x:1.04,y:1.0,f:['beard'],H:GR}],
 ['man',{hair:'#a5602f',col:'#8f7d5a'},{x:.95,y:1.02,w:'part',H:RD,f:['frec']}],
 ['man',{w:'civ',top:'#7a8f6a'},{x:1.05,y:1.0,w:'part',H:BR,f:['sq']}],
 ['man',{w:'civ',top:'#7fb5c9',pr:'pack'},{x:.96,y:1.02,w:'fringe',H:YL,h:['cap','#d9682e'],f:['frec','stub']}],
 ['man',{w:'gi',h:'phones',sk:'a'},{x:.97,y:1.0,f:['thin'],H:BL}],
 ['man',{w:'gi',h:'phones'},{x:1.0,y:1.0,f:['sun']}],
 ['man',{col:'#c9bb95',gl:1},{x:.95,y:.98,w:'crop',H:DB}],
 ['man',{w:'french'},{x:1.09,y:.97,H:'#b9b4aa',f:['handle','old','round']}],
 ['suit',{gl:1,bow:1},{x:.97,y:.98,w:'part',H:'#b8b2a8'}],
 ['suit',{hair:'#6b4326',col:'#4a5a4e'},{x:1.05,y:1.02,w:'recede',H:'#6b4326',f:['mus']}],
 ['suit',{col:'#7a2f2a',mus:1},{x:1.08,y:.97,w:'slick',H:BL,f:['round'],o:{mus:0},f2:1}],
 ['gi',{br:21,sk:undefined},{x:1.05,y:1.02,noh:1,h:['boonie','#6d7349'],w:'fringe',H:'*',f:['stub']}],
 ['gi',{br:15},{x:.97,y:1.03,f:['frec']}],
 ['gi',{br:9,card:1},{x:1.03,y:1.0,f:['sun','stub']}]];
const FIX=o=>o.lj||o.stub||o.jfk||o.curl||o.goat; // Johnson, Nixon, Kennedy, Kissinger, Ho: already their own
const TILT={farmer:-.09,general:-.1,gi:-.08},FX={farmer:33,gi:40};
const base6=k=>k==='man'?0:k;
// ---------- how a look is drawn ----------
const VT={};let VN=0;const reg=v=>{if(!v)return 0;if(!v.id){v.id=++VN;VT[v.id]=v}return v.id};
for(const kind of Object.keys(KIND)){const D0=KIND[kind];KIND[kind]=(x,y,k,o)=>{const v=o.v6&&VT[o.v6];if(!v)return D0(x,y,k,o);
 const w=kind==='man'?(o.w||'suit'):kind,sk=o.s6||v.sk,o2={...o,...(v.o||{})};if(sk&&['suit','civ','china','mongol'].includes(w))o2.sk=sk;
 const hx=['suit','civ'].includes(w),H0=o.hair||(w==='civ'?DB:BL),H=(v.H==='*'?[DB,YL,BL,RD,BR][o.h6||0]:v.H)||(hx?H0:BL);
 if(hx&&!v.w)o2.hair=o.top==='#d98a2e'?(sk||o.sk):H;if(o.t6)o2.top=o.t6;if(v.c&&o.mao){o2.col=v.c;o2.leg=v.c}if(v.noh||(v.h&&o.h&&!['navy'].includes(o.h)))o2.h=undefined;if(v.w&&hx)o2.bald=0;
 const f0=w==='farmer'&&v.cm?{'#84573c':v.cm[0],'#7d5138':v.cm[1],'#ece7dc':v.cm[2],'#c9ab6c':v.cm[3]||'#c9ab6c'}:w==='gi'&&!Array.isArray(v.cm)&&v.cm||{};const head6=o.p==='h';
 const M6=(col,d,q,isInk)=>{
  if(head6){
   if(v.nohat&&w==='farmer'){if(!isInk&&col==='#c9ab6c')return null;if(col==='rgba(60,30,20,.75)')return null}
   if(v.noh&&w==='gi'&&(col==='#6f7450'||col==='#3e4029'))return null;
   if(v.noh&&w==='french'&&(col==='#a83a32'||col==='#2b3c69'||col==='#211c1c'||(col==='#d9b45a'&&/^M(-9|-?\d+\.?\d*,-?\d)/.test(d))))return null;
   if(w==='french'&&col==='#4a2f1c'){if(/,116Z$/.test(d)||/^M[\d.]+,(58|44) C/.test(d))return null;return H}
   if(v.w&&hx&&col===H0&&!isInk)return null;
   if(sk&&(w==='farmer'||w==='gi'||w==='french'||w==='quyen')&&(col===SK.a||col===SK.b||(w==='gi'&&col===SK[o.sk||'d'])))return sk;
   if(w==='farmer'&&col==='#231d1c'&&v.H&&(v.nohat||v.H===WH||v.H===GR))return v.H;
  }else if(sk&&w==='farmer'&&col===SK.a)return sk;
  if(v.a&&w==='china'&&col==='#7c4638')return v.a;if(w==='mongol'){if(v.a&&(col==='#7a6546'))return v.a;if(v.b&&col==='#c9803a')return v.b}
  return f0[col]!==undefined?f0[col]:col};
 CM=M6;try{D0(x,y,k,o2)}finally{CM=null}
 if(!head6)return;
 const t=o.t??(TILT[w]||0),X=(FX[w]||38)+(o.lk||0),wide=o.f==='shock'||o.f==='worry'||o.f==='laugh';
 wrap(x,y,k,{...o,rot:0},()=>{c.save();c.translate(0,62);c.rotate(t);c.translate(0,-62);
  const f=v.f||[];c.save();c.clip(E(0,0,98,97));for(const q of['cheek','frec','old','bags'])if(f.includes(q))FT[q](X,H,wide,o.f);c.restore();for(const q of['stub','mole','round','scar','plast','beard','goat','long','mus','thin','handle','brow','lash','lips','lock'])if(f.includes(q))FT[q](X,H,wide,o.f);
  if(v.w&&(hx||v.nohat||v.noh))HR[v.w](H);if(v.h)HT[v.h[0]](v.h[1]);if(o2.h&&hx&&v.w){HAT[o2.h]()}
  for(const q of['gl','sq','sun','net','gog6','smoke'])if(f.includes(q)&&!(q==='smoke'&&wide)&&!(q!=='net'&&q!=='gog6'&&o.f==='shock'))FT[q](X,H,wide,o.f);
  c.restore()})}}
// ---------- who gets which look ----------
let CN={},LAST=null;
const list=(kind,o)=>{const w=kind==='man'?(o.w||'suit'):kind;
 if(w==='farmer')return['f',FAR];if(w==='gi')return['g',GIV];if(w==='french')return['r',FRV];if(w==='china')return['c'+(o.sol?1:0),CNV];if(w==='mongol')return['m'+(o.sol?1:0),MGV];
 if(w==='civ'){if(o.top==='#d98a2e')return['mk',MNK];if(o.h==='sail')return['sa',SAI];if(o.sk==='#d7a27b')return['v',VNC];if(o.long)return['w',USW];return['u',USC]}
 if(w==='suit'){if(o.mao)return['n',NVA];if(o.hat)return['d',DEP];if(o.sk==='#d7a27b')return['v',VNC];return['s',SEN]}return null};
const act6=act;
act=function(kind,x,y,a){const{cst,n6,...o}=a;if(kind==='khan'||kind==='general'||(kind==='quyen'&&!o.off))return act6(kind,x,y,o);
 let v=null,n=0,L=list(kind,o);
 const nm=NAM6.find(([k,q])=>k===kind&&has(o,q));
 if(FIX(o)||(o.w||kind)==='farmer'&&n6===undefined&&(o.pr==='bowl'||cst||o.k>=1.15))return act6(kind,x,y,o); // the farmer who tells the story is always himself
 if(nm&&!(kind==='gi'&&o.k<.9)){v=nm[2];reg(v);const c0=(CN[nm[2].id||'n'+NAM6.indexOf(nm)]=(CN[nm[2].id||'n'+NAM6.indexOf(nm)]||0)+1);
  if((n6!==undefined?n6>0:c0>1)&&L&&!cst&&!['#efeadc','#5a4a42'].includes(o.col)){v=L[1][1+((n6??c0)-2+99)%(L[1].length-1)]}}
 else if(L&&!cst){if(n6!==undefined)n=Math.max(0,n6|0);else{n=CN[L[0]]||0;CN[L[0]]=n+1}const A=L[1];v=n?A[1+(n-1)%(A.length-1)]:null;
  if(o.long&&L[0]==='v'&&v&&!v.f.includes('lash'))v=A[[2,6,9,12][n%4]];else if(o.long===undefined||!o.long){if(L[0]==='v'&&v&&v.f.includes('lash')&&o.long!==undefined)v=A[[1,3,5,7,10,11,4][n%7]]}}
 if(window.P6L){const m=c.getTransform(),sx=m.a*x+m.c*y+m.e,sy=m.b*x+m.d*y+m.f;P6L.push([kind,sx,sy,v?reg(v):0,(o.k||1)*m.a,n6])}
 if(!v)return act6(kind,x,y,o);
 reg(v);const e={v6:v.id};if(n>=1&&L){if(L[0]==='v'&&o.top&&!['#f6f2e6','#b9b4a4'].includes(o.top)&&n>5)e.t6=TOP[(n*3)%TOP.length];if(L[0]==='v')e.s6=VSK[n%5];if(L[0]==='u'&&n>9)e.t6=TOP[(n*3)%TOP.length];if(v.H==='*')e.h6=o.sk==='c'||o.sk==='a'?2:n%5}
 const sx=v.x||1,sy=v.y||1;c.save();c.translate(x,y);c.scale(sx,sy);c.translate(-x,-y);act6(kind,x,y,{...o,...e});c.restore()};
S.forEach(s=>{const g=s[2];s[2]=function(...a){CN={};return g.apply(this,a)}});
window.OLD7=reg({H:WH,f:['old']});window.VTN=id=>SEN.indexOf(VT[id]);
window.P6={FAR,GIV,FRV,CNV,MGV,VNC,USC,USW,NVA,MNK,SAI,SEN,DEP,NAM6};
}
