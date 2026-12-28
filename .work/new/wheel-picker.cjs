// Wheel Picker: what it holds, shows, says and sends is one thing at every moment, however it is turned.
module.exports = async ({ open, ok, settle }) => {
  const W = '[data-wheel]'
  /** What stands in the band, what is read out and what a form would send, of the nth wheel. */
  const now = (p, n = 0) => p.evaluate(([W, n]) => {
    const w = document.querySelectorAll(W)[n], box = w.getBoundingClientRect(), mid = box.top + box.height / 2
    const rows = [...w.querySelectorAll('[data-wheel-window] > span')].filter((r) => r.textContent && +r.style.opacity > 0).map((r) => [Math.abs(r.getBoundingClientRect().top + r.getBoundingClientRect().height / 2 - mid), r.textContent]).sort((a, b) => a[0] - b[0])
    const chosen = w.querySelector('[role=option][aria-selected=true]'), active = document.getElementById(w.getAttribute('aria-activedescendant'))
    return { seen: rows[0]?.[1], off: Math.round((rows[0]?.[0] ?? 0) * 10) / 10, said: chosen?.textContent, active: active?.textContent, pos: +chosen?.getAttribute('aria-posinset') || 0, input: w.querySelector('input').value, name: w.querySelector('input').name }
  }, [W, n])
  const seen = async (p, n) => (await now(p, n)).seen
  const log = (p, name) => p.evaluate((n) => window[n] ?? [], name)
  const box = (p, n = 0) => p.locator(W).nth(n).boundingBox()
  const drag = async (p, dy, { n = 0, steps = 10, hold = 90, up = true } = {}) => {
    const b = await box(p, n), x = b.x + b.width / 2, y = b.y + b.height / 2
    await p.mouse.move(x, y); await p.mouse.down()
    for (let i = 1; i <= steps; i++) await p.mouse.move(x, y + (dy * i) / steps)
    if (hold) await settle(p, hold)
    if (up) await p.mouse.up()
  }
  const all = (s, v) => s.seen === v && s.said === v && s.active === v && s.off < 1

  // (Three pages at a time.)
  const parts = [
    async (p, b, s, n) => {
      p = await open('wheel-picker/Own', { nogl: true }); b = await p.locator('[data-wheels]').boundingBox()
      await p.mouse.move(b.x + 12, b.y + b.height / 2); await p.mouse.down(); await p.mouse.move(b.x + 12, b.y + b.height / 2 - 42, { steps: 8 }); await settle(p, 90); await p.mouse.up(); await settle(p, 900)
      ok('wider than its words: it turns wherever the band is touched', all(await now(p), 'Small'), JSON.stringify(await now(p))); await p.done()
      p = await open('wheel-picker/Three', { nogl: true }); s = await p.evaluate(() => [...document.querySelectorAll('[data-wheel-window] > span')].filter((r) => r.textContent && +r.style.opacity).some((r) => r.scrollWidth > r.clientWidth)); ok('three with little room: the units give way, not the numbers', !s && await p.evaluate(() => document.querySelector('[data-wheels]').offsetWidth <= 264))
      const cut = () => p.evaluate(() => [...document.querySelectorAll('[data-wheel] > span[aria-hidden]:not([data-wheel-unit]) span')].filter((r) => { if (!r.textContent || r.children.length) return false; const text = document.createRange(); text.selectNodeContents(r); return text.getBoundingClientRect().width > r.getBoundingClientRect().width + 0.005 }).map((r) => r.textContent + ' ' + (r.closest('[data-at]')?.dataset.at ?? '')))
      const torn = () => p.evaluate(() => [...document.querySelectorAll('[data-wheel-unit]')].map((u) => { const t = [...u.children].at(-1) ?? u, a = u.getBoundingClientRect(), b = t.getBoundingClientRect(); return t === u && u.scrollWidth > u.clientWidth ? 'torn' : b.top >= a.bottom - 1 ? 'gone' : b.right <= a.right + 0.5 && b.left >= a.left - 0.5 ? 'whole' : 'torn' }))
      s = await torn(); ok('and a unit is there whole or not at all', s.length === 3 && !s.includes('torn'), s.join()); await p.done()
      p = await open('wheel-picker/Three', { nogl: true, width: 1000 }); await p.evaluate(() => { document.querySelector('[data-wheels]').parentElement.style.width = '304px' }); await settle(p, 200); s = await torn(); ok('three wheels on a small phone keep their units', s.join() === 'whole,whole,whole', s.join()); await p.done()
      p = await open('wheel-picker/Years', { nogl: true }); s = await cut(); ok('no year is cut at its own width', !s.length, s.join()); await p.done()
      p = await open('wheel-picker/Tight', { nogl: true, height: 1400 }); s = await cut(); n = await torn(); ok('beside wheels with units, one without loses no figure', !s.length && !n.includes('torn') && n.length === 10, JSON.stringify([s, n])); await p.done()
      p = await open('wheel-picker/Refs', { nogl: true }); const refs = () => p.evaluate(() => window.refs.length); s = await refs(); for (let i = 0; i < 3; i++) { await p.evaluate(() => draw()); await settle(p, 40) } ok('a ref of yours is called once, not at every render', s > 0 && (await refs()) === s && await p.getByRole('group', { name: 'Drawn 3' }).count() === 1, [s, await refs()].join()); await p.done()
      p = await open('wheel-picker/Seven', { nogl: true, width: 320 }); s = await p.evaluate(() => [document.documentElement.scrollWidth, ...[...document.querySelectorAll('[data-wheel]')].map((w) => Math.round(w.getBoundingClientRect().left))]); ok('seven wheels in 288 px: all in it, the page no wider', s[0] <= 320 && s[1] >= 16 && s[7] < 280, s.join()); await p.done()
      p = await open('wheel-picker/Stretched', { nogl: true }); ok('in a column it is as wide as its words', (await p.locator('[data-wheels]').boundingBox()).width < 200); await p.done()
    },
    async (p, b, s, n) => {
      p = await open('wheel-picker/Basic', { nogl: true })
      await settle(p, 1500)
      ok('starts at its value', all(await now(p), 'Medium'), JSON.stringify(await now(p)))
      ok('nothing said by the way in', (await log(p, 'said')).length === 0)
      // The mouse
      await drag(p, -42); await settle(p, 900)
      ok('a drag of one row up brings the next', all(await now(p), 'Large'), JSON.stringify(await now(p)))
      await drag(p, -400); await settle(p, 1200)
      ok('past the last it stretches and comes back', all(await now(p), 'Extra large'))
      b = await box(p)
      await p.mouse.click(b.x + b.width / 2, b.y + b.height / 2 - 34); await settle(p, 900)
      ok('a tap above the band turns that entry in', all(await now(p), 'Large'))
      ok('each told once', JSON.stringify(await log(p, 'said')) === '["Large","Extra large","Large"]', JSON.stringify(await log(p, 'said')))
      ok('a press focuses it, without the ring', await p.evaluate((W) => document.activeElement.matches(W) && getComputedStyle(document.activeElement).outlineStyle === 'none', W))
      await drag(p, 60, { steps: 3, hold: 0 }); await settle(p, 1600)
      ok('a flick glides further than the finger', ['Extra small', 'Small'].includes(await seen(p)), await seen(p))
      await p.mouse.move(b.x + 20, b.y + 100); for (let i = 0; i < 4; i++) { await p.mouse.wheel(0, 60); await settle(p, 30) } await settle(p, 900)
      ok('the mouse\'s wheel turns it, to its end', all(await now(p), 'Extra large') || all(await now(p), 'Large'), await seen(p))
      // The keyboard
      const key = async (k, v, what = k) => { await p.keyboard.press(k); await settle(p, 700); ok(`${what} → ${v}`, all(await now(p), v), JSON.stringify(await now(p))) }
      await key('Home', 'Extra small'); await key('ArrowUp', 'Extra small', 'ArrowUp at the first'); await key('ArrowDown', 'Small'); await key('End', 'Extra large'); await key('PageUp', 'Extra small'); await key('PageDown', 'Extra large'); await key('m', 'Medium')
      ok('the ring with the keys', await p.evaluate(() => getComputedStyle(document.activeElement).outlineStyle === 'solid'))
      await settle(p, 1100); for (let i = 0; i < 4; i++) await p.keyboard.press('ArrowUp'); await p.keyboard.press('ArrowDown')
      ok('quick keys count from where it is going, and are true at once', (await now(p)).said === 'Small', JSON.stringify(await now(p)))
      await settle(p, 900); ok('and it stands there', all(await now(p), 'Small'))
      // Escape, a second finger, a cancel
      await drag(p, -84, { up: false }); await p.keyboard.press('Escape'); await settle(p, 900); await p.mouse.up(); await settle(p, 300)
      ok('Escape in a drag puts it back', all(await now(p), 'Small'))
      n = (await log(p, 'said')).length
      await drag(p, -42, { up: false }); await p.evaluate((W) => document.querySelector(W).dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true, pointerId: 7, clientY: 0, button: 0 })), W); await p.mouse.up(); await settle(p, 900)
      ok('a second finger does not take it over', all(await now(p), 'Medium') && (await log(p, 'said')).length === n + 1)
      // Caught while it glides: no jump
      const jump = await p.evaluate(async (W) => { const w = document.querySelector(W), y = () => w.querySelector('[data-wheel-window] > span').getBoundingClientRect().top; w.focus(); w.dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true, cancelable: true })); let last = y(), most = 0; for (let i = 0; i < 30; i++) { await new Promise(requestAnimationFrame); if (i === 6) w.dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true, cancelable: true })); const at = y(); if (at && last && Math.abs(at - last) < 150) most = Math.max(most, Math.abs(at - last)); last = at } return most }, W)
      ok('turned round in the middle it goes on from where it is', jump < 40, String(jump)); await settle(p, 600)
      ok('one tab stop', await p.evaluate(() => document.querySelectorAll('[tabindex="0"]').length) === 1)
      await p.evaluate(() => mount(false)); await settle(p, 100); await p.done()

      // Interrupted by going away
    },
    async (p, b, s, n) => {
      p = await open('wheel-picker/Changing', { nogl: true })
      await drag(p, -30, { up: false }); await p.evaluate(() => there(false)); await p.mouse.up(); await settle(p, 200); await p.evaluate(() => there(true)); await settle(p, 200)
      ok('gone in the middle of a drag and back', all(await now(p), 'Letter c'))
      await p.evaluate(() => list(['c', 'z', 'b'])); await settle(p, 50)
      ok('the list in another order: the same value, at once', all(await now(p), 'Letter c') && (await now(p)).input === 'c', JSON.stringify(await now(p)))
      await p.evaluate(() => list([])); await settle(p, 100)
      ok('emptied: nothing seen, nothing sent', !(await now(p)).seen && !(await now(p)).name && (await now(p)).input === '')
      await p.evaluate(() => list(['a', 'b', 'c'])); await settle(p, 100)
      ok('filled again: its value is back', all(await now(p), 'Letter c'))
      await p.evaluate(() => list(['a', 'b'])); await settle(p, 300)
      ok('its value gone from the list: the nearest is it, and you are told', all(await now(p), 'Letter b') && (await now(p)).input === 'b' && (await log(p, 'said')).at(-1) === 'b', JSON.stringify([await now(p), await log(p, 'said')]))
      await drag(p, 42, { up: false }); await p.evaluate(() => list(['q', 'r', 's', 't'])); await settle(p, 50); await p.mouse.up(); await settle(p, 900)
      s = await now(p); ok('another list in the middle of a drag: what stands is what is held', s.seen === s.said && s.input === s.seen?.slice(7) && s.off < 1, JSON.stringify(s))
      await p.done()
    },
    async (p, b, s, n) => {
      p = await open('wheel-picker/Two', { nogl: true })
      await p.locator(W).first().focus(); await p.keyboard.press('ArrowRight')
      ok('Right goes to the next wheel', await p.evaluate(() => document.activeElement.getAttribute('aria-label')) === 'Minutes')
      await p.keyboard.press('End'); await settle(p, 900); await p.keyboard.press('ArrowDown'); await settle(p, 700)
      ok('a wheel that goes round: after the last the first', all({ ...(await now(p, 1)), said: '0', active: '0' }, '0') && (await now(p, 1)).said === '0 min', JSON.stringify(await now(p, 1)))
      await p.keyboard.press('ArrowUp'); await settle(p, 700); ok('and back', (await now(p, 1)).said === '55 min' && (await seen(p, 1)) === '55')
      ok('the other one stood still', (await now(p, 0)).said === '2 hours')
      await drag(p, -900, { n: 1, steps: 30 }); await settle(p, 1200); s = await now(p, 1); ok('round and round by the finger', s.said === `${s.seen} min` && s.off < 1, JSON.stringify(s))
      await p.keyboard.press('ArrowLeft'); await p.keyboard.press('1'); await p.keyboard.press('7'); await settle(p, 900)
      ok('digits go to their entry', (await now(p, 0)).said === '17 hours', (await now(p, 0)).said)
      await p.done()
    },
    async (p, b, s, n) => {
      p = await open('wheel-picker/Off', { nogl: true })
      ok('begins at the first that can be chosen', all(await now(p), 'Entry b'))
      await p.locator(W).first().focus(); await p.keyboard.press('ArrowDown'); await settle(p, 700); ok('the keys step over what can\'t', all(await now(p), 'Entry e'))
      await p.keyboard.press('Home'); await settle(p, 700); ok('Home: the first that can', all(await now(p), 'Entry b'))
      await drag(p, -42); await settle(p, 900); s = await now(p); ok('a drag comes to rest beside it', ['Entry b', 'Entry e'].includes(s.seen) && all(s, s.seen), s.seen)
      await drag(p, -42, { n: 1 }); await settle(p, 900); ok('all off: nothing chosen, nothing said', (await log(p, 'all')).length === 0 && !(await now(p, 1)).said && (await now(p, 1)).off < 1)
      await drag(p, -84, { n: 2, up: false }); await p.evaluate(() => off(true)); await p.mouse.up(); await settle(p, 900)
      ok('turned off in the middle of a drag: back, nothing said', all(await now(p, 2), 'Extra small') && (await log(p, 'turned')).length === 0)
      ok('off: no tab stop, and says so', await p.evaluate((W) => { const w = document.querySelectorAll(W)[2]; return w.tabIndex === -1 && w.getAttribute('aria-disabled') === 'true' }, W))
      await drag(p, -84, { n: 3 }); await p.locator(W).nth(3).focus(); await p.keyboard.press('ArrowDown'); await settle(p, 600)
      ok('read-only: focused, read, not turned', all(await now(p, 3), 'Small') && (await log(p, 'read')).length === 0)
      await p.done()
    },
    async (p, b, s, n) => {
      p = await open('wheel-picker/Twice', { nogl: true })
      await p.locator(W).focus(); for (let i = 0; i < 3; i++) await p.keyboard.press('ArrowDown'); await settle(p, 800)
      ok('two entries of one value: it stays at the one it went to', (await now(p)).pos === 4 && (await seen(p)) === 'same', JSON.stringify(await now(p)))
      await p.done()

      // Forms
    },
    async (p, b, s, n) => {
      p = await open('wheel-picker/None', { nogl: true })
      s = await now(p); ok('null: an entry stands there, none is chosen', s.seen === 'Extra small' && !s.said && s.input === '' && !s.name)
      await p.getByText('Save').click(); await settle(p, 500)
      ok('required: not sent, focus on the wheel, the message shows', (await log(p, 'sent')).length === 0 && await p.evaluate((W) => document.activeElement.matches(W), W) && await p.locator('span', { hasText: 'Choose a size.' }).first().isVisible())
      ok('named by the Field', (await p.getByRole('listbox', { name: 'Size' }).count()) === 1)
      await p.keyboard.press('Enter'); await settle(p, 400); ok('Enter takes what stands there, and does not send', all(await now(p), 'Extra small') && (await log(p, 'sent')).length === 0)
      await p.getByText('Reset').click(); await settle(p, 200); ok('reset: none again, without a word', !(await now(p)).said && (await log(p, 'said')).length === 1)
      b = await box(p); await p.mouse.click(b.x + b.width / 2, b.y + b.height / 2); await settle(p, 500); ok('a tap on it takes it too', all(await now(p), 'Extra small'))
      await p.getByText('Save').click(); await settle(p, 200); ok('sent once', JSON.stringify(await log(p, 'sent')) === '[[["size","Extra small"]]]', JSON.stringify(await log(p, 'sent')))
      await p.locator('label').click(); ok('a press on its label focuses it', await p.evaluate((W) => document.activeElement.matches(W), W))
      await p.done()
    },
    async (p, b, s, n) => {
      p = await open('wheel-picker/InForm', { nogl: true })
      await drag(p, -84, { steps: 4, hold: 0 }); await p.getByText('Save').click(); await settle(p, 1500)
      s = await now(p)
      ok('a flick right before Save is in what is sent', (await log(p, 'sent'))[0].hours === s.input && s.input !== '2', JSON.stringify([await log(p, 'sent'), s]))
      ok('the form hears of it, with the new value', (await log(p, 'changes')).at(-1)?.hours === s.input, JSON.stringify(await log(p, 'changes')))
      await p.evaluate(() => { document.activeElement.blur(); window.sent = [] }); n = await p.locator(W).first().boundingBox(); await p.mouse.move(n.x + n.width / 2, n.y + n.height / 2); await p.mouse.wheel(0, 120); await settle(p, 60); await p.getByText('Save').click(); await settle(p, 1200); b = await now(p); ok('turned with the mouse wheel and Save at once, never focused: sent as it lands', (await log(p, 'sent'))[0].hours === b.input && b.input !== s.input, JSON.stringify([await log(p, 'sent'), b]))
      n = (await log(p, 'hours')).length; await p.getByText('Reset').click(); await settle(p, 60)
      ok('reset: back at once, no callback', (await now(p)).input === '2' && (await now(p)).off < 1 && (await seen(p)) === '2' && (await log(p, 'hours')).length === n, JSON.stringify(await now(p)))
      await p.evaluate(() => shut(true)); await settle(p, 100); await drag(p, -84); await settle(p, 600); ok('a fieldset turns it off', (await now(p)).input === '2' && await p.evaluate((W) => document.querySelector(W).tabIndex, W) === -1)
      await p.evaluate(() => shut(false)); await settle(p, 100); await drag(p, -42); await settle(p, 900); ok('and on again', (await now(p)).input === '3', (await now(p)).input)
      await p.done()

      // Whose value it is
    },
    async (p, b, s, n) => {
      p = await open('wheel-picker/Refusing', { nogl: true })
      await drag(p, -42); await settle(p, 1500); ok('refused: it turns back', all(await now(p), 'Medium') && (await now(p)).input === 'Medium', JSON.stringify(await now(p)))
      await p.keyboard.press('ArrowDown'); await settle(p, 1500); ok('and by a key', all(await now(p), 'Medium'))
      await p.evaluate(() => set('Extra small')); await settle(p, 900); ok('set from outside: it turns there, nothing said', all(await now(p), 'Extra small') && !(await log(p, 'said')).includes('Extra small'))
      await p.evaluate(() => set(null)); await settle(p, 100); ok('null from outside', !(await now(p)).said && (await now(p)).input === '')
      await p.evaluate(() => set('Nowhere')); await settle(p, 100); ok('a value that is not in the list: none', !(await now(p)).said && !(await now(p)).name)
      await p.evaluate(() => set(undefined)); await settle(p, 100); await p.evaluate(() => set('Small')); await settle(p, 900); ok('undefined and back', all(await now(p), 'Small'))
      await p.done()
    },
    async (p, b, s, n) => {
      for (const wait of [80, 2000]) {
        p = await open('wheel-picker/Late', { nogl: true }); await p.evaluate((w) => (window.wait = w), wait)
        await drag(p, -42); await settle(p, wait + 1800); ok(`an answer ${wait} ms late`, all(await now(p), 'Large'), JSON.stringify(await now(p))); await p.done()
      }
    },
    async (p, b, s, n) => {
      p = await open('wheel-picker/Many', { nogl: true })
      ok('ten thousand: only those near the band are in the page', await p.locator('[role=option]').count() === 9)
      await p.locator(W).focus(); await p.keyboard.press('End'); await settle(p, 900); ok('to the last', all(await now(p), '9999')); await p.done()
    },
    async (p, b, s, n) => {
      p = await open('wheel-picker/One', { nogl: true }); await drag(p, -300); await settle(p, 900); ok('one entry: it comes back', all(await now(p), 'Only') && (await log(p, 'said')).length === 0); await p.done()
    },
    async (p, b, s, n) => {
      p = await open('wheel-picker/Empty', { nogl: true }); await drag(p, -100); await p.mouse.wheel(0, 100); await p.keyboard.press('ArrowDown'); await p.keyboard.press('End'); await settle(p, 300); ok('none: nothing breaks', !(await now(p)).seen); await p.done()
    },
    async (p, b, s, n) => {
      p = await open('wheel-picker/Long', { nogl: true, width: 320 }); ok('very long words are cut, and the page is no wider', await p.evaluate(() => document.documentElement.scrollWidth) <= 320 && (await box(p)).width <= 300); await p.done()
    },
    async (p, b, s, n) => {
      p = await open('wheel-picker/Rtl', { nogl: true }); await p.locator(W).first().focus(); await p.keyboard.press('ArrowLeft'); ok('right to left: Left is the next', await p.evaluate(() => document.activeElement.getAttribute('aria-label')) === 'Second'); await p.done()
    },
    async (p, b, s, n) => {
      p = await open('wheel-picker/Own', { nogl: true }); await p.locator(W).focus(); await p.keyboard.press('ArrowDown'); await settle(p, 200)
      ok('what is yours arrives', await p.evaluate(() => { const r = window.root, l = document.querySelector('[data-wheel]'); return r.dataset.mine === '' && r.offsetWidth === 320 && r.style.marginTop === '3px' && l.id === 'mine' && l.getAttribute('aria-describedby') === 'hint' && window.keys.length === 1 && l.getAttribute('aria-label') === 'Own' })); await p.done()
    },
    async (p, b, s, n) => {
      p = await open('wheel-picker/InDialog', { nogl: true }); await drag(p, -84, { up: false }); await p.keyboard.press('Escape'); await settle(p, 500); ok('Escape in a drag leaves the dialog open', await p.locator(W).isVisible() && (await log(p, 'opened')).length === 0); await p.mouse.up()
      await p.keyboard.press('Escape'); await settle(p, 600); ok('the next closes it', JSON.stringify(await log(p, 'opened')) === '[false]'); await p.done()

      // Finger
    },
    async (p, b, s, n) => {
      p = await open('wheel-picker/Basic', { nogl: true, touch: true, width: 390 }); await settle(p, 1500)
      b = await box(p); await p.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2 + 34); await settle(p, 900); ok('a finger\'s tap', all(await now(p), 'Large')); ok('44 px or more', b.width >= 44); await p.done()
      // Less motion
    },
    async (p, b, s, n) => {
      p = await open('wheel-picker/Basic', { nogl: true, reduced: true }); await p.locator(W).focus(); await p.keyboard.press('Home'); await settle(p, 60); s = await now(p); ok('less motion: it is there at once', all(s, 'Extra small'), JSON.stringify(s)); await p.done()
    },
    async (p, b, s, n) => {
      p = await open('wheel-picker/Two', { nogl: true, forced: true }); await p.locator(W).first().focus(); await p.keyboard.press('ArrowDown'); ok('forced colours: the band and the ring are seen', await p.evaluate(() => getComputedStyle(document.activeElement).outlineStyle === 'solid' && getComputedStyle(document.querySelector('[data-wheels] > div')).outlineStyle === 'solid')); await p.done()
    },
  ]
  await Promise.all([0, 1, 2].map(async () => { for (let part; (part = parts.shift()); ) await part() }))
  // With glass, so slow to draw: alone, after the rest
  let p, s
  for (const theme of ['light', 'dark']) { p = await open('wheel-picker/Wrong', { theme }); await p.getByText('Save').click(); await settle(p, 900); s = await p.evaluate(() => [getComputedStyle(document.querySelector('[data-wheel-window]')).color, document.querySelector('[data-glass-tone]')?.dataset.glassTone]); ok(`wrong on a ${theme} panel: red`, s[0] === (theme === 'light' ? 'rgb(255, 59, 48)' : 'rgb(255, 69, 58)') && s[1] === theme, JSON.stringify(s)); await p.done() }
}
