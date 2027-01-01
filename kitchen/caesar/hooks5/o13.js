// opening version 4: stolen voice, sandal, school, title
{
// moods for this film: every joke gets its own face
Object.assign(EM,{terror:{es:1.32,ps:.38,lid:-.1,bt:-1,br:8,mo:.5,mw:1.35,ms:-.8,sw:1,hat:14},confuse:{b2:20,bt:.15,lid:.45,ms:-.25,mw:.8,hr:9,lx:6},realize:{es:1.18,ps:.72,lid:-.05,br:15,bt:-.1,ms:-.1,mw:.7},suspect:{bt:.7,lid:1.12,b2:12,ms:-.35,mw:.8,hr:-3,lx:-17},exhaust:{lid:1.22,bt:-.75,ms:-.7,mo:.14,hy:9,hr:5,dy:5},embar:{ms:.45,mw:1.4,lid:.35,bt:-.8,lx:19,ly:-3,sw:.8},falsec:{ms:.95,mw:1.3,lid:.75,b2:15,bt:-.2,hr:-5,hy:-4},devast:{bt:-1.25,lid:.35,es:1.1,ps:1.15,ms:-1.5,mw:1.25,hy:7,dy:4},blank:{lid:1.02,ms:-.05,mw:.8,bt:0,lx:10,ly:0},shout:{bt:.9,es:1.12,ps:.7,lid:0,mw:1.45,ms:-.8},relief:{lid:1.9,ms:.7,bt:-.7,br:6,mw:1.1,hy:5},calmx:{lid:1.1,bt:.55,ms:-.12,mw:.85,hr:-2},proudm:{ms:1,mw:1.25,lid:1.85,bt:-.5,br:8,hr:-6}});
Object.assign(SOFT,{exhaust:14,devast:16,relief:12,calmx:12,blank:8,suspect:9,proudm:9});
useP('aur jb jb2 jb3 jk jc mar pu1 pu2 te1 da1 da2 da3 doc do2 gen sul sen cas gau ver gua cou');
addP('mrs',{b:'general',c:'#3a5a8a',am:'#b8a06a',hair:'short',hc:'#9a948a',sk:'#e0ab84',old:1,n:'s1',F:{lid:.7,bt:.8,ms:-.6},m:[572,600,34],bw:18,bags:1});useP('mrs');
useP('ra rb rc',1.35);useS('swordI table1 street2');TL.dur=95;CO.VT='rb';CO.RE='sen';HANDS.jm=0;
// grown-up Caesar in uniform: the same head, a general's body
OLD.jm=()=>{const z=czParts();return[BODYS.general({c:'#a3242c',am:'#d9b45a',sk:'#f2d3bb'}),z.skull,0,z.defs+DEF2.replace('<defs>','<defs>')]};CH.jm=CH.jc;NOSE.jm=NOSE.jc;useP('jm');CO.JC='jc jm';
// the wreath slips to the side
{const o=OLD.jb3;OLD.jb4=()=>{const z=o(),cr=openCrown(),a=cr.indexOf('<path d="M306,470'),far=cr.slice(0,a),m='fill="#33261f"/>',near=cr.slice(cr.lastIndexOf(m)+m.length),W=s=>`<g transform="translate(26 34) rotate(15 470 330)">${s}</g>`;if(!z[1].includes(far.trim())||!z[1].includes(near.trim()))throw Error('wreath');return[z[0],z[1].replace(far.trim(),'').replace(near.trim(),()=>W(far+near)),z[2],z[3]]}}useP('jb4');
const J={n:1},JW={n:1,w:1},JB3={n:1,w:1,b:1};let TILT=0,NOAUR=0;
// she has just had a baby: loose, messy hair that belongs to the head
addP('aul',{...PEOPLE.aur,back:undefined});OLD.aul=()=>{const z=human(PEOPLE.aul),C='#3d2719';return[z.body,S2('M330,330 C250,372 226,470 214,560 C202,640 168,690 150,742 C182,744 204,730 218,712 C212,760 192,800 176,832 C220,830 254,800 272,764 C276,800 268,832 258,858 C310,836 342,780 346,716 C352,640 340,560 372,470Z',C,{sh:'#1d110a',sw:26,inside:ln('M320,392 C270,460 262,560 244,650 C236,690 222,720 208,752 M338,440 C300,520 306,620 290,720 C286,750 280,780 274,806 M262,470 C246,540 240,600 214,668',4,'#6a4a34')})+z.skull+ln('M470,262 C520,232 560,236 590,262 M440,268 C420,236 388,228 356,246 M604,318 C626,344 630,376 618,404',7,C)+ln('M560,300 C574,330 572,356 560,382',6,C),0,DEF2]};useP('aul');
{const p1=per;per=function(n,t,p){if(n!=='aur')return p1(n,t,p);const a=SP.aur_b,b=SP.aur_s;SP.aur_b=SP.aul_b;SP.aur_s=SP.aul_s;try{p1(n,t,p)}finally{SP.aur_b=a;SP.aur_s=b}}}
{const p0=per;per=function(n,t,p){if(NOAUR&&n==='aur')return;if(TILT&&n==='jb'){const k=SP.jb3_s;SP.jb3_s=SP.jb4_s;try{p0(n,t,p)}finally{SP.jb3_s=k}return}p0(n,t,p)}}
TL.K=[];const SN0=['ra','rb','rc'];
Object.assign(EM,{push:{lid:1.75,ms:-.9,mw:1.3,bt:1.3,sw:1,hy:6,grit:1,mo:.35},yell:{es:1.2,ps:.55,lid:0,bt:1.1,mw:1.5,ms:-.8,hy:-6},ready:{lid:.3,ms:.8,mw:1.2,bt:.5,es:1.06,sw:.6},dazed:{lid:1.1,b2:16,ms:-.5,mw:1.1,mo:.12,ps:.8},sneer:{lid:1.1,ms:.55,bt:.3,b2:14},hold:{lid:1.85,ms:.95,mw:1.35,bt:-.5,sw:.5},hope:{ms:.8,mw:1.2,lid:.45,bt:-1,b2:8,es:1.04}});
const TB=3.5,LB=TB+.85,LD=TB+.62;
MD('aur',0,'push',1.62,'yell',2.62,'push',TB,'shock',TB+1.2,'relief',27.9,'happy',30.1,'shock',32.15,'worry',33.65,'shock',34.9,'calmx',36.9,'suspect',39.9,'calmx');
MD('doc',0,'falsec',1.66,'terror',2.45,'ready',TB-.03,'terror',LD,'dead',5.4,'dazed',6.9,'dead',7.6,'realize',7.95,'terror',9.6,'happy',11.1,'laugh',11.6,'happy',15.7,'happy',17.1,'falsec',18.9,'happy',20.5,'shock',21.7,'angry');
MD('do2',22.35,'relief',22.95,'confuse',23.25,'realize',23.55,'dead',25.05,'confuse',25.65,'terror',30.1,'shock',30.9,'worry',32.15,'terror',33.2,'dead',34.9,'worry',36.6,'shock',37.5,'suspect',41.8,'shock');
MD('da1',0,'worry',1.7,'shock',2.4,'worry',TB,'terror',5,'happy',8,'worry',9.6,'proud');MD('da2',11.9,'proud',12.75,'confuse',13.15,'realize',13.6,'terror',14.45,'devast',17,'terror',17.45,'hold',17.98,'realize',18.35,'devast');
MD('da3',17.95,'realize',18.4,'devast',20.1,'shout',21.7,'suspect',22.4,'realize',23.2,'embar',24.9,'suspect',26.08,'terror',27.3,'devast',28,'hope',30.15,'realize',30.9,'dead',32.15,'shock',32.85,'terror',33.25,'devast',34.9,'dead',36.6,'terror',37.8,'shock',38.5,'realize',40.2,'dead',41.9,'dead',42.4,'devast');
MD('jb',0,'blank',14.9,'blank',15.25,'suspect',15.55,'blank');MD('gen',35.9,'terror',38,'yell',39.9,'exhaust',43.4,'angry',46.4,'suspect',47.05,'realize',47.5,'terror',47.85,'dead',48.2,'devast');for(const n of SN0)MD(n,42.9,'proud');
MD('aur',51,'suspect',53.7,'calmx',64,'calmx',66.2,'soft');MD('jb',51,'blank',64,'flat',65.1,'devast',66.15,'blank');for(const n of SN0)MD(n,51.4,'shock',58.8,'terror');MD('gen',58.8,'terror');
MD('da3',58.8,'terror',66.3,'worry');MD('da2',66.5,'realize');MD('da1',67.0,'happy',67.9,'shock',68.4,'confuse');MD('do2',58.8,'terror',66.3,'worry');MD('doc',67.3,'happy',67.66,'angry',67.84,'yell',68.6,'proud');
MD('te1',60,'worry',72.4,'terror',74,'falsec',75.4,'worry',76.2,'shock',76.9,'think',77.4,'terror',79.3,'falsec',81,'dead',84.7,'worry',85.5,'falsec',86.7,'terror');MD('jk',60,'blank',75.5,'blank',81,'blank',87.5,'smug');MD('mar',60,'worry',81.1,'smug',81.85,'confuse',82.2,'realize',82.6,'terror');MD('pu1',60,'worry');MD('pu2',60,'worry');MD('jm',60,'smug');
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
const BK_=['bk0','bk1','bk2'];const bake=()=>{for(const V of ['bk','bm'])[0,1,2].forEach(i=>{const q=.5,k=document.createElement('canvas');k.width=1100*q;k.height=1300*q;const o=c;c=k.getContext('2d');c.scale(q,q);c.translate(75,160);per(SN[i],0,{x:475,y:1084,s:1,f:1,still:'proud',near:0,far:V==='bk'?[760,360,-20,0,0]:[740,640,-20,0,0],mod:q=>{q.mo=V==='bk'?.75:.05;q.lid=V==='bk'?.1:.5}});c=o;lad(V+i,k,[-550,-1244,1100,1300],q)})};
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
 ROWS.forEach((R,r)=>{const sp=R.s*330,n=Math.ceil(2200/sp)+2,sh=(tt*260*R.s+r*sp*.37)%(sp*3),by=Math.abs(Math.sin(tt*hz+r*.5))*52*R.s;for(let i=-3;i<n;i++){const x=-80+i*sp-sh+sp*3;if(r>8&&x<700&&!o.all)continue;const ph=Math.sin(tt*hz+r*.5+i)*.05;if((i+r)%3===0&&r>3)line(()=>{c.moveTo(x-120*R.s,R.y-by);c.lineTo(x-120*R.s,R.y-by-1300*R.s)},Math.max(2,13*R.s),'#7a5230');at(x,R.y-by,()=>D((!fz&&Math.sin(tt*6.283+r*.35+((i*i)%5)*.25)>-.1?'bk':'bm')+((i%3)+3+r)%3,0,0,R.s),ph)}});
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
const show=(t,n,W,L,o={})=>{rm2();if(o.back)o.back();pedestal();shade(PX,850,82,.28);act(n,t,{x:DX,y:1012,s:.66,f:1,look:o.look||[PX,690],ft:o.ft,nt:o.nt,mod:o.sil?mute:undefined},o.nf?L.map(k=>[k[0],{...k[1],far:0},...k.slice(2)]):L);if(o.mid)o.mid();per('jb',t,{W,pac:1,x:PX,y:850,s:.52,f:1,look:o.jl||[1100,620],r:o.jr||0,mod:q=>{q.sy*=1+(o.jy||0)}});if(o.front)o.front()};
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
const BV=24.78,mute=q=>{if(T>BV+.25&&T<27.3){q.mo=.15+.55*Math.abs(Math.sin(T*9.5))*(Math.sin(T*3.1)>-.6?1:.1);q.mw=1.2}};
const word7=t=>{const k=cl((t-BV)/.42);if(k<=0||k>=1)return;const x=mix(1590,1392,k),y=mix(700,690,k)-Math.sin(k*3.14)*130;at(x,y,()=>words('BILL',0,0,64,1,{c:'#ffd95e'}),-.3+k*1.2,mix(1.1,.35,k*k))};
const stopB=t=>{const q=t>=BP,W=q?JB3:JW,k=t<20.05?0:IO((t-20.05)/.34),cv_=t<20.38?0:t<21.95?1:1-IO((t-21.95)/.3),hz=Math.sin(t*36)*2*(t<21.6?1:0),hx=mix(1330,1602,t<20.38?IO((t-20.22)/.16):cv_),hy=mix(690,728,t<20.38?1:cv_)+hz;
 show(t,q?'do2':'doc',W,[[0,{far:[560,760,20,0,0,1],near:[330,760,20,0,0,2.2]}],[19.0,{bd:26,near:[250,640,-10,0,'p',-2.4]},.22],[19.5,{near:[230,560,-10,0,'p',-2]},.2],[20.38,{bd:-52,sy:.95,near:[230,420,-20,0,'o',-2.2],far:[800,480,-20,0,'o',-.7],hd:-8},.1],[20.6,{bd:-38,sy:1},.3,'e'],[21.7,{near:N0,far:F0,bd:-30},.3,'s'],[22.0,{bd:6,hd:0},.35],[22.9,{near:[548,672,60,0,'o',-1.2,-120],bd:10},.25],[23.1,{near:[575,662,60,0,'o',-1.2,-120]},.1],[23.22,{near:[548,676,60,0,'o',-1.2,-120]},.1],[23.34,{near:[575,662,60,0,'o',-1.2,-120]},.1],[23.58,{near:N0,bd:-8,sy:.97},.3,'s'],[24.0,{far:[800,640,-20,0,'p',-.5]},.25],[BV+.02,{sy:1.06,bd:-16,far:F0},.1],[BV+.2,{sy:1,bd:0},.3,'e'],[25.6,{near:[520,760,50,0,'o',-1.1,-100],far:[600,760,40,0,'o',-2,70],bd:-6},.25],[26.3,{bd:22,hd:6},.25],[26.7,{bd:-16,hd:-6},.3]],{look:t>25.1&&t<25.7?[1600,1200]:t>=25.7&&t<26.6?[PX,690]:t<20.3?[PX,600]:t<21.9?[1150,640]:t<22.9?[1120,640]:t<23.3?[1600,1200]:t<24.7?[PX,720]:[1150,640],jl:t<20.3?[1100,620]:t<22.5?[1120,600]:[1660,620],nt:t>22.85,ft:t>25.6?2:undefined,sil:1,
  back:()=>{if(k<=0)return;shade(1120,1012,120);act('da3',t,{nt:t>26.1,ft:t>26.1?2:undefined,x:mix(620,1120,k),y:1012-(k<1?Math.abs(Math.sin(k*9))*50:0),s:.66,look:t<22.5?[1650,660]:t<23.6?[1660,760]:[PX,690],mod:z=>{if(t>20.35&&t<21.6)z.hr+=Math.sin(t*40)*1.5}},[[0,{bd:44,r:10,far:[800,600,-20,0,'o'],near:[250,480,-20,0,'o',-2]}],[20.38,{bd:58,r:4,sy:1.04,far:0},.12],[21.7,{bd:30,r:0,sy:1},.3],[22.25,{bd:-4,far:F0,near:N0},.3],[22.45,{bd:-22,sy:1.03},.16],[23.1,{bd:0,sy:.94,hd:8},.5,'s'],[BV+.5,{hd:0,sy:1},.2],[26.1,{near:[536,662,60,0,'o',-.9,-110],far:[640,655,40,0,'o',-2.2,90],sy:.95,bd:-18},.22]])},
  front:()=>{if(k>=1&&t<22.25)armW(1180,830,hx,hy,-60-40*cv_,'#f0c3a0','o',.1);poof(t-BP,1630,752,.8);poof(t-BP,1410,775,.55);word7(t)},jy:t>BV+.4?jolt(t,BV+.4,-.14,20,6):0})};
// ---------- 3 the house
const RF=30.02,WL=32.1,F1=32.42,F2=32.56,F3=32.72,FL=33,BD=33.75;
const bird=(t,x,y,f)=>at(x,y,()=>{c.scale(f?-1:1,1);const fl=f===2;shape(()=>{c.moveTo(-34,0);c.quadraticCurveTo(-10,-30,16,-22);c.quadraticCurveTo(40,-20,30,4);c.quadraticCurveTo(10,22,-34,0)},'#5b8fc0',5);shape(()=>{c.moveTo(34,-14);c.lineTo(50,-8);c.lineTo(34,-2)},'#e9a23c',4);shape(()=>c.arc(22,-14,4,0,7),INK,0);const w=t<30.9?Math.sin(t*46)*30:4;shape(()=>{c.moveTo(-8,-8);c.quadraticCurveTo(-26,-20-w,-44,-8-w);c.quadraticCurveTo(-24,6,-4,0)},'#3f6f9e',5);if(t>=30.9)line(()=>{c.moveTo(-2,8);c.lineTo(-2,20);c.moveTo(8,8);c.lineTo(8,20)},4,'#c9802c')});
const house=t=>{const roof=t<RF,walls=t<WL,hgt=128;D('field');
 if(t<FL){if(walls){if(roof)D('room');else{clipP([[-50,hgt],[1970,hgt],[1970,1140],[-50,1140]],()=>D('room'));box(-50,hgt-10,2020,15,gL(0,hgt-10,0,hgt+5,[0,'#f0dfc0'],[1,'#a88b62']));const k=(t-RF)/.5;if(k<1)c.save(),c.translate(200*k,-720*k*k),c.rotate(k*.22),clipP([[-50,-60],[1970,-60],[1970,hgt],[-50,hgt]],()=>D('room')),c.restore()}}else{clipP([[150,700],[1770,700],[1925,752],[1925,1140],[-5,1140],[-5,752]],()=>D('roomF'));const k=(t-WL)/.34;if(k<1)for(const s of [-1,1]){c.save();c.translate(s*1500*k*k,0);c.rotate(s*k*.12);clipP(s<0?[[-50,hgt],[960,hgt],[960,735],[150,700],[-50,752]]:[[960,hgt],[1970,hgt],[1970,752],[1770,700],[960,700]],()=>D('room'));c.restore()}}}
 furn(t<F1?3:t<F2?1:0);
 if(t<F3){pedestal();per('jb',t,{W:JB3,pac:1,x:1420,y:850,s:.52,f:1,look:t<RF?[780,600]:[1000,560]})}
 const bk=t<BD?0:cl((t-BD)/.18);if(bk<1){NOAUR=bk>0?1:0;c.save();c.translate(bk*bk*2400,0);bed9(t,{big:-1.35,near:0,far:0,hd:jolt(t,RF+.1,-24,10,4),bd:jolt(t,WL,-26,10,4),look:t<RF+.1?[800,600]:t<31.5?[700,-100]:t<BD-.3?[900,500]:[700,900]});c.restore();NOAUR=0}
 if(t>=BD){const u=t-BD,hg=u<.42,g=hg?0:cl((u-.42)/.2),G=g*g;shade(470,1000,150,.25*(.3+.7*G));per('aur',t,{x:mix(560,640,G),y:mix(850,1012,G),s:.62,r:mix(-52,-84,G)+(g>=1?jolt(t,BD+.62,10,16,5):0),sy:1,near:g<1||u<1?[240,520+Math.sin(t*40)*60*(hg?1:0),-20,0,'o']:undefined,far:g<1||u<1?[780,520+Math.cos(t*40)*60*(hg?1:0),-20,0,'o']:undefined,mod:q=>{q.sy*=1+jolt(t,BD+.62,-.2,20,6)},look:u<.2?[960,400]:u<.42?[500,1300]:[960,300]});puff(420,1005,(u-.62)/.45,3.2,'#c9d79a')}
 const drop=t<F3?0:cl((t-F3-.14)/.15),sitY=t<27.75?1010-Math.sin(cl((t-27.5)/.25)*3.14)*50-62*cl((t-27.5)/.25):mix(948,1012,drop*drop);shade(770,1012,125);if(t<F3)at(770,980,()=>{shape(()=>c.rect(-62,0,18,36),'#7a4f2d',6);shape(()=>c.rect(44,0,18,36),'#7a4f2d',6);shape(()=>c.rect(-96,-36,192,36),gL(0,-36,0,0,[0,'#c08a54'],[1,'#8a5a34']),7)},jolt(t,27.76,.06,20,6));
 act('da3',t,{x:770,y:sitY,s:.66,look:t<28.8?[1040,620]:t<RF+.1?[1000,300]:t<30.95?[780,-300]:t<31.5?[770,300]:t<WL?[960,560]:t<F3?[1400,700]:t<BD?[960,560]:[520,900]},[[26.9,{near:[440,900,30],far:[570,890,30],bd:0}],[27.76,{sy:.84,bd:26},.1],[27.9,{sy:1,bd:20},.4,'e'],[28.75,{far:[770,420,-20,0,'p',-1.3],bd:0,sy:1.04},.25],[29.2,{far:[780,380,-20,0,'p',-1.4]},.12],[29.35,{far:[770,430,-20,0,'p',-1.3]},.12],[RF+.02,{sy:.84,bd:34},.1],[RF+.25,{sy:1.02,bd:-24,far:[770,430,-20,0,'p',-1.3]},.3],[30.85,{sy:.96},.1],[31.2,{far:F0,near:N0,bd:12,sy:.97},.5,'s'],[WL,{sy:.9,bd:-30,near:[220,560,-20,0,'o',-2],far:[780,560,-20,0,'o',-.7]},.12],[WL+.25,{sy:1,bd:16},.3],[F3+.14,{near:[220,420,-20,0,'o',-2],far:[780,420,-20,0,'o',-.7],sy:1.08},.12],[F3+.29,{sy:.74},.07],[F3+.36,{sy:1,near:N0,far:F0,bd:22,hd:6},.4,'e'],[BD+.5,{bd:-20,hd:0},.3]]);
 // a bird finds a place to sit
 if(t>30.35&&t<WL+.9){const k=IO((t-30.35)/.55),fly=t>WL?(t-WL):0,tt=fly?28.5+fly:t;bird(tt,mix(1300,772,k)-fly*900,mix(-60,448,k)-Math.sin(k*3.14)*30-fly*700+(fly?0:Math.sin(t*9)*1.5),t<30.9||fly?1:Math.floor(t*2.2)%2)}
 shade(1060,1012,120);act('do2',t,{x:1060,y:1012,s:.66,f:t<WL+.1?1:t<BD-.1?0:1,look:t<RF?[780,600]:t<31?[960,-200]:t<WL?[772,440]:t<BD-.1?[1700,700]:[500,900]},[[26.9,{near:N0,far:F0}],[RF+.04,{sy:.82,bd:30,near:[330,360,-10,0,'o',-.5,-150],far:[640,360,-10,0,'o',-2.6,150]},.12],[RF+.35,{sy:1.02,bd:-20},.3],[31,{near:N0,far:F0,sy:1,bd:10},.35,'s'],[WL+.05,{bd:-46,sy:1.06,near:[200,520,-20,0,'o',-2],far:[790,520,-20,0,'o',-.6]},.14],[F1,{bd:34,dx:12,dy:-26},.12],[F2+.06,{dy:0},.1],[F2+.12,{bd:-20,far:[800,620,-20,0,'p',0]},.16],[F3+.1,{bd:20,dy:-34},.12],[FL+.05,{dy:0,sy:.9},.1],[FL+.2,{sy:1,bd:0,far:F0,near:N0},.35,'e'],[BD+.1,{bd:20},.25]]);
 for(const [a,x,y,s] of [[F1,1215,680,1.7],[F2,1660,760,1.3],[F3,1420,800,2],[F3,770,960,1.1]])poof(t-a,x,y,s);if(t>FL&&t<FL+.5)for(const x of [300,800,1300,1750])puff(x,1030,(t-FL)/.5,3.4,'#d8dfa8')};
const momUp=t=>{D('field');const gr=[[420,300,-.5],[560,288,.4],[350,380,-1],[500,262,.1]];shade(960,1080,300);act('aur',t,{x:960,y:1150,s:1.12,look:t<34.9?[300,700]:[1700,620],over:()=>{for(const [x,y,r] of gr)at(x,y,()=>line(()=>{c.moveTo(0,0);c.quadraticCurveTo(6,-22,0,-46)},8,'#6f9a3c'),r)}},[[0,{dy:900,r:-14,bd:40}],[34.52,{dy:0,r:3,bd:-8},.34],[34.85,{r:0,bd:0,hd:-4},.3,'s'],[35.05,{bd:26,hd:5},.3,'s'],[36,{bd:12},.3,'s']])};
// ---------- 4 the horse
const HX=1300;
const rid=(t,ph,o={})=>()=>act('gen',t,{x:402,y:336,s:.62,clip:1010,look:o.look,mute:o.mute,bd:o.bd||0,calm:1},o.L);
const arrive=t=>{const k=cl((t-36.45)/.95),kk=k<.72?k/.72*.8:.8+.2*E3((k-.72)/.28),x=mix(2900,HX,kk)-62*IO((t-41.8)/.35),sk=IO((t-36.95)/.16)*(1-IO((t-37.5)/.2)),go=t<37.15,re=t<37.68?0:t<37.95?E3((t-37.68)/.27):t<38.65?1:1-EZ.i(cl((t-38.65)/.2)),pw=t*17,ld=38.85,ph=t*19,y=1016;
 const close=IO((t-39.95)/.5),lk=t>42.18&&t<42.85?Math.sin((t-42.18)/.67*Math.PI):0;
 sh5(t,(go?4:0)+14*Math.exp(-Math.max(0,t-ld)*9)*(t>ld?1:0),()=>{D('field');
 shade(290,1002,120);act('aur',t,{x:290,y:1000,s:.6,look:[x-300,600]},[[31.9,{near:[420,800,20,0,0,0],far:[560,800,20,0,0,2.8]}],[37.05,{bd:-26},.14],[37.4,{bd:8},.3],[40,{hd:5},.3]]);
 shade(520,972,110);act('do2',t,{x:520,y:966,s:.58,look:[x-320,560]},[[31.9,{}],[36.6,{bd:20},.2],[37.1,{bd:-60,sy:1.06,near:[220,500,-20,0,'o',-2],far:[790,500,-20,0,'o',-.6]},.14],[37.5,{bd:10,sy:.9,dx:-20},.3],[38,{near:[330,700,10,0,'o',-.8],far:[650,700,10,0,'o',-2.3],sy:.86},.2],[39.1,{sy:1,near:N0,far:F0,bd:0},.4,'s'],[42.25,{bd:-24,sy:1.03},.16]]);
 const horse=()=>{shade(x-20,y+2,300,.26*(1-re*.5));LH(t,x,y,.92,{f:1,g:go?'gallop':'idle',g2:sk>0?'skid':re>0?'paw':undefined,k:sk>0?sk:re,ph:go?ph:0,ph2:re>0?pw:0,up:go?Math.max(0,Math.sin(ph+.8))*46:0,pitch:go?Math.sin(ph)*.07:sk*.17,rear:re,nk:go?Math.sin(ph+1.6)*26-10:sk*-60+re*-34+(t>ld?jolt(t,ld,46,13,4)+20*Math.sin(t*2.6)*(1-close):0)-close*34,hr:go?Math.sin(ph+2.2)*.12-.05:sk*-.35+re*(.18+Math.sin(t*23)*.12)+(t>ld?jolt(t,ld,.3,15,4):0)+close*(.16+Math.sin(t*13)*.035*(t<41.7?1:0))-lk*.14,mo:go?.25+.2*Math.sin(ph):re*(.85+.15*Math.sin(t*31))+(t>ld&&t<39.9?.22+.18*Math.sin(t*11):0)+lk*.5,ear:go?-.5:re*-.4+sk*.4+(t>40?.16*Math.sin(t*6):0),tail:go?1.0+Math.sin(ph)*.2:sk*-.5+re*.5+Math.sin(t*4)*.16,flow:go?1:re*.7,pant:t>ld&&t<40.9,nz:t>ld&&t<39.9?.5+.5*Math.sin(t*11):close*(.5+.5*Math.sin(t*13)),es:go||re>0||sk>0?1.18:1,pu:go||re>0||sk>0?8:13,px:t>39.9?6:go?6:0,py:t>39.9?7:0,lid:lk>.1?.95:t>ld&&t<39.9?.3:undefined,sq:t>ld?1+jolt(t,ld,-.1,18,6):1,
   rider:rid(t,ph,{bd:(go?30+Math.sin(ph)*18:0),look:t<37.9?[900,700]:t<40.1?[800+Math.sin(t*6)*500,700]:[900,620],L:[[31.9,{near:[700,850,40],far:[760,800,20]}],[36.95,{bd:70,sy:.94},.14],[37.4,{bd:-20},.2],[37.72,{bd:36,sy:1.04,far:[800,520,-20,0,'o',-.6]},.2],[38.2,{far:[740,430,-20,0,'o',-1]},.16],[38.4,{far:[820,520,-20,0,'o',-.4]},.16],[ld,{sy:.84,bd:44},.08],[ld+.12,{sy:1,bd:-6,far:[780,560,-20,0,'o',-.5]},.4,'e'],[39.4,{far:[760,800,20]},.3],[40,{bd:16,hd:9},.5,'s']]}),
   tg:lk>0?()=>{const L=lk*130;line(()=>{c.moveTo(846,232);c.quadraticCurveTo(900,250,876+L*.45,222-L*.8)},38);line(()=>{c.moveTo(846,232);c.quadraticCurveTo(900,250,876+L*.45,222-L*.8)},28,'#ee7f8c')}:0})};
 const father=()=>{shade(760,1014,125);act('da3',t,{x:760,y:1012,s:.66,look:t<39.8?[x-300,500]:t<42.1?[960,560]:t<42.65?[960,200]:[960,560]},[[31.9,{}],[36.65,{bd:-10,sy:.95},.2],[37.08,{bd:-74,sy:1.08,near:[200,480,-20,0,'o',-2],far:[790,440,-20,0,'o',-.7],dx:-30},.13],[37.45,{bd:20,dx:-20},.3],[37.75,{sy:.86,bd:-34,near:[330,560,-10,0,'o',-.8],far:[640,520,-10,0,'o',-2]},.2],[ld,{dy:-46,sy:1.05},.1],[ld+.1,{dy:0,sy:.92},.1],[ld+.25,{sy:1,bd:0,near:N0,far:F0,dx:0},.4,'s'],[40.3,{hd:-3},.2],[40.9,{far:[650,640,30,0,'p',-2,60]},.3],[41.6,{far:F0},.35,'s'],[42.22,{sy:.93,hd:-10,bd:-14},.14],[42.5,{sy:1.07,hd:9,bd:8},.3],[42.85,{sy:1,hd:0,bd:0},.5,'e']]);if(t>42.5)for(let i=0;i<3;i++){const u=(t-42.5-i*.12);if(u>0)al(.9,()=>shape(()=>{const X=790+i*26,Y=560+u*90;c.ellipse(X,Math.min(Y,640+i*9),7,11,0,0,7)},'#cfeaf3',4))}};
 father();horse()
 if(go)dust(t,x+220,1020,10,2.1);if(t>36.95&&t<38)for(let i=0;i<5;i++)puff(x-260+i*50,1020,cl((t-36.95-i*.07)/.6),3.2,'#d9c79a');puff(x-230,1020,(t-ld)/.45,3,'#d9c79a')})};
// ---------- 5 the army
const HZ=7;
const armyB=t=>{army(t,{})};
const PF=46.85,LF=47.62;
const steal=t=>{army(t,{});const gx=430,gy=1012,s=.72,b=(t-45.8)*HZ,gone=t>=PF;
 if(!gone){const lo=t>46.35&&t<46.68?1:0;shade(gx,gy,230);LH(t,gx,gy,s,{g:'prance',ph:b,up:Math.abs(Math.sin(b))*16,nk:-16+Math.sin(b*2)*18,hr:-.1+Math.sin(b*2+.6)*.1-lo*.1,ear:.18,tail:.35+Math.sin(b)*.3,sm:1,es:1.1,pu:15,px:lo?-15:10,py:lo?-6:-6,br:6,lid:lo?.05:.1,rider:rid(t,b,{mute:1,look:t<46.35?[1180,560]:t<46.7?[gx+150,640]:[1180,560],bd:Math.sin(b*2)*6,L:[[41.9,{near:[700,850,40],far:[760,800,20]}],[46.3,{bd:30,hd:10},.2],[46.7,{bd:-6,hd:0},.15]]})})}
 else{const f=cl((t-47.42)/.2),y=mix(gy-262,gy,f*f);shade(gx-20,gy+2,f<1?60:96);act('gen',t,{x:gx-20,y,s:.62*.72,calm:1,look:t<47.02?[1180,560]:t<47.4?[gx-20,1500]:t<48?[960,560]:[1180,700]},[[41.9,{near:[640,880,40],far:[700,850,40]}],[PF+.1,{hd:12,bd:10},.16],[47.24,{near:[200,520,-20,0,'o',-2],far:[790,520,-20,0,'o',-.7],hd:0,bd:0,sy:1.08},.1],[LF,{sy:.66},.06],[LF+.06,{sy:1,near:[260,800,0,0,'o'],far:[720,800,0,0,'o']},.5,'e'],[48.1,{near:N0,far:F0,bd:24,hd:8},.4,'s']]);if(t>47.24&&t<47.42)0;puff(gx-20,gy,(t-LF)/.45,2.2,'#d9c79a')}poof(t-PF,gx-20,gy-230,1.8)};
const proudH=t=>{const b=(t-48.4)*HZ*1.05,x=mix(620,1010,(t-48.4)/3),wink=t>50.25&&t<50.65;D('field');for(let i=0;i<9;i++)so(t,i,120+i*230-((t-47.9)*60),800,.4,{f:0,go:1,hz:HZ,look:[1900,500],mod:q=>{q.mo=.25+.5*Math.max(0,Math.sin(t*12+i))}});shade(x,1032,330);
 LH(t,x,1030,1.05,{g:'prance',ph:b,up:Math.abs(Math.sin(b))*26,pitch:Math.sin(b*2)*.02,nk:-22+Math.sin(b*2+.5)*16,hr:-.16+Math.sin(b*2+1.2)*.09,ear:.1+Math.sin(b*2)*.1,tail:.5+Math.sin(b)*.35,flow:.5,sm:1,lid:wink?1:t>50?.35:.62,px:t>50?-6:8,py:t>50?4:-3,pu:13,br:wink?-4:5,over:()=>at(704,2,()=>laurel(.85),.35)});
 for(let i=0;i<5;i++)so(t,i+1,60+i*470-((t-48.4)*40),1100,.5,{f:0,go:1,hz:HZ,look:[x,500],far:[740,470+Math.sin(t*HZ*2+i)*50,-20,0,'o'],mod:q=>{q.mo=.3+.4*Math.max(0,Math.sin(t*12+i));q.ms=.8}})};
const sandalG=(x,y,s=1,r=0)=>at(x,y,()=>{shape(()=>{c.moveTo(-110,0);c.bezierCurveTo(-120,-46,-50,-48,0,-34);c.bezierCurveTo(50,-52,122,-46,118,2);c.bezierCurveTo(112,48,40,42,0,28);c.bezierCurveTo(-50,40,-106,40,-110,0)},gL(0,-46,0,46,[0,'#d9a25c'],[1,'#a06a34']),9);al(.35,()=>shape(()=>c.ellipse(0,0,80,18,0,0,7),'#7a4a20',0));for(const [a,b] of [[-20,30],[40,86]])line(()=>{c.moveTo(a,-40);c.quadraticCurveTo(b,0,a+6,38)},17);for(const [a,b] of [[-20,30],[40,86]])line(()=>{c.moveTo(a,-40);c.quadraticCurveTo(b,0,a+6,38)},9,'#6b3f1c');shape(()=>c.arc(36,0,9,0,7),'#e3b740',4)},r,s);
const apple=(x,y,s=1,col='#c8342a',txt)=>at(x,y,()=>{shape(()=>{c.moveTo(0,-34);c.bezierCurveTo(-60,-60,-66,40,-14,42);c.bezierCurveTo(-4,36,4,36,14,42);c.bezierCurveTo(66,40,60,-60,0,-34)},col,6);al(.45,()=>shape(()=>c.ellipse(-22,-8,8,15,.4,0,7),'#fff',0));line(()=>{c.moveTo(0,-32);c.quadraticCurveTo(2,-52,12,-58)},7);shape(()=>c.ellipse(24,-50,16,8,-.4,0,7),'#6f9a3a',4);if(txt)words(txt,0,4,txt.length>5?20:26)},0,s);
const klass=(b1,o={})=>{D('class');const X=620,Y=160,W=680,H=340;soft(X+W/2,Y+H+14,W*.56,26,'#2a1a08',.4);box(X-20,Y-20,W+40,H+40,gL(0,Y-20,0,Y+H+20,[0,'#a8713f'],[1,'#6a4023']));box(X,Y,W,H,gL(X,Y,X+W,Y+H,[0,'#3f5a4b'],[1,'#2b4136']));for(let i=0;i<9;i++)soft(X+90+i*62,Y+60+(i*97)%230,90,26,'#dfe8dc',.07);box(X+20,Y+H+4,W-40,14,'#8a5730');box(X+W-120,Y+H-4,46,10,'#fff');words(b1,X+W/2,Y+(o.b2?120:170),o.sz||118,1,{ne:1,c:'#f4f1ea'});if(o.b2)words(o.b2,X+W/2,Y+242,58,1,{ne:1,c:'#e6d6a0'})};
const desk=(x,y,s=1)=>{shade(x,y+150*s,260*s,.22);at(x,y,()=>D('table1',-350,0,1),0,s)};
const kid=(t,n,x,y,s,o={})=>per(n,t,{x,y,s,f:1,look:[300,520],...o});
const title=(t,u)=>{const k=IO((u-.55)/.5),Z=[[960,-20],[900,140],[1010,280],[920,430],[1000,590],[910,760],[990,900],[940,1100]];const half=s=>{c.save();c.translate(s*k*170,k*30*s);c.rotate(s*k*.05);c.beginPath();poly([[s<0?-900:2820,-300],...Z.map((q,i)=>i?q:[q[0],-300]),[s<0?-900:2820,1400]]);c.clip();mcam(12.5,41.8,.72,()=>{gmap({f:()=>{for(const r of ['rome','gaul','spain','prov','greece','asia','africa','egypt'])region(r,'#c0402e',.8)}})});c.restore()};box(0,0,1920,1080,'#1a0f0c');sh5(t,u>.35?12*Math.exp(-(u-.35)*3):0,()=>{half(-1);half(1);if(u>.35)line(()=>{const n=Math.ceil(cl((u-.35)/.2)*Z.length);Z.slice(0,Math.max(2,n)).forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q))},k>.05?.01:14)});if(u>1){al(.35*IO((u-1)/.3),()=>box(0,0,1920,1080,'#1a0f0c'));slam(t,t-u+1.05,'JULIUS CAESAR',960,400,215);if(u>1.5)words('THE MAN WHO BROKE ROME',960,600,108,BK(u,1.5));if(u>2.1)per('jb',t,{pac:1,x:960,y:mix(1420,1100,BK(u,2.1,9)),s:.56,look:[960,300]})}};
// ---------- 7 school
add('shl',pb(shield2()),.8);
const stick=()=>{line(()=>{c.moveTo(0,40);c.lineTo(0,-150)},14);line(()=>{c.moveTo(0,40);c.lineTo(0,-150)},8,'#b8834f')};
const pile=(x,y,s=.9)=>{for(const [a,b] of [[-36,0],[36,0],[0,-44],[72,-44]])apple(x+a*s*1.1,y+b*s,s)};
const tower=(t,x,y,s)=>{shade(x,y,110*s);at(x,y+Math.sin(t*11)*2,()=>{shape(()=>{c.moveTo(-70,-20);c.lineTo(-54,-330);c.lineTo(54,-330);c.lineTo(70,-20);c.closePath()},gL(-70,0,70,0,[0,'#8a5a30'],[.4,'#c08a54'],[1,'#7a4b29']),8);for(let i=1;i<5;i++)line(()=>{c.moveTo(-68+i*3,-20-i*62);c.lineTo(68-i*3,-20-i*62)},5);line(()=>{c.moveTo(-60,-84);c.lineTo(52,-262);c.moveTo(60,-84);c.lineTo(-52,-262)},6);shape(()=>{for(const q of [-66,-22,22]){c.rect(q,-372,44,44)}},'#b9834f',7);shape(()=>c.rect(-24,-214,48,54),'#2a1a10',6);at(0,-372,()=>{line(()=>{c.moveTo(0,0);c.lineTo(0,-86)},8);shape(()=>{c.moveTo(0,-86);c.lineTo(62,-70+Math.sin(t*7)*4);c.lineTo(0,-48);c.closePath()},'#c8322c',6)});at(-96,-300,()=>{shape(()=>c.rect(-50,0,90,16),'#a8713f',6)});for(const q of [-48,48])at(q,-14,()=>{shape(()=>c.arc(0,0,30,0,7),'#a8713f',7);line(()=>{for(let i=0;i<4;i++){const a=i*.785;c.moveTo(Math.cos(a)*26,Math.sin(a)*26);c.lineTo(-Math.cos(a)*26,-Math.sin(a)*26)}},5)},-t*3)},0,s)};
// ---------- 6 mother
const night=a=>al(a,()=>box(-60,-60,2040,1240,'#141a3a'));
const FZ=51.36,FQ=q=>{q.es=1.25;q.ps=.5;q.bt=-1;q.lid=-.1;q.px=-15;q.sw=1;q.mo=0;q.ms=-.7};
const turn=t=>cam(PLX,520,2.0,()=>{const k=cl((t-52.85)/.7);D('field');ROWS.slice(0,12).forEach((R,r)=>{const sp=R.s*330;for(let i=0;i<2200/sp;i++)at(-40+i*sp+r*17,R.y,()=>D('bm'+(i+r)%3,0,0,R.s))});throne(FZ,HZ,{f:k<.5?0:1,fr:FQ,look:k<1?[PLX+600*(k<.5?1:-1),520]:[300,560],jm:q=>{q.sx*=Math.max(.3,Math.abs(Math.cos(k*Math.PI)));q.lid=k<1?.9:.2;q.es=k<1?1:1.12;q.ps=k<1?1:.7;q.bt=k<1?0:-.6;q.hy+=k>=1?jolt(t,53.55,8,20,7):0}})});
const sdl=(r,s=.82)=>()=>sandalG(10,-10,s,r);
const momR=t=>{const has=t>54.25;D('field');night(.5);glow(960,520,760,'255,200,150',.26);act('aur',t,{x:900,y:1120,s:1.02,calm:1,look:t<53.85?[1500,560]:t<54.4?[1000,1100]:[1500,540]},[[50,{}],[53.8,{bd:72,sy:.9,hd:6,far:[820,960,20,0,'o']},.34,'s'],[54.26,{far:[820,950,20,sdl(0),0,-.4]},.01,'l'],[54.42,{bd:-6,sy:1.05,hd:-4,far:[770,760,10,sdl(-.5),0,-.4]},.3],[54.7,{bd:0,sy:1,hd:0,far:[735,800,20,sdl(-.5),0,-.4]},.35,'s']])};
const ecu=t=>{const u=t-55.0;box(-60,-60,2040,1240,gR(960,540,1150,[0,'#5a2a30'],[1,'#120810']));for(let i=0;i<14;i++){c.save();c.translate(960,560);c.rotate(i/14*6.283+.1+u*.08);pf([[0,0],[1400,-50],[1400,50]],'rgba(255,210,130,.07)');c.restore()}const y=mix(900,560,EZ.b(cl(u/.3)));at(960,y,()=>sandalG(0,0,5.4,0),-.34+jolt(t,55.3,.05,18,6));const q=(u-.5)/.45;if(q>0&&q<1){const s=Math.sin(q*3.14);at(1500,330,()=>shape(()=>{for(let i=0;i<8;i++){const a=i/8*6.283,r=i%2?18:170;i?c.lineTo(Math.cos(a)*r,Math.sin(a)*r):c.moveTo(Math.cos(a)*r,Math.sin(a)*r)}c.closePath()},'#fffbe0',0),q*1.2,s)}};
const SF=q=>{q.ps=.5;q.es=1.2;q.lid=0;q.bt=-.9};
const vetC=t=>{D('field');night(.2);for(let i=0;i<4;i++)so(t,i,260+i*470,900+Math.sin(t*50+i)*1.5,.54,{f:1,look:[200,600],noSh:1,mod:SF});const k=IO((t-56.35)/.18),g=t>56.85&&t<57.15?Math.sin((t-56.85)/.3*3.14):0;act('rb',t,{x:960,y:1330,s:1.5,f:1,calm:1,look:[200,480],mute:1,mod:q=>{q.ps=mix(1.25,.28,k);q.es=mix(1,1.3,k);q.lid=mix(.5,-.1,k);q.bt=-.9*k;q.ms=-.6;q.sw=k;q.hy+=g*12+(t>56.6?Math.sin(t*46)*1.5:0)}},[[50,{}],[56.35,{bd:-16,sy:1.03},.16],[56.85,{sy:.97},.15],[57.0,{sy:1.02},.2]])};
const swordC=t=>{const k=cl((t-57.42)/.3),pt=t>57.8,it=()=>at(6,-10,()=>D('swordI',-24,-280,1.1),.3);D('field');night(.14);for(let i=0;i<4;i++)so(t,i+1,300+i*440,900,.56,{f:1,look:[200,600],mod:SF,noSh:1});
 act('ra',t,{x:960,y:1190,s:1.16,f:1,calm:1,look:[200,560],mod:q=>{q.es=1.3;q.ps=.5;q.bt=-1;q.lid=-.1;q.sw=1;q.hat=pt?22+Math.sin(t*40)*5:0}},[[50,{far:[780,800,0,it,0]}],[57.42,{far:[790,810,0,0,'o'],bd:-8},.05,'l'],[57.76,{sy:.93,bd:14},.08],[57.86,{sy:1.05,bd:-26,far:[840,680,-20,0,'p',-.15],near:[400,620,-20,0,'o']},.12],[58.15,{bd:-14,sy:1,far:[820,700,-20,0,'p',-.15]},.3,'e']]);if(k>0)at(mix(610,550,k),mix(850,1180,k*k),it,-k*2.4)};
const RUNS=[];{let a=3;const rn=()=>{a=(a*16807)%2147483647;return a/2147483647};for(let i=0;i<46;i++){const y=770+rn()*300,late=i>30;RUNS.push({i,L:i%2?-1:1,y,s:.30+(y-770)/300*.38,x:150+rn()*1620,v:640+rn()*560,d:rn()*.5+(late?.9+rn()*1.1:0),late})}RUNS.sort((p,q)=>p.y-q.y)}
const bush=(x,y,s,sh)=>at(x+sh,y,()=>{for(const [a,b,r,q] of [[-60,-30,46,'#4f7a3a'],[58,-28,48,'#5a8742'],[0,-62,56,'#679a4a'],[-24,-22,44,'#6fa44f'],[30,-16,40,'#5f9046']])shape(()=>c.arc(a,b,r,0,7),q,6);for(const [a,b,r,q] of [[-48,-28,34,'#4f7a3a'],[46,-26,36,'#5a8742'],[0,-52,42,'#679a4a']])shape(()=>c.arc(a,b,r,0,7),q,0)},0,s);
const R0=58.85;
const run=t=>{const u=t-R0;sh5(t,9*cl(3.6-u),()=>{D('field');
 const fl=(n,x0,y,s,v,d,o={})=>{const w=Math.max(0,u-d),p=w>0,tr=o.trip&&w>o.trip?w-o.trip:0,x=x0+v*(tr?Math.min(w,o.trip+.25)+Math.max(0,tr-1):w),hz=17;if(x<-260||x>2180)return;const dn=tr?IO(tr/.18)*(1-IO((tr-.75)/.25)):0;per(n,t,{x,y:y-(p&&!dn?Math.abs(Math.sin(t*hz+x0))*62*s:0),s,f:v<0,r:(v<0?-1:1)*82*dn+(p&&!dn?Math.sin(t*hz+x0)*7:Math.sin(t*60)*1.2),bd:p&&!dn?34:0,mod:o.mod||SCR,mute:1,look:v<0?[x-900,y-300]:[x+900,y-300],near:o.near||[230,430+Math.sin(t*23+x0)*90,-20,0,'o'],far:o.far||[760,430+Math.cos(t*21+x0)*90,-20,0,'o'],off:x0*.01});if(p)puff(x-Math.sign(v)*70*s,y,(t*3+x0*.01)%1,2.4*s,'#d9c79a')};
 let g=0;for(const q of RUNS){if(!g&&q.y>880){g=1;fl('da3',1260,900,.56,-820,.6);fl('do2',1000,930,.58,880,.8);
}
  fl(SN[q.i%3],q.late?(q.L<0?2150:-240):q.x,q.y,q.s,q.L*q.v*(q.late?1.5:1),q.d,{trip:q.i===7||q.i===20?.35:0})}
 // a shield nobody wants any more
 {const k=cl((u-.55)/.95);if(k>0&&k<1)at(mix(760,1500,k),mix(760,900,k)-Math.sin(k*3.14)*560,()=>at(-496*.5,-898*.5,()=>{c.scale(.5,.5);D('shl')}),k*11)}
 {const w=Math.max(0,u-.4),x=420+720*w,hp=w>0?Math.abs(Math.sin(t*17+420))*40:0;if(x<2300){fl('gen',420,1050,.64,720,.4,{near:[330,250,-10,0,'o',undefined,-90],far:[640,250,-10,0,'o',undefined,90]});LH(t,x+30,1050-470-hp+182,.62,{g:'paw',ph:t*19,mo:.6+.3*Math.sin(t*25),es:1.25,pu:7,ear:-.5,nk:Math.sin(t*17)*24,hr:Math.sin(t*17+1)*.16,tail:.7+Math.sin(t*15)*.5,flow:1,px:Math.sin(t*8)*9})}}
 {   const sh=Math.sin(t*48)*3;shade(1600,1066,150);per('rb',t,{x:1600+sh,y:1060,s:.56,f:1,look:u%1.1<.6?[200,600]:[960,560],near:[420,930,20],far:[560,930,20],mod:k=>{k.es=1.25;k.ps=.45;k.lid=-.1;k.bt=-1;k.ms=-.5;k.mo=0;k.sw=1;k.grit=1}});bush(1600,1074,.72,-sh*.5)}
 if(u>1.3)per('jb',t,{W:JB3,pac:1,x:960,y:1035,s:.56,look:u%1<.5?[200,700]:[1800,700]})})};
const left=(t)=>{for(const [x,y,r,s] of [[250,900,.9,.42],[1420,930,2.4,.42],[1690,1060,-.3,.52]]){shade(x,y+4,70*s*2);at(x,y-46*s,()=>at(-476*s,-330*s,()=>D('ra_h'),0,s),r)}};

const WT=63.3;
const alone=t=>{TILT=t>WT?1:0;const u=t-62.5;D('field');left(t);for(let i=0;i<9;i++){const a=cl(u/2+i*.06);soft(200+i*190,980-a*130,190,90,'#e9dab4',.34*(1-a))}
 // one helmet is still spinning
 at(560,1030-46*.5,()=>at(-476*.5,-330*.5,()=>D('rc_h'),0,.5),Math.sin(t*9)*.5*Math.exp(-u*1.2));shade(960,1037,100);per('jb',t,{W:JB3,pac:1,x:960,y:1035,s:.66,look:u<.4?[300,700]:u<.8?[1700,700]:[960,420],mod:q=>{q.sy*=1+jolt(t,WT,-.06,26,8);q.lid=u>.8&&u<1.2?.4:q.lid}});TILT=0};
const well=t=>{TILT=1;D('field');left(t);shade(640,1032,170);act('aur',t,{x:640,y:1030,s:.86,look:[1230,800]},[[50,{near:[300,880,-40,sdl(1.5),0]}],[64.18,{bd:20,far:[810,750,20,0,'o',.1]},.25],[65.2,{far:[790,760,20,0,'o',.1]},.1],[65.32,{far:[815,745,20,0,'o',.1]},.1],[65.44,{far:[790,760,20,0,'o',.1]},.1],[65.56,{far:[812,748,20,0,'o',.1]},.1]]);shade(1230,1037,100);
 const all=t<GV;per('jb',t,{W:all?JB3:{},pac:1,x:1230,y:1035,s:.62,f:1,look:t<65.1?[640,520]:t<65.5?[1230,1300]:t<65.75?[1700,700]:[640,520],hd:t>65.1&&t<65.5?-6:0,mod:q=>{q.sy*=(t>65.75&&t<GV?1-.12*IO((t-65.75)/.3):1)+jolt(t,GV,.12,22,7)}});TILT=0;poof(t-GV,1225,700,1.3)};
const GV=66.1,P1=66.6,P2_=67.0,P3_=67.4;
const back3=t=>{const d=t<P1?'da3':t<P2_?'da2':'da1',q=t<P3_?'do2':'doc';D('field');
 shade(690,1052,190);act(d,t,{x:690,y:1050,s:.94,look:t<67.3?[1180,560]:t<67.85?[1180,620]:t<68.5?[1180,560]:[960,560],nt:t>67.05&&t<67.8},[[60,{bd:0}],[P1,{sy:1.1,bd:-16},.07],[P1+.1,{sy:1,bd:0},.3,'e'],[P2_,{sy:1.08,bd:-14},.07],[P2_+.1,{sy:1,bd:0,near:[560,690,50,0,'o',-1.1,-110]},.25],[67.5,{near:N0},.25],[67.9,{bd:-52,sy:1.06,near:[220,520,-20,0,'o',-2],far:[800,760,-20,0,'o',0]},.1],[68.3,{bd:-16,near:N0,far:F0,sy:1},.4,'s']]);
 shade(1230,1052,190);act(q,t,{x:1230,y:1050,s:.94,f:1,look:t<67.3?[690,560]:t<67.7?[1230,1300]:t<68.7?[690,560]:[300,420]},[[60,{bd:0}],[P3_,{sy:1.1,bd:-14},.07],[P3_+.1,{sy:1,bd:0},.25,'e'],[67.66,{sy:.9,bd:-20,hd:-6},.15],[67.84,{sy:1.1,bd:56,hd:8,far:[820,560,-20,0,'p',-.4],near:[230,500,-20,0,'o',-2]},.1],[68.5,{sy:1,bd:0,hd:0,near:N0,far:F0},.4,'s']]);
 poof(t-P1,700,300,1.3);poof(t-P2_,780,600,.9);poof(t-P3_,1140,650,1)};
// ---------- 7 school: everybody is afraid of him
const chalk=()=>at(0,0,()=>{shape(()=>c.roundRect(-5,-34,13,44,4),'#fff',4)});
const sumB=(t,o={})=>{klass('');const W='#f4f1ea';words('2 + 2 =',888,330,130,1,{ne:1,c:W});const er=IO((t-77.95)/.5),w5=cl((t-78.65)/.45);if(t<78.45)al(1-er*.95,()=>words('4',1165,330,130,1,{ne:1,c:W}));if(t>77.95)al(.55*Math.min(1,er*2),()=>soft(1165,330,70,80,'#c9d6cb',.6));
 if(w5>0){const P=[[1198,278],[1142,278],[1136,325],[1180,318],[1202,352],[1180,386],[1136,378]],n=w5*(P.length-1);line(()=>{c.moveTo(...P[0]);for(let i=1;i<P.length;i++){if(i<=n)c.lineTo(...P[i]);else{const f=n-(i-1);if(f>0)c.lineTo(mix(P[i-1][0],P[i][0],f),mix(P[i-1][1],P[i][1],f));break}}},13,W)}};
const SCAR=q=>{q.sw=1;q.hr+=Math.sin(T*44)*.8};
const room7=(t,o={})=>{sumB(t);const sh=Math.sin(t*46)*3;
 if(!o.noT)act('te1',t,{x:330,y:1000,s:.78,look:o.tl||[1060,700],mod:SCAR},o.T||[[60,{far:[740+sh,600,-20,chalk,0]}],[70.2,{dy:-14,sy:1.05},.08],[70.3,{dy:0,sy:1},.1],[71.5,{bd:-14},.3]]);
 const fl=(n,x,y,s,i)=>kid(t,n,x+(Math.sin(t*50+i)*1.4),y,s,{look:o.kl||(t%2.1<1.2?[1060,760]:[330,500]),mod:q=>{q.sw=.7},near:[420,940,20],far:[580,940,20]});
 fl('pu1',1470,905,.5,1);fl('pu2',1750,905,.5,2);desk(1470,800,.5);desk(1750,800,.5);fl('mar',1610,1010,.62,3);desk(1610,895,.62);
 kid(t,'jk',1060,1010,.68,{look:o.jl||[330,500]});desk(1060,880,.72)};
const tAsk=t=>cam(420,560,1.6,()=>{sumB(t);const sh=Math.sin(t*46)*3;act('te1',t,{x:430,y:1060,s:.94,look:t<73.2?[1300,760]:t<73.8?[300,900]:[1300,760],mod:SCAR},[[60,{far:[770+sh,560,-20,chalk,0],near:N0,bd:-10}],[72.6,{bd:-26},.2],[73.25,{sy:.95,bd:4,near:[480,700,30,0,'o',-.9]},.25],[74.0,{bd:10,sy:1.02,near:[260,660,-20,0,'o',-2]},.3],[75.3,{bd:-22,sy:.96,near:N0},.35]])});
const jkC=(t,o={})=>cam(1060,680,1.9,()=>{sumB(t);per('jk',t,{x:1060,y:1030,s:.82,f:1,look:o.look||[300,600],hd:o.hd||0});desk(1060,880,.86)});
const fix=t=>cam(780,540,1.3,()=>{sumB(t);const wr=t>78.6&&t<79.15,er=t>77.95&&t<78.5,wx=er?1150+Math.sin(t*30)*34:wr?1150+Math.sin(t*19)*30:1130,wy=er?330+Math.cos(t*30)*26:wr?mix(300,390,cl((t-78.65)/.45)):400;const on=t>77.75&&t<79.3;
 act('te1',t,{x:780,y:1010,s:.8,look:t<77.0?[1500,760]:t<77.35?[1160,330]:t<77.7?[1500,760]:t<79.3?[1165,330]:[1500,760],mod:SCAR,...(on?{fw:[wx,wy,-20,er?0:chalk,er?'o':0]}:{})},[[60,{bd:-12,dx:-300}],[76.95,{dx:-60,bd:30},.35],[77.4,{bd:-10},.2],[77.72,{dx:60,bd:34,sy:1.06},.2],...(on?[]:[]),[79.32,{dx:0,bd:-16,sy:.95,near:[330,600,-10,0,'o',-2],far:[700,600,-10,0,'o',-1]},.25]].map(k=>on?[k[0],(({far,...z})=>z)(k[1]),...k.slice(2)]:k))});
const mini=(t,i,x,y,s,f)=>{const h=Math.abs(Math.sin(t*9+i))*10*s*2;shade(x,y,120*s);at(x,y-h,()=>{c.scale(f?1:-1,1);D('bk'+i%3,0,0,s)})};
const siege=t=>{const u=t-81.1,a=E3((t-81.95)/.7),b=E3((t-82.1)/.7),T0=EZ.b(cl((t-82.05)/.75)),hit=t>83.1;cam(1420,650,1.5,()=>{sumB(t);
 for(let i=0;i<7;i++){const x=1215+i*72;mini(t,i,x+(1-b)*900,812,.15,1)}
 act('mar',t,{x:1420,y:1000,s:.66,f:1,look:t<81.85?[900,520]:t<82.5?[1150,960]:t<82.9?[1680,960]:[960,540],mod:q=>{q.sw=t>81.9?1:0}},[[60,{far:[740,500,-20,0,'p',-1.4],near:N0}],[81.85,{far:[720,620,-10,0,'o',-1]},.15],[82.2,{bd:-20,sy:.93,far:F0},.25],[83.14,{sy:1.1,bd:24,near:[240,500,-20,0,'o',-2],far:[740,500,-20,0,'o',-1]},.1],[83.5,{sy:1,bd:0},.3,'e'],[84.3,{sy:.9},.4,'s']]);desk(1420,880,.64);
 for(let i=0;i<6;i++){const L=i<3,x=L?1085+i*92:1560+(i-3)*96;mini(t,i+1,L?x-(1-a)*700:x+(1-a)*700,1012+(i%2)*26,.22,L?0:1)}
 tower(t,mix(440,1128,T0),1000,.74)})};
const ask2=t=>cam(620,590,1.2,()=>{room7(t,{tl:t<85.5?[300,900]:[1060,700],kl:[1060,760],T:[[60,{near:[330,640,-10,0,'o',-2],far:[700,620,-10,0,'o',-1],bd:-12,sy:.95}],[85.5,{bd:16,sy:1.02,far:[780,640,-20,0,'o',-.3]},.35],[86.7,{bd:-20,sy:.94,far:[690,640,-10,0,'o',-1]},.4,'s']]})});
const slow=t=>{const k=IO((t-87.0)/1.3);cam(1060,mix(660,600,k),mix(1.5,2.15,k),()=>{klass('');per('jk',t,{x:1060,y:1010,s:.9,f:1,look:[1040,430],near:undefined})})};
const grown=t=>cam(1060,600,2.15,()=>{D('field');night(.28);glow(1060,520,520,'255,190,120',.4);for(let i=0;i<7;i++)at(560+i*170,900,()=>D('bm'+i%3,0,0,.3));per('jm',t,{x:1060,y:1010,s:.9,f:1,look:[1040,430],far:[652,898,0]})});

// ---------- the film
CP={a2:[960,985,130],a5:[700,985],f3:[960,985,112],o1:[960,985,112],w1:[960,150,130],m2:[960,985,120],m3:[960,985,150],s2:[960,985,124],b5:[960,985,160],c5:[960,985,130],c7:[960,985,140]};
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
[25.95,t=>cam(1400,650,1.5,()=>stopB(t))],
[27.4,t=>cam(880,640,1.3,()=>house(t))],
[29.95,house],
[30.65,t=>cam(790,560,1.7,()=>house(t))],
[31.95,house],
[34.5,momUp],
[36.35,t=>cam(960,560,1.04,()=>arrive(t))],
[37.9,t=>cam(1150,480,1.25,()=>arrive(t))],
[39.9,t=>cam(880,600,1.62,()=>arrive(t))],
[43.25,t=>{const k=E3((t-43.28)/.45);cam(mix(1180,960,k),mix(560,540,k),mix(3,1,k),()=>armyB(t))}],
[44.5,t=>cam(1600,700,1.8,()=>armyB(t))],
[45.15,t=>cam(850,800,1.9,()=>armyB(t))],
[45.8,t=>cam(520,700,1.6,()=>steal(t))],
[48.4,proudH],
[50.95,t=>cam(1160,600,1.2,()=>army(t,{fz:FZ,all:1}))],[52.35,turn],[53.7,t=>cam(960,540,1.1,()=>momR(t))],[55.0,ecu],[56.05,vetC],[57.3,swordC],[R0,t=>cam(960,545,1.03,()=>run(t))],[62.5,alone],[64.0,t=>cam(940,620,1.2,()=>well(t))],[65.3,t=>cam(1200,750,2.0,()=>well(t))],[66.42,t=>cam(960,560,1.15,()=>back3(t))],[69.35,t=>room7(t)],[72.45,tAsk],[75.45,t=>jkC(t)],[76.75,fix],[79.55,t=>cam(700,540,1.6,()=>fix(t))],[81.1,siege],[84.75,ask2],[86.95,slow],[88.55,grown],[90.3,(t,u)=>title(t,u)]
]);FA=[];LN.w1.p=[[0,'CAESAR!',1],[.32,'',0]];
READY=boot().then(()=>{lad('room',mkBirth(),[0,-30,1920,1140],2);lad('roomF',mkRoom({...ROOMS9.villaP,frames:[],things:[]}),[0,-30,1920,1140],2);lad('class',mkClass(),[0,-30,1920,1140],2);lad('field',mkField(),[0,-30,1920,1140],2);bake()});
}
// softer edges, so a face at the side of the picture keeps its colour
{const v=VG.getContext('2d');v.clearRect(0,0,1920,1080);const g=v.createRadialGradient(960,530,760,960,540,1220);g.addColorStop(0,'rgba(40,18,4,0)');g.addColorStop(1,'rgba(30,12,4,.2)');v.fillStyle=g;v.fillRect(0,0,1920,1080)}
