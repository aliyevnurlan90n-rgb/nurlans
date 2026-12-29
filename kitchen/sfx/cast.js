// lists who is on screen: every group of identical people, and every distinct character; run in a part folder
const{chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch();const N=4,D=JSON.parse(fs.readFileSync('tl.json')).dur;const R=(await Promise.all([...Array(N).keys()].map(async i=>{const p=await b.newPage();await p.goto('file://'+process.cwd()+'/f.html');await p.evaluate(()=>document.fonts.load('700 50px Talk'));return p.evaluate(([a,e])=>{const G={},C={};const a0=act;let L=[];act=function(k,x,y,o){L.push([k,Math.round(x),Math.round(y),o]);};
 const mv=['f','lk','brow','k','l','ht','hy','rot','sq','blink','z','ns','still','mid','jp','g','who','p','hip','up','point','hold','thumb','wave','let','bag','noarm','gun','fire'];
 const X=document.createElement('canvas');X.width=X.height=8;const main0=c;
 for(let t=a;t<e;t+=.2){L=[];let s=S.find(s=>t>=s[0]&&t<s[1]);if(!s)continue;c=X.getContext('2d');TT=t;try{s[2](t)}catch(E){}
  const m={};for(const[k,x,y,o]of L){const q={};for(const z in o)if(!mv.includes(z)&&o[z]!==undefined)q[z]=o[z];const id=k+JSON.stringify(q);(m[id]=m[id]||[]).push(o.k||1);(C[id]=C[id]||[]).push(+t.toFixed(1))}
  for(const id in m)if(m[id].length>1){const g=G[id+'@'+s[0].toFixed(2)]=G[id+'@'+s[0].toFixed(2)]||{n:0,k:0,t0:t,t1:t};g.n=Math.max(g.n,m[id].length);g.k=Math.max(g.k,...m[id]);g.t1=t}}
 return[G,C]},[D*i/N,D*(i+1)/N])})));await b.close();
const G=Object.assign({},...R.map(r=>r[0])),C={};R.forEach(r=>{for(const i in r[1])(C[i]=C[i]||[]).push(...r[1][i])});
console.log('== groups of identical people');Object.entries(G).sort((a,b)=>a[1].t0-b[1].t0).forEach(([i,g])=>console.log(g.t0.toFixed(1)+'-'+g.t1.toFixed(1),'x'+g.n,'k'+g.k.toFixed(2),i.split('@')[0]));
console.log('== characters');Object.entries(C).sort().forEach(([i,t])=>console.log(t.length,'first',t[0],i))})()
