// each screen, whole, in both widths
module.exports = async ({ open, wait }) => { for (const W of [390, 360]) for (const [d, at] of [['bank','home'],['bank','history'],['bank','cards'],['delivery','shop'],['delivery','track'],['delivery','chat'],['habit','today'],['habit','charts']]) {
  const h = await open(d, { touch: true, width: W, height: W === 390 ? 844 : 640, notch: true, at }); await wait(900)
  console.log(d, at, W, await h.p.evaluate(() => JSON.stringify({ wide: document.documentElement.scrollWidth, inner: innerWidth, tall: document.documentElement.scrollHeight, bar: document.querySelector('[role=tablist]')?.getBoundingClientRect().bottom, safe: getComputedStyle(Object.assign(document.body.appendChild(document.createElement('i')), { style: 'padding-top:env(safe-area-inset-top)' })).paddingTop })), h.errs.join(' | '))
  await h.p.screenshot({ path: `${__dirname}/a-${d}-${at}-${W}.png`, fullPage: true }); await h.close() } }
