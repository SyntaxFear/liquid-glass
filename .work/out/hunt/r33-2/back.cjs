// 5. What it stands in goes away and comes back: display none, and React's Activity (what routes are kept in): is it whole, and does it still work?
module.exports = async ({ open, ok }) => {
  const shot = (p) => p.evaluate(() => { const b = document.querySelector('#box'); const f = [...b.querySelectorAll('input')].map((i) => i.value + i.checked).join(); return { text: b.innerText.replace(/\s+/g, ' ').slice(0, 260), f, aria: [...b.querySelectorAll('[aria-expanded],[aria-checked],[aria-valuenow],[aria-pressed]')].map((e) => [e.ariaExpanded, e.ariaChecked, e.ariaValueNow, e.ariaPressed].join('')).join(), box: (({ width, height }) => [width, height].map(Math.round).join('x'))(b.getBoundingClientRect()) } })
  const A = {
    equalizer: async (p) => { await p.locator('#box input').first().focus(); await p.keyboard.press('ArrowUp') },
    coupon: async (p) => { await p.locator('#box button:has-text("Apply")').click(); await p.waitForTimeout(900) },
    'flip-card': async (p) => { await p.locator('#box [aria-label="Turn over"]').click(); await p.waitForTimeout(900); await p.locator('#box input').fill('Ana') },
    'activity-feed': async (p) => { await p.locator('#box button:has-text("others")').click(); await p.waitForTimeout(500) },
    'viewer-360': async (p) => { await p.locator('#box [role=slider]').focus(); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(500) },
    'viewer-auto': async () => {},
    'tree-table': async (p) => { await p.locator('#box [data-glass-row=far] [data-glass-tree-words]').click(); await p.waitForTimeout(1000); await p.locator('#box [data-glass-tree-box]').nth(1).click({ force: true }) },
    map: async (p) => { await p.locator('#box [aria-label="Zoom in"]').click(); await p.waitForTimeout(900); await p.evaluate(() => document.querySelector('#box [data-mark=b]').click()); await p.waitForTimeout(900) },
    'radial-menu': async (p) => { await p.locator('#box button').first().click(); await p.waitForTimeout(500) },
    dock: async (p) => { await p.locator('#box [aria-label=Notes]').click() },
    'seat-picker': async (p) => { await p.locator('[data-seat=B1]').click() },
    'page-header': async (p) => { await p.evaluate(() => scrollTo(0, 400)); await p.waitForTimeout(300) },
    footer: async (p) => { await p.locator('#box button').first().click(); await p.waitForTimeout(500) },
    'bento-grid': async () => {},
  }
  const list = process.env.ONLY?.split(',') ?? Object.keys(A)
  for (const how of (process.env.HOW ?? 'hidden,activity').split(',')) for (let i = 0; i < list.length; i += 5) await Promise.all(list.slice(i, i + 5).map(async (what) => {
    try {
      const p = await open('kit/Holds', { nogl: !process.env.GL, wait: 60, width: what === 'footer' ? 500 : 1000 })
      await p.evaluate(([what, how]) => rig({ what, how }), [what, how]); await p.waitForTimeout(900)
      await A[what](p); await p.waitForTimeout(700); const a = await shot(p)
      const cut = await p.evaluate(() => (window.log ??= []).length)
      await p.evaluate(() => rig({ on: false })); await p.waitForTimeout(1500); const during = await p.evaluate((cut) => log.slice(cut), cut)
      await p.evaluate(() => rig({ on: true })); await p.waitForTimeout(1300); const b = await shot(p)
      const calls = await p.evaluate((cut) => log.slice(cut), cut)
      const same = JSON.stringify(a) === JSON.stringify(b)
      ok(`${what}, ${how}`, same && !calls.length, same ? `calls ${calls.length} ${calls.slice(0, 3)}` : `\n   ${JSON.stringify(a)}\n   ${JSON.stringify(b)}\n   during ${during.slice(0, 3)} calls ${calls.length} ${calls.slice(0, 3)}`)
      // And it goes on working.
      await p.evaluate(() => (log.length = 0)); if (what !== 'footer') await A[what](p).catch((e) => ok(`${what} works after ${how}`, false, e.message.slice(0, 200))); console.log('      then:', (await p.evaluate(() => log)).slice(-3).join(' '))
      await p.done()
    } catch (e) { ok(`${what} ${how} ran`, false, e.message.slice(0, 300)) }
  }))
}
