// node shoot.cjs <dist dir> <entry> <theme> <group 0-3> [out]  : ten demos of the 40 in a page of another project; picture + sizes + errors
const L=require('../../../tools/lib.cjs'),fs=require('fs')
const G=[
 'glass-button-clear glass-button-tinted glass-action-button-basic glass-button-group-basic glass-split-button-basic glass-toggle-group-basic checkbox switch radio-group range-slider'.split(' '),
 'glass-input-basic glass-input-group-basic glass-number-input-basic glass-select-basic glass-search-basic glass-tags-input-basic glass-tabs-basic glass-breadcrumb-basic glass-pagination-basic glass-stepper-basic'.split(' '),
 'glass-calendar-basic glass-date-picker-basic glass-choice-card-basic glass-rating-basic glass-color-picker-panel glass-file-upload-basic glass-alert-basic glass-chip-basic progress glass-badge-basic'.split(' '),
 'glass-card-basic glass-table-basic glass-data-table-basic glass-chart-basic glass-stat-basic glass-message-basic glass-prompt-input-basic glass-typography-article glass-code-block-basic glass-tab-bar-basic'.split(' ')]
module.exports=G
if(require.main===module)(async()=>{
 const [,,dist,entry,theme,g,tag='',extra='']=process.argv, s=await L.serve(dist), b=await L.launch()
 for(const n of g.split(',')){
  const c=await b.newContext({viewport:{width:1100,height:2100},colorScheme:theme}), p=await c.newPage(); const errs=[]
  p.on('pageerror',e=>errs.push('PAGE '+e.message.slice(0,300))); p.on('console',m=>/error|warning/.test(m.type())&&!/GL Driver|GPU stall|swiftshader/i.test(m.text())&&errs.push(m.type()+' '+m.text().slice(0,300)))
  const t0=Date.now(); await p.goto(`${s.url}${entry}.html?theme=${theme}&d=${G[n].join(',')}${extra}`); await p.waitForSelector('[data-stage]',{timeout:100000,state:'attached'}); await p.waitForTimeout(3000);for(let i=0;i<14;i++){await p.waitForTimeout(1000);if(await p.evaluate(()=>[...document.querySelectorAll('[data-glass-host]')].every(h=>h.hasAttribute('data-glass-ready')||!h.offsetWidth)))break};await p.waitForTimeout(800)
  const r=await p.evaluate(()=>[...document.querySelectorAll('[data-stage]')].map(x=>({id:x.dataset.stage,h:Math.round(x.getBoundingClientRect().height),hosts:x.querySelectorAll('[data-glass-host]').length,ready:x.querySelectorAll('[data-glass-ready]').length,canvas:x.querySelectorAll('canvas').length,over:x.scrollWidth-x.clientWidth})))
  const f=`${__dirname}/${tag||entry}-${theme}-${n}.png`; await p.screenshot({path:f,fullPage:true}); fs.writeFileSync(f.replace('png','json'),JSON.stringify({r,errs}))
  console.log(entry,theme,n,Date.now()-t0,'ms',r.map(x=>`${x.id.replace(/glass-|-basic/g,'')}:${x.h}/${x.ready}of${x.hosts}${x.over>0?' OVER'+x.over:''}`).join(' ')); if(errs.length)console.log([...new Set(errs)].slice(0,6).join('\n'))
  await c.close()
 }
 await b.close(); s.close()
})()
