module.exports = async (x) => { const { open, ok, settle } = x, { tap, swipe } = require('./lib.cjs')(x)
  const p = await open('a/Flats', { nogl: true, touch: true, width: 390, height: 800 })
  const inFront = (name) => p.locator('[data-flat]:not([inert] *)').getByRole('button', { name, exact: true })
  const hit = async (l) => { const b = await l.boundingBox(); return p.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); return e.closest('[data-slot]')?.dataset.slot + ' ' + e.textContent.slice(0, 30) }, [b.x + b.width / 2, b.y + b.height / 2]) }
  await tap(p, inFront('Keep')); await settle(p, 600); const k = p.getByRole('radio', { name: 'Kept' }).or(p.getByRole('tab', { name: 'Kept' })).first(); console.log('over the tab:', await hit(k)); await settle(p, 6500); console.log('later:', await hit(k)); await tap(p, k); await settle(p, 600)
  ok('kept shown', await p.locator('[data-flat]').count() === 1, await p.locator('[data-flat]').count() + '')
  await tap(p, p.getByRole('radio', { name: 'New' }).or(p.getByRole('tab', { name: 'New' })).first()); await settle(p, 500); for (let i = 0; i < 4; i++) { await tap(p, inFront('Keep')); await settle(p, 500) } await settle(p, 7000); const b = p.getByRole('button', { name: 'Start again' }); console.log(await hit(b)); await tap(p, b); await settle(p, 800); ok('again by finger', await p.locator('[data-flat]').count() === 3); await swipe(p, p.locator('[data-flat]:not([inert] *) h3'), -240); await settle(p, 700); ok('swiped', await p.locator('[data-at]').textContent() === '1'); await p.done()
}
