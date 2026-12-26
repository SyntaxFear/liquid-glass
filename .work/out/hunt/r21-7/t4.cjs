module.exports = async ({ open, ok }) => {
  let p = await open('probe-misc', { nogl: true, width: 900 })
  const j = async (n, f, a) => console.log(n, JSON.stringify(await p.evaluate(f, a)))
  await j('iso', () => document.querySelector('#iso').innerText.replace(/\s+/g, ' ').slice(0, 300))
  await j('date', () => document.querySelector('#date').innerText.replace(/\s+/g, ' ').slice(0, 300))
  await j('99+', () => document.querySelector('[aria-label=g]').textContent)
  await j('flt', () => document.querySelector('#flt').textContent)
  await j('chip', () => [...document.querySelector('#chip').children].map((c) => c.tagName + (c.querySelector('button') ? '+button' : '')))
  await j('copy', () => document.querySelector('#dl button').getAttribute('aria-label'))
  for (const w of [500, 511, 513, 719, 725, 750, 753]) await j('dl ' + w, async (w) => { const e = document.querySelector('#dl'); e.style.width = w + 'px'; await new Promise((r) => setTimeout(r, 200)); return new Set([...e.querySelectorAll('dt')].map((d) => Math.round(d.getBoundingClientRect().left))).size }, w)
  await p.waitForTimeout(3000); await j('ends', () => document.querySelector('#ends').textContent); await p.click('#again'); await p.waitForTimeout(4500); await j('ends again', () => document.querySelector('#ends').textContent)
  // timeline tab stops, keys
  p = await open('glass-timeline-basic', { nogl: true })
  await p.keyboard.press('Tab'); const who = () => { const a = document.activeElement; return a.tagName + ':' + a.textContent.slice(0, 20) }
  await j('tl tab', who); for (const k of ['ArrowDown', 'Home', 'End', 'ArrowUp']) { await p.keyboard.press(k); await j(k, who) }
  p = await open('glass-item-sizes,glass-item-basic', { nogl: true }); await j('item h', () => [...document.querySelectorAll('li')].map((l) => l.offsetHeight + ' ' + l.innerText.slice(0, 12).replace(/\n/g, ' ')))
  p = await open('glass-sortable-list-basic', { nogl: true }); await j('rows', () => [...document.querySelectorAll('[data-sortable-row]')].map((l) => l.offsetHeight))
  const order = () => [...document.querySelectorAll('[data-sortable-row]')].map((l) => l.innerText.split('\n')[0]).join()
  const h = p.locator('[data-sortable-handle]').first(); await h.focus(); await p.keyboard.press('Space'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Space'); await p.waitForTimeout(600); await j('key sort', order)
  await p.locator('[data-sortable-handle]').first().hover(); const b = await p.locator('[data-sortable-handle]').first().boundingBox(); await p.mouse.down(); await p.mouse.move(b.x + 5, b.y + 90, { steps: 8 }); await p.mouse.up(); await p.waitForTimeout(700); await j('mouse sort', order)
  p = await open('glass-kanban-basic', { nogl: true }); await j('kb', () => document.querySelector('[data-stage]').innerText.replace(/\n/g, '|').slice(0, 200))
  const c = p.getByText('Draw the route'); const q = await c.boundingBox(); await p.mouse.move(q.x + 9, q.y + 5); await p.mouse.down(); await p.mouse.move(q.x + 560, q.y - 40, { steps: 12 }); await p.waitForTimeout(300); await p.mouse.up(); await p.waitForTimeout(900); await j('kb after', () => document.querySelector('[data-stage]').innerText.replace(/\n/g, '|').slice(0, 260))
}
