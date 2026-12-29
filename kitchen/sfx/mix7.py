# version 7 sound: the approved sound effects of version 6, moved with the new timing, calmer where asked. voices are not touched
import sys,os
part=sys.argv[1];PP='/tmp/claude-0/s/548149178568/scratchpad/';O=f'/home/user/nurlans/kitchen/v6_final/nar_{part}/';os.chdir(PP+'nar/'+part)
src=open(O+'mix.py').read().replace("open('tl.json')",f"open('{O}tl.json')",1);head,tail=src.split('\nholes()\n',1)
exec(head+'\nholes()\n')
raw=fx.copy()
# same as before? (a check that nothing else moved)
old,_=sf.read(PP+f'mix7_{part}_old.wav') if os.path.exists(PP+f'mix7_{part}_old.wav') else (None,0)
F=lambda n:int(round(n/30*SR))
def gain(x,a,b,db,r=.3):
    i,j,q=int(a*SR),min(len(x),int(b*SR)),int(r*SR);e=np.full(j-i,10**(db/20));e[:q]=np.linspace(1,e[0],q);e[-q:]=np.linspace(e[-1],1,q);x[i:j]*=e
def fadecut(x,a,b,r=.05):gain(x,a,b,-200,r)
if part=='rest':
    m=json.load(open(O+'tl.json'))['M'];g8=wt('g8','For five')
    gain(fx,g8-.1,m['g9']+.1,-5)                                   # rain at 12:19-12:23
    pu,la=m['push'],m['land'];fadecut(fx,pu-.03,la-.02)             # helicopters: new, restrained sounds
    for s in range(3):
        a=pu+s*1.67
        for i in range(5):ad(a+.05+i*.17,step(),.16)
        ad(a+.10,S(['g_creak1','g_creak2','g_creak3'],.8,p=.62,hi=900,g=.45),.38);ad(a+.35,S(R5('g_impactMetal_heavy'),.7,p=.6,hi=700,g=.5),.30)
        if a+1.28<la+.9:ad(a+1.30,S('g_splash-%d'%(s+1),1.5,p=.62,hi=1500,g=.8),.50);ad(a+1.30,S(['f_impact-deep-soft'],.9,p=.8,hi=220,g=.7),.35)
    k=m['cta'];fadecut(fx,k+2.36,k+3.9);ad(k+2.70,S('f_mechanical-switch-light',.2,g=.5),.45);ad(k+2.80,S('g_ding-1',1.1,g=.3),.32);gain(fx,k+.85,k+1.9,-4,.05)
    c0=m['c0']+.9;ad(c0+.05,S('f_foley-card-touch',.3,g=.4),.3);ad(c0+1.9,S('f_mechanical-switch-light',.2,g=.5),.35);ad(c0+1.98,S('g_ding-1',1.,g=.3),.16)
    fadecut(fx,m['hold']+1.2,m['l6b']-.02,.3)                       # respectful silence, no rooster
    CUT=[(680.43,39),(689.0,36),(853.0,-150),(888.45,24),(930.5,21)];o=[];a=0
    for t,f in CUT:
        i=int(t*SR);z=fx[a:i].copy();q=int(.05*SR);z[-q:]*=np.linspace(1,0,q);o.append(z)
        if f>0:o.append(np.zeros(F(f)));a=i
        else:a=i+F(-f)
        fx[a:a+q]*=np.linspace(0,1,q)
    o.append(fx[a:]);x=np.concatenate(o);fx=np.pad(x,(0,max(0,N-len(x))))[:N]
    J=680.475+1.3-1.05;ad(J+.05,wood(130),.35)                      # the 1972 map
    for i in range(3):ad(J+.45+i*.45,whoosh(.35,200,1800),.35);ad(J+1.05+i*.45,wood(150),.22)
if part=='open':gain(fx,88.9,102.6,-4)
# loud bangs come down, quiet sounds stay
w=int(.04*SR);e=np.sqrt(np.convolve(fx**2,np.ones(w)/w,'same'));e=np.maximum.reduce([np.roll(e,-w//2),e,np.roll(e,w//2)]);T0=.16;g=np.where(e>T0,(T0/np.maximum(e,1e-9))**.5,1.);g=np.convolve(g,np.ones(w)/w,'same');fx=fx*g
print(part,'loudest 40ms of effects before/after dB',round(20*np.log10(e.max()),1),round(20*np.log10((e*g).max()),1),'parts of film turned down %',round((g<.98).mean()*100,1),flush=True)
# lines that sit too close to loud effects: effects go down for that line only
T=json.load(open(PP+f'nar/{part}/tl.json'));V,vr=sf.read(PP+f'nar/{part}/voice.wav');V=np.interp(np.arange(int(len(V)/vr*SR))*vr/SR,np.arange(len(V)),V);rm=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9);low=[]
ph=butter(4,350,'high',fs=SR,output='sos');fp=sosfilt(ph,fx);Vp=sosfilt(ph,V)
for l in T['L']:
    if l['e']-l['v']<.35:continue
    i,j=int(l['v']*SR),int(l['e']*SR);g=min(rm(V[i:j])-rm(fx[i:j]*.62*.4),rm(Vp[i:j])-rm(fp[i:j]*.62*.4))
    if g<13:gain(fx,max(0,l['v']-.12),l['e']+.12,-min(6,13-g),.12);low.append((l['id'],round(float(13-g),1)))
print(part,'lines given more room',low,flush=True)
tail=tail.replace('1-.62*np.clip','1-.70*np.clip').replace("P+'o","P+'x7_"+part);assert '1-.70' in tail;exec(tail)
