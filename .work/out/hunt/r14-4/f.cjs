// a half-open sheet with a form: tap a field, the keyboard comes
const KB = require('./kb.cjs')
module.exports = async ({ open, wait }) => {
  for (const [W, H, k] of [[390, 844, 336], [320, 568, 253]]) for (const n of [0, 1, 2]) {
    const h = await open('edge', { touch: true, width: W, height: H, pg: 'sheetsnap~tl~box', init: KB.init }), { p } = h; await p.locator('#here button').evaluate((e) => e.scrollIntoView({ block: 'center' })); await wait(300); await h.tap(p.locator('#here button')); await wait(1300)
    const r = () => p.evaluate(() => { const b = document.querySelector('[role=dialog]')?.getBoundingClientRect(); const f = document.activeElement.getBoundingClientRect(); return b ? `${Math.round(b.top)}-${Math.round(b.bottom)} focus ${document.activeElement.tagName} ${Math.round(f.top)}-${Math.round(f.bottom)} inset ${getComputedStyle(document.documentElement).getPropertyValue('--keyboard-inset')} sees ${visualViewport.offsetTop}+${visualViewport.height}` : 'gone' }), out = [await r()]
    const b = await p.locator('[role=dialog] input').nth(n).boundingBox(); if (b.y + 20 > H) { console.log(W, n, 'field under the edge', b.y); await h.close(); continue }
    await h.tap(p.locator('[role=dialog] input').nth(n)); await wait(1200); out.push(await r())
    await p.evaluate((k) => kb(k), k); await wait(1500); out.push(await r()); await p.evaluate(KB.show, k); await h.shot(`f-${W}-${n}`)
    await p.evaluate(() => { document.getElementById('KB').remove(); document.activeElement.blur(); return kb(0) }); await wait(1300); out.push(await r()); console.log(W, n, '\n ' + out.join('\n ')); await h.close() }
}
