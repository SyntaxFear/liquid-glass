module.exports = async ({ open, ok }) => {
  let p = await open('Dates', { nogl: true, height: 1000 }); p.setDefaultTimeout(7000); const k = p.keyboard, w = (n) => p.waitForTimeout(n)
  const f = (n) => p.locator(`[data-slot=field]`).filter({ has: p.locator(`label, [data-slot=field-label]`).filter({ hasText: new RegExp(`^${n}$`) }) }).first()
  for (const n of ['Birth', 'Future', 'Late', 'Range', 'Range2', 'Time', 'Cols', 'Reelb']) {
    try {
      const b = f(n).locator('button').last()
      if (await f(n).locator('button').count()) await b.click()
      await w(900)
      const r = await p.evaluate(() => { const o = [...document.querySelectorAll('[data-glass-popup]')].at(-1); if (!o) return 'none'; const days = [...o.querySelectorAll('td [data-date], [role=gridcell]')]; return { text: o.innerText.replace(/\s+/g, ' ').slice(0, 260), days: days.length, on: days.filter((d) => d.ariaDisabled !== 'true' && !d.disabled && !d.hasAttribute('data-disabled')).length, opts: [...o.querySelectorAll('[role=option]')].map((x) => (x.hasAttribute('data-disabled') ? '-' : '') + x.textContent).join(' ').slice(0, 500), foot: [...o.querySelectorAll('button')].slice(-2).map((x) => x.innerText + ':' + (x.disabled || x.ariaDisabled)) } })
      console.log(n, JSON.stringify(r)); await p.screenshot({ path: `${__dirname}/d-${n}.png` })
      await k.press('Escape'); await w(500)
    } catch (e) { console.log(n, 'BROKE', e.message.slice(0, 300)) }
  }
  await p.context().close()
  p = await open('Charts', { nogl: true, height: 1500, wait: 3000 }); await p.screenshot({ path: __dirname + '/charts.png', fullPage: true }); await p.context().close()
}
