const O = '/home/user/liquid-glass/.work/out/hunt/r29-1/'
const FR = (process.env.FR || 'nav,head,sheet,side,dialog,popover,accordion,collapsible,carousel,resizable,scroll,sidebar,table,cardlink,form').split(',')
const parts = (process.env.ONLY || '').split(',').filter(Boolean), W = +(process.env.W || 1000), TOUCH = !!process.env.TOUCH
const foc = (p) => p.evaluate(() => { const a = document.activeElement; const pt = a.closest('[data-part]') ? 'in' : a.dataset.b || (a === document.body ? 'BODY' : 'out'); return `${pt}:${a.tagName}${a.getAttribute('role') ? '/' + a.getAttribute('role') : ''} ${(a.getAttribute('aria-label') || a.innerText || a.value || '').slice(0, 24).replace(/\n/g, ' ')}` })
const JOBS = {
  'flip-card': async (p, c, s) => { await c(p.locator('[data-flip-card]').getByText('Porto')); await s(700); await c(p.getByRole('button', { name: 'Book it' })); await s(100); await c(p.getByRole('button', { name: 'Turn over' })); await s(500) },
  'bento-grid': async (p, c, s) => { await c(p.getByRole('button', { name: 'Open', exact: true })); await s(100) },
  'onboarding-checklist': async (p, c, s) => { await c(p.getByRole('button', { name: 'Invite' })); await s(100); await c(p.getByRole('checkbox', { name: 'Bring your friends' })); await s(500); await c(p.getByRole('button', { name: 'New trip' })); await c(p.getByRole('button', { name: /Get started/ })); await s(400) },
  'scatter-plot': async (p, c, s) => { const r = p.getByRole('slider', { name: 'Houses' }); await r.scrollIntoViewIfNeeded(); const b = await r.boundingBox(); if (TOUCH) await p.touchscreen.tap(b.x + b.width * 0.8, b.y + b.height * 0.4); else await p.mouse.move(b.x + b.width * 0.8, b.y + b.height * 0.4, { steps: 4 }); await s(500) },
  joystick: async (p, c, s) => { const r = p.getByRole('slider').first(); await r.scrollIntoViewIfNeeded(); await s(200); const b = await r.boundingBox(), x = b.x + b.width / 2, y = b.y + b.height / 2; await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + 60, y + 50, { steps: 6 }); await s(200); const b2 = await r.boundingBox(); if (Math.abs(b2.x - b.x) + Math.abs(b2.y - b.y) > 1) console.log('   !! moved', b, b2); await p.mouse.up(); await s(200) },
  'country-picker': async (p, c, s) => { await c(p.getByRole('combobox', { name: 'Country' })); await s(300); await p.keyboard.type('fran'); await s(300); await c(p.getByRole('option', { name: 'France' })); await s(300) },
  'story-viewer': async (p, c, s) => { await c(p.getByRole('button', { name: /Ana/ })); await s(700); const v = p.locator('[data-glass-story-viewer]'); await p.keyboard.press('ArrowRight'); await s(300); await p.keyboard.press('PageDown'); await s(500); if (process.env.PIC) await p.screenshot({ path: O + `s-${p.frame_}.png` }); await p.keyboard.press('Escape'); await s(500); console.log('     viewer gone', !(await v.count()), await foc(p)) },
  'flow-diagram': async (p, c, s) => { const r = p.getByRole('slider', { name: 'An order' }); await r.scrollIntoViewIfNeeded(); const t = p.locator('[data-part]').getByText('Pack').first(); if (TOUCH) await t.tap({ force: true }); else { const b = await t.boundingBox(); await p.mouse.move(b.x + 5, b.y + 5, { steps: 4 }) } await s(500) },
  'cookie-consent': async (p, c, s) => { await c(p.locator('[data-main]')); await s(500); console.log('     card seen', await p.locator('[data-glass-cookies]').evaluate((e) => { const b = e.getBoundingClientRect(), t = document.elementFromPoint(b.x + b.width / 2, b.y + 30); return e.contains(t) }).catch(() => 'none')); const a = p.getByRole('button', { name: 'Accept all' }); await a.click({ timeout: 1500 }); await s(300) },
  'booking-slots': async (p, c, s) => { await c(p.getByRole('gridcell', { name: /October 19/ }).locator('button').or(p.getByRole('gridcell', { name: /October 19/ })).first()); await s(300); await c(p.getByRole('option', { name: '10:00 AM' })); await s(300) },
  'share-sheet': async (p, c, s) => { await c(p.getByRole('button', { name: 'Share' })); await s(700); await c(p.getByRole('button', { name: 'Ana Beridze' })); await s(700); console.log('     back', await foc(p)); await c(p.getByRole('button', { name: 'Share' })); await s(700); await p.keyboard.press('Escape'); await s(600); console.log('     esc', await foc(p)) },
  'virtual-list': async (p, c, s) => { const l = p.getByRole('list', { name: 'Orders' }); await c(l.getByText('Order 3', { exact: true })); await s(100); if (!TOUCH) { const b = await l.getByText('Order 3', { exact: true }).boundingBox(); await p.mouse.move(b.x, b.y); await p.mouse.wheel(0, 200); await s(200) } },
  'tree-table': async (p, c, s) => { await c(p.getByRole('rowheader', { name: /Trains/ }).getByText('Trains')); await s(300); await c(p.getByRole('checkbox', { name: /Night train/ })); await s(200); await c(p.getByRole('rowheader', { name: /Food/ }).getByText('Food')); await s(400) },
  ticket: async (p, c, s) => { await c(p.getByRole('button', { name: 'Add to wallet' })); await s(100) },
  'follow-button': async (p, c, s) => { await c(p.getByRole('button', { name: 'Follow Ana' })); await s(400) },
}
module.exports = async ({ open, ok, settle }) => {
  for (const part of parts) for (const frame of FR) {
    const at = `${part} in ${frame}`; let p
    try {
      p = await open(`job/All&part=${part}&frame=${frame}${process.env.Q ?? ''}`, { nogl: true, width: W, height: +(process.env.H || 800), wait: 400, touch: TOUCH, timeout: 3000, reduced: false }); p.frame_ = `${part}-${frame}`
      const c = async (l) => { TOUCH ? await l.first().tap() : await l.first().click() }, s = (ms) => settle(p, ms)
      if (part === 'cookie-consent') { await p.getByRole('button', { name: 'Accept all' }).click(); await s(300) }
      const trig = p.getByRole('button', { name: 'Open frame' }); if (await trig.count()) { await c(trig); await s(800) }
      const y0 = await p.evaluate(() => scrollY)
      await JOBS[part](p, c, s)
      const f1 = await foc(p), log = await p.evaluate(() => log.splice(0).join(' ; '))
      if (process.env.PIC) await p.screenshot({ path: O + `j-${part}-${frame}.png` })
      const aft = p.locator('[data-b=after]'); await c(aft).catch((e) => ok(`${at}: after can be pressed`, false, e.message.slice(0, 200))); await s(150)
      const l2 = await p.evaluate(() => log.splice(0).join(' ; ')); ok(`${at}: after hears one press`, /(^|; )after/.test(l2), l2); if (!/BODY/.test(f1) || true) console.log('  ', at, '| focus', f1, '| log', log.slice(0, 330), '| y', y0, await p.evaluate(() => scrollY))
      if (/sheet|side|dialog|popover/.test(frame) && frame !== 'sidebar') { await p.keyboard.press('Escape'); await s(600); const gone = !(await aft.isVisible().catch(() => false)); ok(`${at}: Escape closes the frame`, gone, await foc(p)) }
    } catch (e) { ok(`${at}: ran`, false, e.message.slice(0, 400)) }
    await p?.done()
  }
}
