const D = __dirname
module.exports = async ({ open, ok, settle }) => {
  const act = (p) => p.evaluate(() => { const a = document.activeElement; return a ? `${a.tagName} ${a.getAttribute('aria-label') || a.textContent.slice(0, 40)}` : 'none' })
  const p = await open('shop2/Shop', { nogl: true, width: 390, height: 844, touch: true, timeout: 20000 })
  const c = await p.context().newCDPSession(p)
  const drag = async (x, y, dx, dy, hold = 0, steps = 10) => { await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }); await settle(p, hold || 16); for (let i = 1; i <= steps; i++) { await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x + dx * i / steps, y: y + dy * i / steps }] }); await settle(p, 16) } await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }) }
  // the page scrolls over the magnifier, and a held finger brings the lens
  await drag(190, 260, 0, -160); await settle(p, 700); ok('page scrolls from the picture', await p.evaluate(() => scrollY) > 60, await p.evaluate(() => scrollY)); await p.evaluate(() => scrollTo(0, 0)); await settle(p, 300)
  await p.getByRole('button', { name: 'Add to cart' }).first().tap(); await settle(p, 400)
  await p.getByText('rug', { exact: true }).first().tap(); await settle(p, 300); await p.getByRole('button', { name: 'Add to cart' }).first().tap(); await settle(p, 500)
  await p.getByRole('button', { name: /^Cart/ }).tap(); await settle(p, 900)
  const s = p.getByRole('dialog', { name: 'Cart' }), row = await s.getByText('Enamel mug').boundingBox(), sb = await s.boundingBox()
  await drag(300, row.y + 8, -90, 0); await settle(p, 600); await p.screenshot({ path: `${D}/swipe.png` })
  ok('sheet stays', Math.abs((await s.boundingBox()).x - sb.x) < 2); const del = s.getByRole('button', { name: /^Remove$/ }); console.log('uncovered', await del.count())
  await drag(330, row.y + 8, -300, 0); await settle(p, 1500); ok('swiped mug is gone, rug stays', await s.getByText('Enamel mug').count() === 0 && await s.getByText('Wool rug').count() === 1, await s.innerText())
  // written number, then at once Check out
  const n = s.locator('input').first(); await n.tap(); await n.fill('12'); await s.getByRole('button', { name: 'Check out' }).tap(); await settle(p, 300); ok('12 rugs', await p.evaluate(() => items[0]?.quantity) === 12, await p.evaluate(() => JSON.stringify(q)))
  await settle(p, 2200); ok('paid and shut', await s.count() === 0); console.log('focus', await act(p))
  // a second purchase, away in the middle
  await p.evaluate(() => scrollTo(0, 0)); await p.getByRole('button', { name: 'Add to cart' }).first().tap(); await settle(p, 500); await p.getByRole('button', { name: /^Cart/ }).tap(); await settle(p, 900)
  const r2 = await s.getByText('Wool rug').boundingBox(); await drag(120, 700, 260, 0); await settle(p, 900); ok('a pull to the side shuts the sheet', await s.count() === 0)
  await p.getByRole('button', { name: /^Cart/ }).tap(); await settle(p, 900); ok('open again, one rug', await s.getByText('Wool rug').count() === 1)
  await s.getByRole('button', { name: 'Remove Wool rug' }).tap(); await settle(p, 1200); ok('it says empty', /empty/i.test(await s.innerText()), await s.innerText()); await p.screenshot({ path: `${D}/empty.png` })
  await p.done()
}
