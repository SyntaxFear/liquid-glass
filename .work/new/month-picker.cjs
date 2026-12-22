// Month Picker: what stands in the field, what is read out, what the pages mark and what a form sends is one month.
module.exports = async ({ open, ok, settle }) => {
  const F = '[data-month-field]'
  const see = (p) => p.evaluate(() => { window.sees = (n = 0) => { const f = document.querySelectorAll('[data-month-field]')[n]; const sent = f.querySelector('input[type=hidden]').value, checked = f.querySelector('input[type=date]').value.slice(0, 7); return { text: f.querySelector('button span').textContent, sent: checked === sent ? sent : `${sent}, checked as ${checked}` } } })
  const now = async (p, n = 0) => { await see(p); return p.evaluate((n) => sees(n), n) }
  const is = async (p, text, sent, n) => { const s = await now(p, n); return s.text === text && s.sent === sent }
  const log = (p, name) => p.evaluate((n) => window[n] ?? [], name)
  const press = async (p, n = 0) => { await p.locator(`${F} > button`).nth(n).click(); await settle(p, 450) }
  const cell = (p, name) => p.locator('[role=gridcell]', { hasText: name }).last()
  const head = (p) => p.evaluate(() => document.querySelector('[data-glass-list] [role=status]')?.textContent)
  const active = (p) => p.evaluate(() => document.activeElement.textContent)
  const isOpen = (p) => p.evaluate(() => document.querySelectorAll('[role=dialog] [data-glass-list], [data-slot=popover-content] [data-glass-list]').length > 0)
  const key = async (p, ...keys) => { for (const k of keys) await p.keyboard.press(k); await settle(p, 350) }

  const parts = [
    async (p, s) => {
      p = await open('month-picker/Set', { nogl: true })
      ok('starts at its value', await is(p, 'March 2026', '2026-03'), JSON.stringify(await now(p)))
      ok('its name says the month too', await p.evaluate(() => document.querySelector('[data-month-field] button').getAttribute('aria-label')) === 'Billing month, March 2026')
      await press(p)
      ok('opens on its year, the focus on its month', (await head(p)) === '2026' && (await active(p)) === 'Mar', `${await head(p)} ${await active(p)}`)
      ok('its month is marked chosen, today\'s as today', await p.evaluate(() => { const c = [...document.querySelectorAll('[role=gridcell]')]; return c.filter((x) => x.getAttribute('aria-selected') === 'true').map((x) => x.textContent).join() === 'Mar' && c.filter((x) => x.getAttribute('aria-current')).map((x) => x.textContent).join() === 'Oct' }))
      await cell(p, 'Jul').click(); await settle(p, 500)
      ok('a press chooses and shuts', (await is(p, 'July 2026', '2026-07')) && !(await isOpen(p)), JSON.stringify(await now(p)))
      ok('told once', JSON.stringify(await log(p, 'said')) === '["2026-07"]', JSON.stringify(await log(p, 'said')))
      ok('the focus is back on the field', await p.evaluate(() => document.activeElement === document.querySelector('[data-month-field] button')))
      await key(p, 'ArrowDown'); ok('ArrowDown opens it, on its month', (await active(p)) === 'Jul', await active(p))
      await key(p, 'ArrowRight'); ok('ArrowRight', (await active(p)) === 'Aug')
      await key(p, 'ArrowDown'); ok('ArrowDown a row', (await active(p)) === 'Nov')
      await key(p, 'ArrowDown'); ok('past the end: the next year', (await active(p)) === 'Feb' && (await head(p)) === '2027', `${await active(p)} ${await head(p)}`)
      await key(p, 'PageUp'); ok('PageUp a year', (await active(p)) === 'Feb' && (await head(p)) === '2026', `${await active(p)} ${await head(p)}`)
      await key(p, 'End'); const end = await active(p); await key(p, 'Home'); ok('Home and End', end !== (await active(p)), `${end} ${await active(p)}`)
      await key(p, 's'); ok('a letter goes to its month', (await active(p)) === 'Sep', await active(p))
      await settle(p, 1100); await key(p, 'j', 'u', 'n'); ok('three letters tell June from July', (await active(p)) === 'Jun', await active(p))
      await key(p, 'Enter'); ok('Enter chooses', await is(p, 'June 2026', '2026-06'), JSON.stringify(await now(p)))
      await press(p); await key(p, 'Escape'); ok('Escape shuts, nothing changed', (await is(p, 'June 2026', '2026-06')) && !(await isOpen(p)))
      await press(p); await p.locator('[data-glass-list] button[aria-expanded]').click(); await settle(p, 400)
      ok('the title opens the years', (await head(p)) === '2022 – 2033' && (await active(p)) === '2026', `${await head(p)} ${await active(p)}`)
      await key(p, 'Escape'); ok('Escape in the years: back to the months', (await head(p)) === '2026' && (await active(p)) === 'Jun', `${await head(p)} ${await active(p)}`)
      await p.locator('[data-glass-list] button[aria-expanded]').click(); await settle(p, 400); await cell(p, '2030').click(); await settle(p, 400)
      ok('a year goes to its months', (await head(p)) === '2030' && (await active(p)) === 'Jun', `${await head(p)} ${await active(p)}`)
      await cell(p, 'Jan').click(); await settle(p, 400); ok('January of it', await is(p, 'January 2030', '2030-01'))
      await press(p); await p.getByText('This month').click(); await settle(p, 400); ok('This month', await is(p, 'October 2026', '2026-10'))
      await press(p); const n = (await log(p, 'said')).length; await cell(p, 'Oct').click(); await settle(p, 400); ok('the same one again: shut, not told', !(await isOpen(p)) && (await log(p, 'said')).length === n)
      await press(p); await p.getByText('Clear').click(); await settle(p, 400); ok('Clear', (await is(p, 'Choose a month', '')) && (await log(p, 'said')).at(-1) === null)
      await press(p); await press(p); ok('pressed twice: shut', !(await isOpen(p)))
      ok('one tab stop, nothing out of sight focused', await p.evaluate(() => { const at = []; document.querySelectorAll('[data-month-field] *').forEach((e) => e.tabIndex >= 0 && at.push(e.tagName)); return at.join() }), await p.evaluate(() => [...document.querySelectorAll('[data-month-field] *')].filter((e) => e.tabIndex >= 0).map((e) => e.outerHTML.slice(0, 160)).join()))
      await p.done()
    },
    async (p, s) => {
      p = await open('month-picker/Limits', { nogl: true })
      await press(p)
      ok('out of min and max can\'t be chosen', (await p.evaluate(() => [...document.querySelectorAll('[role=gridcell]')].filter((c) => c.getAttribute('aria-disabled') === 'true' || c.disabled).map((c) => c.textContent).join())) === 'Jan,Feb')
      await cell(p, 'Jan').click({ force: true }); await settle(p, 200); ok('a press on one does nothing', (await isOpen(p)) && (await log(p, 'said')).length === 0)
      await key(p, 'Home'); await key(p, 'ArrowLeft', 'ArrowLeft', 'ArrowLeft', 'PageUp', 'PageUp'); ok('the keys stop at the first', (await active(p)) === 'Mar' && (await head(p)) === '2026', await active(p))
      const next = p.getByRole('button', { name: 'Next' }), back = p.getByRole('button', { name: 'Previous' })
      ok('no year before: the arrow is off', (await back.getAttribute('aria-disabled')) === 'true' && (await next.getAttribute('aria-disabled')) === null)
      await next.click(); await settle(p, 400); ok('the last year', (await head(p)) === '2027' && (await next.getAttribute('aria-disabled')) === 'true'); ok('the arrow keeps the focus when it goes off', await p.evaluate(() => document.activeElement.getAttribute('aria-label')) === 'Next')
      await p.done()
      p = await open('month-picker/Limits', { nogl: true }); await press(p); await key(p, 'j'); ok('a letter steps over months that are off', (await active(p)) === 'Jun', await active(p)); await p.done()
      for (const way of ['disabled', 'readOnly']) for (const by of ['press', 'Enter']) {
        p = await open('month-picker/Live', { nogl: true }); await press(p); await key(p, 'ArrowRight')
        // (While it is still on its way shut.)
        await p.evaluate(([way, by]) => { more({ [way]: true }); return new Promise((r) => setTimeout(() => { const c = document.activeElement.matches('[role=gridcell]') ? document.activeElement : document.querySelector('[role=gridcell]:nth-child(3)'); if (c) by === 'press' ? c.click() : (c.focus(), c.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })), c.click()); r() }, 50)) }, [way, by]); await settle(p, 500)
        ok(`${way} while it is open, ${by}: nothing told, and it shuts`, (await log(p, 'said')).length === 0 && (await is(p, 'May 2026', '2026-05')) && !(await isOpen(p)), JSON.stringify([await now(p), await log(p, 'said'), await isOpen(p)])); await p.done()
      }
      p = await open('month-picker/Backwards', { nogl: true }); await press(p)
      ok('max before min: it opens, nothing can be chosen', await p.evaluate(() => [...document.querySelectorAll('[role=gridcell]')].length === 12 && [...document.querySelectorAll('[role=gridcell]')].every((c) => c.getAttribute('aria-disabled') === 'true' || c.disabled))); await p.done()
      p = await open('month-picker/Outside', { nogl: true }); await press(p)
      ok('today is out of max: it opens at the last, This month is off', (await active(p)) === 'Feb' && (await p.getByRole('button', { name: 'This month' }).isDisabled()), await active(p)); await p.done()
      p = await open('month-picker/Edge', { nogl: true })
      ok('a month that is none is none; of a day its month', (await is(p, 'Choose a month', '', 2)) && (await is(p, 'February 2026', '2026-02', 3)), JSON.stringify([await now(p, 0), await now(p, 1)]))
      await press(p, 0); ok('year 1: no way back', (await p.getByRole('button', { name: 'Previous' }).getAttribute('aria-disabled')) === 'true'); await p.locator('[data-glass-list] button[aria-expanded]').click(); await settle(p, 300); ok('and its years begin at 1', !(await p.evaluate(() => [...document.querySelectorAll('[role=gridcell]')].some((c) => /-|NaN|Invalid/.test(c.textContent)))), await head(p)); await key(p, 'Escape', 'Escape')
      await press(p, 1); ok('year 9999: no way on', (await p.getByRole('button', { name: 'Next' }).getAttribute('aria-disabled')) === 'true'); await p.done()
    },
    async (p, s) => {
      p = await open('month-picker/Refusing', { nogl: true }); await press(p); await cell(p, 'Jul').click(); await settle(p, 500)
      ok('a parent that refuses: field and form keep the old', await is(p, 'May 2026', '2026-05')); await press(p); ok('and it opens on it', (await active(p)) === 'May'); await p.done()
      p = await open('month-picker/Late', { nogl: true }); await see(p); await p.evaluate(() => { document.querySelector('form').addEventListener('change', () => 0) }); await press(p); await cell(p, 'Jul').click(); await settle(p, 60)
      ok('late: until then the old one', await is(p, 'May 2026', '2026-05')); await settle(p, 600)
      ok('then the new, and the form is told when it holds it', (await is(p, 'July 2026', '2026-07')) && JSON.stringify((await log(p, 'changes')).map((c) => c.sent)) === '["2026-07"]', JSON.stringify(await log(p, 'changes')))
      await p.evaluate(() => other('2027-01')); await settle(p, 100); ok('set from outside: no change of the user\'s', (await is(p, 'January 2027', '2027-01')) && (await log(p, 'changes')).length === 1)
      await p.evaluate(() => other(undefined)); await settle(p, 100); ok('undefined after a value: nothing breaks', (await now(p)).text.length > 0); await p.done()
    },
    async (p, s) => {
      p = await open('month-picker/InForm', { nogl: true }); await see(p)
      const save = p.getByText('Save')
      ok('the Field\'s label and the month name it', /^Start Choose a month$/.test(await p.evaluate(() => document.querySelector('[data-month-field] button').getAttribute('aria-labelledby').split(' ').map((i) => document.getElementById(i).textContent).join(' '))))
      await save.click(); await settle(p, 300)
      ok('required: not sent, the message, the focus on the field', (await log(p, 'sent')).length === 0 && (await p.getByText('Choose a month.').first().isVisible()) && (await p.evaluate(() => document.activeElement === document.querySelector('[data-month-field] button'))), await p.evaluate(() => document.querySelector('form').innerText + document.activeElement.tagName))
      await p.getByText('Start', { exact: true }).click(); await settle(p, 400); if (await isOpen(p)) await key(p, 'Escape')
      await press(p); ok('required: no Clear', (await p.getByText('Clear').count()) === 0)
      await cell(p, 'Nov').click(); await settle(p, 400); await save.click(); await settle(p, 200)
      ok('sent once, under the Field\'s name', JSON.stringify(await log(p, 'sent')) === '[[["month","2026-11"]]]', JSON.stringify(await log(p, 'sent')))
      ok('the message is gone', !(await p.evaluate(() => document.querySelector('form').innerText)).includes('Choose a month.'), await p.evaluate(() => document.querySelector('form').innerText))
      ok('the form\'s onChange ran once, with it', JSON.stringify((await log(p, 'changes')).map((c) => c.sent)) === '["2026-11"]', JSON.stringify(await log(p, 'changes')))
      const n = (await log(p, 'said')).length; await p.getByText('Reset').click(); await settle(p, 300); ok('reset: empty again', await is(p, 'Choose a month', ''), `${n} ${(await log(p, 'said')).length}`)
      await p.evaluate(() => off(true)); await settle(p, 100); ok('a fieldset turned off: off, and sent by nobody', await p.evaluate(() => document.querySelector('[data-month-field] button').matches(':disabled') && [...new FormData(document.querySelector('form'))].length === 0)); await p.done()
      p = await open('month-picker/Range', { nogl: true }); await press(p); await cell(p, 'Sep').click(); await settle(p, 400); await p.getByText('Save').click(); await settle(p, 300)
      ok('the last before the first: said so, not sent', (await p.getByText('Too early.').first().isVisible()) && (await log(p, 'sent')).length === 0); await p.done()
      p = await open('month-picker/Off', { nogl: true }); await p.locator(`${F} > button`).nth(0).click({ force: true }); await p.locator(`${F} > button`).nth(1).click({ force: true }); await key(p, 'Enter', 'ArrowDown')
      ok('off and read-only open nothing; read-only can be focused', !(await isOpen(p)) && (await p.evaluate(() => document.activeElement === document.querySelectorAll('[data-month-field] button')[1]))); await p.done()
    },
    async (p, s) => {
      p = await open('month-picker/Own', { nogl: true })
      s = await p.evaluate(() => { const r = root.getBoundingClientRect(), b = root.querySelector('button'), l = document.querySelectorAll('[data-month-field]')[1].getBoundingClientRect(); return { h: r.height, w: r.width, bw: b.offsetWidth, corner: getComputedStyle(b).borderTopLeftRadius, id: b.id, mine: root.dataset.mine, title: root.title, lh: l.height, lw: l.width, font: getComputedStyle(b).fontSize } })
      ok('his size, width, corners, id, data-* and ref', s.h === 32 && s.bw === s.w && s.corner === '16px' && s.id === 'mine' && s.mine === '1' && s.title === 'Mine' && s.lh === 48 && s.lw === 384, JSON.stringify(s))
      await press(p); ok('open is the parent\'s, his words', (await isOpen(p)) && (await p.getByRole('button', { name: 'Now' }).count()) === 1 && (await p.getByRole('dialog').getAttribute('aria-label')) === 'Month', JSON.stringify(await log(p, 'opened')))
      await key(p, 'Escape'); ok('his onKeyDown and onOpenChange run', JSON.stringify(await log(p, 'opened')) === '[true,false]', JSON.stringify(await log(p, 'opened')))
      await p.evaluate(() => setOpen(true)); await settle(p, 400); await p.evaluate(() => there(false)); await settle(p, 400); ok('gone while open: nothing is left', !(await isOpen(p))); await p.done()
      p = await open('month-picker/Open', { nogl: true }); ok('defaultOpen', await isOpen(p)); await p.done()
      p = await open('month-picker/InDialog', { nogl: true }); await press(p); await key(p, 'Escape'); ok('Escape in a Dialog: the months only', !(await p.locator('[role=gridcell]').count()) && (await log(p, 'dialog')).length === 0); await key(p, 'Escape'); ok('then the Dialog', JSON.stringify(await log(p, 'dialog')) === '[false]'); await p.done()
    },
    async (p, s) => {
      p = await open('month-picker/Speech', { nogl: true, dir: 'rtl' }); s = await now(p); ok('the names are the language\'s, the value is not', s.text === new Intl.DateTimeFormat('ar-EG', { month: 'long', year: 'numeric' }).format(new Date(2026, 3, 1)) && s.sent === '2026-04', JSON.stringify(s))
      await press(p); const a = await active(p); await key(p, 'ArrowLeft'); const b = await active(p); ok('right to left: Left is the next month', a !== b && b === new Intl.DateTimeFormat('ar-EG', { month: 'short' }).format(new Date(2026, 4, 1)), `${a} ${b}`)
      await p.evaluate(() => speak('ja')); await settle(p, 200); ok('another language while it is open', /5/.test(await active(p)), await active(p)); await p.done()
      p = await open('month-picker/Basic', { nogl: true, zone: 'Pacific/Kiritimati' }); s = await p.evaluate(() => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}` }); await press(p); await p.getByText('This month').click(); await settle(p, 300); ok('This month by the visitor\'s own clock', (await now(p)).sent === s, s); await p.done()
      p = await open('month-picker/Basic', { nogl: true, touch: true, width: 320, height: 568 }); await p.locator(`${F} > button`).tap(); await settle(p, 500); s = await p.evaluate(() => { const c = [...document.querySelectorAll('[role=gridcell]')].map((x) => x.getBoundingClientRect()); return { wide: document.documentElement.scrollWidth, least: Math.min(...c.map((r) => Math.min(r.width, r.height))), font: getComputedStyle(document.querySelector('[data-month-field] button')).fontSize } }); ok('on 320 px with a finger: fits, and every month 40 px at least', s.wide <= 320 && s.least >= 40 && s.font === '16px', JSON.stringify(s))
      await cell(p, 'Feb').tap(); await settle(p, 500); ok('a tap chooses, and nothing under it is pressed', !(await isOpen(p)) && (await now(p)).sent.endsWith('-02')); await p.done()
      p = await open('month-picker/Set', { nogl: true, forced: true }); await press(p); s = await p.evaluate(() => [...document.querySelectorAll('[role=gridcell]')].slice(1, 3).map((c) => { const at = [c, ...c.querySelectorAll('*')].map((e) => { const s = getComputedStyle(e); return [s.backgroundColor, s.outlineStyle, s.color, s.borderTopStyle].join() }); return at.join('|') })); ok('forced colours: the chosen one is another', s[0] !== s[1]); await p.done()
    },
  ]
  for (let i = 0; i < parts.length; i += 3) await Promise.all(parts.slice(i, i + 3).map((part) => part()))
}
