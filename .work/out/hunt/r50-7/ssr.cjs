const S = require('/home/user/liquid-glass/.work/tools/scenes.cjs')
S.run('main', ['a', 'b', 'c', 'e'], async ({ open, ok, html, settle }) => {
  for (const s of ['e/Grid', 'b/Zone', 'b/Center', 'c/Spaces', 'c/Scatter', 'a/Batt', 'a/Polls', 'a/Cloud', 'b/Scroll']) { ok('server ' + s, !html[s].startsWith('ERROR'), html[s].slice(0, 200)); const p = await open(s, { ssr: true, nogl: true, wait: 1200 }); const e = await p.evaluate(() => window.errs); ok('hydrates ' + s, !e.length, JSON.stringify(e)); await p.done() }
  const p = await open('e/Grid', { nogl: true }); await p.evaluate((h) => { document.getElementById('root').outerHTML = '<div id="still">' + h + '</div>' }, html['e/Grid']); await settle(p, 200); console.log(JSON.stringify(await p.evaluate(() => [...document.querySelectorAll('[role=listitem]')].map((e) => { const r = e.getBoundingClientRect(); return [Math.round(r.x), Math.round(r.y)] })))); await p.done()
}, { ssr: true })
