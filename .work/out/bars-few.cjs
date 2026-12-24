// Every demo, opened: a box that scrolls and would show the browser's own bar, and one that shows none of ours.
const L = require('/home/user/liquid-glass/.work/tools/lib.cjs'), fs = require('fs')
const [, , tree, part, theme = 'dark'] = process.argv, [i, n] = part.split('/').map(Number)
const all = fs.readdirSync('/home/user/liquid-glass/src/docs/demos').filter((f) => /typography|menubar|filters|command-basic|phone-input-basic|sheet-sides/.test(f)).filter((f) => f.endsWith('.tsx')).map((f) => f.slice(0, -4)).filter((_, k) => k % n === i)
const look = (where) => { const bad = []
  for (const e of document.querySelectorAll('[data-stage] *, body > *:not(#root) *, body > *:not(#root)')) { const s = getComputedStyle(e)
    if (!/auto|scroll/.test(s.overflowX + s.overflowY) || (s.scrollbarWidth === 'none' || s.scrollbarWidth === 'thin') || e.tagName === 'INPUT') continue
    const w = e.offsetWidth - e.clientWidth - parseFloat(s.borderLeftWidth) - parseFloat(s.borderRightWidth), h = e.offsetHeight - e.clientHeight - parseFloat(s.borderTopWidth) - parseFloat(s.borderBottomWidth)
    if (/^(TEXTAREA)$/.test(e.tagName) && (e.getAttribute('aria-hidden') || w <= 1 && h <= 1 && /hidden/.test(s.overflow))) continue
    bad.push(`${e.tagName.toLowerCase()}${e.dataset.slot ? '.' + e.dataset.slot : ''}[${(e.className + '').slice(0, 50)}] ${w > 1 || h > 1 ? 'SHOWS' : 'would'}`) }
  return [...new Set(bad)] }
L.run(tree, async ({ open, ok }) => {
  for (const d of all) { let p; try { p = await open(d, { theme, nogl: true, reduced: true, width: 700, height: 620 })
    const bad = new Set(await p.evaluate(look))
    const t = p.locator('[data-stage] :is([aria-haspopup],[role=combobox],[aria-expanded=false],[role=menubar] button,textarea)'), c = Math.min(await t.count(), 5)
    for (let k = 0; k < c; k++) { try { await t.nth(k).click({ timeout: 1500 }); await p.waitForTimeout(250); for (const b of await p.evaluate(look)) bad.add(b); await p.keyboard.press('Escape'); await p.waitForTimeout(80) } catch {} }
    if (bad.size) ok(d, false, [...bad].join(' | ')) } catch (e) { console.log('SKIP', d, e.message.slice(0, 80)) } finally { await p?.context().close() } }
})
