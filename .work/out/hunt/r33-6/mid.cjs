// 3. Taken away in the middle; switched off in the middle; the window losing the focus.
module.exports = async ({ open, ok }) => {
  const mid = async (p, sel, i = 0) => { const b = await p.locator(sel).nth(i).boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2] }
  const hold = (sel, i) => async (p) => { await p.mouse.move(...(await mid(p, sel, i))); await p.mouse.down(); await p.waitForTimeout(150) }
  const late = "window.answer = () => new Promise((y, n) => { window.yes = y; window.no = n })"
  const cases = [
    ['hold_button', 'held', hold('[data-copy] button')],
    ['hold_button', 'pending', async (p) => { await p.evaluate(late); await hold('[data-copy] button')(p); await p.waitForTimeout(700); await p.mouse.up() }],
    ['share_sheet', 'opening', async (p) => { await p.click('button:has-text("Share")'); await p.waitForTimeout(80) }],
    ['share_sheet', 'open', async (p) => { await p.click('button:has-text("Share")'); await p.waitForTimeout(1200) }],
    ['share_sheet', 'shutting', async (p) => { await p.click('button:has-text("Share")'); await p.waitForTimeout(1200); await p.keyboard.press('Escape'); await p.waitForTimeout(80) }],
    ['share_sheet', 'sending', async (p) => { await p.evaluate(late); await p.click('button:has-text("Share")'); await p.waitForTimeout(1200); await p.click('[data-share-target]'); await p.waitForTimeout(400) }],
    ['share_sheet', 'dragged', async (p) => { await p.click('button:has-text("Share")'); await p.waitForTimeout(1200); const [x, y] = await mid(p, '[data-share-sheet]'); await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x, y + 30, { steps: 4 }) }],
    ['like_button', 'sending', async (p) => { await p.evaluate(late); await p.click('[data-copy] button'); await p.waitForTimeout(80) }],
    ['call_controls', 'leaving', async (p) => { await p.evaluate(late); await p.click('[aria-label=Leave]'); await p.waitForTimeout(80) }],
    ['call_controls', 'tip', async (p) => { await p.hover('[aria-label=Mute]'); await p.waitForTimeout(900) }],
    ['tilt_card', 'leaning', async (p) => { const [x, y] = await mid(p, '[data-tilt-card]'); await p.mouse.move(x - 60, y - 10); await p.waitForTimeout(60) }],
    ['candlestick_chart', 'read', async (p) => { const [x, y] = await mid(p, '[role=slider]'); await p.mouse.move(x, y); await p.mouse.down(); await p.waitForTimeout(100) }],
    ['funnel_chart', 'read', async (p) => { const [x, y] = await mid(p, '[role=slider]'); await p.mouse.move(x, y); await p.mouse.down(); await p.waitForTimeout(100) }],
    ['notification_center', 'bell opening', async (p) => { await p.click('button[aria-haspopup]'); await p.waitForTimeout(80) }],
    ['notification_center', 'bell open', async (p) => { await p.click('button[aria-haspopup]'); await p.waitForTimeout(1200) }],
    ['notification_center', 'row menu', async (p) => { await p.locator('[data-glass-notifications] [data-glass-item-row]').first().hover(); await p.locator('[data-glass-item-more]').first().click(); await p.waitForTimeout(700) }],
    ['notification_center', 'clearing', async (p) => { await p.click('[aria-label="Clear Mail"]'); await p.waitForTimeout(60) }],
    ['month_picker', 'opening', async (p) => { await p.click('[data-month-field] button'); await p.waitForTimeout(80) }],
    ['month_picker', 'open', async (p) => { await p.click('[data-month-field] button'); await p.waitForTimeout(1200) }],
    ['org_chart', 'folding', async (p) => { await p.locator('[data-card=mateo] >> css=[class*=-bottom-5]').click(); await p.waitForTimeout(60) }],
    ['org_chart', 'choosing', async (p) => { await p.click('[data-card=lena]'); await p.waitForTimeout(60) }],
  ]
  const only = process.env.ONLY?.split(',')
  let at = '', p, base
  for (const [s, what, go] of cases) {
    if (only && !only.includes(s)) continue
    if (s !== at) { await p?.done(); p = await open('mid/' + s, { nogl: !process.env.GL, wait: 1200 }); at = s; await p.evaluate(() => { window.pressed = 0; document.getElementById('after').addEventListener('click', () => window.pressed++) }) }
    for (const how of ['gone', 'off', 'blur']) {
      if (how === 'off' && !/hold|share|like|call|month|org/.test(s)) continue
      await p.evaluate(() => { window.answer = undefined; off(false); many(0) }); await p.waitForTimeout(700); base = await p.evaluate(() => left())
      await p.evaluate(() => { many(1); P.calls.length = 0 }); await p.waitForTimeout(700)
      try { await go(p) } catch (e) { ok(`${s} ${what}: could be done`, false, e.message.slice(0, 200)); continue }
      const before = await p.evaluate(() => P.calls.splice(0))
      if (how === 'gone') await p.evaluate(() => many(0)); else if (how === 'off') await p.evaluate(() => off(true)); else await p.evaluate(() => window.dispatchEvent(new Event('blur')))
      await p.waitForTimeout(how === 'gone' ? 30 : 900)
      const mid0 = await p.evaluate(() => P.calls.splice(0))
      await p.evaluate(() => window.no?.(new Error('no'))); await p.waitForTimeout(100); await p.evaluate(() => { window.no = undefined })
      await p.mouse.up(); await p.waitForTimeout(800)
      const now = await p.evaluate(() => P.calls.splice(0))
      const state = await p.evaluate(() => ({ html: document.querySelector('[data-copy]')?.innerText.replace(/\s+/g, ' ').slice(0, 60), open: document.querySelectorAll('[role=dialog]').length, st: document.querySelector('[data-state]')?.dataset.state, focus: document.activeElement?.tagName + '#' + document.activeElement?.id + ' ' + (document.activeElement?.getAttribute('aria-label') ?? '') }))
      console.log(`${s} ${what} ${how}: before ${before} | then ${mid0} | late ${now} | ${JSON.stringify(state)}`)
      if (how !== 'gone') { await p.keyboard.press('Escape'); await p.waitForTimeout(600); await p.evaluate(() => many(0)) }
      await p.waitForTimeout(700)
      const end = await p.evaluate(() => left())
      const d = Object.keys({ ...base.on, ...end.on }).filter((k) => base.on[k] !== end.on[k]).map((k) => `${k} ${base.on[k]}>${end.on[k]}`)
      ok(`${s} ${what} ${how}: nothing left`, !d.length && base.nodes === end.nodes && base.overflow === end.overflow && (base.style ?? '') === (end.style ?? '') && !end.inert && base.ro.length === end.ro.length && !end.tm.length, `${d} nodes ${base.nodes}>${end.nodes} ${base.overflow}>${end.overflow} ${base.style}>${end.style} inert ${end.inert} ro ${base.ro.length}>${end.ro.length} ${end.tm}`)
      const n = await p.evaluate(() => window.pressed); await p.click('#after', { timeout: 2000 }).catch(() => {}); ok(`${s} ${what} ${how}: the page can be pressed`, (await p.evaluate(() => window.pressed)) === n + 1)
    }
  }
  await p?.done()
}
