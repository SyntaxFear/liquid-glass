module.exports = async ({ open, ok, settle }) => {
  for (const [dir, touch] of [['ltr', false], ['rtl', false], ['rtl', true]]) {
    const p = await open('eight/Usage', { nogl: true, dir, width: 500, touch }), n = `${dir} ${touch ? 'finger' : 'mouse'}: `, at = () => p.evaluate(() => { const l = document.querySelector('[role=tablist]'), t = l.querySelector('[aria-selected=true]').getBoundingClientRect(), b = l.getBoundingClientRect(); return [t.left >= b.left - 2 && t.right <= b.right + 2, l.scrollLeft, l.querySelector('[aria-selected=true]').innerText, t.left | 0] })
    await p.evaluate((s) => { document.querySelector('[role=tablist]').scrollLeft = s * 300 }, dir === 'rtl' ? -1 : 1); await settle(p, 300)
    const tab = p.getByRole('tab', { name: 'Hotels' }), b = await tab.boundingBox()
    if (touch) await p.touchscreen.tap(b.x + b.width / 2, b.y + 10); else await p.mouse.click(b.x + b.width / 2, b.y + 10)
    await settle(p, 700); let x = await at(); ok(n + 'a pressed tab stays in sight', x[0] && x[2].includes('Hotels'), x.join(' '))
    if (!touch) { const c = await p.getByRole('tab', { selected: true }).boundingBox(), l0 = await at(); const X = dir === 'rtl' ? c.x + 14 : c.x + c.width - 14; await p.mouse.click(X, b.y + b.height / 2); await settle(p, 900); x = await at(); ok(n + 'closed by its cross: the next is in sight and the row stays', x[0] && !x[2].includes('Hotels') && Math.abs(x[1] - l0[1]) < 140, l0.join(' ') + ' -> ' + x.join(' ')) }
    await p.getByText('go trip').click(); await settle(p, 500); await p.getByRole('button', { name: /new|add/i }).click(); await settle(p, 900); x = await at(); ok(n + 'a new tab is in sight', x[0], x.join(' '))
    await p.getByText('go notes').click(); await settle(p, 900); x = await at(); ok(n + 'one chosen by the page is in sight', x[0], x.join(' '))
    await p.done()
  }
}
