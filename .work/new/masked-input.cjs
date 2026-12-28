// Masked Input: written, corrected, pasted or filled in, a text keeps its shape, the caret its place, and nothing that was written is lost.
module.exports = async ({ open, ok, settle }) => {
  const I = '[data-glass-host] input:not([type=hidden])', at = (p, i = 0) => p.locator(I).nth(i)
  const now = (p, i = 0) => p.evaluate(([I, i]) => { const e = document.querySelectorAll(I)[i], h = e.closest('[data-glass-host]'); return { t: e.value, c: e.selectionStart, v: h.querySelector('input[type=hidden]').value, m: e.validationMessage, g: h.querySelector('span[aria-hidden] > span + span')?.textContent ?? '', on: document.activeElement === e } }, [I, i])
  const log = (p, n) => p.evaluate((n) => window[n] ?? [], n), last = async (p) => (await log(p, 'said')).at(-1)
  const is = (a, b) => JSON.stringify(a) === JSON.stringify(b), J = JSON.stringify
  const type = async (p, text, o) => { await at(p).focus(); await p.keyboard.type(text, o) }, clear = async (p) => { await at(p).focus(); await p.keyboard.press('Control+a'); await p.keyboard.press('Backspace') }
  const caret = (p, n, m = n) => at(p).evaluate((e, [n, m]) => { e.focus(); e.setSelectionRange(n, m) }, [n, m])
  const paste = (p, text) => at(p).evaluate((e, text) => { e.focus(); document.execCommand('insertText', false, text) }, text)
  const fill = (p, text) => at(p).evaluate((e, text) => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(e, text); e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })) }, text)
  const press = async (p, ...keys) => { for (const k of keys) await p.keyboard.press(k) }
  let s
  const parts = [
    async (s) => {
      const p = await open('masked-input/Basic', { nogl: true })
      ok('empty: an example of its shape, and nothing is wrong', await at(p).getAttribute('placeholder') === 'AA-000-AA' && !(await now(p)).m)
      await type(p, 'ab1'); s = await now(p); ok('what it puts in comes by itself, and what is left stays', s.t === 'AB-1' && s.g === '00-AA' && s.v === 'AB1' && s.m === 'This is not complete.', J(s))
      ok('told: what was written, and what is seen', is(await last(p), ['AB1', { text: 'AB-1', complete: false }]), J(await last(p)))
      await type(p, '23cd'); s = await now(p); ok('whole', s.t === 'AB-123-CD' && !s.m && !s.g && (await last(p))[1].complete, J(s))
      const n = (await log(p, 'said')).length; await type(p, 'x9'); s = await now(p); ok('full: nothing more goes in, and nothing is told', s.t === 'AB-123-CD' && (await log(p, 'said')).length === n, J(s))
      for (const want of ['AB-123-C', 'AB-123', 'AB-12', 'AB-1', 'AB', 'A', '']) { await press(p, 'Backspace'); s = await now(p); ok(`Backspace: ${want || 'empty'}`, s.t === want && s.c === want.length, J(s)) }
      await type(p, '1'); s = await now(p); ok('a digit where a letter belongs is not taken', s.t === '' && !s.m)
      await type(p, 'ab-123-cd'); s = await now(p); ok('its own characters may be written too', s.t === 'AB-123-CD', J(s))
      // Correcting in the middle
      await caret(p, 1); await press(p, 'Backspace'); s = await now(p); ok('a letter taken out: its place is left open and no other is lost', s.t === '_B-123-CD' && s.c === 0 && s.m !== '' && s.v === '_B123CD', J(s))
      await p.keyboard.type('x'); s = await now(p); ok('and is the next to be written', s.t === 'XB-123-CD' && s.c === 1 && !s.m, J(s))
      await caret(p, 4); await press(p, 'Delete'); s = await now(p); ok('Delete in the middle: the caret goes on over the open place', s.t === 'XB-1_3-CD' && s.c === 5, J(s))
      await press(p, 'ArrowLeft'); await p.keyboard.type('8'); s = await now(p); ok('filled again', s.t === 'XB-183-CD', J(s))
      await caret(p, 3); await p.keyboard.type('9'); s = await now(p); ok('written in the middle of a full one: it takes the place of the next', s.t === 'XB-983-CD' && s.c === 4, J(s))
      await caret(p, 3); await press(p, 'Backspace'); s = await now(p); ok('Backspace after the dash takes the letter before it', s.t === 'X_-983-CD' && s.c === 1, J(s))
      await caret(p, 0, 9); await p.keyboard.type('q'); s = await now(p); ok('written over all of it', s.t === 'Q' && s.c === 1, J(s))
      await p.keyboard.type('r123st'); await caret(p, 3, 6); await press(p, 'Delete'); s = await now(p); ok('three selected and deleted: three open places', s.t === 'QR-___-ST', J(s))
      await caret(p, 3); await p.keyboard.type('456'); s = await now(p); ok('and filled one after another', s.t === 'QR-456-ST' && s.c === 6, J(s))
      await caret(p, 5); await press(p, 'Control+Backspace'); s = await now(p); ok('a word at once', /^QR-__6-ST$|^__-__6-ST$/.test(s.t), J(s))
      await p.done()
    },
    async (s) => {
      let p = await open('masked-input/Digits', { nogl: true })
      ok('nothing but digits: their keyboard on a phone', await at(p).getAttribute('inputmode') === 'numeric')
      await type(p, '123456789'); await caret(p, 1); await press(p, 'Backspace'); s = await now(p); ok('digits move up', s.t === '23-456-789' && s.c === 0, J(s))
      await caret(p, 5); await p.keyboard.type('0'); s = await now(p); ok('and make room', s.t === '23-450-6789' && s.c === 6, J(s))
      await caret(p, 2); await press(p, 'Delete'); s = await now(p); ok('Delete at the dash takes the digit after it', s.t === '23-506-789' && s.c === 3, J(s))
      for (const [text, want] of [['12-345-6789', '12-345-6789'], [' 12 345 6789\n', '12-345-6789'], ['١٢٣٤٥٦٧٨٩', '12-345-6789'], ['１２３', '12-3'], ['no. 12.345.6789', '12-345-6789'], ['1234567890123', '12-345-6789'], ['😀', '']]) { await clear(p); await paste(p, text); s = await now(p); ok(`pasted: ${text.trim()}`, s.t === want && s.c === want.length, J(s)) }
      await clear(p); await type(p, '12345'); await caret(p, 2); await paste(p, '99'); s = await now(p); ok('two pasted into the middle', s.t === '12-993-45', J(s))
      await fill(p, '987654321'); s = await now(p); ok('filled in by the browser', s.t === '98-765-4321', J(s)); await p.done()
      p = await open('masked-input/Hint', { nogl: true }); ok('a hint of your own', await at(p).getAttribute('placeholder') === 'MM/YYYY'); await type(p, '12'); s = await now(p); ok('goes on after what is written', s.t === '12' && s.g === '/YYYY', J(s)); await p.keyboard.type('/'); s = await now(p); ok('its own stroke, written: it is seen', s.t === '12/' && s.g === 'YYYY' && s.v === '12', J(s)); await press(p, 'Backspace'); s = await now(p); ok('and can be taken back alone', s.t === '12', J(s)); await p.keyboard.type('/2026'); s = await now(p); ok('written with it', s.t === '12/2026', J(s))
      const [a, b] = await p.evaluate(() => { const i = document.querySelector('[data-glass-host] input'); return [getComputedStyle(i).fontSize, parseFloat(getComputedStyle(i).height)] }); ok('14 px on a desk', a === '14px', a + ' ' + b); await p.done()
      p = await open('masked-input/Prefix', { nogl: true }); await type(p, 's'); s = await now(p); ok('its first letters, written', s.t === 'SN-' && s.v === '' && !s.m, J(s)); await p.keyboard.type('n-12'); s = await now(p); ok('all of them', s.t === 'SN-12', J(s)); await clear(p); s = await now(p); ok('taken out: nothing is left', s.t === '', J(s))
      for (const [text, want] of [['12', 'SN-12'], ['SN-1234', 'SN-1234'], ['sn 1234', 'SN-1234'], ['SN1234', 'SN-1234'], ['Serial SN-12', 'SN-12']]) { await clear(p); await paste(p, text); s = await now(p); ok(`pasted: ${text}`, s.t === want, J(s)) } await p.done()
      p = await open('masked-input/Year', { nogl: true }); for (const [text, want] of [['26', '2026'], ['2031', '2031']]) { await at(p).focus(); await press(p, 'Control+a'); await paste(p, text); s = await now(p); ok(`digits of its own, ${text} over what there was`, s.t === want, J(s)) } await press(p, 'Control+a'); await paste(p, '26'); s = await now(p); ok('and short over long', s.t === '2026', J(s)); await p.done()
      p = await open('masked-input/Bracket', { nogl: true }); await type(p, '123'); s = await now(p); ok('closed by itself', s.t === '(123)' && s.c === 5 && !s.m, J(s)); await press(p, 'Backspace'); s = await now(p); ok('and Backspace goes through it', s.t === '(12', J(s)); await p.done()
      p = await open('masked-input/Zip', { nogl: true }); await type(p, '94103'); s = await now(p); ok('the short form is whole', s.t === '94103' && !s.m); await p.keyboard.type('3'); s = await now(p); ok('one more: the long one', s.t === '94103-3' && s.m && s.g === '000', J(s)); await p.keyboard.type('201'); s = await now(p); ok('which is whole too', s.t === '94103-3201' && !s.m); await caret(p, 0); await press(p, 'Delete', 'Delete', 'Delete', 'Delete'); s = await now(p); ok('back in the short one', s.t === '33201' && !s.m, J(s)); await p.done()
      p = await open('masked-input/Mac', { nogl: true }); await type(p, 'g0ff1'); s = await now(p); ok('characters of your own', s.t === '0F:F1' && s.g === ':hh', J(s)); await p.done()
    },
    async (s) => {
      let p = await open('masked-input/Basic', { nogl: true })
      await at(p).evaluate((e) => { e.focus(); e.dispatchEvent(new CompositionEvent('compositionstart', { bubbles: true })); e.value = 'ab'; e.dispatchEvent(new InputEvent('input', { bubbles: true, isComposing: true, inputType: 'insertCompositionText' })) }); s = await now(p); ok('while an input method writes it is left alone', s.t === 'ab' && !s.g && s.v === '', J(s))
      await at(p).evaluate((e) => e.dispatchEvent(new CompositionEvent('compositionend', { bubbles: true }))); s = await now(p); ok('and read after it', s.t === 'AB' && s.v === 'AB', J(s)); await p.done()
      p = await open('masked-input/InForm', { nogl: true })
      ok('the label, the hint and the error are its own', await p.evaluate(() => { const e = document.querySelector('[data-glass-host] input'); return document.querySelector('label').control === e && !!e.getAttribute('aria-describedby') }))
      await p.getByText('Save').click(); await settle(p, 400); s = await now(p); ok('begun: held back, and the field says why', s.on && !(await log(p, 'sent')).length && await p.getByText('This is not complete.').first().isVisible(), J(s))
      await press(p, 'End'); await p.keyboard.type('123'); await p.keyboard.press('Enter'); await settle(p, 200); ok('Enter sends it once, as it was written', is(await log(p, 'sent'), [[['plate', 'AB123']]]), J(await log(p, 'sent')))
      const n = (await log(p, 'said')).length; await p.getByText('Reset').click(); await settle(p, 200); s = await now(p); ok('reset: what it began with, without a word', s.t === 'AB' && s.v === 'AB' && (await log(p, 'said')).length === n, J(s))
      await clear(p); await p.getByText('Save').click(); await settle(p, 400); ok('empty and required', (await log(p, 'sent')).length === 1 && await p.getByText('Enter the plate.').first().isVisible())
      await p.evaluate(() => shut(true)); await settle(p, 100); ok('off with its Field, and not sent', await at(p).isDisabled() && await p.evaluate(() => [...new FormData(document.querySelector('form'))].length === 0)); await p.done()
      p = await open('masked-input/Refusing', { nogl: true }); await type(p, ''); await press(p, 'End'); await p.keyboard.type('7'); await settle(p, 400); s = await now(p); ok('refused: it is not shown and not sent', s.t === '12' && s.v === '12', J(s))
      await p.keyboard.type('3'); s = await now(p); ok('then one that is taken', s.t === '12-3'); for (const [v, want] of [['98-76', '98-76'], ['9', '9'], [null, ''], ['5x5', '55'], ['12345', '12-34'], [42, '42']]) { await p.evaluate((v) => set(v), v); await settle(p, 50); s = await now(p); ok(`from outside: ${v}`, s.t === want, J(s)) }
      await p.evaluate(() => set(undefined)); await settle(p, 50); await p.done()
      p = await open('masked-input/Late', { nogl: true }); await type(p, '12345678', { delay: 25 }); await settle(p, 600); s = await now(p); ok('a parent 80 ms late loses no digit', s.t === '12-34-56-78' && s.v === '12345678', J(s)); await p.done()
      p = await open('masked-input/Literals', { nogl: true }); await at(p).focus(); await press(p, 'End'); await p.keyboard.type('4'); s = await now(p); ok('with `literals` all of it is the value', s.t === '12-34' && s.v === '12-34' && (await last(p))[0] === '12-34', J(s)); await p.done()
      p = await open('masked-input/Changes', { nogl: true }); await p.evaluate(() => set('@@/##/@')); await settle(p, 50); s = await now(p); ok('another mask: the same text in it', s.t === 'AB/12' && s.v === 'AB12', J(s)); await p.evaluate(() => set('@')); await settle(p, 50); s = await now(p); ok('a shorter one', s.t === 'A' && s.v === 'A', J(s)); await p.evaluate(() => set('@@-##')); await settle(p, 50); s = await now(p); ok('and back: nothing was lost', s.t === 'AB-12', J(s)); await p.done()
      p = await open('masked-input/Off', { nogl: true }); await at(p, 1).focus(); await p.keyboard.type('3'); ok('read-only: nothing changes', (await now(p, 1)).t === '12' && !(await log(p, 'said')).length); ok('disabled', await at(p).isDisabled()); await p.done()
      p = await open('masked-input/Own', { nogl: true }); await type(p, '1'); ok('what is yours arrives', await p.evaluate(() => { const i = window.input; return i.id === 'mine' && i.dataset.mine === '' && i.autocomplete === 'one-time-code' && i.inputMode === 'text' && i.getAttribute('aria-describedby') === 'hint' && window.downs.length === 1 && window.inputs.length === 1 && i.closest('[data-glass-host]').offsetWidth === 240 && getComputedStyle(i).letterSpacing !== 'normal' })); await p.done()
    },
    async (s) => {
      // What is left stands exactly after what is written
      const lies = (p) => p.evaluate(() => { const out = []; for (const h of document.querySelectorAll('[data-glass-host]')) { const i = h.querySelector('input'), g = h.querySelector('span[aria-hidden]'); if (!g) { out.push('none'); continue } const c = document.createElement('canvas').getContext('2d'), st = getComputedStyle(i); c.font = `${st.fontWeight} ${st.fontSize} ${st.fontFamily}`; const a = i.getBoundingClientRect(), b = g.children[1].getBoundingClientRect(); out.push([Math.abs(b.left - a.left - g.children[0].getBoundingClientRect().width) < 0.6, getComputedStyle(g.children[0]).font === st.font, Math.abs(b.top + b.height / 2 - a.top - a.height / 2) < 1, st.fontSize]) } return out })
      let p = await open('masked-input/Many', { nogl: true, width: 700 }); s = await lies(p); ok('in three sizes it lies on the text\'s own line', s.every((l) => l[0] && l[1] && l[2]) && is(s.map((l) => l[3]), ['13px', '14px', '16px']), J(s)); ok('32, 40, 48', is(await p.evaluate(() => [...document.querySelectorAll('[data-glass-host]')].map((h) => h.offsetHeight)), [32, 40, 48])); await p.done()
      p = await open('masked-input/Hint', { nogl: true, dir: 'rtl', lang: 'ar' }); await type(p, '12'); s = await p.evaluate(() => { const i = document.querySelector('[data-glass-host] input'); return [getComputedStyle(i).textAlign, getComputedStyle(i).direction, document.querySelector('[data-glass-host] span[aria-hidden]').checkVisibility()] }); ok('right to left: at the field\'s start, and still read from the left', is(s, ['right', 'ltr', false]), J(s)); await p.done()
      p = await open('masked-input/Basic', { nogl: true, touch: true, width: 390 }); await at(p).tap(); await p.keyboard.type('ab1'); ok('a finger, 16 px so that no phone zooms in', (await now(p)).t === 'AB-1' && await at(p).evaluate((e) => getComputedStyle(e).fontSize === '16px')); await p.done()
      p = await open('masked-input/Long', { nogl: true, width: 320 }); await at(p).focus(); await press(p, 'End'); await p.keyboard.type('90'); s = await now(p); ok('longer than its field: it scrolls, and is all there', s.t === 'AB12-CD34-EF56-GH78-IJ90-KL90', J(s)); await p.done()
    },
  ]
  await Promise.all([0, 1, 2].map(async () => { for (let part; (part = parts.shift()); ) await part() }))
  for (const theme of ['light', 'dark']) { const p = await open('masked-input/Wrong', { theme, wait: 2000 }); await p.getByText('Save').click(); await settle(p, 900); s = await p.evaluate(() => { const g = document.querySelector('form [data-glass-host] span[aria-hidden] > span + span'); return [g?.textContent, document.querySelector('[aria-invalid=true]') !== null, getComputedStyle(g).color] }); ok(`on a ${theme} panel, wrong`, s[0] === '-000' && s[1], J(s)); await p.done() }
}
