const S=__dirname+'/'
module.exports=async({open,browser})=>{const L=require('../../tools/lib.cjs'),pics=[]
 for(const theme of ['light','dark'])for(const d of ['glass-timeline-row','glass-timeline-basic','glass-description-list-edit','glass-data-table-server']){const p=await open(d,{theme,width:760,height:520,deviceScaleFactor:2});await p.waitForTimeout(d.includes('time')?2500:300)
  if(d.includes('time'))console.log(d,theme,await p.evaluate(()=>[...document.querySelectorAll('[data-glass-timeline-marker]>span')].map(e=>getComputedStyle(e).backgroundColor+' '+(e.className.match(/bg-neutral-\d+/g)||[]).join()).join(' ; ')))
  if(d.includes('server')){await p.waitForTimeout(1200);await p.evaluate(()=>document.querySelectorAll('thead button')[1].click());await p.waitForTimeout(400)}
  if(d.includes('edit')){await p.keyboard.press('Tab')}
  const f=S+`q-${d}-${theme}.png`;await p.screenshot({path:f});pics.push([d+theme,f]);await p.context().close()}
 await L.montage(browser,S+'Q.png',2,1000,pics)}
