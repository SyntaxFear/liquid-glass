module.exports = async (L, { ok }) => {
  for (const how of (process.env.HOW ?? ',Sheet,Dialog,Popover').split(',')) for (const d of ['app-switcher-basic', 'app-switcher-navbar']) {
    const f = await L.app(d, how), { p } = f, btn = p.locator('[data-inside]').getByRole('button', { name: 'Apps' }).first(), pane = p.getByRole('dialog', { name: 'Apps' })
    const st = async () => (await pane.count()) + (how ? '/' + await p.locator('[data-inside]').count() : '')
    L.log(d, how || 'page', 'btn', await f.seen(btn), 'wide', await f.wide(), 'body', await f.body())
    await f.tap(btn, 700); L.log(' open', await st(), pane && (await pane.count()) ? (await f.seen(pane)).r : '', 'wide', await f.wide(), 'told', await f.told(), 'act', await f.act())
    if (await pane.count()) {
      const app = pane.locator('[data-glass-app]').nth(1)
      const y0 = await f.y(); await f.drag(app, 0, -120, { n: 8 }); L.log(' drag on app: ', await st(), 'cur', await pane.locator('[aria-current]').innerText().catch(() => '-'), 'dy', (await f.y()) - y0)
      if (await pane.count()) { await f.hold(app, 700); L.log(' hold app:', await st(), 'told', await f.told()) }
      if (!(await pane.count())) await f.tap(btn, 700)
      if (await pane.count()) { await f.tap(pane.locator('[data-glass-app]').nth(2), 700); L.log(' tap app:', await st(), 'told', await f.told()) }
      await f.tap(btn, 700); L.log(' reopened', await st(), 'cur', await pane.locator('[aria-current]').innerText().catch(() => '-'))
      await p.setViewportSize({ width: 760, height: 390 }); await f.s(500); if (await pane.count()) L.log(' turned', (await f.seen(pane)).r, await st()); if (!how) await f.shot('app-turn-' + d); await p.setViewportSize({ width: 390, height: 760 }); await f.s(500); if (await pane.count()) L.log(' back', (await f.seen(pane)).r)
      const b = await btn.boundingBox(); await f.tap([200, 740], 700); L.log(' beside', await st(), 'told', await f.told())
      await f.hold(btn, 700); L.log(' hold btn', await st()); await f.tap(btn, 60); await f.tap(btn, 700); L.log(' two more taps quickly', await st(), await f.told())
    }
    await f.done()
  }
}
