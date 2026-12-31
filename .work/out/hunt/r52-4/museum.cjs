const { act } = require('./lib.cjs')
module.exports = async ({ open, ok, settle }) => {
  for (const S of (process.env.STEP || 'mouse').split(',')) {
    const touch = S === 'touch', keys = S === 'keys', gl = S === 'gl'
    const p = await open('museum/App', { nogl: !gl, touch, ...(touch ? { width: 390, height: 844 } : { width: 1280, height: 800 }) })
    let n = 0; const shot = () => p.screenshot({ path: `${__dirname}/M${S}${String.fromCharCode(97 + n++)}.png` })
    const b = (name, o = {}) => p.getByRole(o.role || 'button', { name, exact: o.exact ?? true })
    const hit = async (l) => { try { if (keys) { await l.focus({ timeout: 5000 }); await p.keyboard.press('Enter') } else if (touch) await l.tap({ timeout: 5000 }); else await l.click({ timeout: 5000 }) } catch (e) { console.log('  !! ' + e.message.slice(0, 700).replace(/\n/g, ' ')) } }
    const log = async (w, x) => console.log(w, '·', (await act(p)).replace(/\n+/g, ' '), '·', x ?? '')
    const text = async (l) => (await l.innerText().catch(() => '-')).replace(/\n+/g, '|').slice(0, 260)
    const st = () => p.evaluate(() => JSON.stringify(window.st))
    const tab = async (name) => { const l = p.getByRole('radio', { name }).or(p.getByRole('tab', { name })).first(); if (keys) { await l.focus(); await p.keyboard.press('Space'); await p.keyboard.press('Enter') } else await (touch ? l.tap() : l.click()); await settle(p, 900) }
    const list = () => text(p.locator('main').locator('section, div').filter({ has: p.getByRole('checkbox') }).first())
    const dlg = p.getByRole('dialog')
    await shot(); await settle(p, 900); await log('home', await list())
    await hit(b('Book')); await settle(p, 800); await hit(b('Book it')); await settle(p, 600); await log('early', await text(dlg)); await dlg.getByRole('textbox', { name: 'Name' }).fill('Nobody'); await hit(b('Book it')); await settle(p, 1300); await log('refused', await text(dlg)); await shot()
    await dlg.getByRole('textbox', { name: 'Name' }).fill('Mina Sato'); await hit(b('Book it')); await settle(p, 1900); await log('booked', await list()); await shot()
    await hit(b('Charge it')); await settle(p, 1400); await log('charged', await list()); await shot()
    await hit(b('Choose')); await settle(p, 1100); await log('rooms', await text(p.locator('[data-plan]'))); await shot()
    const hr = p.getByRole('listbox', { name: /h(ou)?r/i }); await hr.focus(); await p.keyboard.press('ArrowDown'); await settle(p, 900); await log('longer', await text(p.locator('[data-plan]'))); await shot()
    await hit(b(/The whale/)); await settle(p, 1100); await log('place', await st()); await hit(b('I have seen it')); await settle(p, 500); await log('seen'); await shot()
    await hr.focus(); await p.keyboard.press('Home'); await settle(p, 1000); await log('shorter: open place gone', await text(p.locator('[data-plan]')) + ' ' + await st()); await shot()
    await hr.focus(); await p.keyboard.press('End'); await settle(p, 1000); await log('longest', await text(p.locator('[data-plan]')))
    await hit(b(/Object 3/).first()); await settle(p, 900); await log('object to place', await st()); await shot()
    const ul = p.getByRole('list', { name: 'Objects' }); for (let i = 0; i < 5; i++) { await ul.evaluate((u) => { let e = u; while (e && !(e.scrollHeight > e.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(e).overflowY))) e = e.parentElement; e.scrollTop = 0 }); await settle(p, 300); await ul.evaluate((u) => { let e = u; while (e && !(e.scrollHeight > e.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(e).overflowY))) e = e.parentElement; e.scrollTop = e.scrollHeight }, i).catch(() => {}); await settle(p, 1100); if (i === 0) await shot() } await log('list end', (await ul.innerText()).split('\n').slice(-2).join('|')); await shot()
    await tab('Shop'); await shot(); await hit(b(/^Add to cart Whale/)); await settle(p, 300); await log('adding'); await settle(p, 1000); await log('added', await st()); await hit(b('large')); await settle(p, 900); await shot(); await hit(b(/^Add to cart Sea/)); await settle(p, 1300); await log('failed', await text(p.getByRole('article').nth(1))); await shot(); await hit(b('small')); await settle(p, 700); await log('small', await text(p.getByRole('article').nth(1))); await hit(b(/^(Add to cart|Not added) Sea/)); await settle(p, 1300); await log('second', await st())
    await hit(b(/^Cart/)); await settle(p, 900); await shot(); await hit(b(/^Apply For/)); await settle(p, 1300); await log('coupon', await text(p.locator('[data-sum]')) + await text(dlg)); await shot(); await hit(b('Take the coupon off')); await settle(p, 700); await log('off', await text(dlg)); await hit(b(/^Apply For/)); await settle(p, 1300); await log('on again', await text(p.locator('[data-sum]'))); await p.keyboard.press('Escape'); await settle(p, 800); await log('shut')
    await hit(b('Switch to dark')); await settle(p, 500); await tab('Tickets'); await shot(); await hit(b('Cancel it')); await settle(p, 700); await log('cancelled', await text(p.getByRole('article'))); await shot(); await hit(b('Undo')); await settle(p, 700); await log('undone', await text(p.getByRole('article'))); await hit(b('Go in')); await settle(p, 700); await log('used', await text(p.getByRole('article'))); await shot()
    await tab('Home'); await log('home again', await list()); await hit(p.getByRole('checkbox', { name: /house/ })); await settle(p, 1000); await log('all', await list()); if (keys) await p.keyboard.press('Space'); await settle(p, 900); await shot()
    await hit(b('Dismiss')); await settle(p, 700); await log('dismissed'); await hit(b('Show the list again')); await settle(p, 700); await log('back', await list()); await hit(p.getByRole('link', { name: 'The whale is back' })); await settle(p, 1200); await log('tile', await st()); await shot()
    const w = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); ok(S + ' no wider', w <= 0, w); await p.done()
  }
}
