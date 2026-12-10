module.exports = async ({ open, wait }) => {
  const only = process.env.ONLY && new RegExp(process.env.ONLY)
  const run = async (t, d, o, f) => { if (only && !only.test(t)) return; const h = await open(d, o); console.log('##', t); h.step = async (n, f, ms = 600) => { try { await f() } catch (e) { console.log('   !', n, e.message.slice(0, 160).replace(/\n/g, ' ')) } await wait(ms); console.log('  ', n, '| log', JSON.stringify(await h.log()), '| open', JSON.stringify(await h.menus()), '| focus', await h.focus(), h.errs.length ? '| ERR ' + h.errs.splice(0).join(' ; ').slice(0, 300) : '') }; await f(h).catch((e) => console.log('  !!', e.message.slice(0, 200))); await h.close() }
  const Y = (h) => h.p.evaluate(() => scrollY)
  const click = async (h, l, ms = 40) => { const q = await h.mid(l); await h.p.mouse.move(q.x, q.y); await h.p.mouse.down(); await wait(ms); await h.p.mouse.up() }
  await run('switch scroll', 'settings', { touch: true }, async (h) => {
    await h.flick(h.p.getByText('Setting 12'), 0, -100); await wait(900); await h.log()
    for (const [n, dx, dy, st, dt] of [['straight up 200', 0, -200, 10, 14], ['up 200, 12 px aside', 12, -200, 10, 14], ['up 200, 30 aside', -30, -200, 10, 14], ['slow 120', 3, -120, 20, 25], ['short 30', 0, -30, 5, 14], ['flick 60 fast', 0, -60, 4, 10]]) {
      const i = await h.p.evaluate(() => [...document.querySelectorAll('[role=switch]')].findIndex((e) => e.getBoundingClientRect().top > 420)); const y = await Y(h)
      await h.step('on the switch: ' + n, () => h.flick(h.p.locator('[role=switch]').nth(i), dx, dy, st, dt), 900); console.log('      scrolled', Math.round(await Y(h) - y))
    }
    const i = await h.p.evaluate(() => [...document.querySelectorAll('[role=switch]')].findIndex((e) => e.getBoundingClientRect().top > 300)); const l = h.p.locator('[role=switch]').nth(i)
    await h.step('tap', () => h.tap(l)); await h.step('drag right', () => h.flick(l, 30, 0)); await h.step('drag left', () => h.flick(l, -30, 2)); await h.step('hold 900', () => h.hold(l, 900))
  })
  await run('reaction scroll', 'reactions', { touch: true }, async (h) => { const y = await Y(h); await h.step('up 200', () => h.flick(h.p.locator('[data-stage] button').nth(2), 0, -200), 900); console.log('      scrolled', await Y(h) - y); await h.step('up 200 aside 60', () => h.flick(h.p.locator('[data-stage] button').nth(1), 60, -200), 900); console.log('      scrolled', await Y(h) - y); await h.p.evaluate(() => scrollTo(0, 0)); await wait(500); await h.step('slide', () => h.flick(h.p.locator('[data-stage] button').nth(1), 90, 0), 900); const f = h.p.locator('[data-stage] button').nth(1); await h.step('slide, 25 px off', () => h.flick(f, 90, 25), 900); await h.step('slide, 60 px off', () => h.flick(f, 90, -60), 900) })
  for (const [m, o] of [['mouse', {}], ['touch', { touch: true }]]) await run('stopLink ' + m, 'stopLink', o, async (h) => { const pr = (l) => m === 'touch' ? h.tap(l) : click(h, l); await h.step('more', () => pr(h.role('button', 'More'))); await h.step('edit', () => pr(h.role('menuitem', 'Edit'))) })
  await run('keys subs', 'subs', {}, async (h) => { await h.p.keyboard.press('Tab'); for (const k of ['Enter', 'ArrowDown', 'ArrowRight', 'ArrowDown', 'ArrowRight', 'ArrowDown', 'ArrowRight', 'End', 'Space', 'ArrowLeft', 'ArrowLeft', 'Escape', 'Escape', 'ArrowUp', 'Tab']) await h.step(k, () => h.p.keyboard.press(k), 350) })
  for (const n of ['Menu', 'Drop', 'Pop', 'Ask']) for (const [m, o] of [['mouse', {}], ['touch', { touch: true }]]) for (const gl of [false]) await run(`quick ${n} ${m}`, 'quick', { ...o, gl }, async (h) => {
    const pr = (l) => m === 'touch' ? h.tap(l) : click(h, l); const b = await h.mid(h.role('button', n)); const inside = { Menu: ['menuitem', 'Second'], Drop: ['menuitem', 'Second'], Pop: ['button', 'Inside'], Ask: ['button', 'Confirm'] }[n]
    for (const gap of [60, 150, 450]) { await h.step(`press twice, ${gap} between`, async () => { await pr(b); await wait(gap); await pr(b) }, 900); await h.p.keyboard.press('Escape'); await wait(700); await h.log() }
    for (const gap of [80, 200]) { await h.step(`open, then a row after ${gap}`, async () => { await pr(b); await wait(gap); await pr(h.role(...inside)) }, 900); await h.p.keyboard.press('Escape'); await wait(700); await h.log() }
    await h.step('open, Escape, at once open again', async () => { await pr(b); await wait(700); await h.p.keyboard.press('Escape'); await wait(60); await pr(b) }, 900)
    await h.p.keyboard.press('Escape'); await wait(700); await h.log()
    await h.step('hold 1200 on the trigger', async () => { if (m === 'touch') await h.hold(b, 1200); else await click(h, b, 1200) }, 900)
    await h.p.keyboard.press('Escape'); await wait(700); await h.log()
    if (m === 'mouse') await h.step('drag to a row and let go', async () => { await h.p.mouse.move(b.x, b.y); await h.p.mouse.down(); await wait(600); const q = await h.mid(h.role(...inside)); await h.p.mouse.move(q.x, q.y, { steps: 6 }); await h.p.mouse.up() }, 900)
    else await h.step('two fingers on the trigger', async () => { await h.T('touchStart', [{ ...b, id: 1 }]); await wait(30); await h.T('touchStart', [{ ...b, id: 1 }, { x: b.x + 10, y: b.y + 5, id: 2 }]); await wait(40); await h.T('touchEnd', [{ ...b, id: 1 }]); await h.T('touchEnd', []) }, 900)
  })
}
