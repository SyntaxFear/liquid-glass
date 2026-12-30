module.exports = async ({ open, ok, settle }) => {
  const J = JSON.stringify, only = (process.env.ONLY || 'today,join,studio,gallery,teach').split(',')
  const p = await open('school/App', { nogl: true, timeout: 5000, width: 1000, height: 900 })
  const hit = async (l) => { await l.first().scrollIntoViewIfNeeded(); const b = await l.first().boundingBox(); await p.mouse.click(b.x + b.width / 2, b.y + b.height / 2) }
  const st = () => p.evaluate(() => window.store), sent = () => p.evaluate(() => window.sent)
  const go = async (t) => { await p.evaluate((t) => { location.hash = t }, t); await settle(p, 900) }
  const text = () => p.evaluate(() => document.body.innerText)
  const part = async (n, f) => { if (!only.includes(n)) return; await go(n); try { await f() } catch (e) { ok(n + ' to its end', false, e.message.slice(0, 400)) } }
  await part('today', async () => {
    // vote, change mind, server refuses
    await hit(p.getByText('Swing', { exact: true })); await settle(p, 100); await hit(p.getByText('Fado, with live guitar')); await settle(p, 800)
    ok('poll: vote changed', (await st()).vote === 'fado' && /45 votes/.test(await text()), J(await sent()))
    await p.evaluate(() => { window.fail = 1 }); await hit(p.getByText('Swing', { exact: true })); await settle(p, 150); ok('poll: seen at once', (await p.getByRole('radio', { name: 'Swing' }).getAttribute('aria-checked')) === 'true')
    await settle(p, 900); ok('poll: refused, back to fado', (await p.getByRole('radio', { name: /Fado/ }).getAttribute('aria-checked')) === 'true' && (await st()).vote === 'fado'); ok('toast', /Not saved/.test(await text()))
    for (const d of ['Tuesday', 'Thursday', 'Wednesday']) await hit(p.getByText(d, { exact: true })); await settle(p, 700)
    ok('poll multiple', J((await st()).evenings.sort()) === '["thu","tue"]', J((await st()).evenings))
    // steps
    await p.getByRole('checkbox', { name: /soft shoes/ }).click(); await settle(p, 700); ok('steps: ticked', (await st()).done.includes('shoes') && /2 of 4/.test(await text()))
    await p.evaluate(() => { window.fail = 1 }); await p.getByRole('checkbox', { name: /Draw something/ }).click(); await settle(p, 1100); ok('steps: refused', !(await st()).done.includes('draw') && /2 of 4/.test(await text()), J((await st()).done))
    // stories: reply, next, close
    await p.getByRole('button', { name: /Vera/ }).first().click(); await settle(p, 700)
    const v = p.locator('[data-glass-story-viewer]'); const says = () => v.locator('[role=status]').first().textContent()
    ok('story: first unseen', /Lights/.test(await says()), await says())
    await v.locator('input').fill('Lovely!'); await p.keyboard.press('Enter'); await settle(p, 700); ok('story: reply sent', J(await sent()).includes('Lovely!')); 
    await p.mouse.click(700, 400); await settle(p, 200); console.log('  after press', await v.count() && await says())
    await p.keyboard.press('Escape'); await settle(p, 600); console.log('  viewer left', await v.count()); if (await v.count()) { await p.keyboard.press('Escape'); await settle(p, 600) }
    ok('story: seen kept', (await st()).seen.includes('s2'), J((await st()).seen))
    await p.getByRole('button', { name: /Tomás/ }).first().click(); await settle(p, 6500); console.log('  after 6.5 s', await v.count() ? await says() : 'shut'); await p.keyboard.press('Escape'); await settle(p, 500)
    // tips: buttons and flick
    await p.getByRole('button', { name: 'Next card' }).click(); await settle(p, 600); const b = await p.getByRole('heading', { name: 'Warm feet first' }).boundingBox(); await p.mouse.move(b.x + 60, b.y + 60); await p.mouse.down(); for (let i = 1; i < 7; i++) await p.mouse.move(b.x + 60 + i * 35, b.y + 60); await p.mouse.up(); await settle(p, 900); ok('tips: flicked', /3 of 4/.test(await text()))
    await p.getByRole('button', { name: 'Dismiss' }).click(); await settle(p, 400); await p.getByRole('button', { name: 'Show the first steps' }).click(); await settle(p, 300); ok('steps: again', /2 of 4/.test(await text()))
    await p.getByRole('button', { name: 'See the plans' }).click(); await settle(p, 900); ok('goes to plans', /One class/.test(await text()))
  })
  await part('join', async () => {
    const c = p.getByRole('button', { name: 'Choose One class' })
    await c.click(); await settle(p, 500); await p.getByRole('button', { name: 'Not now' }).click(); await settle(p, 800); ok('plan: thought better', (await c.count()) === 1 && (await st()).plan === 'taster' && !/Did not work/.test(await text()))
    await p.evaluate(() => { window.fail = 1 }); await c.click(); await settle(p, 500); await p.getByRole('button', { name: 'Take it' }).click(); await settle(p, 900); console.log('  failed says', JSON.stringify(await p.getByRole('article').nth(1).innerText()))
    await settle(p, 2500); await p.getByRole('tab', { name: /Yearly/ }).or(p.getByRole('radio', { name: /Yearly/ })).first().click(); await settle(p, 900); ok('yearly', /38\.50/.test(await text()), (await text()).match(/€\S+/g)?.join(' '))
    await p.getByRole('button', { name: /One class/ }).first().click(); await settle(p, 500); await p.getByRole('button', { name: 'Take it' }).click(); await settle(p, 3000); ok('plan: taken', (await st()).plan === 'one' && J(await sent()).includes('["plan",["one","year"]]'), J((await sent()).slice(-3))); ok('its button says so', /Your plan/.test(await p.getByRole('article').nth(1).innerText()), await p.getByRole('article').nth(1).innerText())
    // address
    const f = (n) => p.getByLabel(n, { exact: true })
    await p.getByRole('button', { name: /^Save/ }).last().click(); await settle(p, 400); console.log('  focus after empty save', await p.evaluate(() => document.activeElement.name || document.activeElement.id))
    const street = p.getByRole('combobox', { name: /Street/ }); await street.click(); await p.keyboard.type('mark', { delay: 40 }); await settle(p, 900); await p.getByRole('option', { name: /548 Market/ }).click(); await settle(p, 500)
    ok('address filled', (await st()).address.city === 'San Francisco' && (await st()).address.postalCode === '94104', J((await st()).address)); ok('no red left', !(await p.locator('[aria-invalid=true]').count()), await p.locator('[aria-invalid=true]').count())
    await p.evaluate(() => { window.fail = 1 }); await p.getByRole('button', { name: /^Save/ }).last().click(); await settle(p, 900); ok('the server does not answer', /did not answer/.test(await text()))
    await settle(p, 1500); await p.getByRole('button', { name: /^Save/ }).last().click(); await settle(p, 900); ok('sent', /Welcome to the school/.test(await text()) && J((await sent()).at(-1)).includes('San Francisco'), J((await sent()).at(-1)))
    await settle(p, 2500); await p.getByLabel('City').fill('Atlantis'); await p.getByRole('button', { name: /Save/ }).last().click(); await settle(p, 900); ok('city refused', /No letter gets there/.test(await text())); await p.getByLabel('City').fill('Porto'); await settle(p, 200); ok('message gone as it is changed', !/No letter gets there/.test(await text()))
    await p.getByRole('combobox', { name: /Country/ }).click(); await settle(p, 400); await p.keyboard.type('portu'); await settle(p, 300); await p.keyboard.press('Enter'); await settle(p, 500); ok('country', (await st()).address.country === 'PT' && (await st()).address.region === '', J((await st()).address))
    await street.fill('rua'); await settle(p, 900); await p.getByRole('option', { name: /Almada/ }).click(); await settle(p, 400); await p.getByRole('button', { name: /Save/ }).last().click(); await settle(p, 900); ok('sent again', J((await sent()).at(-1)).includes('Almada'), J((await sent()).at(-1)))
  })
  await part('studio', async () => {
    const bb = await p.getByText('Draw here').boundingBox(), box = { x: bb.x + 300, y: bb.y + 140 }, line = async (dx, dy) => { await p.mouse.move(box.x + dx, box.y + dy); await p.mouse.down(); for (let i = 1; i < 12; i++) await p.mouse.move(box.x + dx + i * 9, box.y + dy + 20 * Math.sin(i)); await p.mouse.up(); await settle(p, 120) }
    await line(-100, -60); await line(-100, 0); await line(50, 40); ok('three lines', (await st()).homework?.strokes.length === 3)
    await p.getByRole('button', { name: 'Undo' }).click(); await settle(p, 100); ok('undone', (await st()).homework?.strokes.length === 2)
    await p.evaluate(() => { window.fail = 1 }); await p.getByRole('button', { name: 'Hand in' }).click(); await settle(p, 800); ok('kept', /still here/.test(await text()) && (await st()).homework?.strokes.length === 2)
    await p.getByRole('button', { name: 'Hand in' }).click(); await settle(p, 800); ok('handed in', J(await sent()).includes('homework') && (await st()).done.includes('draw'))
    await p.getByRole('button', { name: 'Redo' }).click(); await settle(p, 100); ok('redo after saving', (await st()).homework?.strokes.length === 3)
    await go('today'); await go('studio'); ok('come back: drawing there', (await p.locator('svg path[d]').count()) > 3 && (await st()).homework?.strokes.length === 3); console.log('  undo after coming back is', await p.getByRole('button', { name: 'Undo' }).isDisabled() ? 'off' : 'on')
    // font
    const font = p.getByRole('combobox', { name: 'Font' }); await font.click(); await settle(p, 400); await p.keyboard.type('mono'); await settle(p, 300); console.log('  mono finds', J(await p.getByRole('option').allInnerTexts())); await p.getByRole('option').first().click(); await settle(p, 400); console.log('  font', (await st()).font, await font.inputValue())
    // rooms
    for (const n of ['Hall', 'Kitchen', 'Drawing room']) { await p.getByRole('button', { name: n, exact: true }).click(); await settle(p, 500); ok('room ' + n, await p.getByRole('dialog', { name: n }).isVisible()) }
    const [d] = await Promise.all([p.waitForEvent('download'), p.getByRole('button', { name: 'List of paints' }).click()]); ok('file in a card', d.suggestedFilename() === 'Paints.txt', d.suggestedFilename())
    await p.keyboard.press('Escape'); await settle(p, 400); ok('card shut, point has the focus', (await p.evaluate(() => document.activeElement.getAttribute('aria-label'))) === 'Drawing room')
    await p.getByRole('button', { name: 'Worksheet' }).click(); await settle(p, 500); await p.getByRole('button', { name: 'Stop the download' }).click(); await settle(p, 400); ok('stopped', (await p.getByRole('button', { name: 'Worksheet' }).count()) === 1)
    await p.evaluate(() => { window.fail = 1 }); await p.getByRole('button', { name: 'Worksheet' }).click(); await settle(p, 1700); console.log('  failed:', J((await text()).match(/Try again|Worksheet/g))); const [e] = await Promise.all([p.waitForEvent('download'), p.getByRole('button', { name: /Try again|Worksheet/ }).first().click()]); ok('again', e.suggestedFilename() === 'Hands.txt')
  })
  await part('gallery', async () => {
    const at = () => p.locator('[data-work]').evaluateAll((a) => a.map((e) => { const r = e.getBoundingClientRect(); return [e.dataset.work, Math.round(r.x), Math.round(r.y), Math.round(r.right), Math.round(r.bottom)] }))
    const over = (a) => a.some((x, i) => a.some((y, j) => i < j && x[1] < y[3] && y[1] < x[3] && x[2] < y[4] && y[2] < x[4]))
    ok('no overlap', !over(await at())); await p.getByRole('tab', { name: 'Dance' }).or(p.getByRole('radio', { name: 'Dance' })).first().click(); await settle(p, 500); ok('filtered', (await at()).length === 3 && !over(await at()), J(await at()))
    await p.getByLabel('Search').fill('jump'); await settle(p, 300); ok('searched', (await at()).length === 1); await p.getByLabel('Search').fill(''); await p.getByRole('tab', { name: 'All', exact: true }).or(p.getByRole('radio', { name: 'All', exact: true })).first().click(); await settle(p, 500)
    await hit(p.getByText('About it')); await settle(p, 400); ok('unfolded, no overlap', !over(await at()), J(await at()))
    const r = p.getByRole('button', { name: 'Add to the wall' }); await r.click(); await settle(p, 400); await p.getByRole('menuitem', { name: 'Song' }).click(); await settle(p, 900); ok('added', (await at()).length === 7 && !over(await at()) && J(await sent()).includes('A song'))
    await p.evaluate(() => { window.fail = 1 }); await r.click(); await settle(p, 400); await p.getByRole('menuitem', { name: 'Note' }).click(); await settle(p, 1200); ok('refused, gone again', (await at()).length === 7 && !over(await at()))
    const [d] = await Promise.all([p.waitForEvent('download'), p.getByRole('button', { name: 'Download Lemon' }).click()]); ok('file of a card', d.suggestedFilename() === 'Lemon.txt')
  })
  await part('teach', async () => {
    await settle(p, 1500); await p.getByRole('button', { name: 'Work out' }).click(); await settle(p, 500); const pop = p.getByRole('dialog', { name: /Work out/ })
    for (const k of ['Times', '1', '.', '2', 'Equals']) { const b = pop.getByRole('button', { name: new RegExp('^' + k.replace('.', 'Decimal point') + '$', 'i') }).first(); await b.click() } await settle(p, 400); ok('24 × 1.2', (await st()).fee === 28.8, (await st()).fee)
    await p.keyboard.press('Escape'); await settle(p, 400); console.log('  field', await p.getByRole('textbox', { name: /Fee/ }).or(p.getByRole('spinbutton', { name: /Fee/ })).first().inputValue())
    const mins = p.getByRole('listbox', { name: /minutes|min/i }).first(); console.log('  listboxes', J(await p.getByRole('listbox').evaluateAll((a) => a.map((e) => [e.getAttribute('aria-label'), e.innerText.slice(0, 20)]))))
    const wb = await p.getByRole('listbox').nth(1).boundingBox(); await p.mouse.move(wb.x + wb.width / 2, wb.y + wb.height / 2); await p.mouse.down(); for (let i = 1; i < 6; i++) { await p.mouse.move(wb.x + wb.width / 2, wb.y + wb.height / 2 + i * 7); await settle(p, 30) } await p.mouse.up(); await settle(p, 1500); console.log('  lesson', (await st()).lesson / 60000)
    await p.getByRole('button', { name: /^Save/ }).last().click(); await settle(p, 900); const l = (await sent()).at(-1); ok('sent = store', +l[1].length === (await st()).lesson && +l[1].fee === (await st()).fee, J(l))
    await p.getByRole('button', { name: 'Next card' }).click(); await settle(p, 600); await p.getByRole('button', { name: 'Accept' }).last().click(); await settle(p, 900); console.log('  requests', J((await st()).requests), J((await sent()).at(-1)), (await text()).match(/\d of \d/)?.[0])
    await p.evaluate(() => { window.fail = 1 }); await p.getByRole('button', { name: 'Decline' }).last().click(); await settle(p, 1300); console.log('  refused', J((await st()).requests), (await text()).match(/\d of \d/)?.[0])
    for (let i = 0; i < 4 && (await st()).requests.length; i++) { await p.getByRole('button', { name: 'Decline' }).last().click(); await settle(p, 900) } ok('all answered', /All answered/.test(await text())); await p.getByRole('button', { name: 'Look for new' }).click(); await settle(p, 700); ok('new ones', /1 of 3/.test(await text()) && !/All answered/.test(await text()))
    const g = await p.getByRole('slider', { name: 'People in the house' }).boundingBox(); await p.mouse.move(g.x + g.width * 0.55, g.y + g.height * 0.4, { steps: 4 }); await settle(p, 500); await p.getByRole('button', { name: 'Book this hour' }).click(); await settle(p, 500); console.log('  booked', J((await sent()).at(-1)))
  })
  await p.done()
}
