const D = __dirname, W = process.env.W || 'mouse'
module.exports = async ({ open, ok, settle }) => {
  const act = (p) => p.evaluate(() => { const a = document.activeElement; return a ? `${a.tagName} ${a.getAttribute('role') || ''} ${a.getAttribute('aria-label') || a.textContent.slice(0, 40)}` : 'none' })
  const wide = (p) => p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  if (W === 'look') {
    for (const [theme, width, height] of [['light', 1280, 1000], ['dark', 390, 844]]) {
      const p = await open('team/Team', { theme, width, height, timeout: 60000 }); await settle(p, 1500); await p.screenshot({ path: `${D}/team-${theme}-1.png` })
      await p.evaluate(() => scrollTo(0, 520)); await settle(p, 900); const g = await p.getByRole('slider', { name: /Meetings/ }).boundingBox(); if (g) await p.mouse.move(g.x + g.width / 2, g.y + g.height / 2); await settle(p, 900); await p.screenshot({ path: `${D}/team-${theme}-2.png` })
      await p.evaluate(() => scrollTo(0, 1e6)); await settle(p, 900); await p.screenshot({ path: `${D}/team-${theme}-3.png` }); await p.evaluate(() => scrollTo(0, 0)); await settle(p, 500)
      await p.getByRole('button', { name: /Notifications/ }).first().click(); await settle(p, 1300); await p.screenshot({ path: `${D}/team-${theme}-4.png` }); await p.keyboard.press('Escape'); await settle(p, 600)
      await p.getByRole('button', { name: 'News', exact: true }).click(); await settle(p, 1300); await p.screenshot({ path: `${D}/team-${theme}-5.png` }); ok('no wider', await wide(p) <= 0, await wide(p)); await p.done()
    } return
  }
  const touch = W === 'touch', p = await open('team/Team', { nogl: true, width: touch ? 390 : 1280, height: touch ? 844 : 1000, touch, timeout: 15000 })
  const press = (l) => touch ? l.tap() : l.click()
  if (W === 'keys') { const seen = []; for (let i = 0; i < 26; i++) { await p.keyboard.press('Tab'); await settle(p, 40); seen.push(await act(p)) } console.log(seen.join('\n'))
    await p.getByRole('button', { name: 'Invite' }).focus(); await p.keyboard.press('Enter'); await settle(p, 700); console.log('in dialog', await act(p)); await p.keyboard.type('a@b.ge'); await p.keyboard.press('Enter'); await settle(p, 1600); ok('team done', await p.evaluate(() => done_.includes('team'))); console.log('after', await act(p))
    await p.keyboard.press('Tab'); console.log('tab', await act(p)); const h = p.getByRole('slider', { name: /Meetings/ }); await h.focus(); await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowRight'); console.log(await h.getAttribute('aria-valuetext')); await p.done(); return }
  await press(p.getByRole('button', { name: 'Invite' })); await settle(p, 600); await p.keyboard.type('a@b.ge'); await press(p.getByRole('button', { name: 'Send' })); await settle(p, 1500)
  ok('team ticked, next open', await p.evaluate(() => done_.join()) === 'account,team' && await p.getByRole('button', { name: 'I have read it' }).isVisible()); console.log('focus', await act(p))
  await press(p.getByRole('button', { name: /Notifications/ }).first()); await settle(p, 800); const b = p.getByRole('dialog', { name: 'Notifications' }); ok('invitation is first', /Invitation sent/.test(await b.innerText()))
  await press(b.getByText('Hollis Grant')); await settle(p, 500); ok('row pressed', await p.evaluate(() => sel) === 'b'); console.log('bell open after a row:', await b.count(), await p.evaluate(() => news.find((n) => n.id === 'b').read))
  if (await b.count()) { await press(b.getByRole('button', { name: /more/ }).first()); await settle(p, 500); await press(b.getByRole('button', { name: 'Clear Mail' })); await settle(p, 700); ok('mail cleared', await p.evaluate(() => news.map((n) => n.id).join()).then((s) => !/a|b,|c|d/.test(s.replace(/inv\d+/, ''))), await p.evaluate(() => news.map((n) => n.id).join())); await p.keyboard.press('Escape'); await settle(p, 600) }
  ok('all read', await p.evaluate(() => news.every((n) => n.read)))
  await press(p.getByRole('button', { name: 'News', exact: true })); await settle(p, 900); const s = p.getByRole('dialog', { name: 'News' }); ok('same in the sheet', /Design review/.test(await s.innerText()) && !/Hollis/.test(await s.innerText())); await press(s.getByRole('button', { name: 'Clear Calendar' })); await settle(p, 600); await press(s.getByRole('button', { name: 'Clear Team' })); await settle(p, 800); console.log((await s.innerText()).slice(0, 80), '|', await act(p)); await p.screenshot({ path: `${D}/team-${W}-sheet.png` }); await p.keyboard.press('Escape'); await settle(p, 600)
  await press(p.getByRole('button', { name: 'I have read it' })); await settle(p, 700); console.log('focus', await act(p)); await press(p.getByText('Last', { exact: true }).first()); await settle(p, 800); ok('all done', await p.getByText('Your studio is ready').isVisible()); await p.screenshot({ path: `${D}/team-${W}-done.png`, fullPage: true })
  if (!touch) { for (let i = 0; i < 2; i++) { await p.getByRole('button', { name: 'Toggle sidebar' }).first().click(); await settle(p, 700); if (!i) await p.screenshot({ path: `${D}/team-fold.png` }); ok('no wider', await wide(p) <= 0, await wide(p)) } }
  await press(p.getByRole('checkbox', { name: /Look at last week/ })); await settle(p, 400); ok('taken back', await p.evaluate(() => !done_.includes('week')) && await p.getByText('Set up your studio').isVisible())
  await press(p.getByRole('button', { name: 'Dismiss' })); await settle(p, 500); console.log('after dismiss', await act(p)); await press(p.getByRole('button', { name: 'Show the first steps' })); await settle(p, 400); ok('back', await p.getByText('Set up your studio').isVisible()); ok('no wider', await wide(p) <= 0, await wide(p)); await p.done()
}
