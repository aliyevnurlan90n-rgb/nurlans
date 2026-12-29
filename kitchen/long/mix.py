# Sound for the long video: every effect is made here. usage: python mix.py  -> out/final.wav (voice+effects), out/fx.wav (effects only)
import json,subprocess,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt
src=open('../audio/mix.py').read();a=src.index("def bp(");b=src.index("tt=np.arange(N)/SR")
TL=json.load(open('tl.json'));SH=json.load(open('scenes.json'));SR=48000;DUR=TL['dur'];N=int(SR*DUR);rng=np.random.default_rng(4);fx=np.zeros(N,np.float32);amb=np.zeros(N,np.float32)
P='/tmp/claude-0/s/548149178568/scratchpad/'
body=src[a:b];i=body.index('import subprocess');j=body.index('def whoosh');exec((body[:i]+body[j:]).replace("fx=np.zeros(N);mu=np.zeros(N)",""))
exec(src[src.index('def clank('):src.index('def phone(')])
tt=np.arange(N,dtype=np.float32)/SR
L={l['id']:l for l in TL['L']}
def add(b,t,x,g=1.):
    i=int(max(0,t)*SR);j=min(N,i+len(x))
    if i<N:b[i:j]+=(x[:j-i]*g).astype(np.float32)
# shots by id: list of (start,end)
Q={}
for i_,a_,b_ in SH:Q.setdefault(i_,[]).append((a_,b_))
def at(id,k,u):s=Q[id][k];return s[0]+(s[1]-s[0])*u
def E(id,k,u,x,g):add(fx,at(id,k,u),x,g)
def seg(id,k,gen,g,fade=.25,u0=0,u1=1):
    a_,b_=at(id,k,u0),at(id,k,u1);d=b_-a_+fade;x=gen(d);n=len(x);f=int(fade*SR);e=np.ones(n);e[:f]=np.linspace(0,1,f);e[-f:]=np.linspace(1,0,f);add(amb,a_-fade/2 if a_>fade else a_,x*e,g)
# ambiences
def sea(d):t=T(d);return bp(noise(d),90,900)*(.55+.45*np.sin(t*.9+rng.random()*6))+.25*bp(noise(d),900,4000)*(.5+.5*np.sin(t*1.3))
def wind(d):t=T(d);return bp(noise(d),160,700)*(.6+.4*np.sin(t*.7))
def rainN(d):return bp(noise(d),900,8000)*.55+bp(noise(d),200,900)*.25
def storm(d):return rainN(d)+wind(d)*.9+sea(d)*.7
def eng(f=92,m=0,sput=0):
    def g(d):
        t=T(d);ff=f*(1+.02*np.sin(t*2.2)+.01*np.sin(t*5.1));ph=2*np.pi*np.cumsum(ff)/SR;x=np.tanh(1.6*(np.sin(ph)+.7*np.sin(2*ph+.4)+.45*np.sin(3*ph)+.3*np.sin(5*ph)))*(.8+.2*np.sin(ph/2))
        if sput:x*=1-.8*(np.sin(t*9.3)*np.sin(t*2.7)>.62)
        x=x+.3*bp(noise(d),200,1800);return bp(x,None,420) if m else x
    return g
def chop(r=11):
    def g(d):t=T(d);k=np.maximum(0,np.sin(2*np.pi*r*t))**3;return bp(noise(d),60,1100)*k*2.4+.25*np.sin(2*np.pi*66*t)*k+.12*bp(noise(d),1800,5000)
    return g
def jetN(d):return bp(noise(d),120,1500)*.9+.3*bp(noise(d),1500,6000)
def crowd(d):
    t=T(d);x=np.zeros(len(t))
    for i in range(9):
        r=3+rng.random()*3;x+=bp(noise(d),260+i*90,480+i*150)*np.maximum(0,np.sin(2*np.pi*r*t+rng.random()*6)*np.sin(t*(.6+rng.random())+rng.random()*6))
    return x*.8
def cheer(d):t=T(d);x=sum(bp(noise(d),500+i*260,760+i*330) for i in range(5));return x*np.minimum(1,t*4)*(.8+.2*np.sin(t*31))*.8
def jungle(d):
    t=T(d);x=bp(np.sin(2*np.pi*5200*t)*(np.sin(2*np.pi*23*t)>.1)*(.6+.4*np.sin(t*2.1)),4000,7000)*.10+wind(d)*.22;q=.4
    while q<d-.8:
        y=np.zeros(int(SR*.6));f=1800+rng.random()*900
        for k in range(3):
            u=T(.1);z=np.sin(2*np.pi*(f*u+f*1.6*u*u))*np.sin(np.pi*u/.1)*.18;s=int(k*.14*SR);y[s:s+len(z)]+=z
        s=int(q*SR);y=y[:len(x)-s];x[s:s+len(y)]+=y*1.2;q+=1.3+rng.random()*2.2
    return x
def fire(d):
    x=bp(noise(d),90,700)*.5;c=np.zeros(len(x));ix=rng.integers(0,len(x),int(d*45));c[ix]=rng.standard_normal(len(ix))*6;return x+bp(c,900,6500)*1.4
def hum(d):t=T(d);return bp(noise(d),60,240)
def tvh(d):t=T(d);return bp(noise(d),700,3000)*.25*(.6+.4*np.sin(t*17)*np.sin(t*2.3))+hum(d)*.6
def fanN(d):t=T(d);return bp(noise(d),90,700)*(.7+.3*np.sin(2*np.pi*9*t))
def bub(d):
    x=np.zeros(int(SR*d))
    for i in range(int(d*10)):
        s=int(rng.random()*max(.1,d-.2)*SR);y=pop(160+rng.random()*160)*.12;y=y[:len(x)-s];x[s:s+len(y)]+=y
    return x
def cannon():return np.concatenate([boom(48,1.1)*1.2+bp(noise(1.1),60,1600)*np.exp(-T(1.1)*5)*1.3,np.zeros(10)])
def splash(k=1.):d=1.5;t=T(d);return (bp(noise(d),300,5000)*np.minimum(1,t*20)*np.exp(-t*3)+bp(noise(d),80,500)*np.exp(-t*5)*1.2)*k
def air(d=1.):t=T(d);return bp(noise(d),250,2400)*np.sin(np.pi*t/d)**2
def thud():return boom(60,.45)+bp(noise(.45),150,1500)*np.exp(-T(.45)*24)*.6
def tick(f=2600):t=T(.05);return np.sin(2*np.pi*f*t)*np.exp(-t*90)*.5
def ping():t=T(1.1);return np.sin(2*np.pi*1180*t)*np.exp(-t*4)*.35
def boing():t=T(.5);return np.sin(2*np.pi*(150*t+60*np.sin(2*np.pi*9*t)/(9*2*np.pi)*3+90*t*t))*np.exp(-t*6)*.8
def chalk():t=T(.09);return bp(noise(.09),2200,7000)*np.sin(np.pi*t/.09)
def step():return bp(noise(.09),80,900)*np.exp(-T(.09)*45)
def slidew(f0,f1,d):t=T(d);return np.sin(2*np.pi*(f0*t+(f1-f0)*t*t/(2*d)))*np.sin(np.pi*t/d)*.35
def steps(id,k,n,g=.5,u0=.05,u1=.95):
    for i in range(n):E(id,k,u0+(u1-u0)*i/n,step(),g)
# beds: id -> (generator, level) for each shot
O=.30
B={'h1':[(sea,.16),(eng(92,0,1),.20)],'h2':[(eng(92,1),.17)],'h4':[(sea,.12),(eng(90),.12)],'h5':[(eng(92,1),.17)],
'a3':[(crowd,.24)],'b2':[(jungle,.5)],'b3':[(jungle,.5)],'b4':[(jungle,.5)],'b5':[(jungle,.5)],'b6':[(jungle,.5)],
'c2':[(hum,.4),(rainN,.05)],'d2':[(fire,.10),(crowd,.09)],'d3':[(fire,.18)],'d4':[(fire,.18)],
'p1':[(sea,.13),(eng(90,0,1),.18)],'p2':[(eng(90,1,1),.17)],'p3':[(eng(90,1,1),.17)],'p4':[(eng(90,1,1),.17)],'p5':[(eng(90,1,1),.17)],
'e4':[(rainN,.22)],'e5':[(rainN,.22)],'e7':[(jungle,.7)],'e8':[(hum,.4)],'e10':[(jetN,.10)],'e11':[(jetN,.20)],
'f1':[(tvh,.22)],'f5':[(rainN,.12),(wind,.07)],'g1':[(crowd,.10)],'g2':[(hum,.2)],'j2':[(fanN,.12)],'j3':[(fanN,.12)],'j5':[(sea,.10),(wind,.08)],
'k2':[(sea,.08),(wind,.08),(eng(96),.04)],'k3':[(sea,.08),(wind,.08)],'k4':[(sea,.08),(wind,.08)],'k5':[(sea,.13)],'k6':[(sea,.10),(wind,.10),(eng(88,0,1),.20)],'k8':[(sea,.08)],'k9':[(sea,.08)],'l1':[(sea,.055)],'l3':[(hum,.2)]}
for id,V_ in B.items():
    for k in range(len(Q[id])):
        for g_,v_ in V_:seg(id,k,g_,v_)
seg('l4',0,hum,.3);seg('l5',0,hum,.25);seg('a2',0,crowd,.5);seg('a2',1,crowd,.16);seg('c4',1,storm,.18);seg('c4',2,storm,.18);seg('c4',0,hum,.2);seg('d5',0,hum,.55);seg('d5',1,hum,.45);seg('e2',0,eng(118),.13);seg('e2',0,wind,.09);seg('e2',1,rainN,.22);seg('e6',1,chop(10),.26);seg('e6',1,jungle,.3)
seg('e9',0,jetN,.16);seg('e9',2,jetN,.18);seg('f3',0,crowd,.3);seg('f3',1,hum,.4);seg('f4',0,hum,.4);seg('f4',1,tvh,.30);seg('j8',1,crowd,.42);seg('j8',2,wind,.10);seg('j4',0,sea,.10);seg('j4',0,chop(11),.24);seg('j4',1,sea,.13);seg('k1',0,eng(110),.12);seg('k1',0,sea,.05);seg('k1',1,eng(94),.20);seg('k1',1,sea,.10);seg('k1',2,sea,.10);seg('k1',2,wind,.08);seg('k7',0,eng(84),.26,.25,0,.55);seg('k7',0,wind,.08);seg('i5',1,fire,.08);seg('l2',1,hum,.25);seg('b7',0,wind,.14)
# events
for u in(.2,.45,.7):E('h1',0,u,clank(240,14),.10)
E('h2',1,.02,whoosh(.25,400,2200),.35);E('h2',1,.10,boing(),.35)
for i in range(5):E('h2',1,.12+i*.10,pop(330+i*55),.35)
seg('h3',0,eng(92,1),.17);seg('h3',1,sea,.13);seg('h3',1,eng(92),.08);E('h4',0,.05,air(1.6),.25);E('h5',0,.6,squeak(),.25)
E('h6',0,.93,slidew(700,240,.5),.4);E('h6',1,.0,air(1.),.35)
for i in range(9):E('h7',0,.02+i*.062,pop(300+i*32),.30);E('h7',0,.02+i*.062,paper(),.3)
E('h7',0,.64,boom(48,.8),.6)
E('a2',0,.80,tick(900),.6);E('a2',0,.80,squeak(),.25);E('a2',1,.27,paper(),.7);seg('a2',1,cheer,.10,.5,.84,1)
E('a3',0,.16,ting(1700),.7);E('a3',0,.64,ding(64),.3)
for i in range(5):E('a4',0,.36+i*.03,chalk(),.25)
E('a4',0,.735,ding(79),.5);E('a4',0,.75,ding(84),.5);steps('a5',0,14,.6,.12,.42);E('a5',0,.44,thud(),.7)
for i in range(9):E('a5',0,.55+i*.035,bp(noise(.16),300,2500)*np.sin(np.pi*T(.16)/.16),.18)
E('a5',0,.87,ding(76),.35);E('a5',0,.885,ding(83),.35)
E('b2',0,.04,ting(1900),.6)
for i in range(6):E('b3',0,.06+i*.16,bp(noise(.45),70,520)*np.sin(np.pi*T(.45)/.45),.8);E('b3',0,.10+i*.16,squeak(),.14)
for i in range(12):E('b4',0,.04+i*.08,tick(1500+i%2*400),.18);E('b4',0,.04+i*.08,step(),.45)
E('b5',0,.7,squeak(),.35);E('b6',0,.55,slidew(300,180,.4),.5)
for u in(.12,.4,.7):E('b7',0,u,boom(42,1.2),.7)
E('b7',1,.09,bp(noise(.7),200,3000)*np.exp(-T(.7)*5),.9);E('b7',1,.09,boom(44,.9),1.);
def thunder():d=2.6;t=T(d);return bp(noise(d),40,380)*np.exp(-t*1.4)*np.minimum(1,t*9)*2.2
E('c1',1,.05,thunder(),.9);E('c1',1,.6,thunder(),.6);E('c4',1,.2,thunder(),.35)
for i in range(3):E('c2',0,.05+i*.33,ping(),.8);E('c2',0,.06+i*.33,buzz(),.5)
for u,g in((.02,1.),(.13,.8),(.24,1.),(.36,.7),(.47,.9),(.58,.8),(.70,1.)):E('c3',1,u,cannon(),g*.75);E('c3',1,u+.09,splash(),.25)
E('c3',1,.90,ding(60),.25)
for u in(.1,.32,.5):E('c4',0,u,paper(),.6)
E('c4',0,.72,thud(),.4);E('c4',2,.12,splash(),.5);E('c4',2,.18,boing(),.6);E('c4',2,.45,pop(400),.35);E('c4',2,.88,splash(),.4)
E('c6',0,.82,thud(),1.4);E('c6',0,.82,boom(46,.8),.8)
for i in range(26):E('n7',0,.22+i*.026,pop(200+rng.random()*160),.13)
E('d1',1,.5,squeak(),.12);E('d1',1,.61,bp(noise(.5),300,2500)*np.sin(np.pi*T(.5)/.5),.5);E('d1',1,.72,pop(380),.5)
E('d2',0,.05,air(2.),.35);seg('d2',0,bub,.5);seg('d3',0,bub,.8);seg('d4',0,bub,.8);E('d4',0,.52,whoosh(.2,500,3000),.35);E('d4',0,.80,slidew(420,200,.5),.5)
for u in(.12,.36,.58,.82):E('d5',0,u,boom(36,1.4),1.1);E('d5',0,u+.02,bp(noise(.9),700,3500)*np.exp(-T(.9)*6),.12)
for i in range(6):E('d5',1,.04+i*.15,step(),.35);E('d5',1,.10+i*.15,tick(1900),.10)
E('p2',0,.3,squeak(),.25);E('p5',0,.66,slidew(500,220,.5),.45)
E('e1',0,.1,air(1.2),.2);seg('e1',0,eng(58,1),.22,.3,.1,.95)
for id,k in(('e14',0),('e6',0),('e9',1)):
    for i in range(12):E(id,k,.03+i*.045,chalk(),.22+.08*(i%3))
    E(id,k,.62,ding(81),.25)
for i in range(6):E('e2',0,.1+i*.12,air(.5),.18)
seg('e2',1,eng(52),.16);seg('e5',0,eng(56),.24,.3,.15,.95)
for i in range(3):E('e2',1,.1+i*.3,splash(.6),.35)
E('e4',0,.68,squeak(),.3);E('e5',0,.50,splash(),.9);E('e5',0,.70,slidew(400,190,.6),.5)
for i in range(3):E('e6',1,.12+i*.3,bp(noise(.3),600,2800)*np.sin(np.pi*T(.3)/.3),.45);E('e6',1,.16+i*.3,bp(noise(.3),600,2800)*np.sin(np.pi*T(.3)/.3),.5)
for i in range(7):E('e7',0,.08+i*.045,clank(620+i*45,16),.22)
wm=[76,79,83,81,79,76,79,74]
for i,m in enumerate(wm):
    t_=T(.24);f_=440*2**((m-69)/12)*2;E('e7',0,.54+i*.055,np.sin(2*np.pi*f_*t_+.6*np.sin(2*np.pi*6*t_))*np.sin(np.pi*t_/.24)*.25,.5)
for i in range(12):E('e8',0,.03+i*.08,tick(1500+i*90),.5)
E('e8',0,.72,buzz(),.4)
for i in range(3):E('e9',2,.04+i*.10,bp(noise(.25),200,2600)*np.exp(-T(.25)*14),.55);E('e9',2,.07+i*.10,paper(),.4)
E('e10',0,.02,tick(1200),.5);E('e10',0,.02,bp(noise(.12),1200,4000),.10);E('e10',0,.7,bp(noise(.12),1200,4000),.10);E('e10',0,.8,ding(60),.2)
for i in range(4):E('e11',0,.31+i*.04,paper(),.8);E('e11',0,.31+i*.04,bp(noise(.3),200,2500)*np.exp(-T(.3)*12),.5)
E('e11',0,.42,whoosh(.9,200,2500),.5);E('e11',0,.41,slidew(300,900,.35),.5)
for i in range(7):E('e11',0,.52+.30*(i+1)/8,pop(300+i*45),.55)
for i in range(4):E('f1',0,.15+i*.2,ting(2100),.18)
E('f2',0,.08,ding(76),.25);E('f2',0,.5,bp(noise(1.),1500,6000)*np.sin(np.pi*T(1.)),.12);E('f2',0,.8,buzz(),.35)
for j in range(6):E('f3',0,j*.17+.0,slidew(500,1500,.35),.10);E('f3',0,j*.17+.035,boom(70,.6),.5);E('f3',0,j*.17+.05,bp(noise(.9),2500,8000)*np.exp(-T(.9)*4),.14)
for i in range(16):add(fx,Q['f3'][1][0]+i*.24,boom(58,.4),.5)
E('f4',0,.02,boom(40,1.2),.7);E('f4',1,.02,tick(500),.6);E('f4',1,.5,boom(44,.9),.35)
E('f6',0,.31,pop(260),.6);E('f6',0,.70,boom(50,.7),.3)
for i in range(10):E('g1',1,.22+i*.03,ting(1500+rng.random()*900),.35)
E('g1',1,.55,pop(340),.5)
for i in range(6):E('g2',0,.05+i*.16,boom(64,.18),.5);E('g2',0,.10+i*.16,boom(56,.16),.35)
for i in range(22):E('g3',0,.52*i/22,tick(1100),.45)
E('g3',0,.53,thud(),.7)
for i in range(3):E('g3',0,.60+i*.05,chalk(),.5)
E('g3',1,.15,boom(46,1.),.7)
E('i1',0,.75,ding(67),.2);E('i2',0,.24,whoosh(.18,400,2000),.4);E('i2',0,.36,thud(),1.);E('i3',0,.24,whoosh(.18,400,2000),.4);E('i3',0,.36,thud(),1.)
E('i4',0,.18,whoosh(.18,400,2000),.4);E('i4',0,.27,boing(),.9);E('i5',0,.34,pop(300),.5);E('i5',0,.46,thud(),.7)
steps('i6',0,12,.4);E('i6',1,.15,ding(84),.35);E('i6',1,.17,ding(88),.3)
for i in range(4):E('i6',1,.53+i*.03,bp(noise(.22),200,1500)*np.sin(np.pi*T(.22)/.22),.55)
seg('j8',1,eng(56,1),.35,.3,0,.8)
E('j2',0,.02,bp(noise(.7),900,4000)*np.sin(np.pi*T(.7)/.7),.25);E('j2',0,.35,squeak(),.12)
for i,m in enumerate((84,88,91,88,84,91,96,91)):E('j2',0,.74+i*.03,ding(m),.30)
E('j3',0,.8,slidew(500,220,.4),.35)
E('j4',1,.12,bp(noise(1.8),120,900)*np.sin(np.pi*T(1.8)/1.8),.6);E('j4',1,.18,clank(130,3),.4);E('j4',1,.52,splash(1.3),1.)
seg('j5',0,eng(100),.10,.6,.25,1);E('j5',0,.62,pop(420),.25)
for i in range(5):E('k1',2,.14+i*.09,paper(),.45)
E('k1',2,.62,paper(),.8);E('k3',0,.05,tick(700),.4);E('k2',0,.82,ding(72),.2);E('k4',0,.2,boom(52,.7),.6)
for a_ in(.02,.24,.46):E('k5',0,a_,clank(130,4),.4);E('k5',0,a_+.17,splash(1.3),1.);E('k5',0,a_+.17,boom(44,.8),.6)
for u,g in((.165,1.),(.355,.7),(.455,.45)):E('k7',0,u,bp(noise(.35),1200,5200)*np.exp(-T(.35)*10),g*.7);E('k7',0,u,thud(),g*.9)
E('k7',0,.46,bp(noise(1.),900,3500)*np.exp(-T(1.)*3),.25);seg('k7',0,cheer,.22,.4,.70,1);seg('k8',0,cheer,.07);seg('k9',0,cheer,.24,.3,.30,1)
for i in range(8):E('k9',0,.36+i*.07,pop(300+rng.random()*300),.25)
for i in range(14):E('l1',0,.05+i*.065,ding((69,72,76,79,81)[i%5]),.045)
steps('l2',0,8,.4,.05,.45);E('l2',0,.5,step(),.6);E('l2',0,.52,ding(76),.2)
E('l2',1,.58,boing(),.4);E('l3',0,.08,squeak(),.4);E('l3',0,.6,squeak(),.4);E('l4',0,.7,ding(79),.16)
c=L['l5']['a']+.9
for i,m in enumerate((72,76,79)):add(fx,c+i*.15,pop(330+i*70),.4);add(fx,c+i*.15,ding(m),.28)
add(fx,c+1.2,tick(1800),.7);add(fx,c+1.55,tick(1800),.7);add(fx,c+1.57,ding(88),.35);E('l6',0,.03,whoosh(.2,500,3000),.3);E('l6',0,.10,pop(420),.4)
# new comedy scenes
def lev(id,k,v,x,g):add(fx,L[id]['b']+v,x,g)   # v seconds after the line ends
def crick(d=1.0):
    t=T(d);return bp(np.sin(2*np.pi*4300*t)*(np.sin(2*np.pi*31*t)>0)*(np.sin(2*np.pi*2.6*t)>.1),3500,6000)*.5
for id in('h8','h9'):seg(id,0,eng(92,1),.17)
for id in('b8','b9','b10'):seg(id,0,wind,.10);seg(id,0,jungle,.35)
seg('b11',0,jungle,.4);seg('b11',1,wind,.1)
for id in('c7','c8','c9','c10'):seg(id,0,hum,.4);E(id,0,.5,ping(),.45)
for id in('n1','n2','n3','n4','n5','n6'):seg(id,0,sea,.13)
seg('n1',0,eng(58),.18,.4,0,.6);seg('n7',0,sea,.06)
seg('d6',0,jungle,.4);seg('d7',0,jungle,.5);seg('d8',0,jungle,.5);seg('d9',0,fire,.14);seg('d9',0,bub,.4)
for id in('e16','e17'):seg(id,0,hum,.4)
seg('k10',0,sea,.09);seg('k11',0,sea,.09);seg('k12',0,sea,.08)
lev('a7',0,.05,crick(.7),.25)
for i in range(12):E('a8',0,min(.96,.10+i*.075),paper(),.55);E('a8',0,min(.97,.13+i*.075),pop(220),.12)
s0=Q['a9'][0][0]
for q in(.55,1.1,1.65,2.2):add(fx,s0+q,pop(620),.45);add(fx,s0+q+.04,ding(86),.12)
add(fx,s0+3.0,ding(67),.25);E('a10',0,.25,air(.5),.25);E('a10',0,.32,ding(88),.35)
E('b8',0,.02,squeak(),.12);E('b9',0,.04,pop(500),.35);E('b10',0,.45,ting(1900),.6)
E('b11',0,.03,squeak(),.6);E('b11',0,.16,squeak(),.5);E('b11',0,.31,clank(170,8),.45);E('b11',1,.37,ting(2000),.5);E('b11',1,.38,boom(48,.8),.7)
E('m1',0,.05,pop(320),.5);E('m1',0,.60,thud(),1.);E('m1',0,.61,whoosh(.5,400,2600),.45);E('m1',0,.62,slidew(300,1100,.5),.4)
lev('m3',0,.05,ding(60),.3)
for i in range(8):E('m4',0,.02+i*.018,tick(1200+i*90),.35)
E('m4',0,.17,ding(83),.35);E('m4',0,.37,slidew(260,900,1.0),.5);E('m4',0,.73,pop(300),.5);E('m4',0,.80,squeak(),.35)
lev('m5',0,-.05,crick(.6),.25)
for i in range(8):E('m6',0,.42+i*.058,clank(900+i*30,30),.30);E('m6',0,.42+i*.058,tick(500),.6)
add(fx,L['m7']['b']+.05,crick(max(.5,L['m8']['a']-L['m7']['b'])),.4);lev('m8',0,.02,boom(52,.6),.5)
for i in range(9):E('m9',0,.12+i*.033,pop(260+i*30),.35)
for i in range(34):E('m9',0,.56+i*.0105,pop(190+rng.random()*220),.20)
lev('m10',0,.0,crick(.5),.25);E('m11',0,.66,ding(88),.3)
lev('c8',0,.05,buzz(),.35);lev('c9',0,.05,crick(.5),.25);E('c10',0,.7,boing(),.5)
E('n1',0,.50,thud(),.9);E('n1',0,.52,clank(150,5),.4)
for i in range(4):E('n1',0,.58+i*.07,splash(.7),.4)
steps('n2',0,12,.5);E('n3',0,.0,steps and step(),.3)
E('n3',0,.22,squeak(),.6);E('n3',0,.30,ding(79),.25);E('n3',0,.33,ding(83),.25);E('n3',0,.36,ding(88),.25)
E('n4',0,.02,boom(60,.5),.4);E('n6',0,.03,clank(400,18),.15);lev('n6',0,.05,cheer(.9),.15)
def snore():
    d=1.5;t=T(d);return bp(noise(d),90,900)*np.maximum(0,np.sin(np.pi*np.minimum(1,t/.9)))*(.55+.45*np.sin(2*np.pi*27*t))*1.4
E('d6',0,.72,snore(),.55);E('d7',0,.02,bp(snore(),None,420),1.0);E('d8',0,.55,bp(snore(),None,420),1.0);E('d9',0,.02,snore(),1.0);E('d9',0,.72,pop(300),.4)
for i in range(5):E('e12',0,.1+i*.07,chalk(),.25)
E('e13',0,.75,crick(.5),.2);E('e15',0,.05,splash(.5),.5);E('e15',0,.6,boom(56,.4),.4)
for id in('e16','e17'):
    for i in range(4):E(id,0,.1+i*.22,tick(1700),.4)
E('e17',0,.75,squeak(),.35);E('e18',0,.03,squeak(),.25);E('e18',0,.5,ding(79),.35);E('e18',0,.55,ding(84),.35);E('e18',0,.60,ding(88),.35)
E('g4',0,.75,crick(.4),.2);lev('g5',0,.0,boom(46,.8),.5)
lev('i7',0,.0,crick(.6),.25)
for i in range(5):E('i8',0,.42+i*.05,bp(noise(.22),1500,5200)*np.sin(np.pi*T(.22)/.22),.5)
E('k10',0,.05,splash(.8),.5);E('k11',0,.6,splash(1.1),.8);lev('k12',0,.1,squeak(),.5)
# maps and new jokes
def thump(id,k,u,g=.8):E(id,k,u,thud(),g)
def swish(id,k,u,g=.35):E(id,k,u,whoosh(.35,400,2400),g)
seg('b1',1,wind,.10);seg('b1',1,jungle,.4);seg('c1',1,storm,.26);seg('c3',1,storm,.26);seg('d1',1,jungle,.7)
E('a1',0,.25,pop(320),.4);E('a1',0,.45,ding(76),.25)
swish('a11',0,.04);steps('a11',0,6,.45,.12,.58);thump('a11',0,.60,.5);thump('a12',0,.10,.7)
swish('a13',0,.02);steps('a13',0,7,.45,.10,.66);thump('a13',0,.68,.5);E('a6',0,.05,ding(79),.3);E('a6',0,.08,ding(84),.25)
swish('a14',0,.02);steps('a14',0,7,.5,.08,.58);thump('a14',0,.60,.6);thump('a15',0,.10,.8);add(fx,L['a16']['b']+.05,crick(.5),.35)
steps('a17',0,9,.5,.30,.60);steps('a17',0,8,.4,.44,.72);E('a17',0,.80,ding(84),.3);E('a17',0,.83,ding(88),.3)
swish('b1',0,.12);thump('b1',0,.36,.5)
for i in range(8):E('m6',1,.10+i*.085,clank(700+i*25,24),.35);E('m6',1,.14+i*.085,thud(),.35)
swish('m12',0,.12);swish('m12',0,.62)
for i in range(6):E('m12',0,.28+i*.05,thud(),.4);E('m12',0,.74+i*.035,thud(),.4)
thump('m13',0,.02,.5);add(fx,L['m13']['b']+.02,crick(.5),.25)
seg('c1',0,sea,.06);E('c1',0,.35,pop(420),.35)
for i in range(12):E('c3',0,.05+i*.035,pop(240+i*24),.3)
E('c3',0,.50,ding(70),.3)
swish('n8',0,.50);E('n8',0,.66,pop(420),.4)
for i in range(26):E('n10',0,.06+i*.028,pop(220+rng.random()*260),.22)
for u in(.02,.15,.30):swish('d1',0,u,.4)
seg('e1',0,eng(58,1),.10);seg('e19',0,eng(58,1),.18);E('e19',0,.6,squeak(),.25);seg('e20',0,eng(46,1),.22);seg('e21',0,eng(46,1),.22);add(fx,L['e21']['b'],crick(.6),.3)
steps('j1',0,6,.4,.05,.36);E('j1',0,.40,squeak(),.4)
for i in range(4):E('j6',0,.2+i*.18,step(),.35);E('j7',0,.55+i*.1,step(),.35)
E('j6',0,.5,squeak(),.25)
for u in(.02,.18,.30,.45):swish('j8',0,u,.4);E('j8',0,u+.12,boom(50,.6),.4)
# flat war maps: marching, flood, booms
def march(id,k,g=.22,a=.05,b=.95):steps(id,k,10,g,a,b)
for k in range(5):E('h6',1,.0+k*.105,whoosh(.25,400,2200),.4);E('h6',1,.03+k*.105,boom(55,.5),.35)
for id,k in(('a11',0),('a13',0),('a14',0),('a5',0),('n7',0),('j8',0),('n8',0)):
    march(id,k,.35)
    for u in(.35,.5,.62,.75,.88):E(id,k,u,boom(48+rng.random()*20,.5),.32)
for u in(.02,.14,.27,.40,.52,.66,.78,.9):E('b7',0,u,boom(46,.8),.55);E('b7',0,u*.98+.03,whoosh(.3,500,1800),.25)
for i in range(6):E('b7',1,.02+i*.028,clank(900+i*40,20),.3)
for i in range(6):E('m6',1,[.34,.40,.56,.62,.76,.82][i],boom(52,.6),.5)
for u in(.05,.13,.2,.3,.42,.5,.62,.72,.85):E('f3',1,u,boom(46,.7),.5)
for u in(.1,.25,.4,.6):E('f4',0,u,boom(46,.7),.35)
for u in(.23,.25):E('e11',0,u,pop(300),.4)
for i in range(7):E('e11',0,.46+i*.055,boom(50,.6),.35)
march('d1',0,.4);swish('i6',0,.1)
# title cards and stamps (same times as the overlay)
from timeline_pre import PRE
for k,_ in TL['ch']:
    if k in'hp':continue
    t0=L[k+'1']['a']-PRE[k];add(fx,t0+.05,air(.9),.40);add(fx,t0+.3,boom(56,.7),.55)
ST=json.load(open('stamps.json'))
for t0,w_ in ST:add(fx,t0+.11,thud(),1.15);add(fx,t0+.13,buzz() if w_=='FAKE' else ding(83),.8 if w_=='FAKE' else .35)
fx=np.nan_to_num(fx+amb);lim=lambda x:np.tanh(x)
f=int(.7*SR);fx[-f:]*=np.linspace(1,0,f)
d=int(.011*SR);sf.write(P+'fxl.wav',lim(np.stack([fx+.2*np.roll(fx,d),fx-.2*np.roll(fx,d)],1)*.8),SR)
v,r=sf.read('voice.wav');sf.write(P+'vl.wav',v,r);subprocess.run(['ffmpeg','-v','error','-y','-i',P+'vl.wav','-af','highpass=f=75,equalizer=f=3200:t=q:w=1:g=1.5,acompressor=threshold=-20dB:ratio=2.2:attack=8:release=80','-ar',str(SR),'-ac','1',P+'vl2.wav'],check=True)
v,_=sf.read(P+'vl2.wav');vo=np.zeros(N);n=min(N,len(v));vo[:n]=v[:n]*.8/np.abs(v).max()
c_=np.cumsum(np.insert(vo**2,0,0));w=4800;en=np.zeros(N);en[w//2:N-w//2]=np.sqrt(np.maximum(0,(c_[w:N+1]-c_[:N+1-w])/w))[:N-w]
m=vo+.42*fx*(1-.62*np.clip(en/.09,0,1));side=.3*fx;sf.write(P+'gl.wav',np.tanh(np.stack([m+.12*np.roll(side,d),m-.12*np.roll(side,d)],1)*1.05),SR)
q=[subprocess.Popen(['ffmpeg','-v','error','-y','-i',P+i,'-af','loudnorm=I=%s'%l,'-ar',str(SR),'out/'+o]) for i,l,o in(('gl.wav','-14:TP=-1.2:LRA=9','final.wav'),('fxl.wav','-20:TP=-2:LRA=14','fx.wav'))]
assert not any(p.wait() for p in q)
# how loud are effects under each spoken line, in dB below the voice
bad=[]
for l in TL['L']:
    a_,b_=int(l['a']*SR),int(l['b']*SR);r1=np.sqrt(np.mean(vo[a_:b_]**2));r2=np.sqrt(np.mean((m[a_:b_]-vo[a_:b_])**2));q_=20*np.log10(r1/(r2+1e-9));bad.append((round(q_,1),l['id']))
print('closest effects to voice (dB):',sorted(bad)[:14])
g=[(i_,round(20*np.log10(np.sqrt(np.mean(fx[int(a_*SR):int(b_*SR)]**2))+1e-9))) for i_,a_,b_ in SH];print(g)
