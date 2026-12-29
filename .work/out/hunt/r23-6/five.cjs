// (Run with two.tsx beside it: ONLY=none scenes.cjs main five two)
module.exports = async ({ open, ok, settle }) => {
  const S = JSON.stringify
  for (const [s, sel] of [['TPlain', 'p'], ['TShop', '[data-product-title] a'], ['TDock', '[data-glass-dock-tile]'], ['TSankey', '[role=slider]'], ['TTree', '[data-glass-tree-name]'], ['TCalls', 'button']]) {
    const p = await open('five/' + s, { nogl: true, touch: true, width: 400, height: 800 }), b = await p.locator(sel).first().boundingBox(), c = await p.context().newCDPSession(p)
    const x = b.x + b.width / 2, y = b.y + b.height / 2, t = (type, dy) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y: y - dy }] })
    await t('touchStart', 0); for (let i = 1; i <= 12; i++) { await t('touchMove', i * 11); await settle(p, 16) } await t('touchEnd'); await settle(p, 400)
    const r = await p.evaluate(() => [Math.round(scrollY), location.hash, window.dock, window.ticks, window.left]); ok(s + ': a finger scrolls the page over it and presses nothing', r[0] > 60 && !r[1] && !r[2] && !r[3] && !r[4], S(r)); await p.done()
  }
  for (const s of ['Draw', 'Dock', 'Sankey', 'Tree', 'Calls', 'Shop']) {
    const p = await open('five/' + s, { nogl: true }), t = p.locator({ Draw: '[role=application]', Dock: '[data-glass-dock-tile] >> nth=2', Sankey: '[role=slider]', Tree: '[data-glass-tree-name]', Calls: 'button >> nth=2', Shop: 'button >> nth=0' }[s]).first(), b = await t.boundingBox()
    if (s === 'Draw') { await p.mouse.move(b.x + 40, b.y + 40); await p.mouse.down(); await p.mouse.move(b.x + 90, b.y + 70) } else await p.mouse.click(b.x + b.width / 2, b.y + b.height / 2)
    await settle(p, 60); await p.evaluate(() => window.mount(false)); await settle(p, 900); await p.mouse.up(); await p.evaluate(() => window.mount(true)); await settle(p, 500)
    ok(s + ': taken away in the middle, and there again', !p.errs.length && await t.isVisible(), S(p.errs)); await p.done()
  }
}
