const S = __dirname + '/pic-'
const on = (process.env.ONLY || '').split(',').filter(Boolean)
const T = {
  async steps({ open, ok }) {
    for (const [w, touch] of [[1280, 0], [390, 1]]) {
      const p = await open('a/Page', { nogl: true, width: w, height: 900, touch: !!touch })
      const press = (l) => (touch ? l.tap() : l.click())
      const st = () => p.evaluate(() => ({ open: [...document.querySelectorAll('[data-onboarding-step] button[aria-expanded=true]')].map((b) => b.textContent), done: window.done, said: document.querySelector('[role=status].sr-only')?.textContent, over: document.documentElement.scrollWidth - innerWidth }))
      ok(w + ' first open is the second', /Invite the team/.test((await st()).open.join()), JSON.stringify(await st()))
      for (let i = 0; i < 4; i++) { await press(p.locator('[data-onboarding-more]:visible button:has-text("Do it")')); await p.waitForTimeout(500) }
      ok(w + ' done by buttons', (await st()).done.length === 5, JSON.stringify(await st())); ok('title', await p.locator('text=All set').count() === 1)
      await press(p.locator('input[type=checkbox]').nth(1)); await p.waitForTimeout(400); ok('taken back', (await st()).done.length === 4, JSON.stringify(await st()))
      await press(p.locator('h2 button').first()); await p.waitForTimeout(500); await p.evaluate(() => 0); await press(p.locator('h2 button').first()); await p.waitForTimeout(500)
      // soak
      const n0 = await p.evaluate(() => document.querySelectorAll('*').length)
      for (let i = 0; i < 50; i++) await p.locator('input[type=checkbox]').nth(i % 5).click(); await p.waitForTimeout(500)
      const v = await st(), boxes = await p.evaluate(() => [...document.querySelectorAll('[data-onboarding-step] input')].filter((x) => x.checked).length)
      ok(w + ' after 50', boxes === v.done.length && Math.abs(await p.evaluate(() => document.querySelectorAll('*').length) - n0) < 12, JSON.stringify([v, boxes, n0, await p.evaluate(() => document.querySelectorAll('*').length)])); ok('wide', v.over <= 0, v.over)
      await press(p.locator('button[aria-label=Dismiss]')); await p.waitForTimeout(200); ok('gone', await p.locator('#back').count() === 1)
      await p.done()
    }
    const p = await open('a/Steps', { nogl: true }); await p.keyboard.press('Tab'); const names = []
    for (let i = 0; i < 9; i++) { names.push(await p.evaluate(() => document.activeElement.tagName + ':' + (document.activeElement.getAttribute('aria-label') || document.activeElement.textContent || document.activeElement.getAttribute('aria-labelledby')).slice(0, 30))); await p.keyboard.press('Tab') }
    console.log(names.join(' > ')); console.log(await p.locator('#root').ariaSnapshot()); await p.done()
  },
  async wide({ open, ok }) { for (const s of ['Phone', 'PhoneTall']) for (const w of [360, 375, 390]) { const p = await open('a/' + s, { nogl: true, width: w }); const r = await p.evaluate(() => [document.documentElement.scrollWidth, document.querySelector('[data-onboarding-step]').closest('.not-prose').getBoundingClientRect().right]); ok(`${s} ${w}`, r[0] <= w && r[1] <= w - (s === 'Phone' ? 15 : 31), r.join()); await p.done() } },
  async pics({ open }) { for (const [s, o] of [['Page', { width: 1280, height: 800 }], ['Page', { width: 390, height: 1500, nogl: true }], ['Page', { width: 768, height: 1200, theme: 'dark', nogl: true }], ['Corner', { width: 390, theme: 'dark' }]].slice(...JSON.parse(process.env.P || '[0]'))) { const p = await open('a/' + s, { ...o, wait: 1500, timeout: 80000 }); await p.screenshot({ path: `${S}a-${s}-${o.width}.png` }); await p.done() } },
  async board({ open, ok }) {
    const p = await open('a/Board', { nogl: true, width: 1280 })
    const holes = () => p.evaluate(() => { const g = document.querySelector('[data-bento-grid]>div'), b = g.getBoundingClientRect(); const t = [...g.children].map((e) => e.getBoundingClientRect()).filter((r) => r.width); let out = 0, lap = 0; const cols = getComputedStyle(g).gridTemplateColumns.split(' ').length; let n = 0, empty = 0; for (let x = b.left + 20; x < b.right; x += 40) for (let y = b.top + 20; y < b.bottom; y += 40) { n++; const c = t.filter((r) => x > r.left - 7 && x < r.right + 7 && y > r.top - 7 && y < r.bottom + 7).length; if (!c) empty++ } for (const r of t) if (r.right > b.right + 1) out++; return { cols, tiles: t.length, empty: empty / n, out, over: document.documentElement.scrollWidth - innerWidth } })
    for (const c of [4, 3, 2]) { await p.evaluate((c) => setCols(c), c); for (const n of [1, 2, 3, 5, 6, 9, 30]) for (const w of [1280, 700, 600, 480, 390]) { await p.evaluate((n) => setN(n), n); await p.setViewportSize({ width: w, height: 900 }); await p.waitForTimeout(120); const h = await holes(); ok(`${c} cols ${n} tiles ${w}`, !h.out && h.over <= 0 && (h.cols > 2 || h.empty === 0), JSON.stringify(h)) } } await p.done()
    const q = await open('a/Link', { nogl: true }); await q.locator('text=Inner').click(); await q.mouse.click(400, 40); ok('link', (await q.evaluate(() => [window.hit, location.hash])).join() === '1,#one', JSON.stringify(await q.evaluate(() => [window.hit, location.hash]))); await q.done()
  },
}
module.exports = async (x) => { for (const k in T) if (!on.length || on.includes(k)) { console.log('·', k); await T[k](x) } }
