module.exports = async ({ open, ok, settle }) => {
  const p = await open('s1/Post', { nogl: true }), cdp = await p.context().newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 })
  const b = p.locator('button').first(), r = await b.boundingBox(); let bad = []
  for (let i = 0; i < 16; i++) { await p.evaluate(() => (window.told = [])); const was = await b.getAttribute('aria-pressed'); for (let k = 0; k < 2; k++) { await p.mouse.click(r.x + 20, r.y + 20); if (!k) await settle(p, 60 + i * 10) } await settle(p, 700); const t = await p.evaluate(() => window.told.join()); if ((await b.getAttribute('aria-pressed')) !== was) bad.push(`${60 + i * 10}: ${was} > ${t}`) }
  ok('like and unlike, under a page that answers in a transition', !bad.length, bad.join('  ')); await p.done()
}
