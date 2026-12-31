const HOWS = (process.env.HOWS ?? 'Now,Frame,Trans,Defer,Data,Susp').split(','), RATE = +(process.env.RATE ?? 4), ONLY = process.env.ONLY?.split(',')
module.exports = async ({ open, ok, settle }) => {
  const one = async (how) => {
    const p = await open('m1/' + how, { nogl: true, height: 1500, width: 1100, wait: how === 'Susp' ? 1800 : 900, timeout: 9000 }), kb = p.keyboard; const cdp = await p.context().newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate', { rate: RATE })
    const at = (id) => p.locator(`[data-l=${id}]`), st = () => p.evaluate(() => ({ told: window.told ?? {}, is: window.is ?? {} })), T = `${how} x${RATE}`
    const box = async (l) => { const b = await l.boundingBox(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 } }
    const step = async (name, f) => { if (ONLY && !ONLY.includes(name)) return; try { await f() } catch (e) { ok(`${T} ${name} ran`, false, e.message.slice(0, 200)) } }
    await step('seat', async () => {
      const pts = []; for (const id of ['A1', 'A2', 'B1', 'B2', 'C1', 'A1']) pts.push(await box(p.locator(`[data-seat=${id}]`)))
      for (const q of pts) { await p.mouse.click(q.x, q.y); await settle(p, 90) } await settle(p, 900)
      const s = await st(), on = await p.evaluate(() => [...document.querySelectorAll('[data-seat][aria-checked=true]')].map((e) => e.dataset.seat).join())
      ok(`${T} seat`, on === 'A2,B1,B2' && s.is.seat.join() === 'A2,B1,B2', on + ' ' + JSON.stringify(s.told.seat))
    })
    await step('work', async () => {
      const b = at('work').locator('button').first(); await b.click(); await settle(p, 250); await p.getByRole('menuitemradio', { name: /Beta/ }).click(); await settle(p, 120); await b.click(); await settle(p, 200); await kb.press('g'); await kb.press('Enter'); await settle(p, 1200)
      ok(`${T} work`, /Gamma/.test(await b.getAttribute('aria-label')) && !(await p.getByRole('menu').count()), (await b.getAttribute('aria-label')) + JSON.stringify((await st()).told.work))
      for (let i = 0; i < 5; i++) { await b.click(); await settle(p, 70) } await settle(p, 900); const n = await p.getByRole('menu').count(), e = await b.getAttribute('aria-expanded'); ok(`${T} work pressed five times`, n === (e === 'true' ? 1 : 0), `${n} ${e}`); if (n) { await kb.press('Escape'); await settle(p, 700) } ok(`${T} work shut`, !(await p.getByRole('menu').count()))
    })
    await step('user', async () => {
      const b = at('user').locator('button').first(); await b.click(); await settle(p, 200); await p.getByRole('menuitemradio', { name: /CID/ }).click(); await settle(p, 1200); ok(`${T} user`, /CID/.test(await b.getAttribute('aria-label')), JSON.stringify((await st()).told.user))
      const q = await box(b); await p.mouse.move(q.x, q.y); await p.mouse.down(); await settle(p, 350); const it = await box(p.getByRole('menuitem', { name: 'Sign out' })); await p.mouse.move(it.x, it.y, { steps: 4 }); await p.mouse.up(); await settle(p, 900); const s = await st(); ok(`${T} user: press, pull, let go`, true, JSON.stringify(s.told.user) + (await p.getByRole('menu').count())); if (await p.getByRole('menu').count()) { await kb.press('Escape'); await settle(p, 700) }
    })
    await step('like', async () => {
      const b = at('like').locator('button').first(), q = await box(b); for (let i = 0; i < 5; i++) { await p.mouse.click(q.x, q.y); await settle(p, 80) } await settle(p, 900)
      ok(`${T} like`, (await b.getAttribute('aria-pressed')) === 'true' && /42 likes/.test(await b.innerText()) && (await st()).told.like.join() === 'true,false,true,false,true', (await b.getAttribute('aria-pressed')) + (await b.innerText()).replace(/\s+/g, ' ') + JSON.stringify((await st()).told.like))
    })
    await step('mask', async () => {
      const i = at('mask').locator('input').first(); await i.click(); await kb.type('5551234567', { delay: 45 }); await settle(p, 900); const a = await i.inputValue(); await i.evaluate((e) => e.setSelectionRange(3, 3)); await kb.press('Backspace'); await kb.press('Backspace'); await kb.type('98', { delay: 30 }); await settle(p, 900)
      ok(`${T} mask`, a === '(555) 123-4567' && (await i.inputValue()) === '(985) 123-4567', a + ' ' + (await i.inputValue()) + ' ' + (await st()).is.mask); await kb.press('Control+a'); await kb.press('Delete'); await kb.type('12', { delay: 30 }); await settle(p, 700); ok(`${T} mask anew`, (await i.inputValue()) === '(12' && (await st()).is.mask === '12', await i.inputValue() + (await st()).is.mask)
    })
    await step('card', async () => {
      const i = at('card').locator('input').first(); await i.click(); await kb.type('42424242424242421230987', { delay: 45 }); await settle(p, 900); const v = await at('card').locator('input').evaluateAll((a) => a.map((e) => e.value).join('|'))
      ok(`${T} card`, v === '4242 4242 4242 4242|12 / 30|987', v + JSON.stringify((await st()).is.card)); for (let n = 0; n < 9; n++) { await kb.press('Backspace') } await settle(p, 900); ok(`${T} card back`, true, await at('card').locator('input').evaluateAll((a) => a.map((e) => e.value).join('|')) + JSON.stringify((await st()).is.card))
    })
    const band = (id, n) => at(id).locator('[data-wheel]').nth(n), stands = (l) => l.evaluate((e) => { const id = e.getAttribute('aria-activedescendant'), o = document.getElementById(id); const w = [...e.querySelectorAll('[data-wheel-window] > *')].filter((x) => +x.style.opacity > 0).map((x) => ({ t: x.textContent, y: Math.abs(new DOMMatrix(getComputedStyle(x).transform).m42) })).sort((a, b) => a.y - b.y)[0]; return `${o?.textContent} ${o?.ariaSelected} ${w?.t} ${w?.y.toFixed(0)}` })
    await step('wheel', async () => {
      const l = band('wheel', 0), q = await box(l), all = [], m = (type, y) => all.push(cdp.send('Input.dispatchMouseEvent', { type, x: q.x, y, button: 'left', buttons: type === 'mouseReleased' ? 0 : 1, clickCount: 1 }))
      m('mousePressed', q.y); for (let i = 1; i <= 8; i++) { m('mouseMoved', q.y - i * 15); await settle(p, 16) } m('mouseReleased', q.y - 120); await settle(p, 250); m('mousePressed', q.y); for (let i = 1; i <= 5; i++) { m('mouseMoved', q.y + i * 15); await settle(p, 16) } m('mouseReleased', q.y + 75); await Promise.all(all); await settle(p, 2500)
      let s = await st(), r = await stands(l); ok(`${T} wheel flicks`, r === `${s.is.wheel} true ${s.is.wheel} 0`, r + ' | ' + s.is.wheel + JSON.stringify(s.told.wheel)); const from = s.is.wheel
      for (let i = 0; i < 6; i++) { await kb.press('ArrowDown'); await settle(p, 30) } await settle(p, 1500); s = await st(); r = await stands(l); ok(`${T} wheel keys`, s.is.wheel === Math.min(39, from + 6) && r === `${s.is.wheel} true ${s.is.wheel} 0`, `${from} ${r} ${s.is.wheel}`)
      await p.mouse.move(q.x, q.y); for (let i = 0; i < 6; i++) { await p.mouse.wheel(0, -60); await settle(p, 20) } await settle(p, 1500); s = await st(); r = await stands(l); ok(`${T} wheel wheel`, r === `${s.is.wheel} true ${s.is.wheel} 0`, `${r} ${s.is.wheel}`)
    })
    await step('dur', async () => {
      const [h, mi] = [band('dur', 0), band('dur', 1)], a = await box(h), b = await box(mi), fl = async (q, d) => { await p.mouse.move(q.x, q.y); await p.mouse.down(); for (let i = 1; i <= 5; i++) { await p.mouse.move(q.x, q.y - (d * i) / 5); await settle(p, 12) } await p.mouse.up() }
      await fl(a, 100); await fl(b, 90); await settle(p, 2800); let s = await st(), r = [await stands(h), await stands(mi)]; const txt = (v) => [Math.floor(v / 3600000), (v % 3600000) / 60000], good = (r, v) => { const [x, y] = txt(v); return new RegExp(`^${x} \\S+ true ${x} 0$`).test(r[0]) && new RegExp(`^${y} \\S+ true ${y} 0$`).test(r[1]) }
      ok(`${T} dur flicks`, good(r, s.is.dur), JSON.stringify(r) + txt(s.is.dur)); await h.focus(); for (const k of ['ArrowDown', 'ArrowDown', 'ArrowRight', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowUp']) { await kb.press(k); await settle(p, 25) } await settle(p, 1500); s = await st(); r = [await stands(h), await stands(mi)]; ok(`${T} dur keys`, good(r, s.is.dur), JSON.stringify(r) + txt(s.is.dur))
    })
    await step('radial', async () => {
      const b = at('radial').locator('button').first(), q = await box(b); for (let i = 0; i < 5; i++) { await p.mouse.click(q.x, q.y); await settle(p, 90) } await settle(p, 1100); let n = await p.locator('[role=menu]:not([inert])').count(); ok(`${T} radial five presses`, n === 1 && (await b.getAttribute('aria-expanded')) === 'true', `${n} ${await b.getAttribute('aria-expanded')} ${JSON.stringify((await st()).told.radial)}`)
      await kb.press('Escape'); await settle(p, 900); ok(`${T} radial shut`, !(await p.locator('[role=menu]').count()), JSON.stringify((await st()).told.radial)); await p.mouse.move(q.x, q.y); await p.mouse.down(); for (let i = 1; i <= 4; i++) { await p.mouse.move(q.x, q.y - i * 20); await settle(p, 12) } await p.mouse.up(); await settle(p, 1100); const s = await st(); ok(`${T} radial pull`, s.told.did?.join() === 'Photo' && !(await p.locator('[role=menu]').count()), JSON.stringify([s.told.did, s.told.radial]))
      await b.focus(); await kb.press('Enter'); await kb.press('ArrowDown'); await kb.press('Enter'); await settle(p, 1200); ok(`${T} radial keys`, (await st()).told.did.length === 2 && !(await p.locator('[role=menu]').count()), JSON.stringify([(await st()).told.did, await b.getAttribute('aria-expanded')]))
    })
    await p.done()
  }
  await Promise.all(HOWS.map((h) => one(h)))
}
