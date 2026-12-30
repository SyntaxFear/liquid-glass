const J = JSON.stringify
module.exports = async ({ open, ok, settle }) => {
  const N = { nogl: true, height: 900 }
  const stops = (p) => p.evaluate(() => { const b = [...document.querySelectorAll('[data-glass-list] [role=group] button')]; return { all: b.length, stops: b.filter((x) => x.tabIndex === 0).length } })
  const at = (p) => p.evaluate(() => document.activeElement?.getAttribute('aria-label') || document.activeElement?.tagName)
  for (const [s, o] of [['Wide', {}], ['Sidebar', {}], ['Sidebar', { dir: 'rtl' }], ['Bar', {}], ['Dia', { width: 390 }], ['Pick', { width: 320 }]]) {
    const p = await open('board/' + s, { ...N, ...o }); if (s === 'Dia') { await p.getByText('Edit').click(); await settle(p, 900) } if (s === 'Pick') { await p.getByRole('button').first().click(); await settle(p, 900) }
    const r = await stops(p); ok(`${s} ${J(o)}: the kinds are one stop of Tab`, r.stops === 1, J(r))
    await p.locator('[data-glass-list] [role=group] button').first().focus(); const a = await at(p); await p.keyboard.press(o.dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight'); const b = await at(p); ok('  the arrow goes to the next kind', a !== b, `${a} > ${b}`)
    await p.keyboard.press('End'); await p.keyboard.press('Enter'); await settle(p, 800); const c = await p.evaluate(() => { const g = document.querySelector('[role=grid]'), one = document.querySelector('[data-glass-list] [role=group] [aria-current]'), x = one?.getBoundingClientRect(), pane = g.parentElement.parentElement.getBoundingClientRect(); return { kind: one?.getAttribute('aria-label'), seen: !!x && x.left >= pane.left && x.right <= pane.right, focus: document.activeElement.getAttribute('aria-label') } }); ok('  the chosen kind is seen in its row', c.seen, J(c))
    await p.done()
  }
  const p = await open('board/Turn', N); const st = () => p.evaluate(() => { const g = document.querySelector('[role=grid]').getBoundingClientRect(), c = document.querySelector('[role=gridcell][aria-current]')?.getBoundingClientRect(), s = document.querySelector('[role=gridcell][aria-selected=true]'), k = document.querySelector('[data-glass-list] [role=group] [aria-current]'); return { chosen: !!c && c.top >= g.top - 1 && c.bottom <= g.bottom + 1, sel: s?.getAttribute('aria-label'), kind: k?.getAttribute('aria-label'), cols: Math.max(...[...document.querySelectorAll('[role=row]')].map((r) => r.children.length)) } })
  for (let i = 0; i < 4; i++) { const f = p.getByRole('combobox').first(); await f.click(); await f.fill('sign'); for (const k of ['ArrowDown', 'ArrowDown', 'ArrowDown', 'ArrowRight', 'ArrowRight']) await p.keyboard.press(k); const a = await st(); await p.evaluate(() => document.querySelector('[data-w]').click()); await settle(p, 300); const b = await st(); ok('width changes under the one pointed at by the keys', a.sel === b.sel, J([a, b])); await f.fill(''); await settle(p, 200); const c = await st(); const r = await stops(p); console.log('  empty', J(c), J(r)) }
  await p.done()
}
