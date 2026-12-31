# sound of one Caesar part. P=.. python mix.py a -> $P/snd/caes_a_music.wav, _nomusic.wav  (tools come from the Iran film's mix9.py)
import re,json,os,subprocess,sys,numpy as np,soundfile as sf
p=sys.argv[1];I=os.path.dirname(os.path.abspath(__file__))+'/../../iran/film';H=os.path.dirname(os.path.abspath(__file__));P=os.environ['P']
src=open(I+'/mix9.py').read();s=open(f'{H}/tl{p}.js').read();TL={p:json.JSONDecoder().raw_decode(s[s.index('{'):])[0]};OFF={p:0};PS=[p]
SR=48000;TOT=round(TL[p]['dur']*30)/30;NS=int(TOT*SR)+SR//10;B=H+'/../../sfx/bank/'
from scipy.signal import resample_poly
def T(p,a):
    if isinstance(a,str):
        m=re.match(r'^([^+-]+)([+-].*)?$',a);L={l['id']:l['a'] for l in TL[p]['L']};M=TL[p]['M'];a=0 if m[1]=='0' else M.get(m[1],L.get(m[1]));assert a is not None,m[1];a+=float(m[2] or 0)
    return a
A=np.zeros(NS);Mu=np.zeros(NS);Vo=np.zeros(NS);dk=np.ones(NS);C={}
exec(src[src.index('def S(n'):src.index('# ---- opening effects')])
def cry(a,b,g):  # a made-up cartoon baby cry
    a,b=T(p,a),T(p,b);t=a
    while t<b-.1:
        d=min(.62,b-t);n=int(d*SR);u=np.linspace(0,1,n);f=430+190*np.sin(np.pi*np.minimum(1,u*1.25))+9*np.sin(2*np.pi*7*u*d);ph=2*np.pi*np.cumsum(f)/SR
        y=sum(np.sin(ph*k)*w for k,w in((1,.7),(2,1),(3,.75),(4,.35),(5,.2),(7,.1)));e=np.minimum(1,u*9)*np.minimum(1,(1-u)*5);i=int(t*SR);A[i:i+n]+=g*y*e/3;t+=.80
L={'a':'''cry|g_pop-1|.7
cry+.02|f_whoosh-fast-hard|.4
cry+.42|g_impactWood_medium_001|.35
a2|f_celebration-applause-small|.10|1.6
a4+.5|g_handleCoins|.22
stop+.35|g_crickets-1|.14|.9
eye+.05|g_creak1|.30|.7
tow+.45|f_foley-fabric-slide|.45
a6-.1|f_impact-medium-firm|.25
a8|f_impact-heavy-hard|.45
b1+.4|g_ding-2|.25
purse|f_foley-fabric-slide|.35
purse+.3|f_foley-fabric-slide|.25
purse+1.32|g_ding-1|.5
purse+1.65|g_ding-1|.25
purse+1.4|g_wing_flap-1|.4
purse+1.75|g_wing_flap-2|.35
chair+.25|f_whoosh-slow-soft|.25
c1|g_pop-3|.55
c1+.02|g_impactWood_medium_001|.35
c2|g_pop-1|.55
c2+.02|g_impactWood_medium_002|.35
c3|g_footstep_wood_001|.35
c3+.3|g_footstep_wood_001|.35
c3+.6|g_footstep_wood_001|.35
empty|g_wind-1|.16|3.5
turn|g_creak1|.18
smile+.6|g_ding-2|.35
title|f_boom-hit-strong|.55
title+.8|f_impact-heavy-hard|.45
city|f_whoosh-fast-hard|.25
n3+.1|f_bass-rumble-medium|.3|1.2
n4+.75|f_impact-deep-firm|.6
n4+.78|g_impactGlass_light_001|.5'''}[p]
for l in L.split('\n'):q=l.split('|');ad(p,q[0],q[1],float(q[2]),float(q[3]) if len(q)>3 else None)
if p=='a':
    cry('cry+.75','stop',.13)
    for i in range(14):ad(p,f'n2+{.4+i*.14:.2f}',['g_impactWood_medium_001','g_impactWood_medium_002'][i%2],.2)
MU={'a':'Investigations|a:.0|a:purse|0|.052\nMarty_Gots_a_Plan|a:purse|a:title|86|.052\nMarty_Gots_a_Plan|a:title|a:end|67.6|.056'}[p]
i=src.index('def at_(s)');j=src.index("print('music'");code=src[i:src.index('g_=[(b,Q')].replace('T(int(p),','T(p,');exec(code)
exec(src[src.index('def voice('):src.index("s=open(H+'/tl.js')")])
LOUD={'a8':1.25,'a7':1.1,'a9':1.1}
for l in TL[p]['L']:voice(l['a'],f"{P}/tvh/{l['id']}.wav",LOUD.get(l['id'],1))
if p=='a': # the word BROKE comes back as an echo
    l=next(l for l in TL[p]['L'] if l['id']=='b4');y,r=sf.read(f"{P}/tvh/b4.wav");y=resample_poly(y[-int(.55*r):],SR,r);y=y*np.minimum(1,np.arange(len(y))/1500)
    for i,g in enumerate((.42,.24,.12)):a=int((l['b']+.25+i*.5)*SR);Vo[a:a+len(y)]+=y*g*.8
k=9600;cs=np.cumsum(np.pad(dk,(k//2,k//2),'edge'));dk=((cs[k:]-cs[:-k])/k)[:NS]
os.makedirs(P+'/snd',exist_ok=True);n=len(dk)
for nm,X in(('music',A[:n]*dk*.85+Vo[:n]+Mu[:n]*(.8+(dk-.5)*.4)),('nomusic',A[:n]*dk*.85+Vo[:n])):
    X=np.tanh(X*1.1)/1.1;sf.write(f'{P}/snd/caes_{p}_{nm}.wav',np.stack([X,X],1)/max(1,np.abs(X).max()),SR)
print('total',round(TOT,2))
