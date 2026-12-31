const { finger, shot, tree } = require('./lib.cjs'.replace('./', '/home/user/liquid-glass/.work/out/hunt/r50-6/'))
module.exports = async ({ open, ok, settle }) => {
  const said = (p) => p.evaluate(() => { const s = (window.said ?? []).join(' '); window.said = []; return s })
  const names = (p) => p.locator('[role=tab]').evaluateAll((a) => a.map((e) => (e.getAttribute('aria-label') ?? e.innerText) + (e.getAttribute('aria-selected') === 'true' ? '*' : '') + ':' + Math.round(e.getBoundingClientRect().width)).join(' | '))
  let p
  p = await open('a1/Quotes', { width: 1100, height: 900, theme: 'dark', wait: 2500 }); await shot(p, 'testi'); console.log(await tree(p))
  const more = p.getByRole('button', { name: 'Read more' }); await more.click(); await settle(p, 700); console.log(await p.locator('#q2 button:not([role])').innerText(), await p.locator('figcaption').evaluateAll((a) => a.map((e) => Math.round(e.getBoundingClientRect().bottom)).join())); console.log(await p.locator('blockquote p').evaluateAll((a) => a.map((e) => getComputedStyle(e).quotes + getComputedStyle(e, '::before').content).join()))
  await p.done()
}
