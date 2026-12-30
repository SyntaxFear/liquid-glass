module.exports = async ({ open, ok, settle, browser }) => {
  const only = process.env.ONLY?.split(','), run = async (n, f) => { if (only && !only.includes(n)) return; console.log('—', n); try { await f() } catch (e) { ok(n + ' ran', false, e.message.slice(0, 300)) } }
  const o = { nogl: true, wait: 400 }
  const seen = (p) => p.evaluate(() => { const b = document.querySelector('[data-slot=scroll-area-viewport]').getBoundingClientRect(); return [...document.querySelectorAll('li[data-index]')].filter((l) => { const r = l.getBoundingClientRect(); return r.top >= b.top - 1 && r.bottom <= b.bottom + 1 }).map((l) => l.textContent) })
  await run('list', async () => {
    let p = await open('many/ListAdd', o); await p.click('[data-add]'); await settle(p, 700); let s = await seen(p); ok('add and go to it: the new row is seen', s.includes('Order 200'), s.join())
    await p.click('[data-add]'); await settle(p, 700); s = await seen(p); ok('a second one, from the end', s.includes('Order 201'), s.join()); await p.done()
    p = await open('many/ListAdd', o); await p.click('[data-end]'); await settle(p, 700); s = await seen(p); ok('add, align end', s.includes('Order 200'), s.join()); await p.done()
    p = await open('many/ListAdd', o); await p.click('[data-many]'); await settle(p, 700); s = await seen(p); ok('fifty at once, to the first of them', s.includes('Late 0') && s.includes('Late 2'), s.join()); await p.done()
  })
  await run('gallery', async () => {
    const pic = (t, c) => `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600"><rect width="100%" height="100%" fill="${c}"/><text x="300" y="320" font-size="90">${t}</text></svg>`
    for (const rest of ['', '&rest=1']) for (const nogl of [true, false]) {
      const c = 'many/Gallery' + rest, names = []
      // (the scene is opened by hand: the pictures must be answered before)
      const p = await open('many/None', { nogl, wait: 100, quiet: true }).catch(() => null)
      const ctx = p.context(); await ctx.route('https://cdn.test/**', async (r) => { const u = r.request().url(), n = u.match(/(small|big)(\d)/); if (n[0] === 'big2') await new Promise((d) => setTimeout(d, 3000)); await r.fulfill({ contentType: 'image/svg+xml', body: pic(n[0], n[2] === '1' ? '#f97316' : '#22d3ee') }).catch(() => {}) })
      await p.goto(p.url().replace('many/None', c)); await settle(p, 900)
      const b = await p.locator('.aspect-\\[3\\/2\\]').boundingBox(); await p.mouse.move(b.x + 190, b.y + 120); await settle(p, 900)
      const shot = (n) => p.screenshot({ path: `${__dirname}/pic/gal-${rest ? 'rest' : 'hover'}-${nogl ? 'nogl' : 'gl'}-${n}.png`, clip: { x: b.x - 10, y: b.y - 10, width: 410, height: 280 } })
      await shot(1); await p.click('[data-next]'); await settle(p, 500); await p.mouse.move(b.x + 180, b.y + 120); await settle(p, 800); await shot(2)
      const src = await p.evaluate(() => document.querySelector('[data-glass-fallback] img')?.src); ok(`second picture under it, its own in the lens ${rest} ${nogl ? 'nogl' : 'gl'}`, !src || /2/.test(src), src); await p.done()
    }
  })
  await run('forget', async () => {
    const p = await open('many/Forget', o), card = p.locator('[data-glass-cookies]'); await p.click('[data-ask]'); await settle(p, 400); await p.getByRole('button', { name: 'Accept all' }).click(); await settle(p, 500); ok('gone', !(await card.count()))
    await p.click('[data-settings]'); await settle(p, 700); await p.click('[data-ask2]'); await settle(p, 600); let top = await p.evaluate(() => { const c = document.querySelector('[data-glass-cookies]'); if (!c) return 'none'; const r = c.getBoundingClientRect(); return c.contains(document.elementFromPoint(r.x + r.width / 2, r.y + 20)) }); ok('asked again in a dialog: on top', top === true, top); await p.done()
    const q = await open('many/Forget', o); await q.click('[data-ask]'); await settle(q, 400); await q.getByRole('button', { name: 'Accept all' }).click(); await settle(q, 500); await q.click('[data-forget]'); await settle(q, 500); await q.click('[data-settings]'); await settle(q, 700); await q.click('[data-ask2]'); await settle(q, 600)
    top = await q.evaluate(() => { const c = document.querySelector('[data-glass-cookies]'); if (!c) return 'none'; const r = c.getBoundingClientRect(); return c.contains(document.elementFromPoint(r.x + r.width / 2, r.y + 20)) }); ok('answered, forgotten, asked in a dialog: on top', top === true, top); await q.done()
  })
}
