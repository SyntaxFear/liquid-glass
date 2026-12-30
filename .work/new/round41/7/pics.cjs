const S = (process.env.S || 'Player,Shops,Checkout,Times').split(',')
module.exports = async ({ open }) => { for (const s of S) for (const [width, theme] of [[1280, 'light'], [768, 'dark'], [390, 'light'], [390, 'dark']].filter((x) => !process.env.W || process.env.W.includes(x[0] + x[1][0]))) { const p = await open(`use/${s}`, { width, height: width === 390 ? 780 : 760, theme, wait: 2200, touch: width === 390 })
  if (process.env.CLICK) { await p.click(process.env.CLICK); await p.waitForTimeout(1800) }
  console.log(s, width, 'wider', await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)); await p.screenshot({ path: `${__dirname}/p-${s}-${width}-${theme}.png` }); await p.done() } }
