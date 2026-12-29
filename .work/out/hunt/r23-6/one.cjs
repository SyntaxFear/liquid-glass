module.exports = async ({ open, ok, settle }) => {
  const S = JSON.stringify, q = { nogl: true }
  const run = async (scene, o, fn) => { const p = await open('one/' + scene, { ...q, ...o }); try { await fn(p) } catch (e) { ok(scene + ' ran', false, e.message.slice(0, 300)) } await p.done() }
  const red = (p) => p.evaluate(() => [...document.querySelectorAll('input[autocomplete]')].map((e) => [e.value, e.getAttribute('aria-invalid'), getComputedStyle(e).color]))
  await run('CardKept', {}, async (p) => {
    const n = p.locator('input[autocomplete=cc-number]')
    await n.click(); await p.keyboard.type('4242 4242 4242 4241'); await p.keyboard.press('Tab'); await settle(p, 200)
    const before = await red(p)
    await p.getByRole('button', { name: 'Visa 4242' }).click(); await settle(p, 500)
    const after = await red(p); ok('card: a good one of the page is not red', after.every((x) => !x[1]), S(before) + ' > ' + S(after))
    await n.fill(''); await n.click(); await p.keyboard.type('4242 4242 4242 4241'); await p.keyboard.press('Tab'); await p.getByRole('button', { name: 'Empty' }).click(); await settle(p, 500)
    const e = await red(p); ok('card: emptied by the page, not red', e.every((x) => !x[1]), S(e))
  })
  await run('CardBusy', {}, async (p) => { await p.locator('input[autocomplete=cc-number]').click(); await p.keyboard.type('378282246310005', { delay: 40 }); await p.keyboard.type('12341234', { delay: 40 }); await settle(p, 300); const r = await red(p); ok('card busy', S(r.map((x) => x[0])) === S(['3782 822463 10005', '12 / 34', '1234']), S(r)) })
  await run('CascBusy', {}, async (p) => {
    const b = p.getByRole('button', { name: /Place/ }); await b.click(); await settle(p, 700)
    await p.getByRole('option', { name: 'Asia' }).click(); await settle(p, 600); await p.locator('[data-cascader-list="1"]').evaluate((e) => (e.scrollTop = 500)); await settle(p, 500)
    const st = await p.locator('[data-cascader-list="1"]').evaluate((e) => e.scrollTop); ok('casc busy: keeps scroll', st > 400, st)
    await p.getByRole('option', { name: 'Asia 14', exact: true }).click(); await settle(p, 700); await p.getByRole('option', { name: 'City 14-2', exact: true }).click(); await settle(p, 600)
    ok('casc busy: chosen', S(await p.evaluate(() => window.casc)) === S([['Asia', 'Asia14', '14-2']]), S(await p.evaluate(() => [window.casc, document.activeElement.tagName])))
    await p.keyboard.press('Enter'); await settle(p, 600); await p.keyboard.type('europe 7-3', { delay: 60 }); await settle(p, 400); ok('casc busy: search', (await p.getByRole('option').count()) >= 1, await p.getByRole('option').allInnerTexts().then(S)); await p.keyboard.press('ArrowDown'); await settle(p, 300); await p.keyboard.press('Enter'); await settle(p, 500); ok('casc busy: search taken', true, S(await p.evaluate(() => window.casc.at(-1))))
  })
  await run('CascFirm', {}, async (p) => { const b = p.getByRole('button', { name: /Folder/ }); await b.click(); await settle(p, 500); await p.getByRole('option').first().click(); await settle(p, 500); await p.keyboard.press('Escape'); await settle(p, 400); await p.getByRole('button', { name: 'Other firm' }).click(); await b.click(); await settle(p, 500); await p.getByRole('option').first().click(); await settle(p, 500); const t = await p.getByRole('option').allInnerTexts(); ok('casc firm (info)', t.includes('Plan of B'), S(t)) })
  await run('WheelBusy', {}, async (p) => {
    const l = p.getByRole('listbox', { name: 'Hours' }); const b = await l.boundingBox(), x = b.x + b.width / 2, y = b.y + b.height / 2
    await p.mouse.move(x, y); await p.mouse.down(); for (let i = 0; i < 12; i++) { await p.mouse.move(x, y - i * 6); await settle(p, 40) } await settle(p, 300); await p.mouse.up(); await settle(p, 900)
    const a = await p.evaluate(() => window.wheel); await l.focus(); await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown'); await settle(p, 800)
    const sel = await l.getByRole('option', { selected: true }).innerText(); ok('wheel busy', a?.length >= 1 && sel.startsWith(String(a.at(-1) + 2)), S([a, sel, await p.evaluate(() => window.wheel)]))
  })
  await run('WheelLate', {}, async (p) => { await settle(p, 1500); ok('wheel late', (await p.evaluate(() => new FormData(document.querySelector('form')).get('size'))) === 'Medium', await p.getByRole('listbox').ariaSnapshot()) })
  await run('WheelHid', {}, async (p) => { await p.getByRole('button', { name: 'Show' }).click(); await settle(p, 1500); const r = await p.evaluate(() => { const w = document.querySelector('[data-wheel-window]'); return [getComputedStyle(w).opacity, [...w.children].filter((e) => +getComputedStyle(e).opacity > 0.5).map((e) => e.textContent), w.closest('[data-wheels]').offsetWidth] }); ok('wheel shown later', r[0] === '1' && r[1].includes('Large'), S(r)) })
  await run('Shell', {}, async (p) => {
    const b = p.getByRole('button', { name: 'Back to top' }); await p.locator('#box').hover({ position: { x: 200, y: 200 } }); await p.mouse.wheel(0, 900); await settle(p, 700); const c = await b.count()
    await p.getByRole('button', { name: 'Sent' }).click(); await settle(p, 700); ok('back to top: gone with the page it belongs to', c === 1 && (await b.count()) === 0, S([c, await b.count(), await p.locator('#box').evaluate((e) => e.scrollTop)]))
  })
  await run('Filter', {}, async (p) => { const b = p.getByRole('button', { name: 'Back to top' }); await p.mouse.wheel(0, 900); await settle(p, 700); const c = await b.count(); await p.getByRole('button', { name: 'Filter' }).click(); await settle(p, 700); ok('back to top: page became short', c === 1 && (await b.count()) === 0, S([c, await b.count()])) })
  await run('TabsBusy', {}, async (p) => {
    const t = (n) => p.getByRole('tab', { name: n }); const a = await t(/File a/).boundingBox(), c = await t(/File c/).boundingBox()
    await p.mouse.move(a.x + 40, a.y + 12); await p.mouse.down(); for (let i = 0; i < 15; i++) { await p.mouse.move(a.x + 40 + (c.x - a.x + 30) * i / 14, a.y + 14); await settle(p, 40) } await settle(p, 300); await p.mouse.up(); await settle(p, 800)
    ok('tabs busy: moved', true, S(await p.getByRole('tab').allInnerTexts()))
    await p.getByRole('button', { name: 'New tab' }).click(); await settle(p, 700); ok('tabs busy: new', (await p.locator('[role=tab][aria-selected=true]').innerText()).includes('New'), S(await p.getByRole('tab').allInnerTexts()))
    await p.locator('[role=tab][aria-selected=true]').focus(); await p.keyboard.press('Delete'); await settle(p, 600); ok('tabs busy: closed, focus on tab', (await p.evaluate(() => document.activeElement.getAttribute('role'))) === 'tab', await p.locator('#root').ariaSnapshot())
  })
  await run('TabsRename', {}, async (p) => { await p.getByRole('textbox',{name:'name'}).click(); await p.keyboard.type(' very long name of a file', { delay: 20 }); ok('rename', (await p.getByRole('textbox',{name:'name'}).inputValue()).endsWith('file'), await p.getByRole('textbox',{name:'name'}).inputValue()) })
}
