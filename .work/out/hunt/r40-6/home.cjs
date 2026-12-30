module.exports = async ({ open, ok }) => {
  const W = (p, ms) => p.waitForTimeout(ms), D = __dirname
  for (const theme of (process.env.TH ?? 'dark').split(',')) {
    const o = { width: 390, height: 760, touch: true, theme, wait: 1800 }, p = await open('home/Used', o)
    await p.locator('[aria-label=Apps]').first().tap(); await W(p, 900); await p.screenshot({ path: `${D}/h-${theme}-1.png` }); await p.locator('[data-glass-app]').last().tap(); await W(p, 900)
    await p.locator('[aria-label^=Account]').first().tap(); await W(p, 900); await p.screenshot({ path: `${D}/h-${theme}-2.png` }); await p.locator('[role=menuitem]').last().tap(); await W(p, 900)
    await p.locator('[role=listbox]').focus(); await p.keyboard.press('End'); await W(p, 1200)
    await p.locator('[aria-label=Insert]').first().tap(); await W(p, 1000); await p.screenshot({ path: `${D}/h-${theme}-3.png` }); await p.locator('[role=menuitem]').first().tap(); await W(p, 1500); await p.evaluate(() => document.activeElement.blur()); await W(p, 1000); await p.screenshot({ path: `${D}/h-${theme}-4.png` })
    const q = await open('home/Fresh', o); await W(q, 1500); await q.screenshot({ path: `${D}/h-${theme}-5.png` }); await p.done(); await q.done()
  }
  const p = await open('home/Desk', { width: 390, height: 900, theme: 'light', wait: 1500, quiet: true }); await p.locator('[tabindex="0"]').first().focus(); await p.keyboard.press('Control+End'); await W(p, 900); await p.screenshot({ path: `${D}/h-desk-1.png` }); const s = p.locator('[aria-label="One, Two"]').first(); await s.focus(); await p.keyboard.press('End'); await W(p, 900); await p.screenshot({ path: `${D}/h-desk-2.png` }); await p.locator('input[role=combobox]').click(); await W(p, 900); await p.screenshot({ path: `${D}/h-desk-3.png` }); await p.done(); ok('pictures', true)
}
