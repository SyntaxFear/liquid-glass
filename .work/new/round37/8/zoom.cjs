module.exports = async ({ open, ok, settle }) => {
  const run = async (p, name, rtl) => {
    const at = async (sel, share) => { const b = await p.locator(sel).first().boundingBox(); return [b.x + b.width * share, b.y + b.height / 2] }
    const got = () => p.evaluate(() => window.got())
    const box = '#box [role=slider], #box input[type=range]'
    const area = await p.locator('#box [role=slider],#box input[type=range]').first().evaluateHandle((e) => { let x = e; while (x.getBoundingClientRect().width < 200) x = x.parentElement; return x }); const A = await area.asElement().boundingBox()
    const y = A.y + A.height / 2, X = (s) => A.x + A.width * (rtl ? 1 - s : s), s0 = await p.locator(box).first().boundingBox()
    await p.mouse.move(X(0.12), y); await p.mouse.down(); await p.mouse.move(X(0.5), y, { steps: 6 }); await p.mouse.move(X(0.7), y, { steps: 6 }); await settle(p, 200); await p.mouse.up(); await settle(p, 250); const v = (await got()).v
    const [sx, sy] = await at('[data-sw] button', rtl ? 0.72 : 0.28); const w = (await p.locator('[data-sw] button').first().boundingBox()).width; await p.mouse.move(sx, sy); await p.mouse.down(); await p.mouse.move(sx + (rtl ? -1 : 1) * w * 0.5, sy, { steps: 6 }); await p.mouse.up(); await settle(p, 300); const on = (await got()).on
    const r = {}
    for (const g of ['Range', 'Bar']) { const l = p.locator(`#box [aria-label=${g}]`).first(); const c = async (t) => { const b = await l.getByText(t, { exact: true }).first().boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2] }; const [a, z] = [await c('Day'), await c('Month')]; await p.mouse.move(...a); await p.mouse.down(); await p.mouse.move(z[0], z[1], { steps: 10 }); await settle(p, 500); await p.mouse.up(); await settle(p, 400); r[g] = (await got())[g === 'Bar' ? 'b' : 't'] }
    return { v, on, ...r }
  }
  let base
  for (const [name, css, dir] of [['plain', '', 'ltr'], ['rtl', '', 'rtl'], ['css zoom .8', 'zoom:.8', 'ltr'], ['css zoom 1.5', 'zoom:1.5', 'ltr'], ['scale .7 rtl', 'scale:.7;transform-origin:100% 0', 'rtl'], ['scale .7 in a scrolled box', 'S', 'ltr']].filter(([n]) => !process.env.ONLY || process.env.ONLY.split(',').includes(n))) {
    const p = await open('zoom/Page', { timeout: 60000, nogl: !process.env.GL, dir, width: 900, height: 700 })
    await p.evaluate((c) => { const b = document.getElementById('box'); if (c === 'S') { b.style.cssText = 'scale:.7;transform-origin:0 0;margin-top:300px;margin-bottom:900px'; const m = document.getElementById('m'); m.style.cssText = 'height:400px;overflow:auto'; m.scrollTop = 260 } else b.style.cssText = c }, css); await settle(p, 500)
    try { const r = await run(p, name, false); base ??= r; ok(name, Math.abs(r.v - base.v) <= 1 && r.on && r.Range === 'Month' && r.Bar === 'Month', JSON.stringify(r)) } catch (e) { ok(name, false, e.message.slice(0, 300)) } await p.done()
  }
  if (process.env.ONLY) return
  const p = await open('zoom/Pane', { nogl: true, width: 900, height: 700 })
  await p.evaluate(() => window.open_(true)); await settle(p, 90); const r = await run(p, 'dialog', false); ok('a dialog still growing', Math.abs(r.v - base.v) <= 4 && r.on, JSON.stringify(r)); await p.done()
}
