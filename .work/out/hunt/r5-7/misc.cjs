const { page } = require('./util.cjs')
const type = async (p, s, d = 60) => { for (const ch of s) { await p.keyboard.type(ch); await p.waitForTimeout(d) } }
module.exports = async ({ browser, url }) => {
  // A: hours typed
  for (const [id, runs] of [['xtimee', ['1430', '14:30', '0030', '2130', '21:30', '2:15p', '930a', '1230p', '0915p', '1015a', '23:05', '20:00', '2p', '1p', '215p', '2359', '00:05', '1100p']], ['xtime', ['3', '1430', '4']], ['xtimec', ['1430', '2130']], ['xtimem', ['1430', '0930a']], ['xtimeko', ['1430', '2130']], ['xtimeka', ['1430', '2130']], ['xtimes', ['143015', '213015', '21:30:15', '091500p', '215']], ['xreel', ['1430', '2130', '3']]]) for (const r of runs) {
    const p = await page(browser, url, id)
    try { const seg = p.locator('input[data-type=hour]').first(); await seg.focus(); await type(p, r); await p.waitForTimeout(80)
    const vals = await p.evaluate(() => [...document.querySelectorAll('input[data-type]')].map((i) => i.value).join('|') + ' foc=' + document.activeElement?.dataset?.type)
    console.log(id, JSON.stringify(r), '->', vals, 'log', await p.log(), p.errs.length ? p.errs : '') } catch (e) { console.log(id, r, 'ERR', e.message.slice(0, 200)) }
    await p.context().close()
  }
  // B: combobox own text
  for (const [id, words] of [['xcombo', ['tbilisi', 'zzz']], ['xcombof', ['zzz']]]) for (const t of words) for (const how of ['enter', 'enter+type', 'enter+tab', 'enter+esc', 'wait+enter']) {
    const p = await page(browser, url, id); const i = p.locator('[data-stage] input').first(); await i.click(); await type(p, t, 30); await p.waitForTimeout(how[0] === 'w' ? 1300 : 250)
    const row = await p.locator('[role=option]').count(); if (!/enter/.test(how)) {} await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await p.waitForTimeout(60)
    if (how.endsWith('type')) await p.keyboard.type('q'); if (how.endsWith('tab')) await p.keyboard.press('Tab'); if (how.endsWith('esc')) await p.keyboard.press('Escape')
    const now = await i.inputValue(); await p.waitForTimeout(1500); console.log(id, t, how, 'rows', row, 'field', now, '->', await i.inputValue(), await p.log(), p.errs); await p.context().close()
  }
  // C: fields' max-w
  let p = await page(browser, url, 'xfields'); console.log(await p.evaluate(() => [...document.querySelectorAll('[data-stage] [data-f], [data-stage] button')].map((e) => { const h = e.closest('[data-glass-host]') ?? e; return [e.getAttribute('aria-label') ?? e.textContent, Math.round(h.getBoundingClientRect().width)] }))); await p.context().close()
  // D: sortable's own min-width
  p = await page(browser, url, 'xsort'); const mw = () => p.evaluate(() => document.querySelector('[data-stage] ul').style.minWidth); const a = await mw(); const h = await p.locator('[data-sortable-handle]').first().boundingBox(); await p.mouse.move(h.x + 8, h.y + 8); await p.mouse.down(); await p.mouse.move(h.x + 8, h.y + 30, { steps: 5 }); await p.waitForTimeout(200); const b = await mw(); await p.mouse.up(); await p.waitForTimeout(900); console.log('sortable min-width', a, b, '->', JSON.stringify(await mw()), p.errs); await p.context().close()
  // E: data table
  p = await page(browser, url, 'xtable'); await p.evaluate(() => { const a = Element.prototype.animate; window.an = []; Element.prototype.animate = function (k, o) { window.an.push(this.tagName + (this.dataset.glassRow ?? '') + ':' + JSON.stringify(k).slice(0, 60)); return a.call(this, k, o) } })
  const act = async (n, f) => { await p.evaluate(() => (window.an = [])); await p.evaluate(f); await p.waitForTimeout(500); console.log('table', n, await p.evaluate(() => window.an.length + ' ' + window.an.slice(0, 3).join(' ')), p.errs) }
  await act('delete r2', () => window.rows((r) => r.filter((x) => x.id !== 'r2'))); await act('prepend', () => window.rows((r) => [{ id: 'n', name: 'New' }, ...r])); await act('append', () => window.rows((r) => [...r, { id: 'z', name: 'Z' }])); await act('delete last', () => window.rows((r) => r.slice(0, -1))); await act('same, new objects', () => window.rows((r) => r.map((x) => ({ ...x })))); await act('replace first', () => window.rows((r) => [{ id: 'q', name: 'Q' }, ...r.slice(1)])); await act('all others', () => window.rows((r) => r.map((x) => ({ id: 'k' + x.id, name: 'K' })))); await act('empty', () => window.rows([])); await act('back', () => window.rows([{ id: '1', name: 'a' }]))
  await p.context().close()
}
