// Coupon: taking it (at once, late, refused, by you), the last day in any time zone, and the notches.
module.exports = async ({ open, ok, settle }) => {
  const W = (p, f, a) => p.evaluate(f, a), use = (p, o) => W(p, (o) => window.use(o), o)
  const btn = (p) => p.locator('button[aria-labelledby][data-state]'), state = (p) => btn(p).getAttribute('data-state'), said = (p) => p.locator('[role=status]').allTextContents().then((a) => a.join('|'))
  const p = await open('coupon/Driven', { nogl: true })
  ok('id, data, style and class arrive', await W(p, () => { const m = document.querySelector('#mine'); return 'mine' in m.dataset && m.style.marginTop === '7px' && m.offsetWidth === 384 && getComputedStyle(m).borderRadius === '14px' && getComputedStyle(m.firstElementChild).borderRadius === '14px' }))
  ok('a group with both its names', (await p.getByRole('group', { name: '$5 off Spring' }).count()) === 1); ok('the button says what it is about', (await p.getByRole('button', { name: 'Apply Spring' }).count()) === 1)
  // Copying.
  await p.context().grantPermissions(['clipboard-read', 'clipboard-write']); await p.getByRole('button', { name: 'Copy' }).click(); await settle(p, 100); ok('the code is copied', (await W(p, () => navigator.clipboard.readText())) === 'SPRING5')
  // A server that takes its time, then says no.
  const size = () => W(p, () => { const m = document.querySelector('#mine').getBoundingClientRect(), b = document.querySelector('button[aria-labelledby][data-state]').getBoundingClientRect(); return [m.width, m.height, b.width].map(Math.round).join() }), was = await size()
  await W(p, () => (window.answer = () => new Promise((r) => (window.done = r)))); await btn(p).focus(); await p.keyboard.press('Enter'); await p.keyboard.press('Enter'); await settle(p, 500)
  ok('asked once, with the code', JSON.stringify(await W(p, () => window.asked)) === '["SPRING5"]'); ok('busy: said', (await btn(p).getAttribute('aria-busy')) === 'true' && /Checking/.test(await said(p))); ok('and nothing moves', (await size()) === was, `${was} > ${await size()}`)
  await W(p, () => window.done(false)); await settle(p, 200); ok('refused: said, and not taken', (await state(p)) === 'failed' && /Not valid/.test(await said(p)) && !(await W(p, () => window.told)) && (await size()) === was, await state(p)); await settle(p, 2300); ok('and can be tried again', (await state(p)) === 'idle')
  await W(p, () => (window.answer = () => false)); await btn(p).click(); await settle(p, 100); ok('false at once is a no too', (await state(p)) === 'failed'); await settle(p, 2300)
  await W(p, () => (window.answer = () => new Promise((r) => setTimeout(r, 80)))); await btn(p).click(); await settle(p, 300); ok('taken: told once, the focus stays', (await state(p)) === 'done' && JSON.stringify(await W(p, () => window.told)) === '[true]' && (await W(p, () => document.activeElement.dataset.state)) === 'done')
  await settle(p, 2600); ok('and it stays so', (await state(p)) === 'done' && (await p.getByRole('button', { name: 'Applied Spring' }).count()) === 1); const n = await W(p, () => window.asked.length); await btn(p).click({ force: true }); ok('no second time', (await W(p, () => window.asked.length)) === n); ok('no form was sent', !(await W(p, () => window.sent)))
  await use(p, { code: 'OTHER' }); await settle(p, 100); ok('another code is not taken yet', (await state(p)) === 'idle')
  // An answer to the code that was there before.
  await W(p, () => { window.told = []; window.answer = () => new Promise((r) => (window.done = r)) }); await btn(p).click(); await settle(p, 50); await use(p, { code: 'THIRD' }); await W(p, () => window.done()); await settle(p, 200); ok('a late answer to another code changes nothing here', (await state(p)) === 'idle' && !(await W(p, () => window.told.length)), await state(p))
  // Yours to say.
  await W(p, () => { window.told = []; window.answer = undefined }); await use(p, { applied: false }); await btn(p).click(); await settle(p, 2300); ok('a parent that keeps it at no', (await state(p)) === 'idle' && JSON.stringify(await W(p, () => window.told)) === '[true]'); await use(p, { applied: true }); await settle(p, 60); ok('and one that says yes', (await state(p)) === 'done'); await use(p, { applied: undefined, onApply: null, code: '' }); await settle(p, 60)
  ok('nothing to press: no row', (await p.getByRole('button').count()) === 0); await p.done()

  // The last day, at the edges of the day and of the world.
  const text = (p) => p.getByRole('group').textContent(), day = (zone, days = 0) => { const d = new Intl.DateTimeFormat('en-CA', { timeZone: zone }).format(Date.now() + days * 864e5); return d }
  for (const zone of ['Pacific/Kiritimati', 'Pacific/Pago_Pago']) {
    const z = await open('coupon/Driven', { nogl: true, zone }); await use(z, { expires: day(zone) }); ok(`good on its last day, ${zone}`, /Until/.test(await text(z)) && !/Expired/.test(await text(z)), await text(z)); const [, m, d] = day(zone).split('-').map(Number); ok('and it is that day', new RegExp(`Until \\w+ ${d}(?!\\d)`).test(await text(z)), await text(z))
    await use(z, { expires: day(zone, -1) }); ok('gone on the next', /Expired/.test(await text(z)) && (await btn(z).getAttribute('aria-disabled')) === 'true'); await btn(z).click({ force: true }); ok('and not to be taken', !(await W(z, () => window.asked)))
    await use(z, { expires: 'soon' }); await settle(z, 400); ok('no date: no line', !/Until|Expired/.test(await text(z))); await use(z, { expires: null }); await z.done()
  }
  const g = await open('coupon/Driven', { nogl: true, lang: 'de' }); await use(g, { expires: '2099-01-31', expiresLabel: undefined }); ok('a German date, with another year', /31\. Januar 2099/.test(await text(g)), await text(g)); await g.done()

  // The notches lie at the ends of the stitches, whichever way it stands; what is under them is pressed.
  for (const [dir, width, scene] of [['ltr', 900, 'Basic'], ['rtl', 900, 'Basic'], ['ltr', 340, 'Basic'], ['rtl', 340, 'Basic'], ['ltr', 900, 'Glass'], ['ltr', 340, 'Glass']]) {
    const q = await open(`coupon/${scene}`, { dir, width, nogl: scene === 'Basic' }), at = await W(q, () => { const s = document.querySelector('[role=group]').firstElementChild, l = [...s.children].find((e) => /border-dashed/.test(e.className)).getBoundingClientRect(), b = s.getBoundingClientRect(), down = l.width > l.height, holds = (x, y) => s.contains(document.elementFromPoint(x, y)); const x = l.x + l.width / 2, y = l.y + l.height / 2
      return down ? [!holds(b.left + 3, y), !holds(b.right - 3, y), holds(b.left + 12, y), holds(b.left + 3, y - 14), holds(b.right - 3, y + 14)] : [!holds(x, b.top + 3), !holds(x, b.bottom - 3), holds(x, b.top + 12), holds(x - 14, b.top + 3), holds(x + 14, b.bottom - 3)] })
    ok(`notches: ${scene} ${dir} ${width}`, at.every(Boolean), at.join()); await q.done()
  }
  const d = await open('coupon/InPane', { nogl: true }); await d.getByRole('button', { name: 'Open' }).click(); await settle(d, 800); await btn(d).click(); await settle(d, 100); ok('in a dialog', (await state(d)) === 'done' && (await d.getByRole('dialog').count()) === 1); await d.done()
}
