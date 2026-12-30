process.env.DIR = __dirname
const lib = require('/home/user/liquid-glass/.work/tools/scenes.cjs')
const want = process.argv.slice(2), theme = process.env.THEME || 'light'
lib.run('main', ['comps'], async ({ open, ok, browser, html, settle }) => {
  let p = await open('comps/Pviewer', { nogl: true }); const css = await p.evaluate(() => [...document.styleSheets].flatMap((s) => [...s.cssRules]).map((r) => r.cssText).join('')); await p.done()
  for (const c of want) for (const width of [390, 1000]) {
    const cx = await browser.newContext({ viewport: { width, height: 700 }, javaScriptEnabled: true }), q = await cx.newPage()
    await q.setContent(`<!doctype html><html data-theme="${theme}"><meta name=viewport content="width=device-width"><style>${css}</style><body class="bg-stage"><div id=root>${html['comps/P' + c]}</div>`)
    const m = (x) => x.evaluate(() => { const e = document.querySelector('[data-p]'); return 'h' + e.offsetHeight + ' y' + Math.round(document.querySelector('[data-after]').getBoundingClientRect().top) + ' sw' + document.documentElement.scrollWidth + ' words ' + e.innerText.replace(/\s+/g, ' ').slice(0, 260) })
    console.log(c, width, 'server', await m(q)); await q.screenshot({ path: `${__dirname}/s-${c}-${width}-a.png` }); await cx.close()
    p = await open('comps/P' + c, { width, height: 700, ssr: true, theme })
    console.log(c, width, 'alive ', await m(p)); ok(c + ' no hydration error', !(await p.evaluate(() => window.errs.length)), await p.evaluate(() => window.errs.join())); await p.screenshot({ path: `${__dirname}/s-${c}-${width}-b.png` }); await p.done()
  }
}, { ssr: true })
