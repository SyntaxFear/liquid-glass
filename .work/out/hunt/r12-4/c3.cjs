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
  const pic = "'data:image/svg+xml,' + encodeURIComponent('<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"300\" height=\"200\"><rect width=\"300\" height=\"200\" fill=\"tomato\"/></svg>')"
  const btn = `[data-stage] button:not(#before):not(#after)`
  const st = (p) => p.evaluate(() => { const l = [...document.querySelectorAll('[role=dialog],[role=alertdialog],[role=menu],[data-glass-popup]')].filter((e) => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return r.width && c.visibility !== 'hidden' && +c.opacity > .05 }); const e = l[0], r = e?.getBoundingClientRect(); return l.length ? 'OPEN' + (l.every((e) => e.hasAttribute('data-closed')) ? '(closed)' : '') + [r.x, r.y, r.width, r.height].map(Math.round) + ' o' + getComputedStyle(e).opacity + (document.querySelector('[inert] #after') ? ' page inert' : '') : 'shut' })
  const drag = async (p) => { const b = await p.locator('[role=dialog]').boundingBox(); const x = b.x + b.width / 2; await p.mouse.move(x, b.y + 12); await p.mouse.down(); await p.mouse.move(x, b.y + 160, { steps: 6 }); await p.mouse.move(x, b.y + 320, { steps: 6 }); await p.mouse.up() }
  for (const [n, body, sel, more] of [
    ['dialog', `h(K.GlassDialog, p, h(K.GlassDialogTrigger, null, 'Go'), h(K.GlassDialogContent, null, h(K.GlassDialogTitle, null, 'T'), h('input', { 'aria-label': 'in' }), h(K.GlassDialogClose, null, 'Done')))`, '[role=dialog] button >> text=Done'],
    ['sheet', `h(K.GlassSheet, p, h(K.GlassSheetTrigger, null, 'Go'), h(K.GlassSheetContent, { side: 'bottom' }, h(K.GlassSheetTitle, null, 'T'), h('div', { style: { height: 300 } }), h(K.GlassSheetClose, null, 'Done')))`, '[role=dialog] button >> text=Done', [['pull', drag]]],
    ['popover', `h(K.GlassPopover, p, h(K.GlassPopoverTrigger, null, 'Go'), h(K.GlassPopoverContent, null, h('button', null, 'inner')))`, btn],
    ['popconfirm', `h(K.GlassPopconfirm, { ...p, title: 'Sure?', onConfirm: () => window.log.push('yes') }, 'Go')`, '[data-glass-popup] button >> nth=-1'],
    ['menu', `h(K.GlassMenu, p, h(K.GlassMenuTrigger, null, 'Go'), h(K.GlassMenuContent, null, h(K.GlassMenuItem, { onSelect: () => window.log.push('sel') }, 'One')))`, '[role=menuitem]'],
    ['dropdown', `h(K.GlassDropdownMenu, p, h(K.GlassDropdownMenuTrigger, null, 'Go'), h(K.GlassDropdownMenuContent, null, h(K.GlassDropdownMenuItem, { onSelect: () => window.log.push('sel') }, 'One')))`, '[role=menuitem]'],
    ['emoji', `h(K.GlassEmojiPicker, { ...p, onEmojiSelect: (e) => window.log.push(e) })`, '[role=gridcell]'],
    ['date', `h(K.GlassDatePicker, { ...p, 'aria-label': 'D', defaultValue: '2026-10-16' })`, '[role=gridcell]'],
    ['colour', `h(K.GlassColorPicker, { ...p, 'aria-label': 'D', defaultValue: '#336699' })`, btn],
    ['window', `h(K.GlassFloatingWindow, { ...p, title: 'W' }, 'body')`, 'button[aria-label=Close]'],
    ['command', `h(K.GlassCommandDialog, { ...p, items: [{ value: 'a', label: 'Ann' }], onAction: () => window.log.push('act') })`, '[role=option]'],
    ['tour', `h(K.GlassTour, { ...p, steps: [{ title: 'One', content: 'c' }, { title: 'Two' }] })`, '[role=dialog] button'],
    ['lightbox', `h(K.GlassLightbox, p, h(K.GlassLightboxImage, { alt: 'one', className: 'w-20', src: ${pic} }))`, 'button[aria-label=Close]'],
  ]) await run(n, `open: false`, [['onOpenChange', 'open']], body, st, [['open', (p) => p.put('{ open: true }', 900)], ...(more ?? []), ['answer', click(sel)], ['esc', key('Escape')], ['outside', (p) => p.mouse.click(880, 5)], ['open false', (p) => p.put('{ open: false }', 900)]])
}
