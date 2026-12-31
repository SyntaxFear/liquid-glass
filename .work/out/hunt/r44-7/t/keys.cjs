module.exports = async ({ go, ok, settle, HOW }) => {
  for (const how of HOW) {
    const p = await go(`Keys&how=${how}`, { rate: how === 'now' ? 6 : 4 }); const at = async (k) => { const b = await p.locator(`[data-glass-key="${k}"]`).boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2] }
    const tap = async (k, hold = 30) => { await p.mouse.move(...(await at(k))); await p.mouse.down(); await settle(p, hold); await p.mouse.up() }
    const text = () => p.locator('textarea').inputValue(); const vis = async (k) => p.locator(`[data-glass-key="${k}"]`).count()
    await p.locator('textarea').click(); await tap('Shift'); await tap('H'); for (const k of ['e', 'l', 'l', 'o', ' ', 'y', 'o', 'u']) await tap(k); await settle(p, 700); ok(`${how}: written quickly`, await text() === 'Hello you' && await p.v() === 'Hello you', JSON.stringify([await text(), await p.v()]))
    // in the middle of the text
    await p.evaluate(() => document.querySelector('textarea').setSelectionRange(5, 5)); for (const k of ['a', 'b', 'c']) await tap(k); await settle(p, 600); ok(`${how}: in the middle, the caret stays`, await text() === 'Helloabc you' && await p.evaluate(() => document.querySelector('textarea').selectionStart) === 8, await text())
    await tap('Backspace', 900); await settle(p, 700); const l = await text(); ok(`${how}: held delete, from the caret`, l.endsWith(' you') && l.length < 9 && l === await p.v(), l)
    { const c = await at('Shift'); await p.mouse.move(...c); await p.mouse.down(); await settle(p, 50); await p.mouse.up(); await settle(p, 130); await p.mouse.down(); await settle(p, 50); await p.mouse.up(); } await settle(p, 300); ok(`${how}: a double press of Shift, 180 ms apart, locks`, await vis('A') === 1 && await p.getByRole('button', { name: /caps/i }).count() === 1, await vis('A')); if (!(await vis('A'))) { await p.done(); continue }; await tap('A'); await tap('B'); await tap('Shift'); await tap('c'); await tap('to:signs'); await tap('1'); await tap('to:letters'); await settle(p, 600); ok(`${how}: shift twice, off, digits`, (await text()).includes('ABc1'), await text())
    await p.evaluate(() => window.layout('azerty')); await settle(p, 200); await tap('z'); await p.keyboard.press('Control+z'); await settle(p, 500); console.log(how, 'undo:', await text(), '|', await p.v())
    await p.getByLabel('Mail').click(); await tap('m'); await tap('e'); await settle(p, 400); ok(`${how}: the other field`, await p.getByLabel('Mail').inputValue() === 'me')
    await p.evaluate(() => window.wait()); await settle(p, 200); await p.evaluate(() => window.come()); await settle(p, 400); await p.locator('textarea').click(); await tap('q'); await settle(p, 500); ok(`${how}: after Suspense`, (await text()).includes('q') && await text() === await p.v(), await text())
    // held on a real keyboard while suspended; nothing stays down
    await p.keyboard.down('a'); await p.evaluate(() => window.size('lg')); await p.keyboard.up('a'); await settle(p, 300); ok(`${how}: nothing stays down`, await p.locator('[data-held]').count() === 0); await p.done()
  }
}
