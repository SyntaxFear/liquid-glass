const { focus, pic, show, masonry, wide } = require('./lib.cjs'), J = JSON.stringify
module.exports = async ({ open, ok, settle }) => {
 for (const o of [{ width: 1280, height: 800 }, { width: 390, height: 844, touch: true, dir: 'rtl' }]) {
  let p = await open('shop/Shop', { nogl: true, ...o }); console.log('=====', o.width)
  const b = (n) => p.getByRole('button', typeof n === 'string' ? { name: n, exact: true } : { name: n }), act = (l) => o.touch ? l.tap() : l.click(), clean = (s) => s.replace(/0\s1\s2\s3\s4\s5\s6\s7\s8\s9/g, '#').replace(/\s+/g, ' ')
  const go = async (name) => { if (o.touch) { await act(b(/^Menu/)); await settle(p, 700); await act(p.getByRole('dialog').getByRole('link', { name, exact: true })) } else await act(p.getByRole('link', { name, exact: true }).first()); await settle(p, 700) }
  const say = async (n) => { console.log(n, '| focus', clean(await focus(p)), '|', J(await show(p)), await p.evaluate(() => Math.round(scrollY))); if (await wide(p) > 0) ok('width ' + n, false) }
  // like: twice fast, away while saving, a refusal while out of sight
  const lk = b(/^Like Reading lamp 3/); await act(lk); await act(lk); await act(lk); await settle(p, 1200); console.log('3 presses', clean(await lk.innerText()), await lk.getAttribute('aria-pressed'))
  await act(b(/^Like Ash shelf 4/)); await go('Orders'); await settle(p, 500); await go('Shop'); console.log('refused away', clean(await b(/^Like Ash shelf 4/).innerText()), await b(/^Like Ash shelf 4/).getAttribute('aria-pressed'))
  // page gets shorter under back to top
  await p.evaluate(() => scrollTo(0, 1500)); await settle(p, 500); console.log('btt', await b('Back to top').count()); 
  await p.evaluate(() => scrollTo(0, 0)); await settle(p, 500); if (!(await p.getByRole('option').count())) { await act(p.locator('main button', { hasText: /All kinds/ }).first()); await settle(p, 500) } await act(p.getByRole('option', { name: 'Cloth' })); await settle(p, 900); await p.evaluate(() => scrollTo(0, 99999)); await settle(p, 700); await act(b(/^(Dark|Light) page/)); await settle(p, 500); await say('foot dark'); console.log(J(await masonry(p))); await pic(p, 'x' + o.width)
  await act(b('Back to top')).catch((e) => console.log('no btt', e.message.slice(0, 80))); await settle(p, 1500); await say('up')
  // cart: three things, two bins at once, then both undone; type then check out at once
  for (const n of ['Linen throw 2', 'Wool rug 5', 'Oak stool 1']) if (await b('Add ' + n).count()) await act(b('Add ' + n)); await act(b(/^Bag/)); await settle(p, 900)
  const cart = p.getByRole('region', { name: 'Bag' }); console.log(clean(await cart.innerText()).slice(0, 120))
  const f = p.getByRole('dialog').locator('input').first(); await f.fill('7'); await act(b('Check out')); await settle(p, 1200); console.log('typed 7, refused', clean(await cart.innerText()).slice(0, 200)); await say('refused')
  await act(b(/Check out/)); await settle(p, 2300); await say('paid'); console.log(clean(await p.locator('[data-o]').innerText()))
  const dl = p.locator('[data-o] button').first(), nm = async (n) => console.log(n, await dl.getAttribute('aria-label'), await focus(p), J(await p.evaluate(() => window.L)))
  await act(dl); await settle(p, 400); await go('Shop'); await go('Orders'); await nm('left'); const [d] = await Promise.all([p.waitForEvent('download'), act(dl)]); await settle(p, 500); console.log(d.suggestedFilename()); await nm('done'); await act(p.getByLabel('Server down')); await act(dl); await settle(p, 1500); await nm('failed'); await act(p.getByLabel('Server down')); await act(dl); await settle(p, 1500); await nm('again'); await pic(p, 'y' + o.width)
  await act(b(/^Account/)); await settle(p, 600); await act(p.getByRole('menuitemradio', { name: /Ivo/ })); await settle(p, 600); await say('Ivo'); await p.done()
 }
}
