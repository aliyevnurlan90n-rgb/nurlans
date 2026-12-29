// ================= version 6: one door, one farmer, one question. shared by all three parts =================
var SOFT7=['wf','f2','f2b','ai','e3','l8','l9','l11','l15','l16','fh','fls'];   // deadpan lines: a small mouth
var C7={two:[1.17,935,602],vis:[1.55,1345,560],far:[1.75,640,640],rep:[2.35,1395,585],rea:[2.9,570,668]};
// the visitor always stands on the same spot, in the same size
var V7=[1395,846,.98];
var bz7=(t,a,k=.05)=>{const d=t-a;return d>0?k*Math.exp(-d*5)*Math.sin(d*22):0};
var vis7=(t,kind,o={},ids=[])=>{const u=Math.max(0,...ids.map(i=>talk(t,i))),[kd,op]={MR:['gi',{gun:0}],CN:['china',{}],MG:['mongol',{}],FR:['french',{}],BP:['man',{w:'civ',top:'#7fb5c9',leg:'#b69a6c',hair:'#c49a4a',pr:'pack'}]}[kind];act(kd,V7[0]+(o.dx||0),V7[1],{cst:1,k:V7[2],l:1,...op,...o,dx:undefined,ht:(o.ht||0)+u*.045,hy:-u*4})};
// one shot in the room. q = camera name, z = extra zoom
var door7=(t,q,o)=>{const[z,x,y]=Array.isArray(q)?q:C7[q],m=o.m||1;cam(z*m,x+(o.dx||0),y+(o.dy||0),()=>roomS(t,{n:o.n||'9',ns:o.ns,sw:o.sw||0,open:o.open??1,dead:o.dead,farm:o.farm,outside:o.out||(()=>{}),behind:o.behind,hen:o.hen,front:o.front}),o.r||0)};
// where the words go for each camera
var say7=(t,q,id,o={})=>{const P={two:[1010,545,[1190,520],[1345,480],66,440],vis:[520,560,[790,520],[905,470],84,640],far:[1330,300,[1100,400],[1010,480],92,640],rep:[400,420,[590,490],[720,540],112,620],rea:[1470,330,[1300,430],[1180,520],96,600]}[q];speak(t,[id],o.x??P[0],o.y??P[1],o.a||P[2],o.b||P[3],o.s||P[4],o.h??.45,o.w||P[5])};
// the whole opening bit: he eats, the door flies open, a friendly man says hello, the question, the answer, the face
// o = {a:start, hi:[ids], q:id, r:id, end, kind, n, n2, flip, pre(t) people outside, hiP, last(t) -> farmer pose, mid:[a,b,f] extra}
var bit7=o=>{const OP=o.a+.52,hi0=LN[o.hi[0]].a,hl=LN[o.hi[o.hi.length-1]],Q=LN[o.q],Rr=LN[o.r],c1=mix(hi0,hl.b,.42),qa=Q.a-.14,ra=Rr.a-.14,ea=Rr.b+.10,hz=o.mid?o.mid.a:qa;
 const op=t=>Math.min(1,back(cl((t-OP)/.2))),n=t=>o.n2&&t>o.flip?o.n2:o.n,sw=t=>bz7(t,OP)+(o.n2?bz7(t,o.flip,.11):0),out7=(t,p,ids)=>()=>{o.pre&&o.pre(t);if(t>OP-.02)vis7(t,o.kind,{...p},ids)};
 const eat=t=>pose(t,[[0,{f:'smile',up:1,ht:.05}],[o.a+.25,{f:'bliss',up:1,ht:.02}],[OP+.10,{f:'',up:1,lk:6,ht:-.02}],[OP+.75,{f:'',up:0,lk:12,ht:.02}]]);
 const vp=t=>pose(t,[[0,{f:'smile',up:1,ht:-.05}],[hi0+.55,{f:'smile',ht:.05}],[hl.b,{f:'smile',ht:0}]]);
 S.unshift([o.a,c1,t=>{const s=Math.exp(-Math.max(0,t-OP)*9)*(t>OP?1:0);door7(t,'two',{n:n(t),open:op(t),sw:sw(t),farm:eat(t),out:out7(t,vp(t),o.hi),m:1+.012*(t-o.a)+.012*s*Math.sin((t-OP)*50)});for(const i of o.hi)if(t>=LN[i].a&&t<LN[i].b+.2&&(i===o.hi[o.hi.length-1]||t<LN[i].b))say7(t,'two',i)},0],
  [c1,hz,t=>{door7(t,'vis',{n:n(t),sw:sw(t),farm:{f:'',up:0,lk:12},out:out7(t,vp(t),o.hi),m:1+.01*(t-c1)});for(const i of o.hi)if(t>=LN[i].a&&t<LN[i].b+.3&&(i===o.hi[o.hi.length-1]||t<LN[i].b))say7(t,'vis',i)},0],
  [qa,ra,t=>{const u=talk(t,o.q);door7(t,'far',{n:n(t),sw:sw(t),farm:{f:'',lk:13,ht:.02+.03*u,hy:-4*u},out:out7(t,{f:'smile'},[]),m:1+.012*(t-qa)});say7(t,'far',o.q)},0],
  [ra,ea,t=>{door7(t,'rep',{n:n(t),farm:{f:'',lk:13},out:out7(t,{f:'smile',ht:.05},[o.r]),m:1+.02*(t-ra)});say7(t,'rep',o.r,{h:.3})},0],
  [ea,o.end,t=>{door7(t,'rea',{n:n(t),farm:o.last(t,ea),out:out7(t,{f:'smile'},[]),m:1+.018*(t-ea)})},0]);
 if(o.mid)S.unshift([o.mid.a,qa,t=>o.mid.f(t,out7,n,sw),0])};
// he has heard this before: nothing big. the chopsticks stop, the smile goes, a slow blink, one look to the side
var sus7=(t,a)=>pose(t,[[0,{f:'',lk:13,ht:.02}],[a+.34,{f:'flat',lk:13,ht:.03}],[a+.82,{f:'shut',lk:13,ht:.05}],[a+1.02,{f:'flat',lk:13,ht:.05}],[a+1.30,{f:'flat',lk:-20,ht:-.02}]]);
var black7=(t,a,txt,s=165)=>{c.fillStyle='#15110e';c.fillRect(-80,-80,2080,1240);big(t,a,txt,s)};
// an old memory: brown, soft at the edges
var sepia7=(a=1)=>{c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=.86*a;c.globalCompositeOperation='color';c.fillStyle='#a8793c';c.fillRect(0,0,1920,1080);c.globalCompositeOperation='multiply';c.globalAlpha=.35*a;c.fillStyle='#e8c78e';c.fillRect(0,0,1920,1080);c.globalCompositeOperation='source-over';c.globalAlpha=a;const g=c.createRadialGradient(960,540,430,960,540,1120);g.addColorStop(0,'rgba(246,232,200,0)');g.addColorStop(1,'rgba(246,232,200,.92)');c.fillStyle=g;c.fillRect(0,0,1920,1080);c.restore()};
var word7=(txt,x,y,s)=>txt.split('|').forEach((q,i)=>TXT(q,x,y+i*s*1.02,s));
var mem7=(t,a,kind,txt,o={})=>{const d=t-a,k=1+.05*Math.exp(-d*14)+.03*d;door7(t,'rep',{n:o.n||'0',ns:o.ns,farm:{f:'',lk:13},out:()=>{if(kind==='CN')army(t,0);vis7(t,kind,{f:'smile',ht:.05+.04*Math.abs(Math.sin(d*13))*(d<.5?1:0)})},m:k});word7(txt,o.x||400,o.y||440,o.s||104);sepia7()};
