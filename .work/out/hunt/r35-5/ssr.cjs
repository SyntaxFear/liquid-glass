const lib=require('/home/user/liquid-glass/.work/tools/scenes.cjs')
lib.run('main',['parts','ssr'],async({open,ok,browser,html,settle})=>{
  let p=await open('ssr/Flow',{nogl:true}); const css=await p.evaluate(()=>[...document.styleSheets].flatMap(s=>[...s.cssRules]).map(r=>r.cssText).join('')); await p.done()
  const read=()=>{const it=document.querySelector('#it'),b=it.getBoundingClientRect(); const words=[]; const w=document.createTreeWalker(it,4); while(w.nextNode()){const n=w.currentNode,e=n.parentElement; if(!n.data.trim()||e.closest('style,script'))continue; const q=document.createRange();q.selectNodeContents(n);const r=q.getBoundingClientRect(); const seen=r.width>1&&r.height>1&&e.checkVisibility({opacityProperty:true,visibilityProperty:true})&&!e.closest('.sr-only'); if(seen)words.push(n.data.trim()+'@'+Math.round(r.x)+','+Math.round(r.y))} return {h:Math.round(b.height),w:words,page:document.documentElement.scrollWidth-innerWidth}}
  const only=(process.env.ONLY||'').split(',').filter(Boolean)
  for(const k of Object.keys(html).filter(k=>k.startsWith('ssr/')&&(!only.length||only.includes(k.slice(4))))) for (const width of [390,1000]) {
    const c=await browser.newContext({viewport:{width,height:700},javaScriptEnabled:false}); 
    const c2=await browser.newContext({viewport:{width,height:700}}),q=await c2.newPage(); await q.setContent(`<!doctype html><html lang=en><body class="bg-stage"><style>${css}</style><div id=root>${html[k]}</div>`); await q.waitForTimeout(400); const a=await q.evaluate(read); await q.screenshot({path:__dirname+`/ssr-${k.slice(4)}-${width}.png`}); await c.close(); await c2.close()
    p=await open(k,{nogl:true,width,height:700,ssr:true,wait:1500}); const b=await p.evaluate(read); const errs=await p.evaluate(()=>window.errs); await p.done()
    const lost=a.w.filter(x=>!b.w.includes(x)), come=b.w.filter(x=>!a.w.includes(x))
    console.log(k.slice(4).padEnd(11),width,`h ${a.h} -> ${b.h}`,a.h!==b.h?'JUMP':'',errs.length?'ERR '+errs[0]:'',a.page>0?'PAGE+'+a.page:'','| only before:',lost.slice(0,5).join(' ; '),'| only after:',come.slice(0,6).join(' ; '))
  }
},{ssr:true})
