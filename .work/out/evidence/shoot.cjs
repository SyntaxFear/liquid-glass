// The same moment in two trees: node shoot.cjs <tree> <part>
process.env.BARS = '1'
const L = require('/home/user/liquid-glass/.work/tools/lib.cjs'), fs = require('fs')
const [, , tree, part] = process.argv, O = `/home/user/liquid-glass/.work/out/evidence/${tree}/`; fs.mkdirSync(O, { recursive: true })
const fill = async (p, sel) => { const c = await p.context().newCDPSession(p); await c.send('DOM.enable'); await c.send('CSS.enable'); const { root } = await c.send('DOM.getDocument', { depth: -1 }); const { nodeIds } = await c.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector: sel }); for (const nodeId of nodeIds) await c.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: ['autofill'] }).catch((e) => console.log(e.message)) }
const PARTS = {
  a: async (open, shot) => {
    let p = await open('glass-phone-input-basic', { theme: 'dark', width: 520, height: 520 }); await p.locator('[data-stage] button').first().click(); await p.waitForTimeout(4000); await p.locator('[role=listbox]').last().hover(); await p.mouse.wheel(0, 80); await p.waitForTimeout(700); await shot(p, '01-phone-scroll')
    p = await open('glass-combobox-basic', { theme: 'dark', width: 520, height: 520 }); await p.locator('[role=combobox]').first().click(); await p.waitForTimeout(4000); await p.locator('[role=listbox]').last().hover(); await p.mouse.wheel(0, 80); await p.waitForTimeout(700); await shot(p, '02-combobox-scroll')
  },
  b: async (open, shot) => {
    for (const t of ['dark', 'light']) { const p = await open('glass-form-basic', { theme: t, width: 520, height: 620 }); const i = p.locator('[data-stage] input:visible'); for (let k = 0; k < Math.min(2, await i.count()); k++) await i.nth(k).fill(['Ana Beridze', 'ana@example.com'][k]).catch(() => {}); await fill(p, '[data-stage] input'); await p.waitForTimeout(1500); await shot(p, '03-autofill-' + t) }
  },
  c: async (open, shot) => {
    const q = await open('glass-alert-basic', { width: 560, height: 420, nogl: true }); const b = q.locator('[data-stage] button').first()
    // The page's clock is held, so both trees are seen at the same moments.
    const strip = async (p, press, n, times) => { await press(); await p.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))); await p.evaluate(() => { for (const a of document.getAnimations()) a.pause() }); for (const t of times) { await p.evaluate((t) => { for (const a of document.getAnimations()) a.currentTime = t }, t); await shot(p, `${n}-${t}`) } }
    await strip(q, () => b.click(), '05-alert', [0, 80, 160, 320])
    const r = await open('glass-item-card', { width: 520, height: 420, nogl: true }); const rows = r.locator('[data-stage] [aria-pressed], [data-stage] li button'); console.log('rows', await rows.count(), await r.locator('[aria-pressed=true]').count())
    if (await rows.count() > 2) await strip(r, () => rows.nth(3).click(), '06-item', [0, 80, 160, 320])
  },
  d: async (open, shot) => {
    // As a reader meets it: the demo stands far down a page, and the page is scrolled to it.
    for (const [d, n] of [['glass-navbar-bar', '07-navbar-bar'], ['glass-floating-action-button-extended', '08-fab']]) {
      const p = await open(d, { width: 760, height: 560 }); await p.evaluate(() => { const s = document.querySelector('[data-stage]'); s.style.marginTop = '1600px'; s.style.marginBottom = '900px' }); await p.waitForTimeout(300)
      for (let y = 0; y < 1620; y += 180) { await p.mouse.move(20, 20); await p.mouse.wheel(0, 180); await p.waitForTimeout(60) }
      await p.waitForTimeout(1800); await shot(p, n) }
  },
  e: async (open, shot) => {
    let p = await open('glass-stepper-basic', { width: 620, height: 420 }); await p.waitForTimeout(1200); await shot(p, '09-stepper')
    p = await open('glass-timeline-days', { width: 620, height: 640, nogl: true }); const b = p.getByRole('button', { name: /load|earlier|more/i }).last(); if (await b.count()) { await b.scrollIntoViewIfNeeded(); await b.click(); await p.mouse.move(5, 5); await p.waitForTimeout(350); await shot(p, '10-busy'); console.log(JSON.stringify(await b.boundingBox())) }
  },
  f: async (open, shot) => {
    for (const [d, n] of [['glass-tabs-basic', '11-tabs'], ['glass-event-calendar-basic', '12-calendar']]) { const p = await open(d, { width: 720, height: 420 }); await p.evaluate(() => { const s = document.querySelector('[data-stage]'); s.style.background = '#4c1d95'; for (const e of s.querySelectorAll('[class*=bg-stage]')) e.style.background = '#4c1d95'; dispatchEvent(new Event('resize')); dispatchEvent(new Event('scroll')) }); await p.waitForTimeout(3500); await shot(p, n) }
  },
  g: async (open, shot) => {
    let p = await open('glass-navigation-menu-basic', { theme: 'light', width: 760, height: 420, nogl: true }); await p.locator('[data-stage] button').first().focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(900)
    for (let i = 0; i < 9; i++) { await p.keyboard.press('Tab'); if (await p.evaluate(() => /Spring by rail/.test(document.activeElement.textContent))) break } await p.waitForTimeout(300); await shot(p, '13-nav-ring')
    p = await open('glass-message-basic', { width: 620, height: 520, nogl: true }); const c = p.getByRole('button', { name: /^copy/i }).first(); await p.locator('[data-slot=message], [data-stage] p').last().hover().catch(() => {}); if (await c.count()) { await c.hover(); await p.waitForTimeout(1300) } await shot(p, '14-copy-hint')
    p = await open('glass-native-select-basic', { width: 520, height: 360, nogl: true }); const s = p.locator('select').first(); const b = await s.boundingBox(); await p.mouse.move(b.x + 40, b.y + b.height / 2); await p.mouse.down(); await p.mouse.up(); await p.waitForTimeout(200); await p.keyboard.press('Escape').catch(() => {}); await p.waitForTimeout(200); await shot(p, '15-native-select')
  },
  h: async (open, shot) => {
    let p = await open('glass-menu-options', { width: 620, height: 340 }); await p.locator('[data-stage] button').first().click(); await p.waitForTimeout(4000); await shot(p, '16-menu-low')
    p = await open('glass-color-picker-basic', { width: 620, height: 420 }); await p.locator('[data-stage] button').first().click(); await p.waitForTimeout(4500); await shot(p, '17-color-low')
  },
  i: async (open, shot) => {
    let p = await open('glass-event-calendar-basic', { width: 768, height: 620 }); await p.getByText('Mei is in Porto').first().click(); await p.waitForTimeout(3500); await shot(p, '18-event-card')
    p = await open('glass-time-picker-columns', { width: 560, height: 480 }); await p.locator('[data-stage] button').last().click(); await p.waitForTimeout(3500); await shot(p, '19-time-columns')
  },
  j: async (open, shot) => {
    for (const [d, n] of [['glass-lightbox-basic', '20-lightbox'], ['glass-dialog-basic', '21-dialog']]) { const p = await open(d, { width: 700, height: 460 }); await p.evaluate(() => { document.body.style.minHeight = '1500px' }); await p.locator('[data-stage] button').first().click(); await p.waitForTimeout(4500); await shot(p, n) }
  },
}
L.run(tree, async ({ open, ok }) => { const shot = (p, n) => p.screenshot({ path: O + n + '.png' }); await PARTS[part](open, shot); ok('done', true) })
