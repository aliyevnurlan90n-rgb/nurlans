import re,json,sys
s=open('mix.py').read();T=json.load(open('tl.json'));m=T['M'];L={l['id']:l for l in T['L']}
def sib(i,q):return any(k[:-1]==i and q in v['x'] for k,v in L.items())
for i in sorted(set(re.findall(r"\b[mM]\['(\w+)'\]",s))):
    if i not in m:print('marker?',i)
for i in sorted(set(re.findall(r"\bL\['(\w+)'\]",s))|set(re.findall(r"\bE\('(\w+)'\)",s))):
    if i not in L:print('line?',i)
for i,q in sorted(set(re.findall(r"\b(?:wt|W)\('(\w+)','([^']+)'\)",s))):
    if i not in L:print('line?',i,q)
    elif q not in L[i]['x']:print('phrase',i,'|',q,'| sibling' if sib(i,q) else '| NONE |',L[i]['x'][:110])
