module.exports = async (L) => {
  const f = await L.app('app-switcher-navbar', ''), { p } = f, btn = p.locator('[data-inside]').getByRole('button', { name: 'Apps' }).first(), pane = p.getByRole('dialog', { name: 'Apps' })
  await f.tap(btn, 700); const both = async (n) => L.log(n, (await f.seen(btn)).r, (await pane.count()) && (await f.seen(pane)).r, 'y', await f.y(), await p.evaluate(() => [innerWidth, innerHeight, visualViewport.offsetTop, document.documentElement.clientHeight]))
  await both('open'); await f.shot('a0'); await p.setViewportSize({ width: 760, height: 390 }); for (const t of [50, 200, 500, 1000]) { await f.s(t); await both('t+' + t) } await f.shot('a1'); await both('after shot'); await f.s(500); await both('later')
  await f.drag([400, 200], 0, -60, {}); await both('scrolled')
  await f.done()
}
