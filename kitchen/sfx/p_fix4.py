def go(f,L):
    s=open(f).read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:80]);s=s.replace(a,b)
    open(f,'w').write(s)
go('rest/s14.js',[("TXT(CTY[i][3],0,68,104,","TXT(CTY[i][3],0,66,90,"),("const fallM=(t,TT0,y17=17)=>{","const fallM=(t,TT0,y17=17,only=0)=>{"),
 ("CTY.forEach(([n,lo,la,,sd],i)=>{const a=TT0[i];if(a===undefined)return;","CTY.forEach(([n,lo,la,,sd],i)=>{const a=TT0[i];if(a===undefined||i<only)return;"),
 ("const Q=[0,0,0,0,M.k2+.45],","const Q=[0,0,0,0,M.k2+.45,1e9],"),("fallM(t,Q,12.2);","fallM(t,Q,12.2,4);"),
 ("TXT(n,x+(sd>0?18:-18)+(sd>0?1:-1)*n.length*7.6,y+8,25,","TXT(n,x+(sd>0?18:-18)*(only&&sd>0?4.4:1)+(sd>0?1:-1)*n.length*7.6,y+8+(only&&sd<0?14:0),only?17:25,"),
 ("TT0.forEach((a,k)=>{if(a!==undefined&&t>a)i=k})","TT0.forEach((a,k)=>{if(a!==undefined&&t>a)i=k})"),
 ("at(960,[260,300,240][Math.floor(d/1.05)%3],1,","at(k===1?1530:960,[260,300,240][Math.floor(d/1.05)%3],1,")])
go('rest/s15.js',[("sw:o.sw||0,ns:1,open:1,farm:NOF,outside:()=>cityD(t),behind","sw:o.sw||0,open:1,farm:NOF,outside:()=>cityD(t),behind"),("o.bx||760","o.bx||785"),("speak(t,['l15'],1000,110,[900,190],[790,330]","speak(t,['l15'],1130,170,[1030,240],[860,360]"),("cam(mix(1.5,1.03,u),mix(640,960,u),mix(640,560,u)","cam(mix(1.5,1.08,u),mix(640,900,u),mix(640,575,u)")])
