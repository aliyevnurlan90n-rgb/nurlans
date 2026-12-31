# sound of the hook -> $P/snd/hook_music.wav, hook_nomusic.wav (tools from the Iran film's mix9.py, like ../film/mix.py)
import re,json,os,subprocess,sys,numpy as np,soundfile as sf
from scipy.signal import resample_poly
H=os.path.dirname(os.path.abspath(__file__));I=H+'/../../iran/film';P=os.environ['P'];p='h'
src=open(I+'/mix9.py').read();s=open(H+'/tl.js').read();TL={p:json.JSONDecoder().raw_decode(s[s.index('{'):])[0]};OFF={p:0};PS=[p]
SR=48000;TOT=round(TL[p]['dur']*30)/30;NS=int(TOT*SR)+SR//10;B=H+'/../../sfx/bank/'
def T(p,a):
    if isinstance(a,str):
        m=re.match(r'^([^+-]+)([+-].*)?$',a);L={l['id']:l['a'] for l in TL[p]['L']};M=TL[p]['M'];a=0 if m[1]=='0' else M.get(m[1],L.get(m[1]));assert a is not None,m[1];a+=float(m[2] or 0)
    return a
A=np.zeros(NS);Mu=np.zeros(NS);Vo=np.zeros(NS);dk=np.ones(NS);C={}
exec(src[src.index('def S(n'):src.index('# ---- opening effects')])
E=[l['b'] for l in TL[p]['L'] if l['id']=='j7'][0]+.42
FX='''0+.03|g_doorOpen_1|.2
0+.12|f_impact-heavy-hard|.42
0+.13|g_impactWood_heavy_001|.45
0+.05|f_whoosh-fast-hard|.25
0+.34|g_footstep_wood_003|.35
c1-.02|f_impact-medium-firm|.3
c1-.05|f_foley-wood-touch|.4
s2-.25|f_whoosh-fast-medium|.25
s2+.42|f_swish-hard|.4
s2+.5|f_impact-light-firm|.25
chew+.0|g_eat-2|.4
chew+1.12|f_bass-sub-drop-short|.4
chew+1.12|f_impact-medium-soft|.35
chew+1.14|g_gasp-1|.35
write|f_writing-pencil-write|.4
c2+.05|f_writing-scribble|.22
c2+.3|f_foley-paper-slide|.4
c3+1.65|g_horse-1|.2
drum-.1|g_drumroll-1|.34|2.0
drum|f_whoosh-fast-soft|.3
drum+.24|g_clothBelt|.6
drum+.24|f_mechanical-latch-light|.45
d2|f_whoosh-fast-soft|.3
d2+.22|g_beltHandle1|.5
d2+.22|f_mechanical-latch-heavy|.55
d3|f_whoosh-fast-soft|.3
d3+.18|g_impactMetal_heavy_001|.45
d3+.18|f_impact-heavy-hard|.6
step+.72|g_footstep_wood_001|.65
lean+.02|f_foley-fabric-touch|.35
hand+.45|f_foley-paper-slide|.5
hand+.98|f_whoosh-fast-medium|.35
hand+1.5|g_horse-1|.1|1.2
j3-.03|f_swish-hard|.4
halt|f_impact-heavy-hard|.8
halt+.01|f_boom-hit-strong|.42
halt+.0|g_ground_slam-2|.3|.5
halt+.66|g_footstep_concrete_001|.55
c1+.4|f_impact-medium-soft|.4
0+.16|f_foley-paper-slide|.5
c1+.03|f_foley-paper-slide|.35
turt|f_whoosh-fast-medium|.3
turt+.3|g_footstep_wood_001|.3
turt+.62|f_foley-wood-touch|.3
turt+1.0|f_foley-wood-touch|.3
turt+1.4|f_foley-wood-touch|.3
halt+.74|g_impactMetal_light_002|.25
pear+.1|f_foley-wood-touch|.35
pear+.2|f_foley-wood-slide|.3|.45
pear+1.01|f_impact-medium-soft|.7
pear+1.01|g_impactWood_medium_001|.35
pear+1.27|f_impact-light-soft|.4
back+.1|f_foley-paper-slide|.45
march|f_impact-heavy-hard|.6
march+.01|f_boom-hit-medium|.35
march+.85|f_bass-sub-drop-short|.25
c6+2.25|g_breath-1|.35
track+.2|g_chime-1|.15
n2+.33|g_whip-1|.22|.4
n2+.42|f_foley-fabric-slide|.45
front|f_whoosh-slow-medium|.25
oars-.32|g_pop-1|.2
oars-.24|g_pop-2|.2
oars|f_props-splash|.4
oars|g_creak1|.2|.8
title-.15|f_whoosh-medium-hard|.35
title+.08|f_cinematic-drum-big|.42
title+.62|f_impact-heavy-hard|.42
rope-3.0|g_seagull-1|.12|1.5
rope-1.0|g_creak2|.13|.7
n3+3.05|g_pop-1|.35
n3+3.72|g_pop-3|.35
n3+4.0|f_swish-hard|.35
rope|f_whoosh-fast-hard|.3
rope+.15|f_foley-fabric-slide|.5
rope+.25|g_creak1|.25|.6
p1+.27|f_swish-medium|.25'''
# hundreds of men stop, and start again, on one beat
for mk,g in(('halt',.5),('march',.38)):
    for k_ in range(9):FX+=f'\n{mk}+{.004*k_*(1+k_%3):.3f}|g_footstep_concrete_00{k_%5}|{g*(1-.06*k_):.2f}'
FX+=''.join(f'\nhalt+{.1+.05*k:.3f}|g_impactMetal_light_00{k%5}|{.34*(1-.07*k):.2f}' for k in range(10))
FX+=''.join(f'\nhalt-{22-.0-.5*k:.2f}|f_foley-glass-touch|.10' for k in range(2,23))
for l in FX.split('\n'):q=l.split('|');ad(p,q[0],q[1],float(q[2]),float(q[3]) if len(q)>3 else None)
ad(p,E,'f_foley-fabric-slide',.45);ad(p,E+.41,'g_dropLeather',.5);ad(p,E+.42,'f_impact-light-soft',.6);ad(p,E+.95,'g_crow-1',.1,.7)
M=TL[p]['M'];M['end']=TOT;pt=[l['a'] for l in TL[p]['L'] if l['id']=='n4'][0]+1.62
# marching: one step every half second, on the same clock as the pictures
def steps(a,b,o,g):
    t=o-np.floor((o-a)*2)/2;i=0
    while t<b-.05:
        if t>=0:
            for k,(d,w) in enumerate(((0,1),(.017,.7),(.034,.5))):ad(p,float(t+d),f'g_footstep_concrete_00{(i+k)%5}',g(t)*w)
            ad(p,float(t),'f_impact-deep-soft',g(t)*.45)
        t+=.5;i+=1
near=lambda t:.42 if t>M['feet'] else .30 if t>M['track'] else .24 if (t<M['hand'] or M['study']<t) else .32
steps(0,M['halt'],M['halt'],lambda t:0 if M['drum']-.1<t<M['step'] else near(t));steps(M['march'],M['oars'],M['march'],near)
t=M['oars']+.5
while t<pt:ad(p,float(t),'f_props-splash',.13);t+=1.0
ad(p,float(M['oars']),'g_ocean_wave-1',.14,8)
MU='Investigations|h:0|h:drum-.05|0|.048\nInvestigations|h:step|h:march|14|.052\nMarty_Gots_a_Plan|h:march|h:end|0|.056'
i=src.index('def at_(s)');j=src.index("print('music'");code=src[i:src.index('g_=[(b,Q')].replace('T(int(p),','T(p,');exec(code)
exec(src[src.index('def voice('):src.index("s=open(H+'/tl.js')")])
for l in TL[p]['L']:voice(l['a'],f"{P}/hv/{l['id']}.wav",{'j3':1.3,'c1':1.1,'s1':1.5}.get(l['id'],1))
# HALT: the music goes quiet with the army (it never stops) until the pear has landed
g=np.ones(NS);a=int(M['halt']*SR);b=int((M['pear']+1.35)*SR);g[a:b]=.2;g[a:int((M['halt']+.55)*SR)]=.03;L_={l['id']:l for l in TL[p]['L']}
for a_,b_,v_ in((M['chew']+.44,M['write']+.1,.25),(M['step'],L_['s3']['b']+.1,.3),(L_['j4']['b'],M['march'],.45),(L_['c6']['a'],M['track']-.05,.4)):g[int(a_*SR):int(b_*SR)]=v_
k=SR//20;g=np.convolve(g,np.ones(k)/k,'same');Mu*=g
k=9600;cs=np.cumsum(np.pad(dk,(k//2,k//2),'edge'));dk=((cs[k:]-cs[:-k])/k)[:NS];n=len(dk);os.makedirs(P+'/snd',exist_ok=True)
w=int(.4*SR);n0=int(TOT*SR);Mu[n0-w:n0]*=np.linspace(1,0,w)
for nm,X in(('music',A[:n]*dk*.85+Vo[:n]+Mu[:n]*(.74+(dk-.5)*.52)),('nomusic',A[:n]*dk*.85+Vo[:n])):
    X=np.tanh(X*2.05)*.86;sf.write(f'{P}/snd/hook_{nm}.wav',np.stack([X,X],1)/max(1,np.abs(X).max()),SR)
r=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9)
for a,b in((0,3),(12,14),(23.2,24.5),(34,38),(45,48),(55,58)):print(a,b,'voice+fx %.1f music %.1f'%(r((A*1+Vo)[a and int(a*SR):int(b*SR)]),r(Mu[int(a*SR):int(b*SR)])))
