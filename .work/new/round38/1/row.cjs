// Side by side and without icons: the mark of the one that is under way must not lie on its name.
const fs = require('fs')
process.env.HOME38 ??= "/tmp/pics38"
module.exports = async ({ open, ok }) => {
  const p = await open('row/Rows', { width: 640, height: 460, theme: process.env.THEME ?? 'light', quiet: true })
  const out = await p.evaluate(() => [...document.querySelectorAll('button[aria-busy=true]')].map((b) => { const [m, w] = [b.querySelector('span[aria-hidden]:not([data-glass-layer]) svg') ?? b.querySelector('svg'), [...b.querySelectorAll('span')].find((s) => s.className.includes('text-start'))]; const r = document.createRange(); r.selectNodeContents(w); const a = m.getBoundingClientRect(), c = r.getBoundingClientRect(); return { name: w.textContent, over: Math.round(Math.min(a.right, c.right) - Math.max(a.left, c.left)), seen: getComputedStyle(w).opacity } }))
  for (const o of out) ok(`${o.name}: the mark does not lie on it`, o.over <= 0 || o.seen === '0', JSON.stringify(o))
  await p.waitForTimeout(1500); fs.writeFileSync(process.env.HOME38 + `/pics/row${process.env.PATCH ? '-patched' : ''}.png`, await p.screenshot()); await p.done()
}
