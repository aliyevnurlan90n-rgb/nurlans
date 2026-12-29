// ================= version 6: the same door in part 2 =================
{
// the Mongol commander gets half a sentence
const a=M.md,OP=a+.52,SL=M.slm7,PU=SL-.42,cut=PU;
S.unshift([a,cut,t=>{const s=Math.exp(-Math.max(0,t-OP)*9)*(t>OP?1:0);door7(t,'two',{n:'2',open:Math.min(1,back(cl((t-OP)/.2))),sw:bz7(t,OP),m:1+.012*(t-a)+.012*s*Math.sin((t-OP)*50),farm:pose(t,[[0,{f:'smile',up:1,ht:.05}],[OP+.10,{f:'',up:1,lk:6,ht:-.02}],[OP+.40,{f:'flat',up:0,lk:13,ht:.03}]]),out:()=>{if(t>OP-.02)vis7(t,'MG',{f:'smile',up:1,ht:-.05},['mh'])}});say7(t,'two','mh')},0],
 [cut,PU,t=>{door7(t,'vis',{n:'2',farm:{f:'flat',lk:13},out:()=>vis7(t,'MG',{f:'smile',ht:.05},['mh']),m:1+.02*(t-cut)});say7(t,'vis','mh')},0],
 [PU,M.conf7-.02,t=>{const u=out(cl((t-PU)/.16)),q=cl((t-SL+.10)/.10),d=t-SL,sh=d>0?Math.exp(-d*9)*Math.sin(d*75):0;door7(t,[1.32+.012*Math.max(0,d),1160,600],{n:'2',open:1-q*q,sw:.16*sh,r:.010*sh,farm:{k:.001,nb:1},out:()=>vis7(t,'MG',{f:q>.4?'shock':'smile'},['mh']),hen:()=>{pr('bw70',200,120,100,60,2,bowl7,600,846)},front:()=>act('farmer',mix(860,1010,u),985,{k:1.32,cst:1,nb:1,...pose(t,[[0,{f:'flat',lk:12,rot:.05}],[SL-.12,{f:'flat',lk:12,up:1,rot:.10}],[SL+.30,{f:'flat',lk:12,rot:0}],[SL+.72,{f:'shut',lk:6,ht:.05}],[SL+.9,{f:'flat',lk:0,ht:.04}]])})});if(t<SL)say7(t,'vis','mh',{x:1690,y:560,a:[1590,500],b:[1475,470],w:380,s:76})},0],
 // outside: nobody has ever done that to him
 [M.conf7-.02,M.city,t=>{const d=t-M.conf7,p=pose(t,[[0,{f:'gog',lk:4,ht:0}],[M.conf7+.55,{f:'',lk:4,ht:.02,blink:1}],[M.conf7+.72,{f:'huh',lk:4,ht:.07}],[M.conf7+1.2,{f:'huh',lk:-14,ht:-.03}]]);cam(1.24+.012*d,860,640,()=>{put(lay('outh7',1920,1080,0,0,1.4,()=>{field();c.save();c.translate(170,1010);c.scale(2.9,2.9);hut(0,0,1);c.restore();sh('M-20,985 C500,960 1400,960 1940,985 L1940,1100 L-20,1100Z','#c9a56a',{b:12,e:18,br:4,w:3});c.save();c.translate(290,735);c.scale(.372,.405);doorP();c.restore()}));[[1330,960,.86],[1560,985,.95],[1780,1000,1.0]].forEach(([x,y,k],i)=>act('mongol',x,y,{n6:i+1,k,l:1,sol:1,f:i===1&&d>.9?'smile':'',ht:.04*Math.sin(t*2+i)}));act('mongol',830,1020,{k:1.36,cst:1,l:1,...p})})},0]);
W4.no.push([a,M.city]);
// the French one is honest about it
const O2=M.fb0-.3,FLP=wt('fb0','to stay')-.02;
S.unshift([O2,M.fh-.14,t=>{const d=t-O2;door7(t,'vis',{n:t>FLP?'0':'12',sw:bz7(t,O2)+bz7(t,FLP,.11),open:Math.min(1,back(cl(d/.2))),farm:{f:'flat'},out:()=>vis7(t,'FR',pose(t,[[0,{f:'smile',up:1,ht:-.05}],[FLP-.4,{f:'smug',hip:1,ht:.06}]]),['fb0']),m:1+.01*d});say7(t,'vis','fb0')},0],
 [M.fh-.14,M.fb1-.14,t=>{const u=talk(t,'fh');door7(t,'far',{n:'0',farm:{...pose(t,[[0,{f:'flat',lk:13,ht:.02}],[M.fh+.62,{f:'',lk:4,ht:-.04}],[LN.fh.b+.12,{f:'flat',lk:13,ht:.04}]]),hy:-4*u},out:()=>vis7(t,'FR',{f:'smug',hip:1}),m:1+.012*(t-M.fh)});say7(t,'far','fh',{s:84})},0],
 [M.fb1-.14,M.flag,t=>{door7(t,'vis',{n:'0',farm:{f:'flat'},out:()=>vis7(t,'FR',{f:'smile',up:1,ht:-.04},['fb1']),m:1+.01*(t-M.fb1)});say7(t,'vis','fb1')},0]);
W4.no.push([O2,M.flag]);
function bowl7(){sh('M-62,-18 C-40,-44 40,-44 62,-18Z','#fbf7ec',{b:4,e:6,w:3});sh('M-72,-20 L72,-22 C66,26 38,42 0,42 C-38,42 -66,26 -72,-20Z','#e9eef2',{b:6,e:10,w:3.4,on:()=>ink('M-66,2 L66,0',4,'#4d7fb5')})}
}
