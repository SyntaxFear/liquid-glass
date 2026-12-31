const S = JSON.stringify
module.exports = async ({ open, ok, settle }) => { for (const theme of ['light', 'dark']) {
  const p = await open('signred/Demo', { theme, nogl: true }); for (const b of await p.getByText('Phone').all()) await b.click(); await settle(p, 700)
  await p.screenshot({ path: `${__dirname}/signred-${theme}${process.env.PATCH ? '-p' : ''}.png`, timeout: 60000 })
  const r = await p.evaluate(() => { const c = document.createElement('canvas').getContext('2d', { willReadFrequently: true }); c.canvas.width = c.canvas.height = 1
    const L = (a) => { const f = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * f(a[0]) + 0.7152 * f(a[1]) + 0.0722 * f(a[2]) }
    return [...document.querySelectorAll('[role=alert]')].map((el) => { const w = el.firstElementChild, chain = []; for (let e = w; e; e = e.parentElement) chain.unshift(getComputedStyle(e).backgroundColor); c.fillStyle = '#ececee'; c.fillRect(0, 0, 1, 1); for (const b of chain) { c.fillStyle = b; c.fillRect(0, 0, 1, 1) } const g = L(c.getImageData(0, 0, 1, 1).data); c.fillStyle = getComputedStyle(w).color; c.fillRect(0, 0, 1, 1); const t = L(c.getImageData(0, 0, 1, 1).data); return +((Math.max(g, t) + .05) / (Math.min(g, t) + .05)).toFixed(2) }) })
  ok(`${theme}: what went wrong can be read (teal, dark, bright, the page)`, r.length === 4 && r.every((x) => x >= 4.5), S(r)); await p.done() } }
