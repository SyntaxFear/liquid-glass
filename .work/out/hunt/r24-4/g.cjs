module.exports = async ({ open, ok, settle }) => {
  const L = (p) => p.evaluate(() => JSON.stringify(window.lg)), W = process.env.ONLY, o = (p) => p.textContent('#o'), shot = (p, n) => p.screenshot({ path: `${__dirname}/${n}.png` })
  let p
  const b = (n) => p.getByRole('button', { name: n, exact: true })
  if (W === 'flow') {
    p = await open('g/Pipe', {})
    const at = async (n) => { const all = await Promise.all((await p.getByText(n, { exact: true }).all()).map((x) => x.boundingBox())); const r = all.filter((x) => x && x.width > 12 && x.x + x.width > 33)[0]; console.log(n, all.length, JSON.stringify(r)); return [r.x + r.width / 2, r.y + r.height / 2] }
    await p.mouse.move(...(await at('Build')), { steps: 5 }); await settle(p, 900); console.log('hover', await o(p)); await shot(p, 'g1')
    await b('Next').click(); await b('Next').click(); await b('More').click(); await settle(p, 1500); console.log('left', await o(p)); await shot(p, 'g2')
    await p.mouse.click(...(await at('Deploy'))); await settle(p, 500); console.log('click', await o(p)); await b('More').click(); await settle(p, 900)
    await p.getByRole('slider').focus()
    for (const k of ['Home', 'ArrowDown', 'ArrowDown', 'ArrowRight', 'End', 'Escape']) { await p.keyboard.press(k); await settle(p, 100); console.log(k, await o(p)) }
    console.log(await L(p)); await p.done()
    p = await open('g/Pipe', { width: 390, touch: true, theme: 'dark' }); await p.touchscreen.tap(...(await at('Test'))); await settle(p, 1200); console.log('tap', await o(p)); await shot(p, 'g3'); await p.done()
  }
  if (W === 'transfer') {
    const opt = (n) => p.getByRole('option', { name: n })
    p = await open('g/Cols', { nogl: true }); await b('Columns').click(); await settle(p, 500)
    await opt('Total').click(); await opt('Status').click(); await b('Add').click(); await settle(p, 300); await opt('Notes').dblclick(); await settle(p, 300)
    await p.getByPlaceholder('Filter').first().fill('ow'); await opt('Owner').click(); await b('Add').click(); await p.getByPlaceholder('Filter').first().fill(''); await settle(p, 200)
    await opt('City').click(); await b('Remove').click(); await settle(p, 300); await opt('Name').click({ force: true }); await shot(p, 'g4')
    await b('Save').click(); await settle(p, 900); console.log(await o(p), await L(p), await p.getByRole('dialog').count())
    await b('Columns').click(); await settle(p, 500); await p.getByRole('checkbox').first().click(); await b('Add').click(); await settle(p, 200); await p.keyboard.press('Escape'); await settle(p, 500); console.log('escaped', await o(p))
    await b('Columns').click(); await settle(p, 500); console.log(await p.getByRole('listbox').evaluateAll((l) => l.map((e) => e.innerText.replace(/\n+/g, ' ')))); await p.done()
    p = await open('g/Live', { nogl: true }); await opt('City').dblclick(); await opt('Date').dblclick(); await opt('Total').dblclick(); await settle(p, 900); ok('live', (await o(p)) === 'city,date', (await o(p)) + (await L(p)))
    await p.locator('[role=option]').first().focus(); for (const k of ['ArrowDown', 'Space', 'ArrowDown', 'Space', 'Tab', 'Enter']) await p.keyboard.press(k)
    await settle(p, 500); console.log(await o(p), await p.evaluate(() => document.activeElement.ariaLabel)); await p.done()
    p = await open('g/Cols', { width: 390, height: 740, touch: true }); await b('Columns').tap(); await settle(p, 900); await opt('Total').tap(); await b('Add').tap(); await settle(p, 900); await shot(p, 'g5'); await p.done()
    p = await open('g/Live', { theme: 'dark' }); await opt('City').click(); await b('Add').click(); await settle(p, 1200); await shot(p, 'g6'); await p.done()
  }
  if (W === 'org') {
    p = await open('g/Org', { nogl: true })
    const text = (n) => p.getByText(n, { exact: true }).first(), act = () => p.evaluate(() => document.activeElement.innerText?.slice(0, 20))
    await text('Mateo Silva').click(); await settle(p, 600); console.log(await L(p), await p.getByRole('dialog').count()); await p.getByLabel('Name').fill('Matteo'); await b('Add under').click(); await settle(p, 900); await shot(p, 'g7')
    await text('Lena Vogt').click(); await settle(p, 600); await b('Remove').click(); await settle(p, 900); await shot(p, 'g8'); console.log(await p.getByRole('treeitem').evaluateAll((l) => l.map((e) => e.innerText.split('\n')[0])))
    await text('Omar Said').click(); await settle(p, 500); await p.keyboard.press('Escape'); await settle(p, 600); console.log('focus', await act()); await text('Omar Said').click(); await settle(p, 600); console.log('again', await p.getByRole('dialog').count()); await p.keyboard.press('Escape'); await settle(p, 500)
    for (const k of ['Home', 'ArrowDown', 'ArrowLeft', 'ArrowDown']) { await p.keyboard.press(k); await settle(p, 300) }
    console.log(await act()); await p.keyboard.press('Enter'); await settle(p, 500); console.log(await L(p)); await p.done()
    p = await open('g/Org', { theme: 'dark', width: 390, touch: true }); await text('Mateo Silva').tap(); await settle(p, 1500); await shot(p, 'g9'); await p.done()
  }
}
