module.exports = async ({ open, ok, settle }) => {
  for (const s of ['Hot', 'Confirm', 'Sub', 'Tip', 'Hover', 'Cal']) {
    const p = await open('pg3/' + s, { nogl: !process.env.GL, timeout: 5000, width: 390, height: 844, touch: true, quiet: true })
    try {
      await p.evaluate(() => window.scrollTo(0, 9999)); await settle(p, 300)
      const b = p.getByRole('button', { name: /^Go/ }).or(p.getByRole('link', { name: /^Go/ })).first(); const was = await p.evaluate(() => scrollY), r = await b.boundingBox(); let low = was
      await p.evaluate(() => { window.low = 1e9; addEventListener('scroll', () => { window.low = Math.min(window.low, scrollY) }, true) })
      if (s === 'Tip' || s === 'Hover') { await p.keyboard.press('Shift'); await b.focus(); await settle(p, 100); await p.keyboard.press('Shift') ; await p.mouse.move(r.x + 9, r.y + 9); await settle(p, 1200) } else await p.touchscreen.tap(r.x + r.width / 2, r.y + r.height / 2)
      await settle(p, 700); if (s === 'Sub') { const q = await p.getByRole('menuitem', { name: 'Move to' }).boundingBox(); await p.touchscreen.tap(q.x + 30, q.y + 15); await settle(p, 700) }
      const open_ = await p.evaluate(() => [...document.querySelectorAll('[popover][data-open]')].map((e) => { const r = e.getBoundingClientRect(); return [r.x, r.y, r.right, r.bottom].map(Math.round) }))
      ok(`${s}: opened, the page stood, all in the window`, open_.length && (await p.evaluate(() => scrollY)) === was && open_.every((r) => r[0] >= 0 && r[1] >= 0 && r[2] <= 390 && r[3] <= 844), JSON.stringify([was, await p.evaluate(() => scrollY), open_]))
    } catch (e) { ok(s, false, e.message.slice(0, 200)) }
    await p.done()
  }
}
