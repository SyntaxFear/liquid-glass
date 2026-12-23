// Number Keypad: every press is written once, by mouse, finger, two thumbs or keys; what has no place is not written; and the form has what is seen.
module.exports = async ({ open, ok, settle }) => {
  const J = JSON.stringify, is = (a, b) => J(a) === J(b), K = (k) => `[data-glass-key="${k}"]`
  const v = (p, i = 0) => p.locator('[role=group] > input').nth(i).inputValue(), log = (p, n) => p.evaluate((n) => window[n] ?? [], n)
  const tap = async (p, keys, o) => { for (const k of keys) await p.locator(K(k === '<' ? 'Backspace' : k)).first().click(o) }
  const mid = (p, k) => p.locator(K(k)).first().evaluate((e) => { const b = e.getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 } })
  const off = (p, k) => p.locator(K(k)).first().getAttribute('aria-disabled').then((x) => x === 'true')
  const on = (p) => p.evaluate(() => document.activeElement?.dataset?.glassKey ?? document.activeElement?.tagName)
  const parts = [
    async (s) => {
      let p = await open('number-keypad/Basic', { nogl: true })
      ok('empty: nothing to delete', await off(p, 'Backspace') && await v(p) === '')
      await tap(p, '007'); s = await v(p); ok('mouse: each once, zeros in front stay', s === '007' && is(await log(p, 'said'), ['0', '00', '007']), J([s, await log(p, 'said')]))
      await tap(p, '<'); ok('deleted', await v(p) === '00')
      ok('the focus is on what was pressed, with no ring', await on(p) === 'Backspace' && await p.evaluate(() => !document.activeElement.matches(':focus-visible')))
      await p.keyboard.type('48'); await p.keyboard.type('3'); await p.keyboard.press('Backspace'); await p.keyboard.type('x.'); s = await v(p); ok('typed on: digits only', s === '0048', s)
      await p.keyboard.down('5'); s = await p.locator(K(5)).getAttribute('data-down'); ok('its key goes down with the real one', s === ''); await p.keyboard.up('5'); ok('and up', await p.locator(K(5)).getAttribute('data-down') === null)
      await p.keyboard.press('Control+1'); ok('a shortcut is not a digit', await v(p) === '00485', await v(p))
      // a press that leaves
      let a = await mid(p, 1); await p.mouse.move(a.x, a.y); await p.mouse.down(); await p.mouse.move(a.x, a.y - 300); await p.mouse.up(); let b = await mid(p, 2); await p.mouse.move(a.x, a.y); await p.mouse.down(); await p.mouse.move(b.x, b.y); await p.mouse.up(); s = await v(p); ok('let go of somewhere else, or on another key: no press', s === '00485', s)
      await p.mouse.click(a.x, a.y, { button: 'right' }); ok('nor the right button', await v(p) === '00485')
      // held
      await tap(p, '123456789'); a = await mid(p, 'Backspace'); await p.mouse.move(a.x, a.y); await p.mouse.down(); await settle(p, 300); s = await v(p); ok('held: nothing yet', s.length === 14, s); await settle(p, 400); s = (await v(p)).length; ok('then it runs', s < 13 && s > 4, s); await p.mouse.up(); s = await v(p); await settle(p, 250); ok('and stops', await v(p) === s, s)
      await p.mouse.down(); await settle(p, 2000); ok('to nothing, and rests there', await v(p) === ''); await p.mouse.up(); await tap(p, '1'); ok('goes on', await v(p) === '1')
      await tap(p, '23456'); await p.mouse.move(a.x, a.y); await p.mouse.down(); await settle(p, 480); await p.mouse.move(a.x, a.y + 200); await settle(p, 100); s = await v(p); await settle(p, 300); ok('off the key: it runs no longer', await v(p) === s && s.length < 6, s); await p.mouse.up()
      await p.locator(K(3)).evaluate((e) => e.click()); ok('a screen reader\'s press', (await v(p)) === s + '3')
      // arrows
      await p.locator(K(1)).focus(); s = []; for (const k of ['ArrowRight', 'ArrowDown', 'ArrowDown', 'ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft', 'ArrowDown', 'End', 'ArrowDown', 'Home', 'ArrowUp']) { await p.keyboard.press(k); s.push(await on(p)) } ok('the arrows', is(s, ['2', '5', '8', '0', 'Backspace', '9', '8', '0', 'Backspace', 'Backspace', '1', '1']), J(s))
      s = await v(p); await p.keyboard.press('Enter'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('Space'); ok('Enter and Space press', await v(p) === s + '12', await v(p))
      s = await p.locator('[data-glass-key]').evaluateAll((l) => l.filter((e) => e.tabIndex === 0).length); ok('one tab stop', s === 1, s)
      s = await p.evaluate(() => [...document.querySelectorAll('[data-glass-key]')].map((e) => e.getAttribute('aria-label') ?? e.textContent).join()); ok('names', s === '1,2,3,4,5,6,7,8,9,0,Delete', s); await p.done()
      p = await open('number-keypad/Basic', { nogl: true, dir: 'rtl', lang: 'ar-EG' }); s = await p.locator('[data-glass-key]').allTextContents(); ok('the digits of the language', s[0] === '١' && s[9] === '٠', J(s)); ok('from the left', (await mid(p, 1)).x < (await mid(p, 3)).x); await tap(p, '12'); await p.locator(K(1)).evaluate((e) => e.dispatchEvent(new KeyboardEvent('keydown', { key: '٣', bubbles: true, cancelable: true }))); await p.keyboard.type('4'); s = await v(p); ok('and what you get is 0 to 9', s === '1234', s); await p.locator(K(1)).focus(); await p.keyboard.press('ArrowRight'); ok('the right arrow goes right', await on(p) === '2'); await p.done()
    },
    async (s) => {
      let p = await open('number-keypad/Pin', { nogl: true }); await tap(p, '1234'); ok('whole: told once', is(await log(p, 'done'), ['1234'])); ok('no more digits, but it can be deleted', await off(p, 5) && !(await off(p, 'Backspace')))
      await p.locator(K(5)).click({ force: true }); await p.keyboard.type('6'); ok('nor are they written', await v(p) === '1234' && (await log(p, 'said')).length === 4); await tap(p, '<9'); ok('whole again: told again', is(await log(p, 'done'), ['1234', '1239'])); await p.done()
      p = await open('number-keypad/Decimal', { nogl: true }); const from = async (keys) => { await p.locator(K(1)).focus(); for (let i = 0; i < 12; i++) await p.keyboard.press('Backspace'); await p.keyboard.type(keys); return v(p) }
      for (const [k, want] of [['0', '0'], ['00', '0'], ['05', '5'], ['.', '0'], ['.5', '0.5'], ['0.05', '0.05'], ['1.234', '1.23'], ['1..2', '1.2'], ['1234567', '12345'], ['12345.67', '12345.67'], ['12,5', '12.5'], ['12.', '12']]) { s = await from(k); ok(`amount ${k}`, s === want, s) }
      s = (await log(p, 'said')).at(-1); ok('told as it is written', s === '12.', s); ok('one point', await off(p, '.')); await from('1.23'); ok('no third place', await off(p, 4)); ok('an amount is never complete', !(await log(p, 'done')).length); await p.done()
      p = await open('number-keypad/Decimal', { nogl: true, lang: 'de' }); ok('the point of the language', (await p.locator(K('.')).textContent()) === ','); await p.done()
      p = await open('number-keypad/Whole', { nogl: true }); ok('no places: no point', await p.locator(K('.')).count() === 0); await tap(p, '05'); ok('and no zero in front', await v(p) === '5'); await p.done()
      p = await open('number-keypad/Phone', { nogl: true }); await tap(p, '+1'); ok('plus only in front', await off(p, '+')); await tap(p, '5550123456'); ok('the plus is no digit', await v(p) === '+15550123456' && (await log(p, 'done')).length === 1, await v(p)); s = await p.locator(K(2)).evaluate((e) => e.innerText.replace(/\s+/g, ' ')); ok('letters', s === '2 ABC', s); await p.done()
    },
    async (s) => {
      let p = await open('number-keypad/InForm', { nogl: true }); const send = () => p.locator('text=Save').click()
      await send(); ok('nothing written: held back, and the first key has the focus', !(await log(p, 'sent')).length && await on(p) === '1', await on(p)); await settle(p, 400); ok('and it says why', await p.locator('text=Enter an amount.').nth(1).isVisible())
      ok('named by its Field', await p.evaluate(() => { const g = document.querySelector('[role=group]'), l = document.querySelector('label'); return g.getAttribute('aria-labelledby') === l.id && !g.hasAttribute('aria-label') }))
      await tap(p, '12.'); await settle(p, 30); await send(); s = await log(p, 'sent'); ok('sent once, without its last point; no key sends it', is(s, [[['amount', '12']]]), J(s)); s = [await log(p, 'inputs'), await log(p, 'changes')].map((x) => x.length); ok('the form hears of every press', s[0] === 3 && s[1] === 3, J(s))
      const n = (await log(p, 'said')).length; await p.locator('text=Reset').click(); await settle(p, 60); ok('reset: empty, and not told', await v(p) === '' && (await log(p, 'said')).length === n); await tap(p, '7'); ok('goes on', await v(p) === '7')
      await p.locator(K(7)).focus(); await p.evaluate(() => window.shut(true)); await settle(p, 60); ok('off with its Field', await p.locator('[data-glass-key]:disabled').count() === 12); await p.evaluate(() => window.shut(false)); await settle(p, 60); ok('on again: the focus is where it was', await on(p) === '7', await on(p)); await p.done()
      p = await open('number-keypad/InForm', { nogl: true }); await p.locator('label').click(); ok('its label leads to the keys', /^\d$/.test(await on(p)), await on(p)); await p.done()
      p = await open('number-keypad/Refusing', { nogl: true }); await tap(p, '7'); await settle(p, 400); ok('refused: not written, not sent', await v(p) === '12', await v(p)); await tap(p, '3'); await settle(p, 30); ok('and the next is', await v(p) === '123' && (await log(p, 'said')).at(-1) === '123'); for (const [x, want] of [[null, ''], ['9', '9'], [45, '45']]) { await p.evaluate((x) => window.set(x), x); ok(`value ${x}`, await v(p) === want, await v(p)) } await p.done()
      p = await open('number-keypad/Late', { nogl: true }); await tap(p, '1'); await p.keyboard.type('23456', { delay: 15 }); ok('80 ms late: written at once', await v(p) === '123456', await v(p)); await settle(p, 500); ok('and all of it is kept', await v(p) === '123456' && await p.locator('output').textContent() === '123456')
      let a = await mid(p, 'Backspace'); await p.mouse.move(a.x, a.y); await p.mouse.down(); await settle(p, 580); await p.mouse.up(); s = await v(p); await settle(p, 500); ok('held, 80 ms late', s.length < 5 && await v(p) === s && await p.locator('output').textContent() === s, s); await p.done()
    },
    async (s) => {
      let p = await open('number-keypad/Beside', { nogl: true }); await p.locator('input').first().focus(); await tap(p, '12'); ok('whoever writes in a field stays in it', await on(p) === 'INPUT' && await p.locator('input').first().inputValue() === '12'); await p.keyboard.type('3'); await tap(p, '4'); ok('both write the same text', await p.locator('input').first().inputValue() === '1234', await p.locator('input').first().inputValue()); await p.locator('text=Help').click(); ok('the corner is yours', (await log(p, 'corner')).length === 1 && await v(p) === '1234'); await p.done()
      p = await open('number-keypad/Own', { nogl: true }); s = await p.evaluate(() => { const g = document.querySelector('#mine'), k = g.querySelector('[data-glass-key]'), c = getComputedStyle(g); return { h: g.offsetHeight, w: g.offsetWidth, r: c.borderRadius, k: k.offsetHeight, x: g.dataset.x, a: g.getAttribute('aria-label'), el: window.el === g, over: g.scrollHeight <= g.clientHeight, t: g.style.marginTop } }); ok('your size, corners, name, ref', s.h === 320 && s.w === 320 && s.r === '16px' && s.k > 60 && s.x === '1' && s.a === 'Mine' && s.el && s.over && s.t === '1px', J(s))
      await p.locator(K(1)).first().focus(); await p.keyboard.press('1'); ok('your handler too', (await log(p, 'keys')).length === 1 && await v(p) === '1'); await p.done()
      // fingers
      p = await open('number-keypad/Basic', { nogl: true, touch: true, width: 390 }); const c = await p.context().newCDPSession(p), T = (type, ...pts) => c.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([m, id]) => ({ x: m.x, y: m.y, id })) }), [k1, k2, k3] = [await mid(p, 1), await mid(p, 5), await mid(p, 9)]
      await p.touchscreen.tap(k1.x, k1.y); await settle(p, 60); ok('a tap: once', await v(p) === '1', await v(p))
      await T('touchStart', [k1, 0]); await T('touchStart', [k1, 0], [k2, 1]); await T('touchMove', [k2, 1]); await T('touchStart', [k2, 1], [k3, 2]); await T('touchMove', [k3, 2]); await T('touchEnd'); await settle(p, 100); s = await v(p); ok('two thumbs, one before the other lifts: all three', s === '1159', s)
      await T('touchStart', [k1, 0]); for (let i = 1; i < 8; i++) await T('touchMove', [{ x: k1.x, y: k1.y + i * 20 }, 0]); await T('touchEnd'); await settle(p, 100); ok('slid off: nothing', await v(p) === s); await p.done()
      p = await open('number-keypad/Goes', { nogl: true, touch: true, width: 390 }); for (const k of [5, 5]) { const m = await mid(p, k); await p.touchscreen.tap(m.x, m.y) } await settle(p, 400); ok('it went with its last digit, and nothing under it was pressed', !(await log(p, 'under')).length && await p.locator('[data-glass-key]').count() === 0); await p.done()
      // the words on it, light and dark
      for (const [theme, reduced] of [['light', false], ['dark', true]]) { p = await open('number-keypad/Many', { theme, reduced, width: 1100 }); s = await p.evaluate(() => { const g = [...document.querySelectorAll('[data-glass-panel]')]; return g.map((e) => [e.offsetWidth, e.offsetHeight, e.querySelector('[data-glass-key]').offsetHeight, e.getAttribute('data-glass-tone'), getComputedStyle(e.querySelector('[data-glass-key="1"]')).color]) }); ok(`${theme}: 40, 48 and 64 px, and words of the glass's tone`, is(s.map((x) => x[2]), [40, 48, 64]) && s.every((x) => (theme === 'dark') === /25[05]|1\)|lab\(100|oklch\((1|0\.9)/.test(x[4])), J(s)); if (reduced) { await p.keyboard.press('Tab'); await p.keyboard.down('2'); await settle(p, 200); s = await p.locator(K(2)).first().evaluate((e) => getComputedStyle(e).scale); ok('reduced motion: nothing gets smaller', s === '1' || s === 'none', s) } await p.done() }
      p = await open('number-keypad/Many', { nogl: true, width: 320 }); s = await p.evaluate(() => [document.documentElement.scrollWidth, ...[...document.querySelectorAll('[data-glass-panel]')].map((e) => e.offsetWidth)]); ok('320 px: no wider than the page', s[0] <= 320, J(s)); await p.done()
    },
  ]
  await Promise.all(parts.map((f, i) => f().catch((e) => ok(`part ${i + 1} ran to the end`, false, e.message.slice(0, 500)))))
}
