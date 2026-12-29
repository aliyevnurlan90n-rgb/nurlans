s=open('sfx/life.js').read()
a="c.rotate(0);if(AO){c.translate(0,230);c.translate(0,-230);c.rotate(-ht);c.translate(0,-hy-62);c.translate(0,0);"
assert s.count(a)==1
s=s.replace(a,"if(AO){c.translate(0,-230);c.rotate(-ht);c.translate(0,230-hy-292);")
open('sfx/life.js','w').write(s)
f='rest/man.js';s=open(f).read()
def R(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]);s=s.replace(a,b)
# bodies answer each other: lean in, lean away, step up, look at the camera after a silly line
R("rot:m.r||0})};","""rot:(m.r||0)+(p.rot||0)+IA[1],...(m.x===undefined?{}:{})})};""")
R("act(kd,m.x??x,(m.y??y),","const IA=touch(t,a,u>0||IDS[a].some(i=>t>=LN[i].a&&t<LN[i].b),hw,hr,p,l,k);act(kd,(m.x??x)+IA[0],(m.y??y),")
R(" const order=o.order||",""" const xy=(q,t)=>{const m=o.move&&o.move[q]?o.move[q](t):{};return m.x??o.cast[q][1]};
 const touch=(t,a,me,hw,hr,p,l,k)=>{if(o.calm)return[0,0];const my=xy(a,t);if(me){const id=IDS[a].find(i=>t>=LN[i].a-.05&&t<=LN[i].b+.05);if(!id)return[0,0];const g=LN[id],d=t-g.a,e=ease(cl(d/.28))*ease(cl((g.b-t)/.22)),ex=/!/.test(g.x)||['angry','grit'].includes(p.f);let nr=1e9;for(const q of Object.keys(o.cast))if(q!==a){const D=xy(q,t)-my;if(Math.abs(D)<Math.abs(nr)&&(D>0)===!l)nr=D}const sg=l?-1:1,w=Math.abs(nr)<900?1:.45;return[sg*e*w*(ex?26:9)*k,sg*e*w*((ex?.075:.03)+.018*Math.sin(d*5.2))]}
  if(hw){const id=IDS[hw].find(i=>t<LN[i].b+.2),g=LN[id],D=xy(hw,t)-my,ex=g&&/!/.test(g.x),far=cl((1000-Math.abs(D))/500),e=ease(cl((hr-.18)/.22))*(g?ease(cl((g.b+.15-t)/.2)):0),sg=Math.sign(D);if(p.f===''||p.f==='flat'){if(g&&/\\?/.test(g.x)&&hr>.35)p.f='huh'}return ex?[-sg*e*far*20*k,-sg*e*far*.07]:[0,sg*e*far*.028]}return[0,0]};
 const order=o.order||""")
R("const p=pose(t,P[a]),m=","const p={...pose(t,P[a])},m=")
open(f,'w').write(s)
