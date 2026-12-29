# take the reusable sky/env/light code from the balloon project, then add the tunnel world
s=open('/home/user/balloon/src/world.js').read()
head=s[:s.index("  // ---- shared materials")].replace(".6,.5,-.5","-.55,.45,.6").replace("export const uT={value:0};","export const uT={value:0};")
head=head.replace("W.P=[0,1,2]","W.P=[0,1,2,3,4,5]")
new=open('src/tunnel.part.js').read()
open('src/world.js','w').write(head+new)
