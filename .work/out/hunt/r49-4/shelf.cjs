const { kit } = require('./lib.cjs')
module.exports = async (x) => { const { ok } = x
 for (const how of ['Page', 'Sheet', 'Dialog']) { const p = await kit(x, 'Shelf', how); const A = p.inn.getByRole('button', { name: /add/i }), H = p.inn.getByRole('button', { name: /^Like/ })
  console.log(how, 'columns', await p.inn.locator('article,[data-slot=card],li').count(), await A.count(), await H.count())
  for (const i of [0, 1, 2, 3]) { const h = H.nth(i); await h.scrollIntoViewIfNeeded(); let [X, Y] = await p.mid(h); await p.hold(X, Y, i ? 60 : 500, 150); if (i === 3) await p.hold(X, Y, 60, 60); const a = A.nth(i); [X, Y] = await p.mid(a); await p.hold(X, Y, i ? 60 : 500, 250); await p.hold(X, Y, 60, 1300); console.log(how, i, await p.log(), '| pressed', await h.getAttribute('aria-pressed'), '| shut', await p.shut(), await p.evaluate(() => location.hash)) }
  await p.pic('shelf-' + how); const l = p.inn.getByRole('link').nth(2); await l.scrollIntoViewIfNeeded(); const [X, Y] = await p.mid(l); const y = await p.y(), s = await p.scrollers(); await p.drag(X, Math.min(Y, 600), 0, -150); console.log(how, 'over a card', y, await p.y(), s, await p.scrollers(), await p.evaluate(() => location.hash), await p.log(), await p.shut())
  const [c, d] = await p.mid(p.inn.locator('img').nth(1)).catch(() => [0, 0]); console.log('at the picture', await p.at(c, d)); await p.done() } }
