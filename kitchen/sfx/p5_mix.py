FB='''def _wt(id,q):
    c=[id]+sorted(k for k in L if k[:-1]==id and k!=id)
    for k in c:
        if k in L and q in L[k]['x']:l=L[k];return l['a']+(l['b']-l['a'])*l['x'].index(q)/len(l['x'])*.95
    raise KeyError((id,q))
'''
def rep(p,I):
    s=open(p).read()
    for a,b,*n in I:
        k=s.count(a);assert k==(n[0] if n else 1),(p,k,a);s=s.replace(a,b)
    open(p,'w').write(s)
OLD="wt=lambda id,q:L[id]['a']+(L[id]['b']-L[id]['a'])*L[id]['x'].index(q)/len(L[id]['x'])*.95\n"
OLD2="wt=lambda id,q:L[id]['a']+(L[id]['b']-L[id]['a'])*max(0,L[id]['x'].find(q))/len(L[id]['x'])*.95\n"
rep('open/mix.py',[(OLD,FB+"wt=_wt\n"),
("ad(M['yr4']+.02,thud(),1.1);n0=M['yr4']+CD+.1;bed(sea,n0,HIT,.10)\n","ad(M['yr4']+.02,thud(),1.1);n0=M['yr4']+.4;bed(sea,n0,HIT,.10)\n"),
("for u in np.linspace(.02,.97,17):\n    t=n0+(HIT-n0)*u**(1/1.35);ad(t,S(['g_arrow-1','g_arrow-2','f_swish-soft','f_swish-medium'],.4,g=.5),.22+.4*u)\n",
"Y0=M['yr4']+.55\nfor i in range(1,5):\n    t=Y0+(HIT-Y0)*i/5*.98;ad(t,wood(150-14*i),.45+.06*i);ad(t+.05,S(['g_arrow-1','g_arrow-2','f_swish-soft','f_swish-medium'],.4,g=.5),.45);ad(t+.2,S(['g_arrow-1','f_swish-medium'],.4,g=.5),.35)\n"),
("holes()\n","""# version 5: the place, the ports, the stakes, the attack
RI=wt('nv1','rice')-.1;PO=wt('nv1','ports')-.15;[ad(RI+i*.09,pop(300+i*40),.35) for i in range(3)];[ad(PO+i*.09,pop(380+i*40),.35) for i in range(3)];bed(sea,PO,M['nv2'],.10);sw(wt('nv1','one very')-.05,.3);ad(wt('nv1','China')-.05,thud(),.5)
ad(M['nv2']+.02,wood(90),.6);GO=wt('nv2','decided')-.1;[ad(GO+.4+i*.14,whoosh(.35,200,1800),.45) for i in range(3)];bed(lambda d:loop('g_crowd-1',d,hi=700),GO+.3,M['n7'],.10);[ad(GO+.4+i*.17,step(),.35) for i in range(int((M['n7']-GO-.4)/.17))]
bed(sea,M['nq1'],M['snap'],.13);ad(M['nq1']+.05,pop(320),.4);sw(wt('nq1','Chinese fleet')-.35,.35);ad(wt('nq1','Chinese fleet')+.85,ting(1400),.4)
bed(sea,M['stk1'],M['river'],.12);[ad(M['stk1']+.25+i*.24,wood(110+i*9),.75) for i in range(8)]
bed(lambda d:loop('g_crowd-1',d),M['atk'],M['free'],.20);[ad(M['atk']+.2+i*.17+sr2.uniform(0,.06),S(['g_arrow-1','g_arrow-2'],.4,g=.5),.5) for i in range(13)];[ad(M['atk']+.5+i*.4,splash(.5),.35) for i in range(5)];ad(M['atk']+.02,boom(50,.8),.5)
holes()
""")])
rep('part2/mix.py',[(OLD,FB+"wt=_wt\n"),("book(M['gb2'],1);","") ,
("holes()\n","""# version 5: plantation, dock, money, prison, three doors
G2=wt('pl1','for almost')-.12;G3=wt('pl1','And the money')-.12;PR=wt('pl2','could put')-.05
bed(wind,M['pl1'],G2,.10);[ad(M['pl1']+.4+i*.9,S(['g_drip-1','g_drip-2'],.6,g=.5),.3) for i in range(int((G2-M['pl1'])/.9))];bed(sea,G2,M['pl2'],.13);[ad(G2+.1+i*.3,step(),.35) for i in range(int((G3-G2)/.3))];[ad(G2+.6+i*.9,wood(120),.35) for i in range(int((G3-G2)/.9))]
[ad(G3+.9+i*.10,S(['g_coin-1','g_coin-2','g_coin-3'] if have('g_coin-1') else ['g_porcelain-2'],.4,g=.4),.4) for i in range(9)]
bed(room,M['pl2'],M['k0'],.9);ad(PR+.12,clank(260,9),.75);ad(PR+.14,boom(52,.7),.6);hush(PR+.9,M['k0']-.05,.4)
bed(room,M['hq1'],M['j40'],.7);W1=wt('hq1','The big')-.05;W2=wt('hq1','The communists')-.05;ad(M['hq1']+.15,pop(420),.4);knock(W1+.15,.6);knock(W1+1.0,.6);ad(W2+.1,creak(.5),.6);ft(W2+.9,M['j40']-.3,.3,.35)
holes()
""")])
rep('rest/mix.py',[(OLD,""),(OLD2,FB+"wt=_wt\n"),
("sw(W('a1','said') if 'said' in L['a1']['x'] else m['a1']+2,.25)","sw(m['a1']+2,.25)"),
("ft(W('b2','Meanwhile'),W('b2','and in the'),.17,.3)","sw(m['b2m'],.35);ft(m['b2m']+.3,m['b2l']-.5,.17,.3)"),
("ad(W('d13','The president')+.1,paper(),.6);[ad(W('d13','The president')+q,","ad(m['d13n']+.1,paper(),.6);[ad(m['d13n']+q,"),
("ad(m['l6']-.05,wood(120),.4);",""),
("(ad(e+1","(ad(e+1",0),("bed(lambda d:loop('g_crickets-1',d,lo=300),e+1,z,.05,1.5)","None"),
("holes()\n","""# version 5: new scenes
S_=lambda q:max(0,float(q))
sw(W('cw1','America feared'),.3);[ad(W('cw1','America feared')+.4+i*.55,whoosh(.35,200,1800),.4) for i in range(3)]
ad(m['turn']+1.15,S('f_foley-wood-slide',.4,g=.4),.6);ft(m['turn']+1.75,m['turn']+2.35,.2,.4);ad(m['turn']+4.3,wood(150),.6);ad(m['turn']+4.32,S('g_impactPlank_medium_002',.35,g=.5),.5);hush(m['turn']+3.0,m['turn']+4.2,.3)
[ad(W('b1n',q)-.05,pop(f),.45) for q,f in(('Ho Chi',340),('An anti',300))];bed(wind,m['b2n'],m['b3'],.12)
[ad(W('b4n',q)-.05,pop(320),.4) for q in('Diem','against')];ad(W('b15','never held')+.05,wood(66),1.);ad(W('b15','never held')+.05,boom(50,.7),.6)
[ad(m['c0']+.2+W5,paper(),.35) for W5 in(0,)];v=W('c0','inside South');[ad(v+.4+i*.12,pop(300+i*18),.28) for i in range(10)];[ad(W('c0',q)-.05,wood(140),.45) for q in('weapons','supplies','and men')];sw(W('c0','And North')+1.1,.35);bed(jungle,m['c0'],m['c1'],.12)
[ad(W('c3n',q)-.05,wood(130),.5) for q in('South','America','North','the Viet')]
R0=float(m['sv1'])+.1;RS=(float(m['car0'])-R0)/5.55
for i in range(5):ad(R0+(i+.72)*RS,creak(.4),.6);ad(R0+(i+.78)*RS,whoosh(.3,300,2200),.5);ad(R0+(i+1.0)*RS,wood(110),.6)
JT=lambda i:float(m['ck1'])+1.0+(i-1)*.92
bed(camp,m['ck1'],m['e11'],.5)
for i in range(1,7):ad(JT(i),S(['f_writing-chalk-draw','f_writing-marker-tick'],.4,g=.6),.8);ad(JT(i)+.12,wood(150-13*i),.4+.07*i)
ad(JT(6)+.75,scratch(.4),.6)
bed(lambda d:loop(['g_wind-1'],d,hi=350),m['tn1'],m['hush'],.35);[ad(W('tn1',q)-.05,pop(300),.35) for q in('Beds','kitchens','storerooms','hidden')];[under(W('tn1','You could')+.6+i*.3,.8) for i in range(6)];[ad(m['tn1']+q,S(['g_drip-1','g_drip-2'],.6,g=.5),.4) for q in(.8,2.1,3.3)]
k1_=W('ko1','In Korea');k2_=W('ko1','and China');sw(k1_+.5,.4);ad(k2_+.2,boom(46,1.2),.7);[ad(k2_+.2+i*.1,whoosh(.4,120,1500),.45) for i in range(5)];ft(k2_+.4,m['g2'],.09,.3)
sw(m['su1']+.3,.35);[ad(m['su1']+q,wood(130),.5) for q in(.9,1.5,2.1)];bed(motor,m['su1']+.5,W('g7','America bombed'),.05)
bed(room,m['i6b'],m['news'],.5);[ad(W('j7n',q)-.03,f,.6) for q,f in(('Weapons',clank(400,10)),('money',paper()))];bed(jetN,W('j7n','and planes'),m['j8'],.22)
sw(m['j11n'],.3);[ad(m['j11n']+.2+i*.15,whoosh(.35,200,1800),.4) for i in range(3)];bed(crowd,W('j11n','protests'),m['j11']-.3,.16)
[ad(W('k1n',q)-.3+i*.13,S(['f_foley-wood-slide','f_foley-card-slide'],.35,g=.4),.5) for q in('shells','fuel','spare') for i in range(5)];bed(room,m['k1n'],m['k1c'],.7);ad(W('k1n','spare')+.8,air(.9),.4)
a_=W('l6b','Vietnam had');b_=W('l6b','And China');sw(a_+.2,.35);[ad(b_+.2+i*.1,whoosh(.4,150,1600),.4) for i in range(3)];hush(float(m['l3'])+5.0,float(m['dark2'])+.6,.45)
holes()
""")])
