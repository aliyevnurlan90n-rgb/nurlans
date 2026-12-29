s=open('film.js').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
r("u=ease(lin(t,.3,2.5)),f=ease(lin(t,.5,2.7)),z=mix(1.34,1.52,f)","u=ease(lin(t,-.25,2.4)),f=ease(lin(t,.6,2.8)),z=mix(1.25,1.5,f)");r("my=-70","my=70");r("mix(1075,mix(880,VX","mix(1040,mix(890,VX")
r("if(q>.0){const[X,Y]=P(q);","{const[X,Y]=q>0?P(q):[x0+14+i*30,y0+6];")
r("mix(700,900,u),mix(430,600,u)","mix(860,900,u),mix(690,600,u)");r("const b=back(cl((d-.12)/.24));","const b=Math.max(.6,back(cl((d+.04)/.26)));")
open('film.js','w').write(s)
