process.env.DIR = __dirname
const lib = require('/home/user/liquid-glass/.work/tools/scenes.cjs')
lib.run(process.env.TREE || 'main', ['ga'], async ({ open, ok, settle, browser, html }) => {
  let p = await open('ga/G', { nogl: true, width: 390, height: 500 }); const css = await p.evaluate(() => [...document.styleSheets].flatMap((s) => [...s.cssRules]).map((r) => r.cssText).join('')); await p.done()
  for (const width of [390, 500, 1000]) { const cx = await browser.newContext({ viewport: { width, height: 500 } }), q = await cx.newPage(); await q.setContent(`<!doctype html><style>${css}</style><body>${html['ga/G']}`); const a = await q.locator('[data-after]').evaluate((e) => e.getBoundingClientRect().top); await cx.close(); p = await open('ga/G', { nogl: true, width, height: 500, ssr: true }); const b = await p.locator('[data-after]').evaluate((e) => e.getBoundingClientRect().top); ok(`${width}: as high before its script as after`, Math.abs(a - b) < 1, `${a} -> ${b}`); ok('hydrates', !(await p.evaluate(() => window.errs.length))); await p.done() }
  if (process.env.PATCH) return
  for (const touch of [false, true]) for (const [c, fx, fy] of [['tl', 0.02, 1], ['bl', 0.02, 0], ['mid', 0.5, 0.5], ['tr', 1, 0], ['br', 1, 1], ['past', 1, 0.5, 5]].slice(0, touch ? 0 : 9)) {
    p = await open('ga/G', { nogl: true, touch, width: 800, height: 400 }); await p.evaluate(() => { window.said = [] }); const r = await p.locator('rect[data-mark="bar"][data-one="1"]').boundingBox(), past = c === 'past' ? 4 : 0, x = r.x + 1 + fx * (r.width - 2) + past, y = r.y + 1 + fy * (r.height - 2), day = r.width / 10
    await p.mouse.move(x, y); await settle(p, 100); const cur = await p.locator('[aria-label="The house"]').first().evaluate((e) => e.style.cursor); await p.mouse.down(); await p.mouse.move(x + day, y, { steps: 5 }); await p.mouse.move(x + 2 * day, y, { steps: 5 }); await p.mouse.up(); await settle(p, 200); console.log(c, cur, (await p.evaluate(() => window.said)).join(' | ')); await p.done()
  }
  p = await open('ga/Column', { nogl: true, touch: true, width: 390, height: 400 }); console.log('column', await p.evaluate(() => { const b = document.querySelector('[data-box]'); return [b.scrollHeight, b.scrollWidth, b.clientWidth, [...b.children].map((e) => e.offsetHeight)].join(' ') })); await p.done()
}, { ssr: true })
