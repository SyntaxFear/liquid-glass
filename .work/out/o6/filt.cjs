process.env.BARS='1'
module.exports = async ({ open, ok }) => { const W = process.env.N
 const q = await open('glass-filters-basic', { nogl: true, reduced: true, theme: 'dark' })
 console.log('reduced, hidden first word:', JSON.stringify(await q.evaluate(() => { const e = document.querySelector('[data-stage] button[inert]'); return e && [getComputedStyle(e).transitionDuration, getComputedStyle(e).transitionProperty, getComputedStyle(e).opacity] })))
 const p = await open('glass-filters-basic', { theme: 'dark', width: 760, height: 420 }); await p.waitForTimeout(2500)
 const b = p.locator('[data-stage] button[aria-haspopup=dialog]').first(); console.log('value part', await b.textContent(), 'pick', await b.getAttribute('data-glass-pick')); const r = await b.boundingBox(); await p.mouse.move(r.x + r.width / 2, r.y + r.height / 2); await p.mouse.down(); await p.waitForTimeout(900); await p.screenshot({ path: `${__dirname}/R6-7.5-${W}.png` }); await p.mouse.up() }
