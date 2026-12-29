p='life.js';s=open(p).read()
if 'MTH' not in s:
    s=s.replace("const face0=face;","""const face0=face;
// ---------- mouths that follow the recorded line (MO comes from sfx/mouth.py) ----------
let MTH=0,FCE=0;const ink0=ink,sh0=sh,My=d=>{const m=/^M\\s*-?[\\d.e-]+\\s*[, ]\\s*(-?[\\d.e-]+)/.exec(d);return m?+m[1]:-1e9};
ink=function(d,...a){if(FCE&&My(d)>FCE+16)return;return ink0(d,...a)};sh=function(d,...a){if(FCE&&My(d)>FCE+16)return;return sh0(d,...a)};
const mouthO=(f,X,Y,m)=>{const x=X+4,y=Y+34,D='#5d0f1b',T='#d9596b',up=['smile','smug','laugh'].includes(f),dn=['sad','worry','angry','grit','flat'].includes(f),W=[0,11,17,23][m]*(f==='shock'||f==='gog'?.85:1),H=[0,5,13,20][m]*(f==='flat'||f==='sad'?.72:f==='shock'?1.35:1);
 const d=up?`M${x-W},${y-4} C${x-W*.4},${y-1} ${x+W*.5},${y-2} ${x+W},${y-6} C${x+W*.95},${y+H*.9} ${x+W*.4},${y+H*1.25} ${x},${y+H*1.2} C${x-W*.6},${y+H*1.15} ${x-W},${y+H*.6} ${x-W},${y-4}Z`:dn?`M${x-W},${y+H*.75} C${x-W*1.05},${y-H*.5} ${x-W*.4},${y-H*.75} ${x},${y-H*.75} C${x+W*.5},${y-H*.75} ${x+W},${y-H*.4} ${x+W},${y+H*.65} C${x+W*.4},${y+H*.95} ${x-W*.4},${y+H} ${x-W},${y+H*.75}Z`:el(x,y+H*.3,W*.8,H*.95+2);
 sh0(d,D,{e:0,w:2.8,in:()=>{if(m>1){c.fillStyle='#fffaf2';c.fillRect(x-40,y-(up?8:H+2),80,(up?6:4)+H*.32);c.fillStyle=T;c.fill(E(x+1,y+H*(up?1.12:.8),W*.62,H*.42))}}})};
const talkF=(f,X,Y,go)=>{if(!MTH)return go();FCE=f==='smug'?Y-9:Y;try{go()}finally{FCE=0}mouthO(f||'',X,Y,MTH)};""")
    s=s.replace("face=function(f,X,Y){if(XF[f]){XF[f](X+LOOK,Y);return}face0(f,X,Y);","face=function(f,X,Y){talkF(f,X+LOOK,Y,()=>face1(f,X,Y))};const face1=function(f,X,Y){if(XF[f]){XF[f](X+LOOK,Y);return}face0(f,X,Y);")
    s=s.replace("let TKF=null,","""// who is speaking this moment, and is it this person?
const KD={F:'farmer',G:'general',C:'china',A:'china',Q:'quyen',O:'quyen'},SGK=['hair','col','sk','top','br','bald','curl','mus','mao','tie','card','w'];
const mlev=(kind,k,o,tk,who)=>{if(!window.MO)return 0;for(const l of TL.L){if(l.s==='N'||TT<l.a||TT>=l.b)continue;let ok=0;if(who!==undefined)ok=who===l.s;else if(typeof WHO!=='undefined'){if(k>.8||(l.s==='LJ'||l.s==='AS')&&k>.7)for(const q of[l.s,l.s+'P',l.s+'8',l.s+'1',l.s+'T']){const w=WHO[q];if(w&&w[0]===kind&&(kind!=='general'||1)&&SGK.every(z=>w[1][z]===undefined||w[1][z]===o[z])&&!(l.s==='MR'&&o.br&&!w[1].br&&k<1.2)){ok=1;break}}}
 else if(KD[l.s])ok=KD[l.s]===kind&&k>.8&&!o.sol&&(l.s==='O'?!!o.off:!o.off);else ok=!!(tk&&tk[1]===l.id);if(ok){const e=MO[l.id];return e?+(e[Math.floor((TT-l.a)*12)]||0):0}}return 0};
let TKF=null,""")
    s=s.replace("jp,g:gs,...r}=a;","jp,g:gs,who,...r}=a;")
    s=s.replace("const hid=bk0+","const mv=k>.4||kind==='man'?mlev(kind,k,o,tk,who):0,hid=bk0+").replace("(B?'b':'')+'h'","(B?'b':'')+'m'+mv+'h'")
    s=s.replace("BROW=B&&p==='h'?1:0;","BROW=B&&p==='h'?1:0;MTH=p==='h'?mv:0;").replace("BL=0;BROW=0;ARMS=0})}","BL=0;BROW=0;ARMS=0;MTH=0})}")
    open(p,'w').write(s)
for d in('open','part2','rest'):
    open(f'../{d}/life.js','w').write(s)
import re
for d in('open','part2'):
    f=f'../{d}/f.html';h=open(f).read()
    if 'mo.js' not in h:open(f,'w').write(h.replace('<script src=tl.js></script>','<script src=tl.js></script><script src=mo.js></script>'))
f='../rest/mkf.sh';h=open(f).read()
if 'mo.js' not in h:open(f,'w').write(h.replace('<script src=tl.js></script>','<script src=tl.js></script><script src=mo.js></script>'))
