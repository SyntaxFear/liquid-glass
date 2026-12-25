// somebody scrolls the page with a pen (8 ms a sample, from slow to quick) from a card, an event, an empty hour, a row; and with a finger, to compare
module.exports = async ({ open, wait }) => {
  const J = [['glass-kanban-basic', '[data-sortable-row] [data-sortable-row]', 1], ['glass-sortable-list-basic', '[data-sortable-row]', 2], ['glass-sortable-list-grid', '[data-sortable-row]', 3], ['glass-event-calendar-basic', '[data-event-value]', 5], ['glass-event-calendar-basic', 'EMPTY', 0], ['glass-event-calendar-month', '[data-event-value]', 3], ['glass-tree-view-move', '[role=treeitem]:not([aria-expanded])', 1]].filter(([d]) => new RegExp(process.env.ONLY || '.').test(d))
  for (const [d, sel, nth] of J) for (const pen of [0, 1]) for (const dy of [-170, 170]) {
    const h = await open(d, { touch: true, width: 820, height: 1180, pen })
    try {
      const S = '[data-sortable-row],[data-event-value],[role=treeitem]'
      const text = () => h.p.evaluate((s) => [...document.querySelectorAll('[data-stage]')].flatMap((r) => [...r.querySelectorAll(s)]).map((e) => (e.getAttribute('aria-label') ?? e.innerText).slice(0, 60).replace(/\n/g, '|')), S)
      const at = await h.p.evaluate(([s, n]) => { const st = document.querySelector('[data-stage]'); const find = () => s === 'EMPTY' ? st.querySelectorAll('[data-event-hours]')[3] : (st.querySelectorAll(s)[n] ?? st.querySelectorAll(s.split(' ').pop())[n]); scrollTo(0, scrollY + find().getBoundingClientRect().top - 420); const e = find(), b = e.getBoundingClientRect(); return { x: b.left + b.width / 2, y: s === 'EMPTY' ? b.top + 250 : b.top + Math.min(b.height / 2, 40), what: (e.getAttribute('aria-label') ?? e.innerText).slice(0, 30) } }, [sel, nth])
      await wait(300); const a = await text(), y0 = await h.p.evaluate(() => scrollY)
      await h.T('touchStart', [at]); await wait(16); let y = 0; for (let i = 1; Math.abs(y) < Math.abs(dy); i++) { y += Math.sign(dy) * Math.min(12, 1 + i * 0.8); await h.T('touchMove', [{ x: at.x + y * 0.05, y: at.y + y }]); await wait(8) } if (process.env.SHOT) await h.shot(`pen-${d}-${pen}-${dy}`); await h.T('touchEnd', []); await wait(900)
      const c = await text(), y1 = await h.p.evaluate(() => scrollY); const diff = c.filter((x) => !a.includes(x)); console.log(d, sel === 'EMPTY' ? 'empty hour' : 'on "' + at.what.replace(/\n/g, '|') + '"', pen ? 'PEN   ' : 'finger', dy, '| page', Math.round(y1 - y0), a.join() === c.join() ? 'nothing changed' : `CHANGED ${a.length}>${c.length} ` + (diff.slice(0, 2).join(' ; ') || 'order'), await h.menus())
    } catch (e) { console.log(d, 'NOT', e.message.slice(0, 200)) } await h.close() }
}
