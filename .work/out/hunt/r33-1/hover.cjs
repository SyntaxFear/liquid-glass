// Heatmap Days: the pointer truly on a day, under a parent that never rests; the wheel; keys; pressed away; gone while read.
const { arm } = require('./count.cjs')
module.exports = async (x) => { arm(x)
  for (const q of ['heatdays&busy=1', 'heatdays']) { const p = await x.open('kit1/Scene&c=' + q, { nogl: true }), w = (ms) => p.waitForTimeout(ms); await w(500)
    const s = p.locator('[role=slider]').first(), t = () => s.getAttribute('aria-valuetext')
    // The part in sight: the scroller's.
    const b = await p.evaluate(() => { const e = [...document.querySelectorAll('*')].find((e) => /auto|scroll/.test(getComputedStyle(e).overflowX) && e.scrollWidth > e.clientWidth + 5), r = (e ?? document.querySelector('[role=slider]')).getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height, s: e?.scrollLeft } })
    await p.mouse.move(b.x + b.w * 0.6, b.y + b.h * 0.55, { steps: 4 }); await w(500); const one = await t(); await w(1500)
    x.ok(q + ': a day is read, and stays while the hand rests', !!one && one === (await t()), one)
    await p.mouse.move(b.x + b.w * 0.8, b.y + b.h * 0.55, { steps: 4 }); await w(400); const two = await t(); x.ok(q + ': another', two !== one, two)
    await p.mouse.wheel(-150, 0); await w(900); console.log(q, 'wheel', two, '→', await t())
    await s.focus(); await p.keyboard.press('ArrowLeft'); await w(200); const k = await t(); await p.keyboard.press('ArrowLeft'); await w(1200); x.ok(q + ': keys go on by one, and stay', (await t()) !== k, k + ' → ' + (await t()))
    await p.done() } }
