module.exports = async ({ browser, url }) => {
  for (const [id, press] of [['xemoji','button'],['xconfirm','button'],['xrange','button[aria-haspopup],button'],['xwindow','button'],['xtour','button']]) {
    const c = await browser.newContext({ viewport: { width: 900, height: 760 } })
    await c.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : g.call(this, t, ...a) } })
    const p = await c.newPage(); const errs = []
    p.on('console', async (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 700)) }); p.on('pageerror', (e) => errs.push('PAGE ' + e.message))
    await p.goto(`${url}index.html?d=${id}`); await p.waitForSelector('[data-stage] button'); await p.waitForTimeout(400)
    await p.locator('[data-stage] button').last().click(); await p.waitForTimeout(700)
    const open = await p.evaluate(() => document.querySelectorAll('[data-open],[role=dialog]').length)
    console.log(id, 'open parts', open, 'errors', errs.length, errs[0] ?? ''); await c.close()
  }
  const p = await (await browser.newContext()).newPage(); await p.goto(`${url}index.html?d=xnative`); await p.waitForTimeout(1500)
  console.log(await p.evaluate(() => [...document.querySelectorAll('[data-stage] select')].map((s) => [s.getAttribute('aria-label'), Math.round(s.closest('[data-glass-host]').getBoundingClientRect().width), getComputedStyle(s.closest('[data-glass-host]')).maxWidth])))
}
