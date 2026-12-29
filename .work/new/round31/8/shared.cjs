const foc = (p) => p.evaluate(() => { const a = document.activeElement; return a.tagName + ' ' + (a.getAttribute('aria-label') ?? a.textContent.slice(0, 20)) })
module.exports = async ({ open, ok, settle }) => {
  for (const how of ['Close', 'Save choice', 'Escape']) {
    const p = await open('shared/Shop', { nogl: true, width: 1000, height: 700 }), B = (n) => p.getByRole('button', { name: n, exact: true })
    await B('Accept all').click(); await settle(p, 500)
    await B('Cookie settings').focus(); await p.keyboard.press('Enter'); await settle(p, 700); console.log('asked', await foc(p))
    await p.evaluate(() => { window.seen = []; const t0 = performance.now(); const f = () => { const e = document.querySelector('[data-glass-cookies]'); seen.push([Math.round(performance.now() - t0), e ? +getComputedStyle(e).opacity : null]); if (performance.now() - t0 < 900) requestAnimationFrame(f) }; f() })
    if (how === 'Escape') await p.keyboard.press('Escape'); else { await B(how).focus(); await p.keyboard.press('Enter') }
    await settle(p, 1000); const s = await p.evaluate(() => seen.filter(([, o]) => o !== null && o < 1 && o > 0).length)
    ok(how + ': it fades as it goes', s > 1, s + ' frames in between'); const f = await foc(p); ok(how + ': the focus is where one came from', /Cookie settings/.test(f), f)
    await p.keyboard.press('Shift+Tab'); console.log('  then Shift+Tab', await foc(p)); await p.done()
  }
  for (const s of ['Reader', 'Drawer', 'Shell']) {
    const p = await open('shared/' + s, { nogl: true, width: 1000, height: 700 }); if (s === 'Reader') { await p.getByRole('button', { name: 'Read' }).click(); await settle(p, 300) }
    const pane = p.locator('[data-pane]'); if (s !== 'Shell') await p.evaluate(() => scrollTo(0, 700)); await settle(p, 400); const early = await p.getByRole('button', { name: 'Back to top' }).count()
    ok(s + ': not there at the top of the pane', early === 0); await pane.evaluate((e) => e.scrollTo(0, 1200)); await settle(p, 500)
    const b = p.getByRole('button', { name: 'Back to top' }); const n = await b.count(); if (n) await b.click({ timeout: 2000 }).catch(() => {}); await settle(p, 1500)
    const at = await p.evaluate(() => [document.querySelector('[data-pane]').scrollTop, scrollY]); ok(s + ': it takes the pane to its top', n && at[0] === 0 && (s === 'Shell' || at[1] === 700), JSON.stringify({ n, at })); await p.done()
  }
  { const p = await open('shared/Field', { nogl: true, width: 700, height: 600 }), f = p.getByRole('combobox'); await p.getByRole('button', { name: 'Before' }).focus(); await p.keyboard.press('Tab'); await settle(p, 200)
    const sel = () => f.evaluate((e) => e.value.slice(e.selectionStart, e.selectionEnd)); console.log('tab', await sel()); const r = await f.boundingBox(); await p.mouse.click(r.x + 25, r.y + r.height / 2, { button: 'right' }); ok('a right press leaves what is chosen (Copy, Paste)', (await sel()) === 'Pear', await sel()); await p.done() }
}
