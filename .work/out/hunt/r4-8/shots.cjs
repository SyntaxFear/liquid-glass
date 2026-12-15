// SPEC env: json file [{name, ids, v, w, cols, theme, phone, nogl, h, rtl}]
const fs=require('fs');const S=JSON.parse(fs.readFileSync(process.env.SPEC,'utf8'))
module.exports=async({open,ok})=>{for(const s of S){const vp=s.pw||((s.w||380)+30)*(s.m?Math.max(...Object.values(s.m).map(x=>x.length)):s.v?.length||1)*(s.cols||1)+60
 const p=await open(`sheet&ids=${(s.ids||[]).join(',')}&w=${s.w||380}&cols=${s.cols||1}&al=${s.al||'items-start'}${s.m?'&m='+encodeURIComponent(JSON.stringify(s.m)):''}&v=${encodeURIComponent(JSON.stringify(s.v||[{}]))}`,{width:vp,height:s.h||1400,theme:s.theme||'dark',nogl:s.nogl,dir:s.rtl?'rtl':'ltr'})
 await p.waitForTimeout(s.wait||900)
 const r=await p.evaluate(()=>[...document.querySelectorAll('[data-xcell]')].map(c=>{const n=c.querySelector('[data-xin]');const e=n.querySelector('[data-error]');const root=[...n.children].find(x=>x.getBoundingClientRect().width>0&&!/STYLE|SCRIPT/.test(x.tagName));const b=root?.getBoundingClientRect(),ib=n.getBoundingClientRect();return{id:c.dataset.xcell,k:c.dataset.k,err:e?.textContent,w:b&&+b.width.toFixed(1),h:b&&+b.height.toFixed(1),cs:root?.className?.toString?.().slice(0,0)}}))
 const g={};for(const x of r)(g[x.id]??=[]).push(x.err?'ERR '+x.err.slice(0,160):`${x.w}x${x.h}`);console.log('#',s.name);for(const k in g)console.log(k.padEnd(18),g[k].join('  |  '))
 await p.screenshot({path:__dirname+`/${s.name}.png`,fullPage:true});await p.close()}}
