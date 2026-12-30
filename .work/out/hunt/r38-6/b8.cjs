const D = '/home/user/liquid-glass/.work/out/hunt/r38-6/'
module.exports = async (x) => { const L = require('./lib.js')('b', x)
  for (const theme of ['light', 'dark']) { const p = await L.open('MP', {}, { width: 520, height: 440, theme, wait: 0 }); const names = () => p.evaluate(() => [...document.querySelectorAll('[data-mark]')].map((e) => e.getAttribute('aria-label') + ':' + e.hasAttribute('data-named') + ':' + e.style.transform + ':' + (e.querySelector('[data-name]')?.offsetWidth ?? '-')).join(' | '))
    for (const t of [600, 2500, 4000]) { await p.waitForTimeout(t); console.log(theme, t, await names()) }
    await p.screenshot({ path: D + `x-${theme}1.png`, clip: { x: 36, y: 36, width: 450, height: 290 } })
    await p.evaluate(() => document.querySelectorAll('[data-glass-host]').forEach((h) => h.dispatchEvent(new Event('glass-measure')))); await p.waitForTimeout(1500); await p.screenshot({ path: D + `x-${theme}2.png`, clip: { x: 36, y: 36, width: 450, height: 290 } }); await p.done() }
}
