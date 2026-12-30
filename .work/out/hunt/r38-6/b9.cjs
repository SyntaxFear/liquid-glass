const D = '/home/user/liquid-glass/.work/out/hunt/r38-6/'
module.exports = async (x) => { const L = require('./lib.js')('b', x)
  const { open } = x
  for (const theme of ['light', 'dark']) for (const reduced of [false]) { const p = await L.open('MP', {}, { width: 520, height: 440, theme, wait: 0 })
    await p.evaluate(() => { window.log = []; const t0 = performance.now(); const say = (m) => window.log.push(Math.round(performance.now() - t0) + ' ' + m); document.addEventListener('glass-measure', () => say('measure'), true); new MutationObserver((l) => l.forEach((m) => { if (m.attributeName === 'data-there') say('tile there'); if (m.attributeName === 'data-glass-ready') say('ready ' + m.target.getAttribute('data-glass-ready')) })).observe(document.body, { subtree: true, attributes: true }); say('tiles there already ' + document.querySelectorAll('img[data-there]').length + ' of ' + document.querySelectorAll('[data-glass-map] img').length + ' ready ' + document.querySelectorAll('[data-glass-ready]').length) })
    await p.waitForTimeout(4000); console.log(theme, JSON.stringify(await p.evaluate(() => window.log)))
    const clip = { x: 400, y: 36, width: 86, height: 90 }; await p.screenshot({ path: D + `x-${theme}1.png`, clip }); await p.evaluate(() => document.querySelectorAll('[data-glass-host]').forEach((h) => h.dispatchEvent(new Event('glass-measure')))); await p.waitForTimeout(1200); await p.screenshot({ path: D + `x-${theme}2.png`, clip }); await p.done() }
}
