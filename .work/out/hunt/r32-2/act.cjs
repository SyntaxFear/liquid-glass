const J = JSON.stringify, S = __dirname + '/', fs = require('fs')
const A = {
  async 'hold-button'(p, c) { const b = await p.locator('[data-it] button').boundingBox(); await c.hold(b.x + b.width / 2, b.y + b.height / 2, 1500); await p.waitForTimeout(300); return [J(await c.log()), await p.locator('[data-it]').innerText()].join(' ') },
  async 'gradient-panel'(p, c) { const l = p.locator('[data-it] [data-glass-pick][dir=ltr]').first(), b = await l.boundingBox(); await c.drag(b.x + b.width - 14, b.y + 20, b.x + b.width * .5, b.y + 20); await p.waitForTimeout(300); const g = await c.log(); return J([g.length, g.at(-1), await p.locator('[role=slider][aria-label^="Color stop"]').count()]) },
  async 'gradient-picker'(p, c) { await c.press(p.locator('[data-it] button').first()); await p.waitForTimeout(800); const d = p.getByRole('dialog', { name: 'Cover' }); const r = await d.boundingBox(); const l = d.locator('[data-glass-pick][dir=ltr]').first(), b = await l.boundingBox(); await c.drag(b.x + 14, b.y + 20, b.x + b.width * .4, b.y + 20); await p.waitForTimeout(200); const g = await c.log(); await c.shot('open'); await p.keyboard.press('Escape'); await p.waitForTimeout(500); return J([r, g.at(-1), 'dialogs left', await p.getByRole('dialog').count()]) },
  async 'time-zone-picker'(p, c) { const i = p.locator('[data-it] input').first(); await c.press(i); await p.waitForTimeout(900); await c.shot('open'); await i.fill('berl'); await p.waitForTimeout(600); const n = await p.getByRole('option').count(); await c.press(p.getByRole('option', { name: /Berlin/ }).first()); await p.waitForTimeout(500); return J([n, await i.inputValue(), await c.log(), 'dialogs', await p.getByRole('dialog').count()]) },
  async 'masked-input'(p, c) { const i = p.locator('[data-it] input').first(); await c.press(i); await p.keyboard.type('12345678'); await p.keyboard.press('Backspace'); return J([await i.inputValue(), (await c.log()).at(-1), 'dialogs', await p.getByRole('dialog').count()]) },
  async poll(p, c) { await c.press(p.locator('[data-it] label').nth(1)); await p.waitForTimeout(500); return J([await c.log(), await p.locator('[data-poll-answer]').allInnerTexts()]) },
  async 'onboarding-checklist'(p, c) { await c.press(p.locator('[data-it] input').nth(1)); await p.waitForTimeout(700); return J([await c.log(), await p.locator('[data-it]').innerText(), await p.locator('[data-onboarding-step] [aria-expanded]').evaluateAll((a) => a.map((e) => e.getAttribute('aria-expanded')))]) },
  async 'dynamic-island'(p, c) { await c.press(p.locator('[data-it] button').nth(1)); await p.waitForTimeout(900); const t = await p.getByRole('dialog').allInnerTexts(); await c.shot('open'); await p.keyboard.press('Escape'); await p.waitForTimeout(700); return J([await c.log(), t, 'left', await p.getByRole('dialog').count()]) },
  async hotspot(p, c) { await c.press(p.locator('[data-it] button').first()); await p.waitForTimeout(700); const t = await p.getByRole('dialog', { name: 'Sail' }).boundingBox(); await c.shot('open'); await p.keyboard.press('Escape'); await p.waitForTimeout(500); return J([t, await c.log(), 'left', await p.getByRole('dialog').count()]) },
  async 'barcode-scanner'(p, c) { await p.evaluate(() => { const s = room(); s.getVideoTracks()[0].getSettings = () => ({}); window.cam = s; Object.defineProperty(navigator, 'mediaDevices', { configurable: true, value: { getUserMedia: async () => s, enumerateDevices: async () => [] } }) }); await c.press(p.getByRole('button', { name: 'Start the camera' })); await p.waitForTimeout(700); await c.shot('open'); await p.evaluate(() => (codes = [['4006381333931', 260, 180, 120, 60]])); await p.waitForTimeout(700); return J([await c.log(), await p.locator('[data-view]').getAttribute('data-view'), await p.evaluate(() => cam.getVideoTracks()[0].readyState)]) },
  async treemap(p, c) { const a = await p.locator('[data-it] p').allInnerTexts(); const b = await p.locator('[data-it] svg').first().boundingBox(); await c.at(b.x + 40, b.y + 60); await p.waitForTimeout(500); await c.shot('open'); return J([a.length, (await c.log()), await p.evaluate(() => document.activeElement.tagName + document.activeElement.className.slice(0, 20))]) },
  async 'word-cloud'(p, c) { await c.shot('first'); const b = await p.locator('[data-word="0"]').boundingBox(); await c.at(b.x + 10, b.y + 10); await p.waitForTimeout(500); await c.shot('open'); return J(await c.log()) },
  async 'weather-card'(p, c) { const v = p.locator('[data-it] ul').first(), b = await v.boundingBox(); const x = await v.evaluate((e) => { let s = e; while (s && s.scrollWidth <= s.clientWidth) s = s.parentElement; window.sc = s; return s?.scrollLeft }); await p.mouse.move(b.x + 60, b.y + 30); if (!c.touch) await p.mouse.wheel(120, 0); await p.waitForTimeout(400); return J([x, await p.evaluate(() => sc?.scrollLeft)]) },
  async ticket(p, c) { return (await p.locator('[data-it]').boundingBox()).height + '' },
}
module.exports = async ({ open, ok }) => {
  const touch = !!process.env.PHONE, gl = !!process.env.GL
  const p = await open('act/Act', { nogl: !gl, theme: process.env.THEME, width: touch ? 390 : 900, height: 760, touch, timeout: 4000 })
  const cdp = await p.context().newCDPSession(p)
  const T = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] })
  for (const at of (process.env.P ?? 'sheet-bottom,dialog,popover').split(',')) for (const k of (process.env.K ?? Object.keys(A).join()).split(',')) {
    const c = { touch, log: () => p.evaluate(() => log.splice(0)), press: (l) => (touch ? l.tap({ force: true }) : l.click({ force: true })), at: (x, y) => (touch ? p.touchscreen.tap(x, y) : p.mouse.click(x, y)), shot: (n) => (process.env.PIC ? p.screenshot({ path: `${S}a-${k}-${at}${touch ? '-ph' : ''}-${n}.png` }) : 0),
      hold: async (x, y, ms) => { if (touch) { await T('touchStart', x, y); await p.waitForTimeout(ms); await T('touchEnd') } else { await p.mouse.move(x, y); await p.mouse.down(); await p.waitForTimeout(ms); await p.mouse.up() } },
      drag: async (x, y, X, Y) => { if (touch) { await T('touchStart', x, y); for (let i = 1; i <= 8; i++) { await T('touchMove', x + ((X - x) * i) / 8, y + ((Y - y) * i) / 8); await p.waitForTimeout(16) } await T('touchEnd') } else { await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(X, Y, { steps: 8 }); await p.mouse.up() } } }
    try {
      await p.evaluate(() => { window.codes = []; put({}) }); await p.waitForTimeout(150); await p.evaluate((x) => put(x), { k, at, bg: process.env.BG, p: k === 'onboarding-checklist' ? {} : {} }); await p.waitForTimeout(200)
      if (/sheet|dialog|popover/.test(at)) { await c.press(p.getByRole('button', { name: 'Go', exact: true })); await p.waitForTimeout(1000) }
      const pane = async () => (await p.getByRole('dialog').first().boundingBox().catch(() => null))?.y; const y = await p.getByRole('dialog').count() ? await pane() : 0
      const r = await A[k](p, c); const y2 = await p.getByRole('dialog').count() ? await pane() : 0
      console.log(at, k, String(r).slice(0, 420), y !== y2 ? `PANE ${y} -> ${y2}` : '')
      for (let i = 0; i < 3 && (await p.getByRole('dialog').count()); i++) { await p.keyboard.press('Escape'); await p.waitForTimeout(500) }
      if (await p.getByRole('dialog').count()) ok(`${at} ${k}: closed`, false)
      if (k === 'barcode-scanner') console.log('   camera', await p.evaluate(() => cam.getVideoTracks()[0].readyState))
    } catch (e) { ok(`${at} ${k}`, false, e.message.slice(0, 300)) }
  }
  await p.done()
}
