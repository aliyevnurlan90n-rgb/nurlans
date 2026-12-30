# temporary silent timing: every line has a start and a length. real voices replace this later.  python3 mktl.py -> tl.js
import json,re
L=[ # id, speaker, text, start, end
("g1","G","Who helped Iran start its nuclear programme?!",.75,3.0),
("a1","AV","...We did, sir.",4.25,5.25),
("g2","G","WHEN?",5.6,6.05),
("a2","AV","Nineteen sixty-seven.",6.45,7.75),
("g3","G","Why am I in the photo?",9.95,11.1),
("a3","AV","You cut the ribbon, sir.",11.5,12.75),
("n1","N","America gave Iran its first nuclear reactor, for peaceful research.",13.7,17.1),
("n1b","N","Then fighter jets.",17.4,18.4),
("n1c","N","Then, in complete secrecy, missiles.",18.75,20.7),
("n1d","N","And a chocolate cake.",21.1,22.3),
("g4","G","Why is there a cake?",22.95,23.95),
("a4","AV","That's a longer story, sir.",24.25,25.6),
("n2","N","So how did two close friends end up bombing each other?",26.1,29.0),
("c1","CS","Not now. I'm nearly finished.",31.0,32.7),
("u1","CU","When will it be ready?",39.0,40.2),
("c2","CS","Thursday.",40.85,41.5),
("n3","N","This is Iran.",42.5,43.4),
("n3b","N","And this man once spent three hours arguing about the price of a chair.",43.7,47.3),
("c3","CS","It was a very good chair.",47.75,49.1),
("n4","N","Sadly, he wasn't the one selling Iran's oil.",49.7,52.0),
("b1","BM","We'd like to look for oil.",52.8,54.0),
("b1b","BM","For sixty years.",54.25,55.2),
("k1","KG","Where?",55.75,56.2),
("b2","BM","...Around here.",60.2,61.2),
]
M=dict(slam=.28,photo=7.95,tear=27.9,zoom=29.4,boom=33.0,rew=33.75,y1901=36.9,ch1=37.5,map=56.6,end=63.0)
MO={}
for i,s,x,a,b in L:
    M[i]=a;n=round((b-a)*12);n0=re.findall(r'[aeiouy]+|[^aeiouy]+',x.lower());s0=''
    for k in range(n):
        q=n0[min(len(n0)-1,int(k/n*len(n0)))];s0+=str((3 if q[0] in 'ao' else 2) if q[0] in 'aeiouy' else (0 if re.search(r'[.,?!]',q) else 1))
    MO[i]=s0
open('tl.js','w').write('const TL='+json.dumps(dict(L=[dict(id=i,s=s,x=x,a=a,b=b) for i,s,x,a,b in L],M=M,dur=M['end']))+';window.MO='+json.dumps(MO))
