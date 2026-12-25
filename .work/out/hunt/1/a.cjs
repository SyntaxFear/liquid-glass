process.env.BARS='1'
module.exports = async ({ open }) => {
  const ids = process.env.IDS.split(',')
  const one = async (d) => { let p; try { p = await open(d, { nogl: true, width: 900, height: 700 })
    await p.evaluate(() => { document.body.style.paddingBottom = '2500px'; document.body.style.paddingTop='100px' })
    const boxes = await p.evaluate(() => [...document.querySelectorAll('[data-stage] *')].filter((e) => { const s = getComputedStyle(e); return /auto|scroll|hidden/.test(s.overflowY) && (/contain|none/.test(s.overscrollBehaviorY)||/auto|scroll/.test(s.overflowY)) && e.clientHeight > 30 && e.checkVisibility({visibilityProperty:true}) }).map((e, i) => { e.dataset.hunt = i; const s = getComputedStyle(e); return { i, t: e.tagName + '.' + (e.dataset.slot || e.getAttribute('role') || ''), h: e.clientHeight, far: e.scrollHeight - e.clientHeight, over: s.overscrollBehaviorY } }))
    for (const b of boxes.slice(0, 6)) {
      const el = p.locator(`[data-hunt="${b.i}"]`)
      await el.scrollIntoViewIfNeeded().catch(() => {})
      await el.evaluate((e) => { e.scrollTop = e.scrollHeight })
      await p.waitForTimeout(80)
      const r = await el.boundingBox(); if (!r) continue
      const y0 = await p.evaluate(() => scrollY)
      await p.mouse.move(r.x + r.width / 2, Math.min(690, Math.max(5, r.y + r.height / 2)))
      await p.waitForTimeout(800); await p.mouse.wheel(0, 200); await p.waitForTimeout(350)
      const y1 = await p.evaluate(() => scrollY)
      console.log(d, b.t, `h${b.h} far${b.far} ${b.over}`, y1 > y0 ? 'PAGE MOVES' : 'page stays')
    } } catch (e) { console.log('SKIP', d, e.message.slice(0, 120)) } finally { await p?.context().close() } }
  for (let i = 0; i < ids.length; i += 5) await Promise.all(ids.slice(i, i + 5).map(one))
}
