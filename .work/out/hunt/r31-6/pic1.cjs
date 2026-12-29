const D = __dirname
module.exports = async ({ open, ok, settle }) => {
  for (const theme of (process.env.THEME ?? 'light').split(',')) {
    let p = await open('one/Marks', { theme, width: 720, height: 460 }); const c = await p.locator('[data-canvas]').boundingBox(); await p.mouse.dblclick(c.x + 330, c.y + 210); await settle(p, 900); const m = await p.getByRole('menuitem', { name: 'Warning' }).boundingBox(); await p.mouse.move(m.x + 24, m.y + 24); await settle(p, 700); await p.screenshot({ path: `${D}/p-marks-${theme}.png` }); await p.done()
    p = await open('one/Waiter', { theme, width: 390, height: 460, touch: true })
    // press, pull towards one, let go; by finger
    const s = await p.context().newCDPSession(p), b = await p.getByRole('button', { name: 'Table 7' }).boundingBox(), t = (type, x, y) => s.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] })
    const x = b.x + 24, y = b.y + 24; await t('touchStart', x, y); for (let i = 1; i < 8; i++) { await t('touchMove', x - i * 9, y - 1); await settle(p, 40) } await settle(p, 700); await p.screenshot({ path: `${D}/p-waiter-${theme}.png` }); const named = await p.evaluate(() => [...document.querySelectorAll('[data-slot=tooltip-content],[role=tooltip]')].map((e) => e.textContent).join()); await t('touchEnd'); await settle(p, 500)
    ok(`pull ${theme}`, true, `named ${named}, chosen ${await p.getByRole('status').first().innerText()}`)
    await p.getByRole('button', { name: 'Table 7' }).tap(); await settle(p, 700); await p.setViewportSize({ width: 700, height: 360 }); await settle(p, 800); const boxes = await p.getByRole('menuitem').evaluateAll((all) => all.map((e) => { const b = e.getBoundingClientRect(); return [b.left | 0, b.top | 0, b.right | 0, b.bottom | 0] })); ok(`turned ${theme}: all in sight`, boxes.every(([l, t, r, b]) => l >= 0 && t >= 0 && r <= 700 && b <= 360), JSON.stringify(boxes)); await p.done()
    p = await open('one/Pass', { theme, width: 390, height: 460, touch: true }); await p.getByRole('button', { name: 'Renew' }).tap(); await settle(p, 1000); await p.getByRole('textbox').first().tap(); await p.keyboard.type('4242424242424242' + '01', { delay: 10 }); await settle(p, 500); await p.screenshot({ path: `${D}/p-pass-${theme}.png` }); await p.done()
    p = await open('one/Class', { theme, width: 620, height: 460 }); const w = await p.locator('[data-word]', { hasText: 'music' }).boundingBox(); await p.mouse.move(w.x + 20, w.y + 8); await settle(p, 900); await p.screenshot({ path: `${D}/p-class-${theme}.png` }); await p.done()
    p = await open('one/Chapters', { theme, width: 620, height: 460 }); await settle(p, 500); await p.evaluate(() => scrollTo(0, 500)); await settle(p, 700); await p.screenshot({ path: `${D}/p-chap-${theme}.png` }); await p.done()
    p = await open('one/Lessons', { theme, width: 390, height: 780 }); await p.locator('[data-glass-item-press]').nth(1).click(); await settle(p, 800); await p.screenshot({ path: `${D}/p-less-${theme}.png` }); await p.done()
  }
}
