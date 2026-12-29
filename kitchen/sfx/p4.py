import re
B='/home/user/nurlans/kitchen/'
def ed(f,fn):
    s=open(B+f).read();n=fn(s);assert n!=s,f;open(B+f,'w').write(n)
def lets(names):
    def g(s):
        for n in names:
            assert re.search(r'const '+n+'=',s),n;s=re.sub(r'const '+n+'=','let '+n+'=',s,count=1)
        return s
    return g
ed('open/film.js',lets(['seaBg','landP','world','asia','north','cam','LIFE'] if 'const LIFE=' in open(B+'open/film.js').read() else ['seaBg','landP','world','asia','north','cam']))
for p in('part2','rest'):ed(p+'/base.js',lets(['seaBg','landP','world','asia','north','cam']))
ed('part2/film.js',lets(['eu']));ed('rest/s5.js',lets(['paint','split']))
def b(s):
    s=re.sub(r"c\.lineWidth=4;c\.strokeStyle=K;c\.stroke\((vnp|p|cnp)\)",r"brd(\1)",s)
    s=re.sub(r"c\.lineWidth=1\.8;c\.strokeStyle=K;c\.stroke\(EVN\)","brd(EVN,2)",s)
    s=re.sub(r"c\.fillStyle='(#f0b64a|#ffb52e)';c\.fill\((vnp|EVN)\)",lambda m:f"fac({m[2]},'{m[1]}',{0 if m[2]=='EVN' else 1})",s)
    s=s.replace("c.fillStyle='#8a5a9e';c.fill(cnp)","fac(cnp,'#8a5a9e')")
    return s
for f in('open/film.js','part2/film.js','part2/film_b.js','rest/s14.js'):
    try:ed(f,b)
    except AssertionError as e:print('same',e)
for p in('open','part2','rest'):
    if p!='rest':ed(p+'/f.html',lambda s:s.replace('<script src=buf.js></script>','<script src=buf.js></script><script src=map4.js></script><script src=cam4.js></script>'))
ed('rest/mkf.sh',lambda s:s.replace('tail life buf"','tail life buf map4 cam4"'))
