import json
def idx(id,k=0):return [i for i,e in enumerate(O) if e.startswith("['%s',"%id)][k]
def rep(id,k,*new):i=idx(id,k);O[i:i+1]=list(new)
def ins(before,*new):i=idx(before);O[i:i]=list(new)
def drop(id):
    global O
    O=[e for e in O if not e.startswith("['%s',"%id)]
def cam(e):
    i=e.index("c:[[")+2;d=0
    for j in range(i,len(e)):
        d+=(e[j]=='[')-(e[j]==']')
        if d==0:break
    return i,j+1,json.loads(re.sub(r"(?<![\d])(-?)\.(\d)",r"\g<1>0.\2",e[i:j+1]))
gn=0
# second (closer) camera inside one scene: the acting goes on, only the camera cuts
def P2(id,k,*cuts):
    global gn
    i=idx(id,k);e=O[i];gn+=1;a,b,c=cam(e);base=float(re.match(r"\['\w+',([.\d]+)",e)[1]);out=[]
    e2=e[:a-2]+"grp:'g%d',"%gn+e[a-2:];sh=2+len("grp:'g%d',"%gn)-2
    out.append(e2)
    for fr,zo,*D3 in cuts:
        P,L=c[3],c[4];L2=D3 if len(D3)==3 else [L[0]+D3[0],L[1]+D3[1],L[2]];Q=[L2[q]+(P[q]-L[q])*zo for q in range(3)];Q2=[L2[q]+(P[q]-L[q])*zo*.90 for q in range(3)]
        a2,b2,_=cam(e2);r3=lambda v:[round(x,2) for x in v]
        n=e2[:a2]+json.dumps([r3(Q),r3(L2),c[5],r3(Q2),r3(L2),c[5]]).replace(' ','')+e2[b2:]
        out.append(re_id(n,id,'%.3f'%fr))
    O[i:i+1]=out
# ---- cockpit
W1="[[0,{f:'dread',look:.7,armL:HUG(-1),armR:FACE(1)}],[.5,{f:'skeptic',look:.8}]]"
def CB(id,fr,c,body,extra=''):return "['%s',%s,{set:'cab',m:'cab',c:%s,act:(u,t)=>cabin(u,t,%s)%s}]"%(id,fr,c,body,extra)
KS="kids:i=>[[0,{f:['shock','plead','squeeze','awe','joy'][i],look:.7,armL:HUG(-1),armR:HUG(1)}],[.55,{look:.2}]]"
CLOSE="[[1.35,1.45,4.1],[1.05,1.22,-.3],37,[1.3,1.42,3.6],[1.05,1.25,-.3],36]"
KIDC="[[-.55,1.25,4.3],[-.75,.98,-.2],37,[-.6,1.22,3.9],[-.72,1.0,-.2],36]"
rep('h2',0,CB('h2',0,"[[.6,1.35,4.9],[.35,1.12,-.3],38,[.5,1.35,4.5],[.35,1.14,-.3],38]","{solo:1,dad:[[0,{f:'clench',look:.7,"+SIT+",sweat:1}],[.5,{f:'dread',look:.6}]],wife:"+W1+"}"),
 CB('h2','.44',"[[.3,1.7,9.6],[.1,1.02,-.3],40,[.1,1.5,8.0],[.0,1.02,-.3],40]","{dad:[[0,{f:'sheep',look:-.6,"+SIT+",sweat:1}],[.45,{f:'dread',look:.7}]],wife:"+W1+","+KS+"}"))
rep('h3',0,CB('h3',0,"[[.75,1.3,4.0],[.75,1.12,-.2],36,[.75,1.3,3.6],[.75,1.15,-.2],35]","{dad:[[0,{f:'clench',look:.6,"+SIT+",sweat:1}],[.5,{f:'dread',look:-.5}]],k1:[[0,{f:'curious',look:.8,lookY:.1,armL:HUG(-1),armR:PT(1),fn:say('h3')}],[.6,{f:'awe'}]],wife:"+W1+"}"),
 "['h3',.36,{set:'sea',m:'dusk',c:[[-150,30,26],[0,8,0],26,[-140,28,24],[0,8,0],22],wa:.8,act:(u,t)=>{CV.visible=true;deckHeli(DH);wake()}}]")
rep('h8',0,CB('h8',0,CLOSE,"{dad:[[0,{f:'sheep',look:-.5,"+SIT+",sweat:1,fn:say('h8')}],[.7,{f:'proud',look:-.5}]],wife:[[0,{f:'curious',look:.8,armL:HUG(-1),armR:HUG(1)}],[.6,{f:'shock',look:.8}]],k1:[[0,{f:'awe',look:.7,armL:HUG(-1),armR:HUG(1)}]]}"))
rep('h9',0,CB('h9',0,KIDC,"{wife:[[0,{f:'shock',look:.8,armL:HUG(-1),armR:HUG(1)}],[.5,{f:'skeptic',look:.8}]],k1:[[0,{f:'curious',look:.8,tilt:.08,armL:HUG(-1),armR:HUG(1),fn:say('h9')}],[.6,{f:'alert'}]],kids:i=>[[0,{f:['alert','alert','soft','awe','joy'][i],look:.8,armL:HUG(-1),armR:HUG(1)}],[.6,{f:['alert','skeptic','dread','curious','joy'][i]}]]}"))
rep('h5',0,CB('h5',0,CLOSE,"{dad:[[0,{f:'alert',look:0,"+SIT+",sweat:1}],[.08,{f:'clench',shake:.4,fn:say('h5')}],[.6,{f:'sheep',look:-.4,shake:.2}]],wife:[[0,{f:'skeptic',look:.9,armL:HUG(-1),armR:FACE(1)}],[.55,{f:'betrayed',look:.8}]],k1:[[0,{f:'skeptic',look:.8,armL:HUG(-1),armR:HUG(1)}],[.6,{f:'dread',look:0}]]}"))
G1=lambda q:",gl:1,gauge:()=>%s"%q
rep('p2',0,CB('p2',0,"[[.35,1.45,5.6],[.3,1.08,-.3],38,[.35,1.42,5.1],[.3,1.10,-.3],38]","{dad:[[0,{f:'effort',look:.8,"+SIT+"}],[.6,{f:'alert',look:.0}]],k1:[[0,{f:'plead',look:.7,armL:BELLY(-1),armR:BELLY(1),fn:o=>{o.tilt+=.05*Math.sin(TT*13);lips(o,TT,'p2')}}]]}",G1('.095')))
rep('p3',0,CB('p3',0,CLOSE,"{dad:[[0,{f:'dread',look:-.5,"+SIT+",sweat:1,fn:say('p3')}],[.7,{f:'sheep'}]],k1:[[0,{f:'plead',look:.7,armL:BELLY(-1),armR:BELLY(1)}]],wife:[[0,{f:'skeptic',look:.8,armL:HUG(-1),armR:HUG(1)}]]}",G1('.09')))
rep('p4',0,CB('p4',0,"[[.15,1.25,3.3],[.1,1.02,-.1],35,[.15,1.22,2.9],[.15,1.02,-.1],34]","{k1:[[0,{f:'plead',look:.7,armL:BELLY(-1),armR:BELLY(1),fn:o=>{o.tilt+=.06*Math.sin(TT*13);lips(o,TT,'p4')}}]],wife:[[0,{f:'skeptic',look:.9,armL:HUG(-1),armR:HUG(1)}]]}",G1('.085')))
rep('p5',0,CB('p5',0,"[[1.35,1.45,3.9],[1.05,1.22,-.3],36,[1.25,1.42,2.9],[1.05,1.32,-.3],34]","{dad:[[0,{f:'alert',look:.0,"+SIT+",sweat:1}],[.10,{f:'letdown',look:.6,fn:say('p5')}],[.62,{f:'sheep',look:-.1}]],wife:[[0,{f:'skeptic',look:.8,armL:HUG(-1),armR:HUG(1)}],[.6,{f:'betrayed'}]],k1:[[0,{f:'squeeze',look:.5,armL:BELLY(-1),armR:BELLY(1)}]]}",G1('.08')))
# ---- maps
O[idx('b11',1)]=re_id(O[idx('b11',1)],'b11','.66')
def MP(id,fr,c,act,extra=''):return "['%s',%s,{set:'map',m:'desk',c:%s%s,act:(u,t)=>{%s}}]"%(id,fr,c,extra,act)
WIDE="[[-1.0,8.6,9.6],[.3,.2,-.6],42,[-.2,6.6,8.4],[.4,.5,-.5],41]"
def V2(ks,x=1.05,z=.9):return "AC('v2',[%s,.24,%s],4,%s);"%(x,z,ks)
drop('a1');drop('a6');drop('a7')
CH="AC('chin',[-1.45,.24,-2.05],2,%s);";FR="AC('french',[-.45,.24,-.75],3,%s);";JP="AC('japo',[1.5,.24,-1.25],5,%s);"
PR="[[0,{f:'proud',look:.3,armL:HIP(-1),armR:HIP(1)}]]"
ins('a2',
 MP('a1',0,WIDE,"mapBase({lb:t>1.6?'v':''});"+V2("[[0,{f:'soft',look:0,armR:UP(1)}],[.55,{f:'curious',look:-.4,lookY:.4,armR:DN(1)}],[.8,{f:'dread',look:.5}]]",.55,.9)),
 MP('a11',0,"[[-1.6,4.6,6.4],[-.3,1.0,-1.0],41,[-1.1,4.0,5.6],[-.2,1.05,-.9],40]","mapBase({lb:''});arr(LL(106.5,25.2),LL(105.3,20.8),.12,ss(u,.05,.45));AC('chin',[-1.45,.24,mix(-4.6,-2.05,ss(u,.12,.62))],2,[[0,{f:'proud',look:.1,armL:HIP(-1),armR:HIP(1),fn:o=>{if(u<.6)o.walk=TT*8}}]]);tag('CHINA',-1.45,2.8,mix(-4.6,-2.05,ss(u,.12,.62)),'#ff9a8a');"+V2("[[0,{f:'curious',look:-.6,lookY:.4}],[.5,{f:'dread'}]]",.55,.9)),
 MP('a12',0,"[[-1.5,2.0,1.7],[-1.45,1.58,-2.05],36,[-1.5,1.95,1.2],[-1.45,1.60,-2.05],35]","mapBase({lb:''});"+CH%"[[0,{f:'proud',look:.2,armL:HIP(-1),armR:PT(1),fn:say('a12')}],[.6,{f:'chill'}]]"),
 MP('a13',0,"[[-2.2,4.4,6.6],[-.6,1.1,-.8],41,[-1.6,3.9,5.8],[-.5,1.15,-.8],40]","mapBase({lb:''});arr(LL(97.5,13.5),LL(104.4,16.8),-.16,ss(u,.02,.45),0x3f7fff);"+CH%"[[0,{f:'proud',look:.2,armL:HIP(-1),armR:HIP(1)}],[.4,{f:'glare',look:-.2,lookY:-.4}]]"+"AC('french',[mix(-5.2,-.45,ss(u,.10,.70)),.24,mix(1.2,-.75,ss(u,.10,.70))],3,[[0,{f:'joy',look:.5,armR:UP(1),fn:o=>{if(u<.68)o.walk=TT*10}}]]);tag('FRANCE',mix(-5.2,-.45,ss(u,.10,.70)),2.75,mix(1.2,-.75,ss(u,.10,.70)),'#8fb4ff');"+V2("[[0,{f:'dread',look:-.8}]]",.55,.9)),
 MP('a6',0,"[[-.6,2.0,3.3],[-.75,1.60,-.75],38,[-.6,1.95,2.8],[-.75,1.62,-.75],37]","mapBase({lb:''});"+CH%"[[0,{f:'betrayed',look:.4}]]"+FR%"[[0,{f:'joy',look:.4,armL:HIP(-1),armR:UP(1),fn:say('a6')}],[.7,{f:'proud',look:.6,armR:HIP(1)}]]"),
 MP('a7',0,"[[.35,2.0,4.5],[.5,1.62,.9],36,[.4,1.95,4.0],[.53,1.64,.9],34]","mapBase({lb:''});"+V2("[[0,{f:'dry',look:-.6,armL:HIP(-1),armR:HIP(1),fn:say('a7')}],[.62,{f:'bored',look:0}]]",.55,.9)),
 MP('a14',0,"[[1.4,4.6,7.0],[.3,1.0,-.6],42,[.9,4.2,6.4],[.3,1.1,-.6],41]","mapBase({lb:''});arr(LL(120.5,24.5),LL(110.2,18.6),.14,ss(u,.02,.45),0xe8e2d0);"+CH%"[[0,{f:'curious',look:.8}]]"+FR%"[[0,{f:'curious',look:.8}],[.5,{f:'dread'}]]"+"AC('japo',[mix(6.4,1.5,ss(u,.08,.62)),.24,mix(-4.0,-1.25,ss(u,.08,.62))],5,[[0,{f:'glare',look:-.6,armL:HUG(-1),armR:HUG(1),fn:o=>{if(u<.6)o.walk=TT*11}}]]);tag('JAPAN',mix(6.4,1.5,ss(u,.08,.62)),2.75,mix(-4.0,-1.25,ss(u,.08,.62)),'#f4f0e4');"+V2("[[0,{f:'dread',look:.7}]]",.55,.9)),
 MP('a15',0,"[[1.4,2.0,2.4],[1.4,1.60,-1.25],36,[1.4,1.95,2.0],[1.42,1.62,-1.25],35]","mapBase({lb:''});"+JP%"[[0,{f:'glare',look:-.3,armL:HIP(-1),armR:PT(1),fn:say('a15')}],[.6,{f:'proud'}]]"),
 MP('a16',0,"[[.35,2.7,5.5],[.35,1.45,-.3],40,[.38,2.5,4.7],[.4,1.5,-.2],38]","mapBase({lb:''});"+CH%"[[0,{f:'proud',look:.4,armL:HIP(-1),armR:HIP(1)}],[.62,{f:'skeptic',look:.6,lookY:-.4}]]"+FR%"[[0,{f:'proud',look:.4,armL:HIP(-1),armR:HIP(1)}],[.66,{f:'dry',look:.7,lookY:-.3}]]"+JP%"[[0,{f:'proud',look:-.4,armL:HIP(-1),armR:HIP(1)}],[.7,{f:'skeptic',look:-.7,lookY:-.3}]]"+V2("[[0,{f:'plead',look:0,armL:DN(-1),armR:UP(1),fn:say('a16')}],[.7,{f:'sheep',look:-.4,lookY:.4,armR:DN(1)}]]",.55,1.1)),
 MP('a17',0,"[[1.6,5.4,7.8],[.4,.9,-.3],42,[1.0,4.4,6.6],[.4,1.0,-.1],41]","mapBase({lb:''});const a=ss(u,.30,.62),b=ss(u,.42,.74);AC('japo',[mix(1.5,7.5,a),.24,-1.25],5,[[0,{f:'proud',look:-.3}],[.26,{f:'dread',look:.8,fn:o=>{o.walk=TT*13}}]]);AC('french',[mix(-.45,-6.5,b),.24,-.75],3,[[0,{f:'neutral',look:.4}],[.38,{f:'sheep',look:-.8,fn:o=>{o.walk=TT*12}}]]);"+V2("[[0,{f:'bored',look:0}],[.45,{f:'curious',look:.7}],[.62,{f:'curious',look:-.7}],[.80,{f:'joy',look:0,armL:UP(-1),armR:UP(1),fn:o=>{o.bob+=Math.abs(Math.sin(TT*8))*.12}}]]",.55,.9)))
O[idx('b1')]=re_id(O[idx('b1')],'b1','.40')
ins('b1',MP('b1',0,"[[-4.4,5.4,4.4],[-2.0,.5,-3.0],41,[-3.6,4.0,2.2],[-2.35,.9,-3.3],40]","mapBase({lb:'h'});arr(LL(105.6,21.0),LL(103.3,21.4),-.18,ss(u,.12,.55),0x3f7fff,.11);AC('french',[GX(102.9),.24,GZ(21.35)],3,[[0,{f:'joy',look:.4,armL:HIP(-1),armR:UP(1)}],[.5,{f:'proud',look:.2,armR:HIP(1)}]]);if(u>.35)tag('GIANT BASE',GX(102.9),2.7,GZ(21.35),'#8fb4ff')"))
i=idx('m6');O[i+1:i+1]=[MP('m6','.52',"[[2.6,5.6,7.0],[-.2,.4,-.3],41,[1.4,4.8,6.6],[-.7,.4,.1],41]","mapBase({lb:''});const Q=[[105.4,21.6],[105.0,18.8],[104.0,16.6],[103.4,14.6],[101.8,14.0],[100.6,12.0],[100.2,9.2],[101.6,5.6]];const f=.10;DOM.forEach((g,i)=>{g.visible=true;const p=Q[i],n=Q[Math.min(7,i+1)],o0=Q[Math.max(0,i-1)];const a=i<7?[GX(n[0])-GX(p[0]),GZ(n[1])-GZ(p[1])]:[GX(p[0])-GX(o0[0]),GZ(p[1])-GZ(o0[1])];const e=cl((u-f-i*.085)/.13);g.position.set(GX(p[0]),.26,GZ(p[1]));g.rotation.set(0,Math.atan2(-a[1],a[0]),0);g.rotateZ(-(i===7?1.5:1.22)*e*e);g.scale.setScalar(1.7)});AC('nva',[GX(105.4)+.25,.24,GZ(23.6)],2,[[0,{f:'effort',look:-.2,lookY:-.3,armL:FWD(-1),armR:DN(1)}],[.2,{f:'curious'}],[.75,{f:'awe',lookY:-.2}]])")]
SUP="AC('sovo',[-1.7,.24,-4.6],2,%s);AC('chn2',[.45,.24,-4.5],3,%s);AC('usoff',[4.3,.04,1.5],5,%s);"
CRA="const cr=(i,a,b,s,k=1)=>{const e=cl((u-s)/.26);if(e<=0)return;crate(i,mix(a[0],b[0],e),.24+Math.sin(e*3.14)*1.0,mix(a[1],b[1],e),i,k)};"
ins('c1',
 MP('m12',0,"[[1.0,8.4,8.8],[.9,.3,-1.5],43,[1.0,7.2,8.2],[.9,.4,-1.1],42]","mapBase({lb:'ns',gap:.4});"+CRA+"const N=LL(105.2,20.4),S=LL(108.0,13.0);arr([-1.5,-4.2],[N[0]-.1,N[1]-.6],-.1,ss(u,.12,.35),0xe2402f);arr([.5,-4.1],[N[0]+.35,N[1]-.6],.1,ss(u,.18,.40),0xe2402f);arr([3.9,1.5],[S[0]+.5,S[1]+.3],.14,ss(u,.62,.80),0x3f7fff);for(let i=0;i<6;i++)cr(i,i%2?[.5,-4.1]:[-1.5,-4.1],[N[0]-.5+(i%3)*.5,N[1]-.75+Math.floor(i/3)*.4],.20+i*.05);for(let i=0;i<6;i++)cr(i+6,[4.0,1.5],[S[0]-.4+(i%3)*.5,S[1]-.1+Math.floor(i/3)*.42],.66+i*.035);"+SUP%("[[0,{f:'proud',look:.4,lookY:-.3,armR:FWD(1)}]]","[[0,{f:'soft',look:-.3,lookY:-.3,armL:FWD(-1)}]]","[[0,{f:'skeptic',look:-.7,lookY:.3}],[.6,{f:'effort',look:-.7,armL:FWD(-1)}]]")+"tag('SOVIET UNION',-2.1,2.8,-4.6,'#ff9a8a',1);tag('CHINA',.8,2.8,-4.5,'#ff9a8a',1);tag('USA',4.3,2.7,1.5,'#8fb4ff',1)"),
 MP('m13',0,"[[1.0,2.2,4.9],[1.0,1.35,.6],38,[1.0,2.1,4.3],[1.0,1.40,.6],37]","mapBase({lb:''});[[-.25,.5],[.0,1.1],[.35,.2],[1.75,.3],[2.2,.9],[1.95,1.3],[-.1,.55],[2.15,.45]].forEach(([x,z],i)=>crate(i,x,i>5?.58:.24,z,i*1.3,1.15));"+V2("[[0,{f:'letdown',look:-.4,lookY:-.3,armL:SHRUG(-1),armR:SHRUG(1)}],[.14,{f:'plead',look:0,fn:say('m13')}],[.72,{f:'bored'}]]",1.0,.7)))
O[idx('c1')]=re_id(O[idx('c1')],'c1','.46')
SH2="const s2=[LL(106.9,19.75),LL(107.7,19.15)];SHP[0].scale.setScalar(.62);SHP[1].scale.setScalar(.62);s2.forEach((p,i)=>{SHP[i].visible=true;SHP[i].position.set(p[0]+u*.1,.10+.02*Math.sin(TT*2+i),p[1]);SHP[i].rotation.set(0,.3,.05*Math.sin(TT*2.4+i))});"
ins('c1',MP('c1',0,"[[1.8,7.0,6.0],[.9,.2,-1.6],41,[1.6,4.2,2.6],[1.0,.2,-1.8],40]","mapBase({lb:'n'});"+SH2+"if(t>.9)tag('U.S. SHIPS',LL(107.5,19.3)[0],.8,LL(107.5,19.3)[1],'#8fb4ff')"))
O[idx('c3')]=re_id(O[idx('c3')],'c3','.27')
ins('c3',MP('c3',0,"[[.2,4.0,2.2],[-.35,.9,-2.6],41,[.3,3.4,1.4],[-.3,.9,-2.6],41]","mapBase({lb:'n'});for(let i=0;i<12;i++){const g=SHP[i],q=back(u,.05+i*.035,.12+i*.035);g.visible=q>.02;g.position.set(GX(106.45)+(i%3)*.42+Math.floor(i/3)*.06,.10+.02*Math.sin(TT*3+i),GZ(20.3)+Math.floor(i/3)*.30);g.rotation.set(0,.2,.06*Math.sin(TT*3+i));g.scale.setScalar(.34*q)}AC('nva',[GX(105.2),.24,GZ(20.6)],2,[[0,{f:'curious',look:.6,lookY:-.3,armR:PT(1)}],[.55,{f:'sheep',look:.1,armL:SHRUG(-1),armR:SHRUG(1)}]])",",tally:u=>u>.5?'THEIR MAXIMUM: 24':0"))
ins('d1',
 MP('n8',0,"[[2.4,7.4,8.0],[.6,.2,.0],42,[1.6,6.0,7.2],[.4,.2,.1],42]","mapBase({lb:'ns',gap:.25});arr([-2.6,.25],[3.2,-.75],0,ss(u,.50,.72),0xffd23a,.10,.5,.05);if(u>.66)tag('FRONT LINE?',2.4,1.15,-.6,'#ffd23a')"),
 MP('n9',0,"[[1.1,2.4,6.4],[1.1,1.35,1.4],38,[1.1,2.3,5.8],[1.1,1.38,1.4],37]","mapBase({lb:''});rdots(12);AC('general',[.45,.24,1.4],3,[[0,{f:'glare',look:.6,armL:HIP(-1),armR:PT(1),fn:say('n9')}],[.7,{f:'skeptic'}]]);AC('gi',[1.85,.12,1.5],5,[[0,{f:'alert',look:-.4}],[.5,{f:'dread',look:.6,lookY:-.3}]])"),
 MP('n10',0,"[[1.2,2.5,6.2],[1.15,1.35,1.4],39,[1.4,5.0,8.2],[1.0,.8,.8],42]","mapBase({lb:''});rdots(12+Math.floor(108*ss(u,.05,.80)),.095);AC('general',[.45,.24,1.4],3,[[0,{f:'skeptic',look:.6,armL:HIP(-1),armR:HIP(1)}],[.45,{f:'dread',look:-.6,lookY:-.4,armL:HUG(-1),armR:FACE(1)}]]);AC('gi',[1.85,.12,1.5],5,[[0,{f:'dread',look:-.7,lookY:-.4}],[.12,{f:'sheep',look:-.4,lookY:0,armL:SHRUG(-1),armR:SHRUG(1),fn:say('n10')}],[.55,{f:'terror',look:.5}]])"))
O[idx('d1')]=re_id(O[idx('d1')],'d1','.44')
ins('d1',MP('d1',0,"[[3.6,6.4,8.6],[1.2,.3,.8],42,[2.4,5.4,7.6],[.9,.4,.9],42]","mapBase({lb:'',gap:.3,hel:1});for(let i=0;i<160;i++){const c=CIT[i%34],a=i<120?1:0;setI(HEL,i,GX(c[0])+(h(i)-.5)*.75-.15,.25,GZ(c[1])+(h(i+5)-.5)*.75+.2,a||.0001)}HEL.instanceMatrix.needsUpdate=true;arr(LL(116,12.4),LL(109.8,12.0),.1,ss(u,.02,.3),0x3f7fff);arr(LL(115.4,15.8),LL(109.4,15.4),.1,ss(u,.15,.45),0x3f7fff);arr(LL(113.6,8.6),LL(107.4,10.2),-.1,ss(u,.3,.6),0x3f7fff);AC('v2',[GX(106.4),.24,GZ(11.2)],4,[[0,{f:'dread',look:.8}],[.5,{f:'curious',look:-.4,lookY:-.4}],[.75,{f:'dry',look:0,lookY:-.6}]])"))
TRKs="trailG(1);TRK.visible=true;TRK.mud.visible=false;TRK.scale.setScalar(.30);"
ins('e12',
 MP('e19',0,"[[-4.4,5.6,6.2],[-1.2,.2,-.2],42,[-3.4,4.6,5.4],[-1.1,.3,.3],41]","mapBase({lb:'nslc'});trailG(1);const p=trC.getPointAt(cl(.1+u*.7)),q=trC.getPointAt(cl(.12+u*.7));TRK.visible=true;TRK.mud.visible=false;TRK.scale.setScalar(.17);TRK.position.set(p.x,.14,p.z);TRK.rotation.y=Math.atan2(-(q.z-p.z),q.x-p.x);AC('laom',[GX(100.9),.24,GZ(18.6)],2,[[0,{f:'soft',look:.4}],[.5,{f:'curious',look:.6,lookY:-.3}],[.75,{f:'dread'}]]);AC('camm',[GX(102.6),.24,GZ(12.9)],3,[[0,{f:'joy',look:.4}],[.6,{f:'curious',look:.6,lookY:-.3}],[.8,{f:'dread'}]])"),
 MP('e20',0,"[[-2.1,2.2,2.4],[-2.0,1.30,-1.6],38,[-2.1,2.1,1.9],[-2.0,1.34,-1.6],37]","mapBase({lb:''});trailG(1);TRK.visible=true;TRK.mud.visible=false;TRK.scale.setScalar(.36);TRK.position.set(-.55,.24,-1.9);TRK.rotation.y=3.14;AC('laom',[-2.6,.24,-1.5],2,[[0,{f:'plead',look:.7,armL:DN(-1),armR:UP(1),fn:say('e20')}],[.7,{f:'sheep'}]]);AC('nva',[-1.35,.24,-1.3],4,[[0,{f:'bored',look:-.6,armL:HIP(-1),armR:HIP(1)}]])"),
 MP('e21',0,"[[-1.7,2.1,2.0],[-1.6,1.40,-1.4],37,[-1.6,2.0,1.5],[-1.5,1.45,-1.4],35]","mapBase({lb:''});trailG(1);TRK.visible=true;TRK.mud.visible=false;TRK.scale.setScalar(.36);TRK.position.set(-.55,.24,-1.9);TRK.rotation.y=3.14;AC('laom',[-2.6,.24,-1.5],2,[[0,{f:'curious',look:.7}],[.55,{f:'betrayed',look:.6}],[.8,{f:'letdown',look:0}]]);AC('nva',[-1.35,.24,-1.3],4,[[0,{f:'dry',look:-.5,armL:HIP(-1),armR:PT(1),fn:say('e21')}],[.55,{f:'bored',look:0}]])"))
jt=[re_id(O[idx('j1',0)],'j8','.30'),re_id(O[idx('j1',1)],'j8','.64')];drop('j1')
FZ="AC('nva',[%s,.24,-.55],2,%s);AC('svn',[1.35,.24,.75],4,%s);"
ins('j2',
 MP('j1',0,"[[-.4,5.6,7.4],[.5,.8,.2],42,[.1,4.4,6.2],[.5,.95,.2],41]","mapBase({lb:'',gap:.2});"+FZ%("-.15","[[0,{f:'effort',look:.7,armL:UP(-1),armR:FWD(1),fn:o=>{if(u<.35)o.walk=TT*8}}],[.40,{f:'alert',look:0,fn:null}],[.75,{f:'sheep',look:.6}]]","[[0,{f:'effort',look:-.7,armL:FWD(-1),armR:UP(1),fn:o=>{if(u<.35)o.walk=TT*8}}],[.40,{f:'alert',look:0,fn:null}],[.75,{f:'skeptic',look:-.7}]]")),
 MP('j6',0,"[[.3,2.4,5.0],[.5,1.35,.2],38,[.35,2.3,4.6],[.55,1.38,.2],37]","mapBase({lb:''});"+FZ%("-.15+.45*ss(u,.15,.9)","[[0,{f:'sheep',look:.2,armL:UP(-1),armR:FWD(1),fn:o=>{o.step=.05*Math.sin(TT*9);lips(o,TT,'j6')}}]]","[[0,{f:'skeptic',look:-.7,armL:CROSS(-1),armR:CROSS(1)}]]")),
 MP('j7',0,"[[.8,2.4,4.8],[.8,1.35,.3],38,[.85,2.3,4.3],[.85,1.40,.3],37]","mapBase({lb:''});"+FZ%(".30+.22*ss(u,.5,.95)","[[0,{f:'alert',look:0,armL:DN(-1),armR:DN(1)}],[.5,{f:'sheep',look:.3,fn:o=>{o.step=.05*Math.sin(TT*9)}}]]","[[0,{f:'glare',look:-.7,armL:PT(-1),armR:HIP(1),fn:say('j7')}],[.6,{f:'skeptic',look:-.7}]]")),
 MP('j8',0,"[[1.6,8.0,8.4],[.5,.2,.4],42,[1.2,6.2,7.4],[.6,.2,1.2],41]","mapBase({lb:'g'});arr(LL(106.2,18.0),LL(107.6,16.2),.1,ss(u,.02,.28));arr(LL(107.8,15.8),LL(108.4,13.0),.1,ss(u,.18,.5));arr(LL(106.2,14.6),LL(106.5,11.4),-.1,ss(u,.30,.68));arr(LL(108.6,12.6),LL(107.1,10.9),.16,ss(u,.45,.85));rdots(Math.floor(90*ss(u,.05,.95)),.08)"),*jt)
O[idx('k1',1)]=re_id(O[idx('k1',1)],'k1','.50');O[idx('k1',0)]=re_id(O[idx('k1',0)],'k1','.28')
ins('k1',MP('k1',0,"[[1.6,5.4,8.6],[1.2,.4,3.6],41,[1.9,4.2,8.0],[1.6,.4,3.9],40]","mapBase({lb:'g'});arr(LL(106.7,8.8),LL(110.6,8.6),-.22,ss(u,.05,.80),0xffd23a,.09,.2,.9);const k=ss(u,.05,.85),a=LL(106.7,8.8),b=LL(110.6,8.6);PLN(mix(a[0],b[0],k),1.05+.35*Math.sin(k*3.14),mix(a[1],b[1],k)+Math.sin(k*3.14)*.5,.13,0,.1*Math.sin(TT*2),0);SHP[0].visible=true;SHP[0].position.set(b[0]+.55,.10,b[1]+.1);SHP[0].scale.setScalar(1.5);SHP[0].rotation.set(0,.2,0)"))
exec(open('splits.py').read())
