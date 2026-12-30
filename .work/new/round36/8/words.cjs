// Words that begin at the start in a centred or right-aligned place of the page. PATCH=patches.cjs passes.
const at = (p, s) => p.evaluate((s) => { const e = [...document.querySelectorAll(s)].at(-1); return e ? getComputedStyle(e).textAlign : 'none' }, s)
module.exports = async ({ open, ok, settle }) => {
  for (const dir of ['ltr', 'rtl']) {
    let p = await open('words/Faq', { nogl: true, dir, width: 900 }); await settle(p, 900)
    if (dir === 'ltr') await p.screenshot({ path: '/tmp/faq.png' })
    for (const w of ['answer', 'card']) { const a = await at(p, `[data-w=${w}]`); ok(`${dir}: accordion ${w} at the start`, a === 'start', a) }
    ok('asked for on it: centred', (await at(p, '[data-w=own]')) === 'center'); await p.done()
    p = await open('words/Row', { nogl: true, dir, width: 700 }); await p.click('text=Delete'); await settle(p, 900)
    if (dir === 'ltr') await p.screenshot({ path: '/tmp/row.png' })
    for (const w of ['title', 'description']) { const a = await at(p, `[data-w=${w}]`); ok(`${dir}: dialog ${w} at the start`, a === 'start', a) } await p.done()
    p = await open('words/Demos', { nogl: true, dir, width: 700 }); for (const [w, s] of [['editor', '[contenteditable] h1,[contenteditable] h2,[contenteditable] p'], ['footer', 'footer .max-w-80']]) { const a = await at(p, s); ok(`${dir}: ${w} at the start`, a === 'start', a) } await p.done()
    p = await open('words/Root', { nogl: true, dir, width: 700 }); await p.click('#t'); await settle(p, 1500)
    if (dir === 'ltr') await p.screenshot({ path: '/tmp/root.png' })
    for (const [w, s] of [['toast', '[data-glass-toast-words]'], ['select label', '[data-slot=select-label]'], ['radio label', '[data-slot=field-label]']]) { const a = await at(p, s); ok(`${dir}: ${w} at the start`, a === 'start', a) } await p.done()
  }
}
