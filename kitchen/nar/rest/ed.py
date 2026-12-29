import sys
def ed(f,*rs):
    s=open(f).read()
    for r in rs:
        n=r[2] if len(r)>2 else 1
        if s.count(r[0])!=n: print('!!',f,s.count(r[0]),r[0][:90]);continue
        s=s.replace(r[0],r[1])
    open(f,'w').write(s)
