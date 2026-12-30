// Taken away / turned off / window left in the middle of what one does with it
module.exports = async ({ open, ok, settle }) => {
  const p = await open('rig/Rig', { nogl: !process.env.GL }); const R = '[data-rig] '
  const mid = async (sel, dx = 40, dy = 20) => { const b = await p.locator(sel).first().boundingBox(); if (!b) throw new Error('no box ' + sel); const x = b.x + b.width / 2, y = b.y + b.height / 2; await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + dx / 2, y + dy / 2, { steps: 3 }); await p.mouse.move(x + dx, y + dy, { steps: 3 }) }
  const press = async (t) => p.locator(t).first().click({ timeout: 4000 })
  const D = { // name: [how it begins, props, tag]
    'story-held hold': [async () => { await press(R + 'nav button'); await settle(p, 500); await p.mouse.move(500, 400); await p.mouse.down(); await settle(p, 350) }],
    'story-held drag': [async () => { await press(R + 'nav button'); await settle(p, 500); await p.mouse.move(500, 400); await p.mouse.down(); await p.mouse.move(420, 410, { steps: 4 }) }],
    'story-held opening': [async () => { await press(R + 'nav button'); await settle(p, 40) }],
    'story-held closing': [async () => { await press(R + 'nav button'); await settle(p, 500); await p.keyboard.press('Escape'); await settle(p, 40) }],
    'story-viewer runs': [async () => { await press(R + 'nav button'); await settle(p, 700) }],
    'xy-pad drag': [async () => mid(R + '[data-drawer-no-drag]')],
    'booking-slots turning': [async () => { await press(R + 'button[aria-label=Next]'); await settle(p, 30) }],
    'gradient-panel drop': [async () => mid(R + 'button[role=slider]', 60, 0)],
    'gradient-panel field': [async () => mid(R + 'canvas, [data-rig] [data-slot=color-picker-area], [data-rig] [role=group]', 30, 20)],
    'gradient-picker opening': [async () => { await press(R + 'button'); await settle(p, 60) }],
    'gradient-picker drop': [async () => { await press(R + 'button'); await settle(p, 900); await mid('button[role=slider]', 60, 0) }],
    'time-zone-picker typing': [async () => { await press(R + 'input'); await p.keyboard.type('lis'); await settle(p, 60) }],
    'country-picker typing': [async () => { await press(R + 'input'); await p.keyboard.type('fra'); await settle(p, 60) }],
    'card-input typing': [async () => { await press(R + 'input'); await p.keyboard.type('4242 42'); }],
    'radar-chart reading': [async () => { const b = await p.locator(R + '[data-carousel-no-drag]').first().boundingBox(); await p.mouse.move(b.x + b.width / 2 + 20, b.y + b.height / 2 - 40, { steps: 3 }) }],
    'workspace-switcher opening': [async () => { await press(R + 'button'); await settle(p, 50) }],
    'workspace-switcher asks': [async () => { await p.evaluate(() => { answer = () => new Promise((y, n) => { yes = y; no = n }) }); await press(R + 'button'); await settle(p, 500); await press('[role=menuitemradio]:has-text("Beta")'); await settle(p, 300) }, , 1],
    'calculator press': [async () => { await press(R + 'button:has-text("7")'); await mid(R + 'button:has-text("8")', 0, 0) }],
    'number-keypad press': [async () => { await press(R + 'button:has-text("7")'); await mid(R + 'button[aria-label=Delete]', 0, 0); await settle(p, 700) }],
    'number-keypad digit': [async () => { await mid(R + 'button:has-text("7")', 0, 0); await settle(p, 100) }],
    'product-card asks': [async () => { await p.evaluate(() => { answer = () => new Promise((y, n) => { yes = y; no = n }) }); await press(R + 'button:has-text("Add")'); await settle(p, 200) }, , 1],
    'cascader loads': [async () => { await p.evaluate(() => { fetched = new Promise((y, n) => { yes = y; no = n }) }); await press(R + 'button, [data-rig] [role=combobox]'); await settle(p, 500); await press('[role=option]:has-text("Far")'); await settle(p, 200) }, , 1],
    'cascader sliding': [async () => { await press(R + 'button, [data-rig] [role=combobox]'); await settle(p, 500); await press('[role=option]:has-text("Europe")'); await settle(p, 40) }],
    'pricing-table asks': [async () => { await p.evaluate(() => { answer = () => new Promise((y, n) => { yes = y; no = n }) }); await press(R + 'button:has-text("Choose")'); await settle(p, 200) }, , 1],
    'wheel-picker drag': [async () => mid(R + '[role=listbox]', 0, 50)],
    'wheel-two flick': [async () => { await settle(p, 1500); await mid(R + '[role=listbox]', 0, 60); await p.mouse.up(); await settle(p, 40) }],
  }
  const only = process.env.ONLY?.split(',')
  for (const [n, [begin, props, asks]] of Object.entries(D)) for (const what of (process.env.WHAT ?? 'gone,off,left').split(',')) { if (only && !only.some((o) => n.startsWith(o))) continue; const name = n.split(' ')[0]
    try {
      await p.evaluate(({ name, props }) => { answer = undefined; fetched = undefined; yes = no = undefined; rig({ on: true, name: '', p: {}, top: 0 }); rig({ name, p: props ?? {}, on: true }); calls.length = 0; scrollTo(0, 0) }, { name, props }); await settle(p, 250)
      await begin(); const before = await p.evaluate(() => { const c = [...calls]; calls.length = 0; return c })
      if (what === 'gone') await p.evaluate(() => rig({ on: false }))
      if (what === 'off') await p.evaluate((name) => rig({ p: name.startsWith('story') ? { people: [] } : name === 'radar-chart' ? { data: [] } : name === 'product-card' ? { soldOut: true } : name === 'pricing-table' ? { plans: [] } : { disabled: true } }), name)
      if (what === 'left') await p.evaluate(() => { window.dispatchEvent(new Event('blur')); Object.defineProperty(document, 'hidden', { configurable: true, value: true }); document.dispatchEvent(new Event('visibilitychange')) })
      await settle(p, 60); const m1 = await p.evaluate(() => [...calls])
      await p.mouse.move(600, 300, { steps: 2 }); await p.mouse.up(); if (asks) await p.evaluate((w) => (w === 'gone' ? no?.(new Error('x')) : yes?.()), what); 
      if (what === 'left') await p.evaluate(() => { delete document.hidden; document.dispatchEvent(new Event('visibilitychange')); window.dispatchEvent(new Event('focus')) })
      await settle(p, 900); const after = await p.evaluate(() => [...calls])
      if (what !== 'left') { // the page is free
        if (what === 'off') { await p.keyboard.press('Escape'); await settle(p, 400) }
        const s = await p.evaluate(() => { const b = document.querySelector('[data-out]'); b.onclick = () => (hit = 1); hit = 0; return 0 }); await p.locator('[data-out]').click({ timeout: 3000 }).catch(() => {}); await p.mouse.move(500, 500); await p.mouse.wheel(0, 200); await settle(p, 250)
        const st = await p.evaluate(() => ({ hit, y: scrollY, inert: document.querySelectorAll('[inert]').length, cur: document.documentElement.style.cssText + document.body.style.cssText, dlg: document.querySelectorAll('[role=dialog]').length, sel: getSelection().toString() }))
        ok(`${n}, ${what}`, st.hit === 1 && st.y > 100 && !st.inert && !st.cur && !st.dlg && !st.sel && (what === 'off' || !after.length), JSON.stringify({ before: before.slice(-2), m1, after, st }))
      } else { ok(`${n}, ${what}`, true, JSON.stringify({ before: before.slice(-3), m1, after })); await p.keyboard.press('Escape'); await settle(p, 400); await p.keyboard.press('Escape'); await settle(p, 200) }
    } catch (e) { ok(`${n}, ${what}`, false, e.message.slice(0, 200)); await p.mouse.up(); await p.keyboard.press('Escape'); await settle(p, 400) }
  }
  await p.done()
}
