s=open('open/film.js').read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]);s=s.replace(a,b)
R("TXT('3,500 MARINES',0,34,98,","TXT('3,500 MARINES',0,30,84,")
R("nMar(760,190,1.12,","nMar(860,170,1.12,")
R("c.translate(mix(470,300,q),mix(640,430,q))","c.translate(mix(470,250,q),mix(640,560,q))")
R("block(t,760,830,.36,TB1+.04)","block(t,830,850,.38,TB1+.04)")
R("z=mix(1.28,1.5,ease(lin(t,TMP,TA)))+4.0*Math.pow(lin(t,TA-.26,TA),2)","z=mix(1.10,1.17,ease(lin(t,TMP,TA)))+4.2*Math.pow(lin(t,TA-.26,TA),2)")
R("mix(mix(1010,880,u),VX,e),mix(430,VY,e)","mix(mix(1020,990,u),VX,e),mix(440,VY,e)")
R("{k:.22,l:1,z:1.4,ns:1,f:i%2?'smile'","{k:.27,l:1,z:1.4,ns:1,f:i%2?'smile'");R("X+42+i*26+r*12,Y-4+r*22","X+42+i*32+r*14,Y-4+r*26");R("nMar(X+110,Y-116,.34,1)","nMar(X+116,Y-142,.42,1)")
R("speak(t,['f2','f2b'],1360,330,[1110,450],[1020,530],88,.4,620)","t<M.f2b-.12?speak(t,['f2'],1500,300,[1430,350],[1330,430],120,.4,620):speak(t,['f2b'],1360,330,[1110,450],[1020,530],88,.4,620)")
open('open/film.js','w').write(s)
