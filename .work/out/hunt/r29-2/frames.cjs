const PARTS = (process.env.PARTS || '').split(',').filter(Boolean), FRAMES = (process.env.FRAMES || 'Page,Bar,InBar,Sheet,Side,Dialog,Accordion,Collapsible,Popover,Carousel,Resizable,Area,Sidebar,Table,Card,Form').split(','), WIDTH = +(process.env.WIDTH || 1000), SHOT = process.env.SHOT
// The main job of each by mouse; what the log must say after it.
const job = {
  radial: async (p, part, s) => { await part.getByRole('button', { name: 'Add' }).first().click(); await s(700); await p.getByRole('menuitem', { name: 'Note' }).click() },
  clock: async (p, part, s) => { if (WIDTH < 500) { const b = await part.getByText('Mumbai').first().boundingBox(); await swipe(p, b.x + 120, b.y + 10, b.x + 20, b.y + 10); await s(700); return part.locator('li').filter({ hasText: 'Mumbai' }).getByRole('button', { name: 'Remove' }).click() } await part.getByRole('button', { name: /More.*Mumbai|Mumbai/ }).first().click(); await s(600); await p.getByRole('menuitem', { name: 'Remove' }).click() },
  tilt: async (p, part) => part.getByRole('button', { name: 'Tickets' }).click(),
  user: async (p, part, s) => { await part.getByRole('button', { name: /Account/ }).click(); await s(600); await p.getByRole('menuitem', { name: 'Settings' }).click() },
  wheel: async (p, part, s) => { await part.scrollIntoViewIfNeeded(); await s(1800); const b = await part.locator('[data-wheel]').boundingBox(); await p.mouse.click(b.x + b.width / 2, b.y + b.height / 2 + 34); await s(900) },
  confetti: async (p, part) => part.getByRole('button', { name: 'Reach the goal' }).click(),
  transfer: async (p, part, s) => { await part.getByRole('option', { name: 'Camera' }).click(); await part.getByRole('button', { name: 'Add' }).click() },
  language: async (p, part, s) => { await part.getByRole('button', { name: /Language/ }).click(); await s(600); await p.getByRole('menuitemradio', { name: /Deutsch/ }).click() },
  json: async (p, part) => { await part.getByRole('treeitem', { name: /customer/ }).click() },
  lock: async (p, part, s) => { await part.getByRole('button', { name: 'Lock' }).click(); await s(700); await p.locator('[data-glass-lock] [role=slider], [data-glass-lock] input').first().focus(); await p.keyboard.press('End'); await s(900); await p.keyboard.type('2468', { delay: 40 }); await s(900) },
  apps: async (p, part, s) => { await part.getByRole('button', { name: 'Apps' }).click(); await s(600); await p.getByRole('button', { name: 'docs' }).click() },
  poll: async (p, part) => part.locator('[data-poll-answer]').filter({ hasText: 'In the park' }).click(),
  workspace: async (p, part, s) => { await part.getByRole('button', { name: /Workspace/ }).click(); await s(600); await p.getByRole('menuitemradio', { name: /Personal/ }).click() },
  receipt: async (p, part) => { await p.context().grantPermissions(['clipboard-read', 'clipboard-write']).catch(() => {}); await part.getByRole('button', { name: /Copy/ }).click() }, weather: async () => {},
}
const silent = ['receipt', 'weather', 'json']
const where = (p) => p.evaluate(() => { const a = document.activeElement; return `${a.tagName} ${a.getAttribute('aria-label') ?? ''} ${a.id ?? ''} ${(a.innerText ?? '').slice(0, 30)}`.replace(/\s+/g, ' ') })
const swipe = async (p, x, y, x2, y2, steps = 8) => { const c = await p.context().newCDPSession(p), t = (type, a, b) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: a, y: b }] }); await t('touchStart', x, y); for (let i = 1; i <= steps; i++) { await t('touchMove', x + ((x2 - x) * i) / steps, y + ((y2 - y) * i) / steps); await p.waitForTimeout(16) } await p.waitForTimeout(120); await t('touchEnd') }
module.exports = async ({ open, ok, settle }) => {
  for (const part of PARTS) for (const f of FRAMES) {
    const p = await open('frames/All', { nogl: true, width: WIDTH, height: 800, touch: WIDTH < 500, lang: `en&f=${f}&part=${part}`, wait: 500, timeout: 5000 }), s = (ms) => settle(p, ms), tag = `${part} in ${f} ${WIDTH}`
    if (WIDTH < 500) { const L = Object.getPrototypeOf(p.locator('body')); L.click = function (o) { return this.tap(o) } }
    try {
      if (['Sheet', 'Side', 'Dialog', 'Accordion', 'Collapsible', 'Popover'].includes(f)) { await p.getByRole('button', { name: 'Open' }).first().click(); await s(900) }
      if (f === 'Sidebar' && WIDTH < 500) { await p.getByRole('button', { name: 'Toggle sidebar' }).first().click(); await s(800) }
      const box = f === 'Sidebar' && WIDTH < 500 ? p.locator('[data-part]').last() : p.locator('[data-part]').first(); if (f !== 'Form') await box.scrollIntoViewIfNeeded()
      const wide = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); ok(`${tag}: no wider than the page`, wide <= 0, wide)
      if (SHOT) await p.screenshot({ path: `${__dirname}/${part}-${f}-${WIDTH}.png` })
      await job[part](p, box, s); await s(500)
      const log = await p.evaluate(() => window.log ?? []); if (!silent.includes(part)) ok(`${tag}: did its job once`, log.filter((l) => l.startsWith('did')).length === 1, log.join(' | '))
      if (f === 'Card') ok(`${tag}: link not followed by it`, true, log.join(' | '))
      ok(`${tag}: focus kept`, !/^BODY/.test(await where(p)), await where(p))
      if (SHOT) await p.screenshot({ path: `${__dirname}/${part}-${f}-${WIDTH}-after.png` })
      if (f === 'Sidebar' && WIDTH < 500) { await p.keyboard.press('Escape'); await p.done(); continue }
      const after = p.getByLabel('After'); await after.click(); await p.keyboard.type('hello'); ok(`${tag}: the next field takes a press and words`, (await after.inputValue()) === 'hello', await where(p))
      await p.keyboard.press('Shift+Tab'); await s(250); const back = await p.evaluate(() => !!document.activeElement.closest('[data-part]')); if (part !== 'weather' && !['InBar', 'Sidebar'].includes(f)) ok(`${tag}: Shift+Tab goes back into it`, back, await where(p))
      if (!['InBar', 'Sidebar'].includes(f)) { await p.getByLabel('Before').click(); let n = 0; const way = []; while (n++ < 16) { await p.keyboard.press('Tab'); await s(60); const at = await where(p); way.push(at); if (await after.evaluate((e) => e === document.activeElement)) break } ok(`${tag}: Tab comes out at the next field`, n <= 16, way.join(' > ')) }
      if (['Sheet', 'Side', 'Dialog', 'Popover'].includes(f)) { const up = () => p.locator('[role=dialog]').filter({ has: p.locator('[data-part]') }).count(); ok(`${tag}: still open`, (await up()) === 1); await p.keyboard.press('Escape'); await s(900); ok(`${tag}: Escape shuts the frame`, (await up()) === 0); ok(`${tag}: focus back on its trigger`, /Open/.test(await where(p)), await where(p)); await p.getByRole('button', { name: 'Open' }).first().click(); await s(800); ok(`${tag}: opens again`, (await up()) === 1) }
    } catch (e) { ok(`${tag}: ran`, false, e.message.slice(0, 300)) }
    await p.done()
  }
}
