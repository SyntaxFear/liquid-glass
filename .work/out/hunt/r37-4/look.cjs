module.exports = async ({ open, ok, settle }) => {
  const L = (process.env.L || 'today,join,studio,gallery,teach').split(','), th = process.env.TH || 'light', wd = +(process.env.W || 1000)
  const p = await open('school/App', { theme: th, width: wd, height: wd < 500 ? 844 : 900, touch: wd < 500 })
  for (const t of L) { await p.evaluate((t) => { location.hash = t }, t); await settle(p, 3500); ok('no wider ' + t, await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), await p.evaluate(() => document.documentElement.scrollWidth)); await p.screenshot({ path: `${__dirname}/${t}-${th}-${wd}.png`, fullPage: true }) }
  await p.done()
}
