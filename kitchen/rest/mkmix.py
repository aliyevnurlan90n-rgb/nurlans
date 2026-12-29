src=open('../part2/mix.py').read()
head=src[:src.index('# Mongols')];tail=src[src.index("P='/tmp/claude-0"):]
head=head.replace("d=t1-t0;x=gen(d)","d=max(.2,t1-t0);x=gen(d);x=x(d) if callable(x) else x").replace("'step','slidew')","'step','slidew','jetN','fire','bub','ping','chalk','snore','steps','rainN','storm','thunder','hum','tvh')")
body=r'''
wt=lambda id,q:L[id]['a']+(L[id]['b']-L[id]['a'])*max(0,L[id]['x'].find(q))/len(L[id]['x'])*.95
def tr(f,*a):
    try:return f(*a)
    except TypeError:return f()
def ringp(d=.62):t=T(d);return (np.sin(2*np.pi*440*t)+np.sin(2*np.pi*480*t))*(np.sin(2*np.pi*20*t)>-.3)*.22*np.minimum(1,t*60)*np.minimum(1,(d-t)*40)
def beep(f=1200,d=.09):t=T(d);return np.sin(2*np.pi*f*t)*.3*np.minimum(1,(d-t)*60)*np.minimum(1,t*200)
def prop(d):t=T(d);return bp(np.tanh(3*np.sin(2*np.pi*78*t)+1.5*np.sin(2*np.pi*39*t))+noise(d)*.3,60,1400)*.35
def motor(d):t=T(d);return bp(np.tanh(2.5*np.sin(2*np.pi*(62+9*np.sin(2*np.pi*.7*t))*t))+noise(d)*.35,50,1100)*.35
def tankN(d):t=T(d);return bp(noise(d),50,420)*1.2+bp(noise(d),900,3200)*(np.sin(2*np.pi*11*t)>.3)*.25
def horn2(d=.35):t=T(d);return bp(np.tanh(2*np.sin(2*np.pi*520*t)+2*np.sin(2*np.pi*640*t)),300,3000)*.18*np.minimum(1,t*60)*np.minimum(1,(d-t)*60)
def bell(f=2600,n=2):
    x=np.zeros(int(SR*(.2*n+.6)))
    for i in range(n):t=T(.6);z=(np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*2.41*t))*np.exp(-t*9)*.3;k=int(i*.2*SR);x[k:k+len(z)]+=z
    return x
def bang(t,g=1.):ad(t,boom(46,1.2),1.1*g);ad(t,whoosh(.9,60,1800),.8*g);ad(t+.02,bp(noise(1.),60,900)*np.exp(-T(1.)*4),.9*g)
def ft(t0,t1,dt=.25,g=.35):
    while t0<t1:ad(t0,step(),g*(.8+.4*rng.random()));t0+=dt
def quack(t,g=.5):
    for i in range(2):q=T(.13);ad(t+i*.2,bp(np.tanh(4*np.sin(2*np.pi*(260-300*q)*q)),500,2600)*np.sin(np.pi*q/.13)*.5,g)
W=wt;m=M
# 5
sw(m['a1'],.3);sw(W('a1','said') if 'said' in L['a1']['x'] else m['a1']+2,.25)
for i in range(9):ad(m['dom']+.05+i*.09,wood(200+i*22),.5)
ad(m['dom']+.95,ting(1500),.35);ad(m['drawn']+.05,chalk(),.6);ad(m['drawn']+.35,chalk(),.6)
bed(wind,m['valley'],m['rope'],.14);bed(jungle,m['valley'],m['rope'],.22)
for i in range(7):ad(m['rope']+.1+i*.3,creak(.26),.3)
bed(jungle,m['rope'],m['night'],.22);ad(m['ding']+.35,bell(),.6);ad(m['ding']+.95,bell(),.4)
bed(jungle,m['night'],m['a12'],.35)
for i in range(9):ad(m['lights']+i*.03,tick(1100+i*90),.35)
ad(m['lights']+.75,gong(),.35)
for i in range(4):bang(m['a12']+.2+i*.55,.35)
bed(wind,m['a12']+.2,m['hat'],.09);sw(W('a12','Almost'),.3)
for q in('ropes','bicycles','a lot'):ad(W('a12',q)-.05,pop(330),.5)
ft(m['hat']+.75,m['hat']+1.5,.18);ad(m['hat']+.1,creak(.3),.3);flipcard(m['one']+.2);ad(m['kn1']+.05,wood(100),1.);ad(m['kn1']+.05,boom(105,.28),1.)
# 6
bed(crowd,m['b1'],W('b1','and cut'),.05);c0=W('b1','and cut')
for i in range(5):ad(c0+.1+i*.13,paper(),.45)
ad(W('b1','Communist')-.05,wood(140),.5);ad(W('b1','Not-comm')-.05,wood(180),.5);ad(W('b1','temporary')-.05,pop(420),.5)
for i in range(4):ad(m['saw']+.08+i*.09,scratch(.1),.7)
ad(m['saw']+.6,pop(260),.5);ad(W('b2','election')-.05,pop(400),.45);ft(W('b2','Meanwhile'),W('b2','and in the'),.17,.3)
sw(W('b3','America'),.3);ad(W('b3','Ngo')-.05,wood(120),.5);ad(W('b3','because he was')+.15,paper(),.6)
for i in range(12):ad(m['b4']+.2+i*.24,paper(),.22);ad(m['b4']+.3+i*.24,wood(230),.10)
ad(m['env']+.05,paper(),.6);ad(m['env']+.65,ting(1300),.5);ad(m['b10z']+.05,tick(700),.3);ad(m['b11']+.02,pop(420),.5)
ad(m['stamp']+.27,wood(70),1.);ad(m['stamp']+1.0,boom(42,.9),1.1);ad(m['stamp']+1.0,wood(55),1.);ad(m['stamp']+1.45,cluck(1),.2)
for i in range(3):t=T(.12);ad(m['stamp']+1.5+i*.16,np.sin(2*np.pi*(3200+900*np.sin(2*np.pi*18*t))*t)*np.sin(np.pi*t/.12)*.25,.45)
# 7
bed(jungle,m['adv'],m['c3'],.22)
for i in range(7):ad(m['c1']+.7+i*.14,pop(280+i*20),.3)
sw(W('c1','And President'),.3);ad(W('c1','some advisers')-.05,pop(420),.5);ad(m['adv']+.4,thud(),.8);ad(m['adv']+.42,clank(300,14),.35)
bang(m['boom1']+.35,1.);bang(m['boom1']+.55,.7)
for i in range(18):ad(m['c3']+.5+i*.09,tick(900+i*30),.22)
bed(jungle,m['c4'],m['c11'],.2)
for i in range(8):ad(m['c4']+.6+i*.38,wood(150+10*(i%3)),.55)
ad(m['c4']+5.2,wood(80),.6);ad(W('c8','spy')-.08,slidew(120,300,.3),.4);ad(W('c10','Time')-.08,slidew(120,300,.3),.4);ad(m['spy2']+.3,pop(500),.4)
bed(crowd,m['c11'],W('c11','By November'),.13);ad(m['chair']+.02,boom(40,1.4),.35);bed(wind,m['chair'],m['c12']+1,.06)
ad(W('c12','And the war')+.95,wood(60),.9);ad(W('c12','And the war')+.95,paper(),.5)
# 8
def car(a,b,g):bed(motor,a,b,g);bed(lambda d:bp(noise(d),80,900),a,b,g*.5)
car(m['car0'],m['splash']+.18,.35);ad(m['car0']+.25,horn2(),.8);bed(cheer,m['d2']-.1,m['splash'],.05)
ad(m['splash']+.16,splash(1.),1.1);ad(m['splash']+.16,boom(50,.8),.8);bed(sea,m['splash']+.3,m['ton'],.14);quack(m['splash']+1.2);quack(m['d3z']+.3,.6);quack(W('d5','Remember')-.4,.35);bed(bub,m['splash']+.4,m['d3'],.15)
ad(m['d5']+.1,wood(130),.4)
b=W('d6','Two days');bed(sea,m['ton'],b,.12)
for i in range(4):bang(W('d6','attacked an')+i*.12,.25)
bed(storm if 'storm' in globals() else wind,b,m['d11'],.22);bed(sea,b,m['d11'],.12);[ad(q,thunder(),.6) for q in(b+.3,m['d7']+.9,m['d9']+1.4)]
for i in range(6):ad(m['d7']-.05+i*.32,beep(900,.12),.25)
for i in range(3):ad(m['squeak']+.05+i*.4,creak(.28),.5)
bed(wind,m['d11'],W('d11','A few'),.10);ad(W('d11','never')-.02,wood(80),.7);bed(sea,W('d11','flying'),m['fish'],.1);[ad(W('d11','flying')+.2+i*.35,splash(.25)[:int(SR*.15)],.35) for i in range(4)]
ad(m['fish']+.1,wood(70),.8);ad(m['fish']+.35,wood(70),.8);ad(m['fish2']+.25,pop(700),.35)
for i in range(14):ad(W('d13','Five hundred')+i*.07,tick(1000+i*30),.25)
ad(W('d13','to two')-.05,pop(300),.6);ad(W('d13','The president')+.3,ting(1700),.6)
car(m['car1'],m['dark']+.42,.35);bed(wind,m['stare'],m['dark'],.10);ad(m['dark']+.05,brake(.4),.5);bang(m['dark']+.42,.8);ad(m['dark']+.45,clank(280,8),.5)
# 9
bed(sea,m['e1'],m['e5'],.14);ft(m['e1'],m['lei'],.1,.4);ad(m['lei']+.02,scratch(),.5);bed(crowd,m['lei']+.2,m['e2'],.07);[ad(m['lei']+.3+i*.12,ting(1200+i*180),.25) for i in range(4)];ad(m['sigh']+.35,air(.8),.4)
sw(m['e5'],.3);[ad(W('e5','somebody')+i*.14,pop(300+i*20),.35) for i in range(12)]
[ad(m['spin']+i*.045,tick(800+i*50),.4) for i in range(32)];ad(m['spin']+1.45,whoosh(.5,200,3000),.8);bed(fire,m['spin']+1.45,m['e11'],.25)
ad(m['e11']+.05,paper(),.7);ad(m['e11']+.3,wood(110),.5);bed(wind,m['e11'],m['ping'],.09);ad(m['pic']+.95,whoosh(1.,100,900),.4);bed(jungle,m['pic']+1,m['e15'],.18)
ad(m['ping']+.10,shot(),.4);ad(m['ping']+.12,ting(2300),.9);ad(m['ping']+1.1,clank(420,10),.3)
sw(m['e15'],.3);ad(W('e15','it tried')-.05,ding(76),.5);bed(chop,W('e15','It built'),m['buck'],.18);bed(jungle,m['buck'],m['e19'],.32)
[ad(m['e16']+i*.21,beep(1200+200*(i%3)),.35) for i in range(int((m['buck']-m['e16'])/.21))];[ad(m['buck']+.1+i*.8,creak(.3),.2) for i in range(3)]
for a in(m['e19']+.5,m['e19']+2.4,m['brg']-.35,m['brg']+.65):ad(a,whoosh(1.,200,3000),.55)
for a in(m['e19']+1.2,m['e19']+3.1,m['brg']+.05,m['brg']+1.05):bang(a,.95)
ad(m['brg']+1.9,bell(2100,1),.5);bed(crowd,m['e20'],m['tap'],.05);[ad(m['tap']+i*.42,wood(170),.6) for i in range(5)];[ad(m['e21']+.2+i*.42,wood(170),.18) for i in range(9)]
ad(m['tun']+.15,whoosh(1.3,80,1400),.7);bed(crowd,m['tun']+.7,m['tun']+2.05,.12);ad(m['tun']+2.05,bp(noise(.5),2500,8000)*np.sin(np.pi*T(.5)/.5),.35)
# 10
[ad(q+i*.12,chalk(),.45) for q in(m['g1']+.1,m['g1']+1.) for i in range(3)];ad(W('g1','America wouldn')+1.1,scratch(),.6);[ad(W('g1','in case')+i*.05,pop(300+i*30),.3) for i in range(9)];ad(m['noch']+.1,slidew(110,90,.8),.3)
[ad(W('g2',q)+i*.1,chalk(),.45) for q in('wear','Beat them','replace','until') for i in range(3)];[(ad(W('g2','And to know')+.25+i*.18,wood(160),.5),ad(W('g2','And to know')+.5+i*.18,slidew(200,700,1.),.15)) for i in range(4)]
ad(m['sum']+.02,gong(),.4);[ad(m['sum']+.4+i*.1,chalk(),.5) for i in range(3)]
[ad(W('g7',q)-.05,pop(360),.5) for q in('More people','more rice','more bullets')];a=W('g7','America bombed');bang(a+.5,1.1);bed(jungle,a+1.5,m['g8'],.3);ad(W('g7','And by')+.1,slidew(200,500,.7),.3);ad(m['hole']+.25,bell(),.6);ad(m['hole']+.8,bell(),.4)
ad(m['g8']+.2,whoosh(2.2,150,2000),.5);r=W('g8','For five');bed(lambda d:bp(noise(d),500,7000),r,m['g9'],.13);ad(r+.2,thunder(),.6);ad(m['umb']+.35,whoosh(.2,500,4000),.6);ad(m['umb']+.4,wood(200),.4)
ft(m['g9'],m['g10'],.09,.4);bed(wind,m['g9'],m['g17'],.06);ad(m['g10']-.1,ringp(.3),.3);sw(m['g12']+.4,.3);sw(m['g14']+.3,.4)
[ad(m['g17']+1.7+i*.35,ting(1400+i*120),.4) for i in range(5)];bed(wind,W('g17','And it paid'),m['door2'],.14);knock(m['door2']+.1);ad(m['door2']+.85,creak(.3),.6);bed(jungle,m['door2']+.9,m['h1'],.13)
# 11: only air and wind
bed(wind,m['h1'],m['i1'],.12);bed(jungle,m['h1'],W('h2','for a country'),.08);[ad(W('h2','for a country')+i*.667,wood(90),.3) for i in range(1,4)];ft(m['quiet']+.2,m['quiet']+1.7,.3,.18);ad(m['quiet']+1.8,wood(120),.15)
# 12
bed(crowd,m['i1'],m['i2'],.10);ad(W('i1','So in')+1.2,whoosh(1.2,150,1600),.4);[ad(m['i2']-.6+i*.35,tick(2400),.45) for i in range(5)]
[ad(m['cal']+i*.115,paper(),.6) for i in range(11)];ad(m['cal']+1.2,wood(120),.5);bed(tvh if 'tvh' in globals() else wind,m['i3'],m['i5'],.05)
[ad(m['pop']+.15+i*.05,pop(300+(i*53)%400),.5) for i in range(34)];[bang(m['i5']+1.7+i*.3,.22) for i in range(9)]
ft(W('i5','A small')+.4,W('i5','A small')+2.6,.13,.35);[ad(W('i5','A small')+1.4+i*.5,shot(),.18) for i in range(5)];ad(W('i5','It failed')-.02,wood(70),.9)
ad(m['news']+.3,paper(),.7);ad(m['news']+.85,slidew(200,900,.25),.4);bed(wind,m['i7'],W('i7','By that'),.05);ad(W('i7','By that')-.05,wood(130),.5);ad(W('i7','By that')+1.6,slidew(200,600,1.),.25)
bed(bub,m['under'],m['i10'],.35);bed(lambda d:bp(noise(d),40,260),m['under'],m['i10'],.4);ad(m['under'],boom(40,1.4),.4)
bed(crowd,W('i10','And both'),W('i10','until'),.06);ad(m['tab']+.02,wood(58),1.);[ad(m[k]-.12,wood(120),.4) for k in('i12','i14','i16')];[ad(m['carp']+.05+i*.2,wood(150+i*30),.45) for i in range(4)];ad(m['i17']+.1,pop(300),.6)
bed(crowd,m['i18'],W('i18','The doughnut'),.13);[ad(m['i18']+.5+i*.2,tick(900),.3) for i in range(9)];ad(W('i18','The doughnut')-.05,pop(280),.6);bed(wind,m['still'],m['nix'],.1);[bang(m['i19']+.1+i*.45,.13) for i in range(5)]
# 13
ad(m['nix']+.02,whoosh(.35,300,3000),.6);ad(m['nix']+.3,boing(),.35);bed(cheer,m['nix']+.3,m['j2'],.06);[ad(m['yrs']+i*.72,wood(140-12*i),.7) for i in range(4)];bed(wind,m['j2b'],m['j3'],.09)
[ad(W('j3','American')+.1+i*.06,whoosh(.5,300,2500),.10) for i in range(8)];ad(W('j3','called')-.02,wood(110),.5);ad(m['j4']-.15,clank(260,9),.7);ad(m['j4'],clank(330,9),.5);bed(jungle,m['j4']-.2,m['j9'],.15)
bed(chop,m['j8'],W('j8','But to'),.14);[bang(W('j8','secretly')+i*.28,.35) for i in range(8)];bed(crowd,m['j9']-.1,m['j10'],.05);[ad(m['j9']+.3+i*.5,tick(2400),.35) for i in range(4)]
bed(crowd,m['j11'],W('j11','At Kent'),.18);bed(wind,W('j11','At Kent'),m['j12'],.10)
ad(W('j12','the South went'),slidew(200,420,.9),.25);ad(W('j12','It went'),scratch(),.6);a,b=W('j12','the North'),W('j12','The South held');bed(tankN,a,b,.4);bed(jetN,b,m['plan'],.12);[bang(b+.5+i*.4,.5) for i in range(7)]
bed(jetN,m['plan'],m['j13'],.13);ad(m['plan']+.5,tick(800),.4);ad(m['plan']+.95,slidew(300,900,.25),.35);[ad(W('j13',q)+.3,ting(1500),.45) for q in('America leaves','the prisoners','the shooting')];ad(m['j13'],paper(),.5)
ad(W('j18','won the')-.05,ding(84),.5);ad(W('j18','won the')+.1,ding(88),.4);ad(m['ring']+.05,ringp(.35),.8);ad(m['ring']+.5,ringp(.35),.8);ad(m['click']+.02,wood(210),.9);ad(m['click']+.04,tick(700),.6)
bed(prop,m['j23'],m['y8'],.09);ad(m['y8']+.1,boom(48,.8),.6);ad(m['y8']+.7,creak(.4),.5)
# 14
ft(W('k1','Nixon had'),W('k1','Congress'),.38,.3);bed(chop,W('k1','Nixon had'),W('k1','Congress'),.07);ad(W('k1','and cut')-.02,paper(),.8);ad(W('k1','and cut')+.05,wood(90),.5);bed(tankN,W('k1','So when')+.5,W('k1','the South picked'),.22)
[ad(m['noans']+i*1.05,ringp(.62),[.9,.7,.5][i]) for i in range(3)];bed(wind,m['noans'],m['k2'],.05);bed(tankN,m['k2']+.2,W('k2','The Americans'),.2);bed(lambda d:bp(noise(d),900,4000),W('k2','the radio'),m['xmas'],.05)
[ad(m['xmas']+.05+i*.21,bell(3600+300*(i%2),1),.35) for i in range(8)];bed(motor,m['xmas'],m['walk'],.10);ft(m['walk'],m['k4'],.055,.4)
bed(chop,m['k4'],W('k4','And then'),.12);bed(sea,m['k4'],m['note'],.09);bed(prop,W('k4','saw'),m['k5'],.05);bed(prop,m['k5'],W('k5','So he'),.13);bed(lambda d:bp(noise(d),1200,5200)*(rng.random(int(d*SR))>.3),W('k5','His radio')+.4,W('k5','So he'),.18)
[ad(W('k5','So he')+.1+i*.12,scratch(.1),.25) for i in range(10)];ad(W('k5','and dropped')+.05,prop(1.6),.35);ad(W('k5','and dropped')+1.6,paper(),.8);bed(sea,m['note'],m['l1'],.10);[ad(m['k6']+i*.13,scratch(.1),.18) for i in range(7)]
for s in range(3):
    a=m['push']+s*1.67;ft(a,a+.85,.05,.45);ad(a+.05,creak(.5),.5);ad(a+.8,whoosh(.4,200,2200),.5);ad(a+1.28,splash(1.),1.1);ad(a+1.28,boom(46,.8),.8)
bed(prop,m['land'],m['land']+5,.22);bed(wind,m['land'],m['land']+5,.14);[ (ad(m['land']+q,brake(.25),.45),ad(m['land']+q,thud(),.9)) for q in(2.6,3.15)];ad(m['land']+3.5,brake(1.2),.25);ad(m['kids']+.2,creak(.25),.6)
[(ad(m['kids']+.45+i*.5,pop(380+i*45),.45),ad(m['kids']+.85+i*.5,step(),.6)) for i in range(5)];bed(cheer,m['kids']+3.15,m['l1']+.3,.4,.2)
# 15
bed(tankN,m['l1']+.4,m['l1']+3.2,.35);ad(m['l1']+2.5,clank(150,6),.8);ad(m['l1']+2.5,boom(50,.7),.7);bed(wind,W('l1','America still'),m['l3'],.09);bed(sea,W('l2','And many'),m['l3'],.12);bed(wind,m['l3'],m['sits'],.05)
ad(m['sits']+.7,wood(200),.2);knock(m['kn2']+.05);ad(m['opn'],creak(.35),.6);bed(jungle,m['opn'],m['l10'],.16);ad(m['l6']-.05,wood(120),.4);ad(m['l10'],slidew(200,400,.6),.3);ad(W('l10','left after'),slidew(400,200,.7),.3);ad(W('l10','and both')+.2,pop(400),.5);ad(W('l10','that they'),pop(340),.5)
[ad(m['years']+.9+5.*(i/70)**1.0,tick(700+i*18),.28) for i in range(70)];[ad(m['years']+1.3+i*.3,wood(100+i*9),.3) for i in range(12)];bed(motor,m['years']+2.4,m['kn3'],.10,.8);bed(crowd,m['years']+2.8,m['kn3'],.07,.8);[ad(m['years']+3+i*.55,horn2(.14),.35) for i in range(6)];ad(m['years']+5.95,ding(84),.5)
knock(m['kn3']+.05);ad(m['kn3']+1.35,creak(.35),.6);bed(motor,m['kn3']+1.4,m['eat'],.05);bed(crowd,m['kn3']+1.4,m['eat'],.03);[ad(q,horn2(.12),.18) for q in(m['l11']+.8,m['chk']+1.6,m['think']+.7)];ad(m['chk']+.35,creak(.3),.3);ad(m['chk']+1.,pop(440),.45)
[ad(m['eat']+.9+i*.3,bp(noise(.08),300,2400)*np.sin(np.pi*T(.08)/.08),.35) for i in range(5)];ad(m['eat']+.1,wood(180),.35)
ad(m['cta']+.45,pop(300),.6);ad(m['cta']+.9,pop(420),.6);ad(m['cta']+1.15,pop(520),.6);ad(m['cta']+1.3,ding(84),.4)
'''
open('mix.py','w').write(head+body+tail)
