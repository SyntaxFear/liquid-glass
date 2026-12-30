module.exports = async ({ open, ok, settle }) => { const [T, W] = (process.env.V || 'light,1280').split(','), width = +W
 const p = await open('app/App', { theme: T, width, height: width < 500 ? 844 : 900, touch: width < 500, wait: 1500 })
 for (const s of (process.env.S || '/,/stays,/book/lantern,/hall,/desk').split(',')) { await p.evaluate((s) => (location.hash = s), s); await settle(p, 1800)
  const o = await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth, document.documentElement.scrollHeight]); ok(`${s} no wider`, o[0] <= o[1], o.join())
  const H = width < 500 ? 844 : 900; for (let y = 0, i = 0; y < o[2] && i < 4; y += H - 120, i++) { await p.evaluate((y) => scrollTo(0, y), y); await settle(p, 700); await p.screenshot({ path: `/home/user/liquid-glass/.work/out/hunt/r37-5/p-${T}-${width}-${s.replace(/\W/g, '_')}-${i}.png` }) } }
 await p.done() }
