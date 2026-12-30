const D = '/home/user/liquid-glass/.work/out/hunt/r38-6/'
module.exports = async (x) => { const L = require('./lib.js')('b', x), o = { width: 460, height: 400 }
  for (const [n, st] of [['fresh', { fade: 1, open: true }], ['comes', { hidden: 1, fade: 1, open: true }]]) { const p = await L.open('HS', st, o); if (st.hidden) await L.put(p, { hidden: 0 })
    for (const t of [1, 2, 3]) { await p.waitForTimeout(2500); console.log(n, t, await p.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(getComputedStyle(document.querySelector('[data-glass-hotspot]').parentElement.parentElement).opacity)))))); await p.screenshot({ path: D + `x-${n}${t}.png` }) } await p.done() }
}
