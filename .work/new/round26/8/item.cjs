module.exports = async ({ open, ok }) => {
  const T = process.env.T || 'main'
  for (const S of ['Plain', 'Swipe', 'Sizes']) {
    const p = await open('item/' + S, { nogl: true, width: 1450, height: 1500 })
    const r = await p.evaluate(() => [...document.querySelectorAll('[data-glass-item-press]')].slice(0, 5).map((e) => getComputedStyle(e, '::before').borderRadius))
    ok(S + ' press has the corners of its row', r.every((x) => parseFloat(x) > 0), r.join(' | '))
    const o = await p.evaluate(() => [...document.querySelectorAll('[data-glass-item-row]')].filter((r) => [...r.querySelectorAll('button')].some((b) => !b.closest('[inert]') && b.getBoundingClientRect().right > r.getBoundingClientRect().right + 1)).length)
    ok(S + ' nothing over the edge', !o, o)
    if (S === 'Plain') { await p.locator('[data-glass-item-press]').nth(5).focus(); await p.keyboard.press('Tab'); await p.keyboard.press('Shift+Tab') }
    await p.screenshot({ path: __dirname + `/${T}-${S}.png`, fullPage: true }); await p.done()
  }
}
