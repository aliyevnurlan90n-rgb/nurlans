s=open('sfx.py').read()
if 'rev 3' in s:raise SystemExit
s+='''
# ===== rev 3: fewer birds, more places, fewer clicks and chirps =====
_jn=[0]
def _birds(x,g):   # everything above 1.7 kHz in the forest recordings is birds: turn only that part down
    lo=sosfilt(butter(2,1700,'low',fs=SR,output='sos'),x);return lo+(x-lo)*g
def village(d):return _birds(loop(['g_forest-1','g_forest-3'],d,lo=140,hi=7000,rms=.13),.55)+loop('g_wind-4',d,hi=900,rms=.05)
def deep(d):return loop(['g_crickets-1','g_crickets-4'],d,lo=300,hi=5200,rms=.055)+loop(['g_frog-1','g_frog-3'],d,hi=2500,rms=.03)+_birds(loop('g_forest-4',d,lo=120,hi=6000,rms=.10),.5)
def field(d):return loop(['g_wind-4','g_wind-2'],d,hi=2200,rms=.085)+loop('g_bee-1',d,hi=2600,rms=.012)+_birds(loop('g_forest-3',d,lo=150,hi=6000,rms=.07),.55)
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
'''
open('sfx.py','w').write(s)
s=open('../open/mix.py').read();a=s.index("# scene 0");b=s.index("E1=wt('n3','the most')")
s=s[:a]+'''# scene 0: camp tent, airfield, tent again, silence on the card, the map, the total stop, the tent
AP=2.05;TKA=max(M['n1']+4.75,wt('n1','one airport')+.55);HIT=M['hit'];CD=1.5
bed(camp,0,AP,.55);ad(.27,wood(170),.5);ad(1.07,wood(170),.5);ad(AP-.12,whoosh(.42,300,3800),.6)
bed(prop,AP,M['g1'],.07);bed(sea,AP,M['g1'],.10);bed(wind,AP,M['g1'],.05)
for i in range(12):ad(AP+.25+i*.085,S(['g_footstep_concrete_000','g_footstep_concrete_002','g_footstep_concrete_004'],.3,p=.8,g=.7),.30)
ad(AP+.57,wood(110),.6);ad(TKA,S(['f_writing-marker-tick','f_writing-chalk-draw'],.35,g=.6),.9)
bed(camp,M['g1']-.1,M['yr4'],.55);hush(LN_b:=L['g1']['b']+.12,M['yr4'],.35)
ad(M['yr4']+.02,thud(),1.1);n0=M['yr4']+CD+.1;bed(sea,n0,HIT,.10)
for u in np.linspace(.02,.97,17):
    t=n0+(HIT-n0)*u**(1/1.35);ad(t,S(['g_arrow-1','g_arrow-2','f_swish-soft','f_swish-medium'],.4,g=.5),.22+.4*u)
ad(HIT,wood(62),1.0);ad(HIT,boom(46,.9),.8);hush(HIT+.6,M['mess']-.02,.02)
bed(camp,M['mess'],M['r75'],.6);[ad(M['mess']+.02+i*.09,paper(),.3) for i in range(2)];ad(M['mess']+.42,creak(.35),.35);hush(M['mess']+.8,M['g2']-.02,.12);ad(M['g2']+1.1,air(.8),.45)
'''+s[b:]
def r(a,b):
    global s
    assert a in s,a;s=s.replace(a,b)
r("bed(crowd,M['r75'],E1,.05);bed(crowd,E2,M['zoom'],.09);","bed(crowd,M['r75'],E1,.07);bed(crowd,E2,M['zoom'],.17,.5);bed(lambda d:loop('g_siren-1',d,hi=700),M['r75']+.5,M['zoom'],.025,.6);")
r("hush(M['f1']-.5,M['f1']+.02,.15)","hush(M['f1']-.62,M['f1']+.02,.15);hush(L['f1']['b']+.05,M['rew']-.03,.3)")
r("ad(M['f1']-.18,tick(900),.4)","ad(M['f1']-.62,tick(900),.3)")
r("hush(M['knock']-.30","hush(L['c2']['b']+.05,M['y1000'],.12);hush(M['knock']-.30")
r("ad(M['y1000']+1.1,wind(2.3)*np.sin(np.pi*T(2.3)/2.3),.22)","bed(field,M['y1000']+1.5,wt('n9','China'),.3);ad(M['y1000']+2.05,S('g_bird-3',.5,g=.3),.35);hush(L['f3']['b']+.02,M['f3z']+.2,.1);ad(M['f3z']+.8,S(['g_cloth1','g_cloth2'],.3,g=.4),.5)")
r("ad(M['n9']-.15,boom(44,1.3),1.1);ad(M['n9']-.2,whoosh(.55,90,700),.9)\n","")
r("t=M['n9']+.95+(L['n9']['b']-M['n9']-1.2)*i/30;ad(t,step(),.35)","t=wt('n9','China')+.2+(L['n9']['b']-wt('n9','China')-.3)*i/30;ad(t,step(),.28)")
r("ad(M['q2']+.12,wood(80),.4)","ad(M['q2']+.12,wood(80),.4);hush(M['lookup']-.05,M['lookup']+1.1,.25);ad(M['lookup']+.15,creak(.7),.3);ad(M['lookup']+1.2,air(.5),.35)")
r("ad(M['tide']+.55+i*.22","ad(M['tide']+.55+i*.30")
r("bed(wind,M['tide']+.4,M['free'],.12)","bed(wind,M['tide']+.4,M['free'],.12);hush(M['a1']-.8,M['a1'],.2)")
open('../open/mix.py','w').write(s)
