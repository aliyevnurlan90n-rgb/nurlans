// node render.js <outdir> <scale> <frames: "a-b" or "a,b,c">
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');(async()=>{const[,,dir,k,fr]=process.argv;fs.mkdirSync(dir,{recursive:true});
const L=fr.includes('-')?(([a,b])=>Array.from({length:b-a+1},(_,i)=>a+i))(fr.split('-').map(Number)):fr.split(',').map(Number);
const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage();p.on('console',m=>/error|warn/i.test(m.type())&&!/GPU stall|swiftshader/i.test(m.text())&&console.log(m.text().slice(0,600)));p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+path.resolve(__dirname,'out/index.html')+'?clean=1&k='+k);await p.waitForFunction('window.ready',null,{timeout:60000});
for(const i of L){const f=path.join(dir,`f${String(i).padStart(4,'0')}.jpg`);if(fs.existsSync(f))continue;const s=Date.now();const d=await p.evaluate(i=>window.frame(i),i);fs.writeFileSync(f+'.tmp',Buffer.from(d.split(',')[1],'base64'));fs.renameSync(f+'.tmp',f);if(L.length<20)console.log(i,Date.now()-s,'ms')}await b.close()})()
