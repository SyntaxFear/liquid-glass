const { slow, mode, frames, told, touch } = require('./u.cjs')
module.exports = async ({ open, ok, settle }) => {
  { const p = await open('b1/Sign', { nogl: true }); await slow(p, 4); const t = () => p.evaluate(() => window.told.join()); const btn = (n) => p.getByRole('button', { name: n })
    for (const n of ['google', 'google', 'apple']) { await btn('Continue with ' + n).click({ force: true, noWaitAfter: true }); await settle(p, 40) } await settle(p, 100); ok('sign-in: three quick presses are one', (await t()) === 'google', await t())
    await settle(p, 900); ok('sign-in: it ends', (await p.locator('#promise').getAttribute('aria-busy')) === null); await p.evaluate(() => { window.fail = 1 }); await btn('Continue with apple').click(); await settle(p, 1100); ok('sign-in: fails and says so', /That did not work/.test(await p.locator('#promise').innerText()))
    await btn('Continue with key').click(); await settle(p, 100); ok('sign-in: the words go', !/That did not/.test(await p.locator('#promise').innerText())); await settle(p, 900)
    for (const n of ['google', 'google', 'apple']) { await btn('Go with ' + n).click({ force: true, noWaitAfter: true }); await settle(p, 40) } await settle(p, 1200); ok('sign-in page: once, and says', (await t()) === 'google,apple,key,pgoogle' && /Wrong key/.test(await p.locator('#page').innerText()), await t()); ok('sign-in rests', (await frames(p)) === '0 0', await frames(p))
    await btn('Continue with key').click(); await settle(p, 60); await p.evaluate(() => window.mount(false)); await settle(p, 700); ok('sign-in: gone meanwhile', !p.errs.length); await p.done() }
  const sides = (p) => p.evaluate(() => ['from', 'to'].map((s) => [...document.querySelectorAll(`[data-transfer=${s}] [role=option]`)].map((e) => e.textContent + (e.getAttribute('aria-selected') === 'true' ? '*' : '')).join(' ')).join(' | '))
  for (const m of ['raf', 'transition', 'deferred', 'late', 'refuse']) {
    const p = await open('b1/Transfer', { nogl: true }); await mode(p, m); await slow(p, 4); const row = (n) => p.getByRole('option', { name: n })
    for (const n of ['Projector', 'Coffee']) { await row(n).click(); await settle(p, 30) } await p.getByRole('button', { name: 'Add' }).click(); await settle(p, 60)
    await row('Whiteboard').click(); await p.getByRole('button', { name: 'Add' }).click(); await settle(p, 40); await row('Tea').dblclick(); await settle(p, 900)
    const v = await p.evaluate(() => window.value.join()), f = await p.evaluate(() => new FormData(document.querySelector('form')).getAll('room').join())
    ok(`transfer ${m}: two, one and one back`, m === 'refuse' ? v === 'tea' && f === 'tea' : v === 'projector,whiteboard,coffee' && f === v, `${v} / ${f} / ${await sides(p)}`)
    if (m === 'raf') { await p.getByRole('textbox').first().pressSequentially('water', { delay: 40 }); await settle(p, 300); ok('transfer: filter typed', (await sides(p)).startsWith('Water |'), await sides(p)); await p.getByRole('textbox').first().fill(''); await settle(p, 300)
      await row('Projector').focus(); await p.keyboard.press('Control+a'); await settle(p, 200); await p.getByRole('button', { name: 'Remove' }).focus(); await p.keyboard.press('Enter'); await settle(p, 80); await p.evaluate(() => window.many(4)); await settle(p, 700); console.log(await sides(p), await p.evaluate(() => window.value.join())); await p.evaluate(() => window.many(8)); await settle(p, 500); console.log(await sides(p)) }
    ok(`transfer ${m}: rests`, (await frames(p)) === '0 0', await frames(p)); await p.done()
  }
}
