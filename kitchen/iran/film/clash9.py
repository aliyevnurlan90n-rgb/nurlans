import re,sys
H='/home/user/nurlans/kitchen/';o={}
def names(f):
    s=open(f).read();r=[]
    for l in s.split('\n'):
        for st in re.split(r';(?=(?:const|let|function) )',l) if len(l)<200000 else []:
            m=re.match(r'(const|let|var|function)\s+(\w+)',st)
            if m:r.append(m.group(2))
    return r
L=[H+'rest/%s.js'%q for q in 'kit chars scene geo more geo2 new base lib2 man tail life map4 cam4 people6'.split()]+[H+'iran/film/%s.js'%q for q in ['geo_ir','geo_w','cast','places','cast2','kit9','kit9b']+(['s'+sys.argv[1]] if len(sys.argv)>1 else [])+['cards']]
for f in L:
    for n in set(names(f)):
        if n in o and '/film/' in f:print('CLASH',n,o[n][-20:],f[-20:])
        o[n]=f
