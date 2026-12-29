# new pause lengths (seconds); voices untouched
import re,sys
def go(f,P,gaps=()):
    s=open(f).read()
    for k,v in P.items():
        s,n=re.subn(r"\('%s',[\d.]+\)"%k,"('%s',%g)"%(k,v),s);assert n==1,(f,k,n)
    for a,b in gaps:
        assert s.count(a)==1,(f,a,s.count(a));s=s.replace(a,b)
    open(f,'w').write(s)
go('part2/vo.py',dict(wait1=2.1,wait2=1.9,drawer=1.95,look=1.5,hen=1.2,tide=1.3))
go('rest/vo.py',dict(rope=1.65,ding=1.2,lights=1.25,stamp=1.6,chair=1.05,splash=1.8,stare=1.55,spin=1.6,brg=2.15,tun=2.55,push=3.8,land=5.0,kids=3.85,years=4.8,noans=2.3,yrs=2.15,door2=1.05,y8=1.9,cta=5.6,quiet=5.6,walk=1.6,pop=1.5,lei=1.4,pic=1.65,cal=1.2))
