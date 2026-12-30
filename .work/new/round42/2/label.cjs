module.exports = async ({ open, ok, settle }) => {
  let p = await open('label/Seat', { nogl: true })
  const first = p.locator('[data-seat]').first()
  const name = async () => (await p.getByRole('checkbox').first().ariaSnapshot())
  ok('the first seat says which it is', /A 1/.test(await name()), await name())
  await p.getByText('Your seats').click(); await settle(p, 200)
  ok('a press on the label picks nothing', (await p.locator('[aria-checked=true]').count()) === 0, await p.textContent('[data-out]'))
  ok('and gives the focus to a seat', await p.evaluate(() => !!document.activeElement.dataset.seat), await p.evaluate(() => document.activeElement.outerHTML.slice(0, 80)))
  await p.getByRole('checkbox', { name: 'B 2' }).click(); await p.getByRole('button', { name: 'Book' }).click(); await settle(p, 900)
  console.log(await p.textContent('[data-out]'), await p.evaluate(() => [...document.querySelectorAll('[aria-invalid],[aria-describedby]')].map((e) => [e.tagName, e.dataset.seat, e.getAttribute('aria-invalid'), e.getAttribute('aria-describedby')].join(' ')).join(' | '))); console.log((await p.locator('form').ariaSnapshot())); await p.done()
  p = await open('label/Others', { nogl: true, height: 2400, quiet: true })
  for (const n of await p.locator('[data-n]').evaluateAll((e) => e.map((x) => x.dataset.n))) { const s = p.locator(`[data-n=${n}]`); const before = await s.ariaSnapshot(); await s.getByText(`Label ${n}`, { exact: true }).click(); await settle(p, 300); const after = await s.ariaSnapshot(); console.log(n, before.replace(/ \[active\]/g, '') === after.replace(/ \[active\]/g, '') ? 'same' : 'CHANGED', '| focus', await p.evaluate(() => document.activeElement.outerHTML.slice(0, 90)), '| first', before.split('\n').slice(0, 7).join(' / ')); await p.keyboard.press('Escape') }
  await p.done()
}
