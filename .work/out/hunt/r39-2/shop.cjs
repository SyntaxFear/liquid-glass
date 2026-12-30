const L = require('./lib.cjs')
module.exports = async ({ open, ok, settle }) => {
  for (const m of (process.env.M ?? 'mouse').split(',')) {
    const touch = m.startsWith('touch'), theme = m.endsWith('dark') ? 'dark' : 'light', nogl = !process.env.GL
    const o = { nogl, theme, touch, width: touch ? 390 : 1280, height: touch ? 844 : 900, wait: 1800 }
    const p = await open('shop/Shop', o); const T = (l) => (touch ? l.tap() : l.click()), B = (n) => p.getByRole('button', { name: n })
    const txt = (s) => p.locator(s).innerText()
    if (process.env.PIC) await L.shot(p, `shop-${m}-0`)
    await T(B('Choose')); await settle(p, 900); await T(p.getByRole('switch', { name: /Statistics/ })); await settle(p, 400); await T(B('Save choice')); await settle(p, 1200)
    ok('choice kept', (await txt('[data-choice]')).includes('"statistics":true,"maps":false'), await txt('[data-choice]'))
    ok('card gone', !(await B('Accept all').count()))
    const card = (n) => p.locator('li', { hasText: n })
    await T(card('Enamel mug').getByRole('button', { name: /add/i })); await settle(p, 200); const during = await card('Enamel mug').innerText(); await settle(p, 1500)
    const pan = card('Iron pan').getByRole('button', { name: /add/i }); await T(pan); await settle(p, 1500)
    ok('basket 2', /2 · /.test(await txt('[data-basket]')), await txt('[data-basket]')); ok('pan sold out', /sold out/i.test(await card('Iron pan').innerText()), await card('Iron pan').innerText()); console.log('during', during.replace(/\n/g, ' '))
    await T(p.getByRole('button', { name: 'Keep Storm lamp' })); await settle(p, 500)
    await T(p.getByRole('tab', { name: 'Camp' }).or(p.getByRole('radio', { name: 'Camp' })).first()); await settle(p, 900); ok('camp 2', (await p.locator('li h3').allInnerTexts()).join() === 'Storm lamp,Climbing rope', (await p.locator('li h3').allInnerTexts()).join())
    await T(p.getByRole('tab', { name: 'Kept' }).or(p.getByRole('radio', { name: 'Kept' })).first()); await settle(p, 900); await T(p.getByRole('button', { name: 'Keep Storm lamp' })); await settle(p, 700); ok('kept none', await p.locator('[data-none]').count() === 1)
    await T(p.getByRole('tab', { name: 'All' }).or(p.getByRole('radio', { name: 'All' })).first()); await settle(p, 900)
    if (process.env.PIC) await L.shot(p, `shop-${m}-1`)
    await T(B('Empty it')); await settle(p, 900); ok('pan back', !/sold out/i.test(await card('Iron pan').innerText())); ok('0', /0 · /.test(await txt('[data-basket]')), await txt('[data-basket]'))
    // tips
    await T(B(/next/i)); await settle(p, 900); await T(B(/next/i)); await settle(p, 900); await T(B(/previous/i)); await settle(p, 900); ok('tip 2', /Tip 2/.test(await txt('[data-tip]')), await txt('[data-tip]'))
    const top = await p.locator('article', { hasText: 'Eat before' }).boundingBox(); if (!touch) { await p.locator('[data-tip]').scrollIntoViewIfNeeded(); const b = await p.locator('article', { hasText: 'Eat before' }).boundingBox(); await p.mouse.move(b.x + 100, b.y + 40); await p.mouse.down(); for (let i = 1; i <= 8; i++) { await p.mouse.move(b.x + 100 + i * 25, b.y + 40); await settle(p, 16) } await p.mouse.up(); await settle(p, 1200); ok('tip 3 by flick', /Tip 3/.test(await txt('[data-tip]')), await txt('[data-tip]')); ok('says 3 of 4', /3 of 4/.test(await L.snap(p))) }
    const tip = +(await txt('[data-tip]')).match(/\d/)[0] - 1
    // scan
    await T(B(/start|scan a code/i).first()); await settle(p, 1200); if (process.env.PIC) await L.shot(p, `shop-${m}-2`)
    await T(B(/^stop/i).first()); await settle(p, 900); await T(B(/start|scan a code/i).first()); await settle(p, 900); await p.evaluate(() => window.hold(true)); await settle(p, 2600)
    ok('read', (await txt('[data-read]')) === 'Read: rope'); ok('one', /1 · /.test(await txt('[data-basket]')), await txt('[data-basket]'))
    await p.evaluate(() => { window.hold(false) }); const box = p.getByRole('textbox'); if (await box.count()) { await box.fill('mug'); await box.press('Enter'); await settle(p, 1500); ok('typed', (await txt('[data-read]')) === 'Read: mug' && /2 · /.test(await txt('[data-basket]')), await txt('[data-basket]')) } else console.log('no textbox', await p.getByRole('button').allInnerTexts())
    await T(B('Cookies')); await settle(p, 1200); if (process.env.PIC) await L.shot(p, `shop-${m}-3`, false); const sw = p.getByRole('switch', { name: /Statistics/ }); ok('asked again shows last answer', !(await sw.count()) || (await sw.getAttribute('aria-checked')) === 'true' || await sw.isChecked()); await T(B('Accept all')); await settle(p, 1200)
    await T(B('Ground')); await settle(p, 1500); ok('not wider', (await L.wide(p)) <= 0, await L.wide(p))
    await p.evaluate(() => scrollTo(0, 0)); await p.mouse.move(2, 2); await settle(p, 2500)
    if (process.env.PIC) await L.shot(p, `shop-${m}-live`); if (!nogl) await L.rest(p, ok, 'shop'); const a = await L.boxes(p); const st = JSON.stringify({ basket: ['rope', 'mug'], read: 'mug', tip, ground: 'b' })
    const f = await open('shop/Shop&s=' + encodeURIComponent(st), o); await f.evaluate(() => localStorage.length); await f.waitForTimeout(1500); const cc = f.getByRole('button', { name: 'Accept all' }); if (await cc.count()) await (touch ? cc.tap() : cc.click()); await f.mouse.move(2, 2); await f.waitForTimeout(2500); if (process.env.PIC) await L.shot(f, `shop-${m}-fresh`)
    const d = L.diff(a, await L.boxes(f)); console.log('DIFF', JSON.stringify(d, null, 1)); await f.done(); await p.done()
  }
}
