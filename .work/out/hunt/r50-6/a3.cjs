const { finger, shot, tree } = require('/home/user/liquid-glass/.work/out/hunt/r50-6/lib.cjs')
module.exports = async ({ open, ok, settle }) => {
  const said = (p) => p.evaluate(() => { const s = (window.said ?? []).join(' '); window.said = []; return s })
  const foc = (p) => p.evaluate(() => { const e = document.activeElement, l = e.getAttribute('aria-labelledby'); return e.tagName + ' ' + (l ? l.split(' ').map((i) => document.getElementById(i)?.getAttribute('aria-label') ?? document.getElementById(i)?.innerText ?? document.getElementById(i)?.textContent).join(' ') : e.getAttribute('aria-label') ?? e.innerText.slice(0, 40)) })
  let p

  p = await open('a3/Shop', { width: 390, height: 900, touch: true, wait: 2500, theme: 'dark', quiet: true }); let f = await finger(p); await shot(p, 'cart'); await f.on(p.getByRole('button', { name: 'Code' })); await settle(p, 1200); console.log('total', (await tree(p)).split('Spring')[1]); await f.on(p.getByRole('button', { name: 'Check out' })); await settle(p, 250); console.log(await p.getByRole('button', { name: /One moment|Check out/ }).innerText(), 'inert', await p.locator('[inert]').count()); await settle(p, 900); console.log(await p.locator('button').last().innerText()); { const m = await f.mid(p.getByRole('button', { name: 'Remove Card' })); await f.tap(m[0], m[1]); await f.tap(m[0], m[1]) } await settle(p, 1400); console.log(await said(p), await p.getByText('Card').count()); await f.on(p.locator('button').last()); await settle(p, 1800); console.log(await tree(p)); await p.done()
  p = await open('a3/Summary', { nogl: true }); console.log((await tree(p)).slice(-600), await p.locator('[role=region]').first().evaluate((e) => e.offsetHeight)); await p.done()
}
