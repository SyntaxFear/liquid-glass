// open, page, step … kept by a parent that takes it, is late, or refuses.  F=name
module.exports = async (x) => { const { T } = require('./gen.cjs').kit(x)
  const O = `[{ value: 'a', label: 'Ann' }, { value: 'b', label: 'Ben' }, { value: 'c', label: 'Cem' }]`
  const keep = (k) => `${k}: undefined`
  // name, props, body, state(page) , steps
  const run = async (name, props, on, body, read, steps, m) => { for (const how of (process.env.HOWS || 'late,refuse').split(',')) await T(name + ' ' + how, `(on) => ({ p: { ${props}, ${on.map(([h, k]) => `${h}: (v, ...a) => window.keep('${k}')(v)`).join(', ')} }, make: (K, h, p) => ${body} })`, async (p, s) => {
    await p.evaluate((h) => { window.HOW = h }, how); s('0', await read(p))
    for (const [n, act] of steps) { let e = ''; try { await act(p) } catch (x) { e = 'FAIL ' + x.message.slice(0, 80) } await p.waitForTimeout(150); const a = await read(p); await p.waitForTimeout(850); const b = await read(p); s(n, e, String(a) === String(b) ? b : `${a}  ->  ${b}`, await p.logs(), 'focus ' + await p.foc()) } }, m) }
  const click = (sel, n = 0) => (p) => p.locator(sel).nth(n).click({ timeout: 2000 }), key = (k) => (p) => p.keyboard.press(k)
  const acc = (p) => p.acc()
  const btn = `[data-stage] button:not(#before):not(#after)`
  await run('fab', `open: false, label: 'New', actions: [{ label: 'One', icon: h0('i'), onSelect: () => window.log.push('one') }, { label: 'Two', icon: h0('i') }]`.replace(/h0/g, 'window.h'), [['onOpenChange', 'open']], `h(K.GlassFloatingActionButton, { ...p, className: 'static!' })`, acc, [['open', click('button[aria-label=New]')], ['again', click('button[aria-label=New]')], ['open', click('button[aria-label=New]')], ['esc', key('Escape')]])
  await run('menubar', `open: false`, [['onOpenChange', 'open']], `h(K.GlassMenubar, { 'aria-label': 'M' }, h(K.GlassMenubarMenu, p, h(K.GlassMenubarTrigger, null, 'File'), h(K.GlassMenubarContent, null, h(K.GlassMenuItem, { onSelect: () => window.log.push('sel') }, 'One'))), h(K.GlassMenubarMenu, null, h(K.GlassMenubarTrigger, null, 'Edit'), h(K.GlassMenubarContent, null, h(K.GlassMenuItem, null, 'Two'))))`, acc, [['open', click(btn)], ['to edit', (p) => p.hover('text=Edit')], ['esc', key('Escape')], ['open', click(btn)], ['choose', (p) => p.locator('[role=menuitem]:has-text("One")').last().click({ timeout: 1500 })]])
  for (const [n, body, sel] of [
    ['dialog', `h(K.GlassDialog, p, h(K.GlassDialogTrigger, null, 'Go'), h(K.GlassDialogContent, { showClose: true }, h(K.GlassDialogTitle, null, 'T'), h('input', { 'aria-label': 'in' }), h(K.GlassDialogClose, null, 'Done')))`, '[role=dialog] button >> text=Done'],
    ['sheet', `h(K.GlassSheet, p, h(K.GlassSheetTrigger, null, 'Go'), h(K.GlassSheetContent, null, h(K.GlassSheetTitle, null, 'T'), h(K.GlassSheetClose, null, 'Done')))`, '[role=dialog] button >> text=Done'],
    ['popover', `h(K.GlassPopover, p, h(K.GlassPopoverTrigger, null, 'Go'), h(K.GlassPopoverContent, null, h('button', null, 'inner')))`, btn],
    ['popconfirm', `h(K.GlassPopconfirm, { ...p, title: 'Sure?', onConfirm: () => window.log.push('yes') }, 'Go')`, '[data-glass-popup] button >> nth=-1'],
    ['dropdown', `h(K.GlassDropdownMenu, p, h(K.GlassDropdownMenuTrigger, null, 'Go'), h(K.GlassDropdownMenuContent, null, h(K.GlassDropdownMenuItem, { onSelect: () => window.log.push('sel') }, 'One')))`, '[role=menuitem]'],
    ['menu', `h(K.GlassMenu, p, h(K.GlassMenuTrigger, null, 'Go'), h(K.GlassMenuContent, null, h(K.GlassMenuItem, { onSelect: () => window.log.push('sel') }, 'One')))`, '[role=menuitem]'],
    ['emoji', `h(K.GlassEmojiPicker, { ...p, onEmojiSelect: (e) => window.log.push(e) })`, '[role=gridcell]'],
    ['date', `h(K.GlassDatePicker, { ...p, 'aria-label': 'D', defaultValue: '2026-10-16' })`, '[role=gridcell]'],
    ['colour', `h(K.GlassColorPicker, { ...p, 'aria-label': 'D', defaultValue: '#336699' })`, btn],
  ]) await run(n, `open: false`, [['onOpenChange', 'open']], body, async (p) => p.evaluate(() => { const l = [...document.querySelectorAll('[role=dialog],[role=alertdialog],[role=menu],[data-glass-popup]')].filter((e) => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return r.width && c.visibility !== 'hidden' && +c.opacity > .05 }); return l.length ? 'OPEN' + (l.every((e) => e.hasAttribute('data-closed')) ? '(closed)' : '') : 'shut' }), [['open', click(n === 'date' ? '[data-stage] button[aria-label]' : btn)], ['answer', click(sel)], ['open', async (p) => { if (!/OPEN/.test(await p.evaluate(() => document.querySelector('[role=dialog]:not([data-closed]),[role=menu]:not([data-closed])') ? 'OPEN' : ''))) await click(n === 'date' ? '[data-stage] button[aria-label]' : btn)(p) }], ['esc', key('Escape')], ['press after', click('#after')]])
}
