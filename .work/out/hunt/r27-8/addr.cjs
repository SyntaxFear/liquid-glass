module.exports = async ({ open, ok, settle }) => {
  const shown = (p) => p.evaluate(() => [...document.querySelectorAll('[data-slot=field]')].filter((f) => f.querySelector('[data-shown]')).map((f) => (f.dataset.address ?? f.dataset.name) + ':' + [...f.querySelectorAll('[role=alert],[data-shown] span')].map((x) => x.textContent).find(Boolean)))
  let p = await open('addr/Next', { nogl: true, height: 1100 })
  await p.click('text=Clear'); await settle(p, 400); console.log('clear untouched', await shown(p))
  await p.click('text=Copy'); await settle(p, 400); console.log('copy', await shown(p))
  await p.locator('[data-name=who] input').first().fill('Ann'); await p.click('button:has-text("Save")'); await settle(p, 1200)
  console.log('sent', await p.textContent('output'), 'red now:', await shown(p)); ok('sent and emptied: nothing is red', (await shown(p)).length === 0, (await shown(p)).join())
  await p.screenshot({ path: __dirname + '/next.png' })
  await p.done()
  p = await open('addr/Next', { nogl: true, height: 1100 })
  await p.click('text=Copy'); await settle(p, 400); await p.locator('[data-address=city] input').first().fill('Reno'); await settle(p, 200); await p.click('text=Clear'); await settle(p, 500)
  ok('begun and cleared: nothing is red', (await shown(p)).length === 0, (await shown(p)).join()); await p.done()
  p = await open('addr/Dirty', { nogl: true, height: 1100 }); await settle(p, 500)
  ok('come from the server: not changed', (await p.textContent('[data-dirty]')) === 'false'); console.log('native', JSON.stringify(await p.evaluate(() => window.native))); console.log('red', await shown(p)); await p.done()
  p = await open('addr/Upper', { nogl: true, height: 1100 })
  await p.locator('[data-address=postalCode] input').first().click(); await p.keyboard.type('sw1a 1aa', { delay: 40 }); await settle(p, 200)
  console.log('upper', await p.evaluate(() => [window.said, window.changes, document.querySelector('[data-address=postalCode] input').value])); await p.done()
}
const old = module.exports
module.exports = async (x) => { await old(x); const { open, ok, settle } = x
  const red = (p) => p.evaluate(() => [...document.querySelectorAll('[data-slot=field][data-invalid]')].map((f) => f.dataset.address ?? f.dataset.name).join())
  const p = await open('addr/Next', { nogl: true, height: 1100 }); await p.click('button:has-text("Save")'); await settle(p, 500); const was = await red(p); await p.click('text=Copy'); await settle(p, 600)
  ok('Save too early, then Copy: only the name is red', /city/.test(was) && (await red(p)) === 'who', `${was} -> ${await red(p)}`); await p.done() }
