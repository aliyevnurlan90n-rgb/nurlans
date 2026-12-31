// ================= natural faces (user: "faces are not natural"): two dots, thin brows, one small mouth line. big eyes only for real surprise =================
const br11=(x1,y1,x2,y2,w=4.6,b=-5)=>ink(`M${x1},${y1} Q${(x1+x2)/2},${(y1+y2)/2+b} ${x2},${y2}`,w,K,{taper:1});
const mth11=(f,X,Y,m)=>{const up=['smile','smug','laugh','beam','bliss'].includes(f),dn=['angry','rage','grit','fist','sad','worry','dread'].includes(f),W=[0,9,13,17][m],H=[0,6,10,15][m],x=X+4,y=Y+35;
 sh(up?`M${x-W},${y-3} Q${x},${y+2} ${x+W},${y-4} C${x+W},${y+H} ${x+W*.4},${y+H*1.3} ${x},${y+H*1.25} C${x-W*.5},${y+H*1.2} ${x-W},${y+H*.7} ${x-W},${y-3}Z`:dn?`M${x-W},${y+H*.8} C${x-W},${y-H*.4} ${x-W*.4},${y-H*.6} ${x},${y-H*.6} C${x+W*.5},${y-H*.6} ${x+W},${y-H*.3} ${x+W},${y+H*.7} Q${x},${y+H*1.1} ${x-W},${y+H*.8}Z`:el(x,y+H*.25,W*.8,H*.85+1),'#4d0d17',{e:0,w:2.8,in:()=>{if(m>1){c.fillStyle='#c9505f';c.fill(E(x+1,y+H*(up?1.1:.85),W*.6,H*.4))}}})};
const face11=(f,X,Y,m)=>{const s=LOOK*.25;f=f||'';
 if(f==='shut'||f==='bliss'){for(const q of[-1,1])ink(`M${X+q*25-11},${Y} Q${X+q*25},${Y+6} ${X+q*25+11},${Y}`,3.4,K,{taper:1})}
 else if(f==='laugh'||f==='beam'){for(const q of[-1,1])ink(`M${X+q*25-11},${Y+4} Q${X+q*25},${Y-11} ${X+q*25+11},${Y+3}`,3.8,K,{taper:1})}
 else if(f==='gog'||f==='shock'||f==='dread'){for(const q of[-1,1]){const x=X+q*22;if(BL){dot(x,Y);continue}sh(el(x,Y-3,17,18.5),'#fffefb',{e:3,b:2,s:'rgba(120,90,80,.3)',w:2.6});c.fillStyle='#0c0908';c.fill(E(x+2+s,Y-2,4.6,5))}}
 else{const d=f==='side'?8:0;dot(X-25+d,Y+1);dot(X+24+d,Y)}
 if(f==='angry'||f==='rage'||f==='grit'||f==='fist'){const k=f==='rage'?6:0;br11(X-46,Y-27-k,X-9,Y-13,6,0);br11(X+44,Y-28-k,X+9,Y-13,6,0)}
 else if(f==='worry'||f==='sad'||f==='sweat'||f==='dread'){const u=f==='dread'?-16:0;br11(X-42,Y-15+u,X-13,Y-27+u,4.2,-3);br11(X+41,Y-16+u,X+12,Y-28+u,4.2,-3)}
 else if(f==='huh'){br11(X-41,Y-17,X-12,Y-16,4.4,-3);br11(X+10,Y-29,X+40,Y-28,4.4,-9)}
 else if(f==='flat'||f==='lid'||f==='side'||f==='pout'){br11(X-39,Y-15,X-12,Y-14,4.4,-1);br11(X+11,Y-15,X+38,Y-16,4.4,-1)}
 else if(f==='smug'){br11(X-40,Y-18,X-12,Y-14,4.4,-3);br11(X+10,Y-24,X+39,Y-27,4.4,-7)}
 else if(BROW||f==='smile')if(f!=='shut'&&f!=='laugh'&&f!=='beam'&&f!=='gog'&&f!=='shock'){br11(X-39,Y-24,X-13,Y-26,3.6,-5);br11(X+11,Y-26,X+37,Y-24,3.6,-5)}
 if(f==='sweat')drop9(X,Y);
 if(m)return mth11(f,X,Y,m);
 const y=Y+34;if(['smile','beam','laugh','bliss'].includes(f))ink(`M${X-13},${y-3} Q${X+4},${y+9} ${X+21},${y-4}`,3.4,K,{taper:1});else if(f==='smug')ink(`M${X-9},${y+1} Q${X+10},${y+5} ${X+22},${y-6}`,3.4,K,{taper:1});
 else if(['angry','rage','grit','sad','worry','fist','sweat','dread'].includes(f))ink(`M${X-12},${y+5} Q${X+4},${y-5} ${X+19},${y+4}`,3.4,K,{taper:1});
 else if(f==='shock'||f==='gog')ink(`M${X-5},${y+1} L${X+13},${y}`,3.4,K,{taper:1});else ink(`M${X-10},${y+1} L${X+16},${y-1}`,3.2,K,{taper:1})};
face=(f,X,Y)=>face11(f,X+LOOK,Y,MTH);
// ---------- natural mountains with snow: one long ridge, light side and dark side ----------
