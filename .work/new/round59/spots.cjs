module.exports = async ({ open, ok, settle }) => {
  const y = (p) => p.evaluate(() => Math.round(scrollY))
  let p = await open('spots/Auto'); await p.mouse.move(200, 400); await settle(p, 300); await p.evaluate(() => scrollTo(0, 1800)); await settle(p, 300); const a = await y(p); await settle(p, 5000); ok('a page that opens it by itself pulls nobody back', a > 1000 && (await y(p)) === a, [a, await y(p), await p.evaluate(() => [document.documentElement.scrollHeight, document.activeElement.tagName])]); await p.done()
  p = await open('spots/First'); await settle(p, 1200); ok('open from the start: the page stays at its top', (await y(p)) === 0, await y(p)); await p.done()
  for (const how of ['click', 'key']) { p = await open('spots/List', { width: 390 }); const b = p.getByRole('button', { name: 'Show the lamp' }); await b.scrollIntoViewIfNeeded(); if (how === 'click') await b.click(); else { await b.focus(); await p.keyboard.press('Enter') } await settle(p, 1500)
    const r = await p.getByRole('dialog').boundingBox(); const h = await p.evaluate(() => innerHeight); ok(`${how}: its card is in the window`, r && r.y >= 0 && r.y + r.height <= h, r); await p.done() }
}
