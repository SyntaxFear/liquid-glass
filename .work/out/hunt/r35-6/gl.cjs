module.exports = async ({ open, ok }) => {
  const T = { Address: null, Cascader: 'button >> nth=0', Tilt: null, Receipt: null, Like: null, Battery: null, Month: 'button >> nth=0', Flip: null, Island: 'button >> nth=0', Json: null, News: 'button[aria-label^="Notifications"]', Scanner: null, Cookie: 'text=Choose >> nth=0', Apps: 'button >> nth=0', Call: null }
  for (const n of Object.keys(T).filter((n) => !process.env.ONLY || process.env.ONLY.split(',').includes(n))) for (const theme of ['light', 'dark']) {
    const p = await open('gl/' + n, { width: 520, height: 700, theme, wait: 1500 })
    if (T[n]) { await p.locator(T[n]).first().click(); await p.waitForTimeout(1200) }
    if (n === 'Tilt') { await p.mouse.move(60, 40); await p.waitForTimeout(700) }
    await p.screenshot({ path: `${__dirname}/g-${n}-${theme}.png` }); await p.done()
  }
}
