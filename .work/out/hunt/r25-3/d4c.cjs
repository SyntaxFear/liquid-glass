const K = require('./kit.cjs')
module.exports = async ({ open, ok, browser }) => {
  for (const [theme, phone] of [['dark', true], ['light', false]]) { const p = await open('glass-lock-screen-code', { theme, phone }); await p.keyboard.press('Tab'); await p.keyboard.press('Enter'); await p.waitForTimeout(1000); await K.shot(p, theme + ' lock'); await p.keyboard.press('Escape'); await p.keyboard.press('Tab'); console.log(await K.focus(p)); await p.keyboard.press('End'); await p.waitForTimeout(1200); await p.keyboard.type('1111'); await p.waitForTimeout(1300); await K.shot(p, 'wrong'); await p.keyboard.type('2468'); await p.waitForTimeout(1700); console.log(await K.focus(p), await p.locator('[data-glass-lock]').count()); await p.context().close() }
  await K.sheet(browser, 'd4c.png', 4, 350)
}
