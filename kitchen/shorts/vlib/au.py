# places the film's recorded lines on a short's own clock. usage: au.py <short folder>   needs P (work folder) with words.json and nar/<part>/voice.wav
import sys,os,json,numpy as np,soundfile as sf
P=os.environ['P']+'/';D=os.path.abspath(sys.argv[1])+'/';R=48000;WJ=json.load(open(P+'words.json'));V={}
SEQ=json.load(open(D+'seq.json'))   # [id,gap] | [id,gap,{from:s,to:s,as:newid}] | ["@name",gap]
def cut(p,a,b):
    if p not in V:
        v,r=sf.read(P+f'nar/{p}/voice.wav');V[p]=(v if v.ndim==1 else v.mean(1),r)
    v,r=V[p];x=v[int(a*r):int(b*r)];x=np.interp(np.arange(int(len(x)/r*R))*r/R,np.arange(len(x)),x);f=int(.012*R);x[:f]*=np.linspace(0,1,f);x[-f:]*=np.linspace(1,0,f);return x
t=0;L=[];M={};MO={};X=[]
for q in SEQ:
    i,g=q[0],q[1];o=q[2] if len(q)>2 else {};t+=g
    if i[0]=='@':M[i[1:]]=round(t,3);continue
    w=WJ[i];fr=o.get('from',0);to=o.get('to',w['e']-w['v']);id=o.get('as',i);x=cut(w['p'],w['v']+fr-.02,w['v']+to+.05);d=to-fr
    ws=[[a,round(t+max(0,b-fr),3)] for a,b,e in w['w'] if b>=fr-.05 and b<to-.02]
    L.append(dict(id=id,s=w['s'],x=w['x'],a=round(t,3),b=round(t+d,3),w=ws));MO[id]=w['mo'][int(round(fr*12)):];X.append((t-.02,x));t+=d
M['end']=round(t,3)
v=np.zeros(int(t*R)+R)
for a,x in X:
    if x.any():x=x*(.13/np.sqrt((x[np.abs(x)>.02*np.abs(x).max()]**2).mean()))
    i=max(0,int(a*R));v[i:i+len(x)]+=x
sf.write(P+os.path.basename(D[:-1])+'_vo.wav',v[:int(t*R)],R);json.dump(dict(L=L,M=M,MO=MO),open(D+'t.json','w'))
open(D+'t.js','w').write('const TS='+json.dumps(dict(L=L,M=M,MO=MO)))
print('length',t);print(M);[print(l['id'],l['a'],l['b'],len(l['w'])) for l in L]
