// ---------- life: small movements for every character, shared by all three parts ----------
let BROW=0;const face0=face;
face=function(f,X,Y){face0(f,X,Y);if(!BROW||!['','smile','flat',undefined].includes(f))return;X+=LOOK;const h=f==='flat'?-40:-34;ink(`M${X-42},${Y+h+6} Q${X-27},${Y+h-8} ${X-12},${Y+h+1}`,3.6,K,{taper:1});ink(`M${X+11},${Y+h} Q${X+25},${Y+h-10} ${X+38},${Y+h+4}`,3.6,K,{taper:1})};
// people drawings are kept only while they are in use
const ACK=new Map();const keep=k=>{ACK.delete(k);ACK.set(k,1);if(ACK.size>230){let n=0;for(const q of ACK.keys()){if(n++>40)break;const L=CA[q];if(L){L.q.width=L.q.height=1;delete CA[q]}ACK.delete(q)}}};
const hsh=s=>{let h=7;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))%9973;return h/9973*6.283};
const HSH={};let CALM=0;
act=function(kind,x,y,a){let{k=1,l,ht=0,hy=0,rot=0,sq=0,blink,z=k>1.6?2.4:k>1?1.7:k>.55?1.1:.7,ns,still,mid,br:_b,...r}=a;const o=_b===undefined?r:{...r,br:_b};
 const{f,lk,brow,...bo}=o,bk0=kind+z+JSON.stringify(bo),h=HSH[bk0]??(HSH[bk0]=hsh(kind+(bo.top||bo.col||bo.sk||'')+(bo.hair||'')+(bo.br||''))),q=h+x*.004,live=k>.4&&!still&&!CALM;
 // eyes: hold, dart, hold
 let L=lk,B=brow;const g=Math.sin(TT*.83+q*3)+.7*Math.sin(TT*1.37+q*5);
 if(live&&!lk&&!o.gl&&['','flat','worry','sad','smile',undefined].includes(f)&&(k>.8||f==='worry')){const w=f==='worry'?.75:1.15;L=g>w?6:g<-w?-6:0}
 if(live&&k>.8&&B===undefined&&['','smile','flat',undefined].includes(f))B=Math.sin(TT*.71+q*7)>.86?1:0;
 const can=k>.6&&!['shock','laugh','shut','bliss'].includes(f)&&!o.gl,T=TT+x*.0137+kind.length*.7,per=f==='worry'?2.1:3.3,m=(T%per+per)%per,bk=can&&!CALM&&(blink||m<.10||(f==='worry'&&m>.24&&m<.33));
 if(live&&k>.5){const n=Math.min(1,.55+.45*k);hy+=0;sq+=.0065*n*Math.sin(TT*2.3+q*4);rot+=.0075*Math.sin(TT*.85+q*6);ht+=(f==='worry'?.012*Math.sin(TT*7+q):0)+.013*Math.sin(TT*1.25+q*8);if(f==='laugh'){hy-=2.5*Math.abs(Math.sin(TT*10+q));}}
 const hid=bk0+'|'+(f||'')+'|'+(L||0)+(B?'b':'')+'h'+(bk?'x':''),bid=bk0+'b';
 const mk=(id,p)=>{keep(id);return lay(id,620,620,300,565,z,()=>{BL=bk&&p==='h'?1:0;BROW=B&&p==='h'?1:0;KIND[kind](0,0,1,{...o,lk:L,p,ns:1,t:0});BL=0;BROW=0})};
 if(!ns){c.fillStyle='rgba(30,30,14,.20)';c.beginPath();c.ellipse(x-(l?-1:1)*30*k,y+2*k,120*k,11*k,0,0,7);c.fill()}
 c.save();c.translate(x,y);c.rotate(rot);c.scale(k*(l?-1:1)*(1+sq*.7),k*(1-sq));put(mk(bid,'b'));if(mid)mid();c.translate(0,-230+hy);c.rotate(ht);c.translate(0,230);put(mk(hid,'h'));c.restore()};
// the camera breathes a little in every shot
let accL;const DRF=t=>{c.fillStyle=window.MG||'#2a241f';c.fillRect(0,0,1920,1080);const z=1.02+.013*Math.sin(t*.5);c.translate(960+5*Math.sin(t*.37),540+3*Math.sin(t*.43));c.scale(z,z);c.translate(-960,-540)};
const pick=t=>S.find(s=>t>=s[0]&&t<s[1])||S.reduce((p,q)=>q[0]<=t&&(!p||q[0]>=p[0])?q:p,null)||S[0];
frame=function(t){const s=pick(t),bl=s[3]&&(s[3]===1||t<s[0]+s[3]);c=main;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';if(bl){accL=accL||document.createElement('canvas');accL.width=W;accL.height=H;for(let i=0;i<5;i++){c=accL.getContext('2d');c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;DRF(t);TT=t;s[2](Math.max(s[0],t-i*.0065));main.globalAlpha=1/(i+1);main.drawImage(accL,0,0)}c=main;c.globalAlpha=1}else{TT=t;DRF(t);s[2](t)}c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;put(VIG())};
