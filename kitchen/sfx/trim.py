# new pause lengths (seconds); voices untouched
import re,sys
def go(f,P,gaps=()):
    s=open(f).read()
    for k,v in P.items():
        s,n=re.subn(r"\('%s',[\d.]+\)"%k,"('%s',%g)"%(k,v),s);assert n==1,(f,k,n)
    for a,b in gaps:
        assert s.count(a)==1,(f,a,s.count(a));s=s.replace(a,b)
    open(f,'w').write(s)
go('open/vo.py',dict(n7=1.45,knock=1.1,n8=.65,y1000=1.35,tide=1.45,eat=1.1,knock2=1.7),[("Oh.',.85),(0,.3)","Oh.',.85),(0,.25)")])
go('part2/vo.py',dict(empty=.85,hen=1.35,tide=1.4,adm=.5,f0=.4,again1=.6,acc=1.45,flag=.7,fs1=.8,bread=1.4,paris=1.25,slam=.8,look=1.6,j40=1.05,jk=.95,unf=.65,proud=.9,post=.35,drawer=2.1,k3=1.5),
 [("('in58',.75)","('wait1',2.5),('in58',.6)"),("('end',.85)]","('wait2',2.3),('end',.3)]")])
go('rest/vo.py',dict(dom=.75,drawn=.6,valley=.7,rope=1.9,ding=1.4,night=.7,lights=1.45,hat=1.3,s5e=.4,saw=1.15,env=1.0,b10z=.3,stamp=1.85,adv=.55,boom1=1.05,spy1=.75,spy2=1.05,s7e=.7,car0=.95,splash=2.0,d3z=.75,ton=.4,squeak=1.35,fish2=.55,car1=.7,dark=1.0,lei=1.5,sigh=1.0,spin=1.75,pic=1.8,ping=1.0,buck=.8,lean=1.25,e18z=.4,brg=2.35,tap=1.15,tun=2.8,noch=.85,sum=1.2,hole=1.0,umb=1.15,g16z=.65,s10e=1.15,quiet=6.4,cal=1.3,pop=1.65,i4z=.4,news=1.4,under=1.3,i9z=.55,tab=.4,carp=.8,i17z=.35,yrs=2.4,j7z=.55,j10z=.65,plan=1.1,j17z=.6,ring=.65,click=.55,y8=2.1,noans=2.65,xmas=1.25,walk=1.8,small=1.7,push=4.2,land=5.4,kids=4.1,hold=7.6,years=5.2,kn3=1.65,chk=4.2,think=2.6,eat=4.6,cta=7.0),
 [("('sits',2.0)","('dark2',2.6),('sits',2.4)"),
  ("equal teams.',1.04),(0,.12)","equal teams.',1.04),(0,.03)"),("Two sides!',1.06),(0,.12)","Two sides!',1.06),(0,.05)"),("round?',1.0),(0,.12)","round?',1.0),(0,.05)"),("the head?',1.02),(0,.12)","the head?',1.02),(0,.05)"),("It\\'s round.',1.0),(0,.3)","It\\'s round.',1.0),(0,.2)"),
  ("'Your house?',.95),(0,.2)","'Your house?',.95),(0,.15)"),("Sixty",'Sixty') if 0 else ("Correct.',.92),(0,.25)","Correct.',.92),(0,.18)"),("very,","very,") if 0 else ("mountains?',1.0),(0,.25)","mountains?',1.0),(0,.18)"),("Okay. Little high.',.92),(0,.2)","Okay. Little high.',.92),(0,.15)"),("modest.',.95),(0,.3)","modest.',.95),(0,.2)"),("Would we win it?',.95),(0,.35)","Would we win it?',.95),(0,.3)"),("landowners.',1.12),(0,.35)","landowners.',1.12),(0,.25)")])
