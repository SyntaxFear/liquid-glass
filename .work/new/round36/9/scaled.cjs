// In a phone drawn at half its size the hand holds what it took: a slider, a switch, a bar of tabs, a map.
module.exports = async ({ open, ok, settle }) => {
  for (const nogl of [true, false]) {
    const p = await open('scaled/Small', { nogl, width: 500, height: 700, wait: nogl ? 500 : 2500 }), t = nogl ? 'plain' : 'glass'
    const said = () => p.evaluate(() => JSON.parse(document.querySelector('output').textContent)), box = (s) => p.locator(s).first().boundingBox()
    const drag = async (x, y, to, down = 0) => { await p.mouse.move(x, y); await p.mouse.down(); for (let i = 1; i <= 8; i++) { await p.mouse.move(x + ((to - x) * i) / 8, y + (down * i) / 8); await p.waitForTimeout(16) } await p.mouse.up(); await settle(p, 600) }
    let b; const f = await p.evaluate(() => { const e = document.querySelector('#slider input[type=range]').closest('[data-drawer-no-drag]') ?? document.querySelector('#slider [data-drawer-no-drag]'), r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height } })
    await drag(f.x + 4, f.y + f.h / 2, f.x + f.w / 2); ok(`${t}: a slider pulled to its middle`, Math.abs((await said()).v - 50) < 6, (await said()).v)
    b = await p.getByRole('switch').boundingBox(); await drag(b.x + b.width * 0.25, b.y + b.height / 2, b.x + b.width * 0.72); ok(`${t}: a switch pulled over`, (await said()).on)
    const tabs = p.getByRole('tablist').first().getByRole('tab'); b = await tabs.nth(0).boundingBox(); const c = await tabs.nth(2).boundingBox(); await drag(b.x + b.width / 2, b.y + b.height / 2, c.x + c.width / 2); if (!nogl) ok(`${t}: a tab pulled to the third`, (await said()).tab === 'Three', (await said()).tab)
    const pin = () => p.getByRole('button', { name: /^Shop/ }).first().boundingBox(); const m = await p.locator('[aria-label=Shops]').first().boundingBox(), was = await pin(); await p.mouse.move(m.x + 30, m.y + 30); await p.mouse.down(); for (let i = 1; i <= 8; i++) { await p.mouse.move(m.x + 30 + 5 * i, m.y + 30); await p.waitForTimeout(30) } await p.waitForTimeout(200); await p.mouse.up(); await settle(p, 700); const now = await pin(); ok(`${t}: a map goes with the hand`, Math.abs(now.x - was.x - 40) < 3, Math.round(now.x - was.x)); await p.done()
  }
}
