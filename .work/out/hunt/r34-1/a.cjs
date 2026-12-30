module.exports = async ({ open, ok, settle }) => {
  const said = (p, k) => p.evaluate((k) => window.said.filter((x) => !k || x[0] === k).map((x) => x.slice(1)), k), clear = (p) => p.evaluate(() => (window.said = []))
  const J = JSON.stringify
  const vals = (p, n = 0) => p.locator('[role=group]').nth(n).locator('input[type=range]').evaluateAll((a) => a.map((e) => e.value).join())
  {
    const p = await open('a/EqUsage', { nogl: true })
    const g = p.locator('[role=group]').first(), b = await g.boundingBox(); ok('eq: 20rem wide', b.width === 320, b.width)
    const snap = await g.ariaSnapshot(); ok('eq: names and text', /60 Hz/.test(snap) && /15k Hz/.test(snap), snap)
    ok('eq: valuetext', (await g.locator('input').first().getAttribute('aria-valuetext')) === '0 dB', await g.locator('input').first().getAttribute('aria-valuetext'))
    await p.keyboard.press('Tab'); await p.keyboard.press('ArrowUp'); await p.keyboard.press('ArrowUp'); ok('eq: +2 dB', (await g.locator('input').first().getAttribute('aria-valuetext')) === '+2 dB', J(await said(p)))
    await clear(p); await p.keyboard.press('Shift+ArrowUp'); ok('eq: a tenth', J(await said(p, 'v')) === '[[[4,0,0,0,0,0]]]' && (await said(p, 'c')).length === 1, J(await said(p)))
    await p.keyboard.press('Home'); ok('eq: Home least', (await vals(p)).startsWith('-12')); await p.keyboard.press('End'); ok('eq: End most', (await vals(p)).startsWith('12'))
    await p.keyboard.press('Tab'); ok('eq: Tab leaves', !(await p.evaluate(() => document.activeElement.closest?.('[role=group]'))))
    // hold every band while dragging: value shown moves; between bands
    await p.done()
  }
  {
    const p = await open('a/EqControlled', { nogl: true }); ok('missing is 0', (await vals(p)) === '1,2,0', await vals(p))
    const pad = await p.locator('[data-drawer-no-drag]').first().boundingBox(); const x = (i) => pad.x + pad.width * (i + 0.5) / 3
    await p.mouse.dblclick(x(2), pad.y + 40); ok('double press: defaultValue', (await vals(p)) === '1,2,3', await vals(p))
    const n = await p.locator('input').evaluateAll((a) => a.map((e) => e.ariaLabel)); ok('names', J(n) === '["Bass","Mid range","Top"]', J(n)); await p.done()
  }
  {
    const p = await open('a/EqMin', { nogl: true }); ok('missing under min', (await vals(p)) === '20,10', await vals(p)); ok('unit', (await p.locator('input').first().getAttribute('aria-valuetext')) === '+20 percent', await p.locator('input').first().getAttribute('aria-valuetext')); await p.done()
  }
  {
    const p = await open('a/EqForm', { nogl: true }); await p.getByText('Send').click(); ok('form elsewhere, in order', (await p.evaluate(() => window.sent)) === 'gain=1&gain=0&gain=-4', await p.evaluate(() => window.sent))
    await p.locator('input').first().focus(); await p.keyboard.press('ArrowUp'); await p.getByText('Reset').click(); await settle(p, 50); ok('reset', (await vals(p)) === '1,0,-4', await vals(p))
    const s = await p.locator('[role=group]').nth(1).ariaSnapshot(); ok('named by field', /Sound/.test(s), s); const f = p.locator('[role=group]').nth(1).locator('input').first(); await f.focus(); await p.keyboard.press('ArrowUp'); ok('readOnly focusable, not moved', !(await said(p)).length && (await f.evaluate((e) => e === document.activeElement))); const b = await p.locator('[data-drawer-no-drag]').nth(1).boundingBox(); await p.mouse.click(b.x + 40, b.y + 30); ok('nor by hand', !(await said(p)).length); await p.done()
  }
  {
    const p = await open('a/EqDialog', { nogl: true }); const b = await p.locator('[role=dialog] [data-drawer-no-drag]').boundingBox(); await p.mouse.move(b.x + 20, b.y + 30); await p.mouse.down(); await p.mouse.move(b.x + 20, b.y + 60, { steps: 3 }); await p.keyboard.press('Escape'); await p.mouse.up(); await settle(p, 400); ok('Escape: back, dialog open', (await p.locator('[role=dialog]').count()) === 1 && !(await said(p)).length && (await p.locator('[role=dialog] input[type=range]').first().inputValue()) === '0'); await p.done()
  }
  { const p = await open('a/EqDe', { nogl: true }); const t = await p.locator('input').first().getAttribute('aria-valuetext'); ok('locale', t === '+2,5 dB', t); await p.done() }
  { const p = await open('a/EqTall', { nogl: true }); const h = await p.locator('[role=group]').evaluateAll((a) => a.map((e) => [e.offsetWidth, e.offsetHeight, e.querySelector('[data-drawer-no-drag]').offsetHeight])); ok('heights', h[0][1] === 384 && h[0][0] === 160 && h[1][2] === 384, J(h)); await p.screenshot({ path: __dirname + '/tall.png', clip: { x: 0, y: 0, width: 1000, height: 420 } }); await p.done() }
  // ── coupon
  {
    const p = await open('a/CpUsage', { nogl: true }); const g = p.locator('[role=group]').first()
    ok('cp name', (await p.getByRole('group', { name: '20% off Your first order' }).count()) === 1); ok('cp button name', (await p.getByRole('button', { name: 'Apply Your first order' }).count()) === 1, await g.ariaSnapshot()); ok('cp date with year', /Until January 31, 2027/.test(await g.innerText()) , await g.innerText())
    const b = p.getByRole('button', { name: /Apply/ })
    await p.evaluate(() => (window.answer = () => new Promise((r) => setTimeout(() => r(false), 700)))); await b.focus(); await p.keyboard.press('Enter'); await settle(p, 400); ok('waits: Checking said', /Checking/.test(await p.locator('[role=status]').allInnerTexts().then((a) => a.join('|'))), (await p.locator('[role=status]').allTextContents()).join('|')); await settle(p, 500); ok('Not valid said, focus', (await p.locator('[role=status]').allTextContents()).join('').includes('Not valid') && (await b.evaluate((e) => e === document.activeElement)))
    await p.evaluate(() => (window.answer = () => Promise.reject(Object.assign(new Error('x'), { name: 'Error' })))); const errs = p.errs.length; await p.evaluate(() => (window.answer = () => false)); await p.keyboard.press('Enter'); await settle(p, 50); ok('pressed again: asked', (await said(p, 'apply')).length === 2, J(await said(p)))
    await p.evaluate(() => (window.answer = () => undefined)); await p.keyboard.press('Enter'); await settle(p, 100); ok('taken once', J(await said(p, 'on')) === '[[true]]'); await settle(p, 2500); ok('stays Applied', /Applied/.test(await g.innerText())); await p.keyboard.press('Enter'); ok('no more', (await said(p, 'apply')).length === 3); await p.done()
  }
  {
    const p = await open('a/CpKept', { nogl: true }); const g = p.locator('#c'); ok('words', /Bis 5\. März 2099/.test(await g.innerText()), await g.innerText()); ok('copy name', (await p.getByRole('button', { name: 'Kopieren' }).count()) === 1); ok('width, corners', await g.evaluate((e) => e.offsetWidth === 320 && getComputedStyle(e).borderRadius === '10px'), await g.evaluate((e) => getComputedStyle(e).borderRadius))
    await p.getByRole('button', { name: /Nehmen/ }).click(); await settle(p, 400); ok('Prüfen', /Prüfen/.test(await g.innerText())); await settle(p, 500); ok('Drin', /Drin/.test(await g.innerText()) && J(await said(p, 'on')) === '[[true]]'); await p.evaluate(() => window.setOn(false)); await settle(p, 300); ok('taken back', /Nehmen/.test((await p.getByRole('button').allTextContents()).join())); await p.done()
  }
  { const p = await open('a/CpNarrow', { nogl: true, width: 900 }); const r = await p.locator('[role=group]').evaluateAll((a) => a.map((e) => { const o = e.querySelector('[id$=-offer]').getBoundingClientRect(), t = e.querySelector('[id$=-title]').getBoundingClientRect(); return o.bottom <= t.top })); ok('under 400 over the rest', J(r) === '[true,false]', J(r)); await p.done() }
  { const p = await open('a/CpDef', { nogl: true }); await p.getByRole('button', { name: /Applied/ }).click({ force: true }); ok('defaultApplied', !(await said(p)).length); await p.done() }
  { const p = await open('a/CpRead', { nogl: true }); ok('only read', (await p.getByRole('button').count()) === 0); await p.done() }
  { const p = await open('a/CpNoCode', { nogl: true }); await p.getByRole('button').click(); ok('no code: empty text', J(await said(p, 'apply')) === '[[""]]'); await p.done() }
  { const p = await open('a/CpCart', { }); await p.getByRole('button', { name: /Apply/ }).click(); await settle(p, 300); await p.screenshot({ path: __dirname + '/cart.png', clip: { x: 0, y: 0, width: 420, height: 300 } }); ok('last day still counts', /Until/.test(await p.locator('[role=group]').innerText())); await p.done() }
}
