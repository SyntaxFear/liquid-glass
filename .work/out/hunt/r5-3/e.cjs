const { pg, type, L } = require('./util.cjs')
const only = process.env.S ? process.env.S.split(',') : null
module.exports = async ({ browser, url }) => {
  const step = async (n, f) => { if (only && !only.includes(n)) return; L('==', n); try { await f() } catch (e) { L('!!', n, e.message.slice(0, 600)) } }
  // the field's height while one types from nothing
  await step('jump', async () => { for (const phone of [false, true]) { const p = await pg(browser, url, 'host', { phone })
    for (const [k, loc, keys] of [['dt', 'en-US', '122420260930p'], ['dt', 'de', '241220260930'], ['dt', 'tr', '241220260930'], ['dt', 'ka', '241220260930'], ['range', 'en-US', '1224202612282026'], ['range', 'tr', '2412202628122026'], ['range', 'ka', '2412202628122026'], ['dt', 'ko', '202612240930'], ['dt', 'ja', '202612240930']]) { const out = []
      for (const w of [200, 224, 240, 256, 272, 288, 320, 358]) { await p.go(`${k}&locale=${loc}&w=${w}`, 120); const h = () => p.evaluate(() => Math.round(document.querySelector('[data-glass-host]').getBoundingClientRect().height)); const hs = [await h()]
        await p.locator('input[data-type]').first().focus(); for (const c of keys) { await p.keyboard.type(c); hs.push(await h()) } await p.waitForTimeout(300); hs.push(await h()); out.push(`${w}: ${hs.filter((x, i) => x !== hs[i - 1]).join('>')}`) }
      L(phone ? 'phone' : 'desk', k, loc, out.join('  ')) }
    L(p.errs); await p.done() } })
  // two lines: the mouse on every part, the arrows through all, backspace back to the first, the calendar from the keyboard
  await step('lines', async () => { const p = await pg(browser, url, 'host')
    for (const [k, v, loc] of [['dt', '2026-10-16T21:30', 'en-US'], ['range', '', 'en-US'], ['dt', '2026-10-16T21:30', 'ar']]) { await p.go(`${k}&w=200&locale=${loc}${v ? '&v=' + v : ''}`)
      const segs = await p.locator('input[data-type]').all(); const hit = []
      for (const s of segs) { const b = await s.evaluate((e) => { const r = e.parentElement.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] }); await p.mouse.click(...b); hit.push(await s.evaluate((e) => (document.activeElement === e ? 'ok' : 'NOT:' + document.activeElement.dataset?.type))) }
      const g = await p.locator('[data-glass-host]').first().boundingBox(); const at = []
      for (const [x, y] of [[8, 8], [8, g.height - 8], [g.width - 60, 12], [g.width - 60, g.height - 12]]) { await p.evaluate(() => document.activeElement.blur()); await p.mouse.click(g.x + x, g.y + y); await p.waitForTimeout(60); at.push(await p.evaluate(() => document.activeElement.dataset?.type ?? document.activeElement.tagName)) }
      await segs[0].focus(); const way = []; for (let i = 0; i < segs.length; i++) { way.push(await p.evaluate(() => document.activeElement.dataset?.type)); await p.keyboard.press(loc === 'ar' ? 'ArrowLeft' : 'ArrowRight') }
      const back = []; for (let i = 0; i < 26; i++) await p.keyboard.press('Backspace'); L(k, loc, 'mouse', hit.join(), '| beside', at.join(), '| arrows', way.join(), '| after 26 backspaces', await p.seg(), 'h', await p.evaluate(() => document.querySelector('[data-glass-host]').offsetHeight))
      await p.keyboard.press('Alt+ArrowDown'); await p.waitForTimeout(500); await p.screenshot({ path: __dirname + `/lines-${k}-${loc}.png` }); L('open', await p.locator('[role=dialog]').count(), await p.act()); await p.keyboard.press('Escape'); await p.waitForTimeout(300) }
    L(p.errs); await p.done() })
  await step('enter', async () => { const p = await pg(browser, url, 'host'); await p.go('reel&step=5&mode=time&hc=24&v=09:05'); await p.evaluate(() => document.querySelector('form').addEventListener('submit', (e) => { e.preventDefault(); window.sub = [...new FormData(e.target)].join() })); await p.locator('input[data-type]').first().focus(); await type(p, '0933', 0); await p.keyboard.press('Enter'); await p.waitForTimeout(600); L('enter after 0933, step 5:', await p.evaluate(() => window.sub), await p.seg()); await p.done() })
}
