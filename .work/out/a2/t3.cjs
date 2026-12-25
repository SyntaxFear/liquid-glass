const D = __dirname + '/', T = process.argv[2], S = T === 'main' ? 'before' : 'after'
module.exports = async ({ open }) => {
  for (const nogl of [true, false]) { const p = await open('closing', { theme: 'dark', nogl, width: 640, height: 480 })
    for (const k of ['popover', 'confirm', ...(nogl ? [] : ['dialog'])]) for (const n of [1]) {
      await p.evaluate((k) => document.getElementById(k).click(), k); await p.waitForTimeout(1500)
      const says = await p.evaluate((k) => new Promise((done) => { const w = () => [...document.querySelectorAll('[role=dialog]')].map((e) => [e.offsetHeight, e.textContent.includes('nine photos'), getComputedStyle(e).opacity, getComputedStyle(e).visibility, getComputedStyle(e).display].join()).join('|') || 'gone'; const out = ['open ' + w()]; document.getElementById(k).click(); const t = performance.now(); const f = () => { const x = w(); if (x !== out.at(-1).replace(/^\S+ /, '')) out.push(Math.round(performance.now() - t) + 'ms ' + x); performance.now() - t < 1500 ? requestAnimationFrame(f) : done(out) }; requestAnimationFrame(f) }), k)
      console.log(nogl ? 'css' : 'gl', k, says.slice(0, 4).join(' > '), '…', says.at(-1)); await p.waitForTimeout(300)
    }
    if (!nogl) { await p.evaluate(() => document.getElementById('dialog').click()); await p.waitForTimeout(1800); await p.evaluate(() => { document.getElementById('dialog').click(); return new Promise((r) => setTimeout(() => { document.getAnimations().forEach((a) => { a.pause(); a.currentTime = 40 }); r() }, 0)) }); await p.waitForTimeout(400); await p.screenshot({ path: `${D}8.1b-dialog-${S}.png` }) }
    await p.context().close() }
}
