const L = (...a) => console.log(...a)
module.exports = async ({ open }) => {
  const fd = (p) => p.evaluate(() => [...new FormData(document.querySelector('form'))].map(([k, v]) => k + '=' + (typeof v === 'string' ? v : 'file')).join('&'))
  const act = (p) => p.evaluate(() => { const a = document.activeElement; return a.tagName + '[' + (a.closest('[data-h]')?.dataset.h ?? '') + ']' + (a.dataset.type ?? a.getAttribute('aria-label') ?? a.textContent.slice(0, 20)) })
  const bad = (p) => p.evaluate(() => [...document.querySelectorAll('[data-h][data-invalid]')].map((f) => f.dataset.h + ':' + f.innerText.split('\n').pop()).join(' | '))
  let p, k, c
  if (!process.env.SKIP) {
  p = await open('forms&f=checkout', { nogl: true, width: 700, height: 1100 }), k = p.keyboard
  c = p.locator('[data-h=country] input[role=combobox]')
  const cases = {
    'arrow while loading': async () => { await k.type('ge'); await k.press('ArrowDown'); await k.press('Enter') },
    'type, wait, arrow, tab': async () => { await k.type('ge'); await p.waitForTimeout(900); await k.press('ArrowDown'); await k.press('Tab') },
    'half name + tab': async () => { await k.type('Geor'); await p.waitForTimeout(900); await k.press('Tab') },
    'fast retype': async () => { await k.type('Niger'); await p.waitForTimeout(300); await k.type('ia'); await k.press('Tab') },
    'esc while loading': async () => { await k.type('Niger'); await k.press('Escape') },
    'enter once loaded': async () => { await k.type('Turk'); await p.waitForTimeout(1000); await k.press('Backspace'); await k.press('Backspace'); await k.press('Backspace'); await k.press('Enter') },
  }
  for (const [name, f] of Object.entries(cases)) {
    await p.evaluate(() => document.querySelector('form').reset()); await p.waitForTimeout(900); await c.focus(); await k.press('Escape'); await p.waitForTimeout(300)
    await f(); const at = [await c.inputValue(), (await fd(p)).split('&')[0], await act(p)]; await p.waitForTimeout(1400)
    L('C', name, '| now', at.join(' '), '| then', await c.inputValue(), (await fd(p)).split('&')[0], 'exp', await c.getAttribute('aria-expanded'), await act(p), 'rows', await p.evaluate(() => document.querySelector('[data-glass-popup]')?.innerText.replace(/\n/g, ',').slice(0, 80)))
  }
  // cleared by hand
  await p.evaluate(() => document.querySelector('form').reset()); await p.waitForTimeout(500); await c.focus(); await k.type('Niger'); await p.waitForTimeout(1000); await k.press('Enter'); await p.waitForTimeout(400); L('chosen', await c.inputValue(), (await fd(p)).split('&')[0])
  await k.press('Control+a'); await k.press('Backspace'); await k.press('Tab'); await p.waitForTimeout(900); L('emptied+tab', JSON.stringify(await c.inputValue()), (await fd(p)).split('&')[0])
  await p.evaluate(() => { window.offline = 1 }); await p.evaluate(() => document.querySelector('form').reset()); await p.waitForTimeout(600); await c.focus(); await k.type('Niger'); await p.waitForTimeout(1000); L('offline', await c.inputValue(), await p.evaluate(() => document.querySelector('[data-glass-popup]')?.innerText)); await p.evaluate(() => { window.offline = 0 }); await k.press('Enter'); await p.waitForTimeout(900); L('retry?', await act(p), await c.inputValue(), await p.evaluate(() => document.querySelector('[data-glass-popup]')?.innerText)); await p.close()
  }
  // dialog & sheet
  for (const [f, x] of [['dialog', { width: 700, height: 800 }], ['sheet', { phone: true }], ['side', { width: 900, height: 800 }]].filter((x) => !process.env.F || process.env.F === x[0])) {
    p = await open('forms&on&f=' + f, { nogl: true, ...x }); k = p.keyboard
    L('==', f, 'focus', await act(p), await p.evaluate(() => { const d = document.querySelector('[role=dialog]'); const r = d.getBoundingClientRect(); return [r.x, r.y, r.width, r.height].map(Math.round) + ' sw ' + document.documentElement.scrollWidth + ' fieldsW ' + [...d.querySelectorAll('[data-h]')].map((h) => Math.round(h.getBoundingClientRect().right)).join(',') }))
    const dlg = () => p.evaluate(() => !!document.querySelector('[role=dialog][data-open]:not([data-glass-popup])') + '/' + document.querySelectorAll('[role=dialog]').length)
    const pops = () => p.evaluate(() => [...document.querySelectorAll('[data-open]')].filter((e) => /popup|content/.test(e.dataset.slot ?? '') || e.dataset.glassPopup !== undefined).map((e) => { const r = e.getBoundingClientRect(); return (e.dataset.slot ?? e.getAttribute('role')) + ' ' + [r.x, r.y, r.width, r.height].map(Math.round) }).join(' ; '))
    for (const h of ['who', 'cities', 'tags', 'kind', 'when', 'at', 'stay', 'tel', 'hue']) {
      const t = p.locator(`[data-h=${h}]`)
      const b = /who|cities/.test(h) ? t.locator('input[role=combobox]') : h === 'tags' ? t.locator('input').first() : t.locator('button').first()
      const btn = /when|at|stay/.test(h) ? t.locator('button').last() : b
      await btn.scrollIntoViewIfNeeded(); await btn.click(); if (h === 'tags') await k.type('r'); await p.waitForTimeout(700)
      const o = await pops(); await k.press('Escape'); await p.waitForTimeout(400); const d1 = await p.evaluate(() => document.querySelectorAll('form').length)
      L(f, h, 'open:', o, '| after esc form there', d1, await act(p)); if (!d1) break
    }
    if (await p.locator('form').count()) {
      await p.locator('button[type=submit]').click(); await p.waitForTimeout(500); L('submit', await bad(p), await act(p))
      await p.locator('[data-h=title] input').fill('Trip'); await p.locator('[data-h=when] input').first().focus(); await k.type('122420260030'); await p.locator('[data-h=at] input').first().focus(); await k.type('1430')
      await p.locator('[data-h=tags] input').first().focus(); await k.type('one,two,'); await p.locator('[data-h=cities] input[role=combobox]').focus(); await k.type('japan'); await k.press('Enter'); await k.press('Escape')
      await p.locator('[data-h=who] input[role=combobox]').focus(); await k.type('niger'); await p.locator('button[type=submit]').click(); await p.waitForTimeout(100); L('now', await bad(p)); await p.waitForTimeout(1500)
      if (await p.locator('form').count()) { L('still open', await bad(p), await act(p)); await p.locator('button[type=submit]').click(); await p.waitForTimeout(1500) }
      L('sent', JSON.stringify(await p.evaluate(() => window.sent)), 'form left', await p.locator('form').count(), 'focus', await act(p))
    }
    await p.close()
  }
}
