# real recorded sounds (CC0) behind the same names the three mixes already use
import glob,os
BK='/home/user/nurlans/kitchen/sfx/bank/';_B={}
sr2=np.random.default_rng(11)
def _load(n):
    if n not in _B:
        f=BK+n+'.wav'
        if not os.path.exists(f):f=glob.glob(BK+glob.escape(n)+'*')[0]
        x,_=sf.read(f);x=x if x.ndim==1 else x.mean(1);p=np.abs(x).max() or 1;x=x/p;i=np.argmax(np.abs(x)>.03);_B[n]=x[max(0,i-48):].copy()
    return _B[n]
def _pit(x,p):
    if abs(p-1)<.004:return x
    n=int(len(x)/p);return np.interp(np.arange(n)*p,np.arange(len(x)),x)
def flt(x,lo=None,hi=None):
    if lo:x=sosfilt(butter(2,lo,'high',fs=SR,output='sos'),x)
    if hi:x=sosfilt(butter(3,hi,'low',fs=SR,output='sos'),x)
    return x
_last={}
def S(names,d=None,p=1.,lo=None,hi=None,g=1.,var=.06):
    names=[names] if isinstance(names,str) else list(names);k=tuple(names);c=[n for n in names if n!=_last.get(k)] or names;n=c[int(sr2.integers(len(c)))];_last[k]=n
    x=flt(_pit(_load(n),p*(1+var*sr2.uniform(-1,1))),lo,hi)
    if d and len(x)>int(d*SR):x=x[:int(d*SR)].copy();q=min(len(x)//2,int(.12*SR) if d>.3 else int(.03*SR));x[-q:]*=np.linspace(1,0,q)
    m=np.abs(x).max() or 1;return x/m*g*sr2.uniform(.86,1.06)
def loop(names,d,lo=None,hi=None,p=1.,rms=.17,xf=.8):
    names=[names] if isinstance(names,str) else names;n=int(d*SR)+1;o=np.zeros(n);i=0;q=int(xf*SR);first=True
    while i<n:
        x=flt(_pit(_load(names[int(sr2.integers(len(names)))]),p),lo,hi)
        if first and len(x)>3*SR:x=x[int(sr2.uniform(0,len(x)-2.5*SR)):]
        q1=min(q,len(x)//3);x=x.copy();x[:q1]*=np.sqrt(np.linspace(0,1,q1)) if not first else 1;x[-q1:]*=np.sqrt(np.linspace(1,0,q1));j=min(n,i+len(x));o[i:j]+=x[:j-i];i+=max(1,len(x)-q1);first=False
    o=np.clip(o/(np.sqrt((o**2).mean())+1e-9)*rms,-.9,.9);return o[:int(d*SR)]
R5=lambda s:[f'{s}_00{i}' for i in range(5)]
_syn=dict(ding=ding,slidew=slidew,boom=boom)
# --- short sounds
def whoosh(d,lo,hi):
    if hi<1300:return S(['g_wind-1','g_wind-2'],max(.5,d*1.3),hi=700,g=.55)*np.sin(np.pi*np.linspace(0,1,int(SR*max(.5,d*1.3))))if 1 else 0
    if d>.8:return S(['f_whoosh-slow-soft','f_whoosh-slow-medium','f_whoosh-medium-soft'],d*1.2,p=.8,g=.42,hi=5000)
    return S(['f_swish-soft','f_swish-medium','f_foley-fabric-slide','f_foley-paper-slide','g_cloth1','g_cloth2','g_cloth3','f_whoosh-fast-soft'],d*1.6,g=.4,hi=6500)
def pop(f=420):
    if sr2.random()<.35:return np.zeros(64)
    return S(['f_foley-wood-touch','f_foley-card-touch','g_bookPlace1','g_bookPlace2','g_bookPlace3','f_foley-paper-touch']+R5('g_impactSoft_medium')[:2],.35,p=.9+f/3000,g=.36)
def tick(f=2600):return S(['f_writing-pencil-tick','f_writing-pen-tick','f_foley-card-touch','f_writing-marker-tick'],.12,p=.9+min(f,3000)/9000,g=.27)
def boom(f=52,d=.7):return S(['f_bass-rumble-short','f_boom-hit-soft','f_impact-deep-soft','f_impact-deep-firm']+R5('g_impactSoft_heavy')[:2],max(.35,d),hi=260 if f<70 else 600,g=.75)
def wood(f=90):
    if f<80:return S(R5('g_impactWood_heavy')+['f_props-book-close'],.7,p=.82,g=1.)
    if f<140:return S(R5('g_impactWood_medium')+R5('g_impactPlank_medium'),.5,p=.92,g=.8)
    return S(R5('g_impactWood_light')+R5('g_impactPlank_medium')[:3]+['f_foley-wood-touch'],.35,g=.5)
def thud():return S(R5('g_impactSoft_heavy')+['f_impact-medium-soft','f_impact-medium-firm'],.6,g=.8)
def paper():return S(['g_paper-1','g_paper-2','g_paper-3','g_paper-4','g_paper-5','g_page_turn-1','g_page_turn-2','g_page_turn-3','g_bookFlip1','g_bookFlip2'],.42,g=.5)
def ting(f):return S(R5('g_impactGlass_light')+['g_porcelain-2','g_porcelain-4'],.5,p=.9+f/9000,g=.22)
def clank(f=310,k=9):return S((R5('g_impactMetal_heavy') if f<300 else R5('g_impactMetal_medium')+R5('g_impactPlate_medium')),.9,g=.5)
def ding(n):return S(['g_chime-1','g_ding-2','g_bell-3','g_ding-4'],1.2,g=.17) if n<80 else S(['g_ding-1','g_ding-3'],1.,g=.13)
def boing():return S(['g_spring-1','g_spring-3','f_foley-plastic-touch'],.6,g=.3)
def step():return S([f'g_footstep_grass_00{i}' for i in range(5)]+[f'g_footstep0{i}' for i in range(6)],.3,g=.5)
def chalk():return S(['f_writing-chalk-tick','f_writing-chalk-draw','f_writing-chalk-write'],.28,g=.5)
def scratch(d=.34):return S(['f_writing-pencil-write','f_writing-scribble','f_writing-pencil-draw','g_pencil-1'],max(.18,d),g=.45)
def slidew(a,b,d):return S(['f_foley-wood-slide','f_foley-paper-slide','f_foley-fabric-slide','f_foley-card-slide'],min(d,.7),p=.8,g=.35)
def air(d=1.):return S(['g_breath-1','g_breath-2','g_breath-3'],d,g=.5)
def creak(d=.5):return S(['g_creak1','g_creak2','g_creak3'],max(.35,d),g=.45)
def gong(d=2.6):return S('m_gong_179',3.4,g=.5,var=.02)
def splash(k=1.):return S(['g_splash-1','g_splash-2','g_splash-3','g_splash-4','g_splash-5'],1.6,g=.9*k)
def drain(d=1.6):return loop(['g_water_flow-2','g_water_flow-3'],d,p=.8)*np.sin(np.pi*np.linspace(0,1,int(d*SR)))*2.2
def thunder():return S(['g_thunder-1','f_cinematic-thunder-big'],3.6,hi=1500,g=.9)
def horn(d=1.1):return S(['g_steam_whistle-1','g_steam_whistle-2'],d+.3,p=.55,hi=1400,g=.3)
def brake(d=.7):return S(['g_tire_skid-1','g_tire_skid-2','g_tire_skid-3','g_tire_skid-4','m_tire-screech_174'],d,g=.4)
def cluck(n=3):return S(['g_chicken-1','g_chicken-2','g_chicken-3','g_chicken-4'],.35+.25*n,g=.6)
def quack(t,g=.5):ad(t,S(['g_duck-1','g_duck-2','g_duck-3'],.7,g=.6),g)
def horn2(d=.35):return S(['g_car_horn-1','g_bicycle_horn-1'],max(.3,d),g=.2)
def bell(f=2600,n=2):return S(['g_bicycle_bell-1'],.45+.3*n,p=f/2600 if f<4000 else 1.4,g=.35)
def ringp(d=.62):return S('f_phone-ring-classic',d,g=.5,var=0)
def shot():return S(['g_gunshot-1','g_gunshot-2','g_gunshot-3','g_gunshot-4'],1.1,hi=2600,g=.8)
def beep(f=1200,d=.09):return S(['f_mechanical-switch-light','f_phone-keypad'],.12,p=f/1300,g=.2)
def ping():return S('g_drip-1',1.2,p=1.4,g=.4)
def flipcard(t,g=.7):ad(t,S(['f_foley-wood-slide','f_mechanical-latch-light'],.3,g=.4),g);ad(t+.10,S(R5('g_impactPlank_medium'),.35,g=.55),g)
# --- explosions: near is sharp and wide, far is a low roll that arrives late
def bang(t,g=1.,far=None):
    far=(g<.8)*(1 if g>=.3 else 2) if far is None else far
    if far==0:ad(t,S(['m_explosion_033','m_explosion_034','m_explosion_035'],2.0,p=sr2.uniform(.78,1.08),g=1.15),g);ad(t+.02,S(['f_cinematic-slam-big','g_ground_slam-1','g_ground_slam-3','f_boom-hit-strong'],1.5,hi=900,g=.55),g);[ad(t+sr2.uniform(.35,.95),S(R5('g_impactMining'),.4,hi=3000,g=.12),g) for _ in range(3)]
    elif far==1:ad(t+.05,S(['m_explosion_033','m_explosion_034','m_explosion_035','g_firework-2'],2.2,p=sr2.uniform(.6,.85),hi=1000,g=1.25),g)
    else:ad(t+.12,S(['m_explosion_034','m_explosion_035','f_boom-drop-soft','g_firework-3'],2.6,p=sr2.uniform(.45,.68),hi=330,g=1.7),g)
def knock(t,g=1.,muf=0):
    for q in(0,.24,.48):ad(t+q,S(R5('g_impactWood_heavy')+R5('g_impactWood_medium')[:2],.4,p=.78 if muf else .95,hi=300 if muf else 5200,g=1.05,var=.03),g)
def under(t,g=1.):ad(t,S(R5('g_impactWood_heavy'),.55,p=.6,hi=230,g=1.6),g);ad(t+.04,S(R5('g_impactMining'),.4,p=.7,hi=420,g=.35),g)
def ft(t0,t1,dt=.25,g=.35):
    while t0<t1:ad(t0+sr2.uniform(-.02,.02),step(),g*sr2.uniform(.75,1.25));t0+=dt*sr2.uniform(.88,1.12)
def gallop(t0,t1,g=.4):
    t=t0
    while t<t1:
        for q in(0,.10,.19):ad(t+q,S(['g_footstep_wood_000','g_footstep_wood_002','g_footstep_concrete_001','g_footstep_concrete_003'],.2,p=.8,hi=2200,g=.6),g*sr2.uniform(.6,1.1))
        t+=.39*sr2.uniform(.94,1.06)
# --- places
def sea(d):return loop(['g_ocean_wave-1','g_ocean_wave-2','g_ocean_wave-3','g_ocean_wave-4'],d,hi=5000)
def wind(d):return loop(['g_wind-4','g_wind-1','g_wind-2'],d,hi=2600)
def jungle(d):return loop(['g_forest-1','g_forest-3','g_forest-4'],d,lo=140,hi=9000,rms=.14)
def night(d):return loop(['g_crickets-1','g_crickets-2','g_crickets-4'],d,lo=200,rms=.12)+.5*loop(['g_frog-1','g_frog-3'],d,rms=.04)
def crowd(d):return loop('g_crowd-1',d,hi=4200)
def cheer(d):return .6*loop('g_applause-1',d,hi=7000)+.6*loop('g_crowd-1',d,p=1.12)
def chop(r=11):
    def f(d):x=loop(['g_helicopter-1','g_helicopter-3'],d,p=.92,lo=45,hi=5200,rms=.21);t=T(d);n=min(len(x),len(t));return x[:n]*(.86+.14*np.sin(2*np.pi*.23*t[:n]+1))
    return f
def prop(d):return loop(['g_airplane-1','g_airplane-2'],d,hi=2600)
def jetN(d):return loop(['g_airplane-2','g_wind-4'],d,p=.75,hi=2200)
def motor(d):return loop(['g_generator-2'],d,hi=1500,p=1.1)
def tankN(d):return loop('g_generator-1',d,hi=420,p=.7)+.35*loop(['g_chain-1','g_chain-2'],d,hi=2600,p=.8)
def fire(d):return loop(['g_campfire-1','g_campfire-2'],d)
def bub(d):return loop(['g_bubbles-1','g_bubbles-2','g_bubbles-4'],d,hi=1800)
def rainN(d):return loop(['g_rain-1','g_rain-2'],d)
def storm(d):return rainN(d)*.8+.7*wind(d)
def buzz(d):return loop(['g_bee-1','g_bee-2'],d,hi=4500)
def tvh(d):return loop('g_fridge-1',d,hi=900,rms=.08)
def street(d):return loop(['g_traffic-1','g_traffic-3','g_traffic-4'],d,hi=3200)
def dawn(d):return loop(['g_bird-1','g_bird-3','g_forest-1'],d,lo=300,rms=.10)
def squeeze(t,g=1.):ad(t,S(['g_doorOpen_1','g_doorOpen_2'],.8,g=.55),g)
# --- a hole in the sound just before the joke lands
HO=[]
def hush(t0,t1,g=.06):HO.append((t0,t1,g))
def holes():
    e=np.ones(N)
    for a,b,g in HO:
        i,j=max(0,int(a*SR)),min(N,int(b*SR));u=np.full(max(0,j-i),g);f=min(len(u)//2,int(.12*SR));
        if f>1:u[:f]=np.linspace(1,g,f);u[-f//3:]=np.linspace(g,1,len(u[-f//3:]))
        e[i:j]=np.minimum(e[i:j],u)
    fx[:]=fx*e
class Mk(float):   # a marker whose offsets follow the shortened pause
    w=1.
    def __add__(s,o):return float(s)+(o/s.w if o>0 else o)
    __radd__=__add__
def room(d):return .8*loop('g_wind-4',d,hi=420,rms=.05)+.5*loop('g_fridge-1',d,hi=300,rms=.04)
def office(d):return room(d)+loop('g_typing-1',d,hi=1500,rms=.018)+.5*loop('g_crowd-1',d,hi=500,rms=.03)
def window(d):return room(d)+loop(['g_bird-1','g_bird-4','g_forest-4'],d,lo=250,hi=2400,rms=.03)
_bang=bang
def bang(t,g=1.,far=None):
    if far is None:far=(g<.8)*(1 if g>=.3 else 2)
    _bang(t,g*.72,far)

# ===== rev 3: fewer birds, more places, fewer clicks and chirps =====
_jn=[0]
def _birds(x,g):   # everything above 1.7 kHz in the forest recordings is birds: turn only that part down
    lo=sosfilt(butter(2,1700,'low',fs=SR,output='sos'),x);return lo+(x-lo)*g
def village(d):return _birds(loop(['g_forest-1','g_forest-3'],d,lo=140,hi=7000,rms=.13),.42)+loop('g_wind-4',d,hi=900,rms=.05)
def deep(d):return loop(['g_crickets-1','g_crickets-4'],d,lo=300,hi=5200,rms=.026)+loop(['g_frog-1','g_frog-3'],d,hi=2500,rms=.03)+_birds(loop('g_forest-4',d,lo=120,hi=6000,rms=.10),.36)
def field(d):return loop(['g_wind-4','g_wind-2'],d,hi=2200,rms=.085)+loop('g_bee-1',d,hi=2600,rms=.012)+_birds(loop('g_forest-3',d,lo=150,hi=6000,rms=.07),.42)
def camp(d):return loop('g_generator-2',d,hi=420,rms=.06)+loop('g_crowd-1',d,hi=900,rms=.035)+loop('g_wind-4',d,hi=800,rms=.05)
def jungle(d):
    _jn[0]+=1;return (village,deep,field)[_jn[0]%3](d)
def dawn(d):return _birds(loop(['g_bird-1','g_bird-3','g_forest-1'],d,lo=300,rms=.09),.62)+loop('g_wind-4',d,hi=700,rms=.03)
def window(d):return room(d)+loop(['g_bird-1','g_bird-4','g_forest-4'],d,lo=250,hi=2400,rms=.017)+loop('g_traffic-1',d,hi=600,rms=.018)
_tick,_ting,_ding,_beep,_slidew=tick,ting,ding,beep,slidew
def tick(f=2600):return np.zeros(64) if sr2.random()<.45 else _tick(f)*.75
def ting(f):return _ting(f)*.6
def ding(n):return _ding(n)*.7
def beep(f=1200,d=.09):return np.zeros(64) if sr2.random()<.45 else _beep(f*.8,d)*.55
def slidew(a,b,d):return _slidew(a,b,d)*.6
def chop(r=11):          # the slap of the blades under the engine, slowly coming and going
    def f(d):
        x=loop(['g_helicopter-1','g_helicopter-3'],d,p=.86,lo=38,hi=4200,rms=.18);t=T(d);n=min(len(x),len(t));x,t=x[:n],t[:n];lo=sosfilt(butter(2,190,'low',fs=SR,output='sos'),x)
        return (x+1.3*lo*(.35+.65*np.maximum(0,np.sin(2*np.pi*r*t))**2))*(.82+.18*np.sin(2*np.pi*.19*t+1))+loop('g_wind-1',d,hi=1500,rms=.05)[:n]
    return f
def prop(d):t=T(d);x=loop(['g_airplane-1','g_airplane-2'],d,hi=2300,p=.94);n=min(len(x),len(t));return x[:n]*(.85+.15*np.sin(2*np.pi*.6*t[:n]))
def sea(d):return loop(['g_ocean_wave-1','g_ocean_wave-2','g_ocean_wave-3','g_ocean_wave-4'],d,hi=4600)+loop('g_wind-4',d,hi=700,rms=.05)
def motor(d):t=T(d);x=loop('g_generator-2',d,hi=1300,p=1.05)+.5*loop('g_traffic-1',d,hi=500);n=min(len(x),len(t));return x[:n]*(.88+.12*np.sin(2*np.pi*.8*t[:n]))
