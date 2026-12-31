module.exports = async ({ go, ok, settle, HOW }) => {
  for (const how of HOW) {
    const p = await go(`Pad&how=${how}`, { rate: how === 'now' ? 6 : 4 }); const K = (k) => p.locator(`[data-glass-key="${k}"]`)
    const at = {}; for (const k of ['1', '2', '3', '4', '5', '6', '7', 'Backspace']) { const b = await K(k).boundingBox(); at[k] = [b.x + b.width / 2, b.y + b.height / 2] }
    const tap = async (k, hold = 40) => { await p.mouse.move(...at[k]); await p.mouse.down(); await settle(p, hold); await p.mouse.up() }
    for (const k of ['1', '2', '3', '4', '5']) await tap(k); await settle(p, 700); ok(`${how}: five quick digits`, await p.v() === '12345', await p.v())
    await tap('6'); await settle(p, 500); ok(`${how}: complete once`, (await p.said()).join() === '123456', JSON.stringify(await p.said())); await tap('7'); await settle(p, 500); ok(`${how}: no seventh`, await p.v() === '123456')
    await tap('Backspace', 1500); await settle(p, 700); ok(`${how}: held delete runs back`, await p.v() === '', await p.v())
    for (const k of ['3', '1', '2']) { await tap(k); await settle(p, 90) } await settle(p, 700); ok(`${how}: digits after a held delete`, await p.v() === '312' && await p.evaluate(() => new FormData(document.forms[0]).get('n')) === '312', await p.v())
    // is a digit ever taken away again for a moment?
    await K('1').focus(); await p.keyboard.type('45', { delay: 70 }); await p.keyboard.press('Backspace'); await p.keyboard.type('6', { delay: 60 }); await settle(p, 600); ok(`${how}: typed`, await p.v() === '31246', await p.v())
    await p.evaluate(() => window.wait()); await settle(p, 200); await p.evaluate(() => window.come()); await settle(p, 400); await tap('5'); await settle(p, 500); ok(`${how}: after Suspense`, await p.v() === '312465', await p.v()); await p.done()
  }
  // two thumbs
  const p = await go('Pad&how=frame', { rate: 4, touch: true, width: 390 }); const c = p.cdp, box = async (k) => { const b = await p.locator(`[data-glass-key="${k}"]`).boundingBox(); return { x: b.x + 20, y: b.y + 20 } }; const a = { ...(await box('1')), id: 1 }, b = { ...(await box('9')), id: 2 }; const t = (type, touchPoints) => c.send('Input.dispatchTouchEvent', { type, touchPoints }); await t('touchStart', [a]); await t('touchStart', [a, b]); await t('touchEnd', [b]); await t('touchEnd', []); await settle(p, 700); ok('two thumbs', ['19', '91'].includes(await p.v()), await p.v()); await p.done()
}
