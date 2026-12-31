const D = '/home/user/liquid-glass/.work/out/hunt/r52-7'
module.exports = async (x) => {
  const { open, ok, settle } = x
  { const p = await open('museum/App', { nogl: true, width: 390, height: 780, touch: true }); const { pic, step, b } = require(D + '/lib.cjs')(x, p, 'musw')
    const cdp = await p.context().newCDPSession(p), t = (type, ...a) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: a.length ? [{ x: a[0], y: a[1] }] : [] })
    await b('Accept all').tap(); await step('visit', () => p.getByRole('tab', { name: 'Visit' }).tap(), 900)
    const rows = () => p.getByRole('list', { name: 'Sister houses' }).innerText()
    await step('swipe', async () => { const e = await p.getByText('Harbor House').boundingBox(); await t('touchStart', 300, e.y + 5); for (let i = 1; i < 9; i++) { await t('touchMove', 300 - i * 32, e.y + 5); await settle(p, 16) } await t('touchEnd') }, 1100); await pic(1); console.log((await rows()).replace(/\n/g, ' '))
    await step('undo', () => b('Undo').first().tap(), 900); console.log((await rows()).replace(/\n/g, ' '))
    await step('menu', async () => { await b('More').nth(1).tap(); await settle(p, 600); await pic(2); await p.getByRole('menuitem', { name: 'Remove' }).tap() }, 1000); await step('undo', () => b('Undo').first().tap(), 900); await pic(3); console.log((await rows()).replace(/\n/g, ' '))
    await step('de', async () => { await p.evaluate(() => { document.documentElement.lang = 'de' }) }, 700); await pic(4); await p.done() }
  { const p = await open('museum/App', { width: 1000, height: 820 }); const { pic, step, b } = require(D + '/lib.cjs')(x, p, 'musg')
    await step('hull', () => b('Hull').first().click(), 1800); await pic(1); await step('all', () => b('Accept all').click(), 1200)
    await step('visit', () => p.getByRole('tab', { name: 'Visit' }).click(), 1500); await step('list', () => p.getByRole('combobox', { name: 'Where are you from' }).click(), 1500); await pic(2); await p.done() }
}
