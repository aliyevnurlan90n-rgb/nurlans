// the whole film as one list: [shot, seconds]. Every shot counts its own time u from 0. Shots live in scenes.js
const SH=[['a1',1.5],['a2',.72],['a3',.66],['a4',1.18],['a5',1.15],
 ['b1',1.65],['b2',2.7],['b3',1.0],['b4',.5],
 ['c1',1.15],['c2',.45],['c3',1.05],['c4',2.4],['c5',1.62],['c6',.92],
 ['d1',1.2],['d2',1.05],['d3',2.32],
 ['e1',2.35],['e2',.42],['e3',1.1],['e4',.72],['e5',1.15],['e6',1.1],
 ['f1',1.45],['f2',1.42],['f3',.95],['f4',1.02],['f5',2.2],
 ['g1',2.1],['g2',2.98],
 ['h1',.75],['h2',.7],['h3',1.15],['h4',.75],
 ['i1',2.0],['i2',1.4],['i3',.85],['i4',.6],['i5',1.0],['i6',1.0]];
const AT={};let FEND=0;for(const s of SH){AT[s[0]]=FEND;FEND+=s[1]}FEND=Math.round(FEND*30)/30;
// who speaks when: [line, shot, seconds after the start of that shot]
SAY=[['p1','a1',.05],['s1','a2',.03],['p2','a3',.05],['s2','a4',.06],['n1','a5',.04],['n2','b1',.03],['n3','b2',1.9],['w3','c1',.3],['w4','c3',.02],['w5','c4',.0],['w6','c5',.1],['w7','c6',.02],['n7','d1',.02],['w8','d3',.52],['m1','e1',.02],['s3','e3',.1],['w1','e4',.06],['s4','e5',.14],['n9','f1',.02],['t1','f2',.03],['w9','f3',.0],['wa','f4',.02],['t2','f5',.04],['nb','g1',.02],['s5','g2',.78],['nc','h1',.02],['nd','h3',-.02],['n4','i1',.0],['n5','i2',.04],['w2','i4',.05]].map(([l,s,o])=>[l,+(AT[s]+o).toFixed(3)]);
// captions: [first word, text, big]. *word* = yellow
const CAP=[['p1',[[0,'YOU HELPED HIM',1],[3,'*ROB THE TOWN?!*',1]]],['s1',[[0,'Yes, sir.']]],['p2',[[0,'*WHY?!*',2]]],['s2',[[0,'He *outranked* me.']]],['n1',[[0,'He was a *shoemaker.*']]],['n2',[[0,'Germany, *1906.*'],[2,'Wilhelm Voigt'],[4,'discovered'],[5,'you could *buy authority.*']]],['n3',[[0,'*Secondhand.*']]],['w3',[[0,'Attention?']]],['w4',[[0,'Turn around.']]],['w5',[[0,'Stand on *one leg.*']]],['w6',[[0,'Oh.'],[1,'This is *dangerous.*']]],['w7',[[0,'Follow me!']]],['n7',[[0,'He took'],[2,'*ten actual soldiers*'],[5,'to Köpenick'],[7,'and *arrested the mayor.*']]],['w8',[[0,"You're under arrest."]]],['m1',[[0,'Has *ANYONE* checked'],[3,"if he's actually a captain?"]]],['s3',[[0,'Sir, are you a captain?']]],['w1',[[0,'Yes.']]],['s4',[[0,"We've *checked.*"]]],['n9',[[0,'Then he emptied'],[3,'the town *treasury.*']]],['t1',[[0,'Wait.'],[1,'Are you *robbing* us?']]],['w9',[[0,'Of course not.']]],['wa',[[0,"Here's a *receipt.*"]]],['t2',[[0,'Oh, thank God.']]],['nb',[[0,'And the soldiers'],[2,'stayed behind'],[4,'to guard the building'],[7,"he'd *just robbed.*"]]],['s5',[[0,'Nobody gets past us.']]],['nc',[[0,'Ten days later,'],[3,'he was *caught.*']]],['nd',[[0,'In *1908,*'],[3,'the Kaiser *pardoned* him.']]],['n4',[[0,'Turns out,'],[2,'nobody was following'],[5,'Wilhelm.']]],['n5',[[0,'They were following'],[3,'*the hat.*']]],['w2',[[0,'Sit.']]]];
const CUT=[...Object.values(AT),FEND];
const caption=t=>{for(const [id,P] of CAP){const a=SAY.find(q=>q[0]===id)[1],l=LN[id];for(let i=0;i<P.length;i++){const s=a+(l.wd[P[i][0]]||0)-.02,e=i+1<P.length?a+l.wd[P[i+1][0]]-.02:Math.min(a+l.d+.3,...CUT.filter(q=>q>a+l.d-.05));if(t<s||t>=e||SAY.some(z=>z[1]>a&&t>=z[1]-.02))continue;
 const big=P[i][2]||0,z=[82,104,190][big];c.font=`700 ${z}px Talk`;c.textAlign='left';c.lineJoin='round';const seg=P[i][1].split('*').map((w,j)=>[w,j%2]).filter(q=>q[0]),w=seg.reduce((x,q)=>x+c.measureText(q[0]).width,0);
 at(540,1530,()=>{const m=Math.min(1,960/w);c.scale(m,m);for(const pass of [0,1]){let x=-w/2;for(const [q,y] of seg){if(pass){c.fillStyle=y?'#ffd84d':'#fff';c.fillText(q,x,0)}else{c.strokeStyle=INK;c.lineWidth=[22,26,40][big];c.strokeText(q,x,0)}x+=c.measureText(q).width}}},0,.95+.05*EZ.o(cl((t-s)/.08)))}}};
// camera: world point in the middle of the picture, zoom, tilt; hit = shake after a bang
const shot=(x,y,z,f,r=0)=>{c.save();c.translate(540,960);c.rotate(r);c.scale(z,z);c.translate(-x,-y);f({x,y,z});c.restore()};
const hit=(t,a,s=14,d=.32)=>{const u=t-a;return u<0||u>d?0:Math.sin(u*70)*s*(1-u/d)**2};
const thud=(t,a,h=40,d=.3)=>{const u=(t-a)/d;return u<0||u>1?0:-Math.sin(u*Math.PI)*h};
const PH=.1;// hand on the brow
const sal=(n,yw=.4)=>{const g=CH[n];return [-g.W*(.93-.1*Math.abs(yw)),-g.len-g.H*(g.lead?.42:.36),'flat',-.62,-1]};
const attn=n=>({A:rest(n,-1,8,0,'flat'),B:rest(n,1,-8,0,'flat'),hp:-.15});
// marching or walking: hands swing against the feet
const swing=(n,x,S0,dir,a=52)=>{const g=CH[n],p=Math.cos((x*dir/S0)*6.283)*a*dir,y=-g.len+34+(g.arm[0]+g.arm[1])*.95;return {A:[-g.sh-4-p,y-Math.abs(p)*.22,'fist',null,1],B:[g.sh+4+p,y-Math.abs(p)*.22,'fist',null,-1]}};
const backHead=(x,y,s)=>at(x,y,()=>{const g=CH.so;S('M-96,420 C-92,140 -88,40 -46,-8 L46,-8 C88,40 92,140 96,420Z','#3f5f92',7);S('M-50,-20 L50,-20 L62,14 Q0,34 -62,14Z','#a9342f',6);S(headPath(g,2,0),g.sk,7);mane(g,1,{id:'bk',a0:-118,a1:118,v:12,curl:13,e:[[-.84,-.3],[-.6,-.14],[-.3,-.1],[0,-.14],[.3,-.1],[.6,-.14],[.84,-.3]],len:16,st:40});at(0,g.hy,()=>HAT.krat(g,0,900),0,g.hs,1)},0,s);
const chairB=(x,y)=>{S(RR(x-104,y-330,208,350,26),'#6e4526',7.5);S(RR(x-78,y-302,156,200,18),'#8d5f3a',6)};

const kf=(t,...K)=>{let v=K[0][1];for(let i=1;i<K.length;i++){const [a,b,d,e='s']=K[i];if(t<a)break;v=lp(v,b,EZ[e](cl((t-a)/d)))}return v};
const now=T=>{let s=SH[0];for(const q of SH)if(T>=AT[q[0]]-1e-6)s=q;return [s,T-AT[s[0]]]};
const frame=T=>{FT=T;if(cv.width!==1080){cv.width=1080;cv.height=1920}c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.fillStyle='#000';c.fillRect(0,0,1080,1920);const [s,u]=now(T);c.save();NEW[s[0]](u);c.restore();{const g=c.createRadialGradient(540,900,620,540,960,1240);g.addColorStop(0,'rgba(24,12,8,0)');g.addColorStop(1,'rgba(24,12,8,.4)');c.fillStyle=g;c.fillRect(0,0,1080,1920)}caption(T)};
const TL={end:FEND};
const T_=q=>{const [a,b]=q.split('+');return AT[a]+ +(b||0)};// 'c4+.5' = half a second into shot c4
