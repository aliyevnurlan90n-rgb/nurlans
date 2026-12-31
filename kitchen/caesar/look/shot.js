// node shot.js out.png [scale] : one picture of the character on a plain page
const {chromium}=require('playwright'),{caesar}=require('./caesar.js');
(async()=>{const s=+process.argv[3]||1,b=await chromium.launch(),p=await b.newPage({viewport:{width:900,height:1020},deviceScaleFactor:s});
await p.setContent(`<body style="margin:0;background:#fff"><svg width="900" height="1020" viewBox="20 130 900 1020">${caesar()}</svg>`);await p.screenshot({path:process.argv[2]});await b.close()})();
