module.exports = async ({ open, ok, settle }) => {
  const J = JSON.stringify
  let p = await open('a/Polls', { nogl: true, width: 700, height: 1500 })
  const see = (n) => p.locator(`[data-p=${n}]`).evaluate((e) => e.innerText.replace(/\s+/g, ' ')), heard = () => p.evaluate(() => { const h = window.heard; window.heard = []; return h })
  const pos = () => p.locator('[data-p=use] [data-poll-label]').evaluateAll((a) => a.map((e) => { const r = e.getBoundingClientRect(); return [r.x, r.y + scrollY, r.width] }))
  for (const n of ['use', 'many', 'ref', 'end', 'hide', 'alw']) console.log(n, await see(n))
  const before = await pos()
  await p.getByRole('button', { name: 'Send' }).click(); await settle(p, 500); ok('required stops it', (await p.locator('output').innerText()) === '' && (await p.evaluate(() => document.activeElement.closest('[data-p]')?.dataset.p)) === 'use')
  await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown'); await settle(p, 100); ok('arrows do not vote', !(await heard())?.length && !/%/.test(await see('use')), await p.evaluate(() => document.activeElement.getAttribute('aria-labelledby') + document.activeElement.value)); await p.keyboard.press('Space'); await settle(p, 900)
  ok('space votes', J(await heard()) === '[["home"]]', await see('use')); console.log(await see('use')); ok('no word moves', J(before) === J(await pos())); console.log(await p.locator('[data-p=use]').ariaSnapshot())
  await p.locator('[data-p=use]').locator('label', { hasText: 'In the park' }).click(); await settle(p, 900); console.log(await see('use'))
  await p.locator('[data-p=many]').locator('label', { hasText: 'Tuesday' }).click(); await p.locator('[data-p=many]').locator('label', { hasText: 'Wednesday' }).click(); await settle(p, 900); console.log(await see('many'), J(await heard()))
  await p.locator('[data-p=ref]').locator('label', { hasText: 'Yes' }).click(); await settle(p, 900); console.log('refused', await see('ref'), J(await heard()))
  await p.locator('[data-p=hide]').locator('label', { hasText: 'Sea' }).click(); await settle(p, 500); console.log('hide', await see('hide')); await p.locator('[data-p=end]').locator('label', { hasText: 'Sea' }).click(); console.log('end', await see('end'), await p.locator('[data-p=end]').ariaSnapshot()); await p.locator('[data-p=alw]').locator('label', { hasText: 'Trains' }).click(); await settle(p, 900); console.log('always', await see('alw'))
  await p.getByRole('button', { name: 'Send' }).click(); await settle(p, 300); console.log(await p.locator('output').innerText()); await p.getByRole('button', { name: 'Reset' }).click(); await settle(p, 600); console.log('reset', await see('use'), await see('many'), J(await heard()))
  await p.evaluate(() => window.use({ votesLabel: (n) => `${n} Stimmen`, locale: 'de', results: 'always', ownLabel: 'x' })); await settle(p, 800); console.log(await see('use')); await p.evaluate(() => window.use({ disabled: true })); await settle(p, 300); await p.locator('[data-p=use]').locator('label', { hasText: 'At the lake' }).click({ force: true }); ok('disabled', !(await heard())?.length); await p.done()
  p = await open('a/Polls', { nogl: true, touch: true, width: 320, reduced: true, height: 1500 }); await p.locator('[data-p=use]').locator('label', { hasText: 'In the park' }).tap(); await settle(p, 300); console.log(await see('use')); ok('320 no wider', await p.evaluate(() => document.documentElement.scrollWidth <= 320)); await p.done()
}
