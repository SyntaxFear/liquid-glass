const fs=require('fs'),P=__dirname, A=require('./acts.cjs')
module.exports=async({open})=>{ const t0=Date.now(); for(const g of process.env.G.split(',')){ const {ids,acts,o={}}=A[g]; let p; try{
  p=await open(ids.join(','),{theme:process.env.TH||'dark',width:760,height:640,deviceScaleFactor:1,...o}); p.setDefaultTimeout(7000); await p.addScriptTag({path:P+'/motion.js'}); await p.waitForTimeout(600); const cd=await p.context().newCDPSession(p); await cd.send('Animation.enable'); await cd.send('Animation.setPlaybackRate',{playbackRate:+process.env.RATE||0.15})
  for(const [name,fn,ms=1300] of acts){ if(Date.now()-t0>88000){console.log('TIME',g,name);break} try{ await p.evaluate(()=>__rec()); await fn(p); await p.waitForTimeout(ms*2.5); const {n,log}=await p.evaluate(()=>__stop())
    const by={}; for(const e of log){ const k=e.who; (by[k]??={c:0,none:0,max:0,at:null}).c++; if(!e.d) by[k].none++; else { const m=Math.max(...e.d.map(Math.abs)); if(m>by[k].max){by[k].max=m;by[k].at=`t${e.t} h${e.h} d${e.d} op${e.op} rd${e.rd}`} } }
    console.log(`## ${g}/${name} frames ${n}`); for(const[k,v]of Object.entries(by)) console.log(`   ${v.max>2||v.none?'!!':'  '} ${k} | moved ${v.c} noglass ${v.none} max ${v.max} ${v.max>2?v.at:''}`)
    fs.writeFileSync(`${P}/log-${g}-${name}.json`,JSON.stringify(log))
    await p.evaluate(()=>{window.__was=__grab();window.dispatchEvent(new Event('resize'))}); await p.waitForTimeout(900); const df=await p.evaluate(()=>__diff()); if(df.length) console.log('   ~~ after a redraw:',df.join(' | '));
    const c=cd; const s=await c.send('Page.captureScreenshot',{format:'png',optimizeForSpeed:true,captureBeyondViewport:false,clip:{x:0,y:0,width:760,height:p.viewportSize().height,scale:1}}); fs.writeFileSync(`${P}/act-${g}-${name}${process.env.TH==='light'?'-light':''}.png`,Buffer.from(s.data,'base64'))
   }catch(e){console.log('ERR',g,name,e.message.split('\n')[0].slice(0,200))} }
  }catch(e){console.log('ERR open',g,e.message.slice(0,200))} await p?.context().close() } }
