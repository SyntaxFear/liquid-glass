const { said, F, shot } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('shop/Shop', { nogl: true, width: 390, height: 844, touch: true, wait: 1200 }), L = console.log
  const b = (name) => p.getByRole('button', { name, exact: true }); await b('Accept all').tap(); await settle(p, 500)
  const c = p.getByRole('slider', { name: /Words of the reviews/ }); await c.scrollIntoViewIfNeeded(); await settle(p, 300); await p.evaluate(() => scrollBy(0, 200)); await settle(p, 200)
  const at = async (t) => p.evaluate((t) => { const e = [...document.querySelectorAll('*')].filter((e) => !e.children.length && e.textContent.trim() === t && e.getBoundingClientRect().width > 5 && getComputedStyle(e).fontSize > '1').map((e) => e.getBoundingClientRect()).filter((r) => r.height > 8)[0]; return [r => r, e.x + e.width / 2, e.y + e.height / 2].slice(1) }, t)
  await p.touchscreen.tap(...(await at('soft'))); await settle(p, 700); L(await said(p), await p.getByTestId('count').innerText()); await shot(p, 's5a')
  await p.getByRole('button', { name: /First/ }).or(p.getByRole('combobox', { name: /First/ })).first().tap(); await settle(p, 600); await p.getByRole('option', { name: 'The worst' }).tap(); await settle(p, 700); L('word after the select', await said(p), await p.getByTestId('count').innerText()); await shot(p, 's5b')
  await p.touchscreen.tap(...(await at('warm'))); await settle(p, 600); L(await said(p), await p.getByTestId('count').innerText()); await p.getByRole('radio', { name: 'Rust' }).tap(); await settle(p, 500); L('elsewhere', await said(p)); await shot(p, 's5c')
  await p.done()
  { const p = await open('shop/Shop', { width: 1280, height: 860, theme: 'dark', wait: 2500 }); await p.mouse.move(640, 330); await settle(p, 900); await shot(p, 's5d'); await p.mouse.move(5, 5); await p.evaluate(() => scrollTo(0, 640)); await settle(p, 900); const x = await p.getByRole('slider', { name: /Words of the reviews/ }).boundingBox(); await p.mouse.move(x.x + x.width / 2, x.y + 100); await settle(p, 1200); await shot(p, 's5e'); L(await said(p)); await p.done() }
}
