module.exports = async ({ open, ok }) => {
  for (const f of ['Page', 'InDialog']) for (const touch of [false, true]) {
    const p = await open(`fonts/${f}`, { nogl: true, width: touch ? 390 : 1000, height: 800, wait: 500, touch }); const n = `${f} ${touch} `
    const press = (l) => touch ? l.tap() : l.click()
    const box = p.getByRole('combobox'); await press(box); await p.waitForTimeout(700)
    let l = await p.evaluate(() => window.loads); ok(n + 'few asked', l.length < 60 && new Set(l).size >= l.length - 1, l.length)
    await box.fill('Face 150'); await p.waitForTimeout(300); await press(p.getByRole('option', { name: 'Face 150' }).first()); await p.waitForTimeout(300)
    let s = await p.locator('#s').innerText(); ok(n + 'chosen', /^Face 150 /.test(s) && /Face 150$/.test(s), s)
    await press(box); await p.waitForTimeout(300); await box.fill('Face 77'); await p.keyboard.press('Enter'); await p.waitForTimeout(300)
    s = await p.locator('#s').innerText(); ok(n + 'again', /^Face 77 .*Face 77\+Face 150$/.test(s), s)
    await p.keyboard.press('Escape').catch(() => {}); await p.waitForTimeout(200)
    console.log(n, s, (await p.evaluate(() => window.loads)).length); await p.done()
  }
  const p = await open('fonts/Likes', { nogl: true, width: 390, height: 800, wait: 500 })
  const A = p.getByRole('button', { name: /^A/ }), B = p.getByRole('button', { name: /^B/ })
  const t = async () => [await A.getAttribute('aria-pressed'), await B.getAttribute('aria-pressed'), await A.locator('.sr-only').last().innerText(), await B.locator('.sr-only').last().innerText()].join(' ')
  await A.click(); await p.waitForTimeout(50); console.log(await t()); await p.waitForTimeout(400); ok('A kept 11', /true false 11 likes 5 likes/.test(await t()), await t())
  await B.click(); await p.waitForTimeout(80); console.log(await t()); await p.waitForTimeout(400); ok('B back', /false 11 likes 5 likes/.test(await t()), await t())
  await A.focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(400); ok('A off', /^false false 10 likes/.test(await t()), await t())
  ok('not sent', (await p.evaluate(() => window.sent)) === 0); await p.done()
}
