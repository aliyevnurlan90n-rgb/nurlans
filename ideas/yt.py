import urllib.request,urllib.parse,re,json,sys
from concurrent.futures import ThreadPoolExecutor
def q(s,sp=''):
    u='https://www.youtube.com/results?hl=en&gl=US&search_query='+urllib.parse.quote(s)
    r=urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/130 Safari/537.36','Accept-Language':'en-US','Cookie':'SOCS=CAI'})
    try:h=urllib.request.urlopen(r,timeout=25).read().decode()
    except Exception as e:return s,str(e)[:150]
    m=re.search(r'ytInitialData = (\{.*?\});</script>',h,re.S)
    if not m:return s,'no data %d'%len(h)
    o=[]
    def w(x):
        if isinstance(x,dict):
            if 'videoRenderer' in x:
                v=x['videoRenderer'];o.append((v.get('viewCountText',{}).get('simpleText','?').replace(' views',''),''.join(r['text'] for r in v['title']['runs'])[:85]))
            elif 'shortsLockupViewModel' in x:
                a=x['shortsLockupViewModel'].get('accessibilityText','');m=re.search(r', ([\d.,]+ ?(?:thousand|million|billion)?|No) views?',a);o.append(('S '+(m.group(1) if m else '?'),re.split(r', [\d.,]+ ?(?:thousand|million)? ?views',a)[0][:80]))
            else:[w(y) for y in x.values()]
        elif isinstance(x,list):[w(y) for y in x]
    w(json.loads(m.group(1)));return s,o
def n(a):
    a=a.replace('S ','').replace(',','').replace(' view','');k=1e3 if 'thousand' in a else 1e6 if 'million' in a else 1
    try:return float(a.split()[0])*k
    except:return 0
Q=[l.strip() for l in open(sys.argv[1]) if l.strip()]
with ThreadPoolExecutor(4) as p:
    for s,o in p.map(q,Q):
        print('\n##',s,'' if isinstance(o,str) else len(o));print(o if isinstance(o,str) else '\n'.join(f'  {a:>14} | {b}' for a,b in sorted(o,key=lambda z:-n(z[0]))[:7]))
