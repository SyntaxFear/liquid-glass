module.exports = async ({ open, ok }) => {
  const p = await open('Reels', { nogl: true, height: 900, wait: 3000 }); p.setDefaultTimeout(6000); const w = (n) => p.waitForTimeout(n)
  const row = p.locator('[data-slot=field]').filter({ has: p.locator('input[name=birth]') })
  // a visitor sets the 10th of June and leaves the year, which reads 2008
  for (const [t, n] of [['month', 6], ['day', 10]]) { const b = await row.locator(`[data-reel=${t}]`).boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); for (let i = 0; i < 4; i++) { await p.mouse.wheel(0, 60); await w(120) } await w(1200) }
  await p.getByRole('button', { name: 'Send' }).click(); await w(700)
  const year = await row.locator('[data-reel=year] [data-reel-window]').evaluate((e) => { const m = e.getBoundingClientRect().y + 18; return [...e.children].filter((c) => +getComputedStyle(c).opacity > 0.9 && Math.abs(c.getBoundingClientRect().y + c.getBoundingClientRect().height / 2 - m) < 3).map((c) => c.textContent).join() })
  const v = await p.locator('input[name=birth]').inputValue(); await row.screenshot({ path: `${__dirname}/birthday-${process.argv[2]}${process.env.PATCH ? '-fix' : ''}.png` })
  ok('after the month and the day were turned: the year in the band is the one in the form', v.startsWith(year), `${year} | ${v} | ${await row.locator('[data-slot=field-error]').textContent().catch(() => '')}`); await p.context().close()
}
