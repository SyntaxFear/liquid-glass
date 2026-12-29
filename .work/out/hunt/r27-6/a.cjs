const D = __dirname
module.exports = async ({ open, ok, settle }) => {
  const said = (p) => p.evaluate(() => JSON.stringify(window.said ?? []))
  const P = async (d, o, f) => { try { const p = await open(d, { nogl: true, ...o }); await f(p); await p.done() } catch (e) { ok(d, false, e.message.slice(0, 300)) } }
  await P('a/Steps', {}, async (p) => {
    await p.getByText('Continue with a passkey').click(); await settle(p, 100)
    ok('busy', (await p.locator('[aria-busy=true]').count()) === 2)
    await p.getByText('Continue with email').click({ force: true }); await settle(p, 500)
    console.log(await said(p), await p.locator('[role=alert]').textContent())
    await p.getByText('Continue with work').click(); await settle(p, 500); console.log('work', await p.locator('[role=alert]').textContent())
    await p.getByText('Continue with work').click(); await settle(p, 500); console.log('work again', await p.locator('[role=alert]').textContent())
    await p.getByText('Continue with email').click(); await settle(p, 100); await p.getByText('Back').click(); await settle(p, 100); console.log(await p.locator('#root').ariaSnapshot())
    await p.screenshot({ path: D + '/steps.png' })
  })
  await P('a/Row', { width: 320 }, async (p) => { await p.getByText('Work').click(); await settle(p, 150); await p.screenshot({ path: D + '/row.png' }) })
  await P('a/Scatter', { height: 900 }, async (p) => {
    const s = p.getByRole('slider').first(), b = await s.boundingBox(); await p.mouse.move(b.x + 200, b.y + 120); await settle(p, 500); await p.screenshot({ path: D + '/scatter.png' })
    await p.getByText('North', { exact: true }).first().click(); await settle(p, 700); await s.focus(); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight'); console.log(await s.getAttribute('aria-valuetext'), await said(p))
    await p.getByText('None', { exact: true }).click(); await settle(p, 500); console.log(await p.getByText('Nothing here').count()); await p.getByText('All', { exact: true }).click(); await settle(p, 900); await p.screenshot({ path: D + '/scatter2.png' })
  })
  await P('a/Countries', {}, async (p) => {
    const c = p.getByRole('combobox', { name: 'Country' }), v = async () => c.inputValue()
    for (const w of ['usa', 'united states', 'america', 'england', 'scotland', 'great britain', 'korea', 'south korea', 'congo', 'czech republic', 'turkey', 'uae', 'emirates', 'russia', 'burma', 'macedonia', 'holland', 'swaziland', 'hong kong', 'macau', 'vatican', 'palestine', 'taiwan', 'east timor', 'cape verde', 'bosnia', 'st lucia', 'trinidad', 'ger']) {
      await c.fill(''); await c.pressSequentially(w); await settle(p, 60); const o = await p.getByRole('option').allTextContents(); await p.keyboard.press('Enter'); await settle(p, 60); console.log(w, '→', await v(), '|', o.length, o.slice(0, 3).join(';'))
    }
    await c.fill(''); await c.pressSequentially('uk'); await p.keyboard.press('Tab'); await settle(p, 200); console.log('tab', await v()); await p.getByText('Send').click(); await settle(p, 200); console.log((await said(p)).slice(-90))
    await p.getByText('Reset').click(); await settle(p, 200); console.log('reset', await v())
    await c.click(); await settle(p, 500); await p.screenshot({ path: D + '/country.png' })
  })
  await P('a/Flow', { height: 900 }, async (p) => {
    await p.getByText('Pack!').click(); await settle(p, 500); await p.screenshot({ path: D + '/flow.png' }); await p.getByText('More').click(); await settle(p, 1200); await p.screenshot({ path: D + '/flow2.png' }); console.log(await said(p))
  })
  await P('a/Holds', {}, async (p) => {
    const hold = async (l) => { await l.hover(); await p.mouse.down(); await settle(p, 450); await p.mouse.up() }
    await p.screenshot({ path: D + '/holds.png' })
    await hold(p.getByRole('button', { name: 'Hold to delete' }).nth(1)); await settle(p, 500); console.log(await said(p)); await hold(p.getByRole('button', { name: 'Hold to delete' }).nth(1)); await settle(p, 500); console.log(await said(p)); await hold(p.getByRole('button', { name: 'Hold it' })); await settle(p, 200); await p.screenshot({ path: D + '/holds2.png' })
  })
}
