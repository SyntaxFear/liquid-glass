const D=__dirname
module.exports = async ({ open, ok, settle }) => {
  const foc = (p) => p.evaluate(() => { const a = document.activeElement; return a === document.body ? 'BODY' : `${a.tagName} ${(a.getAttribute('aria-label') || a.name || a.textContent).slice(0, 40)}` })
  const step = (n) => console.log('·', n)
  let p = await open('shop/Shop', { width: 1280, height: 860, nogl: true })
  await p.screenshot({ path: D + '/s1.png' })
  const btn = (t) => p.locator('[role=article]', { hasText: t }).locator('button').last()
  await btn('Oak chair').click(); await settle(p, 900); await btn('Reading lamp').click(); await settle(p, 900)
  console.log('lamp first', await btn('Reading lamp').innerText()); await settle(p, 2500); await btn('Reading lamp').click(); await settle(p, 1200); console.log('lamp 2nd', await btn('Reading lamp').innerText(), 'cart', await p.innerText('#cart'))
  await p.click('[aria-label="Keep Oak chair"]'); ok('like opens nothing', !(await p.$('[role=dialog]')))
  await p.click('text=Blue cushion', { force: true }); await settle(p, 900); ok('card press opens', await p.$('[role=dialog]'))
  const val = () => p.getAttribute('[role=dialog] [role=slider]', 'aria-valuetext')
  const a = await val(); await settle(p, 700); const b = await val(); console.log('auto', a, b)
  const fr = await p.locator('[role=dialog] img[alt="An oak chair"]').first().boundingBox().catch(() => null); console.log(fr)
  if (fr) { await p.mouse.move(fr.x + fr.width / 2, fr.y + fr.height / 2); await p.mouse.down(); await p.mouse.move(fr.x + fr.width / 2 + 60, fr.y + fr.height / 2, { steps: 6 }); await p.mouse.up() }
  await settle(p, 1200); const c = await val(); await settle(p, 600); ok('stops after hand', c === await val(), c)
  await p.click('text=Red'); await settle(p, 400); ok('angle stays with colour', c === await val(), await val())
  await p.click('[role=dialog] >> text=/^Back$/'); await settle(p, 1500); console.log('back', await val()); await p.screenshot({ path: D + '/s2.png' })
  await p.keyboard.press('Escape'); await settle(p, 700); console.log('focus after dialog', await foc(p))
  // menu -> open sheet
  await p.click('[aria-label^="Account"]'); await settle(p, 600); await p.screenshot({ path: D + '/s3.png' }); await p.click('text=Studio Beridze'); await settle(p, 900); console.log(await p.getAttribute('[aria-label^="Account"]', 'aria-label'), await foc(p))
  await p.click('[aria-label^="Account"]'); await settle(p, 500); await p.click('text=Your cart'); await settle(p, 1000); console.log('sheet focus', await foc(p))
  const co = p.locator('[role=dialog] [role=combobox]').first(); await co.click(); await settle(p, 500); await p.keyboard.type('uk'); await settle(p, 300); await p.keyboard.press('Enter'); await settle(p, 400); ok('uk', /United Kingdom/.test(await co.inputValue()), await co.inputValue())
  await p.click('form#pay button[type=submit]'); await settle(p, 700); console.log('need card', await foc(p), await p.innerText('[role=dialog]'))
  await p.keyboard.type('4000000000000002'); await p.keyboard.type('1234'); await p.keyboard.type('123'); await settle(p, 200); await p.keyboard.press('Enter'); await settle(p, 1300); console.log('refused', await p.innerText('#pay'), await foc(p)); await p.screenshot({ path: D + '/s4.png' })
  await p.click('#pay button[aria-haspopup=listbox]'); await settle(p, 600); await p.click('[role=option]:has-text("Visa 4242")'); await settle(p, 700); console.log('kept', await p.$$eval('#pay input', (e) => e.map((x) => [x.name, x.value, x.getAttribute('aria-invalid')].join(':'))))
  await p.click('form#pay button[type=submit]'); await settle(p, 900); await p.screenshot({ path: D + '/s5.png' }); console.log('canvas', await p.$$eval('body > canvas, canvas', (c) => c.length), await p.evaluate(() => JSON.stringify(window.sent))); await settle(p, 1500); await p.keyboard.press('Escape'); await settle(p, 900); console.log(await p.innerText('#orders'), await p.innerText('#cart'), await foc(p))
  await p.done()
}
