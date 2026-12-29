module.exports = async ({ open, ok, settle }) => {
  for (const s of ['Usage', 'Own']) for (const [dir, width, touch] of [['ltr', 320, true], ['rtl', 320, true], ['rtl', 500, false], ['ltr', 500, false]]) {
    const p = await open('seven/' + s, { nogl: true, dir, width, touch }), n = `${s} ${dir} ${width}: `
    const seen = () => p.evaluate(() => { const t = document.querySelector('[role=tab][aria-selected=true]'), l = t.closest('[role=tablist]'); let r = t; while ((r = r.parentElement) && r.scrollWidth <= r.clientWidth); const a = t.getBoundingClientRect(), b = (r ?? l).getBoundingClientRect(); return [a.left >= b.left - 2 && a.right <= b.right + 2, t.innerText, a.left | 0, a.right | 0, b.left | 0, b.right | 0, r?.scrollLeft] })
    for (let i = 0; i < 3; i++) { await p.getByRole('button', { name: /new|add/i }).click(); await settle(p, 900); const x = await seen(); ok(n + 'new tab in sight', x[0], x.join(' ')) }
    if (s === 'Usage') for (const g of ['go trip', 'go notes', 'go trip']) { await p.getByText(g).click(); await settle(p, 900); const x = await seen(); ok(n + g, x[0], x.join(' ')) }
    await p.locator('[role=tab][aria-selected=true]').focus(); for (const k of ['End', 'Home', 'End', 'ArrowLeft', 'ArrowRight']) { await p.keyboard.press(k); await settle(p, 700); const x = await seen(); ok(n + k, x[0], x.join(' ')) }
    await p.done()
  }
}
