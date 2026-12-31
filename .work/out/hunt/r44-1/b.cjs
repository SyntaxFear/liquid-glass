const { slow, theme, idle, until, log } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  if ((process.env.ONLY ?? '').includes('drag')) for (const mode of (process.env.M ?? 'now,frame,trans,ms').split(',')) {
    // a hand's pace: a move each 8 ms (a mouse of 125 Hz), 0.5 s from the first stop past the second and back past it to 20
    const p = await open('b/Grad', { nogl: true, width: 500 }), R = +(process.env.R ?? 4); await p.evaluate(([m, b]) => { window.mode = m; window.burn = b }, [mode, +(process.env.BURN ?? 15)]); await slow(p, R)
    const r = await p.locator('[role=slider]').first().locator('..').boundingBox(), cy = r.y + r.height / 2, X = (at) => r.x + 20 + at * (r.width - 40); let bad = []
    const send = (type, x, buttons = 1) => p.cdp.send('Input.dispatchMouseEvent', { type, x, y: cy, button: 'left', buttons, clickCount: 1 })
    for (let k = 0; k < 8; k++) {
      const n = 40, all = []; await p.mouse.move(X(0), cy); await send('mousePressed', X(0))
      for (let i = 1; i <= n; i++) { all.push(send('mouseMoved', X(0.8 * i / n))); await settle(p, 8) } await Promise.all(all); await send('mouseReleased', X(0.8), 0); await settle(p, 600)
      const v = await p.evaluate(() => window.v); if (!/#00ff00 50%, #ff0000 (7|8)[\d.]*%, #0000ff 100%/.test(v)) bad.push(v)
      await p.getByRole('group', { name: 'Presets' }).getByRole('button').first().click(); await settle(p, 450)
    }
    ok(`drag ${mode} x${R}: 8 drags take the colour that was held`, !bad.length, bad.join(' | '))
    await p.locator('[role=slider]').first().focus(); for (let i = 0; i < 25; i++) { await p.cdp.send('Input.dispatchKeyEvent', { type: 'rawKeyDown', key: 'ArrowRight', code: 'ArrowRight', windowsVirtualKeyCode: 39, autoRepeat: i > 0 }); await settle(p, 30) } await p.cdp.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'ArrowRight', code: 'ArrowRight', windowsVirtualKeyCode: 39 }); await settle(p, 600); ok(`keys ${mode}: 25 of them`, /#ff0000 25%/.test(await p.evaluate(() => window.v)), await p.evaluate(() => window.v)); await p.done()
  }
  const O = process.env.ONLY ?? '', M = (process.env.M ?? 'now,frame,trans,defer,ms').split(','), R = +(process.env.R ?? 4)
  const V = (p) => p.evaluate(() => window.v)
  if (O.includes('grad')) for (const mode of M) {
    const p = await open('b/Grad', { nogl: true, width: 500 }), t = `${mode} x${R}: `; await p.evaluate((m) => { window.mode = m }, mode); await slow(p, R)
    const bar = p.locator('[role=slider]').first().locator('..'), r = await bar.boundingBox(), cy = r.y + r.height / 2, X = (at) => r.x + 20 + at * (r.width - 40)
    const send = (type, x, buttons = 1) => p.cdp.send('Input.dispatchMouseEvent', { type, x, y: cy, button: 'left', buttons, clickCount: 1 })
    // the red one, quickly, past the green and past the blue
    for (const n of [4, 12, 30]) {
      await p.evaluate(() => { window.log = [] }); const from = await V(p)
      await p.mouse.move(X(0), cy); await send('mousePressed', X(0)); const all = []; for (let i = 1; i <= n; i++) { all.push(send('mouseMoved', X(0.8 * i / n))); await settle(p, 10) } await Promise.all(all); await send('mouseReleased', X(0.8), 0); await settle(p, 700)
      const now = await V(p); ok(`${t}${n} moves: red stands at 80, the others where they were`, /#00ff00 50%, #ff0000 (79|80|81|7\d\.\d+)%, #0000ff 100%/.test(now), `${from} → ${now}`)
      console.log((await log(p)).split('commit').length - 1, 'commits', await p.evaluate(() => document.activeElement.getAttribute('aria-label')))
      // and back by its preset
      await p.getByRole('group', { name: 'Presets' }).getByRole('button').first().click(); await settle(p, 500); ok(t + 'preset', (await V(p)) === 'linear-gradient(90deg, #ff0000 0%, #00ff00 50%, #0000ff 100%)', await V(p))
    }
    // keys, held
    await p.locator('[role=slider]').first().focus(); for (let i = 0; i < 25; i++) await p.cdp.send('Input.dispatchKeyEvent', { type: 'rawKeyDown', key: 'ArrowRight', code: 'ArrowRight', windowsVirtualKeyCode: 39 }).catch(() => {}); await p.cdp.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'ArrowRight', code: 'ArrowRight', windowsVirtualKeyCode: 39 }); await settle(p, 600); ok(t + '25 keys', /#ff0000 25%/.test(await V(p)), await V(p))
    await p.getByRole('button', { name: 'Add a color' }).click(); await p.getByRole('button', { name: 'Add a color' }).click(); await p.getByRole('button', { name: 'Remove this color' }).click(); await settle(p, 500); console.log(t, 'add add remove', await V(p))
    await p.getByRole('button', { name: /^Type/ }).click(); await p.getByRole('button', { name: /^Type/ }).click(); await settle(p, 500); ok(t + 'conic', /^conic/.test(await V(p)), await V(p))
    ok(t + 'still', (await idle(p)) < 3); await p.done()
  }
  if (O.includes('gbtn')) for (const mode of M) {
    const p = await open('b/GradButton', { nogl: process.env.GL !== '1', width: 420, touch: mode === 'trans' }), t = `gbtn ${mode} x${R}: `; await p.evaluate((m) => { window.mode = m }, mode); await slow(p, R)
    const b = p.locator('form button').first(), dlg = () => p.locator('[role=dialog]').count()
    for (let i = 0; i < 5; i++) { await b.click({ force: true }); await settle(p, 60) } await settle(p, 1500); const l = await log(p); console.log(t, await dlg(), l); ok(t + 'as told', (await dlg()) === (l.trim().endsWith('true]') ? 1 : 0))
    if (!(await dlg())) { await b.click(); await settle(p, 1200) }
    await theme(p, 'dark'); await p.getByRole('button', { name: 'Add a color' }).click(); await p.keyboard.press('Escape'); await settle(p, 1500); ok(t + 'shut', !(await dlg())); const v = await V(p); ok(t + 'added', v.split('%').length === 5, v)
    await p.getByText('Send').click(); ok(t + 'sent', (await log(p)).includes(v)); ok(t + 'still', (await idle(p)) < 3)
    await b.click(); await settle(p, 1200); await p.screenshot({ path: `${__dirname}/g-${mode}.png` }); await p.evaluate(() => window.mount(false)); await settle(p, 900); ok(t + 'gone', !(await dlg())); await p.done()
  }
  if (O.includes('icon')) for (const mode of M) {
    const p = await open('b/Icon', { nogl: process.env.GL !== '1', width: 420, height: 700, touch: mode === 'frame' }), t = `icon ${mode} x${R}: `; await p.evaluate((m) => { window.mode = m }, mode); await slow(p, R)
    const b = p.locator('form button').first(), dlg = () => p.locator('[role=dialog]').count()
    await b.click(); await settle(p, 250); await p.keyboard.type('hea', { delay: 60 }); await settle(p, 400); console.log(t, 'found', await p.locator('[role=dialog]').innerText().then((x) => x.replace(/\s+/g, ' ').slice(0, 80)), await p.evaluate(() => document.activeElement.tagName + document.activeElement.value))
    await p.keyboard.press('Enter'); await settle(p, 30); await p.locator('form button').nth(1).click({ force: true }); await settle(p, 900); const l = await log(p); console.log(t, l); ok(t + 'heart', (await V(p)) === 'heart' && !(await dlg()))
    await b.click(); await settle(p, 700); await p.getByRole('gridcell', { name: 'clock', exact: true }).first().click().catch(async () => { console.log(await p.locator('[role=dialog]').ariaSnapshot().then((x) => x.slice(0, 500))) }); await settle(p, 40); await b.click({ force: true }); await settle(p, 1200); console.log(t, 'chosen, opened again', await dlg(), await V(p), await log(p))
    if (!(await dlg())) { await b.click(); await settle(p, 900) }
    await p.evaluate(() => window.setIcons(window.ICONS.slice(60))); await settle(p, 300); await p.evaluate(() => window.setIcons([...window.ICONS])); await theme(p, 'dark'); await settle(p, 1400); await p.screenshot({ path: `${__dirname}/ic-${mode}.png` })
    await p.keyboard.press('Escape'); await settle(p, 1200); ok(t + 'still', (await idle(p)) < 3 && !(await dlg()), await dlg()); await p.done()
  }
  if (O.includes('icon')) { const p = await open('b/IconLater', { nogl: true, wait: 400 }); await p.locator('button').first().click(); await settle(p, 3200); ok('icons that come later', (await p.locator('[role=dialog]').innerText()).includes('One') || (await p.getByRole('gridcell').count()) > 20, await p.locator('[role=dialog]').innerText()); await p.done() }
  if (O.includes('theme')) for (const mode of M) {
    const p = await open('b/Theme', { nogl: process.env.GL !== '1', width: 420, touch: mode === 'frame' }), t = `theme ${mode} x${R}: `; await p.evaluate((m) => { window.mode = m }, mode); await slow(p, R)
    const tab = (n) => p.getByRole('tablist').getByRole('tab', { name: n }).or(p.getByRole('radio', { name: n })).first(), c = p.locator('main > button, main button[data-glass-host]').last()
    for (const n of ['Dark', 'System', 'Light', 'Dark', 'System']) { await p.getByText(n, { exact: true }).first().click({ force: true }); await settle(p, 70) } await settle(p, 1200)
    ok(t + 'the last one pressed', (await V(p)) === 'system', `${await V(p)} ${await log(p)}`)
    for (let i = 0; i < 5; i++) { await c.click({ force: true }); await settle(p, 90) } await settle(p, 1200); console.log(t, 'compact 5', await V(p), await log(p), await c.innerText())
    const h = await p.getByText('Light', { exact: true }).first().boundingBox(), d = await p.getByText('Dark', { exact: true }).first().boundingBox(); await p.mouse.move(h.x + 5, h.y + 5); await p.getByText('Light', { exact: true }).first().click(); await settle(p, 500); await p.mouse.down(); for (let i = 1; i <= 10; i++) { await p.mouse.move(h.x + 5 + (d.x - h.x + 10) * i / 10, h.y + 8); await settle(p, 12) } await p.mouse.up(); await settle(p, 1200); ok(t + 'dragged to dark', (await V(p)) === 'dark', `${await V(p)} ${await log(p)}`)
    ok(t + 'still', (await idle(p)) < 3); await p.screenshot({ path: `${__dirname}/th-${mode}.png`, clip: { x: 0, y: 0, width: 420, height: 160 } }); await p.done()
  }
  if (O.includes('theme')) { const p = await open('b/ThemeLazy', { nogl: true, wait: 1200 }); await slow(p, 4); await p.getByRole('tab', { name: 'Dark' }).or(p.getByRole('radio', { name: 'Dark' })).first().click(); await settle(p, 200); await p.locator('main button[data-glass-host]').last().click(); await settle(p, 300); console.log('own', await p.evaluate(() => [document.documentElement.dataset.theme, localStorage.theme])); await p.evaluate(() => window.mount(false)); await settle(p, 100); await p.evaluate(() => window.mount(true)); await settle(p, 600); console.log('own again', await p.locator('main main').ariaSnapshot()); await p.done() }
  if (O.includes('month')) for (const mode of M) {
    const p = await open('b/Month', { nogl: process.env.GL !== '1', width: 420, height: 700, touch: mode === 'frame' }), t = `month ${mode} x${R}: `; await p.evaluate((m) => { window.mode = m }, mode); await slow(p, R)
    const b = p.locator('form button').first(), dlg = () => p.locator('[role=dialog]').count()
    await b.click(); await settle(p, 120); for (let i = 0; i < 4; i++) { await p.getByRole('button', { name: 'Next' }).click(); await settle(p, 60) } await settle(p, 900); const s = await p.locator('[role=dialog] [role=status]').first().textContent(); ok(t + '2030', s === '2030', s)
    for (let i = 0; i < 3; i++) await p.getByRole('button', { name: 'Previous' }).click(); await p.getByRole('gridcell', { name: /Aug/ }).first().click(); await settle(p, 40); await p.locator('form > button, form button').last().click({ force: true }); await settle(p, 900); ok(t + 'August 2027', (await V(p)) === '2027-08' && !(await dlg()), `${await V(p)} ${await log(p)} ${await b.innerText()}`)
    await b.focus(); await p.keyboard.press('Enter'); await settle(p, 60); for (const k of ['ArrowRight', 'ArrowRight', 'Enter']) { await p.keyboard.press(k); await settle(p, 60) } await settle(p, 900); console.log(t, 'Enter, right, right, Enter at once', await V(p), await dlg(), await log(p)); if (await dlg()) await p.keyboard.press('Escape')
    await settle(p, 900); await b.click(); await settle(p, 1100); await p.locator('[role=dialog] button[aria-expanded]').click(); await settle(p, 80); await p.locator('[role=dialog] button[aria-expanded]').click(); await settle(p, 80); await p.locator('[role=dialog] button[aria-expanded]').click(); await theme(p, 'dark'); await settle(p, 1300); await p.screenshot({ path: `${__dirname}/mo-${mode}.png` }); await p.keyboard.press('Escape'); await settle(p, 200); await p.keyboard.press('Escape'); await settle(p, 1300); ok(t + 'still', !(await dlg()) && (await idle(p)) < 3); await p.done()
  }
  if (O.includes('rest')) { // at rest, after quick use on a slow machine
    for (const [scene, name] of [['GradButton', 'g'], ['Month', 'm']]) for (const th of ['light', 'dark']) { const p = await open('b/' + scene, { width: th === 'dark' ? 390 : 800, height: 640, theme: th }); await slow(p, 4); const b = p.locator('form button').first(); for (let i = 0; i < 3; i++) { await b.click({ force: true }); await settle(p, 90) } await p.mouse.move(2, 600); await settle(p, 800); await slow(p, 1); await idle(p); await settle(p, 1500); await p.screenshot({ path: `${__dirname}/rest-${name}-${th}.png` }); await p.done() }
  }
}
