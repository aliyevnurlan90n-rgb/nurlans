import sys,os,json,re,subprocess,numpy as np,soundfile as sf
P=os.environ['P']+'/';K='/home/user/nurlans/kitchen/';O=K+'shorts/s1/';R=48000
V,r=sf.read(P+'nar/open/voice.wav');L={l['id']:l for l in json.load(open(K+'open/tl.json'))['L']}
rs=lambda a,q:np.interp(np.arange(int(len(a)/q*R))*q/R,np.arange(len(a)),a)
def src(i,a0=0):
    l=L[i];a,b=l['v']-.02+a0,l['e']+.06;x=rs(V[int(a*r):int(b*r)],r);f=int(.01*R);x[:f]*=np.linspace(0,1,f);x[-f:]*=np.linspace(1,0,f);return x,a
def lev(x):
    if not x.any():return x
    return x*(.13/np.sqrt((x[np.abs(x)>.01*np.abs(x).max()]**2).mean()))
# find where 'China ruled' starts: the pause after "That's not a joke."
l=L['n9'];s=V[int(l['v']*r):int(l['e']*r)];e=np.convolve(np.abs(s),np.ones(480)/480,'same');q=[i for i in range(int(.5*r),int(2.2*r),120)];i=min(q,key=lambda i:e[max(0,i-900):i+900].mean());n9=i/r;print('n9 cut',n9,e[i])
T=[];t=.05
def add(id,x,s0,gap=0):
    global t;t+=gap;T.append(dict(id=id,a=t,b=t+len(x)/R,s=s0,x=x));t+=len(x)/R
def tmp(n):
    a,q=sf.read(O+n+'.wav');return rs(a,q)
q_,s_=src('nq1');cutA=q_[int(1.68*R):].copy();cutB=q_[:int(1.47*R)].copy()
for z in(cutA,cutB):f=int(.012*R);z[:f]*=np.linspace(0,1,f);z[-f:]*=np.linspace(1,0,f)
sil=lambda d:np.zeros(int(d*R))
add('h1a',cutA,s_+1.68)
NEW={'oq':('nA',.08,1.52,800.,'O','How will we stop them?!'),'on':('nB',.17,1.02,820.,'A','Oh no.'),'ag':('nC',1.93,2.80,840.,'F','Again?!')};MO={}
def new(id,g):
    f,a,b,s0,w,tx=NEW[id];x,q=sf.read(O+f+'.wav');x=x[int(a*q):int(b*q)].copy();k=int(.015*q);x[:k]*=np.linspace(0,1,k);x[-k:]*=np.linspace(1,0,k);n=int(q/12);e=np.array([np.sqrt((x[i:i+n]**2).mean()) for i in range(0,len(x),n)]);e/=e.max()
    MO[id]=dict(s=w,x=tx,v=s0,e=s0+len(x)/q,m=''.join('0' if z<.1 else '1' if z<.35 else '2' if z<.7 else '3' for z in e));add(id,x,s0,g)
def S(i,g,c=0):x,s=src(i,c);add(i,x,s,g)
new('oq',.12);S('q1',.25);S('o1',.25);S('q2',.08);T[-1]['id']='Q2a';S('n9',.42,n9);S('n10',.10);add('nq1',cutB,s_,.10)
B0=t+1.72
t=B0+1.45;S('n11',0);S('n12',.12);TD=t;S('a1',1.72);new('on',.22);AT=t+.08;t=AT+2.05;S('n13',0);CTA=t+.12;t=CTA+2.25;S('n14',0);KN=t+.12;t=KN+.62;new('ag',.10);FL=t+.10;END=FL+1.65
M=dict(build=B0,tide=TD,atk=AT,free=AT+1.95,flip=FL,cta=CTA,knock=KN,end=END)
json.dump(dict(L=[{k:v for k,v in q.items() if k!='x'} for q in T],M=M,N=MO),open(O+'t.json','w'));print(json.dumps(M));[print(q['id'],round(q['a'],2),round(q['b'],2)) for q in T]
v=np.zeros(int(END*R)+1)
for q in T:i=int(q['a']*R);x=lev(q['x']);v[i:i+len(x)]+=x[:len(v)-i]
sf.write(O+'vo.wav',v,R)
