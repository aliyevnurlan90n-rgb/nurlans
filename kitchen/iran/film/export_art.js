// saves the old Iran places as plain pictures (2880x1620) and Trump's head as a sheet of faces
const{chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']}),p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message.slice(0,200)));await p.goto('file://'+__dirname+'/p.html?p=20');await p.evaluate(()=>document.fonts.load('700 50px Talk'));const O=process.env.OUT;
const keys=await p.evaluate(()=>{const k=Object.keys(PL);return k});console.log(keys.join(' '));
const ex={offi:'offi20(0)',pal:'pal9(0)',ap:'ap9(0)',teh:'teh9(0)',bed:'bed9(0)',gard:'gard20(0)',vill:'vill20(0)',maj:'maj20(0)',cell:'cell20(0)',ops:'ops9(0)'};for(const k of keys)ex['pl_'+k]=`pl('${k}',0)`;
for(const k in ex)try{const d=await p.evaluate(s=>{cv.width=2880;cv.height=1620;main.setTransform(1.5,0,0,1.5,0,0);c=main;c.globalAlpha=1;c.globalCompositeOperation='source-over';eval(s);return cv.toDataURL('image/jpeg',.93)},ex[k]);fs.writeFileSync(`${O}/${k}.jpg`,Buffer.from(d.split(',')[1],'base64'))}catch(e){console.log(k,e.message.slice(0,160))}
await b.close()})()
