import json,numpy as np,soundfile as sf
from scipy.interpolate import PchipInterpolator as Pc
G=json.load(open('audio/words.json'));D=json.load(open('el/final.json'));GL={a:(b,c) for a,b,c in G['lines']};L={a:(b,c) for a,b,c in D['lines']}
gw={k:[list(x) for x in w] for k,w in G['words']};nw={}
for i,w,t in D['words']:nw.setdefault(i,[]).append([w,t])
p=gw['plane'];k=[i for i,x in enumerate(p) if x[0]=='they'][0];del p[k+1]
q=nw['cuchi'];q.insert(3,['Chi',q[2][1]+.12])
nw['pilot'][2][1]=39.82;nw['pilot'][3][1]=40.28;nw['ans'][1][1]=46.85
for i in GL:assert len(gw[i])==len(nw[i]),(i,gw[i],nw[i])
END=48.5;V1=46.73
A={'hook':[3,6,10],'plane':[5,8,9],'cuchi':[8],'eat':[4,9],'cook':[3,9,11],'one':[1,4,7],'twoo':[1,5,9,11],'three':[1,4,6,8,12],'mist':[4,7,10],'over':[3],'pilot':[],'ready':[2],'kid':[3],'ans':[1]}
an=[(0,0)]
for i in GL:
    if i!='hook':an.append((GL[i][0],L[i][0]))
    an+=[(gw[i][k][1],nw[i][k][1]) for k in A[i]]
    if i in('over','pilot','kid'):an.append((GL[i][1],L[i][1]))
an.append((V1+.02,END+.02));v,t=np.array(an).T;assert (np.diff(v)>0).all() and (np.diff(t)>0).all(),an
f=Pc(t,v);g=Pc(v,t);N=int(END*30);sl=np.diff(v)/np.diff(t);print('speed',sl.min().round(2),sl.max().round(2),[(round(float(t[i]),2),round(float(x),2)) for i,x in enumerate(sl) if x>1.45 or x<.6])
CUT=[0,13.40,16.28,21.30,38.98,40.64]
src=open('mkt.py').read();CH=src[src.index("CH='''")+6:src.index("'''\ncap")]
cap=[];I=list(GL)
for ln in CH.split('\n'):
    i,r=ln.split(':',1);w=nw[i];k=0
    for j,c in enumerate(r.split('|')):cap.append([w[k][1] if j else L[i][0],c]);k+=len(c.split())
    assert k==len(w),(i,k,w);n=I.index(i)
    if i=='pilot':cap.insert(-1,[38.85,''])
    if n<len(I)-1 and L[I[n+1]][0]-L[i][1]>.3:cap.append([round(L[i][1]+.12,2),''])
cap.append([60,''])
x,r=sf.read('el/voice.wav');TK={};mask={'pilot':[(38.62,39.72)],'ans':[(45.68,46.78)]}
for i in('pilot','kid','ans'):
    a,b=L[i];e=[float(np.sqrt(np.mean(x[int((a+q/30)*r):int((a+(q+1)/30)*r)]**2))) for q in range(int((b-a)*30))];m=sorted(e)[int(len(e)*.96)]
    TK[i]=[a,[-1 if any(p<=a+q/30<=z for p,z in mask.get(i,[])) else round(min(1,y/m),2) for q,y in enumerate(e)]]
vi=lambda s:round(float(f(s)),4);EV=dict(preyawn=vi(38.62),yawn=vi(38.86),fog=vi(39.66),sigh=vi(45.72),again=vi(46.72))
open('src/t.js','w').write('export const VT=%s,CUT=%s,TALK=%s,CAP=%s,EV=%s;'%(json.dumps([vi(i/30) for i in range(N)]),json.dumps(CUT),json.dumps(TK),json.dumps(cap,ensure_ascii=False),json.dumps(EV)))
json.dump({'t':[i/100 for i in range(int(END*100)+1)],'v':[vi(i/100) for i in range(int(END*100)+1)],'dur':END},open('audio/warp.json','w'));print('frames',N,'cuts',[round(float(g(c)),2) for c in CUT]);print(cap)
