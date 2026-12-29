const T = async (p, x, y, ms = 60, to) => { const c = p.cdp ??= await p.context().newCDPSession(p); const t = (type, a) => c.send('Input.dispatchTouchEvent', { type, touchPoints: a }); await t('touchStart', [{ x, y }]); if (to) for (let i = 1; i <= 12; i++) { await t('touchMove', [{ x: x + (to[0] * i) / 12, y: y + (to[1] * i) / 12 }]); await p.waitForTimeout(16) } await p.waitForTimeout(ms); await t('touchEnd', []) }
module.exports = async ({ open, ok, settle }) => {
  const said = (p) => p.evaluate(() => { const s = String(window.said ?? ''); window.said = []; return s })
  const wide = (p) => p.evaluate(() => document.documentElement.scrollWidth - innerWidth)
  const mid = async (l) => { const b = await l.boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2] }
  if (process.env.PART !== 'phone') {
    const p = await open('six/InForm', { nogl: true, quiet: true, height: 900 })
    for (const b of await p.locator('form button:visible, form [role=tab]:visible, form [role=slider]').elementHandles()) { if (!(await b.isVisible().catch(() => false))) continue; const n = (await b.getAttribute("aria-label")) || (await b.textContent()); if (n === "Send" || n === "Light") continue
      await b.focus().catch(() => {}); await p.keyboard.press('Enter'); await settle(p, 200); const s = await said(p); if (s.includes('sent')) ok('Enter on ' + n + ' does not send', false, s); await p.keyboard.press('Escape'); await settle(p, 350) }
    for (const n of ['Like', 'Follow', 'Get', 'Timer', 'Menu']) { await p.getByRole('button', { name: n }).first().click(); await settle(p, 300); const s = await said(p); ok('press on ' + n + ' does not send', !s.includes('sent'), s); await p.keyboard.press('Escape'); await settle(p, 400) }
    await p.getByRole('button', { name: 'Send' }).click(); ok('Send sends once', (await said(p)) === 'sent'); await p.done()
  }
  if (process.env.PART !== 'form') for (const [width, dir] of [[390, 'ltr'], [320, 'rtl']]) {
    const p = await open('six/Phone', { nogl: true, touch: true, width, height: 800, dir }); const b = (n) => p.getByRole('button', { name: n }), at = `${width} ${dir}: `
    ok(at + 'no wider', (await wide(p)) <= 0, await wide(p)); await p.screenshot({ path: `${__dirname}/ph-${width}.png` })
    const tap = async (l, ms) => T(p, ...(await mid(l)), ms)
    for (const n of ['Like', 'Follow', 'Torch', 'Wifi']) { await b(n).first().scrollIntoViewIfNeeded(); await tap(b(n).first()); await settle(p, 500); console.log(at, n, await said(p)) }
    const f = b(/Follow|Unfollow/).first(); console.log(at, 'follow says', await f.evaluate((e) => e.innerText)); 
    const h = b('Hold to delete'); await tap(h, 80); await settle(p, 600); const s1 = await said(p); await tap(h, 700); await settle(p, 300); const s2 = await said(p); ok(at + 'hold by finger', s1 === '' && s2 === 'held', s1 + '|' + s2)
    const g = b('Get'); await tap(g); await settle(p, 600); const g2 = p.locator('button[data-state]').filter({ hasText: /Get|%/ }).first(); await tap(g2); await settle(p, 500); ok(at + 'a second press stops the download', (await said(p)).includes('aborted'))
    const sl = p.getByRole('slider', { name: 'Light' }); const box = await sl.evaluate((e) => { const r = e.closest('[data-slot]').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2, r.height] }); console.log('slider box', box)
    await T(p, box[0], box[1], 50, [0, -40]); await settle(p, 400); console.log(at, 'slider', await said(p), 'scroll', await p.evaluate(() => scrollY))
    await p.evaluate(() => scrollTo(0, 0)); await settle(p, 400)
    for (const n of ['Timer', 'Song']) { await tap(b(n).first()); await settle(p, 700); const d = p.getByRole('dialog', { name: n }), r = await d.boundingBox(); ok(at + n + ' opens in the window', r && r.x >= 0 && r.x + r.width <= width, JSON.stringify(r)); await T(p, 20, 700); await settle(p, 700); ok(at + n + ' shut', !(await d.isVisible())) }
    await tap(p.locator('[data-slot*=notification]').filter({ has: p.locator('svg') }).first().or(b(/Notif/)).first()); await settle(p, 800); let r = await p.getByRole('dialog').first().boundingBox(); ok(at + 'bell in the window', r && r.x >= 0 && r.x + r.width <= width && r.y + r.height <= 800, JSON.stringify(r)); await p.screenshot({ path: `${__dirname}/bell-${width}.png` }); await p.keyboard.press('Escape'); await settle(p, 600)
    await tap(b(/^App/).first()); await settle(p, 700); await p.screenshot({ path: `${__dirname}/apps-${width}.png` }); ok(at + 'apps no wider', (await wide(p)) <= 0); await p.keyboard.press('Escape'); await settle(p, 600)
    await said(p); await tap(p.getByRole('tab', { name: 'Map of' })); await settle(p, 500); ok(at + 'tab taken', await p.getByText('panel Map of').isVisible()); await tap(b('New tab').or(b('Add')).first()); await settle(p, 600); console.log(at, 'tabs', await p.getByRole('tab').count(), await p.getByRole('tab', { selected: true }).innerText())
    await b(/^More/).first().scrollIntoViewIfNeeded(); await tap(b(/^More/).first()); await settle(p, 800); await p.screenshot({ path: `${__dirname}/rad-${width}.png` }); await tap(p.getByRole('menuitem', { name: 'Ink' }).or(b('Ink')).first()); await settle(p, 700); ok(at + 'radial', (await said(p)).includes('Ink'))
    await p.evaluate(() => scrollTo(0, 600)); await settle(p, 600); await tap(b('Back to top')); await settle(p, 1500); ok(at + 'top', await p.evaluate(() => scrollY < 2)); ok(at + 'still no wider', (await wide(p)) <= 0, await wide(p)); await p.done()
  }
}
