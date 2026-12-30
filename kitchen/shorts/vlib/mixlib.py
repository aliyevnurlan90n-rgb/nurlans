# sound for a short: voices first, music ducks under them. exec'd by <short>/mix.py
import os,sys,json,glob,subprocess,numpy as np,soundfile as sf
P=os.environ['P']+'/';B='/home/user/nurlans/kitchen/sfx/bank/';R=48000;D=json.load(open(HERE+'t.json'));M=D['M'];L={l['id']:l for l in D['L']}
v,_=sf.read(P+NAME+'_vo.wav');N=int(M['end']*R);v=np.pad(v,(0,R))[:N];v=np.stack([v,v],1);fx=np.zeros((N,2));mu=np.zeros((N,2));C={}
def rd(f):
    if f not in C:C[f]=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',f,'-ac','2','-ar',str(R),'-f','f32le','-']),np.float32).reshape(-1,2).astype(float)
    return C[f]
def s(n,t,g,mx=2.,rate=1.,pan=0.,fo=.12):
    x=rd(glob.glob(B+n+'.wav*')[0]);i0=np.argmax(np.abs(x).max(1)>.03*np.abs(x).max());x=x[i0:]
    if rate!=1:q=np.arange(int(len(x)/rate))*rate;x=np.stack([np.interp(q,np.arange(len(x)),x[:,k]) for k in(0,1)],1)
    x=x[:int(mx*R)].copy();x*=g/np.abs(x).max();f=min(len(x),int(fo*R));x[-f:]*=np.linspace(1,0,f)[:,None];x*=np.array([1-max(0,pan),1+min(0,pan)]);i=int(max(0,t)*R);x=x[:max(0,N-i)];fx[i:i+len(x)]+=x
def loop(n,a,b,g,fi=.08,fo=.12,rate=1.):   # a bed: engine, water, crickets
    x=rd(glob.glob(B+n+'.wav*')[0]);k=int((b-a)*R);q=(np.arange(k)*rate)%(len(x)-1);x=np.stack([np.interp(q,np.arange(len(x)),x[:,j]) for j in(0,1)],1);x*=g/np.sqrt((x**2).mean());f=int(fi*R);x[:f]*=np.linspace(0,1,f)[:,None];f=int(fo*R);x[-f:]*=np.linspace(1,0,f)[:,None];i=int(a*R);x=x[:N-i];fx[i:i+len(x)]+=x
def m(n,a,b,g,off=0,fi=.03,fo=.15):
    x=rd(P+f'mus/tr/{n}.mp3');e=np.abs(x).max(1);x=x[np.argmax(e>.03)+int(off*R):][:int((b-a)*R)]*1.;x*=g/np.sqrt((x**2).mean());q=int(fi*R);x[:q]*=np.linspace(0,1,q)[:,None];q=int(fo*R);x[-q:]*=np.linspace(1,0,q)[:,None];i=int(a*R);x=x[:N-i];mu[i:i+len(x)]+=x
def engine(a,b,f0,f1,g):
    t=np.arange(int((b-a)*R))/R;f=np.linspace(f0,f1,len(t))*(1+.02*np.sin(t*9));ph=2*np.pi*np.cumsum(f)/R;x=np.tanh(1.5*(np.sin(ph)+.6*np.sin(2*ph+.4)+.4*np.sin(3*ph)))*(.8+.2*np.sin(ph/2));k=np.ones(60)/60;x=np.convolve(x,k,'same')+.5*np.convolve(np.random.default_rng(3).standard_normal(len(t)),np.ones(30)/30,'same');x*=g/np.sqrt((x**2).mean());q=int(.08*R);x[:q]*=np.linspace(0,1,q);x[-q:]*=np.linspace(1,0,q);i=int(a*R);x=x[:N-i];fx[i:i+len(x)]+=x[:,None]
A=lambda i:L[i]['a'];Z=lambda i:L[i]['b']
def W(i,q,n=0):return [w for w in L[i]['w'] if w[0].startswith(q)][n][1]
def finish():
    global mu
    e=np.convolve(np.abs(v[:,0]),np.ones(4800)/4800,'same');mu=mu*(1-.45*np.clip(e/.05,0,1))[:,None]
    rm=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9);bed=fx*.55+mu
    for l in D['L']:
        a,b=int(l['a']*R),int(l['b']*R);print(l['id'],'voice over rest',round(rm(v[a:b])-rm(bed[a:b]),1),'dB')
    for n,x in(('mix',v+bed),('fx',fx*.55)):
        sf.write(P+NAME+'_0.wav',x,R);subprocess.run(['ffmpeg','-v','error','-y','-i',P+NAME+'_0.wav','-af','loudnorm=I=-14:TP=-1.5:LRA=11' if n=='mix' else 'alimiter=limit=0.8','-ar','48000',P+NAME+f'_{n}.wav'],check=True)
