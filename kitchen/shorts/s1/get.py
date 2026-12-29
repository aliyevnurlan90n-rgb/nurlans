import json,glob
best=None
for f in glob.glob('/root/.claude/projects/*/801924d1-5c9f-59c3-83f5-65af31a3a788.jsonl'):
    for l in open(f):
        if "NEW={'oq'" in l and '"tool_use"' in l:
            for b in json.loads(l).get('message',{}).get('content',[]):
                if isinstance(b,dict) and b.get('type')=='tool_use' and "NEW={'oq'" in b['input'].get('command','') and 'go.sh' in b['input']['command'] and 'get.py' not in b['input']['command']:best=b['input']['command']
c=best;i=c.index("python3 - <<'E'\n")+16;p=c[i:c.index("\nE\n",i)]
k=p.index("s=open('mix.py').read();i=");head="def r(a,b,n=1):\n    global s;assert s.count(a)==n,(s.count(a),a[:80]);s=s.replace(a,b)\n"
p=head+p[k:].replace("s.index(\"s('g_oceane-1'\")","s.index(\"s('g_ocean_wave-1'\")")
open('patch.py','w').write(p)
