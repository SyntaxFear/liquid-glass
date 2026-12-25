// While it is open: a zoom to 200%, a theme, then shut. And: taken out of the page while open; opened and shut in a tab nobody sees.
module.exports = async ({ open, dir }) => { const T0 = Date.now()
  for (const x of process.env.D.split(',')) { const [d, how = 'button', nth = 0] = x.split(':'); if (Date.now() - T0 > 85000) { console.log('left', d); continue }
    const p = await open(d, { viewport: { width: 1000, height: 900 } }); await p.waitForTimeout(1200); const s = await p.context().newCDPSession(p)
    const press = async () => { const l = p.locator(`[data-stage] ${how}:visible`).nth(+nth); const r = await l.boundingBox(); await p.mouse.click(r.x + r.width / 2, r.y + r.height / 2) }
    const st = () => p.evaluate(() => ({ exp: document.querySelectorAll('[aria-expanded=true],[role=dialog],[role=alertdialog]').length, html: document.documentElement.getAttribute('style') ?? '', body: document.body.getAttribute('style') ?? '', inert: document.querySelectorAll('[inert]').length, kids: document.body.children.length, over: [...document.querySelectorAll('[data-open]:not([data-stage] button)')].map((e) => e.getBoundingClientRect()).filter((r) => r.width > 40).some((r) => r.right > innerWidth + 2 || r.left < -2) }))
    const z = await st(); await press(); await p.waitForTimeout(1500)
    await s.send('Emulation.setDeviceMetricsOverride', { mobile: false, width: 500, height: 450, deviceScaleFactor: 2 }); await p.evaluate(() => (document.documentElement.dataset.theme = 'light')); await p.waitForTimeout(2000)
    require('fs').writeFileSync(`${dir}/op-${d}.png`, Buffer.from((await s.send('Page.captureScreenshot', { format: 'png' })).data, 'base64')); const o = await st()
    await p.keyboard.press('Escape'); await p.waitForTimeout(1300); const c = await st()
    await s.send('Emulation.setDeviceMetricsOverride', { mobile: false, width: 1000, height: 900, deviceScaleFactor: 1 }); await p.waitForTimeout(400)
    // in a tab nobody sees: no frames, timers run
    await p.evaluate(() => { const R = window.requestAnimationFrame; window.__q = []; window.requestAnimationFrame = (f) => __q.push(f); window.wakeUp = () => { window.requestAnimationFrame = R; const l = __q; __q = []; l.forEach((f) => R.call(window, f)) }; Object.defineProperty(document, 'hidden', { get: () => !!window.q0, configurable: true }) })
    await press(); await p.waitForTimeout(700); await p.keyboard.press('Escape'); await p.waitForTimeout(700); await p.evaluate(() => wakeUp()); await p.waitForTimeout(1500); const h = await st()
    await press(); await p.waitForTimeout(900); await p.evaluate(() => window.unmount()); await p.waitForTimeout(1200); const u = await st()
    console.log(d, 'open', o.exp, 'beyond', o.over, '| shut', c.exp - z.exp, c.html, c.body, c.inert - z.inert, '| unseen', h.exp - z.exp, h.html, h.body, h.inert - z.inert, h.kids - z.kids, '| gone', u.exp, u.html, u.body, u.inert, u.kids - z.kids); await p.context().close() } }
