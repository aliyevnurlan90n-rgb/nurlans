// prints the film timeline for mix.py
const{chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage();await p.goto('file://'+__dirname+'/p.html');console.log(JSON.stringify(await p.evaluate(()=>({AT,WARP,RET,SH,SAY,end:FEND}))));await b.close()})()
