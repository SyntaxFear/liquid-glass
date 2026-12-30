process.env.DIR = __dirname
const lib = require('/home/user/liquid-glass/.work/tools/scenes.cjs')
lib.run('main', ['ch', 'comps'], async ({ open, ok, settle }) => {
  let p
  const all = async (n, width) => { const p = await open('ch/' + n, { nogl: true, width, height: 2200 }); await settle(p, 800); await p.screenshot({ path: `${__dirname}/ch-${n}-${width}.png` }); await p.done() }
  await all('Type', 420); await all('TypeG', 420); await all('Empty', 700)
  for (const touch of [false, true]) { p = await open('ch/Tap', { nogl: true, touch, width: 420, height: 800 }); const to = (x, y) => (touch ? p.touchscreen.tap(x, y) : p.mouse.move(x, y)), said = () => p.evaluate(() => { const s = window.said ?? []; window.said = []; return s.join(',') })
    for (const sel of ['[data-at^="t "]', '[data-word]']) for (const el of await p.locator(sel).all()) { const r = await el.boundingBox(), out = []; for (const [x, y] of [[2, 2], [r.width - 2, 2], [2, r.height - 2], [r.width - 2, r.height - 2], [r.width / 2, r.height / 2]]) { await (touch ? p.touchscreen.tap(2, 790) : p.mouse.move(2, 790)); await settle(p, 60); await said(); await to(r.x + x, r.y + y); await settle(p, 160); out.push(await said()) } console.log(touch, (await el.innerText()).replace(/\s+/g, ' '), JSON.stringify(out)) } await p.done() }
  p = await open('ch/Shown', { nogl: true, width: 420, height: 500 }); const v = []; for (const n of ['One', 'Two', 'Three', 'One']) { await p.getByRole('tab', { name: n }).or(p.getByRole('radio', { name: n })).first().click(); await settle(p, 700); v.push(await p.evaluate(() => [...document.querySelectorAll('[data-at],[data-word],svg rect,svg path')].filter((e) => e.getBoundingClientRect().width > 20).length)) } console.log('shown', v.join()); await p.done()
})
