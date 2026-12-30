// The server's page: what is seen without a script, of what size, and alive.
const lib = require('../../../tools/scenes.cjs')
const size = () => Object.fromEntries([...document.querySelectorAll('[data-k]')].map((e) => { const b = e.firstElementChild?.getBoundingClientRect() ?? { width: 0, height: 0 }; return [e.dataset.k, [Math.round(b.width), Math.round(b.height), e.offsetHeight, e.innerText.replace(/\s+/g, ' ').trim()]] }))
if (require.main === module) lib.run('main', ['lay'], async ({ open, ok, browser, html, settle }) => {
  let p = await open('lay/Rig', { nogl: true }); const css = await p.evaluate(() => [...document.styleSheets].flatMap((s) => [...s.cssRules]).map((r) => r.cssText).join('')); await p.done()
  for (const js of [true, false]) { const c = await browser.newContext({ viewport: { width: 390, height: 900 }, javaScriptEnabled: js }), q = await c.newPage(); await q.setContent(`<!doctype html><style>${css}</style>${html['lay/Server']}`); await settle(q, 300)
    const no = js ? await q.evaluate(size) : null; if (!js) { await q.screenshot({ path: __dirname + '/ssr.png', fullPage: true }); await c.close(); continue } await c.close()
    p = await open('lay/Server', { nogl: true, width: 390, height: 900, ssr: true }); const yes = await p.evaluate(size); ok('no error', !(await p.evaluate(() => window.errs.length)), (await p.evaluate(() => window.errs.join())).slice(0, 500)); await p.screenshot({ path: __dirname + '/live.png', fullPage: true })
    for (const k in yes) { const a = no[k], b = yes[k]; const same = Math.abs(a[0] - b[0]) < 2 && Math.abs(a[2] - b[2]) < 2 && a[3] === b[3]; ok(k, same, same ? '' : JSON.stringify(a) + ' THEN ' + JSON.stringify(b)) } await p.done() }
}, { ssr: true })
