const fs=require('fs'),P=__dirname
module.exports=async({open})=>{ const t0=Date.now(),ids=process.env.IDS.split(',').map(s=>s.trim()),th=process.env.TH||'dark',n=process.env.N
 const p=await open(ids.join(','),{theme:th,width:1320,height:+process.env.H||3300,deviceScaleFactor:2}); console.log('open',Date.now()-t0)
 await p.addStyleTag({content:'main{max-width:none!important;display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:start}'}); await p.addScriptTag({path:P+'/audit.js'}); await p.waitForTimeout(2500)
 const a=await p.evaluate(()=>({sw:document.documentElement.scrollWidth-innerWidth,st:[...document.querySelectorAll('[data-stage]')].map(s=>[s.dataset.stage,Math.round(s.getBoundingClientRect().y),Math.round(s.offsetHeight)]),c:window.__audit()})); console.log('audit',Date.now()-t0)
 fs.writeFileSync(`${P}/rest/${th}-${n}.json`,JSON.stringify(a))
 const c=await p.context().newCDPSession(p); const s=await c.send('Page.captureScreenshot',{format:'png',optimizeForSpeed:true,captureBeyondViewport:false,clip:{x:0,y:0,width:1320,height:+process.env.H||3300,scale:1}}); fs.writeFileSync(`${P}/rest/${th}-${n}.png`,Buffer.from(s.data,'base64')); console.log('shot',Date.now()-t0)
}
