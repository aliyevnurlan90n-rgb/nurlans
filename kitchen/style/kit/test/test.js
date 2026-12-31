// checks kit.js: node test.js file.svg out.png
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1280,height:720}});
 p.on('pageerror',e=>{console.log('ERROR',e.message);process.exitCode=1});
 await p.setContent('<body style="margin:0"><canvas id=c width=1280 height=720></canvas>');
 await p.addScriptTag({path:path.join(__dirname,'../kit.js')});
 const r=await p.evaluate(svg=>{const c=document.getElementById('c').getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,1280,720);
  const L=svgPaths(svg);drawPaths(c,L,20,20,.7,'#1a1410');
  const box=(k,t)=>{k.fillStyle='#7a2f36';k.fillRect(snapTo(t,.1,560,1100,6),0,70,90)};
  for(let i=0;i<7;i++){c.save();c.translate(0,i*100+10);const t=(2+i)/30;smear(c,t,box,t>.1&&t<.33);c.restore()}
  const T=performance.now();for(let i=0;i<20;i++)smear(c,.15,()=>{},true);
  return {paths:L.length,before:snapTo(0,.1,0,1),after:snapTo(1,.1,0,1),msPerBlurredFrame:(performance.now()-T)/20}},fs.readFileSync(process.argv[2],'utf8'));
 console.log(JSON.stringify(r));await p.screenshot({path:process.argv[3]});await b.close()})();
