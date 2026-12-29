// ================= version 6: the same door in part 3 =================
var APB=()=>lay('apbg',1920,1220,0,0,1.2,()=>{seed=3;c.fillStyle='#7cc3d8';c.fillRect(0,0,1920,1220);for(let i=0;i<40;i++)blur(26,()=>{c.fillStyle=i%2?'rgba(190,232,240,.22)':'rgba(50,130,165,.16)';c.fill(E(rr(900,1920),rr(0,1220),rr(80,260),rr(10,34)))});for(let i=0;i<40;i++)ink(`M${rr(1420,1880)},${rr(20,1180)} q9,-7 18,0 q9,7 18,0`,2.4,'rgba(255,255,255,.5)');const p=new Path2D('M-20,-20 L880,-20 C960,90 1010,170 1120,240 C1250,330 1290,420 1380,520 C1450,640 1440,760 1530,880 C1570,1000 1560,1120 1600,1260 L-20,1260Z');landP(p,'#f0b64a',30,5);for(let i=0;i<9;i++){const x=rr(20,460),y=rr(90,1100);leaves(x,y,54,34,10)}for(const[x,y]of[[130,250],[250,180],[90,900],[330,1090]])karst(x,y,90,90,'#8fae7a')});
var nMar=(x,y,s,u)=>{if(u<=0)return;c.save();c.translate(x,y);c.scale(s*u,s*u);c.rotate(-.02);pr('nmr',820,250,410,125,1.5,()=>sh('M-360,-92 L356,-98 L362,84 L-364,90Z','#fdfaf2',{b:7,e:10,w:5}),0,0);TXT('3,500 MARINES',0,30,84,'#a3322a',K,0);c.restore()};
var RNG=[];for(let i=0;i<35;i++){const r=i<11?0:i<21?1:2,n=[11,10,14][r],j=i-[0,11,21][r];RNG.push(r===0?[330+j*82,560-26*Math.sin(j/10*3.14),.34]:r===1?[r&&j<5?270-(j%2)*70:1130+(j%2)*70,640+(j%5)*62,.38]:[250+j*72,955+(j%2)*44,.44])}
{
const vnW=(w=14)=>{vnp=vnp||VNP();c.save();c.lineJoin='round';c.lineWidth=w;c.strokeStyle='#fff';c.stroke(vnp);fac(vnp,'#ffb52e',1);brd(vnp);c.restore()};
// ---------- 1965 again, in its own place. the same Marine, still with his flowers on ----------
const leiD=()=>lei(V7[0],V7[1]-292*V7[2]+150*V7[2]/1.35,V7[2]);
{const a=M.sd,OP=a+.5,qa=LN.e3.a-.14,ra=LN.e4.a-.14,ea=LN.e4.b+.1,out7=(t,p,ids)=>()=>{if(t>OP-.02){vis7(t,'MR',p,ids);leiD()}};
S.unshift([a-.08,qa,t=>{const s=Math.exp(-Math.max(0,t-OP)*9)*(t>OP?1:0);door7(t,'two',{n:'9',open:Math.min(1,back(cl((t-OP)/.2))),sw:bz7(t,OP),m:1+.012*(t-a)+.012*s*Math.sin((t-OP)*50),farm:pose(t,[[0,{f:'smile',up:1,ht:.05}],[OP+.10,{f:'',up:1,lk:6,ht:-.02}]]),out:out7(t,{f:'smile',up:1,ht:-.05},[])})},0],
 [qa,ra,t=>{const u=talk(t,'e3');door7(t,'far',{n:'9',farm:{f:'',lk:13,ht:.02+.03*u,hy:-4*u},out:out7(t,{f:'smile'},[]),m:1+.012*(t-qa)});say7(t,'far','e3')},0],
 [ra,ea,t=>{door7(t,'rep',{n:'9',farm:{f:'',lk:13},out:out7(t,{f:'smile',ht:.05},['e4']),m:1+.02*(t-ra)});say7(t,'rep','e4',{h:.3})},0],
 [ea,M.sigh+1.0,t=>door7(t,'rea',{n:'9',farm:pose(t,[[0,{f:'',lk:13,ht:.02}],[ea+.22,{f:'flat',lk:13,ht:.03}]]),out:out7(t,{f:'smile'},[]),m:1+.10*ease(lin(t,ea+.3,M.sigh+1.0))}),0],
 [M.sigh+1.0,LN.fls.b+.12,t=>{const d=t-M.sigh-1.0;if(d<.3){door7(t,'two',{n:'0',farm:{f:'',lk:13},out:()=>{army(t,0);vis7(t,'CN',{f:'smile',hip:1})},m:1+.2*d});sepia7()}else mem7(t,M.sigh+1.3,'CN',LN.fls.a-.05<t?'Not long.':'',{s:112,y:440})},0],
 [LN.fls.b+.12,M.e5-.06,t=>{const q=LN.fls.b+.12;door7(t,'rea',{n:'9',farm:pose(t,[[0,{f:'flat',lk:13,ht:.03}],[q+.42,{f:'shut',lk:13,ht:.06}],[q+.66,{f:'flat',lk:0,ht:.05}]]),out:out7(t,{f:'smile'},[]),m:1.10+.018*(t-q)})},0])}
// ---------- the job: one airport. the whole country is on the picture ----------
const A5=M.e5,TKA=wt('e5','One airport')+.62,EB=LN.e5b.a-.05;
put5(M.e5-.06,EB,t=>{const d=t-A5,k1=back(cl((t-TKA)/.16)),v=ease(cl(d/.45)),Z=mix(1.5,1.17,v),fx=mix(AX(107.4),AX(111.6),v),fy=mix(AY(16),AY(15.7),v),sx=l=>960+(AX(l)-fx)*Z,sy=l=>540+(AY(l)-fy)*Z;
 cam(Z,fx,fy,()=>{put(asia(2));vnW(12);TXT('VIETNAM',AX(110.9),AY(9.3),66)},0,[0,0,1920,1220]);
 const X=sx(108.1),Y=sy(16.05),o=back(cl((d-.35)/.28)),CX=1425,CY=600;
 if(o>0){c.save();c.globalAlpha=.9*cl(o);c.fillStyle='#fff4d8';c.beginPath();c.moveTo(X,Y);c.lineTo(mix(X,CX-280,o),mix(Y,CY-215,o));c.lineTo(mix(X,CX-280,o),mix(Y,CY+215,o));c.closePath();c.fill();c.lineWidth=4;c.strokeStyle=K;c.stroke();c.restore();
  at4(mix(X,CX,cl(o)),mix(Y,CY,cl(o)),Math.max(.01,o),0,()=>{c.fillStyle=K;c.fill(E(0,0,464,344));c.fillStyle='#fff4d8';c.fill(E(0,0,457,337));c.save();c.clip(E(0,0,443,323));c.save();c.translate(-705*.68,-745*.68);c.scale(.68,.68);put(APB());c.fillStyle='#f0b64a';c.fillRect(860,0,700,1300);c.save();c.translate(700,770);c.scale(1.04,1.04);put(lay('apt',960,640,480,370,1.9,airport));c.restore();
   RNG.map((q,i)=>[q,i]).sort((a,b)=>a[0][1]-b[0][1]).forEach(([[x,y,k],i])=>{const a=cl((d-.6-i*.022)/.15);if(a<=0)return;act('gi',x,y-(1-out(a))*240,{n6:i,k,z:1.4,ns:a<1,f:i%3?'':'smile',l:x>700?1:0,sk:'abcd'[(i*3)%4],ht:.06*Math.sin(t*2.6+i*2),sq:.12*Math.exp(-Math.max(0,d-.75-i*.022)*12)*(a>=1?1:0)})});c.restore();c.restore()})}
 const q=(t*1.1)%1;c.globalAlpha=1-q;c.lineWidth=7;c.strokeStyle='#d02a1e';c.stroke(E(X,Y,14+46*q,14+46*q));c.globalAlpha=1;c.fillStyle=K;c.fill(E(X,Y,17,17));c.fillStyle='#d02a1e';c.fill(E(X,Y,12,12));at4(X+118,Y-62,back(cl((d-.2)/.2))||.01,0,()=>TXT('DA NANG',0,0,46,'#ffd23f'));
 nMar(1425,185,1.12,mbPop(t,A5+.6,.16));
 board0(t,250,330,.42*(1+.10*Math.exp(-Math.max(0,t-TKA)*8)*(t>TKA?1:0)),{b1:lin(t,TKA,TKA+.26),r:.02})},.12);
over4(M.e5+1.3,EB,t=>note5(t,M.e5+1.7,'Already in Vietnam:|23,000 Americans',330,900,58,'#ffe2a0'));
// ---------- and how one airport became half a million people ----------
const D5=[['MARCH 1965',26500,'about 27,000'],['END OF 1965',184300],['END OF 1966',385300],['END OF 1967',485600],['END OF 1968',536100],['APRIL 1969',543000]];
const Y0=M.yr4+.55,YS=[0,1,2,3,4,5].map(i=>i===5?M.hit:mix(Y0,M.hit,Math.pow(i/5,1)*.98));
// every arrow flies without a stop and lands inside Vietnam; each year sends its own wave, and all are down before the next number
const COAST=[[21.2,105.6],[19.6,105.4],[18,106.1],[16.2,107.7],[14,108.6],[12.4,108.7],[11,107.4],[10,105.9]],AR5=(()=>{const N=[3,6,8,9,9,11],o=[];let i=0;seed=11;N.forEach((n,w)=>{for(let k=0;k<n;k++){const a=ARR[i++%ARR.length],[la,lo]=COAST[(k*3+w)%8],q=n>1?k/(n-1):.5;o.push({...a,x1:WX(lo+2+rr(-.5,.5)),y1:WY(la+rr(-.5,.5)),b:mix(.30,-.20,q)+rr(-.04,.04),w:w===5?rr(18,30):a.w,t0:(w===5?M.hit+.02:YS[w]+(w?.02:.0))+q*.28,wv:w})}});return o})(),FLY=.62;
put5(M.yr4,M.ck1-.1,t=>{const h=t-M.hit,k=h>0?Math.exp(-h*8):0,q=ease(lin(h,-.02,.16));let i=0;YS.forEach((a,j)=>{if(t>=a)i=j});const fr=lin(t,YS[i],YS[i]+.5);
 cam(1.06,960,520,()=>{put(world());AR5.forEach(a=>{const f=cl((t-a.t0)/FLY);if(f>0)arrow(a.x0,a.y0,a.x1,a.y1,a.b,1-Math.pow(1-f,1.6),a.c,a.w)});AR5.forEach(a=>{const e=(t-a.t0-FLY)/.35;if(e>0&&e<1){c.globalAlpha=1-e;c.lineWidth=7*(1-e)+1;c.strokeStyle='#ffd23f';c.stroke(E(a.x1,a.y1,8+44*e,8+44*e));c.globalAlpha=1}});TXT('AMERICA',WX(261),WY(39),44);TXT('VIETNAM',WX(121),WY(13.5),40)},h>0?.006*Math.sin(h*70)*k:0);
 if(h<0)date5(t,M.yr4+.05,0,'OVER THE NEXT FOUR YEARS',960,110,1.02,'#2d3134');
 const n=i?mix(D5[i-1][1],D5[i][1],out(fr)):D5[0][1],s=mix(1.5,1.95,q)*(1+.12*k),y=mix(850,720,q);c.save();c.translate(mix(960,1190,q),y);c.scale(s,s);pr('cnt5',680,260,340,130,1.9,()=>sh('M-310,-112 L306,-117 L312,108 L-313,113Z','#f3ead2',{b:6,e:9,w:4.4}),0,0);TXT(D5[i][0],0,-60,46,'#7a4b22',K,0);TXT(i?(Math.round(n/100)*100).toLocaleString('en-US'):D5[0][2],0,36,i?108:76,'#a3322a',K,0);TXT('American troops in Vietnam',0,84,37,K,K,0);c.restore()},.12);

// ---------- 1979. the bowl is fresh, the knock is not ----------
const cp7=(x0,y0,x1,y1)=>{for(const o of[0,9]){ink(`M${x0+o},${y0} L${x1+o},${y1}`,6);ink(`M${x0+o},${y0} L${x1+o},${y1}`,3,'#a8552a')}};
const K7=M.kn2+.05,CO=['china'],cn=(t,p,ids=[])=>()=>{army(t);vis7(t,'CN',p,ids)};
put5(M.sits-.08,M.fz2,t=>{const d=D(t,'sits'),s=t>M.kn2-.02?knock(t,K7):0;door7(t,'two',{n:'0',open:0,sw:s*.05,m:1+.012*d+.01*s,dx:7*s,farm:pose(t,[[0,{f:'',ht:.08}],[M.sits+1.0,{f:'smile',ht:.04}],[M.sits+1.5,{f:'smile',up:1,ht:.02}],[K7+.12,{f:'',up:1,ht:0,lk:0}]])});blk(1-ease(lin(d,0,1.3)));if(t>M.kn2-.02)bang(t,K7)},0);
put5(M.fz2,M.opn,t=>door7(t,'rea',{n:'0',open:0,m:1+.05*(t-M.fz2),farm:pose(t,[[0,{f:'',up:1,lk:0}],[M.fz2+.45,{f:'flat',up:1,lk:14}]])}),0);
put5(M.opn,LN.l5.a-.10,t=>{const o=ease(cl((t-M.opn)/.42));door7(t,'two',{n:'0',open:o,farm:{f:'flat',up:1,lk:13},out:cn(t,{f:'smile',up:1,ht:.05})})},0);
put5(LN.l5.a-.10,M.put2+.05,t=>{door7(t,'vis',{n:'0',farm:{f:'flat',up:1,lk:13},out:cn(t,{f:'smile',up:1,ht:.05},['l5']),m:1+.012*(t-M.l5)});say7(t,'vis','l5',{s:96})},0);
put5(M.put2+.05,LN.l7.a-.12,t=>{const d=t-M.put2,q=ease(lin(d,.45,1.05)),on=d>.42;door7(t,[2.15,610,740],{n:'0',m:1+.03*d,farm:pose(t,[[0,{f:'flat',lk:13,up:1}],[M.put2+.22,{f:'flat',lk:13,up:0}],[M.put2+.42,{f:'flat',lk:13,nb:1,ht:.03}]]),out:cn(t,{f:'smile'}),front:()=>{if(on){bowlT(585,846);cp7(mix(612,665,q),mix(770,852,q),mix(700,770,q),mix(740,842,q))}}})},0);
const DN={nb:1,lk:13},bwl=()=>{bowlT(585,846);cp7(665,852,770,842)};
put5(LN.l7.a-.12,LN.l8.a-.05,t=>{door7(t,'rep',{n:'0',farm:{f:'flat',...DN},out:cn(t,{f:'smile',ht:.04},['l7']),front:bwl,m:1+.02*(t-M.l7)});say7(t,'rep','l7',{s:84,w:560,h:.02,x:390})},0);
put5(LN.l8.a-.05,M.sil2+.15,t=>{const u=talk(t,'l8');door7(t,'rea',{n:'0',farm:{f:'flat',...DN,ht:.05,hy:-4*u},out:cn(t,{f:'smile'}),front:bwl,m:1.06});say7(t,'rea','l8',{s:130})},0);
put5(M.sil2+.15,M.l10-.08,t=>{const a=M.sil2;door7(t,'two',{n:'0',farm:pose(t,[[0,{f:'flat',...DN,ht:.03}],[a+1.0,{f:'shut',...DN,ht:.03}],[a+1.17,{f:'flat',...DN,ht:.03}]]),out:cn(t,pose(t,[[0,{f:'smile',ht:.03}],[a+.62,{f:'',ht:.02}],[a+1.25,{f:'',lk:-9,ht:.06}]])),front:bwl,m:1+.012*(t-a)})},0);
put5(M.l9-.12,M.gb6,t=>{const u=talk(t,'l9');door7(t,'far',{n:'0',open:0,farm:{...pose(t,[[0,{f:'huh',lk:13,ht:-.03}],[M.l9+.75,{f:'',lk:2,ht:.05}],[LN.l9.b+.08,{f:'smile',lk:2,ht:.05}]]),hy:-4*u},m:1+.012*(t-M.l9)});say7(t,'far','l9',{s:80})},0);
W4.no.push([M.sd-.1,M.e6],[M.yr4-.1,M.ck1+.1],[M.sits-.1,M.gb6]);
// ---------- two tourists ----------
const K8=M.kn3+.05,O8=M.kn3+1.30,tr=(t,p,ids=[],q={})=>()=>{cityD(t);vis7(t,'BP',{dx:-85,...p},ids);bp2(t,1512,852,.93,{f:'smile',ht:.04*Math.sin(t*2.3),...q})};
put5(M.kn3-.08,LN.t1.a+.5,t=>{const s=knock(t,K8);door7(t,'two',{n:'1,000',open:Math.min(1,back(cl((t-O8)/.2))),sw:s*.05+bz7(t,O8),m:1+.01*(t-M.kn3)+.01*s,dx:7*s,farm:pose(t,[[0,{f:'smile',up:1,ht:.03}],[K8+.15,{f:'',up:1,ht:0}],[K8+.75,{f:'flat',up:1,lk:13}],[O8+.2,{f:'flat',up:0,lk:13,ht:.03}]]),out:tr(t,{f:'laugh',up:1},['t1'],t>O8+.3?{up:1}:{})});bang(t,K8);say7(t,'two','t1')},0);
put5(LN.t1.a+.5,LN.l11.a-.14,t=>{door7(t,'vis',{n:'1,000',farm:{f:'flat',lk:13},out:tr(t,{f:'laugh',ht:.03},['t1']),m:1+.01*(t-M.t1)});say7(t,'vis','t1',{x:440,a:[720,520],b:[812,478]})},0);
put5(LN.l11.a-.14,LN.t2.a-.14,t=>{const u=talk(t,'l11');door7(t,'far',{n:'1,000',farm:{f:'flat',lk:13,ht:.04+.03*u,hy:-4*u,brow:1},out:tr(t,{f:'smile'}),m:1+.02*(t-M.l11)});say7(t,'far','l11')},0);
put5(LN.t2.a-.14,M.frz+.1,t=>{door7(t,'rep',{n:'1,000',farm:{f:'flat',lk:13},out:tr(t,{f:'smile',ht:.05},['t2']),m:.90+.02*(t-M.t2)});say7(t,'rep','t2',{s:92,w:500,x:330,a:[500,500],b:[590,530]})},0);
put5(M.frz+.1,M.fbk,t=>door7(t,'rea',{n:'1,000',farm:{f:'',lk:13,ht:.02},out:tr(t,{f:'smile'}),m:1+.14*Math.pow(lin(t,M.frz,M.fbk),2)}),0);
const FB=[['CN','Not long.',112],['MG',"We're just|here to--",92],['FR',"We're here|to stay.",92],['MR','Not long.',112]],FD=(M.ter-M.fbk)/4;
FB.forEach(([k,w,s],i)=>put5(M.fbk+i*FD,M.fbk+(i+1)*FD,t=>mem7(t,M.fbk+i*FD,k,w,{s,n:['0','2','0','9'][i],y:s>100?440:410}),0));
put5(M.ter,M.chk-.02,t=>{const d=t-M.ter;door7(t,'rea',{n:'1,000',farm:pose(t,[[0,{f:'shock',lk:6,ht:-.02}],[M.ter+.85,{f:'worry',lk:9,ht:.03}]]),out:tr(t,{f:'smile'}),m:1.10+.03*d,r:.006*Math.sin(d*42)*Math.exp(-d*1.2)})},0);
W4.no.push([M.kn3-.1,M.chk]);
// ---------- one week later ----------
put5(M.wk,LN.t3.a-.22,t=>black7(t,M.wk+.02,'ONE WEEK LATER',185),0);
const GO=M.gone+.35;
put5(LN.t3.a-.22,GO,t=>{door7(t,'vis',{n:'1,007',farm:{f:'',lk:13},out:tr(t,{f:'laugh',up:1,ht:.05*Math.sin(t*5)},['t3'],{up:1}),m:1+.01*(t-M.t3)});say7(t,'vis','t3',{x:440,a:[720,520],b:[812,478]})},0);
put5(GO,LN.l16.a-.14,t=>{const d=t-GO,w=Math.max(0,d-.12);door7(t,'two',{n:'1,007',m:1+.02*d,farm:pose(t,[[0,{f:'',lk:13,ht:.02}],[GO+.75,{f:'huh',lk:14,ht:-.04}]]),out:()=>{cityD(t);const X=w*w*70+w*150;if(X<420){const j=-6*Math.abs(Math.sin(t*9));act('man',1310+X,846-6*Math.abs(Math.sin(t*9+1)),{cst:1,k:.98,...WHO.BP[1],f:'smile',rot:.03*Math.sin(t*9+1)});bp2(t,1512+X,852+j,.93,{l:0,f:'smile',rot:.03*Math.sin(t*9)})}}})},0);
put5(LN.l16.a-.14,M.gb7,t=>{const u=talk(t,'l16'),b=LN.l16.b;door7(t,'rea',{n:'1,007',farm:{...pose(t,[[0,{f:'',lk:12,ht:-.03}],[M.l16+.28,{f:'huh',lk:0,ht:.02}],[b+.40,{f:'shut',lk:0,ht:.03}],[b+.58,{f:'',lk:0,ht:.03}]]),hy:-4*u},out:()=>cityD(t),m:1+.02*(t-M.l16)});say7(t,'rea','l16',{s:92})},0);
// peace. a bowl. nobody at the door
const lone=(t,q,F,o={})=>door7(t,q,{n:o.n||'1,007',open:0,sw:o.sw||0,farm:F,hen:o.hen,front:()=>gold(),m:o.m||1});
put5(M.sit2,LN.l15.a-.12,t=>{const d=t-M.sit2,z=ease(lin(d,.2,2.2));lone(t,[mix(1.17,2.3,z),mix(935,585,z),mix(602,672,z)],pose(t,[[0,{f:'smile',ht:.04}],[M.sit2+.7,{f:'smile',up:1,ht:.06}],[M.sit2+1.15,{f:'bliss',up:1,ht:.02}],[M.sit2+1.95,{f:'',up:1,lk:0,ht:0}],[M.sit2+2.3,{f:'flat',up:0,lk:0,ht:.02}]]))},0);
put5(LN.l15.a-.12,M.cta-.02,t=>{const u=talk(t,'l15');lone(t,'rea',{f:'flat',lk:0,ht:.03+.02*u,hy:-4*u},{m:1+.012*(t-M.l15)});say7(t,'rea','l15',{s:112,h:.9})},0);
window.end7=(t,d,u,day)=>lone(t,[mix(2.2,1.17,u),mix(585,935,u),mix(668,602,u)],pose(t,[[0,{f:'flat',ht:.03}],[M.cta+.6,{f:'smile',up:1,ht:.05}],[M.cta+1.1,{f:'bliss',up:1,ht:.02}],[M.cta+1.7,{f:'bliss',up:1,ht:.06}],[M.cta+2.3,{f:'smile',ht:.03}]]),{n:day?'1,008':'1,007',sw:day?.14*Math.exp(-(d-2)*5)*Math.sin((d-2)*22):0,hen:()=>henAt(mix(1160,1010,ease(lin(d,.8,1.8))),1022,.85,1,t,d>.8&&d<1.8,d>2&&Math.sin(t*2.1)>0)});
W4.no.push([M.wk-.1,M.cta+9]);
}
