// switch the theme while the page stands
const fs=require('fs'),P=__dirname
module.exports=async({open})=>{ const ids=process.env.IDS.split(','),to=process.env.TO||'light',n=process.env.N
 const p=await open(ids.join(','),{theme:to==='light'?'dark':'light',width:1320,height:3300,deviceScaleFactor:2})
 await p.addStyleTag({content:'main{max-width:none!important;display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:start}'}); await p.waitForTimeout(2500)
 await p.emulateMedia({colorScheme:to}); await p.evaluate(t=>{document.documentElement.dataset.theme=t},to); await p.waitForTimeout(2500); await p.addScriptTag({path:P+'/audit.js'}); fs.writeFileSync(`${P}/rest/switch-${to}-${n}.json`,JSON.stringify({sw:0,st:[],c:await p.evaluate(()=>__audit())}))
 const c=await p.context().newCDPSession(p); const s=await c.send('Page.captureScreenshot',{format:'png',optimizeForSpeed:true,captureBeyondViewport:false,clip:{x:0,y:0,width:1320,height:+process.env.H||3300,scale:2}}); fs.writeFileSync(`${P}/rest/switch-${to}-${n}.png`,Buffer.from(s.data,'base64')) }
