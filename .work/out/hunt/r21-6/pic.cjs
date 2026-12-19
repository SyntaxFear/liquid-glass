const { montage } = require('/home/claude/liquid-glass/.work/tools/lib.cjs'), out = '/home/claude/liquid-glass/.work/out/hunt/r21-6/'
const ids = (process.env.IDS).split(',')
module.exports = async ({ open, browser }) => { const L = []
 for (const [m, o] of [['light', { width: 760 }], ['dark', { theme: 'dark', phone: true }]]) for (let i = 0; i < ids.length; i += 6) { const g = ids.slice(i, i + 6), p = await open(g.join(), o); await p.waitForTimeout(1500)
  for (const id of g) { const f = out + 'p-' + id + '-' + m + '.png', s = p.locator(`[data-stage="${id}"]`); await s.scrollIntoViewIfNeeded(); await p.waitForTimeout(700); await s.screenshot({ path: f }); L.push([id + ' ' + m, f]) }
  const over = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (over > 0) console.log('WIDER', g, m, over); await p.context().close() }
 for (const m of ['light', 'dark']) await montage(browser, out + 'sheet-' + process.env.N + '-' + m + '.png', m === 'light' ? 3 : 5, m === 'light' ? 520 : 330, L.filter((x) => x[0].endsWith(m))) }
