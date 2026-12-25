const path = require('path'), shot = (p, n) => p.locator('main > section').first().screenshot({ path: path.join(__dirname, `s-${n}.png`) })
const st = (l, ps) => l.evaluate((e, ps) => { const c = getComputedStyle(e); return Object.fromEntries(ps.map((k) => [k, c[k]])) }, ps)
const active = (p) => p.evaluate(() => { const e = document.activeElement; return e.name || e.getAttribute('aria-label') || e.tagName })
const PART = process.env.PART
const T = {
  async form({ open, ok }) {
    const p = await open('glass-form-summary', { height: 900 })
    const group = p.locator('[role=group][aria-labelledby]').filter({ hasText: 'Before we can book' })
    ok('form: no summary at rest', (await group.count()) === 0)
    const y0 = (await p.locator('input[name=name]').boundingBox()).y
    await p.getByRole('button', { name: 'Book' }).click(); await p.waitForTimeout(900)
    ok('form: summary lists both', (await group.locator('li').count()) === 2, await group.innerText())
    ok('form: focus on the first wrong', (await active(p)) === 'name')
    ok('form: the fields moved down', (await p.locator('input[name=name]').boundingBox()).y > y0 + 40)
    ok('form: no alert role', (await p.locator('[role=alert]').filter({ hasText: 'Before' }).count()) === 0)
    await shot(p, 'form-summary')
    await group.locator('button').nth(1).click(); ok('form: a line leads to its field', (await active(p)) === 'phone')
    await p.keyboard.type('555'); await p.locator('input[name=name]').click(); await p.waitForTimeout(500)
    ok('form: its line goes', (await group.locator('li').count()) === 1)
    await group.locator('button').first().focus(); await p.keyboard.press('Enter'); ok('form: by keyboard', (await active(p)) === 'name')
    await p.keyboard.type('Mina'); await p.waitForTimeout(100); await p.keyboard.press('Tab'); await p.waitForTimeout(900)
    ok('form: summary folded away', (await group.count()) === 0)
    ok('form: the fields are back', Math.abs((await p.locator('input[name=name]').boundingBox()).y - y0) < 60)
    await p.getByRole('button', { name: 'Book' }).click(); await p.waitForTimeout(350)
    ok('form: pending says so', /Booking/.test(await p.locator('button[type=submit]').innerText())); await shot(p, 'form-pending')
    await p.waitForTimeout(1800); ok('form: sent', (await p.getByText('Booked for Friday').count()) > 0)
    await p.getByRole('button', { name: 'Reset' }).click(); ok('form: reset', (await p.locator('input[name=name]').inputValue()) === '')
    const r = await open('glass-form-summary', { reduced: true, theme: 'dark', height: 900 })
    await r.getByRole('button', { name: 'Book' }).click(); await r.waitForTimeout(500); ok('form: reduced, there at once', await r.getByText('Before we can book').isVisible()); await shot(r, 'form-summary-dark')
  },
  async group({ open, ok }) {
    const p = await open('glass-input-group-basic'), b = p.getByRole('button', { name: 'Copy' })
    ok('group: lg button 40', (await b.boundingBox()).height === 40, JSON.stringify(await st(b, ['fontSize', 'fontWeight', 'paddingLeft', 'height'])))
    await p.locator('input').focus(); await p.keyboard.press('Tab'); ok('group: Tab reaches it', await b.evaluate((e) => e === document.activeElement))
    ok('group: ring inside', (await st(b, ['outlineOffset'])).outlineOffset === '-2px'); await shot(p, 'group-focus')
    await p.keyboard.press('Enter'); await p.waitForTimeout(400); ok('group: Enter presses', (await p.getByRole('button', { name: 'Copied' }).count()) === 1)
    const m = await b.count() ? b : p.getByRole('button', { name: 'Copied' }); const box = await m.boundingBox(); await p.mouse.move(box.x + 20, box.y + 20); await p.mouse.down(); await p.waitForTimeout(300); ok('group: press 0.97', (await st(m, ['scale'])).scale === '0.97'); await p.mouse.up()
    const t = await open('glass-input-group-textarea'), icon = t.getByRole('button', { name: 'Attach a file' }), bb = await icon.boundingBox()
    ok('group: icon is a disc of 32', bb.width === 32 && bb.height === 32, JSON.stringify(bb)); const post = t.getByRole('button', { name: 'Post' })
    ok('group: off is dimmed', (await st(post, ['opacity'])).opacity === '0.4'); await t.locator('textarea').fill('a\nb\nc\nd'); await t.waitForTimeout(700); ok('group: on again', (await st(post, ['opacity'])).opacity === '1'); await shot(t, 'group-textarea')
    await post.click(); ok('group: pressed', (await t.locator('textarea').inputValue()) === '')
    const u = await open('glass-input-group-menu'); await u.getByRole('button', { name: /Unit/ }).click(); await u.waitForTimeout(1300); await shot(u, 'group-menu'); await u.keyboard.press('ArrowDown'); await u.keyboard.press('ArrowDown'); await u.keyboard.press('Enter'); await u.waitForTimeout(700); ok('group: menu chooses', /Pounds|Stones/.test(await u.locator('button[aria-label^=Unit]').getAttribute('aria-label')))
    ok('group: focus back', /Unit/.test(await active(u)))
  },
  async number({ open, ok }) {
    const p = await open('glass-number-input-formats'), f = p.locator('[data-slot=field]').filter({ hasText: 'Seat' }).last(), inp = f.locator('input:not([type=hidden])').first(), up = f.locator('[data-step=up]'), b = await up.boundingBox()
    const was = await inp.inputValue(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await p.mouse.down(); await p.waitForTimeout(250)
    ok('number: the capsule gives way', (await st(up.locator('..'), ['scale'])).scale === '0.97'); await shot(p, 'number-press'); await p.mouse.up(); await p.waitForTimeout(400)
    ok('number: stepped', (await inp.inputValue()) !== was, `${was} → ${await inp.inputValue()}`)
    await inp.focus(); await p.keyboard.press('ArrowDown'); await p.waitForTimeout(100); ok('number: key', (await inp.inputValue()) === '57 cm', await inp.inputValue())
    const q = await open('glass-number-input-basic'), plus = q.locator('[data-step=up]'); ok('number: plus is a disc of 40', (await plus.boundingBox()).width === 40)
    for (let i = 0; i < 5; i++) await plus.click({ force: true }); ok('number: stops at 12', (await q.locator('input:not([type=hidden])').first().inputValue()) === '12'); ok('number: at the end it says so', (await plus.getAttribute('aria-disabled')) === 'true' || (await plus.getAttribute('data-at-bound')) !== null)
    const r = await open('glass-number-input-formats', { reduced: true }), ru = r.locator('[data-step=up]').last(), rb = await ru.boundingBox(); await r.mouse.move(rb.x + 5, rb.y + 8); await r.mouse.down(); await r.waitForTimeout(200); ok('number: reduced, nothing moves', ['none', '1'].includes((await st(ru.locator('..'), ['scale'])).scale)); await r.mouse.up()
  },
  async words({ open, ok }) {
    const p = await open('glass-password-input-rules'); const pw = p.locator('input[name=password]'); await pw.fill('Kestrel 9 over hills'); await p.waitForTimeout(500); await shot(p, 'password-met')
    await p.getByRole('button', { name: 'Show password' }).click(); await p.waitForTimeout(500); ok('password: shown', (await pw.getAttribute('type')) === 'text')
    await pw.fill('abc'); await p.getByRole('button', { name: 'Save' }).click(); await p.waitForTimeout(700); ok('password: held back', await pw.evaluate((e) => !e.validity.valid)); await shot(p, 'password-wrong')
    const o = await open('glass-otp-input-basic'), i = o.locator('input'); await i.focus(); await o.keyboard.type('111111'); await o.waitForTimeout(900)
    const red = await st(o.locator('[data-otp-char]').first(), ['color']); await shot(o, 'otp-wrong'); await o.keyboard.type('482196'); await o.waitForTimeout(1300); const green = await st(o.locator('[data-otp-char]').first(), ['color']); await shot(o, 'otp-right')
    ok('otp: red, then green', red.color !== green.color, `${red.color} ${green.color}`); ok('otp: says so', (await o.getByText('You are in').count()) === 1)
  },
  async tags({ open, ok }) {
    const p = await open('glass-tags-input-basic'), i = p.locator('input:not([type=hidden])').first(), chips = p.locator('[data-glass-chip]:not([inert])')
    const fill = (await st(chips.first(), ['backgroundColor'])).backgroundColor; ok('tags: soft fill of the words', /0\.1\)|\/ 0\.1/.test(fill), fill)
    await i.click(); await p.keyboard.type('sea,'); await p.waitForTimeout(500); ok('tags: a chip', (await chips.count()) === 4)
    await p.keyboard.type('night'); await p.keyboard.press('Enter'); await p.waitForTimeout(120); const two = await st(chips.nth(1).locator('> :first-child'), ['color']); ok('tags: the twin nods, white', /255, 255, 255/.test(two.color), two.color); await shot(p, 'tags-nod')
    await p.waitForTimeout(800); ok('tags: not taken twice', (await chips.count()) === 4)
    await p.keyboard.press('Backspace'); await p.waitForTimeout(400); const last = await st(chips.last(), ['backgroundColor', 'color']); ok('tags: marked, white on blue', last.backgroundColor === 'rgb(30, 110, 244)' && last.color === 'rgb(255, 255, 255)', JSON.stringify(last)); await shot(p, 'tags-marked')
    await p.keyboard.press('Backspace'); await p.waitForTimeout(500); ok('tags: gone', (await chips.count()) === 3)
    await p.keyboard.press('ArrowLeft'); await p.waitForTimeout(400); const at = await st(chips.last(), ['backgroundColor', 'color']); ok('tags: reached, white on blue', at.color === 'rgb(255, 255, 255)', JSON.stringify(at)); await p.keyboard.press('Enter'); await p.waitForTimeout(300); await shot(p, 'tags-edit'); await p.keyboard.press('Escape')
    const m = await open('glass-multi-select-basic', { theme: 'dark' }), mc = m.locator('[data-glass-chip]:not([inert])'); await m.locator('input[role=combobox]').click(); await m.waitForTimeout(1300); await m.getByRole('option', { name: 'Legal' }).click(); await m.waitForTimeout(500); ok('multi: a third', (await mc.count()) === 3); await m.keyboard.press('Backspace'); await m.waitForTimeout(300); const c = await st(mc.last(), ['color', 'backgroundColor']); ok('multi: marked, white on blue', c.color === 'rgb(255, 255, 255)' && c.backgroundColor === 'rgb(30, 110, 244)', JSON.stringify(c)); await shot(m, 'multi-open-dark'); await m.keyboard.press('Backspace'); await m.waitForTimeout(400); ok('multi: gone', (await mc.count()) === 2); await m.keyboard.press('Escape'); await m.waitForTimeout(900); ok('multi: shut', (await m.locator('input[role=combobox]').getAttribute('aria-expanded')) === 'false')
  },
  async lists({ open, ok }) {
    const p = await open('glass-combobox-async'), i = p.locator('input[role=combobox]'); await i.click(); await p.waitForTimeout(500); await shot(p, 'combo-loading'); await p.waitForTimeout(1500); await shot(p, 'combo-people'); ok('combobox: people', (await p.getByRole('option').count()) === 7)
    await p.keyboard.press('Escape'); await p.waitForTimeout(800); await p.locator('[data-stage] :is(input[type=checkbox],[role=switch])').first().click({ force: true }); await p.waitForTimeout(600); await i.click(); await p.keyboard.type('me'); await p.waitForTimeout(1700)
    const r = p.getByRole('button', { name: 'Retry' }); ok('combobox: Retry, 32 px, out of Tab', (await r.boundingBox()).height === 32 && (await r.getAttribute('tabindex')) === '-1'); await shot(p, 'combo-error'); await r.click(); await p.waitForTimeout(300); ok('combobox: it asks again, the caret stays', (await p.getByText('Loading').count()) > 0 && (await i.evaluate((e) => e === document.activeElement)))
    await p.waitForTimeout(1300); await i.press('Enter'); await p.waitForTimeout(200); ok('combobox: Enter is Retry too', (await p.getByText('Loading').count()) > 0)
    const s = await open('glass-native-select-form'), sel = s.locator('select[name=seat]'); await s.getByRole('button', { name: 'Continue' }).click(); await s.waitForTimeout(400); ok('native: held back', await sel.evaluate((e) => !e.validity.valid)); await sel.selectOption('14A'); await s.getByRole('button', { name: 'Continue' }).click(); await s.waitForTimeout(300); ok('native: sent', (await s.getByText('Seat 14A').count()) === 1)
    const x = await open('glass-textarea-message'), ta = x.locator('textarea'); await ta.fill('Yes, at seven'); await ta.press('Enter'); await x.waitForTimeout(700); ok('textarea: sent as a message', (await x.locator('[aria-live] :text("Yes, at seven")').count()) > 0 && (await ta.inputValue()) === ''); await shot(x, 'textarea-message')
    const h = await open('glass-phone-input-basic'); await h.locator('button[aria-label^=Country]').click(); await h.waitForTimeout(1300); await h.keyboard.type('fin'); await h.waitForTimeout(400); await shot(h, 'phone-open'); await h.keyboard.press('Enter'); await h.waitForTimeout(900); ok('phone: chosen, on the number', (await active(h)) !== 'BODY' && /Finland/.test(await h.locator('button[aria-label^=Country]').getAttribute('aria-label')))
  },
}
module.exports = async (x) => { for (const [n, f] of Object.entries(T)) if (!PART || PART.split(',').includes(n)) try { await f(x) } catch (e) { x.ok(`${n}: ran to the end`, false, e.message.slice(0, 400)) } }
