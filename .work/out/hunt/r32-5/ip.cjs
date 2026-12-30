const path=require('path')
module.exports = async ({ open, ok }) => {
  const T=process.env.TAG||''
  const look = (p) => p.evaluate(() => [...document.querySelectorAll('[role=grid]')].map((g) => { const card=g.closest('[role=group],[role=dialog]').getBoundingClientRect(); const r=[...g.querySelectorAll('[role=row]')].find((x)=>x.querySelectorAll('[role=gridcell]').length===8); const c=[...r.children].map((x)=>x.getBoundingClientRect()); return { card:Math.round(card.width), cell:+c[0].width.toFixed(1), lost:c.filter((b)=>b.left+b.width/2>card.right-8).length, last:Math.round(card.right-c[7].right) } }))
  for (const [s,o] of [['Side',{width:1040,height:560}],['Phone',{width:360,height:640,touch:true}]]) {
    const p = await open('ip/'+s,{nogl:true,...o}); await p.waitForTimeout(500)
    const m = await look(p); ok(s+': every column can be seen', m.every((x)=>x.lost===0), JSON.stringify(m)); console.log(s, JSON.stringify(m))
    const b = await p.evaluate(() => { const r=[...document.querySelectorAll('[role=row]')].find((x)=>x.children.length===8).children[7].getBoundingClientRect(); return [r.left+r.width/2,r.top+18] })
    await p.mouse.click(...b); await p.waitForTimeout(200)
    const got = await p.locator('[data-v]').textContent(); ok(s+': a press on the eighth chooses it', got==='icon-7', got)
    await p.screenshot({path:path.join(__dirname,`ip-${s}${T}.png`)}); await p.done()
  }
  const p = await open('ip/Pickers',{nogl:true,width:800,height:600})
  for (const i of [0,1]) { await p.locator('button').nth(i).click(); await p.waitForTimeout(900); await p.screenshot({path:path.join(__dirname,`ip-pick${i}${T}.png`)}); console.log('picker', JSON.stringify(await look(p))); await p.keyboard.press('Escape'); await p.waitForTimeout(500) }
  await p.done()
}
