module.exports = async ({ open, ok, settle }) => {
  for (const o of [{ width: 390, height: 844, touch: true }, { width: 900, height: 800 }]) {
    const p = await open('board/Board', { nogl: true, ...o }), act = (l) => o.touch ? l.tap() : l.click(), b = (name) => p.getByRole('button', { name, exact: true })
    const cols = () => p.evaluate(() => { const c = {}; for (const e of document.querySelectorAll('[data-n]')) { const r = e.getBoundingClientRect(); (c[Math.round(r.left)] ??= []).push([e.dataset.n, Math.round(r.bottom + scrollY), Math.round(r.height)]) } const v = Object.values(c), ends = v.map((x) => Math.max(...x.map((y) => y[1]))); return { cols: v.map((x) => x.map((y) => y[0]).join()), apart: Math.max(...ends) - Math.min(...ends), tallest: Math.max(...v.flat().map((x) => x[2])) } })
    const fair = async (n) => { const c = await cols(); ok(`${o.width} ${n}: no column longer than the shortest by more than one note`, c.apart <= c.tallest + 16, JSON.stringify(c)) }
    await fair('first'); for (let i = 0; i < 3; i++) { await act(b('Copy Note 2')); await settle(p, 300) } if (!o.touch) await p.mouse.move(890, 790); await settle(p, 300); await fair('copied three times')
    await p.reload(); await settle(p, 900); await p.keyboard.press('Tab'); await act(b('Delete Note 1')); await settle(p, 500); await act(b('Copy Note 3')); await settle(p, 300); await act(b('Undo')); await settle(p, 800); await fair('undone'); await p.done()
  }
  const p = await open('board/Feed', { nogl: true, width: 900, height: 800 }); await p.mouse.move(300, 100)
  for (let i = 0; i < 8; i++) { await p.evaluate(() => window.come()); await settle(p, 80) } await p.mouse.move(895, 795); await settle(p, 300)
  const e = await p.evaluate(() => { const c = {}; for (const x of document.querySelectorAll('[data-n]')) { const r = x.getBoundingClientRect(); c[Math.round(r.left)] = [...(c[Math.round(r.left)] ?? []), [x.dataset.n, Math.round(r.bottom)]] } const v = Object.values(c); return { cols: v.map((x) => x.map((y) => y[0]).join()), ends: v.map((x) => Math.max(...x.map((y) => y[1]))) } })
  ok('eight new posts under the pointer: the columns end within one post', Math.max(...e.ends) - Math.min(...e.ends) <= 200, JSON.stringify(e)); await p.screenshot({ path: '/home/user/liquid-glass/.work/out/hunt/r51-2/feed' + (process.env.PATCH ? 1 : 0) + '.png' }); await p.done()
}
