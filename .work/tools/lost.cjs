// cd .work/out/hunt/r7-4; node lab.cjs <tree> ../../../tools/lost.cjs
// The page has lost its WebGL contexts while all was shut: whatever opens for the first time after that must be seen.
const ids = (process.env.D ?? 'select,dropdown-menu,popover,menu,menubar,navigation-menu,date-picker,time-picker,color-picker,phone-input,split-button,combobox,popconfirm').split(',')
module.exports = async ({ ok, open, dir }) => {
  const one = async (id) => {
    const p = await open(`glass-${id}-basic`, { viewport: { width: 640, height: 620 } })
    try {
      await p.waitForTimeout(2500)
      const n = await p.evaluate(() => { let n = 0; gls.map((g) => g.deref()).filter(Boolean).forEach((g) => { g.getExtension('WEBGL_lose_context')?.loseContext(); n++ }); return n })
      await p.waitForTimeout(500)
      const t = /phone/.test(id) ? p.locator('[data-stage] button:visible').first() : /combobox/.test(id) ? p.locator('[data-stage] input:visible').first() : /context/.test(id) ? p.locator('[data-stage] [role=group][tabindex="0"]').first() : /split/.test(id) ? p.locator('[data-stage] button[aria-haspopup]:visible').first() : /date-picker|time-picker/.test(id) ? p.locator('[data-stage] button:visible').last() : p.locator('[data-stage] button:visible').first()
      await t.click({ button: /context/.test(id) ? 'right' : 'left', force: true, timeout: 45000 })
      let s
      for (let i = 0; i < 16; i++) {
        await p.waitForTimeout(500)
        s = await p.evaluate(() => {
          let best = -1, n = 0
          for (const o of document.querySelectorAll('[role=option],[role^=menuitem],[role=gridcell],[role=dialog] button,[role=alertdialog] button,[role=dialog] [role=slider],[data-slot*=navigation-menu] a')) {
            if (o.closest('[data-glass-left]') || !o.getClientRects().length) continue
            n++; let op = 1
            for (let e = o; e; e = e.parentElement) { const c = getComputedStyle(e); op *= +c.opacity; if (c.visibility === 'hidden') op = 0 }
            best = Math.max(best, op)
          }
          return { n, best }
        })
        if (s.best > 0.95) break
      }
      ok(`${id}: seen after a lost context`, n > 0 && s.best > 0.95, `contexts ${n}, choices ${s.n}, opacity ${s.best}`)
      if (process.env.SHOT) await p.screenshot({ path: `${process.env.SHOT}/${id}.png` })
    } catch (e) { ok(`${id}: seen after a lost context`, false, e.message.slice(0, 120)) }
    await p.context().close()
  }
  const left = [...ids]
  await Promise.all([0, 1].map(async () => { while (left.length) await one(left.shift()) }))
}
