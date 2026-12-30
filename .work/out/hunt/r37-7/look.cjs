module.exports = async ({ open, ok, settle }) => {
  const [W, th] = (process.env.V ?? '1200 light').split(' '), phone = +W < 500
  for (const s of (process.env.S ?? 'SInbox SLetter SCalls SDevices SReport').split(' ')) {
    const p = await open(`app/${s}`, { width: +W, height: phone ? 844 : 860, theme: th, touch: phone, nogl: !!process.env.NOGL, timeout: 40000, wait: 3000 })

    ok(s, await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth && !document.querySelector('[role=dialog]')), 'wide or cookie')
    await p.screenshot({ path: `${__dirname}/s-${s}-${W}-${th}.png` }); if (phone && s !== 'SCalls') { await p.evaluate(() => scrollTo(0, 700)); await settle(p, 1200); await p.screenshot({ path: `${__dirname}/s-${s}-${W}-${th}-b.png` }) }
    await p.done()
  }
}
