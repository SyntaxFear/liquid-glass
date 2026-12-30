module.exports = async ({ open, ok }) => {
  const logs = (p) => p.evaluate(() => { const l = window.log ?? []; window.log = []; return JSON.stringify(l) }), W = (p, t = 500) => p.waitForTimeout(t)
  let p; if (!process.env.W) { p = await open('b1/Font', { nogl: true })
  const box = (n) => p.getByRole('combobox', { name: n }), pick = async (n, o) => { await box(n).click(); await W(p); await p.getByRole('option', { name: o }).click(); await W(p) }
  console.log('start', await logs(p))
  await pick('Head', 'Inter'); await pick('Head', 'Lora'); await pick('Head', 'Inter'); console.log('3x', await logs(p), await box('Head').inputValue())
  await pick('Body', 'Lora'); console.log('b', await logs(p), await box('Body').inputValue(), await box('Head').inputValue())
  await p.evaluate(() => S.setHere(false)); await W(p, 100); await p.evaluate(() => S.setHere(true)); await W(p); console.log('back', await box('Head').inputValue(), await box('Body').inputValue(), await logs(p))
  await p.evaluate(() => S.setFonts([])); await W(p); console.log('none', await box('Head').inputValue(), await box('Body').inputValue(), await logs(p)); await box('Head').click(); await W(p); console.log('empty text', await p.locator('[role=listbox]').allInnerTexts())
  await p.evaluate(() => S.setFonts([{ family: 'Inter', label: 'Inter Tight' }, 'Lora', 'Karla'])); await W(p); console.log('renamed', await p.getByRole('option').allInnerTexts(), await box('Head').inputValue()); await p.keyboard.press('Escape'); await W(p)
  await box('Head').click(); await box('Head').fill('kar'); await p.keyboard.press('Enter'); await p.keyboard.press('Enter'); await W(p); console.log('typed', await box('Head').inputValue(), await p.locator('#v').innerText(), await logs(p))
  await p.getByText('send').click(); console.log(await logs(p))
  await p.getByRole('button', { name: /clear/i }).first().dblclick(); await W(p); console.log('clear', await box('Head').inputValue(), await logs(p)); await p.done() }
  p = await open('b1/Work', { nogl: true, quiet: true })
  const btn = (n) => p.getByRole('button', { name: new RegExp('^' + n) }), go = async (n, o, w = 1300) => { await btn(n).click(); await W(p, 400); await p.getByRole('menuitemradio', { name: o }).click(); await W(p, w) }, say = async (t) => console.log(t, await p.locator('main button').evaluateAll((l) => l.map((b) => b.getAttribute('aria-label') + (b.ariaBusy ? '*' : '')).join(' | ')), await logs(p))
  await go('Held', 'Beta'); await go('Held', 'Acme'); await go('Held', 'Beta'); await say('b a b')
  await go('Free', 'Beta'); await go('Free', 'Cova'); await say('free b, c refused -> Beta'); await go('Free', 'Cova', 50); await go('Free', 'Acme'); await say('acme')
  await go('Free', 'Beta', 50); await go('Free', 'Acme'); await say('quick b then a -> Acme')
  await go('Held', 'Acme', 50); await go('Held', 'Beta', 1300); await say('held a then b'); await go('Held', 'Beta'); await say('same')
  await p.evaluate(() => S.setHere(false)); await W(p, 100); await p.evaluate(() => S.setHere(true)); await W(p); await say('again')
  await p.evaluate(() => S.setWs([{ value: 'c', name: 'Cova GmbH' }])); await W(p); await say('only c'); await p.evaluate(() => S.setWs([])); await W(p); await say('none')
  await p.evaluate(() => S.setWs([{ value: 'a', name: 'Acme' }, { value: 'b', name: 'Beta 2' }])); await W(p); await say('back')
  await p.getByRole('button', { name: 'Sheet' }).click(); await W(p, 900); await go('Sheet', 'Beta 2', 400); console.log('sheet', await btn('Sheet').first().getAttribute('aria-label')); await p.getByRole('combobox').click(); await W(p); await p.getByRole('option', { name: 'Arial' }).click(); await W(p); console.log(await p.getByRole('combobox').inputValue(), await p.getByRole('dialog').count()); await p.done()
}
