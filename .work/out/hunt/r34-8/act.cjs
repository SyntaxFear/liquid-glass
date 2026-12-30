const J = JSON.stringify
module.exports = async ({ open, ok, settle }) => {
  const out = (p) => p.locator('output').textContent(), log = (p) => p.evaluate(() => { const l = window.log || []; window.log = []; return l })
  const spot = async (p, name, f, g = 0.5) => { const b = await p.getByRole('slider', { name }).boundingBox(); return [b.x + b.width * f, b.y + b.height * g] }
  for (const scene of ['Slid', 'Native']) {
    // mouse
    let p = await open('act/' + scene, { nogl: true })
    const track = async (p) => { const b = scene === 'Native' ? await p.locator('input[type=range]').last().boundingBox() : await p.evaluate(() => { const r = document.querySelector('[data-r]').getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height } }); return b }
    let b = await track(p); console.log(scene, J(b))
    await p.mouse.move(b.x + b.width * 0.9, b.y + b.height / 2); await p.mouse.down(); await p.mouse.up(); await settle(p, 300)
    ok(scene + ' mouse: a press on the slider reads there', +(await out(p)) >= 9, `${await out(p)} ${J(await log(p))}`)
    await p.mouse.move(...(await spot(p, 'Nights', 0.3))); await settle(p, 100); console.log(' over chart', await out(p)); b = await track(p)
    await p.mouse.move(b.x + b.width * 0.7, b.y + b.height / 2); console.log(' left', await out(p)); await p.mouse.down(); await p.mouse.up(); await settle(p, 300)
    ok(scene + ' mouse: again after the chart was read', +(await out(p)) >= 6, `${await out(p)} ${J(await log(p))}`)
    // keys in chart then mouse on slider
    await p.getByRole('slider', { name: 'Nights' }).focus(); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight'); console.log(' keys', await out(p)); await log(p)
    await p.mouse.move(b.x + b.width * 0.2, b.y + b.height / 2); await p.mouse.down(); await p.mouse.up(); await settle(p, 300)
    ok(scene + ' chart read by keys, then a press on the slider', ['1', '2', '3'].includes(await out(p)), `${await out(p)} ${J(await log(p))}`)
    await p.getByRole('slider', { name: 'Nights' }).focus(); await p.keyboard.press('ArrowRight'); await p.keyboard.press('Tab'); await p.keyboard.press('ArrowRight'); await settle(p, 200); console.log(' keys then Tab, arrow', await out(p), J(await log(p)))
    await p.done()
    p = await open('act/' + scene, { nogl: true, touch: true }); b = await track(p)
    await p.touchscreen.tap(b.x + b.width * 0.8, b.y + b.height / 2); await settle(p, 300); ok(scene + ' finger: tap on slider', +(await out(p)) >= 8, `${await out(p)} ${J(await log(p))}`)
    await p.touchscreen.tap(...(await spot(p, 'Nights', 0.3))); await settle(p, 400); console.log(' tap chart', await out(p)); await log(p)
    await p.touchscreen.tap(b.x + b.width * 0.8, b.y + b.height / 2); await settle(p, 400); ok(scene + ' finger: chart tapped, then the slider', +(await out(p)) >= 8, `${await out(p)} ${J(await log(p))}`)
    await p.done()
  }
  for (const s of ['Pair', 'Three', 'Candle']) for (const o of [{}, { dir: 'rtl' }]) {
    const [A, B] = s === 'Pair' ? ['Nights', 'Guests'] : s === 'Three' ? ['Ring', 'Fun'] : ['Coffee', 'Radar']
    let p = await open('act/' + s, { nogl: true, height: 1000, ...o }); const w = s + (o.dir ?? '')
    const at = async (n) => (s === 'Three' && n === 'Ring') || n === 'Radar' ? await spot(p, n, 0.72, 0.2) : await spot(p, n, 0.4, 0.5)
    await p.mouse.move(...(await at(A))); await settle(p, 200); const a = await out(p); await p.mouse.move(...(await at(B)), { steps: 5 }); await settle(p, 200); const b = await out(p); await p.mouse.move(2, 2); await settle(p, 200); ok(w + ' mouse from one to the other, and away', a !== 'null' && b !== 'null' && (await out(p)) === 'null', J([a, b, await out(p)]))
    await p.getByRole('slider', { name: A }).focus(); await p.keyboard.press('ArrowRight'); const c = await out(p); await p.keyboard.press('Tab'); await settle(p, 150); const d = await out(p); await p.keyboard.press('ArrowRight'); const e = await out(p); await p.keyboard.press('Escape'); const f = await out(p); ok(w + ' keys', c !== 'null' && e !== 'null' && f === 'null', J([c, d, e, f])); await p.keyboard.press('ArrowRight'); await p.keyboard.press('Shift+Tab'); await settle(p, 150); console.log('  back', await out(p)); await p.done()
    p = await open('act/' + s, { nogl: true, height: 1000, touch: true, ...o }); const r = []
    for (const n of [A, B, A, B]) { await p.touchscreen.tap(...(await at(n))); await settle(p, 350); r.push(await out(p)) } await p.touchscreen.tap(700, 5); await settle(p, 250); r.push(await out(p)); ok(w + ' finger', r.slice(0, 4).every((x) => x !== 'null') && r[4] === 'null', J(r)); await p.done()
  }
  const p = await open('act/Solo', { nogl: true, touch: true }); await p.touchscreen.tap(...(await spot(p, 'Nights', 0.5))); await settle(p, 300); await p.evaluate(() => (window.log = [])); await p.touchscreen.tap(300, await p.evaluate(() => { const r = document.querySelector('[data-r]').getBoundingClientRect(); return r.y + r.height / 2 })); await settle(p, 300); console.log('solo', J(await log(p))); await p.done()
}
