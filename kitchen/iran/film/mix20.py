# sound of the new opening (parts 20-23). P=.. python mix20.py -> $P/snd/v4_music.wav, v4_nomusic.wav. reuses the tools of mix9.py
import re,json,os,subprocess,numpy as np,soundfile as sf
H=os.path.dirname(os.path.abspath(__file__));P=os.environ['P'];PS=[20,21,22,23]
src=open(H+'/mix9.py').read()
TL={};OFF={};o=0
for p in PS:
    s=open(f'{H}/tl{p}.js').read();TL[p]=json.JSONDecoder().raw_decode(s[s.index('{'):])[0];OFF[p]=o;o+=round(TL[p]['dur']*30)/30
SR=48000;TOT=o;NS=int(TOT*SR)+SR//10;B=H+'/../../sfx/bank/'
from scipy.signal import resample_poly
def T(p,a):
    if isinstance(a,str):
        m=re.match(r'^([^+-]+)([+-].*)?$',a);L={l['id']:l['a'] for l in TL[p]['L']};M=TL[p]['M'];a=M.get(m[1],L.get(m[1]));assert a is not None,(p,m[1]);a+=float(m[2] or 0)
    return OFF[p]+a
A=np.zeros(NS);Mu=np.zeros(NS);Vo=np.zeros(NS);dk=np.ones(NS);C={}
exec(src[src.index('def S(n'):src.index('# ---- opening effects')])
EV=json.load(open(P+'/ev.json'));quiet=[(23,T(23,'crowd')-OFF[23],T(23,'rome')-OFF[23])]
for p in PS:
    q=lambda t:any(a==p and b<=t<c for a,b,c in quiet);last=-9
    for e in sorted(EV[str(p)]['ev'],key=lambda e:float(e.split()[1])):
        k,t=e.split();t=float(t)
        if t-last<.07 or q(t):continue
        last=t;ad(p,t,'f_whoosh-fast-medium' if k=='arr' else 'g_pop-3' if k=='pin' else ['g_pop-2','g_pop-4','g_pop-1'][int(t*10)%3],.22 if k=='arr' else .17)
    for t in EV[str(p)]['card']:ad(p,t,'f_foley-card-slide',.2,.35)
L='''20|z1|f_impact-heavy-hard|.4
20|z1+.35|g_impactWood_medium_001|.35
20|z1+.7|g_impactWood_medium_002|.35
20|z3-.35|g_crickets-1|.12|.5
20|phx+.35|g_creak1|.35|.25
20|phx+.65|g_creak1|.35|.25
20|phx+.95|g_creak1|.35|.25
20|pen+.1|f_writing-pencil-tick|.3
20|a5+.05|g_impactWood_heavy_001|.25
20|pho|f_foley-paper-slide|.45
20|pho+.2|g_impactWood_medium_001|.25
20|a9|f_writing-marker-draw|.3|.9
20|a9+1.0|g_ding-2|.25
20|jet1-.35|g_airplane-1|.35|.6
20|jet1+.15|g_car_crash-1|.75|1.3
20|jet1+.16|f_impact-heavy-hard|.7
20|jet1+.5|g_impactWood_medium_001|.3
20|mis+.05|g_creak1|.4
20|mis+.3|f_mechanical-slider-heavy|.35|2
20|mis+.3|f_bass-rumble-medium|.35|2.2
20|mis+2.3|f_mechanical-switch-heavy|.35
20|door-.1|f_props-doorbell|.5
20|door+.2|g_doorOpen_1|.35
20|full+2.25|g_splash-1|.2
20|full+2.25|g_ding-2|.25
20|pop+.02|g_pop-1|.6
20|pop+.37|g_pop-2|.6
20|pop+.62|g_pop-4|.6
20|eye+.3|g_crickets-1|.14|.8
20|title|f_boom-hit-strong|.55
20|title+.75|f_impact-heavy-hard|.45
20|war+.3|f_whoosh-fast-hard|.25
20|war|f_impact-deep-firm|.35
20|rew|f_mechanical-switch-heavy|.4
20|rew+.15|f_whoosh-slow-hard|.35|2
20|end-.4|g_ding-2|.35
21|0+.2|g_crowd-1|.14|3
21|d1+1|f_celebration-applause-small|.12|2
21|d2+.4|g_creak1|.35
21|d2+1.25|g_wing_flap-1|.35
21|d2+1.4|g_crickets-1|.12|.8
21|d3+.2|g_footstep_concrete_001|.3
21|d3+.5|g_footstep_concrete_002|.3
21|d3+.8|g_footstep_concrete_003|.3
21|d3+1.1|g_footstep_concrete_001|.3
21|d3+1.4|g_impactWood_medium_001|.3
21|rich|g_handleCoins|.35
21|e4-.4|g_crickets-2|.16|.5
21|d5+2.3|f_impact-heavy-hard|.55
21|d5+2.35|f_whoosh-slow-hard|.35|1.2
21|nice+.75|g_impactWood_medium_002|.35
21|d6+1.4|g_ding-2|.25
22|pipe|f_whoosh-fast-hard|.3
22|pipe+.3|g_clang-1|.35
22|pipe+.6|g_pour-1|.35|2
22|pipe+1.1|g_cash-1|.35
22|f6-.1|g_spring-1|.45
22|f5|g_handleCoins2|.3
22|q4+.1|f_impact-medium-firm|.25
22|f9b+1.25|g_crowd-1|.3|1.3
22|f9b+1.3|f_celebration-applause-small|.3|1.2
22|f10+.75|f_whoosh-slow-soft|.25
22|bed|f_foley-fabric-slide|.35
22|sea|g_ocean_wave-1|.16|4
22|g1+1|f_bass-rumble-medium|.3|1.6
22|g4+.1|g_gasp-1|.2
22|g4+.55|f_whoosh-fast-hard|.55
22|g4+.75|g_spring-1|.3
22|g4+1.0|g_impactWood_heavy_002|.35
22|usa+.3|g_airplane-1|.32|2
22|lib|g_bell-1|.35
22|t3+.3|g_clang-1|.18
22|h3+.35|g_camera-1|.6
22|cov|f_foley-paper-slide|.4
22|off+.4|g_ding-2|.2
22|spin+.15|f_whoosh-slow-hard|.5|1.3
22|spin+.2|g_creak1|.3|.9
22|spin+1.3|g_ding-1|.4
22|h6-.25|g_pop-1|.35
22|h7|f_impact-heavy-hard|.3
22|i1+.65|f_whoosh-fast-hard|.55
22|i1+.8|g_impactGlass_light_001|.3
22|sov+.1|g_pop-2|.3
22|i2b+1.6|f_bass-rumble-short|.3
22|plan+1.6|f_foley-fabric-slide|.35
22|plan+.6|g_snore-1|.28
22|plan+2.3|g_plastic-1|.15
23|0+.1|g_airplane-1|.3|1.4
23|j1+3|g_frog-1|.45
23|bord+.4|g_snore-1|.35
23|j2+2.5|f_foley-paper-slide|.35
23|j2+3.4|f_writing-marker-draw|.3|.4
23|car|g_generator-1|.14|1.6
23|car+1.5|f_mechanical-switch-heavy|.2
23|j6b-.42|f_foley-fabric-slide|.5
23|j6b-.4|g_gasp-1|.2
23|j6b+.6|f_foley-paper-slide|.35
23|j9-.35|g_crickets-1|.13|.5
23|k2|f_writing-pen-write|.35|.6
23|k2+1.4|g_footstep_concrete_001|.2
23|k2+1.8|g_footstep_concrete_002|.2
23|k2+2.2|g_footstep_concrete_003|.2
23|k2+2.6|g_footstep_concrete_001|.2
23|knk|m_knock_158|.7
23|k3-.32|g_doorOpen_1|.45
23|k3+.2|f_foley-paper-touch|.3
23|k4+1.0|f_mechanical-latch-heavy|.45
23|fly-.55|f_whoosh-fast-hard|.5
23|fly|g_airplane-1|.45|2
23|fly+.05|f_whoosh-fast-hard|.4
23|home|g_typewriter-1|.3|.7
23|k6-.15|f_foley-paper-slide|.35
23|k6+.4|g_impactMetal_light_001|.35
23|crowd|g_crowd-1|.14|4.5
23|tank|g_generator-1|.14|2.4
23|jail|g_gate-1|.3
23|jail+.3|g_wind-1|.10|4
23|rome|g_dishes-1|.3
23|l2-.3|g_footstep_wood_001|.3
23|l2+.7|g_porcelain-2|.35
23|l4+.2|f_impact-medium-firm|.3
23|m4-.35|g_clock_tick-1|.25|.4
23|m5|f_impact-heavy-hard|.45
23|day|f_impact-deep-firm|.45
23|l5+.9|f_writing-marker-draw|.4|.6'''
def fix(p,m):return float(m[2:]) if m.startswith('0+') else m
for l in L.split('\n'):
    q=l.split('|');ad(int(q[0]),fix(20,q[1]),q[2],float(q[3]),float(q[4]) if len(q)>4 else None,float(q[5]) if len(q)>5 else 1.0)
# every jet that lands: crash
for d,g in zip([.05,.75,1.3,1.65,1.95,2.2,2.45,2.7],[.5,.55,.5,.45,.5,.5,.45,.6]):ad(20,f'jets+{d+.14}',['g_car_crash-1','g_ground_slam-2','g_impactMetal_heavy_001','f_impact-heavy-hard'][int(d*20)%4] if d!=1.95 else 'g_ground_slam-2',g,.8)
for i,d in enumerate([.15,.45,.7,.9,1.05,1.2,1.32,1.45,1.62,1.8,1.9,1.98,2.06]):ad(20,f'full+{d+.14}',['f_impact-heavy-hard','g_ground_slam-2','g_car_crash-1'][i%3],.42,.6)
for i,f in enumerate([.02,.17,.29,.42]):
    l=next(l for l in TL[20]['L'] if l['id']=='n1');ad(20,l['a']+(l['b']-l['a'])*f,'g_camera-1',.35)
for i in range(7):ad(21,f'eight+{.17*(i+1):.2f}',f'g_page_turn-{i%4+1}',.3)
bed(20,'g_clock_tick-1','quiet','a4',.12)
MU='''Investigations|20:.0|20:title|0|.05
Marty_Gots_a_Plan|20:title|20:rew|67.6|.056
Marty_Gots_a_Plan|20:rew|21:d3|86|.05
Digya|21:d3|21:eight|0|.05
Marty_Gots_a_Plan|21:eight|21:nice|102.3|.05
Digya|21:nice|22:sold|24|.045
Sneaky_Snitch|22:sold|22:mq|0|.05
Marty_Gots_a_Plan|22:mq|22:lect|67.6|.05
Investigations|22:lect|22:usa|26|.05
Dances_and_Dames|22:usa|22:off|0|.05
Investigations|22:off|22:sov|0|.05
Faceoff|22:sov|22:plan|0|.046
Marty_Gots_a_Plan|22:plan|23:bord|86|.05
Investigations|23:bord|23:mid|0|.05
Sneaky_Snitch|23:mid|23:fly|0|.05
Marty_Gots_a_Plan|23:fly|23:crowd|102.3|.05
Long_Note_One|23:crowd|23:rome|0|.026
Digya|23:rome|23:room|0|.05
Investigations|23:room|23:day|0|.05
Dark_Times|23:day|23:end|0|.045'''
i=src.index('def at_(s)');j=src.index("print('music'");exec(src[i:src.index('g_=[(b,Q')])
exec(src[src.index('def voice('):src.index("s=open(H+'/tl.js')")])
LOUD={'a5':1.2,'b6':1.2,'h7':1.15,'h9':1.2,'m5':1.25,'f5':1.15}
for p in PS:
    for l in TL[p]['L']:voice(OFF[p]+l['a'],f"{P}/tv20/{l['id']}.wav",LOUD.get(l['id'],1))
k=9600;cs=np.cumsum(np.pad(dk,(k//2,k//2),'edge'));dk=((cs[k:]-cs[:-k])/k)[:NS]
os.makedirs(P+'/snd',exist_ok=True);n=len(dk)
for nm,X in(('music',A[:n]*dk*.85+Vo[:n]+Mu[:n]*(.8+(dk-.5)*.4)),('nomusic',A[:n]*dk*.85+Vo[:n])):
    X=np.tanh(X*1.1)/1.1;sf.write(f'{P}/snd/v4_{nm}.wav',np.stack([X,X],1)/max(1,np.abs(X).max()),SR)
print('total',round(TOT,2),OFF)
