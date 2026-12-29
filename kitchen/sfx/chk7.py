import soundfile as sf,numpy as np,json
from scipy.signal import butter,sosfilt
P='/tmp/claude-0/s/548149178568/scratchpad/';O='/home/user/nurlans/kitchen/rest/out/'
rd=lambda f:sf.read(f,dtype='float32')
n,R=rd(O+'final_music.wav');o,_=rd(P+'lim/v6_final_music.wav');v,_=rd(O+'final.wav');fx,_=rd(O+'fx.wav');mu,_=rd(O+'music.wav');ofx,_=rd(P+'lim/v6_fx.wav')
db=lambda x:round(float(20*np.log10(np.sqrt((x**2).mean())+1e-9)),1)
print('len',len(n)/R,'peak',np.abs(n).max(),np.abs(v).max(),'clipped',int((np.abs(n)>=.999).sum()),int((np.abs(v)>=.999).sum()))
for nm,a,b in(('farmer 14-20',14.5,20),('river 89-102',89.5,102),('rain 12:19-23',739.2,742.8),('land gags',1092,1098),('outro',1215.8,1221.2)):
    print(nm,'full',db(n[int(a*R):int(b*R)]),'was',db(o[int(a*R):int(b*R)]),'| fx',db(fx[int(a*R):int(b*R)]),'was',db(ofx[int(a*R):int(b*R)]),'| music',db(mu[int(a*R):int(b*R)]))
print('outro each half second',[db(n[int((1213+i/2)*R):int((1213.5+i/2)*R)]) for i in range(16)])
print('silence after numbers',[db(n[int((1137+i/2)*R):int((1137.5+i/2)*R)]) for i in range(16)])
# speech against everything else, headphones and small phone speaker (mono, nothing under 350 Hz)
L=[];M={}
for p,off in(('open',0),('part2',3273/30),('rest',8572/30)):
    for l in json.load(open(P+f'nar/{p}/tl.json'))['L']:
        if l['e']-l['v']>.35:L.append((p+':'+l['id'],l['v']+off,l['e']+off))
v1=np.zeros(len(n),'f4')
for p,off in(('open',0),('part2',3273/30),('rest',8572/30)):
    x,r=rd(P+f'nar/{p}/voice.wav');x=np.interp(np.arange(int(len(x)/r*R))*r/R,np.arange(len(x)),x).astype('f4');i=int(off*R);k=min(len(x),len(v1)-i);v1[i:i+k]+=x[:k]
hp=butter(4,350,'high',fs=R,output='sos');mono=n.mean(1);ph=sosfilt(hp,mono);vp=sosfilt(hp,v1);bg=(fx[:len(mono)].mean(1) if fx.ndim>1 else fx[:len(mono)])
bg=np.pad(bg,(0,len(mono)-len(bg)))+np.pad(mu.mean(1)[:len(mono)],(0,max(0,len(mono)-len(mu))));bp=sosfilt(hp,bg)
bad=[]
for nm,a,b in L:
    i,j=int(a*R),int(b*R);s=db(v1[i:j]);q=db(bg[i:j]);sp=db(vp[i:j]);qp=db(bp[i:j]);bad.append((round(min(s-q,sp-qp),1),nm,f'{int(a//60)}:{a%60:04.1f}'))
bad.sort();print('lines',len(L),'median gap',bad[len(bad)//2][0],'worst',bad[:14])
w=int(.4*R);e=np.array([db(mono[i:i+w]) for i in range(0,len(mono)-w,w)]);j=np.argsort(-(e))[:8];print('loudest',[(f'{int(k*.4//60)}:{k*.4%60:04.1f}',e[k]) for k in j])
