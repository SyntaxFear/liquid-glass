module.exports = async ({ open, ok, settle }) => {
  const D = __dirname, W = (p, f, a) => p.evaluate(f, a)
  const T = async (n, f) => { try { await f() } catch (e) { ok(n + ' ran', false, e.message.slice(0, 300)) } }
  await T('stack', async () => {
    let p = await open('one/StackUsage', { nogl: true }); await W(p, (t) => window.put(t), Array.from({ length: 4 }, (_, i) => ({ id: 'abcd'[i], title: 'T' + i, text: 'word '.repeat(5 + i * 30) }))); await settle(p, 300)
    const y = async () => (await p.locator('#under').boundingBox()).y; const a = await y(); console.log('under', a, (await p.locator('[role=group]').first().innerText()).slice(0, 80))
    await p.getByRole('button', { name: 'Next card' }).click(); await settle(p, 900); console.log('under after next', await y()); await W(p, () => window.put([])); await settle(p, 500); console.log('emptied', await p.locator('body').innerText()); await p.done()
    if (0) { p = await open('one/Stack2', {}); await settle(p, 1200); await p.screenshot({ path: D + '/stack.png' }); await p.getByRole('button', { name: 'Go a' }).click(); ok('press in card', await W(p, () => window.pressed === 'a')); await p.getByRole('button', { name: 'Next card' }).first().click(); await settle(p, 900); await p.getByRole('button', { name: 'Read more' }).first().click(); await settle(p, 700); await p.screenshot({ path: D + '/stack2.png' }); await p.done() }
    p = await open('one/StackControls', { nogl: true }); await p.getByText('One').first().click(); await settle(p, 600); await p.getByRole('option', { name: 'Two' }).click(); await settle(p, 500); console.log('sel', await p.locator('body').innerText()); await p.getByRole('tab', { name: 'Right' }).first().focus(); await p.keyboard.press('ArrowRight'); await settle(p, 500); console.log('count', await p.locator('[aria-live]').innerText())
    const r = await p.getByRole('tab', { name: 'Left' }).first().boundingBox(); await p.mouse.move(r.x + 10, r.y + 10); await p.mouse.down(); await p.mouse.move(r.x + 200, r.y + 10, { steps: 8 }); await p.mouse.up(); await settle(p, 900); console.log('after tabs drag', await p.locator('[aria-live]').innerText()); await p.done()
  })
  await T('flip', async () => {
    let p = await open('one/Flip', { nogl: true }); const told = () => W(p, () => JSON.stringify(window.told ?? []))
    await p.getByRole('button', { name: 'Ask' }).click(); await settle(p, 700); await p.getByText('Words in it').click(); await settle(p, 200); ok('words in a dialog out of the card turn nothing', (await told()) === '[]', await told()); await p.mouse.click(20, 700); await settle(p, 700); ok('press on the dim turns nothing', (await told()) === '[]', await told()); console.log('dialogs', await p.getByRole('dialog').count())
    await p.getByRole('button', { name: 'Menu' }).click(); await settle(p, 600); await p.getByRole('menuitem', { name: 'First' }).click(); await settle(p, 600); ok('menu item turns nothing', (await told()) === '[]', await told())
    await p.getByRole('button', { name: 'Menu' }).click(); await settle(p, 600); await p.mouse.click(260, 215); await settle(p, 600); console.log('press on card with the menu open', await told())
    await p.getByText('One').first().click(); await settle(p, 600); await p.getByRole('option', { name: 'Two' }).click(); await settle(p, 600); console.log('select', await told()); await p.done()
    p = await open('one/FlipList', { nogl: true, touch: true, width: 390 }); await p.locator('[data-flip-card]').tap(); await settle(p, 900); await p.getByRole('button', { name: 'Next word' }).tap(); await settle(p, 300); ok('another key: front', (await p.locator('[data-flip-side=front]').getAttribute('inert')) === null); await p.done()
    p = await open('one/Flip', { theme: 'dark' }); await settle(p, 1200); await p.screenshot({ path: D + '/flip.png' }); await p.done()
  })
  if (process.env.SHORT) return
  await T('tilt', async () => {
    let p = await open('one/Tilt', { nogl: true }); const b = await p.locator('[data-tilt-card]').first().boundingBox(); await p.mouse.move(b.x + 40, b.y + 20, { steps: 4 }); await settle(p, 500); await p.getByRole('button', { name: 'Menu' }).click(); await settle(p, 800); await p.screenshot({ path: D + '/tilt.png' }); await p.getByRole('menuitem', { name: 'First' }).click(); await settle(p, 300); ok('menu in tilt', await W(p, () => window.picked === 1)); await p.getByLabel('Name').click(); await p.keyboard.type('abc'); ok('field', (await p.getByLabel('Name').inputValue()) === 'abc'); await p.done()
  })
  await T('spot', async () => {
    let p = await open('one/Spot', {}); await settle(p, 1200); await p.mouse.move(250, 60, { steps: 3 }); await settle(p, 500); await p.screenshot({ path: D + '/spot.png' }); const [a, b] = [await p.locator('#c1').boundingBox(), await p.locator('#c2').boundingBox()]; ok('grid in spot', a.y === b.y && b.x > a.x, JSON.stringify([a, b])); await p.getByRole('button', { name: 'Menu' }).click(); await settle(p, 700); await p.screenshot({ path: D + '/spot2.png' }); await p.done()
  })
  await T('bento', async () => {
    let p = await open('one/BentoKit', {}); await settle(p, 1200); await p.screenshot({ path: D + '/bento.png' }); await p.done(); p = await open('one/Bento', { nogl: true, width: 390 }); await p.screenshot({ path: D + '/bento2.png' }); await p.done()
  })
  await T('masonry', async () => {
    let p = await open('one/Masonry', { nogl: true }); await p.getByRole('button', { name: 'Only 0' }).click(); await settle(p, 400); await p.screenshot({ path: D + '/mas1.png' }); await p.getByRole('button', { name: 'All' }).click(); await settle(p, 300); await p.getByRole('button', { name: 'Read more' }).nth(1).click(); await settle(p, 700); await p.screenshot({ path: D + '/mas2.png' }); await p.done()
    p = await open('one/MasonryKit', {}); await settle(p, 1500); await p.screenshot({ path: D + '/mas3.png', fullPage: true }); await p.done()
  })
}
