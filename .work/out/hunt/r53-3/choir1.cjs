const { said, F, shot } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('choir/Choir', { nogl: true, width: 1280, height: 860, wait: 1200 }), L = console.log
  const b = (n, e) => p.getByRole('button', { name: n, exact: e }), k = async (...a) => { for (const x of a) { await p.keyboard.press(x); await settle(p, 130) } }
  const link = (n) => p.getByRole('link', { name: n })
  await shot(p, 'c1')
  await b('To the songs').click(); await settle(p, 200); await shot(p, 'c2'); L('focus', await F(p)); await settle(p, 900)
  L(await p.locator('li, [aria-current]').allInnerTexts())
  await b('Play').first().click(); await settle(p, 3600); await shot(p, 'c3'); L('line', await p.locator('[aria-current="true"],[aria-current="step"],[aria-current="time"]').allInnerTexts(), await p.evaluate(() => document.querySelector('audio').currentTime))
  await p.getByText('We sing the same song').click(); await settle(p, 900); L('jump', await p.evaluate(() => document.querySelector('audio').currentTime)); await shot(p, 'c4')
  await p.getByRole('tab', { name: 'Sheets' }).or(b('Sheets')).or(p.getByRole('radio', { name: 'Sheets' })).first().click(); await settle(p, 2600); await shot(p, 'c5'); L(await said(p))
  await p.getByRole('tab', { name: 'Words' }).or(p.getByRole('radio', { name: 'Words' })).first().click(); await settle(p, 900); await shot(p, 'c6'); L('back at the words', await p.locator('[aria-current]').allInnerTexts(), await p.evaluate(() => document.querySelector('audio').currentTime))
  // another song while it plays
  await p.getByRole('combobox', { name: 'Song' }).or(b('Song')).first().click(); await settle(p, 400); await p.getByRole('option', { name: 'First Snow' }).click(); await settle(p, 200); await shot(p, 'c7'); await settle(p, 1000); await shot(p, 'c8')
  await p.getByRole('tab', { name: 'Sheets' }).or(p.getByRole('radio', { name: 'Sheets' })).first().click(); await settle(p, 1500); await shot(p, 'c9'); L(await said(p))
  await b('I know it').click(); await settle(p, 900); await shot(p, 'c10'); L('home', await F(p))
  const f = (n) => p.getByRole('button', { name: `Follow ${n}` })
  await f('Ana Beridze').click(); await f('Liv Dahl').click(); await settle(p, 250); await shot(p, 'c11'); await settle(p, 1200); await shot(p, 'c12'); L(await said(p), 'n', await p.getByTestId('n').innerText(), await f('Liv Dahl').getAttribute('aria-pressed'), await f('Ana Beridze').getAttribute('aria-pressed'))
  await b('Pay $40').click(); await settle(p, 900); await shot(p, 'c13'); L(await F(p)); await k('Escape'); await settle(p, 700); L('after bill', await F(p)); await shot(p, 'c14')
  await p.mouse.move(600, 500); await p.mouse.wheel(0, 1400); await settle(p, 900); await shot(p, 'c15'); await b('Back to top').click(); await settle(p, 1500); L('top', await p.evaluate(() => scrollY), await F(p)); await shot(p, 'c16')
  await p.done()
}
