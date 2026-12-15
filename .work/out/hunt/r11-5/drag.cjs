// the same drag by finger (rest, then draw), by pen (rest, then draw) and by pen (at once), on parts whose rows are dragged whole
module.exports = async ({ open, wait }) => {
  const J = [['glass-sortable-list-basic', '[data-sortable-row]', 0, 120], ['glass-kanban-basic', '[data-sortable-row]', 0, 150], ['glass-event-calendar-basic', '[data-event-value]', 0, 130], ['glass-tree-view-move', '[role=treeitem]:not([aria-expanded])', 0, 100], ['glass-item-actions', '[data-stage] li, [data-stage] [data-slot=item]', -120, 0]].filter(([d]) => new RegExp(process.env.ONLY || '.').test(d))
  for (const [d, sel, dx, dy] of J) for (const [name, pen, rest] of [['finger, rested', 0, 450], ['pen, rested', 1, 450], ['pen, at once', 1, 60]]) {
    let h; try { h = await open(d, { touch: true, width: 820, height: 1180, pen }) } catch (e) { console.log(d, 'NOT', e.message.slice(0, 90)); break }
    try {
      const text = () => h.p.evaluate((s) => [...document.querySelectorAll(s)].map((e) => (e.getAttribute('aria-label') ?? e.innerText).slice(0, 14).replace(/\n/g, '|')).join(' / ').slice(0, 260) + ' @' + Math.round(scrollY), sel)
      await h.p.evaluate((s) => { const b = document.querySelector('[data-stage]').querySelector(s)?.getBoundingClientRect() ?? document.querySelector('[data-stage]').getBoundingClientRect(); scrollTo(0, scrollY + b.top - 420); window.PC = []; for (const t of ['pointerdown', 'pointerup', 'pointercancel', 'click', 'contextmenu']) addEventListener(t, (e) => PC.push(t + (e.pointerType ? ':' + e.pointerType : '')), true) }, sel)
      await wait(300); const a = await text(); const b = await h.p.locator(sel).first().boundingBox(); const q = { x: b.x + Math.min(b.width * 0.6, 200), y: b.y + b.height / 2 }
      await h.T('touchStart', [q]); await wait(rest); for (let i = 1; i <= 12; i++) { await h.T('touchMove', [{ x: q.x + dx * i / 12, y: q.y + dy * i / 12 }]); await wait(20) } await wait(150); const held = await h.p.evaluate(() => document.querySelectorAll('[data-dragging],[data-moving],[data-held],[data-lifted]').length); if (process.env.SHOT) await h.shot(`drag-${d}-${name.replace(/\W+/g, '-')}`); await h.T('touchEnd', []); await wait(700)
      const c = await text(); console.log(d, '|', name, '| held marks', held, '|', (await h.p.evaluate(() => PC.join(' '))), '\n   ', a, '\n   ', a === c ? 'SAME' : c, h.errs.length ? h.errs : '')
    } catch (e) { console.log(d, name, 'NOT', e.message.slice(0, 150)) } await h.close() }
}
