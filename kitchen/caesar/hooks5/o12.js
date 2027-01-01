// opening version 3: no watch, nobody asks for the nose, live horse
{
// moods for this film: every joke gets its own face
Object.assign(EM,{terror:{es:1.32,ps:.38,lid:-.1,bt:-1,br:8,mo:.5,mw:1.35,ms:-.8,sw:1,hat:14},confuse:{b2:20,bt:.15,lid:.45,ms:-.25,mw:.8,hr:9,lx:6},realize:{es:1.18,ps:.72,lid:-.05,br:15,bt:-.1,ms:-.1,mw:.7},suspect:{bt:.7,lid:1.12,b2:12,ms:-.35,mw:.8,hr:-3,lx:-17},exhaust:{lid:1.22,bt:-.75,ms:-.7,mo:.14,hy:9,hr:5,dy:5},embar:{ms:.45,mw:1.4,lid:.35,bt:-.8,lx:19,ly:-3,sw:.8},falsec:{ms:.95,mw:1.3,lid:.75,b2:15,bt:-.2,hr:-5,hy:-4},devast:{bt:-1.25,lid:.35,es:1.1,ps:1.15,ms:-1.5,mw:1.25,hy:7,dy:4},blank:{lid:1.02,ms:-.05,mw:.8,bt:0,lx:10,ly:0},shout:{bt:.9,es:1.12,ps:.7,lid:0,mw:1.45,ms:-.8},relief:{lid:1.9,ms:.7,bt:-.7,br:6,mw:1.1,hy:5},calmx:{lid:1.1,bt:.55,ms:-.12,mw:.85,hr:-2},proudm:{ms:1,mw:1.25,lid:1.85,bt:-.5,br:8,hr:-6}});
Object.assign(SOFT,{exhaust:14,devast:16,relief:12,calmx:12,blank:8,suspect:9,proudm:9});
useP('aur jb jb2 jb3 jk jc mar pu1 pu2 te1 da1 da2 da3 doc do2 gen sul sen cas gau ver gua cou');
addP('mrs',{b:'general',c:'#3a5a8a',am:'#b8a06a',hair:'short',hc:'#9a948a',sk:'#e0ab84',old:1,n:'s1',F:{lid:.7,bt:.8,ms:-.6},m:[572,600,34],bw:18,bags:1});useP('mrs');
useP('ra rb rc',1.35);useS('swordI table1 street2');TL.dur=49.6;CO.VT='rb';CO.RE='sen';HANDS.jm=0;
// grown-up Caesar in uniform: the same head, a general's body
OLD.jm=()=>{const z=czParts();return[BODYS.general({c:'#a3242c',am:'#d9b45a',sk:'#f2d3bb'}),z.skull,0,z.defs+DEF2.replace('<defs>','<defs>')]};CH.jm=CH.jc;NOSE.jm=NOSE.jc;useP('jm');CO.JC='jc jm';
// the wreath slips to the side
{const o=OLD.jb3;OLD.jb4=()=>{const z=o(),cr=openCrown(),a=cr.indexOf('<path d="M306,470'),far=cr.slice(0,a),m='fill="#33261f"/>',near=cr.slice(cr.lastIndexOf(m)+m.length),W=s=>`<g transform="translate(26 34) rotate(15 470 330)">${s}</g>`;if(!z[1].includes(far.trim())||!z[1].includes(near.trim()))throw Error('wreath');return[z[0],z[1].replace(far.trim(),'').replace(near.trim(),()=>W(far+near)),z[2],z[3]]}}useP('jb4');
const J={n:1},JW={n:1,w:1},JB3={n:1,w:1,b:1};let TILT=0,NOAUR=0;
{const p0=per;per=function(n,t,p){if(NOAUR&&n==='aur')return;if(TILT&&n==='jb'){const k=SP.jb3_s;SP.jb3_s=SP.jb4_s;try{p0(n,t,p)}finally{SP.jb3_s=k}return}p0(n,t,p)}}
TL.K=[];const SN0=['ra','rb','rc'];
Object.assign(EM,{push:{lid:1.75,ms:-.9,mw:1.3,bt:1.3,sw:1,hy:6,grit:1,mo:.35},yell:{es:1.2,ps:.55,lid:0,bt:1.1,mw:1.5,ms:-.8,hy:-6},ready:{lid:.3,ms:.8,mw:1.2,bt:.5,es:1.06,sw:.6},dazed:{lid:1.1,b2:16,ms:-.5,mw:1.1,mo:.12,ps:.8},sneer:{lid:1.1,ms:.55,bt:.3,b2:14},hold:{lid:1.85,ms:.95,mw:1.35,bt:-.5,sw:.5},hope:{ms:.8,mw:1.2,lid:.45,bt:-1,b2:8,es:1.04}});
const TB=3.5,LB=TB+.85,LD=TB+.62;
MD('aur',0,'push',1.62,'yell',2.62,'push',TB,'shock',TB+1.2,'relief',26,'happy',28.2,'shock',30.25,'worry',31.75,'shock',33,'calmx',35,'suspect',38,'calmx');
MD('doc',0,'falsec',1.66,'terror',2.45,'ready',TB-.03,'terror',LD,'dead',5.4,'dazed',6.9,'dead',7.6,'realize',7.95,'terror',9.6,'happy',11.1,'laugh',11.6,'happy',15.7,'happy',17.1,'falsec',18.9,'happy',20.5,'shock',21.7,'angry');
MD('do2',22.35,'relief',22.95,'confuse',23.25,'realize',23.55,'dead',28.2,'shock',29,'worry',30.25,'terror',31.3,'dead',33,'worry',34.7,'shock',35.6,'suspect',39.9,'shock');
MD('da1',0,'worry',1.7,'shock',2.4,'worry',TB,'terror',5,'happy',8,'worry',9.6,'proud');MD('da2',11.9,'proud',12.75,'confuse',13.15,'realize',13.6,'terror',14.45,'devast',17,'terror',17.45,'hold',17.98,'realize',18.35,'devast');
MD('da3',17.95,'realize',18.4,'devast',20.1,'shout',21.7,'suspect',22.4,'realize',23.2,'embar',24.9,'devast',26.1,'hope',28.25,'realize',29.0,'dead',30.25,'shock',30.95,'terror',31.35,'devast',33,'dead',34.7,'terror',35.9,'shock',36.6,'realize',38.3,'dead',40,'dead',40.5,'devast');
MD('jb',0,'blank',14.9,'blank',15.25,'suspect',15.55,'blank');MD('gen',34,'terror',36.1,'yell',38,'exhaust',41.5,'angry',44.5,'suspect',45.15,'realize',45.6,'terror',45.95,'dead',46.3,'devast');for(const n of SN0)MD(n,41,'proud');
CO.DO='doc do2';CO.FA='da1 da2 da3';CO.GE='gen';
const SN=SN0;
const Cam=(t,a,b,t0,d,f,r=0)=>{const k=IO((t-t0)/d);cam(mix(a[0],b[0],k),mix(a[1],b[1],k),mix(a[2],b[2],k),f,r)};
const PACS=[[19.5,20.75],[70.7,72.5]];const pk=t=>{for(const [a,b] of [])if(t>a&&t<b+.2)return t<b?1-E3((t-a)/.2):BK(t,b,6);return 1};
const poof=(u,x,y,s=1)=>{if(u<0||u>.42)return;const k=u/.42;for(let i=0;i<9;i++){const a=i/9*6.283+.3,r=(40+120*E3(k))*s;al(1-k*k,()=>shape(()=>c.arc(x+Math.cos(a)*r,y+Math.sin(a)*r*.8,(34*(1-k)+8)*s,0,7),'#fffaf0',5*s))}if(k<.35)al(1,()=>shape(()=>{for(let i=0;i<16;i++){const a=i/16*6.283,q=(i%2?100:55)*s;i?c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q):c.moveTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.closePath()},'#fff3c0',6*s))};
const pedestal=()=>{shade(1420,1012,140,.3);const g=gL(1320,0,1520,0,[0,'#cbb894'],[.35,'#fff8e6'],[1,'#c0ab86']);shape(()=>c.rect(1328,862,184,150),g,7);for(const x of [1360,1396,1444,1480])line(()=>{c.moveTo(x,890);c.lineTo(x,982)},5,'#b9a27a');shape(()=>c.rect(1312,848,216,30),g,7);shape(()=>c.rect(1312,988,216,28),g,7)};
const furn=(k=3)=>{if(k>1){shade(1215,790,150,.25);at(1215,735,()=>IT.table[2](0));at(1165,622,()=>IT.pot[2](1),0,.8);at(1262,622,()=>IT.pot[2](0),0,.8)}if(k>2){shade(1660,842,70,.25);at(1660,765,()=>IT.chair[2](0),0,1,1)}};
const rm=()=>{D('room');furn()};

const clipP=(L,f)=>{c.save();c.beginPath();poly(L);c.clip();f();c.restore()};
const star=(u,x,y,s=1)=>{if(u<0||u>.3)return;const k=K(u,0,3);al(1-IO((u-.16)/.14),()=>{shape(()=>{for(let i=0;i<20;i++){const a=i/20*6.283+.1,q=(i%2?330:180)*s*k;i?c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q*.85):c.moveTo(x+Math.cos(a)*q,y+Math.sin(a)*q*.85)}c.closePath()},'#fff3c0',9);shape(()=>{for(let i=0;i<20;i++){const a=i/20*6.283+.1,q=(i%2?210:120)*s*k;i?c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q*.85):c.moveTo(x+Math.cos(a)*q,y+Math.sin(a)*q*.85)}c.closePath()},'#f5b23c',0)})};
const dust=(t,x,y,n=6,s=1,col='#d9c79a')=>{for(let i=0;i<n;i++){const a=((t*1.7+i/n)%1);puff(x+Math.sin(i*5.3)*60*s-a*80*s,y-a*16,a,1.7*s,col)}};
const so=(t,i,x,y,s,o={})=>{const h=o.go?Math.abs(Math.sin(t*(o.hz||9)+i*1.3))*(o.hop||40)*s:0;if(!o.noSh)shade(x,y,150*s,.24);if(o.spear)at(x+(o.f?-1:1)*-120*s,y-h,()=>{line(()=>{c.moveTo(0,-40*s);c.lineTo(0,-1240*s)},16*s);line(()=>{c.moveTo(0,-40*s);c.lineTo(0,-1240*s)},9*s,'#94673f');shape(()=>poly([[0,-1370*s],[34*s,-1235*s],[-34*s,-1235*s]]),'#dfe2dc',6*s)},(o.go?Math.sin(t*9+i)*.05:0));
 per(SN[i%3],t,{x,y:y-h,s,f:o.f,r:o.r??(o.go?Math.sin(t*(o.hz||9)+i*1.3)*4:0),off:i*.77,mute:o.mute??1,look:o.look,bd:o.bd,far:o.far,near:o.near,mod:o.mod,nt:o.nt,ft:o.ft})};
const SCR=q=>{q.mo=.85+.15*Math.sin(T*22);q.es=1.26;q.ps=.5;q.bt=-1;q.lid=-.1;q.sw=1};
// soldiers far away are small ready pictures
const BK_=['bk0','bk1','bk2'];const bake=()=>{[0,1,2].forEach(i=>{const q=.5,k=document.createElement('canvas');k.width=1100*q;k.height=1300*q;const o=c;c=k.getContext('2d');c.scale(q,q);c.translate(75,160);per(SN[i],0,{x:475,y:1084,s:1,f:1,still:'proud',near:0,far:[740,470,-20,0,0],mod:q=>{q.mo=.55;q.lid=.2}});c=o;lad('bk'+i,k,[-550,-1244,1100,1300],q)})};
const PLX=1180,PLY=668;
const ROWS=[...Array(15)].map((_,r)=>{const k=r/14;return{y:642+300*Math.pow(k,1.7),s:.062+.30*Math.pow(k,1.35)}});
const bottle=(s=1)=>at(0,0,()=>{line(()=>{c.moveTo(0,120);c.lineTo(0,-130)},20);line(()=>{c.moveTo(0,120);c.lineTo(0,-130)},11,'#94673f');at(0,-330,()=>{shape(()=>c.roundRect(-92,-120,184,320,44),gL(-92,0,92,0,[0,'#cfe3ee'],[.3,'#ffffff'],[1,'#a9c4d4']),9);c.save();c.beginPath();c.roundRect(-86,-20,172,214,38);c.fillStyle='#fff6e0';c.fill();c.restore();for(let i=0;i<4;i++)line(()=>{c.moveTo(34,10+i*42);c.lineTo(78,10+i*42)},7,'#b8323c');shape(()=>c.roundRect(-100,-160,200,52,14),'#e3b740',8);shape(()=>{c.moveTo(-58,-160);c.bezierCurveTo(-50,-200,-24,-196,-22,-236);c.bezierCurveTo(-20,-262,20,-262,22,-236);c.bezierCurveTo(24,-196,50,-200,58,-160);c.closePath()},'#f2b98f',8);al(.7,()=>line(()=>{c.moveTo(-60,-70);c.lineTo(-60,120)},16,'#fff'))})},0,s);
const cushion=(s=1)=>at(0,0,()=>{shape(()=>{c.moveTo(-110,-30);c.quadraticCurveTo(0,-62,110,-30);c.quadraticCurveTo(130,10,104,36);c.quadraticCurveTo(0,56,-104,36);c.quadraticCurveTo(-130,10,-110,-30)},gL(0,-50,0,50,[0,'#c8404a'],[1,'#8a1f2c']),7);for(const x of [-112,112])shape(()=>c.arc(x,34,11,0,7),'#e3b740',5);c.save();c.translate(-580,-606-62);pacOn();c.restore();al(.5+.2*Math.sin(T*5),()=>{for(let i=0;i<8;i++){const a=i/8*6.283+T*.4;line(()=>{c.moveTo(Math.cos(a)*84,-62+Math.sin(a)*64);c.lineTo(Math.cos(a)*112,-62+Math.sin(a)*86)},7,'#ffe08a')}})},0,s);
const pacOn=()=>{at(580,606,()=>{shape(()=>{c.moveTo(-50,-4);c.bezierCurveTo(-48,-38,-18,-30,0,-24);c.bezierCurveTo(18,-30,48,-38,50,-4);c.bezierCurveTo(48,34,18,30,0,26);c.bezierCurveTo(-18,30,-48,34,-50,-4)},'#3fa7b8',6.5);line(()=>c.arc(0,22,19,-.3,3.45),12);line(()=>c.arc(0,22,19,-.3,3.45),6,'#f6d873');shape(()=>c.ellipse(0,2,17,14,0,0,7),'#f6d873',5.5)})};
const throne=(t,hz,o={})=>{const Y=PLY-Math.abs(Math.sin(t*hz))*10;
 for(const [j,d] of [[0,-170],[1,-58],[2,58],[1,170]])so(t,j,PLX+d,960,.44,{f:1,go:1,hz,hop:20,look:[PLX,200],near:[330,300,-10,0,'o'],far:[640,300,-10,0,'o'],nt:1,ft:2,mod:q=>{if(o.fr)o.fr(q);else{q.mo=.3;q.sw=.8;q.grit=j===1?1:0}}});
 at(PLX,Y,()=>{shape(()=>c.rect(-250,0,500,38),gL(0,0,0,38,[0,'#ffe08a'],[.5,'#e3b740'],[1,'#a87a24']),8);for(let i=0;i<9;i++)shape(()=>c.arc(-220+i*55,19,8,0,7),i%2?'#b8323c':'#3fa7b8',4);shape(()=>{c.moveTo(-108,0);c.bezierCurveTo(-140,-190,-70,-250,0,-262);c.bezierCurveTo(70,-250,140,-190,108,0);c.closePath()},gL(-110,0,110,0,[0,'#8a1f2c'],[.5,'#c8404a'],[1,'#8a1f2c']),8);line(()=>{c.moveTo(-88,-6);c.bezierCurveTo(-114,-170,-58,-222,0,-232);c.bezierCurveTo(58,-222,114,-170,88,-6)},7,'#e3b740')});
 per('jb',t,{W:JB3,pac:1,x:PLX,y:Y+4,s:.5,f:o.f??1,look:o.look||[400,700],r:Math.sin(t*hz)*1.5,mod:o.jm,far:o.fr?undefined:[740,700+Math.sin(t*5)*30,-10]})};
// whole army. t0 = the time at which everybody freezes
const army=(t,o={})=>{const fz=o.fz&&t>o.fz,tt=fz?o.fz:t,hz=7;D('field');
 ROWS.forEach((R,r)=>{const sp=R.s*330,n=Math.ceil(2200/sp)+2,sh=(tt*260*R.s+r*sp*.37)%(sp*3),by=Math.abs(Math.sin(tt*hz+r*.5))*52*R.s;for(let i=-3;i<n;i++){const x=-80+i*sp-sh+sp*3;if(r>8&&x<700&&!o.all)continue;const ph=Math.sin(tt*hz+r*.5+i)*.05;if((i+r)%3===0&&r>3)line(()=>{c.moveTo(x-120*R.s,R.y-by);c.lineTo(x-120*R.s,R.y-by-1300*R.s)},Math.max(2,13*R.s),'#7a5230');at(x,R.y-by,()=>D(BK_[((i%3)+3+r)%3],0,0,R.s),ph)}});
 if(fz){}
 const Fq=fz?q=>{q.es=1.25;q.ps=.5;q.bt=-1;q.lid=-.1;q.mo=0;q.grit=0;q.ms=-.7;q.sw=1;q.px=-15}:null;
 throne(tt,hz,{fr:Fq,...(o.th||{})});
 // in front: the holy bottle and the holy pacifier
 const st=fz?Math.sin(t*9)*3:0,ch=q=>{const b=Math.max(0,Math.sin((t-47.8)*6.283+.4));if(Fq)Fq(q);else{q.mo=.2+b*.6;q.bt=-.5}};
 so(tt,0,1640,1050,.6,{f:1,go:1,hz,look:[300,500],mod:ch,far:[700,520,-20,()=>bottle(.95),0],near:[560,640,10],ft:2});
 so(tt,2,860,1050,.6,{f:1,go:1,hz,look:fz?[200,400]:[820,800],r:fz?st-7:undefined,mod:fz?ch:q=>{q.lid=1.9;q.ms=.6;q.bt=-.5},near:[520,800,20],far:[770,790,20,()=>at(-30,-30,()=>cushion(1)),0],ft:2,nt:1})};
const laurel=s=>at(0,0,()=>{for(let i=0;i<9;i++){const a=-1.5+i*.36;for(const z of [-1,1])at(Math.cos(a)*62,Math.sin(a)*24,()=>shape(()=>{c.moveTo(0,0);c.quadraticCurveTo(14,-16,44,0);c.quadraticCurveTo(14,14,0,0)},i%2?'#ecc24e':'#cf9f34',4),a+1.57+z*.5)}},0,s);

const V=(x,y)=>loc({x:470,y:868,s:.56,r:-52},x,y);
// long arm in the picture with a hand at the end
const armW=(x0,y0,x,y,sag,col,m,a)=>{line(()=>{c.moveTo(x0,y0);c.quadraticCurveTo((x0+x)/2,(y0+y)/2+sag,x,y)},9);at(x,y,()=>{c.scale(.62,.62);hand10(0,0,a??Math.atan2(y-y0-sag,x-x0),col,m)})};
const potFly=(t,t0,x,y,vx,vy,w,i,Y=985)=>{const u=t-t0;if(u<0){at(x,y,()=>IT.pot[2](i),0,.8);return}const g=2300,T1=(-vy+Math.sqrt(vy*vy+2*g*(Y-y)))/g,k=Math.min(u,T1),X=x+vx*k,Z=y+vy*k+g*k*k/2;if(u<T1)at(X,Z-44,()=>at(0,44,()=>IT.pot[2](i),0,.8),w*k);else{const col=i?'#4f9a96':'#cf7a3c',q=u-T1;for(let j=0;j<8;j++){const a=-2.9+j*.38,v=180+((j*73)%7)*40,z=Math.min(q,.42),px=X+Math.cos(a)*v*z,py=Math.min(Y+10,Y+Math.sin(a)*v*z+900*z*z);at(px,py,()=>shape(()=>poly([[-13,-9],[10,-13],[15,7],[-6,12]]),col,4.5),j+z*9)}puff(X,Y,q/.4,1.3,'#e6d2b4')}};
const pedW=t=>{const r=jolt(t,LB,.055,15,3.4);at(1420,1014,()=>at(-1420,-1014,pedestal),r)};
const sitB=(t,W,o={})=>{const r=jolt(t,LB,3.2,15,3.4);per('jb',t,{W,pac:1,x:1420-jolt(t,LB,8,15,3.4),y:850,s:.52,f:1,r,bd:jolt(t,LB,34,13,4.5),look:[1100,560],mod:q=>{q.sy*=1+jolt(t,LB,-.24,22,6)+(o.sy||0);if(o.mod)o.mod(q)},...o.p})};
// ---------- 1 birth
const birth=t=>{const sp=t>=TB,e=sp?0:t<1.55?.75+.5*Math.sin(t*4):t<2.6?.5:.5+1.7*IO((t-2.5)/.9),hop=sp?0:Math.abs(Math.sin(t*23))*e*5;
 sh5(t,e*2+30*Math.exp(-Math.max(0,t-TB)*8)*(sp?1:0)+12*Math.exp(-Math.max(0,t-LD)*9)*(t>LD?1:0),()=>{D('room');shade(1215,790,150,.25);at(1215,735,()=>IT.table[2](0),jolt(t,TB+.3,.09,20,5));potFly(t,TB+.24,1165,622,210,-760,9,1);potFly(t,TB+.3,1262,622,420,-980,-11,0);pedW(t);
 // the father bites his nails, is blown away, comes back
 shade(1085,962,112);act('da1',t,{x:1085,y:960,s:.6,f:t<LB?1:0,look:t<TB?[560,800]:[1420,760],nt:t<TB,ft:t<TB?0:undefined,hdx:0},[[0,{near:[520,612,40,0,0,-1,-60],bd:6}],[.5,{dy:-12},.1],[.62,{dy:0},.1],[1.65,{bd:-28,sy:1.05},.16],[2.35,{bd:16,sy:1,dx:-20},.3],[2.9,{sy:.92,bd:28},.4],[TB+.02,{bd:-78,sy:1.06,near:[250,520,-20,0,'o',-2,0],far:[790,420,-20,0,'o',-.8,0],r:12,dx:40},.12],[TB+.3,{r:-7,bd:42},.3],[TB+.62,{r:0,bd:-10,dx:10},.3],[TB+1.1,{bd:0,near:[280,620,-10,0,'o',-2],far:[740,600,-10,0,'o',-.7]},.25],[TB+1.9,{near:N0,far:F0,dx:0},.4,'s']]);
 // bed hops before the bang
 c.save();c.translate(0,-hop);c.rotate(sp?jolt(t,TB,-.035,18,5):0);
 bed9(t,{big:sp?mix(2.3,-1.35,BK(t,TB,7)):.5+.35*Math.max(0,Math.sin(t*5.2))+1.7*IO((t-2.6)/.85)+Math.sin(t*41)*.09*e,sh:Math.min(2.2,e*1.3),flap:sp&&t<TB+1.1?Math.sin(cl((t-TB)/.6)*Math.PI)*1.6:0,hd:t<1.55?Math.sin(t*26)*3+14*IO(t/.9):t<2.6?-16+Math.sin(t*33)*4:sp?jolt(t,TB,34,11,3):12+Math.sin(t*30)*3,bd:sp?jolt(t,TB,-30,11,3):t<1.55?10:-16,look:t<2.6?[1000,500]:sp?[1420,600]:[640,800],near:0,far:0});c.restore();
 // her hand pulls the doctor to her
 const gr=t<1.5?0:t<1.64?E3((t-1.5)/.14):t<2.35?1:1-IO((t-2.35)/.16);
 // doctor
 const a=cl((t-TB)/.07),fz=t>TB+.07&&t<TB+.15?1:0,b=cl((t-TB-.15)/.47),fl=t>TB+.15,X=fl?mix(900,1640,1-Math.pow(1-b,1.5)):870,Y=fl?mix(1012,1055,b)-Math.sin(b*Math.PI)*300:1012;
 if(!fl)shade(870,1014,130);else if(t<5.6)shade(X+60,1052,150,.2);
 const WB=Math.sin(t*9)*IO((t-2.55)/.2);
 const doc=()=>act('doc',t,{x:X,y:Y,s:.66,f:1,look:t<1.55?[420,820]:t<2.35?[330,640]:t<TB?[640,860]:undefined,r:fl?b*445+(b>=1?jolt(t,LD,-14,17,6):0):0,mod:q=>{if(t>LD&&t<5.5){q.px=Math.cos(t*13)*13;q.py=Math.sin(t*13)*11}}},
  [[0,{bd:22,near:[250,700,-20,0,'o',2.9],far:[720,690,-20,0,'o',-.5]}],[.35,{near:[260,620,-20,0,'o',2.9],dy:-14},.14],[.5,{near:[250,710,-20,0,'o',2.9],dy:0},.14],[.95,{near:[260,620,-20,0,'o',2.9],dy:-14},.14],[1.1,{near:[250,710,-20,0,'o',2.9],dy:0},.14],[1.6,{dx:-170,bd:72,r:-9,far:[820,560,-20,0,'o',-.6],near:[240,560,-20,0,'o',-2.4],sy:1.05},.15],[1.8,{dx:-176,bd:64,sy:.98},.2,'e'],[2.36,{dx:14,bd:-34,r:6,sy:1.03},.2],[2.58,{dx:0,bd:30,r:0,sy:.88,near:[190,760,-10,0,'o',2.6],far:[780,760,-10,0,'o',.4]},.18],[TB,{sy:.72,bd:-60},.07,'l'],[TB+.15,{sy:1.08,bd:-50,near:[190,520,-20,0,'o',-2],far:[820,540,-20,0,'o',-.6]},.08],[LD,{sy:.94,bd:0,near:[260,760,-20,0,'o'],far:[740,760,-20,0,'o']},.2,'e']]);
 c.save();if(!fl&&t>2.55&&t<TB){const w=Math.sin(t*12)*26;c.translate(w,-Math.abs(Math.sin(t*12))*9)}if(t<5.62)doc();c.restore();
 if(gr>0)armW(372,742,mix(430,668,gr),mix(700,808,gr)+Math.sin(t*30)*3,-26,'#dba57f',0,.2);
 // baby
 if(sp){const bb=cl((t-TB-.15)/(LB-TB-.15)),hold=t<TB+.15,bx=hold?mix(650,770,a):mix(770,1420,bb),by=hold?mix(880,800,a):mix(800,850,bb)-Math.sin(bb*Math.PI)*470;if(bb<1)per('jb',t,{W:{},pac:.1,x:bx,y:by,s:.52,f:1,r:hold?-82:-82-638*bb,bd:bb<1?-22:0,near:0,far:0,look:[960,500],mod:q=>{q.sy*=hold?mix(1.15,.8,a):1.1}});else{shade(1420,850,82,.28);sitB(t,{},{p:{pac:t<TB+1.25?0:BK(t,TB+1.25,6),look:t<4.9?[960,500]:[1560,760]}})}}
 if(t>TB+.04&&t<TB+.34)star(t-TB-.04,770,790,1);puff(650,850,(t-TB)/.5,3.6,'#fff');puff(1420,852,(t-LB)/.4,1.9,'#e6d2b4');puff(1680,1050,(t-LD)/.5,3.2,'#e6d2b4')})};
// the doctor comes up behind the pedestal
const DX=1655;
const rise=t=>{D('room');shade(1215,790,150,.25);at(1215,735,()=>IT.table[2](0));const h=E3((t-5.35)/.25);
 act('doc',t,{x:DX,y:1014,s:.66,f:1,look:t<6.7?[1420,690]:t<7.7?[1420,690]:[1560,1200],mod:q=>{if(t<6.2){q.px=Math.sin(t*9)*12;q.b2=18}}},[[0,{dy:560,r:10,far:0,hd:-12}],[5.75,{dy:130,r:-9,hd:14},.45],[6.1,{dy:40,r:6,hd:-8},.35],[6.4,{dy:0,r:0,hd:0},.3],[6.55,{bd:16},.3],[7.55,{bd:-10,hd:-5},.3],[7.95,{bd:-26,hd:6,near:[220,600,-20,0,'o',-2.3]},.25]]);
 pedestal();shade(1420,850,82,.28);sitB(t,{},{p:{look:t<6.9?[1100,560]:t<7.7?[1640,600]:[960,500],f:1}});
 if(t>5.35){const q=Math.sin(t*38)*3;armW(DX-70,mix(1100,850,IO((t-5.7)/.5)),mix(1545,1502,h)+q*.6,mix(1010,842,h)+q,30,'#e8bb96',0,2.9)}};
// ---------- 2 family
const PX=1420;
const show=(t,n,W,L,o={})=>{rm2();if(o.back)o.back();pedestal();shade(PX,850,82,.28);act(n,t,{x:DX,y:1012,s:.66,f:1,look:o.look||[PX,690],ft:o.ft,nt:o.nt},o.nf?L.map(k=>[k[0],{...k[1],far:0},...k.slice(2)]):L);if(o.mid)o.mid();per('jb',t,{W,pac:1,x:PX,y:850,s:.52,f:1,look:o.jl||[1100,620],r:o.jr||0,mod:q=>{q.sy*=1+(o.jy||0)}});if(o.front)o.front()};
const rm2=()=>{D('room');shade(1215,790,150,.25);at(1215,735,()=>IT.table[2](0))};
const LB1=[[0,{near:[330,760,20,0,0,2.2],far:[560,760,20,0,0,1]}],[9.8,{sy:.93,bd:10},.15],[9.95,{sy:1.03,bd:30,near:[400,700,10,0,'o',-2],far:[530,700,10,0,'o',-1]},.25],[10.4,{r:-3,hd:9},.35,'s'],[10.8,{r:2,hd:-5},.35,'s'],[11.25,{bd:52,r:-3},.2]];
const nose1=t=>{const k=t<11.2?0:t<11.42?E3((t-11.2)/.16):1-IO((t-11.55)/.25),hx=mix(1560,1350,k),hy=mix(790,672,k);show(t,'doc',J,LB1,{nf:k>0,look:[1350,680],jy:t>11.4?jolt(t,11.4,-.1,24,7):0,jr:t>11.4?jolt(t,11.4,-4,20,6):0,front:()=>{if(k>0)armW(1590,830,hx,hy,18,'#e8bb96','p',Math.PI+.25)}})};
const dad=(t,n,L,o={})=>cam(960,o.cy||590,o.z||1.5,()=>{rm2();shade(960,1010,190);act(n,t,{x:960,y:1010,s:.9,look:o.look,ft:o.ft,nt:o.nt,mod:o.mod},L)});
const noseLook=t=>t<12.6?[1700,620]:t<12.95?[1010,760]:t<13.3?[960,500]:t<13.7?[700+Math.floor(t*8)%2*600,700]:t<14.45?[960,1200]:[1700,640];
const nosePat=t=>t>13.25&&t<13.75;
const LN1=[[0,{dy:0,far:[720,560,-20,0,'o',-.6]}],[12.0,{far:[770,520,-20,0,'o',-.3]},.14],[12.15,{far:[720,540,-20,0,'o',-.9]},.14],[12.3,{far:[770,520,-20,0,'o',-.3]},.14],[12.45,{far:[720,600,-10,0,'o',-.6]},.14],[12.6,{far:F0,near:[545,640,50,0,'p',-1.1,-110],hd:-4},.22],[12.95,{near:[556,612,50,0,'p',-1.2,-110],bd:-10},.14],[13.25,{near:[500,590,50,0,'o',-1,-110],far:[640,590,40,0,'o',-1.8,90],bd:-22,sy:1.05},.14],[13.78,{sy:.72,bd:60,dy:120,near:[330,980,0,0,'o',1.6,0],far:[700,980,0,0,'o',1.5,0]},.22],[14.1,{dx:-90,hd:-14},.16],[14.28,{dx:80,hd:14},.18],[14.5,{dx:0,dy:0,sy:1.07,bd:-16,hd:0,near:[200,640,-20,0,'o',-2.4,0],far:[790,640,-20,0,'o',-.6,0]},.2],[14.7,{sy:1,bd:0},.25,'e']];
const nose2=t=>dad(t,'da2',LN1.map(k=>k),{look:noseLook(t),nt:t>12.6&&t<13.78,ft:t>13.25&&t<13.78?2:undefined,mod:q=>{if(nosePat(t))q.hr+=Math.sin(t*48)*3}});
const sniff=t=>cam(1400,690,2.35,()=>{rm2();pedestal();const s=t>15.05&&t<15.3?Math.sin((t-15.05)/.25*3.14):0;shade(PX,850,82,.28);per('jb',t,{W:J,pac:1,x:PX,y:850,s:.52,f:1,look:t<15.25?[1180,560]:[1400,400],hd:t<15.25?-5:0,mod:q=>{q.sy*=1+s*.05;q.hy-=s*10}})});
const hair1=t=>show(t,'doc',J,[[0,{near:N0,far:F0}],[15.85,{bd:-14,near:[250,520,-20,0,'o',-2.2]},.2],[16.25,{bd:34},.25],[16.9,{bd:20,hd:6},.25]],{nf:t>16.2,look:[PX,560],front:()=>{const k=IO((t-16.2)/.2);if(k>0)armW(1590,800,mix(1570,1440,k)+Math.sin(t*11)*26*k,mix(700,540,k),-30,'#e8bb96','o',Math.PI+.4)},jy:t>16.35?-.03+.03*Math.sin(t*22):0});
const HU=17.95,hold2=t=>{const b=t>=HU,w=Math.sin(t*40)*3;dad(t,b?'da3':'da2',[[0,{near:N0,far:F0,bd:0}],[17.12,{sy:.9,bd:12},.1],[17.24,{near:[330,372,-10,0,'o',-.5,-190],far:[640,366,-10,0,'o',-2.6,190],sy:1.06,bd:-10},.13],[17.5,{sy:1,bd:0,hd:-4},.25],[HU,{sy:.93,near:[352,352,-10,0,'o',-.5,-190],far:[620,346,-10,0,'o',-2.6,190]},.08],[18.15,{near:[352,310,-10,0,'o',-.5,-190]},.09],[18.24,{near:[352,346,-10,0,'o',-.5,-190]},.09],[18.33,{far:[620,304,-10,0,'o',-2.6,190]},.09],[18.42,{far:[620,340,-10,0,'o',-2.6,190]},.09],[18.5,{sy:.86,bd:26,hd:8},.5,'s']],{cy:565,nt:1,ft:2,look:t<17.3?[1700,600]:t<HU?[1300,500]:t<18.5?[960,60]:[960,1000]});cam(960,565,1.5,()=>poof(t-HU,965,330,1.4))};
const BP=22.35;
const stopB=t=>{const q=t>=BP,W=q?JB3:JW,k=t<20.05?0:IO((t-20.05)/.34),cv_=t<20.38?0:t<21.95?1:1-IO((t-21.95)/.3),hz=Math.sin(t*36)*2*(t<21.6?1:0),hx=mix(1330,1602,t<20.38?IO((t-20.22)/.16):cv_),hy=mix(690,728,t<20.38?1:cv_)+hz;
 show(t,q?'do2':'doc',W,[[0,{far:[560,760,20,0,0,1],near:[330,760,20,0,0,2.2]}],[19.0,{bd:26,near:[250,640,-10,0,'p',-2.4]},.22],[19.5,{near:[230,560,-10,0,'p',-2]},.2],[20.38,{bd:-52,sy:.95,near:[230,420,-20,0,'o',-2.2],far:[800,480,-20,0,'o',-.7],hd:-8},.1],[20.6,{bd:-38,sy:1},.3,'e'],[21.7,{near:N0,far:F0,bd:-30},.3,'s'],[22.0,{bd:6,hd:0},.35],[22.9,{near:[548,672,60,0,'o',-1.2,-120],bd:10},.25],[23.1,{near:[575,662,60,0,'o',-1.2,-120]},.1],[23.22,{near:[548,676,60,0,'o',-1.2,-120]},.1],[23.34,{near:[575,662,60,0,'o',-1.2,-120]},.1],[23.65,{near:N0,bd:-8,sy:.97},.35,'s']],{look:t<20.3?[PX,600]:t<21.9?[1150,640]:t<22.9?[1120,640]:t<23.3?[1600,1200]:t<24.7?[PX,720]:[1150,640],jl:t<20.3?[1100,620]:t<22.5?[1120,600]:[1660,620],nt:t>22.85,
  back:()=>{if(k<=0)return;shade(1120,1012,120);act('da3',t,{x:mix(620,1120,k),y:1012-(k<1?Math.abs(Math.sin(k*9))*50:0),s:.66,look:t<22.5?[1650,660]:t<23.6?[1660,760]:[PX,690],mod:z=>{if(t>20.35&&t<21.6)z.hr+=Math.sin(t*40)*1.5}},[[0,{bd:44,r:10,far:[800,600,-20,0,'o'],near:[250,480,-20,0,'o',-2]}],[20.38,{bd:58,r:4,sy:1.04,far:0},.12],[21.7,{bd:30,r:0,sy:1},.3],[22.25,{bd:-4,far:F0,near:N0},.3],[22.45,{bd:-22,sy:1.03},.16],[23.1,{bd:0,sy:.94,hd:8},.5,'s']])},
  front:()=>{if(k>=1&&t<22.25)armW(1180,830,hx,hy,-60-40*cv_,'#f0c3a0','o',.1);poof(t-BP,1630,752,.8);poof(t-BP,1410,775,.55)}})};
// ---------- 3 the house
const RF=28.12,WL=30.2,F1=30.52,F2=30.66,F3=30.82,FL=31.1,BD=31.85;
const bird=(t,x,y,f)=>at(x,y,()=>{c.scale(f?-1:1,1);const fl=f===2;shape(()=>{c.moveTo(-34,0);c.quadraticCurveTo(-10,-30,16,-22);c.quadraticCurveTo(40,-20,30,4);c.quadraticCurveTo(10,22,-34,0)},'#5b8fc0',5);shape(()=>{c.moveTo(34,-14);c.lineTo(50,-8);c.lineTo(34,-2)},'#e9a23c',4);shape(()=>c.arc(22,-14,4,0,7),INK,0);const w=t<29.0?Math.sin(t*46)*30:4;shape(()=>{c.moveTo(-8,-8);c.quadraticCurveTo(-26,-20-w,-44,-8-w);c.quadraticCurveTo(-24,6,-4,0)},'#3f6f9e',5);if(t>=29)line(()=>{c.moveTo(-2,8);c.lineTo(-2,20);c.moveTo(8,8);c.lineTo(8,20)},4,'#c9802c')});
const house=t=>{const roof=t<RF,walls=t<WL,hgt=128;D('field');
 if(t<FL){if(walls){if(roof)D('room');else{clipP([[-50,hgt],[1970,hgt],[1970,1140],[-50,1140]],()=>D('room'));box(-50,hgt-10,2020,15,gL(0,hgt-10,0,hgt+5,[0,'#f0dfc0'],[1,'#a88b62']));const k=(t-RF)/.5;if(k<1)c.save(),c.translate(200*k,-720*k*k),c.rotate(k*.22),clipP([[-50,-60],[1970,-60],[1970,hgt],[-50,hgt]],()=>D('room')),c.restore()}}else{clipP([[150,700],[1770,700],[1925,752],[1925,1140],[-5,1140],[-5,752]],()=>D('roomF'));const k=(t-WL)/.34;if(k<1)for(const s of [-1,1]){c.save();c.translate(s*1500*k*k,0);c.rotate(s*k*.12);clipP(s<0?[[-50,hgt],[960,hgt],[960,735],[150,700],[-50,752]]:[[960,hgt],[1970,hgt],[1970,752],[1770,700],[960,700]],()=>D('room'));c.restore()}}}
 furn(t<F1?3:t<F2?1:0);
 if(t<F3){pedestal();per('jb',t,{W:JB3,pac:1,x:1420,y:850,s:.52,f:1,look:t<RF?[780,600]:[1000,560]})}
 const bk=t<BD?0:cl((t-BD)/.18);if(bk<1){NOAUR=bk>0?1:0;c.save();c.translate(bk*bk*2400,0);bed9(t,{big:-1.35,near:0,far:0,hd:jolt(t,RF+.1,-24,10,4),bd:jolt(t,WL,-26,10,4),look:t<RF+.1?[800,600]:t<29.6?[700,-100]:t<BD-.3?[900,500]:[700,900]});c.restore();NOAUR=0}
 if(t>=BD){const u=t-BD,hg=u<.42,g=hg?0:cl((u-.42)/.2),G=g*g;shade(470,1000,150,.25*(.3+.7*G));per('aur',t,{x:mix(560,640,G),y:mix(850,1012,G),s:.62,r:mix(-52,-84,G)+(g>=1?jolt(t,BD+.62,10,16,5):0),sy:1,near:g<1||u<1?[240,520+Math.sin(t*40)*60*(hg?1:0),-20,0,'o']:undefined,far:g<1||u<1?[780,520+Math.cos(t*40)*60*(hg?1:0),-20,0,'o']:undefined,mod:q=>{q.sy*=1+jolt(t,BD+.62,-.2,20,6)},look:u<.2?[960,400]:u<.42?[500,1300]:[960,300]});puff(420,1005,(u-.62)/.45,3.2,'#c9d79a')}
 const drop=t<F3?0:cl((t-F3-.14)/.15),sitY=t<25.85?1010-Math.sin(cl((t-25.6)/.25)*3.14)*50-62*cl((t-25.6)/.25):mix(948,1012,drop*drop);shade(770,1012,125);if(t<F3)at(770,980,()=>{shape(()=>c.rect(-62,0,18,36),'#7a4f2d',6);shape(()=>c.rect(44,0,18,36),'#7a4f2d',6);shape(()=>c.rect(-96,-36,192,36),gL(0,-36,0,0,[0,'#c08a54'],[1,'#8a5a34']),7)},jolt(t,25.86,.06,20,6));
 act('da3',t,{x:770,y:sitY,s:.66,look:t<26.9?[1040,620]:t<RF+.1?[1000,300]:t<29.05?[780,-300]:t<29.6?[770,300]:t<WL?[960,560]:t<F3?[1400,700]:t<BD?[960,560]:[520,900]},[[25,{near:[440,900,30],far:[570,890,30],bd:0}],[25.86,{sy:.84,bd:26},.1],[26.0,{sy:1,bd:20},.4,'e'],[26.85,{far:[770,420,-20,0,'p',-1.3],bd:0,sy:1.04},.25],[27.3,{far:[780,380,-20,0,'p',-1.4]},.12],[27.45,{far:[770,430,-20,0,'p',-1.3]},.12],[RF+.02,{sy:.84,bd:34},.1],[RF+.25,{sy:1.02,bd:-24,far:[770,430,-20,0,'p',-1.3]},.3],[28.95,{sy:.96},.1],[29.3,{far:F0,near:N0,bd:12,sy:.97},.5,'s'],[WL,{sy:.9,bd:-30,near:[220,560,-20,0,'o',-2],far:[780,560,-20,0,'o',-.7]},.12],[WL+.25,{sy:1,bd:16},.3],[F3+.14,{near:[220,420,-20,0,'o',-2],far:[780,420,-20,0,'o',-.7],sy:1.08},.12],[F3+.29,{sy:.74},.07],[F3+.36,{sy:1,near:N0,far:F0,bd:22,hd:6},.4,'e'],[BD+.5,{bd:-20,hd:0},.3]]);
 // a bird finds a place to sit
 if(t>28.45&&t<WL+.9){const k=IO((t-28.45)/.55),fly=t>WL?(t-WL):0,tt=fly?28.5+fly:t;bird(tt,mix(1300,772,k)-fly*900,mix(-60,448,k)-Math.sin(k*3.14)*30-fly*700+(fly?0:Math.sin(t*9)*1.5),t<29.0||fly?1:Math.floor(t*2.2)%2)}
 shade(1060,1012,120);act('do2',t,{x:1060,y:1012,s:.66,f:t<WL+.1?1:t<BD-.1?0:1,look:t<RF?[780,600]:t<29.1?[960,-200]:t<WL?[772,440]:t<BD-.1?[1700,700]:[500,900]},[[25,{near:N0,far:F0}],[RF+.04,{sy:.82,bd:30,near:[330,360,-10,0,'o',-.5,-150],far:[640,360,-10,0,'o',-2.6,150]},.12],[RF+.35,{sy:1.02,bd:-20},.3],[29.1,{near:N0,far:F0,sy:1,bd:10},.35,'s'],[WL+.05,{bd:-46,sy:1.06,near:[200,520,-20,0,'o',-2],far:[790,520,-20,0,'o',-.6]},.14],[F1,{bd:34,dx:12,dy:-26},.12],[F2+.06,{dy:0},.1],[F2+.12,{bd:-20,far:[800,620,-20,0,'p',0]},.16],[F3+.1,{bd:20,dy:-34},.12],[FL+.05,{dy:0,sy:.9},.1],[FL+.2,{sy:1,bd:0,far:F0,near:N0},.35,'e'],[BD+.1,{bd:20},.25]]);
 for(const [a,x,y,s] of [[F1,1215,680,1.7],[F2,1660,760,1.3],[F3,1420,800,2],[F3,770,960,1.1]])poof(t-a,x,y,s);if(t>FL&&t<FL+.5)for(const x of [300,800,1300,1750])puff(x,1030,(t-FL)/.5,3.4,'#d8dfa8')};
const momUp=t=>{D('field');const gr=[[420,300,-.5],[560,288,.4],[350,380,-1],[500,262,.1]];shade(960,1080,300);act('aur',t,{x:960,y:1150,s:1.12,look:t<33.0?[300,700]:[1700,620],over:()=>{for(const [x,y,r] of gr)at(x,y,()=>line(()=>{c.moveTo(0,0);c.quadraticCurveTo(6,-22,0,-46)},8,'#6f9a3c'),r)}},[[0,{dy:900,r:-14,bd:40}],[32.62,{dy:0,r:3,bd:-8},.34],[32.95,{r:0,bd:0,hd:-4},.3,'s'],[33.15,{bd:26,hd:5},.3,'s'],[34.1,{bd:12},.3,'s']])};
// ---------- 4 the horse
const HX=1300;
const rid=(t,ph,o={})=>()=>act('gen',t,{x:402,y:336,s:.62,clip:1010,look:o.look,mute:o.mute,bd:o.bd||0,calm:1},o.L);
const arrive=t=>{const k=cl((t-34.55)/.95),kk=k<.72?k/.72*.8:.8+.2*E3((k-.72)/.28),x=mix(2900,HX,kk)-62*IO((t-39.9)/.35),sk=IO((t-35.05)/.16)*(1-IO((t-35.6)/.2)),go=t<35.25,re=t<35.78?0:t<36.05?E3((t-35.78)/.27):t<36.75?1:1-EZ.i(cl((t-36.75)/.2)),pw=t*17,ld=36.95,ph=t*19,y=1016;
 const close=IO((t-38.05)/.5),lk=t>40.28&&t<40.95?Math.sin((t-40.28)/.67*Math.PI):0;
 sh5(t,(go?4:0)+14*Math.exp(-Math.max(0,t-ld)*9)*(t>ld?1:0),()=>{D('field');
 shade(290,1002,120);act('aur',t,{x:290,y:1000,s:.6,look:[x-300,600]},[[30,{near:[420,800,20,0,0,0],far:[560,800,20,0,0,2.8]}],[35.15,{bd:-26},.14],[35.5,{bd:8},.3],[38.1,{hd:5},.3]]);
 shade(520,972,110);act('do2',t,{x:520,y:966,s:.58,look:[x-320,560]},[[30,{}],[34.7,{bd:20},.2],[35.2,{bd:-60,sy:1.06,near:[220,500,-20,0,'o',-2],far:[790,500,-20,0,'o',-.6]},.14],[35.6,{bd:10,sy:.9,dx:-20},.3],[36.1,{near:[330,700,10,0,'o',-.8],far:[650,700,10,0,'o',-2.3],sy:.86},.2],[37.2,{sy:1,near:N0,far:F0,bd:0},.4,'s'],[40.35,{bd:-24,sy:1.03},.16]]);
 const horse=()=>{shade(x-20,y+2,300,.26*(1-re*.5));LH(t,x,y,.92,{f:1,g:go?'gallop':'idle',g2:sk>0?'skid':re>0?'paw':undefined,k:sk>0?sk:re,ph:go?ph:0,ph2:re>0?pw:0,up:go?Math.max(0,Math.sin(ph+.8))*46:0,pitch:go?Math.sin(ph)*.07:sk*.17,rear:re,nk:go?Math.sin(ph+1.6)*26-10:sk*-60+re*-34+(t>ld?jolt(t,ld,46,13,4)+20*Math.sin(t*2.6)*(1-close):0)-close*34,hr:go?Math.sin(ph+2.2)*.12-.05:sk*-.35+re*(.18+Math.sin(t*23)*.12)+(t>ld?jolt(t,ld,.3,15,4):0)+close*(.16+Math.sin(t*13)*.035*(t<39.8?1:0))-lk*.14,mo:go?.25+.2*Math.sin(ph):re*(.85+.15*Math.sin(t*31))+(t>ld&&t<38?.22+.18*Math.sin(t*11):0)+lk*.5,ear:go?-.5:re*-.4+sk*.4+(t>38.1?.16*Math.sin(t*6):0),tail:go?1.0+Math.sin(ph)*.2:sk*-.5+re*.5+Math.sin(t*4)*.16,flow:go?1:re*.7,pant:t>ld&&t<39,nz:t>ld&&t<38?.5+.5*Math.sin(t*11):close*(.5+.5*Math.sin(t*13)),es:go||re>0||sk>0?1.18:1,pu:go||re>0||sk>0?8:13,px:t>38?6:go?6:0,py:t>38?7:0,lid:lk>.1?.95:t>ld&&t<38?.3:undefined,sq:t>ld?1+jolt(t,ld,-.1,18,6):1,
   rider:rid(t,ph,{bd:(go?30+Math.sin(ph)*18:0),look:t<36?[900,700]:t<38.2?[800+Math.sin(t*6)*500,700]:[900,620],L:[[30,{near:[700,850,40],far:[760,800,20]}],[35.05,{bd:70,sy:.94},.14],[35.5,{bd:-20},.2],[35.82,{bd:36,sy:1.04,far:[800,520,-20,0,'o',-.6]},.2],[36.3,{far:[740,430,-20,0,'o',-1]},.16],[36.5,{far:[820,520,-20,0,'o',-.4]},.16],[ld,{sy:.84,bd:44},.08],[ld+.12,{sy:1,bd:-6,far:[780,560,-20,0,'o',-.5]},.4,'e'],[37.5,{far:[760,800,20]},.3],[38.1,{bd:16,hd:9},.5,'s']]}),
   tg:lk>0?()=>{const L=lk*130;line(()=>{c.moveTo(846,232);c.quadraticCurveTo(900,250,876+L*.45,222-L*.8)},38);line(()=>{c.moveTo(846,232);c.quadraticCurveTo(900,250,876+L*.45,222-L*.8)},28,'#ee7f8c')}:0})};
 const father=()=>{shade(760,1014,125);act('da3',t,{x:760,y:1012,s:.66,look:t<37.9?[x-300,500]:t<40.2?[960,560]:t<40.75?[960,200]:[960,560]},[[30,{}],[34.75,{bd:-10,sy:.95},.2],[35.18,{bd:-74,sy:1.08,near:[200,480,-20,0,'o',-2],far:[790,440,-20,0,'o',-.7],dx:-30},.13],[35.55,{bd:20,dx:-20},.3],[35.85,{sy:.86,bd:-34,near:[330,560,-10,0,'o',-.8],far:[640,520,-10,0,'o',-2]},.2],[ld,{dy:-46,sy:1.05},.1],[ld+.1,{dy:0,sy:.92},.1],[ld+.25,{sy:1,bd:0,near:N0,far:F0,dx:0},.4,'s'],[38.4,{hd:-3},.2],[39.0,{far:[650,640,30,0,'p',-2,60]},.3],[39.7,{far:F0},.35,'s'],[40.32,{sy:.93,hd:-10,bd:-14},.14],[40.6,{sy:1.07,hd:9,bd:8},.3],[40.95,{sy:1,hd:0,bd:0},.5,'e']]);if(t>40.6)for(let i=0;i<3;i++){const u=(t-40.6-i*.12);if(u>0)al(.9,()=>shape(()=>{const X=790+i*26,Y=560+u*90;c.ellipse(X,Math.min(Y,640+i*9),7,11,0,0,7)},'#cfeaf3',4))}};
 father();horse()
 if(go)dust(t,x+220,1020,10,2.1);if(t>35.05&&t<36.1)for(let i=0;i<5;i++)puff(x-260+i*50,1020,cl((t-35.05-i*.07)/.6),3.2,'#d9c79a');puff(x-230,1020,(t-ld)/.45,3,'#d9c79a')})};
// ---------- 5 the army
const HZ=7;
const armyB=t=>{army(t,{})};
const PF=44.95,LF=45.72;
const steal=t=>{army(t,{});const gx=430,gy=1012,s=.72,b=(t-43.9)*HZ,gone=t>=PF;
 if(!gone){const lo=t>44.45&&t<44.78?1:0;shade(gx,gy,230);LH(t,gx,gy,s,{g:'prance',ph:b,up:Math.abs(Math.sin(b))*16,nk:-16+Math.sin(b*2)*18,hr:-.1+Math.sin(b*2+.6)*.1-lo*.1,ear:.18,tail:.35+Math.sin(b)*.3,sm:1,es:1.1,pu:15,px:lo?-15:10,py:lo?-6:-6,br:6,lid:lo?.05:.1,rider:rid(t,b,{mute:1,look:t<44.45?[1180,560]:t<44.8?[gx+150,640]:[1180,560],bd:Math.sin(b*2)*6,L:[[40,{near:[700,850,40],far:[760,800,20]}],[44.4,{bd:30,hd:10},.2],[44.8,{bd:-6,hd:0},.15]]})})}
 else{const f=cl((t-45.52)/.2),y=mix(gy-262,gy,f*f);shade(gx-20,gy+2,f<1?60:96);act('gen',t,{x:gx-20,y,s:.62*.72,calm:1,look:t<45.12?[1180,560]:t<45.5?[gx-20,1500]:t<46.1?[960,560]:[1180,700]},[[40,{near:[640,880,40],far:[700,850,40]}],[PF+.1,{hd:12,bd:10},.16],[45.34,{near:[200,520,-20,0,'o',-2],far:[790,520,-20,0,'o',-.7],hd:0,bd:0,sy:1.08},.1],[LF,{sy:.66},.06],[LF+.06,{sy:1,near:[260,800,0,0,'o'],far:[720,800,0,0,'o']},.5,'e'],[46.2,{near:N0,far:F0,bd:24,hd:8},.4,'s']]);if(t>45.34&&t<45.52)0;puff(gx-20,gy,(t-LF)/.45,2.2,'#d9c79a')}poof(t-PF,gx-20,gy-230,1.8)};
const proudH=t=>{const b=(t-46.5)*HZ*1.05,x=mix(620,1010,(t-46.5)/3),wink=t>48.35&&t<48.75;D('field');for(let i=0;i<9;i++)so(t,i,120+i*230-((t-46)*60),800,.4,{f:0,go:1,hz:HZ,look:[1900,500],mod:q=>{q.mo=.25+.5*Math.max(0,Math.sin(t*12+i))}});shade(x,1032,330);
 LH(t,x,1030,1.05,{g:'prance',ph:b,up:Math.abs(Math.sin(b))*26,pitch:Math.sin(b*2)*.02,nk:-22+Math.sin(b*2+.5)*16,hr:-.16+Math.sin(b*2+1.2)*.09,ear:.1+Math.sin(b*2)*.1,tail:.5+Math.sin(b)*.35,flow:.5,sm:1,lid:wink?1:t>48.1?.35:.62,px:t>48.1?-6:8,py:t>48.1?4:-3,pu:13,br:wink?-4:5,over:()=>at(704,2,()=>laurel(.85),.35)});
 for(let i=0;i<5;i++)so(t,i+1,60+i*470-((t-46.5)*40),1100,.5,{f:0,go:1,hz:HZ,look:[x,500],far:[740,470+Math.sin(t*HZ*2+i)*50,-20,0,'o'],mod:q=>{q.mo=.3+.4*Math.max(0,Math.sin(t*12+i));q.ms=.8}})};
// ---------- the film
CP={a2:[960,985,130],a5:[700,985],f3:[960,985,112],o1:[960,985,112],w1:[960,150,130],m2:[960,985,120]};
film([
[0,t=>cam(250,690,2.5,()=>birth(t),.03)],
[.85,t=>cam(560,700,1.5,()=>birth(t))],
[1.62,t=>cam(520,700,1.9,()=>birth(t))],
[2.38,t=>cam(760,650,1.28,()=>birth(t))],
[3.28,t=>cam(660,760,2.0,()=>birth(t))],
[TB+.05,t=>cam(960,540,1.04,()=>birth(t))],
[4.95,t=>cam(1500,690,1.66,()=>birth(t))],
[5.3,t=>cam(1520,690,1.66,()=>rise(t))],
[8.62,t=>cam(1416,690,2.3,()=>{rm2();al(.62*IO((t-8.62)/.1),()=>box(0,-30,1920,1140,'#1a0d14'));pedestal();glow(1416,640,420,'255,214,120',.55);sitB(t,{},{p:{look:[1416,520]}})},-.03)],
[9.65,t=>cam(1500,650,1.66,()=>nose1(t))],
[11.9,nose2],[14.9,sniff],
[15.72,t=>cam(1500,650,1.66,()=>hair1(t))],
[17.1,hold2],
[18.95,t=>cam(1400,650,1.5,()=>stopB(t))],
[22.85,t=>cam(1560,680,2.0,()=>stopB(t))],
[24.9,t=>cam(1400,650,1.5,()=>stopB(t))],
[25.5,t=>cam(880,640,1.3,()=>house(t))],
[28.05,house],
[28.75,t=>cam(790,560,1.7,()=>house(t))],
[30.05,house],
[32.6,momUp],
[34.45,t=>cam(960,560,1.04,()=>arrive(t))],
[36.0,t=>cam(1150,480,1.25,()=>arrive(t))],
[38.0,t=>cam(880,600,1.62,()=>arrive(t))],
[41.35,t=>{const k=E3((t-41.38)/.45);cam(mix(1180,960,k),mix(560,540,k),mix(3,1,k),()=>armyB(t))}],
[42.6,t=>cam(1600,700,1.8,()=>armyB(t))],
[43.25,t=>cam(850,800,1.9,()=>armyB(t))],
[43.9,t=>cam(520,700,1.6,()=>steal(t))],
[46.5,proudH]
]);FA=[];LN.w1.p=[[0,'CAESAR!',1],[.32,'',0]];
READY=boot().then(()=>{lad('room',mkBirth(),[0,-30,1920,1140],2);lad('roomF',mkRoom({...ROOMS9.villaP,frames:[],things:[]}),[0,-30,1920,1140],2);lad('field',mkField(),[0,-30,1920,1140],2);bake()});
}
