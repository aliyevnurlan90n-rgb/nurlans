// ================= calm maps: one land, no modern borders; an empire is one solid shape =================
const USSR9=['Russia','Kazakhstan','Turkmenistan','Uzbekistan','Ukraine','Belarus','Azerbaijan','Georgia','Armenia','Kyrgyzstan','Tajikistan','Lithuania','Latvia','Estonia','Moldova'];
const RAJ9=['India','Pakistan','Bangladesh','Myanmar','Sri Lanka','Siachen Glacier'],BIRQ9=['Iraq','Kuwait','Jordan','Israel','Palestine','United Arab Emirates','Qatar','Bahrain','Oman','Cyprus','N. Cyprus'];
const raise9=(ps,q)=>{c.lineJoin='round';const all=(f)=>ps.forEach(f);c.save();c.translate(7,13);blur(9,()=>{c.fillStyle='rgba(8,8,24,.55)';all(p=>c.fill(p))});c.restore();c.strokeStyle='rgba(20,14,10,.95)';c.lineWidth=15;all(p=>c.stroke(p));c.strokeStyle='#fffdf4';c.lineWidth=8;all(p=>c.stroke(p));
 c.fillStyle=q;c.strokeStyle=q;c.lineWidth=1.6;all(p=>{c.fill(p);c.stroke(p)});const L=new Path2D();all(p=>L.addPath(p));c.save();c.clip(L);const g=c.createLinearGradient(0,0,0,1080);g.addColorStop(0,'rgba(255,255,255,.20)');g.addColorStop(1,'rgba(40,10,0,.18)');c.fillStyle=g;c.fillRect(0,0,1920,1080);seed=41;for(let i=0;i<120;i++){c.fillStyle=i%2?'rgba(255,255,255,.05)':'rgba(40,20,0,.05)';c.fill(E(rr(0,1920),rr(0,1080),rr(20,70),rr(6,18),rr(-.4,.4)))}c.restore()};
const uni9=(m,ns,q,id)=>put(lay('un9'+m.k+id+q,1920,1080,0,0,1.6,()=>raise9(ns.filter(n=>GW[n]).map(n=>cty9(m,n)),q)));
const calm9=(ps,Y)=>{ // sea, coast, soft land. Y = y of a latitude
 full('#17306b');soft(1920,1080,()=>{for(let i=0;i<26;i++){c.fillStyle=i%2?'rgba(70,120,210,.20)':'rgba(6,14,50,.30)';c.fill(E(rr(0,1920),rr(0,1080),rr(120,340),rr(24,80)))}},30);
 const L=new Path2D();ps.forEach(p=>L.addPath(p));c.lineJoin='round';soft(1920,1080,()=>{c.lineJoin='round';c.lineWidth=44;c.strokeStyle='rgba(110,190,225,.6)';c.stroke(L)},14);
 c.strokeStyle='rgba(10,12,34,.95)';c.lineWidth=12;ps.forEach(p=>c.stroke(p));const g=c.createLinearGradient(0,Y(62),0,Y(14));[[0,'#9fb083'],[.28,'#93a870'],[.5,'#c3b680'],[.66,'#dcc794'],[1,'#d8bd86']].forEach(([a,b])=>g.addColorStop(a,b));c.fillStyle=g;c.strokeStyle=g;c.lineWidth=2.4;ps.forEach(p=>{c.fill(p);c.stroke(p)});
 c.save();c.clip(L);soft(1920,1080,()=>{for(let i=0;i<60;i++){c.fillStyle=i%2?'rgba(255,246,214,.22)':'rgba(120,96,50,.16)';c.fill(E(rr(0,1920),rr(0,1080),rr(60,190),rr(16,50),rr(-.4,.4)))}},14);c.restore()};
if(typeof GW!=='undefined'){
 map9=(m,dk=0)=>put(lay('mpC'+m.k+dk,1920,1080,0,0,1.6,()=>{calm9(vis9(m).map(n=>cty9(m,n)),m.Y);if(dk){c.fillStyle='rgba(8,12,40,.6)';c.fillRect(0,0,1920,1080)}}));
}
const one9=(m,n,q)=>uni9(m,[n],q,n); // one country, raised
// calm mouths, like the reference: a few clear open / closed shapes, held, never fluttering. Wide open only in a shout.
if(window.MO&&typeof TL!=='undefined'){const xs={};for(const l of TL.L)xs[l.id]=l.x;for(const k in MO){const v=MO[k],big=/[A-Z]{4,}|!$/.test(xs[k]||''),n=3;let o='',p=-1;for(let i=0;i<v.length;i+=n){const g=[...v.slice(i,i+n)].map(Number),m=g.reduce((a,b)=>a+b,0)/g.length;let q=m<.8?0:m<1.7?1:2;if(big&&m>1.5)q=3;if(q===p&&q)q=q===3?2:q===2?1:2;p=q;o+=String(q).repeat(g.length)}if(!big)o=o.slice(0,-1)+'0';MO[k]=o}}
