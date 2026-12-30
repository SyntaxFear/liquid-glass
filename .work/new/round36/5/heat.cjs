module.exports = async ({ open, ok }) => {
  const W = (p, t = 500) => p.waitForTimeout(t), logs = (p) => p.evaluate(() => { const l = window.log ?? []; window.log = []; return JSON.stringify(l) })
  const cut = (p) => p.evaluate(() => [...document.querySelectorAll('.truncate')].filter((e) => e.scrollWidth > e.clientWidth).map((e) => e.textContent).join())
  const p = await open('heat/Days', { nogl: true, height: 900 })
  await p.screenshot({ path: __dirname + '/heat0.png' })
  await p.evaluate(() => S.setD([S.year[0]])); await W(p); await p.screenshot({ path: __dirname + '/heat1.png' }); await p.evaluate(() => S.setD(S.year)); await W(p); await p.screenshot({ path: __dirname + '/heat2.png' }); console.log('cut', await cut(p))
  const g = p.getByRole('application', { name: 'Runs' }).or(p.locator('#d1 [tabindex="0"]')).first(); await g.focus(); await p.keyboard.press('ArrowLeft'); await p.keyboard.press('ArrowLeft'); await W(p); console.log(await logs(p)); await p.keyboard.press('Escape'); await p.keyboard.press('ArrowLeft'); await W(p, 300); console.log('again', await logs(p))
  await p.evaluate(() => S.setD(S.year.slice(0, 40))); await W(p); console.log('fewer', await logs(p)); await p.evaluate(() => S.setD([])); await W(p); console.log('none', await logs(p), await p.locator('#d1').innerText()); await p.evaluate(() => S.setD(S.year)); await W(p); await p.evaluate(() => S.setHere(false)); await W(p, 100); await p.evaluate(() => S.setHere(true)); await W(p)
  for (const l of ['de', 'ja', 'ar']) { await p.evaluate((l) => S.setLoc(l), l); await W(p, 200); console.log(l, 'cut', await cut(p)) }
  for (const s of [18, 20, 24]) { await p.evaluate((s) => S.setCss(`html{font-size:${s}px}`), s); await W(p, 400); const c = await cut(p); ok('names whole at ' + s, !c, c) }
  await p.screenshot({ path: __dirname + '/heat3.png' }); await p.done()
}
