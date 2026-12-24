process.env.BARS='1'
module.exports = async ({ open, ok }) => {
  const shots=[['progress'],['glass-progress-circle-basic'],['glass-alert-tones'],['glass-banner-basic'],['glass-empty-state-kinds'],['glass-skeleton-basic'],['glass-spinner-sizes'],['glass-top-loading-bar-basic'],['glass-toast-types',1],['glass-dialog-basic',1],['glass-tooltip-basic','h'],['glass-popconfirm-basic',1]]
  for (const [d,act] of shots) { const p=await open(d,{theme:'dark',phone:process.env.PHONE==='1',width:760,height:600}); p.setDefaultTimeout(9000); try { const t=p.locator('[data-stage] button').first(); if(act===1) await t.click(); if(act==='h') await t.hover(); await p.waitForTimeout(act?2200:900) } catch(e){console.log(d,e.message.slice(0,60))}
    const over=await p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth); if(over>0) console.log('WIDE',d,over); await p.screenshot({path:__dirname+`/h-${process.env.PHONE==='1'?'p':'d'}-${d}.png`}); await p.context().close() }
}
