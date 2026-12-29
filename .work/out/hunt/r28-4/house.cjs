const only = process.env.ONLY
module.exports = async ({ open, ok, settle }) => {
  const run = async (n, f) => { if (!only || only.split(',').includes(n)) try { await f() } catch (e) { ok(n + ' ran', false, e.message.slice(0, 500)) } }
  const st = (p) => p.evaluate(() => state), act = (p) => p.evaluate(() => { const a = document.activeElement; return (a.getAttribute('aria-label') || a.getAttribute('aria-valuetext') || a.innerText || a.tagName).slice(0, 70).replace(/\n/g, ' ') + '|' + (a.getAttribute('role') || a.tagName) })
  const wide = (p) => p.evaluate(() => Math.max(document.documentElement.scrollWidth, innerWidth) - screen.width)
  const ink = async (p, a, b, d) => { const s = p.getByRole('dialog').locator('svg[aria-label="The flat from above"]'); const r = await s.boundingBox(); await p.mouse.move(r.x + a * r.width, r.y + b * r.height); await p.mouse.down(); await p.mouse.move(r.x + (a + d) * r.width, r.y + (b + d) * r.height, { steps: 8 }); await p.mouse.up() }
  await run('pic', async () => { for (const [theme, width] of process.env.PH ? [['dark', 390]] : [['light', 1280]]) { const p = await open('house/House', { theme, width, height: 900, touch: width < 500, wait: 3000 })
    await p.screenshot({ path: __dirname + `/h-${theme}-1.png` }); await p.locator('#flow').scrollIntoViewIfNeeded(); await settle(p, 500); await p.screenshot({ path: __dirname + `/h-${theme}-2.png` }); ok('no wider', (await wide(p)) <= 0, await wide(p))
    await p.evaluate(() => scrollTo(0, 0)); await settle(p, 500); await p.getByRole('button', { name: 'Report', exact: true }).click(); await settle(p, 2000); await ink(p, 0.5, 0.4, 0.15); await settle(p, 500); await p.screenshot({ path: __dirname + `/h-${theme}-3.png` }); await p.keyboard.press('Escape'); await settle(p, 1500); await p.getByRole('button', { name: 'Crew', exact: true }).click(); await settle(p, 2000); await p.screenshot({ path: __dirname + `/h-${theme}-4.png` }); await p.done() } })
  await run('mouse', async () => {
    const p = await open('house/House', { nogl: true, width: 1280, height: 900 })
    const g = await p.locator('#plan [role=slider], #plan [tabindex="0"]').first().boundingBox(); console.log('gantt', JSON.stringify(g))
    const bar = (n) => p.evaluate((n) => { const t = [...document.querySelectorAll('#plan [data-bar], #plan [data-task]')]; return t.map((e) => e.outerHTML.slice(0, 120)) }, n); console.log((await bar()).slice(0, 2).join('\n'))
    await p.done()
  })
  await run('report', async () => {
    const p = await open('house/House', { nogl: true, width: 1280, height: 900 })
    await p.getByRole('button', { name: 'Report', exact: true }).click(); await settle(p, 1000); await p.getByRole('button', { name: 'Send' }).click(); await settle(p, 400); ok('asks for the mark', await p.getByText('Mark the place first.').last().isVisible()); console.log(await act(p))
    await ink(p, 0.3, 0.3, 0.2); await settle(p, 300); await ink(p, 0.6, 0.3, 0.1); await settle(p, 300); ok('two lines', (await st(p)).ink === 2, (await st(p)).ink); ok('the word goes', !(await p.getByText('Mark the place first.').count()))
    await p.keyboard.press('Control+z'); await settle(p, 300); ok('back one', (await st(p)).ink === 1); await p.getByRole('dialog').getByRole('textbox').fill('It drips'); await p.keyboard.press('Control+z'); await settle(p, 200); ok('undo in the field is the field\'s', (await st(p)).ink === 1); await p.getByRole('dialog').getByRole('textbox').fill('It drips')
    await p.keyboard.press('Escape'); await settle(p, 900); await p.getByRole('button', { name: 'Report', exact: true }).click(); await settle(p, 1000); ok('closed and opened: the line is there', (await st(p)).ink === 1); await p.getByRole('dialog').getByRole('textbox').fill('It drips'); await p.keyboard.press('Enter'); await settle(p, 1500)
    ok('sent', JSON.stringify((await st(p)).reports) === '[["It drips",1]]', JSON.stringify(await st(p)) + JSON.stringify(await p.evaluate(() => window.Lsent))); console.log('focus', await act(p))
    await p.getByRole('button', { name: 'Report', exact: true }).click(); await settle(p, 1000); ok('second: empty sheet', (await st(p)).ink === 0 && (await p.getByRole('dialog').locator('canvas, svg path[data-stroke]').count()) >= 0); await p.screenshot({ path: __dirname + '/h-again.png' })
    await p.done()
  })
  await run('crew', async () => {
    const p = await open('house/House', { nogl: true, width: 1280, height: 900 })
    await p.getByRole('button', { name: 'Crew', exact: true }).click(); await settle(p, 1000); console.log('focus', await act(p)); const D = p.getByRole('dialog')
    await D.getByRole('option', { name: 'Mei Chen' }).click(); await D.getByRole('button', { name: 'Add', exact: true }).click(); await settle(p, 400); await D.getByRole('option', { name: 'Ana Beridze' }).dblclick(); await settle(p, 400); ok('one over, one back', (await st(p)).picked.join() === 'p1,p7', (await st(p)).picked.join())
    await D.getByRole('button', { name: 'Cancel' }).click(); await settle(p, 900); ok('cancelled', (await st(p)).crew.roof.join() === 'p0,p1'); await p.getByRole('button', { name: 'Crew', exact: true }).click(); await settle(p, 1000); ok('as it was', (await st(p)).picked.join() === 'p0,p1' && (await D.getByRole('listbox').nth(1).getByRole('option').count()) === 2)
    await D.getByRole('textbox').or(D.getByRole('searchbox')).first().fill('ma'); await settle(p, 300); await D.getByRole('checkbox').first().click().catch(async () => D.getByRole('button', { name: /Select all/ }).first().click()); await D.getByRole('button', { name: 'Add', exact: true }).click(); await settle(p, 500); console.log('ma', (await st(p)).picked.join()); await D.getByRole('button', { name: 'Save' }).click(); await settle(p, 1200); ok('saved', !(await st(p)).team && (await st(p)).crew.roof.length === 3, JSON.stringify((await st(p)).crew)); await p.done()
  })
  await run('touch', async () => {
    const p = await open('house/House', { nogl: true, width: 390, height: 844, touch: true }); await p.getByRole('button', { name: 'Crew', exact: true }).tap(); await settle(p, 1000); const D = p.getByRole('dialog'), b = await D.boundingBox(); ok('dialog in sight', b.x >= 0 && b.x + b.width <= 390 && b.y >= 0 && b.y + b.height <= 844, JSON.stringify(b)); await p.screenshot({ path: __dirname + '/h-crew-phone.png' })
    await D.getByRole('option', { name: 'Ingrid Dahl' }).tap(); await D.getByRole('button', { name: 'Add', exact: true }).tap(); await settle(p, 400); await D.getByRole('button', { name: 'Save' }).tap(); await settle(p, 1200); ok('saved', (await st(p)).crew.roof.length === 3)
    await p.getByRole('button', { name: 'Report', exact: true }).tap(); await settle(p, 1000); const s = await D.locator('svg[aria-label="The flat from above"]').boundingBox(); const c = await p.context().newCDPSession(p); const t = (type, x, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] })
    await t('touchStart', s.x + 80, s.y + 40); for (let i = 1; i < 12; i++) await t('touchMove', s.x + 80 + i * 4, s.y + 40 + i * 9); await t('touchEnd'); await settle(p, 600); ok('drawn down by a finger: a line, the sheet stays', (await st(p)).ink === 1 && (await st(p)).side && Math.abs((await D.locator('svg[aria-label="The flat from above"]').boundingBox()).y - s.y) < 2, JSON.stringify(await st(p)).slice(-90)); await p.done()
  })
}
