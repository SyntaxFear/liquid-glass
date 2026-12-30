module.exports = async ({ open, settle }) => {
  for (const kind of ['kit', 'plain']) { let lost = 0; const N = 8
    const p = await open('ide/Damage', { nogl: true, touch: true, width: 390, height: 780 })
    if (kind === 'plain') await p.evaluate(() => { document.body.innerHTML = '<div id=x style="height:200px;margin:40px 20px;background:#ccc;touch-action:none"></div><button id=y style="width:80px;height:44px;margin:20px">Clear</button>' })
    const x = await (kind === 'plain' ? p.locator('#x') : p.locator('#page [role=application]')).boundingBox(), c = await p.context().newCDPSession(p); const t = (type, x, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] })
    await p.evaluate(() => { window.n = 0; document.addEventListener('click', () => window.n++, true) })
    for (let k = 0; k < N; k++) { await t('touchStart', x.x + 40, x.y + 40); for (let i = 1; i < 9; i++) await t('touchMove', x.x + 40 + i * 20, x.y + 40 + i * 8); await t('touchEnd'); await settle(p, 400); const y = await (kind === 'plain' ? p.locator('#y') : p.locator('#page').getByRole('button', { name: 'Clear' })).boundingBox(); const w = await p.evaluate(() => window.n); await t('touchStart', y.x + 12, y.y + 12); await settle(p, 40); await t('touchEnd'); await settle(p, 400); if (await p.evaluate(() => window.n) === w) lost++ }
    console.log(kind, 'lost', lost, 'of', N); await p.done() }
}
