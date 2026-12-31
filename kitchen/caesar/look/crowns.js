// node crowns.js out.png scale : the same Caesar with four crowns
const {chromium}=require('playwright'),{caesar,wreath}=require('./caesar3.js');
const C=[['A  REAL ROMAN CROWN',{n:8,l:100,w:28,sp:30}],['B  BIG AND HEAVY',{n:7,l:132,w:40,sp:34,dy:-4}],['C  WITH A RED STONE',{n:9,l:92,w:25,sp:24,gem:1}],['D  TOO BIG, SLIPS DOWN',{n:7,l:132,w:38,sp:32,rot:13,dy:4}]];
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1800,height:680},deviceScaleFactor:+process.argv[3]||1});
await p.setContent('<body style="margin:0;background:#fff">'+C.map(([n,w],i)=>`<div style="position:absolute;left:${i*450}px;top:0;width:450px;text-align:center"><svg width="450" height="610" viewBox="90 110 780 1057">${caesar({crown:()=>wreath(w)})}</svg><div style="font:800 25px 'DejaVu Sans',sans-serif;color:#14100d">${n}</div></div>`).join(''));
await p.screenshot({path:process.argv[2]});await b.close()})();
