module.exports = async ({ open, ok, settle }) => { const p = await open('two/Run', { nogl: true, width: 390, height: 844, touch: true, timeout: 4000 }); await p.locator('[data-glass-item-press]').nth(2).tap(); await settle(p, 300)
  const b = p.getByRole('button', { name: 'More Bridge' }); try { await b.tap() } catch (e) { console.log(e.message.slice(0, 2500)) }
  await b.scrollIntoViewIfNeeded(); const r = await b.boundingBox(); console.log(JSON.stringify(r), await p.evaluate(([x, y]) => document.elementsFromPoint(x, y).slice(0, 4).map((e) => e.outerHTML.slice(0, 150)), [r.x + r.width / 2, r.y + r.height / 2]))
  await p.touchscreen.tap(r.x + r.width / 2, r.y + r.height / 2); await settle(p, 600); ok('menu', await p.getByRole('menuitem').count() > 0) ; await p.done() }
