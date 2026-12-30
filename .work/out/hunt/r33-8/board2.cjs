const J = JSON.stringify
module.exports = async ({ open, ok, settle }) => {
  for (const [s, dir] of [['Bar', 'ltr'], ['Bar', 'rtl'], ['Fourteen', 'ltr'], ['Fourteen', 'rtl'], ['Sidebar', 'ltr']]) { const p = await open('board2/' + s, { nogl: true, height: 900, dir }); const key = dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight'
    const st = () => p.evaluate(() => { const f = document.activeElement, box = f.parentElement.parentElement, r = box.getBoundingClientRect(), a = f.getBoundingClientRect(); return { kind: f.getAttribute('aria-label'), seen: Math.round(Math.min(a.right, r.right) - Math.max(a.left, r.left)), of: Math.round(a.width), y: scrollY } })
    await p.locator('[data-glass-list] [role=group] button').first().focus(); const bad = []; const n = await p.locator('[data-glass-list] [role=group] button').count(); for (let i = 1; i < n; i++) { await p.keyboard.press(key); await settle(p, 60); const r = await st(); if (r.seen < r.of) bad.push(`${r.kind} ${r.seen} of ${r.of} px`) } ok(`${s} ${dir}: every kind the arrow keys go to is seen`, !bad.length, bad.join(', '))
    await p.locator('[data-glass-list] [role=group] button').nth(n - 2).click(); await settle(p, 500); const r = await st(); ok('  and one that is pressed', r.seen === r.of && !r.y, J(r)); await p.done() }
}
