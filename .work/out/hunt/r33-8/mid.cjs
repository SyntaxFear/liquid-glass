// Taken away in the middle of a press, a drag, an opening: any demo. ONLY=re PART=a/b
const path = require('path'), J = JSON.stringify
module.exports = async ({ open, ok, settle }) => {
  const p = await open('mid/Any', { nogl: true, height: 900 }); await p.addInitScript({ path: path.join(__dirname, 'meter.js') }); await p.addInitScript(() => { addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = 'body{min-height:2400px}'; document.head.append(s) }) }); await p.reload(); await settle(p, 1200)
  const names = await p.evaluate((re) => window.names.filter((n) => new RegExp(re).test(n)), process.env.ONLY || '.'); console.log(names.length, 'demos')
  await p.evaluate(() => { window.hits = 0; document.querySelector('#before').addEventListener('click', () => window.hits++) })
  const fine = async (n, what, x) => { await settle(p, 450); const y = await p.evaluate(() => ({ ...window.snap(), y: scrollY })); const bad = []
    await p.mouse.move(700, 600); await p.mouse.wheel(0, 300); await settle(p, 120); const s = await p.evaluate(() => scrollY); if (s <= y.y && s < 200) bad.push('the page does not scroll ' + y.y + '>' + s); await p.evaluate(() => scrollTo({ top: 0, behavior: 'instant' })); await settle(p, 40)
    const h = await p.evaluate(() => window.hits); const b = await p.locator('#before').boundingBox(); await p.mouse.click(b.x + 5, b.y + 5); await settle(p, 30); if ((await p.evaluate(() => window.hits)) !== h + 1) bad.push('a press on the page is lost')
    if (y.inert) bad.push('inert ' + y.inert); const nz = (h) => h.replace(/null/g, ''); if (nz(y.html) !== nz(x.html)) bad.push(x.html + ' > ' + y.html); const noise = /playwright|bound dispatch|auxclick listener|contextmenu listener|window \w+ listener/; { const l = y.ls.filter((e) => !noise.test(e)); for (const e of x.ls) { const i = l.indexOf(e); if (i >= 0) l.splice(i, 1) } if (l.length) bad.push('listeners ' + J(l.slice(0, 4))) } if (y.nodes > x.nodes + 2) bad.push(`nodes ${x.nodes}>${y.nodes}`); if (y.raf > 0) bad.push('raf')
    if (bad.length) ok(`${n} ${what}`, false, bad.join('; ').slice(0, 400)); return !bad.length }
  for (const n of names) { let good = 0; try {
    await p.evaluate((n) => window.demo(n), n); await settle(p, 700); await p.evaluate(() => window.demo(null)); await settle(p, 500); const x = await p.evaluate(() => window.snap())
    await p.evaluate((n) => window.demo(n), n); await settle(p, 700)
    const list = await p.evaluate(() => { const seen = new Set(), out = []; for (const e of document.querySelectorAll('main > div [role=slider],main > div input,main > div textarea,main > div [role=tab],main > div [role=radio],main > div button,main > div [role=option],main > div [role=region],main > div [role=separator],main > div [data-sortable-row],main > div tr,main > div a,main > div canvas,main > div img')) { const r = e.getBoundingClientRect(); const k = e.tagName + (e.getAttribute('role') || '') + (e.getAttribute('aria-haspopup') || '') + (e.hasAttribute('data-sortable-row') ? 's' : '') + (e.closest('[data-carousel-no-drag]') ? 'c' : ''); if (r.width < 4 || r.bottom < 0 || r.top > 880 || r.left < 0) continue; const c = [...seen].filter((s) => s === k).length; if (seen.has(k + '2')) continue; seen.add(seen.has(k) ? k + '2' : k); out.push([Math.round(r.left + Math.min(r.width / 2, 60)), Math.round(r.top + r.height / 2), k]) } return out.slice(0, 7) })
    await p.evaluate(() => window.demo(null)); await settle(p, 200)
    for (const [mx, my, k] of list) for (const how of ['drag', 'press']) {
      await p.evaluate((n) => window.demo(n), n); await settle(p, 420); await p.mouse.move(mx, my); await p.mouse.down()
      if (how === 'drag') { await p.mouse.move(mx + 9, my + 3); await p.mouse.move(mx + 30, my + 9); await settle(p, 40); await p.evaluate(() => window.demo(null)); await p.mouse.move(mx + 60, my + 20); await p.mouse.up() }
      else { await p.mouse.up(); await settle(p, 70); await p.evaluate(() => window.demo(null)); await p.mouse.move(mx + 20, my + 9) }
      if (await fine(n, `${how} on ${k}`, x)) good++
    } ok(`${n}: ${good}`, true) } catch (e) { ok(n, false, 'broke ' + e.message.slice(0, 200)); await p.mouse.up().catch(() => {}); await p.evaluate(() => window.demo(null)).catch(() => {}) } }
  await p.done()
}
