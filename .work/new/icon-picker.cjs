// Icon Picker: icons of yours on Emoji Picker's board, one of them held, as a value and in a form.
module.exports = async ({ open, ok, settle }) => {
  const button = (p, name = /./) => p.locator('#root').getByRole('button', { name }).first()
  const find = (p) => p.locator('input[role=combobox]').first()
  const cells = (p) => p.evaluate(() => [...document.querySelectorAll('[role=gridcell]')].map((c) => c.getAttribute('aria-label')))
  const heads = (p) => p.evaluate(() => [...document.querySelectorAll('[role=rowheader]')].map((c) => c.textContent))
  const lit = (p) => p.evaluate(() => document.querySelector('[role=gridcell][aria-selected=true]')?.getAttribute('aria-label') ?? '')
  const marked = (p) => p.evaluate(() => { const c = document.querySelector('[role=gridcell][aria-current]'), g = c?.closest('[role=grid]').getBoundingClientRect(), r = c?.getBoundingClientRect(); return c ? [c.getAttribute('aria-label'), r.top >= g.top && r.bottom <= g.bottom].join() : '' })
  const kinds = (p) => p.evaluate(() => [...document.querySelectorAll('[role=group][aria-label=Kinds] button')].map((b) => b.getAttribute('aria-label')))
  const said = (p, n = 'said') => p.evaluate((n) => JSON.stringify(window[n] ?? []), n)
  const shut = (p) => p.evaluate(() => !document.querySelector('[role=grid]'))
  const focus = (p) => p.evaluate(() => document.activeElement.getAttribute('aria-label') ?? document.activeElement.tagName)
  const nogl = true

  const parts = [
    async (p) => {
      p = await open('icon-picker/Basic', { nogl }); ok('the button says what is chosen', (await focus(p), await button(p).getAttribute('aria-label')) === 'Icon, calendar')
      ok('40 px, the icon 20', await button(p).evaluate((b) => { const s = b.querySelector('svg').getBoundingClientRect(), r = b.getBoundingClientRect(); return r.width === 40 && r.height === 40 && s.width === 20 }))
      await button(p).click(); await settle(p, 500)
      ok('kinds in the order they come, those without one under “All icons”', (await heads(p)).join() === 'Arrows,Time,All icons' && (await kinds(p)).join() === 'Arrows,Time,All icons', (await heads(p)).join())
      ok('names in words', (await cells(p)).join() === 'arrow left,arrow right,undo,calendar,Watch,bin', (await cells(p)).join()); ok('the one that is held is marked', (await marked(p)) === 'calendar,true', await marked(p)); ok('the focus is in the search', (await focus(p)) === 'Search icons')
      for (const [typed, want] of [['arrow', 'arrow left,arrow right,bin,undo'], ['ArrowL', 'arrow left'], ['arrow-left', 'arrow left'], ['left arr', 'arrow left'], ['back', 'calendar,arrow left'], ['watch', 'Watch'], ['clock', 'Watch'], ['time', 'calendar,Watch'], ['CALÉNDAR', 'calendar'], ['zzz', ''], ['-', '']]) { await find(p).fill(typed); await settle(p, 60); const got = (await cells(p)).join(); ok(`“${typed}” → ${want || 'none'}`, got === want, got) }
      ok('nothing found is said', await p.getByText('No icon found').first().isVisible()); await p.keyboard.press('Enter'); ok('and Enter takes nothing', (await said(p)) === '[]')
      await p.keyboard.press('Escape'); await settle(p, 100); ok('the first Escape empties the search', (await find(p).inputValue()) === '' && !(await shut(p)))
      await p.keyboard.press('ArrowDown'); await settle(p, 60); ok('↓ begins at the one that is held', (await lit(p)) === 'calendar', await lit(p)); await p.keyboard.press('ArrowRight'); await settle(p, 60); await p.keyboard.press('Enter'); await settle(p, 600)
      ok('taken: shut, the focus on the button, the new icon', (await shut(p)) && (await focus(p)) === 'Icon, Watch' && (await said(p)) === '["clock"]', await said(p))
      await button(p).click(); await settle(p, 500); await p.getByRole('gridcell', { name: 'Watch' }).click(); await settle(p, 600); ok('the same again says nothing', (await shut(p)) && (await said(p)) === '["clock"]')
      await button(p).click(); await settle(p, 500); await p.getByRole('button', { name: 'Remove icon' }).click(); await settle(p, 600); ok('taken away: null, a plus, the name alone', (await said(p)) === '["clock",null]' && (await focus(p)) === 'Icon', await focus(p))
      await button(p).click(); await settle(p, 500); ok('nothing held: no bin', (await p.getByRole('button', { name: 'Remove icon' }).count()) === 0); await p.done()
    },
    async (p) => {
      p = await open('icon-picker/None', { nogl }); await button(p).click(); await settle(p, 500); ok('suggested first, each once, unknown ones not', (await cells(p)).slice(0, 2).join() === 'Watch,arrow left' && (await heads(p))[0] === 'Suggested', (await cells(p)).join())
      await p.keyboard.press('ArrowDown'); await settle(p, 60); ok('nothing held: ↓ begins at the first', (await lit(p)) === 'Watch', await lit(p)); await p.done()
      p = await open('icon-picker/Many', { nogl }); await button(p).click(); await settle(p, 500); ok('1200: the one that is held is in sight', (await marked(p)) === 'icon 777,true', await marked(p)); ok('and only the rows near it are there', (await cells(p)).length < 200, (await cells(p)).length)
      const seen = () => p.evaluate(() => { const b = document.querySelector('[role=group][aria-label=Kinds] [aria-current]'), s = b.closest('.overflow-x-auto').getBoundingClientRect(), r = b.getBoundingClientRect(); return [b.getAttribute('aria-label'), r.left >= s.left && r.right <= s.right].join() })
      ok('twelve kinds: its own is in sight', (await seen()) === 'Kind 8,true', await seen()); ok('the pane is no wider', await p.evaluate(() => document.querySelector('[data-glass-popup][data-open]').offsetWidth === 312))
      await p.locator('[role=grid]').evaluate((g) => (g.scrollTop = 1e6)); await settle(p, 200); ok('scrolled to the end: the last kind comes into sight', (await seen()) === 'Kind 12,true', await seen())
      await p.getByRole('button', { name: 'Kind 8' }).focus(); for (let i = 0; i < 4; i++) await p.keyboard.press('ArrowRight'); await p.keyboard.press('Enter'); await settle(p, 200); ok('the keys to the last kind', (await seen()) === 'Kind 12,true' && (await cells(p)).includes('icon 1101'), await seen())
      await find(p).fill('icon 1200'); await settle(p, 100); ok('found by its whole name', (await cells(p)).join() === 'icon 1200', (await cells(p)).join()); await p.done()
      p = await open('icon-picker/Changing', { nogl }); await button(p).click(); await settle(p, 400); await p.getByRole('button', { name: 'Kind 9' }).click(); await settle(p, 100); await p.evaluate(() => window.only(1)); await settle(p, 200); ok('fewer icons while it is open', (await cells(p)).includes('icon 100') && (await kinds(p)).length === 0 && (await heads(p)).length === 0, (await cells(p)).slice(0, 3).join())
      await p.evaluate(() => window.only(0)); await settle(p, 200); ok('and none', await p.getByText('No icon found').first().isVisible()); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await p.done()
      p = await open('icon-picker/Panel', { nogl }); ok('few of one kind: no heading, no kinds, a low pane', (await heads(p)).length === 0 && (await kinds(p)).length === 0 && (await p.evaluate(() => document.querySelector('[role=grid]').offsetHeight)) === 108); await p.getByRole('gridcell', { name: 'arrow right' }).click(); await settle(p, 100); ok('the panel holds it', (await marked(p)) === 'arrow right,true')
      await p.getByRole('button', { name: 'Remove icon' }).click(); await settle(p, 100); ok('taken away: the focus is not lost', (await focus(p)) === 'Search icons' && (await said(p)) === '["ArrowRightIcon",null]', await focus(p)); await p.done()
      p = await open('icon-picker/Off', { nogl }); await p.keyboard.press('Tab'); ok('a panel that is off takes no focus', (await focus(p)) === 'BODY', await focus(p)); await p.done()
    },
    async (p) => {
      p = await open('icon-picker/Odd', { nogl }); await settle(p, 500); ok('two of one name are one, the first', (await cells(p)).join() === 'a,b' && (await kinds(p)).length === 0, (await cells(p)).join()); await p.keyboard.press('Escape'); await settle(p, 500)
      ok('one that is not in the list, and none', (await p.locator('[aria-label=Unknown] svg path').getAttribute('d')) === 'M12 5v14M5 12h14' && (await p.locator('input[name=a]').inputValue()) === 'gone' && (await p.locator('button[aria-label=Nothing]').count()) === 1)
      ok('off, and your own', (await p.locator('button[aria-label=Off]').isDisabled()) && (await p.locator('button[aria-label=Yours]').evaluate((b) => b.textContent === '?' && b.offsetWidth === 48 && getComputedStyle(b).borderRadius === '12px'))); await p.done()
      p = await open('icon-picker/Refusing', { nogl }); await button(p).click(); await settle(p, 400); await p.getByRole('gridcell', { name: 'undo' }).click(); await settle(p, 600); ok('refused: it stays', (await button(p).getAttribute('aria-label')) === 'Icon, calendar' && (await said(p)) === '["undo"]'); await p.done()
      p = await open('icon-picker/Late', { nogl }); await button(p).click(); await settle(p, 400); await p.getByRole('gridcell', { name: 'undo' }).click(); await settle(p, 700); ok('80 ms late: it comes', (await button(p).getAttribute('aria-label')) === 'Icon, undo'); await p.done()
      p = await open('icon-picker/AsChild', { nogl }); await button(p).click(); await settle(p, 400); await p.getByRole('gridcell', { name: 'undo' }).click(); await p.getByRole('gridcell', { name: 'bin' }).click(); await settle(p, 200); ok('your own button, and it stays open', /bin$/.test(await button(p).textContent()) && !(await shut(p))); await p.done()
      p = await open('icon-picker/InForm', { nogl }); const save = p.getByRole('button', { name: 'Save' }), own = p.locator('[data-glass-host][aria-labelledby]').first(); await save.click(); await settle(p, 300); ok('required: not sent, said, the focus on the button', (await said(p, 'sent')) === '[]' && (await p.getByText('Choose one.').count()) > 0 && (await own.evaluate((b) => b === document.activeElement)))
      await own.click(); await settle(p, 400); await p.locator('[data-glass-popup]').getByRole('gridcell', { name: 'bin' }).click(); await settle(p, 600); ok('named by its label and the icon', (await p.getByRole('button', { name: 'Picture bin' }).count()) === 1); ok('the form hears of it once', (await said(p, 'changes')) === '[1]', await said(p, 'changes'))
      await p.locator('form [role=grid]').getByRole('gridcell', { name: 'calendar' }).click(); await settle(p, 100); await save.click(); await settle(p, 200); ok('sent, both', (await said(p, 'sent')) === '[[["icon","bin"],["other","calendar"]]]', await said(p, 'sent'))
      await p.getByRole('button', { name: 'Reset' }).click(); await settle(p, 200); ok('reset: as they were at first', (await p.locator('input[name=icon]').inputValue()) === '' && (await p.locator('input[name=other]').inputValue()) === 'undo')
      await p.locator('form [role=combobox]').press('Enter'); await settle(p, 100); ok('Enter in the search does not send', JSON.parse(await said(p, 'sent')).length === 1); await p.evaluate(() => window.off(true)); await settle(p, 100); ok('off by the fieldset', await own.isDisabled()); await p.done()
      p = await open('icon-picker/Many', { nogl, touch: true, width: 320 }); await button(p).tap(); await settle(p, 500); ok('320 px, a finger: no keyboard comes, and it fits', await p.evaluate(() => { const r = document.querySelector('[data-glass-popup][data-open]').getBoundingClientRect(); return r.left >= 0 && r.right <= 320 })); await p.getByRole('gridcell', { name: 'icon 780' }).tap(); await settle(p, 500); ok('a finger takes one', (await button(p).getAttribute('aria-label')) === 'Icon, icon 780'); await p.done()
      p = await open('icon-picker/Basic', { nogl, in: 'Dialog' }); await p.getByRole('button', { name: 'Icon, calendar' }).click(); await settle(p, 400); await p.keyboard.press('Escape'); await settle(p, 400); ok('in a dialog the first Escape shuts the pane alone', (await shut(p)) && (await p.getByRole('dialog').count()) > 0); await p.done()
      p = await open('icon-picker/Many', { wait: 1800 }); const ms = await p.evaluate(async () => { const t = performance.now(); document.querySelector('#root [data-glass-host]').click(); await new Promise((r) => requestAnimationFrame(() => setTimeout(r))); return Math.round(performance.now() - t) }); console.log('1200 icons, with glass, open in', ms, 'ms'); ok('opens at once', ms < 1500, ms); await p.done()
    },
  ]
  await Promise.all([0, 1].map(async () => { for (let f; (f = parts.shift()); ) await f() }))
}
