const O = '/home/user/liquid-glass/.work/out/hunt/r27-7/'
module.exports = async ({ open, ok, settle }) => {
  let p = await open('b/Calc', { nogl: true, height: 900 })
  const c = p.locator('[aria-label=own]'), large = (n = 0) => p.evaluate((n) => { const g = document.querySelectorAll('[data-glass-key="="]')[n].parentElement.previousElementSibling; return g.innerText.replace(/\n/g, ' | ') }, n)
  const key = (n, l = c) => l.locator(`[data-glass-key="${n}"]`)
  const click = async (s, l) => { for (const k of s.split(' ')) await key(k, l).click() }
  for (const s of ['2 + 3 * 4 =', '= =', 'clear 2 0 0 + 1 0 % =', 'clear . 1 + . 2 =', 'clear 9 / 0 =', '5 =', 'clear 5 sign + 8 =', 'clear 1 / 3 = * 3 =', 'clear 1 2 3 delete delete 9 =', 'clear 5 + + 3 =', 'clear 5 + - 3 =', 'clear 1 0 0 - 2 5 % =', 'clear 5 0 % * 8 =', '+ 1 =', 'clear 7 * = =', 'clear 5 0 % 8']) { await click(s); console.log(s, '→', await large()) }
  await key('clear').click(); await p.keyboard.type('12.5*4'); await p.keyboard.press('Enter'); console.log('typed', await large()); await p.keyboard.type('+7,5'); await p.keyboard.press('Enter'); console.log('typed', await large())
  await p.keyboard.press('Backspace'); await p.keyboard.press('Escape'); await p.keyboard.type('88'); console.log('after esc', await large())
  await key('5').click(); await p.keyboard.press('Enter'); console.log('Enter after a click', await large())
  console.log('tape', await p.locator('#tape').innerText())
  const d = p.locator('[aria-label=cents]'); await click('1 0 / 3 =', d); console.log('cents', await large(1), await p.textContent('#v')); await click('+ 1 =', d); console.log('cents', await large(1), await p.textContent('#v')); await click('clear 1 . 0 5 0 7', d); await settle(p, 500); console.log('cents typing', await large(1), await p.textContent('#v'))
  await p.click('text=Work out'); await settle(p, 700); await p.keyboard.type('+10%'); await p.keyboard.press('Enter'); await settle(p, 200); await p.screenshot({ path: O + 'c1.png' }); await p.keyboard.press('Escape'); await settle(p, 500); console.log('field', await p.locator('input[inputmode]').evaluateAll((a) => a.map((e) => e.value)), await p.evaluate(() => document.activeElement.innerText)); await p.done()
  // masks
  p = await open('b/Masks', { nogl: true, height: 800, width: 1100 })
  const f = (id) => p.locator('#' + id), v = (id) => f(id).evaluate((e) => [e.value, e.selectionStart, e.selectionEnd])
  // against a plain list of digits
  let seed = 7; const rnd = (n) => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) % n
  let text = '', at = 0, bad = 0; await f('num').click()
  for (let i = 0; i < 500; i++) {
    const r = rnd(10); let what
    if (r < 5 && text.length < 8) { const c = String(rnd(10)); what = c; text = text.slice(0, at) + c + text.slice(at); at++; await p.keyboard.press(c) }
    else if (r === 5 || r === 6) { what = 'Backspace'; if (at) { text = text.slice(0, at - 1) + text.slice(at); at-- } await p.keyboard.press(what) }
    else if (r === 7) { what = 'Delete'; text = text.slice(0, at) + text.slice(at + 1); await p.keyboard.press(what) }
    else { const to = rnd(text.length + 1); what = 'to ' + to; at = to; const x = to + (to > 4 || (to === 4 && rnd(2) && text.length > 4) ? 1 : 0); await f('num').evaluate((e, x) => e.setSelectionRange(x, x), x) }
    const [val, pos] = await v('num'), digits = val.replace(/\D/g, ''), dp = val.slice(0, pos).replace(/\D/g, '').length
    if (digits !== text || dp !== at) { if (bad++ < 6) console.log('DIFF', i, what, val, pos, 'want', text, at); text = digits; at = dp }
  }
  ok('digits like a plain field', !bad, bad + ' off')
  const type = async (id, s, d = 0) => { await f(id).click(); await f(id).fill(''); await f(id).pressSequentially(s, { delay: d }); console.log(id, JSON.stringify(s), '→', JSON.stringify((await v(id))[0])) }
  for (const [a, b] of [['plate', 'ab123cd'], ['plate', 'ab-123 cd'], ['plate', 'AB 123 CD'], ['plate', '12ab'], ['zip', '941031234'], ['zip', '94103-1'], ['serial', 'SN-2026-0001'], ['serial', 'sn20260001'], ['serial', '20260001'], ['month', '7/2026'], ['month', '07/2026'], ['mac', '3c:22:fb:01:02:0a'], ['mac', '3c22fb01020a'], ['phone', '+1 555 123 4567'], ['phone', '15551234567'], ['phone', '5551234567'], ['phone', '(555) 123-4567'], ['iban', 'ge29nb0000000101904917'], ['iban', 'DE89 3704 0044 0532 0130 00'], ['time', '930'], ['time', '9:30'], ['own', '12-3456789']]) await type(a, b)
  await p.click('#set'); await settle(p, 200); console.log('set', await v('own'))
  const paste = async (id, s) => { await f(id).fill(''); await f(id).focus(); await p.evaluate((s) => document.execCommand('insertText', false, s), s); console.log('paste', id, JSON.stringify(s), await v(id)) }
  await paste('phone', '+1 555-123-4567'); await paste('phone', '555.123.4567'); await paste('serial', 'SN-2026-0001 '); await paste('plate', ' ab 123 cd\n'); await paste('iban', 'DE89370400440532013000')
  await f('phone').press('Control+a'); await p.keyboard.type('4'); console.log('all, 4', await v('phone')); await f('phone').press('Control+a'); await p.keyboard.press('Backspace'); console.log('all, gone', await v('phone'))
  await p.screenshot({ path: O + 'm1.png' })
  await f('plate').fill('ab1'); await p.click('text=Send'); await settle(p, 400); await p.screenshot({ path: O + 'm2.png' }); console.log('sent?', await p.textContent('#sent'))
  await f('plate').press('End'); await p.keyboard.type('23cd'); await settle(p, 200); for (const i of ['num', 'phone', 'month', 'serial', 'zip', 'mac', 'iban', 'own', 'time']) await f(i).fill(''); await p.click('text=Send'); await settle(p, 400); console.log('sent', await p.textContent('#sent')); await p.click('text=Reset'); await settle(p, 300); console.log('reset', await v('plate'), await v('own'), await v('time')); await p.screenshot({ path: O + 'm3.png' }); await p.done()
}
