import json,sys
d=json.load(open(sys.argv[1]));o=[]
X0,X1,Y0,Y1=-14,50,20,58
def clip(r):
    for ax,lim,sg in((0,X0,1),(0,X1,-1),(1,Y0,1),(1,Y1,-1)):
        q=[]
        for i in range(len(r)):
            a,b=r[i-1],r[i];ia,ib=(a[ax]-lim)*sg>=0,(b[ax]-lim)*sg>=0
            if ia!=ib:k=(lim-a[ax])/(b[ax]-a[ax]);q.append([a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k])
            if ib:q.append(b)
        r=q
        if not r:return r
    return r
for f in d['features']:
    g=f['geometry'];n=f['properties'].get('NAME','')
    for p in([g['coordinates']] if g['type']=='Polygon' else g['coordinates']):
        r=clip([list(a[:2]) for a in p[0]])
        if len(r)<4:continue
        w=max(a for a,b in r)-min(a for a,b in r);h=max(b for a,b in r)-min(b for a,b in r)
        if max(w,h)<.45:continue
        q=[r[0]]
        for a in r[1:]:
            if abs(a[0]-q[-1][0])+abs(a[1]-q[-1][1])>.05:q.append(a)
        o.append([n]+[round(v,2) for a in q for v in a])
s='// Natural Earth 50m, Europe and the Mediterranean (public domain)\nvar GM='+json.dumps(o,separators=(',',':'))+';\n';open('geo_m.js','w').write(s);print(len(o),len(s))
