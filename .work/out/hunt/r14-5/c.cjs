module.exports = async ({ open, ok }) => {
  const w = (p, n) => p.waitForTimeout(n)
  for (const at of ['week~2026-12-31', 'month~2026-12-31', 'agenda~2026-12-31', 'day~2027-01-01', 'month~2026-12-31~1', 'week~2026-12-31~1']) {
    const p = await open('Cal', { nogl: true, height: 760, at, wait: 2500 }); console.log(at, (await p.evaluate(() => document.querySelector('#root').innerText.replace(/\s+/g, " ").slice(0, 700)))); await p.screenshot({ path: `${__dirname}/cal-${at.replace(/~/g, '_')}.png` }); await p.context().close()
  }
}
