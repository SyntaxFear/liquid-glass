const { said, F, shot } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  const L = console.log
  { // keys alone, dark in the middle
  const p = await open('choir/Choir', { nogl: true, width: 1280, height: 860, wait: 1200 })
  const b = (n, e) => p.getByRole('button', { name: n, exact: e }), k = async (...a) => { for (const x of a) { await p.keyboard.press(x); await settle(p, 130) } }
  await b('To the songs').focus(); await k('Enter'); await settle(p, 900)
  await p.locator('[data-line="0"] button, li button').first().focus(); L(await F(p)); await k('ArrowDown', 'ArrowDown', 'ArrowDown'); L(await F(p)); await k('Enter'); await settle(p, 500); L('at', await p.evaluate(() => document.querySelector('audio').currentTime)); await k('End'); L(await F(p)); await shot(p, 'k1'); await k('Tab'); L('tab', await F(p)); await k('Shift+Tab'); L('back', await F(p))
  await b('Light').click(); await settle(p, 600); await shot(p, 'k2')
  await p.getByRole('tab', { name: 'Sheets' }).or(p.getByRole('radio', { name: 'Sheets' })).first().click(); await settle(p, 2500)
  await p.getByRole('region', { name: /Sheets of/ }).or(p.locator('[aria-label^="Sheets of"]')).first().focus().catch((e) => L('nofocus')); L(await F(p)); await k('PageDown', 'PageDown', 'PageDown'); await settle(p, 900); L(await said(p), await p.getByTestId('sheet').innerText()); await k('Control+f'); await settle(p, 500); L(await F(p)); await p.keyboard.type('harbour'); await k('Enter'); await settle(p, 1500); await k('Enter'); await settle(p, 900); await shot(p, 'k3'); await k('Escape'); await settle(p, 500); L('esc', await F(p), await said(p), await p.getByTestId('sheet').innerText()); await shot(p, 'k4')
  await b('I know it').click(); await settle(p, 500)
  // tick by hand, untick, fold, open
  const c = p.getByRole('checkbox', { name: /Follow two/ }); await c.focus(); await k('Space'); await settle(p, 500); L(await F(p), await said(p)); await k('Space'); await settle(p, 500); L(await F(p), await said(p)); await shot(p, 'k5')
  await b('Pay $40').focus(); await k('Enter'); await settle(p, 900); L(await F(p)); await b('Copy Number').focus(); await k('Enter'); await settle(p, 400); await shot(p, 'k6'); await k('Escape'); await settle(p, 700); L('focus', await F(p))
  await p.getByRole('checkbox', { name: /Follow two/ }).click(); await settle(p, 500); await b('To the concert').focus(); await k('Enter'); await settle(p, 500); await k('Tab', 'Tab'); L(await F(p)); await b('Get a ticket').focus(); await k('Enter'); await settle(p, 400); L(await F(p)); await p.keyboard.type('Bob'); await k('Enter'); await settle(p, 1000); L(await F(p)); await shot(p, 'k7'); await k('Control+a'); await p.keyboard.type('Nora Lind'); await k('Enter'); await settle(p, 1200); L('ticket', await F(p)); await shot(p, 'k8')
  await b('Give it back').focus(); await k('Enter'); await settle(p, 600); L(await F(p)); await shot(p, 'k9'); await b('Undo').click(); await settle(p, 600); await p.evaluate(() => door()); await settle(p, 600); await shot(p, 'k10'); await p.getByRole('link', { name: 'Home' }).click(); await settle(p, 700); await shot(p, 'k11')
  await p.done() }
}
