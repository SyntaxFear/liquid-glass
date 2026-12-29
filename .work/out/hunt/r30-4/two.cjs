const J = JSON.stringify
const foc = (p) => p.evaluate(() => { const a = document.activeElement; const r = a.getBoundingClientRect(); return a === document.body ? 'BODY' : `${a.tagName} ${(a.getAttribute('aria-label') || a.innerText || a.value || '').slice(0, 30).replace(/\n/g, ' ')}${a.checkVisibility({ visibilityProperty: true }) && r.height ? '' : ' UNSEEN'}` })
const log = (p) => p.evaluate(() => { const l = window.log; window.log = []; return l })
const B = (p, n) => p.getByRole('button', { name: n, exact: true }).first()
const O = (process.env.ONLY ?? 'map,pdf,story').split(',')
module.exports = async ({ open, ok, settle }) => {
  const run = async (n, fn, o = {}) => { const p = await open('two/' + n, { nogl: !process.env.GL, timeout: 6000, wait: 700, ...o }); try { await fn(p) } catch (e) { ok(n + ' ran', false, e.message.slice(0, 300)) } await p.done() }
  const V = (l) => l.isVisible().catch(() => false)
  if (O.includes('map')) {
    const card = (p) => p.getByRole('region', { name: 'Dry Bridge' })
    const start = async (p) => { await p.locator('[data-mark=a]').click(); await settle(p, 700) }
    await run('MapDialog', async (p) => { await start(p); await B(p, 'Book').click(); await settle(p, 800); await p.getByLabel('Your name').fill('Ana'); await p.getByRole('combobox').click(); await settle(p, 600); await p.keyboard.press('Escape'); await settle(p, 700)
      ok('map: Escape shuts the list alone', !(await p.getByRole('option').filter({ visible: true }).count()) && await V(p.getByLabel('Your name')) , `dialog ${await V(p.getByLabel('Your name'))} card ${await p.locator('[role=region]').count()} ${await foc(p)}`)
      if (!(await V(p.getByLabel('Your name')))) return
      await p.getByLabel('Your name').click(); await p.keyboard.press('Escape'); await settle(p, 800); ok('map: Escape shuts the dialog, the card stays', !(await V(p.getByLabel('Your name'))) && await V(B(p, 'Book')), `dialog ${await V(p.getByLabel('Your name'))} book ${await V(B(p, 'Book'))}`); const f = await foc(p); ok('map: focus on Book', /Book/.test(f), f); console.log('  ', J(await log(p))) })
    await run('MapDialog', async (p) => { await start(p); await B(p, 'Book').click(); await settle(p, 800); await p.keyboard.press('Escape'); await settle(p, 900); ok('map: Escape alone in the dialog: card stays, focus on Book', await V(B(p, 'Book')) && !(await V(p.getByLabel('Your name'))) && /Book/.test(await foc(p)), `${await V(p.getByLabel('Your name'))} ${await foc(p)} ${J(await log(p))}`) })
    for (const [s, n, sel] of [['MapSelect', null, '[role=option]'], ['MapMenu', 'More', '[role=menuitem]'], ['MapPop', 'Hours', '[role=dialog]']]) await run(s, async (p) => { await start(p); await (n ? B(p, n) : p.getByRole('combobox')).click(); await settle(p, 700); ok(s + ' is open', (await p.locator(sel).filter({ visible: true }).count()) > 0); await p.keyboard.press('Escape'); await settle(p, 800); ok(s + ': Escape shuts it alone', !(await p.locator(sel).filter({ visible: true }).count()) && await V(card(p)) , `open ${await p.locator(sel).filter({ visible: true }).count()} card ${await V(card(p))} ${await foc(p)}`) })
  }
  if (O.includes('pdf')) {
    await run('Pdf', async (p) => { await B(p, 'Find').click(); await settle(p, 300); await p.keyboard.type('harbour'); await settle(p, 500); await p.getByRole('button', { name: /^Zoom/ }).click(); await settle(p, 700); ok('pdf: zoom list open', (await p.getByRole('option').filter({ visible: true }).count()) > 0); await p.keyboard.press('Escape'); await settle(p, 600); ok('pdf: Escape shuts the list alone', !(await p.getByRole('option').filter({ visible: true }).count()) && await V(p.getByRole('searchbox')), `options ${await p.getByRole('option').filter({ visible: true }).count()} find ${await V(p.getByRole('searchbox'))} ${await foc(p)}`) })
    await run('Pdf', async (p) => { await B(p, 'Find').click(); await settle(p, 300); await p.keyboard.type('harbour'); await settle(p, 500); await B(p, 'Share').click(); await settle(p, 800); await p.getByLabel('Mail').fill('a@b.co'); await p.keyboard.press('Escape'); await settle(p, 800); ok('pdf: Escape shuts the dialog, the search stays', !(await V(p.getByLabel('Mail'))) && await V(p.getByRole('searchbox')), `dialog ${await V(p.getByLabel('Mail'))} find ${await V(p.getByRole('searchbox'))} ${await foc(p)}`)
      if (await V(p.getByLabel('Mail'))) { await p.keyboard.press('Escape'); await settle(p, 800); console.log('   second Escape: dialog', await V(p.getByLabel('Mail')), await foc(p)) } })
  }
  if (O.includes('story')) for (const s of ['StoryDialog', 'StoryReport', 'StoryPop']) await run(s, async (p) => {
    await p.locator('nav button').first().click(); await settle(p, 700)
    if (s === 'StoryReport') { await B(p, 'More').click(); await settle(p, 600); await p.getByRole('menuitem').click() } else await B(p, 'Reply').click()
    await settle(p, 900); const name = p.getByRole('dialog').filter({ hasText: s === 'StoryReport' ? 'Report a story' : s === 'StoryPop' ? 'Say it' : 'Reply a table' }).last(), said = () => p.locator('[data-glass-story-viewer] > [role=status]').textContent().catch(() => 'gone')
    ok(s + ': is open', await V(name)); const a = await said(); await settle(p, 5500); const b = await said(); ok(s + ': the stories wait while it is open', a === b && await V(name), `${a} -> ${b}, open ${await V(name)} ${J(await log(p))} ${await foc(p)}`)
    if (!(await V(name))) return
    await p.keyboard.press('ArrowRight'); await settle(p, 500); ok(s + ': an arrow key in it turns nothing', (await said()) === b, await said())
    await p.keyboard.press('Escape'); await settle(p, 800); ok(s + ': Escape shuts it alone', !(await V(name)) && (await said()) !== 'gone', `${await V(name)} ${await said()} ${await foc(p)}`)
  }, { width: 900 })
}
