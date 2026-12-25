const fs=require('fs'),P=__dirname
module.exports=async({open})=>{ const ids=process.env.IDS.split(' '),th=process.env.TH||'dark',log=[]
 const one=async d=>{ try{ const p=await open(d,{theme:th,width:760,height:900,deviceScaleFactor:2}); p.setDefaultTimeout(20000); await p.addScriptTag({path:P+'/audit.js'}); await p.waitForTimeout(500)
  const a=await p.evaluate(()=>({sw:document.documentElement.scrollWidth-innerWidth,c:window.__audit()}))
  await p.locator('main > section').first().screenshot({path:`${P}/rest/${th}-${d}.png`,animations:'allow'})
  fs.writeFileSync(`${P}/rest/${th}-${d}.json`,JSON.stringify(a)); await p.context().close() }catch(e){console.log('ERR',d,e.message.slice(0,150))} }
 const q=[...ids]; await Promise.all([0,1,2].map(async()=>{while(q.length) await one(q.shift())})) }
