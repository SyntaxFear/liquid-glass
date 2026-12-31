module.exports = async ({ go, ok, settle, HOW }) => {
  for (const how of HOW) {
    const p = await go(`Coupon&how=${how}`, { rate: how === 'now' ? 6 : 4 }); const ap = p.getByRole('button', { name: /Apply|Checking|Applied|Not valid/ })
    await ap.nth(0).dblclick(); await settle(p, 200); await ap.nth(1).focus(); await p.keyboard.press('Enter'); await p.keyboard.press('Enter'); await settle(p, 1700)
    ok(`${how}: each asked once, both taken`, JSON.stringify(await p.said()) === '["HELLO20",true,"LEAVES"]' && (await p.locator('main').innerText()).match(/Applied/g)?.length === 2, JSON.stringify(await p.said()) + (await p.locator('main').innerText()).replace(/\n/g, '|'))
    await p.evaluate(() => { window.said = []; window.code('OTHER') }); await settle(p, 600); console.log(how, (await p.locator('main').innerText()).replace(/\n/g, '|')); await p.done()
    const r = await go(`Coupon&how=${how}`); const b = r.getByRole('button', { name: /Apply|Checking|Applied|Not valid/ }).first()
    await r.evaluate(() => (window.answer = false)); await b.click(); await settle(r, 900); ok(`${how}: refused says so`, /Not valid/.test(await r.locator('main').innerText()), (await r.locator('main').innerText()).replace(/\n/g, '|'))
    await r.evaluate(() => (window.answer = true)); await settle(r, 2500); await b.click(); await r.evaluate(() => window.wait()); await settle(r, 700); await r.evaluate(() => window.come()); await settle(r, 1500)
    ok(`${how}: answer while it was out of sight`, await r.v() === true && /Applied/.test(await r.locator('main').innerText()), (await r.locator('main').innerText()).replace(/\n/g, '|')); await r.done()
  }
  const g = await go('Coupon', { rate: 4 }); await g.getByRole('button', { name: 'Apply' }).first().click(); await g.evaluate(() => window.leave(false)); await settle(g, 900); ok('taken away while it asks: quiet', !g.errs.length); await g.done()
}
