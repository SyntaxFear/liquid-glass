module.exports = async ({ open, ok, settle }) => {
  const O = '/tmp/r443-', ONLY = process.env.ONLY
  for (const [theme, width, touch] of [['light', 1100, false], ['dark', 390, true]]) { if (ONLY && ONLY !== theme) continue
    const p = await open('p1/Now', { theme, width, touch, height: touch ? 800 : 1000, wait: 2500 }), c = await p.context().newCDPSession(p); await c.send('Emulation.setCPUThrottlingRate', { rate: 4 })
    const at = (id) => p.locator(`[data-l=${id}]`), press = (l) => (touch ? l.tap() : l.click())
    for (const s of ['A1', 'B2', 'C3']) await press(p.locator(`[data-seat=${s}]`)); await press(at('like').locator('button')); await press(at('mask').locator('input').first()); await p.keyboard.type('5551234', { delay: 60 }); await press(at('card').locator('input').first()); await p.keyboard.type('42424242424242421230', { delay: 60 })
    await at('wheel').locator('[data-wheel]').focus(); await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown'); await press(at('radial').locator('button').first()); await settle(p, 1800); await p.screenshot({ path: `${O}${theme}-1.png`, fullPage: true })
    await p.keyboard.press('Escape'); await settle(p, 600); const b = at('user').locator('button').first(); await press(b); await settle(p, 120); await p.keyboard.press('Escape'); await settle(p, 100); await press(b); await settle(p, 1500); await p.screenshot({ path: `${O}${theme}-2.png` }); await p.keyboard.press('Escape'); await settle(p, 500); await press(at('work').locator('button').first()); await settle(p, 1500); await p.screenshot({ path: `${O}${theme}-3.png` }); await p.done()
  }
}
