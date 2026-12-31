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
E=[l['b'] for l in TL[p]['L'] if l['id']=='j7'][0]+.35
FX='''0|g_doorOpen_1|.25
0+.03|f_impact-heavy-hard|.22
0+.05|f_impact-deep-hard|.12
0+.2|g_handleCoins|.15
c1-.02|f_impact-medium-firm|.35
s2+.6|f_impact-light-firm|.25
0+.02|f_whoosh-fast-hard|.3
s2-.25|f_whoosh-fast-medium|.3
c1-.05|f_foley-wood-touch|.4
chew+.02|g_eat-2|.4
chew+1.0|f_bass-sub-drop-short|.35
chew+1.0|g_gasp-1|.35
c3+.5|g_horse-1|.22
write|f_writing-pencil-write|.4
c2+.05|f_writing-scribble|.25
c2+.5|f_foley-paper-slide|.4
drum-.1|g_drumroll-1|.32|2.1
drum|f_whoosh-fast-soft|.3
drum+.24|f_mechanical-latch-light|.5
d2|f_whoosh-fast-soft|.3
d2+.22|f_mechanical-latch-heavy|.5
d3|f_whoosh-fast-soft|.3
d3+.26|g_clang-2|.35|.8
d3+.26|f_impact-heavy-hard|.55
step+.35|g_footstep_wood_001|.5
step+.7|f_impact-light-firm|.5
lean|f_whoosh-fast-soft|.3
hand+.45|f_foley-paper-slide|.5
hand+.95|f_whoosh-medium-medium|.35
hand+1.25|g_ding-2|.22
hand+1.5|g_horse-1|.12|1.2
halt|f_impact-heavy-hard|.75
halt+.01|f_boom-hit-strong|.35
halt+.66|g_footstep_concrete_001|.6
halt+.74|g_clang-1|.14|.5
pear+.1|f_foley-wood-slide|.25
pear+1.21|f_impact-medium-soft|.55
back+.1|f_foley-paper-slide|.4
j5+.05|f_impact-medium-firm|.2
march+.55|f_bass-sub-drop-short|.3
c6+2.3|g_breath-1|.4
track|g_chime-1|.18
n2+.3|f_whoosh-fast-medium|.35
n2+.55|f_foley-fabric-slide|.4
front|f_whoosh-slow-medium|.3
feet|f_whoosh-fast-soft|.25
oars|f_props-splash|.4
oars|g_creak1|.2|.8
rope-3.2|g_seagull-1|.12|1.5
rope-1.1|g_creak2|.15|.7
title-.1|f_whoosh-medium-hard|.4
title+.1|f_cinematic-drum-big|.45
title+.62|f_impact-heavy-hard|.45
n3+3.05|g_pop-1|.4
n3+3.72|g_pop-3|.4
n3+4.0|f_swish-hard|.35
rope|f_whoosh-fast-hard|.35
rope+.15|f_foley-fabric-slide|.5
rope+.25|g_creak1|.25|.6'''
FX+=''.join(f'\nhalt-{22-.0-.5*k:.2f}|f_foley-glass-touch|.10' for k in range(2,23))
for l in FX.split('\n'):q=l.split('|');ad(p,q[0],q[1],float(q[2]),float(q[3]) if len(q)>3 else None)
ad(p,E,'f_foley-fabric-slide',.4);ad(p,E+.24,'f_impact-light-soft',.6);ad(p,E+.95,'g_crow-1',.1,.7)
M=TL[p]['M'];M['end']=TOT;pt=[l['a'] for l in TL[p]['L'] if l['id']=='n4'][0]+1.75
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
g=np.ones(NS);a=int(M['halt']*SR);b=int((M['pear']+1.35)*SR);g[a:b]=.22;k=SR//20;g=np.convolve(g,np.ones(k)/k,'same');Mu*=g
k=9600;cs=np.cumsum(np.pad(dk,(k//2,k//2),'edge'));dk=((cs[k:]-cs[:-k])/k)[:NS];n=len(dk);os.makedirs(P+'/snd',exist_ok=True)
w=int(.4*SR);n0=int(TOT*SR);Mu[n0-w:n0]*=np.linspace(1,0,w)
for nm,X in(('music',A[:n]*dk*.85+Vo[:n]+Mu[:n]*(.8+(dk-.5)*.4)),('nomusic',A[:n]*dk*.85+Vo[:n])):
    X=np.tanh(X*2.05)*.86;sf.write(f'{P}/snd/hook_{nm}.wav',np.stack([X,X],1)/max(1,np.abs(X).max()),SR)
r=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9)
for a,b in((0,3),(12,14),(23.2,24.5),(34,38),(45,48),(55,58)):print(a,b,'voice+fx %.1f music %.1f'%(r((A*1+Vo)[a and int(a*SR):int(b*SR)]),r(Mu[int(a*SR):int(b*SR)])))
