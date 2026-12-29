const { run } = require('/home/user/liquid-glass/.work/tools/scenes.cjs'), fs = require('fs')
const names = [...fs.readFileSync(__dirname + '/demos.tsx', 'utf8').matchAll(/as (\w+)/g)].map((m) => m[1])
run('main', ['demos'], async ({ open, ok, html }) => {
  for (const n of names) {
    const d = 'demos/' + n; ok(n + ' server', !/^ERROR/.test(html[d]), html[d].slice(0, 300))
    const p = await open(d, { ssr: true, nogl: true, wait: 500, zone: 'America/Los_Angeles' })
    const e = await p.evaluate(() => errs); ok(n + ' hydrates', !e.length && !p.errs.length, [e, p.errs].flat().slice(0, 2)); await p.done()
  }
  // Sizes: 200 % text, 240 px, a zoomed window; the page never wider, nothing pressable without a name
  for (const n of names) for (const [w, big, dir] of [[320, false, 'ltr'], [390, true, 'rtl']]) {
    const p = await open('demos/' + n, { nogl: true, width: w, height: 760, dir, wait: 200, quiet: true }); if (big) await p.addStyleTag({ content: 'html{font-size:32px}' }); await p.waitForTimeout(400)
    const r = await p.evaluate(() => ({ wide: document.documentElement.scrollWidth - innerWidth, noname: [...document.querySelectorAll('button,a,input,[role=slider]')].filter((e) => e.offsetParent && !e.closest('[aria-hidden]') && !(e.getAttribute('aria-label') || e.getAttribute('aria-labelledby') || e.textContent.trim() || e.labels?.length || e.type === 'hidden' || e.ariaHidden)).map((e) => e.outerHTML.slice(0, 80)) }))
    ok(`${n} ${w}${big ? ' 200% rtl' : ''}`, r.wide <= 0 && !r.noname.length, JSON.stringify(r)); await p.done()
  }
}, { ssr: true })
