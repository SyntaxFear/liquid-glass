// 4. Two of a kind: ids, names, labels that lead somewhere, what one does to the other.
const ALL = ['equalizer', 'coupon', 'flip-card', 'activity-feed', 'viewer-360', 'page-header', 'tree-table', 'map', 'bento-grid', 'radial-menu', 'dock', 'footer', 'seat-picker', 'cookie-consent']
module.exports = async ({ open, ok }) => {
  const list = process.env.ONLY?.split(',') ?? ALL
  for (let i = 0; i < list.length; i += 5) await Promise.all(list.slice(i, i + 5).map(async (what) => {
    const p = await open('kit/Rig', { nogl: true, wait: 60 })
    await p.evaluate((what) => rig({ what, two: true, more: what === 'radial-menu' ? {} : OPENS[what] ?? {} }), what); await p.waitForTimeout(1200)
    const r = await p.evaluate(() => {
      const ids = [...document.querySelectorAll('[id]')].map((e) => e.id), twice = ids.filter((id, i) => ids.indexOf(id) !== i)
      const lost = []
      for (const a of ['aria-labelledby', 'aria-describedby', 'aria-controls', 'for', 'aria-activedescendant', 'aria-owns']) for (const e of document.querySelectorAll(`[${a}]`)) for (const id of e.getAttribute(a).split(/\s+/)) { const t = document.getElementById(id); if (!t) lost.push(`${a}=${id} of ${e.tagName}`); else { const [A, B] = [e.closest('#box,#box2'), t.closest('#box,#box2')]; if (A && B && A !== B) lost.push(`${a} crosses`) } }
      return { twice, lost, status: [...document.querySelectorAll('[role=status]')].map((e) => e.textContent).filter(Boolean) }
    })
    const act = { 'flip-card': '#box [aria-label="Turn over"]', 'tree-table': '#box [data-glass-row=travel] [data-glass-tree-words]', 'seat-picker': '#box [data-seat=B1]', coupon: '#box button:has-text("Apply")', 'activity-feed': '#box button:has-text("others")', map: '#box [data-mark=b]', 'radial-menu': '#box button[aria-haspopup]', equalizer: '#box [data-drawer-no-drag]', 'viewer-360': '#box [role=slider]' }[what]
    const state = () => p.evaluate(() => { const b = document.querySelector('#box2'); return b ? b.innerHTML.replace(/ style="[^"]*"/g, '') : '' })
    const a = await state(); if (act) { what === 'map' ? await p.evaluate((s) => document.querySelector(s).click(), act) : await p.locator(act).first().click(); await p.waitForTimeout(900) }
    const b = await state()
    ok(`${what} twice`, !r.twice.length && !r.lost.length && a === b, `twice ${r.twice} lost ${r.lost.slice(0, 4)} status ${r.status} other changed ${a !== b}`)
    await p.done()
  }))
  // Two that both ask, both open: radial menus; two maps, one's card and the other's; seat pickers in one form
  const p = await open('kit/Rig', { nogl: true, wait: 60 }); await p.evaluate(() => rig({ what: 'radial-menu', two: true })); await p.waitForTimeout(500)
  await p.locator('#box button[aria-haspopup]').click(); await p.waitForTimeout(400); await p.locator('#box2 button[aria-haspopup]').click(); await p.waitForTimeout(500)
  const e = await p.evaluate(() => [...document.querySelectorAll('button[aria-haspopup]')].map((b) => b.ariaExpanded)); ok('a second radial menu shuts the first', e.join() === 'false,true', e.join())
  await p.done()
}
