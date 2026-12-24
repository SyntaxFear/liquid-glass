// Card Input: written, pasted or filled in any way, the three parts are read as a person means them. Only test numbers, which belong to nobody.
module.exports = async ({ open, ok, settle }) => {
  const NAMES = ['Card number', 'Expiry date', 'Security code']
  const at = (p, i) => p.locator('[data-glass-host] input:not([type=hidden])').nth(i)
  const now = (p) => p.evaluate(() => { const i = [...document.querySelectorAll('[data-glass-host] input:not([type=hidden])')].slice(0, 3); return { text: i.map((e) => e.value), on: i.indexOf(document.activeElement), caret: document.activeElement?.selectionStart, red: i.map((e) => e.getAttribute('aria-invalid') === 'true'), brand: document.querySelector('[aria-live]')?.textContent, message: i[0].validationMessage } })
  const last = (p) => p.evaluate(() => window.said?.at(-1))
  const log = (p, n) => p.evaluate((n) => window[n] ?? [], n)
  const is = (a, ...b) => JSON.stringify(a) === JSON.stringify(b)
  const clear = async (p) => { for (const i of [0, 1, 2]) await at(p, i).fill(''); await at(p, 0).focus() }
  const paste = (p, i, text) => at(p, i).evaluate((el, text) => { el.focus(); const data = new DataTransfer(); data.setData('text', text); if (el.dispatchEvent(new ClipboardEvent('paste', { bubbles: true, cancelable: true, clipboardData: data }))) document.execCommand('insertText', false, text) }, text)
  /** As a browser fills a form in: the text is there at once, and no key was pressed. */
  const autofill = (p, i, text) => at(p, i).evaluate((el, text) => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(el, text); el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })) }, text)
  const parts = [
    async (p, s) => {
      s = []; for (const width of [390, 1000]) { p = await open('card-input/Itself', { nogl: true, width }); s.push(...await p.evaluate(() => [...document.querySelectorAll('input[placeholder]')].filter((i) => { const c = document.createElement('canvas').getContext('2d'), g = getComputedStyle(i); c.font = `${g.fontWeight} ${g.fontSize} ${g.fontFamily}`; return c.measureText(i.placeholder).width > i.clientWidth - parseFloat(g.paddingLeft) - parseFloat(g.paddingRight) }).map((i) => `${innerWidth}: ${i.placeholder} in ${i.clientWidth}`))); await p.done() }
      ok('every hint is whole, on a phone and on a desktop', !s.length, s)
    },
    async (p, b, s, n) => {
      p = await open('card-input/Narrow', { nogl: true, height: 1400 }); s = await p.evaluate(() => [...document.querySelectorAll('[data-at]')].filter((d) => { const i = d.querySelector('input'); return i.scrollWidth > i.clientWidth }).map((d) => d.dataset.at)); ok('from 248 px on the whole number is seen, whichever brand', !s.length, s.join())
      s = await p.evaluate(() => [...document.querySelectorAll('[data-at]')].filter((d) => { const b = d.querySelector('[aria-live]'), r = b.getBoundingClientRect(), at = d.getBoundingClientRect(), c = [...d.querySelectorAll('input')][1]; return !b.textContent || r.width < 15 || b.scrollWidth > b.clientWidth + 1 || r.right > at.right || c.scrollWidth > c.clientWidth || d.querySelectorAll('[aria-live]').length !== 1 }).map((d) => d.dataset.at)); ok('with its brand beside the date, and the date whole', !s.length, s.join()); await p.done()
      p = await open('card-input/Nineteen', { nogl: true, height: 2000 }); s = await p.evaluate(() => [...document.querySelectorAll('[data-at]')].filter((d) => { const i = d.querySelector('input'); return i.scrollWidth > i.clientWidth }).map((d) => `${d.dataset.at} ${d.querySelector('input').scrollWidth}/${d.querySelector('input').clientWidth}`)); ok('nineteen digits are seen whole, on one line and on two', !s.length, s.join()); await p.done()
      p = await open('card-input/Itself', { nogl: true }); s = await p.evaluate(() => [...document.querySelectorAll('[data-glass-host]')].map((h) => { const [n, d] = h.querySelectorAll('input'); return [n.getBoundingClientRect().top === d.getBoundingClientRect().top || Math.abs(n.getBoundingClientRect().top - d.getBoundingClientRect().top) < 2, n.scrollWidth <= n.clientWidth] })); ok('at its own width each size is one line, with nineteen digits whole', s.length === 3 && s.flat().every(Boolean), JSON.stringify(s)); await p.done()
      p = await open('card-input/WithPhone', { nogl: true, width: 320, height: 700 }); await settle(p, 700); s = await p.evaluate(() => { const i = document.querySelector('[role=dialog] input'); return [i.scrollWidth, i.clientWidth, getComputedStyle(i).paddingLeft] }); ok('in a dialog of 320 px, with a phone number under it, the number is whole', s[0] <= s[1], s.join()); await p.done()
      p = await open('card-input/Basic', { nogl: true }); const month = async (text, from, to, keys) => { await clear(p); await at(p, 0).fill('4242424242424242'); await at(p, 1).fill(text); await at(p, 1).evaluate((e, [a, b]) => { e.focus(); e.setSelectionRange(a, b) }, [from, to]); for (const k of keys) await p.keyboard.press(k); return at(p, 1).inputValue() }
      s = [await month('12', 5, 5, ['Backspace', 'Backspace', '0', '3']), await month('12/34', 2, 2, ['Backspace', '1']), await month('12/34', 0, 2, ['0']), await month('12/34', 0, 2, ['0', '5']), await month('', 0, 0, ['1', '/', '3', '4']), await month('12/34', 0, 0, ['Delete'])]
      ok('a mistyped month is corrected', JSON.stringify(s) === JSON.stringify(['03 / ', '11 / ', '0', '05 / ', '01 / 34', '02 / 34']), JSON.stringify(s))
      await at(p, 0).fill('30950000000000'); ok('3095 is a Diners', await p.locator('[aria-live]').first().textContent() === 'Diners'); await p.done()
      p = await open('card-input/Wrong', { nogl: true }); await p.getByText('Save').click(); await settle(p, 1200)
      s = await p.evaluate(() => { const pill = [...document.querySelectorAll('[aria-hidden] span')].filter((e) => e.textContent === 'Check the card number.' && getComputedStyle(e).visibility === 'visible').at(-1).getBoundingClientRect(), b = [...document.querySelectorAll('button')].at(-1).getBoundingClientRect(); return [pill.bottom, b.top] }); ok('an error in the control\'s own words has its room', s[0] <= s[1], s.join())
      s = await p.evaluate(() => [...document.querySelectorAll('input')].map((i) => (i.getAttribute('aria-describedby') ?? '').split(' ').map((id) => document.getElementById(id)?.textContent ?? '').join(' ').trim())); ok('each wrong part says why to a screen reader', /Check the card number/.test(s[0]) && s[1].length > 5 && /security code/.test(s[2]), JSON.stringify(s)); await p.done()
      p = await open('card-input/Wrong', { nogl: true }); await p.getByText('Save').click(); await settle(p, 500); s = await p.evaluate(() => { const i = document.querySelector('input'); i.focus(); i.setSelectionRange(99, 99); return i.scrollLeft }); ok('and with the caret at its end', s === 0, String(s)); await p.done()
    },
    async (s) => {
      const p = await open('card-input/Basic', { nogl: true })
      await at(p, 0).click(); await p.keyboard.type('424242424242424212341' + '23'); s = await now(p)
      ok('written straight through: number, date, code', is(s.text, '4242 4242 4242 4242', '12 / 34', '123') && s.on === 2 && s.brand === 'Visa', JSON.stringify(s))
      ok('told as plain digits', is([await last(p)], [{ number: '4242424242424242', expiry: '12/34', cvc: '123' }, { brand: 'visa', complete: true }]), JSON.stringify(await last(p)))
      for (let i = 0; i < 40; i++) await p.keyboard.press('Backspace')
      s = await now(p); ok('Backspace all the way back', is(s.text, '', '', '') && s.on === 0 && s.brand === '', JSON.stringify(s))
      ok('nothing in it is nothing wrong', !s.message && !s.red.includes(true))
      await p.keyboard.type('378282246310005' + '534' + '1234'); s = await now(p)
      ok('American Express: 4-6-5, a code of four; 5 can only be May', is(s.text, '3782 822463 10005', '05 / 34', '1234') && s.brand === 'Amex' && (await last(p))[1].complete, JSON.stringify(s))
      await clear(p)
      for (const [n, brand, text] of [['5555555555554444', 'Mastercard', '5555 5555 5555 4444'], ['2223003122003222', 'Mastercard', '2223 0031 2200 3222'], ['6011111111111117', 'Discover', '6011 1111 1111 1117'], ['30569309025904', 'Diners', '3056 930902 5904'], ['3566002020360505', 'JCB', '3566 0020 2036 0505'], ['6212345678900000003', 'UnionPay', '6212 3456 7890 0000 003']]) {
        await clear(p); await p.keyboard.type(n); s = await now(p); ok(brand, s.text[0] === text && s.brand === brand && s.on === 1 && !s.red[0], JSON.stringify(s))
      }
      await clear(p); await p.keyboard.type('6200000000000005'); s = await now(p); ok('UnionPay of 16 is whole, and may go on', s.on === 0 && !s.red[0] && !s.message.includes('number')); await p.keyboard.press('Tab'); ok('and Tab goes on', (await now(p)).on === 1)
      await clear(p); await p.keyboard.type('4242424242424241'); s = await now(p); ok('a wrong last digit is said at once, and the caret stays', s.red[0] && s.on === 0 && s.message === 'Check the card number.', JSON.stringify(s))
      await p.keyboard.press('Backspace'); await p.keyboard.type('2'); s = await now(p); ok('and gone once it is right', !s.red[0] && s.on === 1)
      // The caret
      await clear(p); await p.keyboard.type('42424242'); for (let i = 0; i < 4; i++) await p.keyboard.press('ArrowLeft'); await p.keyboard.type('9'); s = await now(p)
      ok('in the middle the caret stays with its digit', s.text[0] === '4242 9424 2' && s.caret === 6, JSON.stringify(s))
      await p.keyboard.press('Backspace'); await p.keyboard.press('Backspace'); s = await now(p); ok('Backspace over a space takes the digit before it', s.text[0] === '4244 242' && s.caret === 3, JSON.stringify(s))
      await clear(p); await p.keyboard.type('42424'); await p.keyboard.press('Home'); for (let i = 0; i < 4; i++) await p.keyboard.press('ArrowRight'); await p.keyboard.press('Delete'); s = await now(p); ok('Delete at a space takes the digit after it', s.text[0] === '4242', JSON.stringify(s))
      ok('at the end Right goes on, at the start Left goes back', await (async () => { await p.keyboard.press('End'); await p.keyboard.press('ArrowRight'); const a = (await now(p)).on; await p.keyboard.press('ArrowLeft'); return a === 1 && (await now(p)).on === 0 })())
      await p.done()
    },
    async (s) => {
      const p = await open('card-input/Basic', { nogl: true })
      for (const [text, want] of [['4242-4242-4242-4242', '4242 4242 4242 4242'], ['  4242 4242 4242 4242\n', '4242 4242 4242 4242'], ['4242 4242 4242 4242 12/28 123', '4242 4242 4242 4242'], ['Card: 378282246310005.', '3782 822463 10005'], ['٤٢٤٢٤٢٤٢٤٢٤٢٤٢٤٢', '4242 4242 4242 4242'], ['4000000000000000006', '4000 0000 0000 0000 006'], ['6212 3456 7890 0000 003 12/28 123', '6212 3456 7890 0000 003'], ['6212345678900000003 1228', '6212 3456 7890 0000 003'], ['621234 5678900000003 12/28', '6212 3456 7890 0000 003'], ['6200 0000 0000 0005 12/28', '6200 0000 0000 0005'], ['6200000000000005 123', '6200 0000 0000 0005']]) {
        await clear(p); await paste(p, 0, text); s = await now(p); ok(`pasted: ${text.trim()}`, s.text[0] === want, JSON.stringify(s))
      }
      await clear(p); await paste(p, 0, '4242'); s = await now(p); ok('a few digits pasted go where the caret is', s.text[0] === '4242' && s.on === 0)
      for (const text of ['12/2034', '2034-12', '12-34', '1234', '122034', '12 / 34']) { await at(p, 1).fill(''); await paste(p, 1, text); s = await now(p); ok(`date pasted: ${text}`, s.text[1] === '12 / 34' && s.on === 2, JSON.stringify(s)) }
      for (const [keys, want] of [['1234', '12 / 34'], ['12/34', '12 / 34'], ['12/2034', '12 / 34'], ['1/34', '01 / 34'], ['1334', '01 / 33'], ['934', '09 / 34'], ['0934', '09 / 34']]) { await at(p, 1).fill(''); await at(p, 1).focus(); await p.keyboard.type(keys); s = await now(p); ok(`date written: ${keys}`, s.text[1] === want, JSON.stringify(s)) }
      await at(p, 1).fill(''); await p.keyboard.type('1220'); s = await now(p); ok('a year of four digits is not called wrong half way', !s.red[1] && s.on === 1, JSON.stringify(s))
      await clear(p); await p.evaluate(() => document.activeElement.blur())
      await autofill(p, 0, '4242424242424242'); await autofill(p, 1, '12/2034'); await autofill(p, 2, '123'); s = await now(p)
      ok('filled in by the browser: read, and the focus left alone', is(s.text, '4242 4242 4242 4242', '12 / 34', '123') && s.on === -1 && (await last(p))[1].complete, JSON.stringify(s))
      ok('the browser knows them', await p.evaluate(() => [...document.querySelectorAll('[data-glass-host] input')].map((e) => e.autocomplete).join() === 'cc-number,cc-exp,cc-csc'))
      ok('named', (await Promise.all(NAMES.map((name) => p.getByRole('textbox', { name }).count()))).join() === '1,1,1')
      await at(p, 1).fill('01/24'); await at(p, 2).focus(); s = await now(p); ok('a date that is past', s.red[1] && s.message === 'This card has expired.', JSON.stringify(s))
      await at(p, 1).fill('00/34'); s = await now(p); ok('there is no month 00', s.message === 'Enter the month and the year on the card.')
      // Written by an input method: nothing is changed under it
      await at(p, 0).fill(''); await at(p, 0).evaluate((el) => { el.focus(); el.value = '４２'; el.dispatchEvent(new InputEvent('input', { bubbles: true, isComposing: true, inputType: 'insertCompositionText' })) }); s = await now(p); ok('while an input method writes it is left alone', s.text[0] === '４２')
      await at(p, 0).evaluate((el) => el.dispatchEvent(new CompositionEvent('compositionend', { bubbles: true }))); s = await now(p); ok('and read after it', s.text[0] === '42')
      await p.done()
    },
    async (s) => {
      let q = await open('card-input/Relabel', { nogl: true }); await q.locator('input').first().fill(''); await q.locator('input').first().focus(); await q.keyboard.type('4242'); await q.getByText('Save').click(); await settle(q, 600); await q.evaluate(() => words('Other words')); await settle(q, 900)
      ok('and other words after something was written', await q.evaluate(() => { const seen = [...document.querySelectorAll('span,div,p')].filter((e) => !e.children.length && e.checkVisibility()).map((e) => e.textContent); return seen.includes('Other words') && !seen.includes('Check it') })); await q.done()
      let p = await open('card-input/Relabel', { nogl: true }); await p.getByText('Save').click(); await settle(p, 600); await p.evaluate(() => words('Ещё раз: проверьте номер карты, он не сходится с последней цифрой')); await settle(p, 900)
      const pill = await p.evaluate(() => [...document.querySelectorAll('span,div,p')].filter((e) => !e.children.length && e.textContent.startsWith('Check it') && e.checkVisibility()).length); const button = await p.getByText('Save').boundingBox(); await p.locator('input').nth(1).focus(); await settle(p, 600)
      ok('other words while it stands: they are shown at once, and nothing moves at the next press', pill === 0 && (await p.getByText('Save').boundingBox()).y === button.y, JSON.stringify([pill, button.y, (await p.getByText('Save').boundingBox()).y])); await p.done()
      p = await open('card-input/InForm', { nogl: true })
      await p.getByText('Pay').click(); await settle(p, 400); s = await now(p); ok('empty and required: held back, the message shows', (await log(p, 'sent')).length === 0 && s.on === 0 && await p.locator('span:visible', { hasText: 'Enter your card.' }).first().isVisible(), JSON.stringify(s))
      ok('the label is the number\'s', await p.evaluate(() => document.querySelector('label').control === document.querySelector('[data-glass-host] input')))
      await at(p, 0).focus(); await p.keyboard.type('4242424242424242'); await p.getByText('Pay').click(); // (The first message leaves before this one comes: it is waited for, not timed.)
      const told = await p.locator('span:visible', { hasText: 'Enter the month and the year on the card.' }).first().waitFor({ timeout: 4000 }).then(() => true, () => false); s = await now(p)
      ok('the date is missing: the caret goes there, and the field says so', told && s.on === 1 && s.red[1] && (await log(p, 'sent')).length === 0, JSON.stringify(s))
      await p.keyboard.type('1234'); await p.getByText('Pay').click(); await settle(p, 400); s = await now(p); ok('then the code', s.on === 2 && s.red[2], JSON.stringify(s))
      await p.keyboard.type('123'); await settle(p, 400); s = await now(p); ok('all right: the message is gone', !s.message && !s.red.includes(true) && await p.evaluate(() => !document.querySelector('[data-glass-host] input').matches(':invalid')))
      await p.keyboard.press('Enter'); await settle(p, 200); ok('Enter sends the form, and no part of the card with it', JSON.stringify(await log(p, 'sent')) === '[[]]', JSON.stringify(await log(p, 'sent')))
      const n = (await log(p, 'said')).length; await p.getByText('Reset').click(); await settle(p, 200); s = await now(p); ok('reset: empty, without a word', is(s.text, '', '', '') && (await log(p, 'said')).length === n && s.brand === '', JSON.stringify(s))
      await p.evaluate(() => shut(true)); await settle(p, 100); ok('off with its Field', await p.evaluate(() => [...document.querySelectorAll('[data-glass-host] input')].every((e) => e.disabled))); await p.done()
      p = await open('card-input/Named', { nogl: true })
      await p.getByText('Pay').click(); await settle(p, 100); ok('with a name of its own it is sent, as plain digits, once', JSON.stringify(await log(p, 'sent')) === '[{"card-number":"4242424242424242","card-expiry":"12/34","card-cvc":"123"}]', JSON.stringify(await log(p, 'sent')))
      await at(p, 2).fill('9'); await p.getByText('Reset').click(); await settle(p, 200); s = await now(p); ok('reset: what it began with', is(s.text, '4242 4242 4242 4242', '12 / 34', '123') && !s.red.includes(true), JSON.stringify(s)); await p.done()
    },
    async (s) => {
      let p = await open('card-input/Refusing', { nogl: true })
      ok('begins with your value', (await now(p)).text[0] === '4242'); await at(p, 0).focus(); await p.keyboard.press('Home'); await p.keyboard.type('5'); await settle(p, 500); s = await now(p); ok('refused: it is not shown', s.text[0] === '4242' && s.brand === 'Visa', JSON.stringify(s))
      await p.evaluate(() => set({ number: '378282246310005', expiry: '01/30', cvc: '1234' })); await settle(p, 50); s = await now(p); ok('set from outside', is(s.text, '3782 822463 10005', '01 / 30', '1234') && s.brand === 'Amex')
      await p.evaluate(() => set({ number: '4242 4242x', expiry: '1/2030' })); await settle(p, 50); s = await now(p); ok('untidy, and a part left out', is(s.text, '4242 4242', '01 / 30', ''), JSON.stringify(s))
      await p.evaluate(() => set(null)); await settle(p, 50); s = await now(p); ok('null empties it', is(s.text, '', '', '')); await p.evaluate(() => set(undefined)); await settle(p, 50); await p.done()
      p = await open('card-input/Late', { nogl: true }); await at(p, 0).focus(); await p.keyboard.type('4242424242424242123412' + '3', { delay: 25 }); await settle(p, 600); s = await now(p); ok('a parent 80 ms late loses no digit', is(s.text, '4242 4242 4242 4242', '12 / 34', '123') && s.on === 2, JSON.stringify(s)); await p.done()
      p = await open('card-input/Brands', { nogl: true }); await at(p, 0).focus(); await p.keyboard.type('5555555555554444'); s = await now(p); ok('a brand that is not taken', s.message === 'This kind of card is not accepted.' && s.red[0] && s.on === 0); await clear(p); await p.keyboard.type('4'); ok('a mark of yours', await p.locator('[data-mark]').count() === 1); await p.done()
      p = await open('card-input/Off', { nogl: true }); await at(p, 3).focus(); await p.keyboard.type('1'); await paste(p, 3, '378282246310005'); ok('read-only: nothing changes', (await log(p, 'said')).length === 0 && await at(p, 3).inputValue() === '4242 4242 4242 4242'); ok('disabled', await at(p, 0).isDisabled() && await at(p, 2).isDisabled()); await p.done()
      p = await open('card-input/Own', { nogl: true }); await at(p, 0).focus(); await p.keyboard.press('4'); await settle(p, 100); ok('what is yours arrives', await p.evaluate(() => { const i = window.input; return i.id === 'mine' && i.dataset.mine === '' && i.getAttribute('aria-label') === 'The card' && i.getAttribute('aria-describedby') === 'hint' && window.downs.length === 1 && i.closest('[data-glass-host]').offsetWidth === 240 })); await p.done()
    },
    async (s) => {
      const lines = (p) => p.evaluate(() => { const i = [...document.querySelectorAll('[data-glass-host] input:not([type=hidden])')].slice(0, 3), t = i.map((e) => Math.round(e.getBoundingClientRect().top)); return { lines: new Set(t).size, high: i[0].closest('[data-glass-host]').offsetHeight, cut: i.map((e) => e.scrollWidth > e.clientWidth), wide: document.documentElement.scrollWidth } })
      let p = await open('card-input/Many', { nogl: true, width: 700 }); s = await lines(p); ok('one line where there is room', s.lines === 1 && s.high === 32 && !s.cut.includes(true), JSON.stringify(s))
      for (const width of [540, 480, 432, 390, 320]) { await p.setViewportSize({ width, height: 700 }); await settle(p, 500); const all = await p.evaluate(() => [...document.querySelectorAll('[data-glass-host]')].map((h) => { const i = [...h.querySelectorAll('input')]; return { high: h.offsetHeight, lines: new Set(i.map((e) => Math.round(e.getBoundingClientRect().top))).size, cut: i.some((e) => e.scrollWidth > e.clientWidth), out: i.some((e) => e.getBoundingClientRect().right > h.getBoundingClientRect().right) } })); ok(`${width} px: nothing is cut`, all.every((h) => !h.cut && !h.out && h.high > h.lines * 30) && await p.evaluate(() => document.documentElement.scrollWidth) <= width, JSON.stringify(all)) }
      await p.done()
      p = await open('card-input/Long', { nogl: true, width: 320, dir: 'rtl' }); s = await lines(p); ok('right to left it still reads from the left, 19 digits on a phone', s.wide <= 320 && await p.evaluate(() => { const [a, b, c] = document.querySelectorAll('[data-glass-host] input'); return b.getBoundingClientRect().left < c.getBoundingClientRect().left && getComputedStyle(a).direction === 'ltr' }), JSON.stringify(s)); await p.done()
      p = await open('card-input/Basic', { nogl: true, touch: true, width: 390 }); await at(p, 0).tap(); await p.keyboard.type('4242424242424242'); s = await now(p); ok('a finger, and the keyboard of digits', s.on === 1 && await at(p, 0).evaluate((e) => e.inputMode === 'numeric' && parseFloat(getComputedStyle(e).fontSize) >= 16), JSON.stringify(s)); await p.done()
    },
  ]
  await Promise.all([0, 1, 2].map(async () => { for (let part; (part = parts.shift()); ) await part() }))
  // On glass, so slow to draw: alone, after the rest
  for (const theme of ['light', 'dark']) { const p = await open('card-input/Wrong', { theme }); await p.getByText('Save').click(); await settle(p, 900); s = await p.evaluate(() => [...document.querySelectorAll('input')].slice(0, 3).map((i) => getComputedStyle(i).color)); ok(`wrong on a ${theme} panel: the three are red, one red`, new Set(s).size === 1 && (theme === 'light' ? /0\.505/ : /0\.808/).test(s[0]), JSON.stringify(s)); await p.done() }
}
