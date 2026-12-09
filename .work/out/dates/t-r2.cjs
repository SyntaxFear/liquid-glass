const S = __dirname + '/r-'
module.exports = async ({ open, ok }) => {
  // hints
  for (const [d, n] of [['glass-date-picker-time', 'date'], ['glass-date-range-picker-basic', 'range']]) {
    const p = await open(d, { deviceScaleFactor: 2 })
    const m = await p.evaluate(() => { const row = [...document.querySelectorAll('input[placeholder="MM"],input[placeholder="DD"],input[placeholder="YYYY"]')].slice(0, 3); const r = row.map((i) => i.getBoundingClientRect()); return { gaps: [r[1].left - r[0].right, r[2].left - r[1].right], size: getComputedStyle(row[0], '::placeholder').fontSize, over: row.map((i) => i.scrollWidth - i.clientWidth) } })
    ok(`${n}: hint 12 px or more`, parseFloat(m.size) >= 12, m.size); ok(`${n}: even gaps`, Math.abs(m.gaps[0] - m.gaps[1]) < 0.6 && m.over.every((o) => o <= 0), JSON.stringify(m))
    await p.locator('[data-stage] [data-slot^=date]').first().screenshot({ path: S + n + '.png' }).catch(() => {}); await p.screenshot({ path: S + n + '-page.png' })
    if (n === 'date') { await p.locator('input[placeholder="MM"]').first().click(); await p.keyboard.type('10152026'); ok('typed', (await p.locator('input').evaluateAll((a) => a.map((i) => i.value).join())).includes('10,15,2026'))
      await p.getByRole('button', { name: /Choose a date/ }).click(); await p.waitForTimeout(4000); ok('three blocks arrive, none a choice', (await p.locator('[data-glass-popup] [data-glass-part]').count()) === 2 && (await p.locator('[data-glass-popup] [data-glass-item]').count()) === 0); await p.screenshot({ path: S + 'date-open.png' }) }
    await p.context().close()
  }
  // columns
  const at = (p) => p.locator('[data-time-mark]').nth(1).evaluate((e) => new DOMMatrix(getComputedStyle(e).transform).m42 + parseFloat(getComputedStyle(e).translate.split(' ')[1] ?? 0))
  let p = await open('glass-time-picker-columns')
  await p.getByRole('button', { name: /Choose a time/ }).first().click(); await p.waitForTimeout(4000); await p.screenshot({ path: S + 'cols.png' })
  const rowAt = () => p.locator('[role=listbox]').nth(1).locator('[role=option][data-selected]').evaluate((e) => e.offsetTop)
  ok('mark under 45', (await at(p)) === 360 && (await rowAt()) === 360, await at(p))
  const path = await p.evaluate(async () => { const m = document.querySelectorAll('[data-time-mark]')[1], y = () => parseFloat(getComputedStyle(m).translate.split(' ')[1] ?? 0); const list = document.querySelectorAll('[role=listbox]')[1]; [...list.querySelectorAll('[role=option]')][7].click(); const out = []; const t = performance.now(); while (performance.now() - t < 1500) { await new Promise(requestAnimationFrame); out.push(y()) } return out })
  ok('it travels', path.some((y) => y < 359 && y > 281) && path.at(-1) === 280, path.filter((_, i) => i % 6 === 0).map(Math.round).join()); ok('never 5 px past', Math.min(...path) > 275, Math.min(...path))
  const late = await p.evaluate(async () => { const m = document.querySelectorAll('[data-time-mark]')[1], o = [...document.querySelectorAll('[role=listbox]')[1].querySelectorAll('[role=option]')]; o[9].click(); await new Promise((r) => setTimeout(r, 60)); await new Promise(requestAnimationFrame); o[8].click(); await new Promise((r) => setTimeout(r, 30)); return m.style.transition })
  ok('again on the way: 150 ms', /0?\.15s/.test(late), late.slice(0, 60))
  await p.keyboard.press('Escape'); await p.context().close()
  p = await open('glass-time-picker-columns', { reduced: true, theme: 'dark' }); await p.getByRole('button', { name: /Choose a time/ }).first().click(); await p.waitForTimeout(1500)
  await p.locator('[role=listbox]').nth(1).locator('[role=option]').nth(7).click(); ok('reduced: there at once', (await at(p)) === 280); await p.screenshot({ path: S + 'cols-dark.png' }); await p.context().close()
  // calendar press
  for (const reduced of [false, true]) { p = await open('glass-calendar-marks', { reduced }); for (const v of ['2026-10-14', '2026-10-13']) { const b = p.locator(`[data-value="${v}"]`).first(), r = await b.boundingBox(); await p.mouse.move(r.x + 20, r.y + 20); await p.mouse.down(); await p.waitForTimeout(500); const s = await b.evaluate((e) => getComputedStyle(e).scale); ok(`day ${v} pressed${reduced ? ', reduced' : ''}`, reduced ? s === '1' || s === 'none' : s === '0.97', s); await p.mouse.move(2, 2); await p.mouse.up() }
    await p.locator('button[aria-expanded]').click(); await p.waitForTimeout(500); const b = p.getByRole('gridcell', { name: 'May 2026' }), r = await b.boundingBox(); await p.mouse.move(r.x + 20, r.y + 20); await p.mouse.down(); await p.waitForTimeout(500); const s = await b.evaluate((e) => getComputedStyle(e).scale); ok('month pressed', reduced ? s === '1' || s === 'none' : s === '0.97', s); await p.mouse.up(); await p.context().close() }
  // events
  p = await open('glass-event-calendar-basic', { theme: 'dark', height: 860 })
  const ev = (v) => p.locator(`[data-event-value="${v}"]`).first()
  ok('an hour event is no choice, a bar is', (await ev('visit').getAttribute('data-glass-pick')) === null && (await ev('porto').getAttribute('data-glass-pick')) === '')
  const v = await ev('visit').boundingBox(); await p.mouse.move(v.x + 30, v.y + 60); await p.mouse.down(); await p.waitForTimeout(350); await p.screenshot({ path: S + 'press-dark.png' })
  const r = await ev('review').boundingBox(); await p.mouse.move(r.x + 50, r.y + 90, { steps: 8 }); await p.waitForTimeout(500); await p.screenshot({ path: S + 'drag-dark.png' }); await p.mouse.up()
  const cut = await p.evaluate(async () => { const bad = []; let seen = 0; const t = performance.now(); while (performance.now() - t < 1500) { await new Promise(requestAnimationFrame); for (const w of document.querySelectorAll('[role=button][aria-label="Site visit"] .tabular-nums > span')) { seen++; const box = w.closest('.min-w-0').getBoundingClientRect(), a = w.getBoundingClientRect(); if (a.width && a.right > box.right + 1) bad.push(`${w.textContent} ${Math.round(a.width)} in ${Math.round(box.width)}`) } } return { seen, bad: [...new Set(bad)] } })
  ok('no time is cut as it lands', cut.seen > 0 && !cut.bad.length, JSON.stringify(cut)); await p.context().close()
}
