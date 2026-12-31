import json,sys
d=json.load(open(sys.argv[1]));o={}
def simp(r,m):
    q=[r[0]]
    for p in r[1:]:
        if abs(p[0]-q[-1][0])+abs(p[1]-q[-1][1])>=m:q.append(p)
    return [[round(a,2),round(b,2)] for a,b in q]
near={'Iran','Iraq','Kuwait','Qatar','United Arab Emirates','Oman','Saudi Arabia','Israel','Palestine','Lebanon','Syria','Jordan','Turkey','Yemen','Bahrain','Egypt'}
for f in d['features']:
    n=f['properties']['NAME'];g=f['geometry'];P=[g['coordinates']] if g['type']=='Polygon' else g['coordinates'];L=[]
    for p in P:
        r=p[0];w=max(a for a,b in r)-min(a for a,b in r);h=max(b for a,b in r)-min(b for a,b in r)
        if n!='Antarctica' and (max(w,h)>.7 or n in near):
            q=simp(r,.04 if n in near else .35)
            if len(q)>3:L.append(q)
    if L:o[n]=L
s='// Natural Earth 50m, whole world (public domain)\nvar GW='+json.dumps(o,separators=(',',':'),ensure_ascii=False)+';\n';open('geo_w.js','w').write(s);print(len(o),len(s))
