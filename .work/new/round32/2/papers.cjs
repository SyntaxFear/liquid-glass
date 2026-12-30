const J = JSON.stringify
const put = async (p, s, ms = 900) => { await p.evaluate((x) => put(x), s); await p.waitForTimeout(ms) }
const st = (p) => p.evaluate(() => { const b = document.querySelector('[role=region]'), q = b.getBoundingClientRect(); const top = [...b.querySelectorAll('[data-sheet]')].map((s) => ({ n: +s.dataset.sheet, t: Math.round(s.getBoundingClientRect().top - q.top), l: Math.round(s.getBoundingClientRect().left - q.left), w: Math.round(s.getBoundingClientRect().width) })).filter((s) => s.t > -40 && s.t < q.height * .5)[0]; return { ...now, top, log: log.splice(0), field: document.querySelector('[data-glass-pdf] input').value } })
module.exports = async ({ open, ok }) => {
  const L = async (reduced) => {
    const p = await open('papers/Held', { nogl: true, reduced, width: 700, height: 700 }); const say = (t, f) => console.log(reduced ? 'still' : 'moves', t, J(f))
    const go = async (t, s, ms) => { await put(p, s, ms); const f = await st(p); say(t, f); const want = s.page ?? f.page; ok(`${reduced ? 'still ' : ''}${t}: page ${want}`, f.page === want && f.top?.n === want, J(f)) }
    await go('page 3', { page: 3 }); await go('zoom page + page 2', { zoom: 'page', page: 2 }); await go('src B25 zoom width', { src: 'B:30', page: 25, zoom: 'width' }); await go('src C9 zoom page', { src: 'C:9', page: 9, zoom: 'page' })
    await go('src B20 zoom 1.5', { src: 'B:30', page: 20, zoom: 1.5 }); await go('page 28 zoom width', { page: 28, zoom: 'width' }); await go('src A, page 1', { src: 'A:4', page: 1 }); await go('src B22 zoom page', { src: 'B:30', page: 22, zoom: 'page' })
    await go('B to B, quick', { page: 3 }, 60); await go('and 12', { page: 12, zoom: 2 }, 1500); await go('src gone', { src: 'A:4', page: 4, zoom: 'width' }, 60).catch(() => {}); await go('back at once', { src: 'B:30', page: 17, zoom: 'page' }, 1000)
    await p.done()
  }
  if (process.env.ONLY !== 'sheet') { await L(false); await L(true) }
  for (const o of [{ width: 390, height: 760, touch: true }, { width: 900, height: 700 }]) { const p = await open('papers/InSheet', { nogl: true, ...o }); await p.getByText('open').click(); await p.waitForTimeout(1300); let f = await st(p); console.log(J(f)); ok('in a sheet at 3', f.page === 3 && f.top?.n === 3, J(f)); await put(p, { src: 'B:30', page: 14 }, 1000); f = await st(p); ok('in a sheet at 14', f.page === 14 && f.top?.n === 14, J(f)); await p.keyboard.press('Escape'); await p.waitForTimeout(600); await put(p, { open: true }, 1200); f = await st(p); ok('open again at 14', f.page === 14 && f.top?.n === 14, J(f)); await p.done() }
}
