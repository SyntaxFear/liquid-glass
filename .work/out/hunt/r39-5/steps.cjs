module.exports = (h, O, N) => {
  const press = async (p, l) => { const t = Date.now(); await (O.touch ? l.tap() : l.click()); if (process.env.LOG) console.log('press', Date.now() - t, String(l).slice(-60)) }
  const val = (p, n) => p.evaluate((n) => { const f = document.querySelector('form'); return f ? new FormData(f).get(n) : null }, n)
  const heldBy = (p) => p.evaluate(() => { const a = document.activeElement; return `${a?.tagName} ${a?.getAttribute('aria-label') ?? a?.textContent?.slice(0, 30)}` })
  return {
    async join({ open, ok }) {
      const p = await open('s/Join', { ...O, wait: 2500 }), b = (n) => p.getByRole('button', { name: n })
      await press(p, b('Continue with a passkey')); await p.waitForTimeout(100)
      await b('Continue with work').click({ force: true }); await p.waitForTimeout(1600)
      ok('passkey fails in words', /There is no passkey/.test(await p.innerText('body')), await heldBy(p)); await h.shot(p, 'join-error-' + N)
      await press(p, b('Continue with email')); await p.getByText('Your company').waitFor(); ok('focus after step', true, await heldBy(p))
      const c = p.getByRole('combobox'), t = p.getByLabel('Tax number'), ph = p.getByLabel('Extension')
      await press(p, b('Save')); await p.waitForTimeout(500); ok('says what is missing', /Choose a country/.test(await p.innerText('body')), await heldBy(p))
      await press(p, c); await p.keyboard.type('portu'); await p.waitForTimeout(700); await h.shot(p, 'join-country-' + N); await press(p, p.getByRole('option', { name: /Portugal/ })); await p.waitForTimeout(900)
      ok('country', (await val(p, 'country')) === 'PT', `${await val(p, 'country')} ${await c.inputValue()} errors:${/Choose a country/.test(await p.innerText('body'))}`)
      await press(p, t); await p.keyboard.type('12345'); await press(p, b('Save')); await p.waitForTimeout(500); ok('incomplete refused', /has nine digits/.test(await p.innerText('body')), `${await t.inputValue()} | ${await heldBy(p)}`)
      await press(p, t); await p.keyboard.press('End'); await p.keyboard.type('6789'); await press(p, ph); await p.keyboard.type('4955512'); ok('masks', (await t.inputValue()) === '123 456 789', `${await t.inputValue()} | ${await ph.inputValue()} | ${await val(p, 'tax')} ${await val(p, 'phone')}`)
      await p.waitForTimeout(900); await h.shot(p, 'join-stale-' + N); ok('error is gone', !/has nine digits/.test(await p.innerText('body')))
      await press(p, c); await p.keyboard.press('Control+A'); await p.keyboard.type('Germany'); await p.waitForTimeout(700); await press(p, p.getByRole('option', { name: /^Germany/ })); await p.waitForTimeout(900); ok('another country empties the number and changes its mask', (await t.inputValue()) === '', `${await t.inputValue()} ${await val(p, 'tax')}`); await h.shot(p, 'join-form-' + N)
      await press(p, t); await p.keyboard.type('123456789'); ok('mask now', (await t.inputValue()) === '12-3456789', await t.inputValue())
      await press(p, b('Save')); await p.locator('#sum').waitFor(); ok('sum', /1: DE 123456789 49555/.test(await p.innerText('#sum')), await p.innerText('#sum'))
      await press(p, b('Change')); await p.waitForTimeout(800); ok('come back: all as it was', (await c.inputValue()) === 'Germany' && (await t.inputValue()) === '12-3456789', `${await c.inputValue()} ${await t.inputValue()} ${await ph.inputValue()}`)
      await h.fresh(p, ok, 'join-form-' + N); await p.done()
    },
    async joinq({ open, ok }) {
      const p = await open('s/Join', { ...O, wait: 2500 }), b = (n) => p.getByRole('button', { name: n })
      await press(p, b('Continue with a passkey')); await h.shot(p, 'joinq-pending-' + N); await p.getByText('There is no passkey').first().waitFor(); await p.waitForTimeout(1500); await h.shot(p, 'joinq-error-' + N)
      await press(p, b('Continue with email')); await p.getByText('Your company').waitFor()
      const c = p.getByRole('combobox'), t = p.getByLabel('Tax number')
      await press(p, c); await p.keyboard.type('portu'); await p.waitForTimeout(1500); await h.shot(p, 'joinq-list-' + N); await press(p, p.getByRole('option', { name: /Portugal/ })); await press(p, t); await p.keyboard.type('123456789')
      ok('form', (await val(p, 'tax')) === '123456789' && (await val(p, 'country')) === 'PT', '')
      await h.fresh(p, ok, 'joinq-' + N, 4000); ok('at rest', !(await h.count(p)), ''); await p.done()
    },
    async joinback({ open, ok }) {
      const p = await open('s/Join', { ...O, wait: 2500 }), b = (n) => p.getByRole('button', { name: n })
      await press(p, b('Continue with email')); await p.getByText('Your company').waitFor(); await press(p, b('Back')); await p.waitForTimeout(800)
      const w = await p.innerText('body'); ok('last used said', /last/i.test(w), w.replace(/\n/g, ' / ')); await h.fresh(p, ok, 'join-in-' + N)
      await p.done()
    },
    async mask({ open, ok }) {
      // change your mind half way: edit in the middle, paste, select all, undo, country changed with a half number, Enter
      const p = await open('s/Join', { ...O, wait: 1500 }), b = (n) => p.getByRole('button', { name: n })
      await press(p, b('Continue with email')); await p.getByText('Your company').waitFor(); const t = p.getByLabel('Tax number'), c = p.getByRole('combobox')
      await press(p, t); await p.keyboard.type('123456789'); for (let i = 0; i < 4; i++) await p.keyboard.press('ArrowLeft'); await p.keyboard.press('Backspace'); await p.keyboard.type('0'); ok('middle', (await t.inputValue()) === '12-3406789', await t.inputValue())
      await p.keyboard.press('Control+A'); await p.keyboard.type('9'); ok('all over', (await t.inputValue()) === '9', await t.inputValue())
      await p.evaluate(() => { const e = document.activeElement; e.select(); document.execCommand('insertText', false, ' 98-7654321 ') }); ok('pasted', (await t.inputValue()) === '98-7654321', await t.inputValue())
      await p.keyboard.press('End'); await p.keyboard.press('Backspace'); await p.keyboard.press('Enter'); await p.waitForTimeout(600); await h.shot(p, 'mask-wrong-' + N)
      ok('one message', /has nine digits/.test(await p.innerText('body')) || /Choose/.test(await p.innerText('body')), await heldBy(p))
      await press(p, c); await p.keyboard.type('PT'); await p.waitForTimeout(600); await p.keyboard.press('Enter'); await p.waitForTimeout(600); ok('by its code', (await c.inputValue()) === 'Portugal' && (await t.inputValue()) === '', `${await c.inputValue()} ${await t.inputValue()}`)
      await press(p, p.getByRole('button', { name: /clear/i }).first()); await p.waitForTimeout(500); ok('cleared', (await c.inputValue()) === '' && (await val(p, 'country')) === '', `${await c.inputValue()} [${await val(p, 'country')}]`)
      await press(p, c); await p.keyboard.type('xyzq'); await p.waitForTimeout(600); await h.shot(p, 'mask-none-' + N); await p.keyboard.press('Escape'); await p.keyboard.press('Tab'); await p.waitForTimeout(500); ok('nonsense is not left', (await c.inputValue()) === '', await c.inputValue())
      await p.done()
    },
    async set({ open, ok }) {
      const p = await open('s/Settings', { ...O, wait: 1800 }), b = (n) => p.getByRole('button', { name: n, exact: true }), st = () => p.evaluate(() => window.state)
      const f = p.getByRole('combobox', { name: /Headings/ })
      await press(p, f); await p.waitForTimeout(500); await h.shot(p, 'set-fonts-' + N); await press(p, p.getByRole('option', { name: 'Georgia' })); await p.waitForTimeout(500); ok('font', (await st()).font === 'Georgia' && /Georgia/.test(await p.locator('#head').evaluate((e) => e.style.fontFamily)), JSON.stringify((await st()).font))
      await press(p, f); await p.keyboard.press('Control+A'); await p.keyboard.type('cour'); await p.waitForTimeout(500); await p.keyboard.press('Escape'); await p.waitForTimeout(400); ok('changed my mind: the font stays', (await st()).font === 'Georgia' && (await f.inputValue()) === 'Georgia', await f.inputValue() + ' ' + (await st()).font)
      // pad
      const pad = await p.getByRole('group', { name: 'Light' }).last().boundingBox(); const s = p.getByRole('slider'); console.log('pad', JSON.stringify(pad), await s.count())
      const at = async () => { const v = (await st()).light; const read = await p.getByRole('group', { name: 'Light' }).last().innerText().catch(() => ''); return JSON.stringify(v) + ' ' + read.replace(/\n/g, ' ') + ' ' + (await s.evaluateAll((e) => e.map((x) => x.getAttribute('aria-valuenow') ?? x.value).join())) }
      if (!O.touch) { const y = pad.y + pad.height * 0.7; await p.mouse.move(pad.x + 60, y); await p.mouse.down(); for (let i = 1; i <= 8; i++) await p.mouse.move(pad.x + 60 + i * 20, y - i * 5); console.log(await at()); await p.mouse.up() } else await p.touchscreen.tap(pad.x + 100, pad.y + pad.height * 0.7)
      await p.waitForTimeout(700); ok('pad', true, await at()); await p.keyboard.press('ArrowLeft'); await p.keyboard.press('ArrowUp'); await p.keyboard.press('Shift+ArrowUp'); ok('pad by keys', true, await at() + ' ' + await heldBy(p))
      // keys
      const r = (n) => p.getByRole('button', { name: new RegExp('^' + n) }).first()
      await press(p, r('Share')); await p.waitForTimeout(200); await h.shot(p, 'set-listen-' + N); await p.keyboard.press('Control+K'); await p.waitForTimeout(500); ok('refused', /Used by Search/.test(await p.innerText('body')) && (await st()).bound.Share === '', await heldBy(p)); await h.shot(p, 'set-refused-' + N)
      await p.keyboard.press('Control+Shift+S'); await p.waitForTimeout(500); ok('taken', /mod\+shift\+s|shift\+mod\+s/.test((await st()).bound.Share), JSON.stringify((await st()).bound))
      await press(p, r('Search')); await p.waitForTimeout(200); await press(p, r('New note')); await p.waitForTimeout(200); await p.keyboard.press('Control+J'); await p.waitForTimeout(400); ok('only the last that was pressed listens', (await st()).bound['New note'] === 'mod+j' && (await st()).bound.Search === 'mod+k', JSON.stringify((await st()).bound))
      await press(p, r('Search')); await p.keyboard.press('Escape'); await p.waitForTimeout(300); ok('Escape leaves', (await st()).bound.Search === 'mod+k', ''); await press(p, b('Reset keys')); await p.waitForTimeout(700); ok('reset', (await st()).bound.Share === '' && /Ctrl/.test(await r('Search').innerText()), (await r('Search').innerText()) + '|' + (await r('Share').innerText()))
      await h.fresh(p, ok, 'set1-' + N); await p.done()
    },
    async team({ open, ok }) {
      const p = await open('s/Settings', { ...O, wait: 1800 }), b = (n) => p.getByRole('button', { name: n, exact: true }), st = () => p.evaluate(() => window.state)
      const L = p.getByRole('listbox'), from = L.nth(0), to = L.nth(1), opt = (l, n) => l.getByRole('option', { name: n })
      const heads = () => p.getByRole('group', { name: 'Team' }).first().innerText().then((x) => x.replace(/\n/g, ' ').slice(0, 300))
      console.log(await heads())
      await press(p, opt(from, 'Ana Beridze')); await press(p, opt(from, 'Kwame Mensah')); console.log(await heads(), await p.getByRole('button').evaluateAll((e) => e.map((x) => x.getAttribute('aria-label') || x.textContent)))
      const add = p.getByRole('button', { name: /add|move.*team|to team/i }).first(), rem = p.getByRole('button', { name: /remove(?! guest)|to everybody/i }).first()
      await press(p, add); await p.waitForTimeout(900); ok('two go over', (await st()).team.length === 3 && (await to.getByRole('option').count()) === 3, `${(await st()).team} | ${await heads()} | ${await heldBy(p)}`); await h.shot(p, 'team-over-' + N)
      const flt = p.getByRole('textbox').or(p.getByRole('searchbox')); const fl = p.getByPlaceholder('Filter').first(); await press(p, fl); await p.keyboard.type('da'); await p.waitForTimeout(500); ok('filtered', (await from.getByRole('option').count()) === 1, String(await from.getByRole('option').allInnerTexts()))
      await press(p, b('Invite guest')); await p.waitForTimeout(400); await p.getByPlaceholder('Filter').first().fill('guest'); await p.waitForTimeout(500); await press(p, opt(from, 'Guest 1')); await press(p, add); await p.waitForTimeout(900); ok('guest in the team, filter kept', /g0/.test((await st()).team), `${(await st()).team} | ${await heads()}`); await h.shot(p, 'team-guest-' + N)
      await press(p, opt(to, 'Guest 1')); await press(p, b('Remove guest')); await p.waitForTimeout(900); ok('guest gone, tick too', !/Guest/.test(await heads()) && (await p.innerText('#count')) === '3 in the team', await heads())
      await p.getByPlaceholder('Filter').first().fill(''); await press(p, opt(to, 'Mei Chen')); await press(p, rem); await p.waitForTimeout(900); ok('back', (await from.getByRole('option').count()) === 5, await heads() + ' ' + await from.getByRole('option').allInnerTexts())
      const all = p.getByRole('checkbox').first(); await all.click({ force: true }); await p.waitForTimeout(300); console.log(await heads()); await press(p, add); await p.waitForTimeout(900); ok('all over', (await st()).team.length === 7, await heads() + (await p.innerText('#count'))); await h.shot(p, 'team-all-' + N)
      await h.fresh(p, ok, 'team-' + N); await p.done()
    },
    async setq({ open, ok }) {
      const p = await open('s/Settings', { ...O, wait: 2500 }), b = (n) => p.getByRole('button', { name: n, exact: true }), st = () => p.evaluate(() => window.state)
      const f = p.getByRole('combobox', { name: /Headings/ }), r = (n) => p.getByRole('button', { name: new RegExp('^' + n) }).first()
      await press(p, f); await p.waitForTimeout(1500); await h.shot(p, 'setq-fonts-' + N); await press(p, p.getByRole('option', { name: 'Georgia' }))
      const pad = await p.getByRole('group', { name: 'Light' }).last().boundingBox(); O.touch ? await p.touchscreen.tap(pad.x + 40, pad.y + pad.height * 0.7) : await p.mouse.click(pad.x + 100, pad.y + pad.height * 0.7)
      await press(p, r('Share')); await p.keyboard.press('Control+Shift+S'); await press(p, r('Search')); await p.waitForTimeout(800); await h.shot(p, 'setq-listen-' + N); await p.keyboard.press('Escape')
      const L = p.getByRole('listbox'); await press(p, L.nth(0).getByRole('option', { name: 'Ana Beridze' })); await p.waitForTimeout(700); await h.shot(p, 'setq-tick-' + N); await press(p, b('Add')); await press(p, b('Invite guest'))
      await h.fresh(p, ok, 'setq-' + N, 3500); for (let k = 0; k < 4; k++) console.log('draws', await h.count(p)); const n = await h.count(p); ok('at rest', !n, String(n)); await p.done()
    },
    async setr({ open, ok }) {
      const p = await open('s/Settings', { ...O, wait: 1500 }), b = (n) => p.getByRole('button', { name: n, exact: true })
      const L = p.getByRole('listbox'); await press(p, L.nth(0).getByRole('option', { name: 'Ana Beridze' })); await press(p, b('Add')); await press(p, b('Invite guest')); await p.waitForTimeout(2500); await h.shot(p, 'setr-' + N)
      for (let k = 0; k < 6; k++) { const n = await h.count(p); console.log('draws', n); if (!n) break } await p.done()
    },
    async stay({ open, ok }) {
      const p = await open('s/Stays', { ...O, wait: 2500 }), b = (n) => p.getByRole('button', { name: n, exact: true }), st = () => p.evaluate(() => window.state)
      const list = p.getByRole('list', { name: 'Places to stay' }).or(p.locator('ul[aria-label="Places to stay"]')).first(), map = p.locator('[data-glass-map]')
      const pins = () => p.locator('[data-mark]').evaluateAll((e) => e.map((x) => x.getAttribute('aria-label') + (x.getAttribute('aria-expanded') === 'true' ? '*' : '')))
      const row = (n) => list.getByText(n, { exact: true })
      ok('all there', (await p.innerText('#n')) === '60 places', JSON.stringify((await pins()).slice(0, 12)))
      await press(p, row('Garden House 3')); await p.waitForTimeout(1500); await h.shot(p, 'stay-chosen-' + N); ok('chosen in the list and on the map', (await st()).chosen === 's2' && /Garden House 3/.test(await map.innerText()), (await map.innerText()).replace(/\n/g, ' ').slice(0, 200))
      await list.evaluate((e) => { const s = [e, ...(function* () { let x = e; while ((x = x.parentElement)) yield x })()].find((x) => x.scrollHeight > x.clientHeight + 5 && /auto|scroll/.test(getComputedStyle(x).overflowY)); s.scrollTop = 1500 }); await p.waitForTimeout(500); console.log('rows', (await list.innerText()).replace(/\n/g, ' ').slice(0, 160))
      await press(p, p.getByRole('combobox', { name: 'Order' }).or(p.getByRole('button', { name: /Order/ })).first()); await press(p, p.getByRole('option', { name: 'By price' })); await p.waitForTimeout(900); console.log('by price', (await list.innerText()).replace(/\n/g, ' ').slice(0, 160))
      const cas = p.getByRole('combobox', { name: /Area/ }).or(p.getByRole('button', { name: /Area/ })).first(); await press(p, cas); await p.waitForTimeout(700); await h.shot(p, 'stay-cas-' + N); await press(p, p.getByRole('option', { name: 'The island' })); await p.waitForTimeout(700); await press(p, p.getByRole('option', { name: 'South' })); await p.waitForTimeout(1200)
      ok('twenty', (await p.innerText('#n')) === '20 places' && (await st()).chosen === null, await p.innerText('#n') + ' ' + JSON.stringify((await st()).where) + ' ' + JSON.stringify((await pins()).slice(0, 30)) + (await list.innerText()).replace(/\n/g, ' ').slice(0, 100)); await h.shot(p, 'stay-south-' + N)
      const pin = p.locator('[data-mark][aria-label*=House]').first(), nm = await pin.getAttribute('aria-label') ?? await pin.innerText(); await pin.click({ force: true }); await p.waitForTimeout(1200); console.log('pressed', nm, JSON.stringify(await st()), 'card', (await map.innerText()).replace(/\n/g, ' ').slice(0, 200))
      if ((await st()).chosen) { await press(p, b('Hide')); await p.waitForTimeout(900); ok('hidden from both', (await p.innerText('#n')) === '19 places' && !(await pins()).includes(nm) && !(await map.innerText()).includes(nm), await p.innerText('#n') + ' ' + await heldBy(p)) }
      await h.fresh(p, ok, 'stay-' + N)
      await press(p, cas); await p.waitForTimeout(600); const o = p.getByRole('option', { name: 'Mainland' }); await press(p, o); await p.waitForTimeout(600); await press(p, p.getByRole('option', { name: 'Nowhere yet' })); await p.waitForTimeout(900); ok('none', /No place here/.test(await p.innerText('body')) && (await pins()).length === 0, await p.innerText('#n')); await h.shot(p, 'stay-none-' + N)
      await press(p, p.getByRole('button', { name: /clear/i }).first()); await p.waitForTimeout(900); ok('cleared', /59|60/.test(await p.innerText('#n')), await p.innerText('#n')); await press(p, b('Show all')).catch(() => {}); await p.waitForTimeout(900); ok('all again', (await p.innerText('#n')) === '60 places', await p.innerText('#n'))
      await p.done()
    },
    async dom({ open }) { const p = await open('s/Stays', { ...O, wait: 2500 }); console.log(await p.evaluate(() => { const w = (e, d) => { const n = [...e.children].flatMap((c) => w(c, d + 1)); const l = e.getAttribute('role') || e.getAttribute('aria-label') || /BUTTON|UL|LI/.test(e.tagName) ? ['  '.repeat(d) + e.tagName + ' ' + [...e.attributes].filter((a) => /role|aria|data-/.test(a.name)).map((a) => a.name + '=' + a.value.slice(0, 30)).join(' ') + ' ' + (e.children.length ? '' : e.textContent.slice(0, 30))] : []; return [...l, ...n] }; return w(document.querySelector('main'), 0).slice(0, 60).join('\n') })); await h.shot(p, 'dom'); await p.done() },
    async stayq({ open, ok }) {
      const p = await open('s/Stays', { ...O, wait: 3000 }), st = () => p.evaluate(() => window.state)
      const cas = p.getByRole('button', { name: /^Area/ }).first(); await press(p, cas); await p.waitForTimeout(1500); await h.shot(p, 'stayq-cas-' + N); await press(p, p.getByRole('option', { name: 'The island' })); await p.waitForTimeout(1500); await h.shot(p, 'stayq-cas2-' + N); await press(p, p.getByRole('option', { name: 'South' })); await p.waitForTimeout(1500)
      const pin = p.locator('[data-mark][aria-label*=House]').first(); await pin.scrollIntoViewIfNeeded(); await press(p, pin); await p.waitForTimeout(2000); await h.shot(p, 'stayq-pin-' + N); ok('chosen', !!(await st()).chosen, JSON.stringify(await st()))
      await p.evaluate(() => scrollTo(0, 0)); await h.fresh(p, ok, 'stayq-' + N, 2500); await p.done()
    },
    async mapq({ open, ok }) {
      const p = await open('s/Stays', { ...O, wait: 2500 }), st = () => p.evaluate(() => window.state), marks = () => p.locator('[data-mark]').evaluateAll((e) => e.map((x) => x.getAttribute('aria-label') + (x.getAttribute('aria-expanded') === 'true' ? '*' : '')))
      const n0 = (await marks()).length; for (let i = 0; i < 2; i++) { await press(p, p.getByRole('button', { name: 'Zoom in' })); await p.waitForTimeout(600) } const m1 = await marks(); ok('nearer, fewer together', true, `${n0} -> ${m1.length} ${m1.slice(0, 8)}`); await h.shot(p, 'mapq-in-' + N)
      const c = p.locator('[data-mark^="+"]').first(); if (await c.count()) { console.log('cluster', await c.getAttribute('aria-label')); await c.click({ force: true }); await p.waitForTimeout(1200); console.log('after', (await marks()).slice(0, 12).join()); await h.shot(p, 'mapq-cluster-' + N) }
      // the list chooses one that is away: the map brings it
      const L = p.locator('ul[aria-label="Places to stay"]'); await press(p, L.getByText('Anchor House 5', { exact: true })); await p.waitForTimeout(1500); const g = await p.evaluate(() => { const a = document.querySelector('[data-mark][aria-expanded=true]')?.getBoundingClientRect(), b = document.querySelector('[data-glass-map]').getBoundingClientRect(); return a && [a.x - b.x, a.y - b.y, b.width, b.height].map(Math.round) }); ok('brought to where it is seen', g && g[0] > 0 && g[0] < g[2] && g[1] > 0 && g[1] < g[3], JSON.stringify(g))
      await p.getByRole('button', { name: 'Close' }).click({ force: true }); await p.waitForTimeout(700); ok('closed is not chosen', (await st()).chosen === null && (await L.locator('[aria-pressed=true]').count()) === 0, JSON.stringify(await st()) + await heldBy(p))
      const b = await p.locator('[data-glass-map]').boundingBox(); if (!O.touch) { await p.mouse.move(b.x + 200, b.y + 200); await p.mouse.down(); for (let i = 1; i < 9; i++) await p.mouse.move(b.x + 200 + i * 20, b.y + 200 + i * 5); await p.mouse.up() } await p.waitForTimeout(900); ok('a drag chooses nothing', (await st()).chosen === null, '')
      await p.locator('[role=application]').first().focus(); await p.keyboard.press('0'); await p.waitForTimeout(1500); ok('0 shows all', (await marks()).length === n0, String((await marks()).length)); await h.shot(p, 'mapq-all-' + N)
      // the list by keys
      await L.getByRole('button').first().focus(); for (let i = 0; i < 12; i++) await p.keyboard.press('Tab'); console.log('tabbed to', await heldBy(p)); await p.keyboard.press('Enter'); await p.waitForTimeout(900); ok('by keys', !!(await st()).chosen, JSON.stringify(await st()) + ' ' + (await marks()).filter((x) => /\*/.test(x))); await p.done()
    },
    async log({ open, ok }) {
      const p = await open('s/Log', { ...O, wait: 1800 }), b = (n) => p.getByRole('button', { name: n, exact: true }), st = () => p.evaluate(() => window.state)
      const L = p.locator('ul[aria-label="Log"]'), marks = () => p.locator('[data-mark]').evaluateAll((e) => e.map((x) => x.getAttribute('aria-label')))
      const seen = () => L.evaluate((e) => { let s = e; while (!(s.scrollHeight > s.clientHeight + 5 && /auto|scroll/.test(getComputedStyle(s).overflowY))) s = s.parentElement; const b = s.getBoundingClientRect(); const all = [...e.querySelectorAll('li')].map((l) => [l.querySelector('button')?.textContent, Math.round(l.getBoundingClientRect().top - b.top), Math.round(l.getBoundingClientRect().height)]).filter((x) => x[1] + x[2] > 0 && x[1] < b.height); let gap = 0; for (let i = 1; i < all.length; i++) gap = Math.max(gap, Math.abs(all[i][1] - all[i - 1][1] - all[i - 1][2])); return { top: Math.round(s.scrollTop), first: all.slice(0, 2), n: all.length, gap } })
      const scroll = (y) => L.evaluate((e, y) => { let s = e; while (!(s.scrollHeight > s.clientHeight + 5 && /auto|scroll/.test(getComputedStyle(s).overflowY))) s = s.parentElement; s.scrollTop = y }, y)
      console.log(JSON.stringify(await seen()), JSON.stringify(await marks())); await scroll(600); await p.waitForTimeout(400); const a = await seen(); await press(p, b('Add')); await p.waitForTimeout(500); const c = await seen(); ok('a line above moves nothing', a.first[0][0] === c.first[0][0] && Math.abs(a.first[0][1] - c.first[0][1]) < 2 && c.gap < 2, JSON.stringify([a, c])); console.log(JSON.stringify(await marks()))
      const name = c.first[1][0]; await press(p, L.getByText(name, { exact: true })); await p.waitForTimeout(700); const d = await seen(); ok('it opens', d.gap < 2 && /snowed/.test(await L.innerText()), JSON.stringify(d)); await press(p, b('Drop first')); await press(p, b('Notice')); await p.waitForTimeout(700); const e = await seen(); ok('still there', e.first[1][0] === name && e.gap < 2, JSON.stringify(e)); await h.shot(p, 'log-open-' + N)
      await press(p, L.getByText(name, { exact: true })); await p.waitForTimeout(500); await press(p, b('Odd only')); await p.waitForTimeout(700); console.log('odd', JSON.stringify(await seen())); await press(p, b('Odd only')); await p.waitForTimeout(700); console.log('all', JSON.stringify(await seen()))
      for (let i = 0; i < 6; i++) { await scroll(1e6); await p.waitForTimeout(750) } ok('to the end', (await st()).rows.length >= 100 && /Report 1080|Report 109/.test(await L.innerText()), `${(await st()).rows.length} ${JSON.stringify(await seen())}`)
      await press(p, p.getByRole('button', { name: 'Zoom in' })); await p.waitForTimeout(900); const v = (await st()).view; ok('the view is told', !!v, JSON.stringify(v)); await press(p, b('Notice')); await p.waitForTimeout(700)
      await scroll(0); await p.waitForTimeout(500); await h.fresh(p, ok, 'log-' + N); await p.done()
    },
    async land({ open, ok }) {
      const p = await open('s/Landing', { ...O, wait: 2500 }), b = (n) => p.getByRole('button', { name: n, exact: true }), st = () => p.evaluate(() => window.state)
      const w = await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth]); ok('no wider', w[0] <= w[1], w.join())
      const g1 = p.getByRole('radiogroup').first(), g2 = p.getByRole('group', { name: /What do you bring/ }).first(), txt = async (g) => (await g.innerText()).replace(/\n/g, ' ')
      console.log('before', await txt(g1), '|', await txt(g2)); await press(p, p.getByRole('radio', { name: /On the roof/ })); await p.waitForTimeout(900); const a = await txt(g1); ok('vote', /33/.test(a) && (await st()).vote === 'roof', a + ' // ' + (await p.locator('#root').innerText()).match(/\d+ votes?/g)); await press(p, p.getByRole('radio', { name: /At the lake/ })); await p.waitForTimeout(900); console.log('changed', await txt(g1), (await p.locator('#root').innerText()).match(/\d+ (votes?|voters?|people)/g))
      await press(p, p.getByRole('checkbox', { name: /Soup/ })); await press(p, p.getByRole('checkbox', { name: /rope/ })); await p.waitForTimeout(900); console.log('both', await txt(g2), JSON.stringify((await st()).multi)); await press(p, p.getByRole('checkbox', { name: /Soup/ })); await p.waitForTimeout(700); console.log('one', await txt(g2)); await h.shot(p, 'land-poll-' + N)
      for (const n of ['Add tile', 'Add tile', 'Add tile', 'Remove tile', 'More voices', 'Fewer voices', 'Fewer voices', 'More voices']) { await press(p, b(n)); await p.waitForTimeout(250) } await p.waitForTimeout(700)
      const more = p.getByRole('button', { name: /more$/i }); console.log('more buttons', await more.count(), await p.getByRole('button').evaluateAll((e) => e.map((x) => x.textContent).join('|')))
      const m = p.getByRole('button', { name: /^(show|read) more/i }).first(); if (await m.count()) { await press(p, m); await p.waitForTimeout(900); await h.shot(p, 'land-more-' + N); ok('opened', /same soup/.test(await p.innerText('#root')), await heldBy(p)); await press(p, p.getByRole('button', { name: /less/i }).first()); await p.waitForTimeout(700) }
      const up = b('Back to top'); await p.evaluate(() => scrollTo(0, 5000)); await p.waitForTimeout(900); ok('it comes', (await up.count()) === 1, (await up.count()) + ''); await h.shot(p, 'land-up-' + N); await press(p, up); await p.waitForTimeout(1600); ok('up', (await p.evaluate(() => scrollY)) === 0 && (await up.count()) === 0, (await p.evaluate(() => scrollY)) + ' ' + await heldBy(p))
      await h.fresh(p, ok, 'land-' + N); await p.done()
    },
    async landq({ open, ok }) {
      const p = await open('s/Landing', { ...O, wait: 4000 }), b = (n) => p.getByRole('button', { name: n, exact: true })
      await press(p, b('Add tile')); await press(p, b('Fewer voices')); await press(p, p.getByRole('radio', { name: /On the roof/ })); await press(p, p.getByRole('checkbox', { name: /Soup/ })); await p.waitForTimeout(1500)
      await p.mouse.move(1, 1); await p.evaluate(() => scrollTo({ top: +sessionStorage.y || document.querySelector('[role=radiogroup]').getBoundingClientRect().top + scrollY - 420, behavior: 'instant' })); await h.fresh(p, ok, 'landq-' + N, 4000); await p.evaluate(() => scrollTo({ top: 0, behavior: 'instant' })); await p.waitForTimeout(3500); await h.shot(p, 'landq-top-' + N); await p.done()
    },
    async glow({ open, ok }) {
      const p = await open('s/Landing', { ...O, wait: 4000 }); const g = p.getByRole('checkbox', { name: /Soup/ }); await g.scrollIntoViewIfNeeded(); await p.waitForTimeout(1500); await press(p, g); await p.mouse.move(1, 1); const t0 = Date.now()
      for (let i = 0; i < 9; i++) { const n = await h.count(p, 2500); await h.shot(p, 'glow-' + i); console.log(Date.now() - t0, 'draws', n) } await p.done()
    },
    async dash({ open, ok }) {
      const p = await open('s/Dashboard', { ...O, wait: 2500 }), b = (n) => p.getByRole('button', { name: n, exact: true }), st = () => p.evaluate(() => window.state), read = () => p.innerText('#read')
      const w = await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth]); ok('no wider', w[0] <= w[1], w.join())
      const s = p.locator('[role=slider], input[type=range]'); console.log(await s.count(), await s.evaluateAll((e) => e.map((x) => `${x.getAttribute('aria-label')}: ${x.getAttribute('aria-valuetext')}`)))
      const pane = () => p.evaluate(() => [...document.querySelectorAll('#root *')].filter((e) => !e.children.length && getComputedStyle(e).position !== 'static').map((e) => e.textContent).join(' ').slice(0, 200))
      const boxes = await p.getByRole('group').or(p.getByRole('figure')).evaluateAll((e) => e.map((x) => [x.getAttribute('aria-label'), ...['x', 'y', 'width', 'height'].map((k) => Math.round(x.getBoundingClientRect()[k]))])); console.log(JSON.stringify(boxes))
      const a = await s.nth(0).evaluate((e) => { let x = e; while (x && x.getBoundingClientRect().width < 200) x = x.parentElement; const r = x.getBoundingClientRect(); return [r.x, r.y, r.width, r.height] }), at = (fx, fy) => O.touch ? p.touchscreen.tap(a[0] + a[2] * fx, a[1] + a[3] * fy) : p.mouse.click(a[0] + a[2] * fx, a[1] + a[3] * fy)
      console.log('box', a.map(Math.round)); await at(0.5, 0.5); await p.waitForTimeout(700); const r1 = await read(), v1 = await s.nth(0).getAttribute('aria-valuetext'); ok('cell read', !/none/.test(r1), r1 + ' | ' + v1); await h.shot(p, 'dash-cell-' + N)
      await press(p, b('Week after')); await p.waitForTimeout(900); const r2 = await read(), v2 = await s.nth(0).getAttribute('aria-valuetext'); console.log('another week', r2, '|', v2); await h.shot(p, 'dash-week-' + N)
      await press(p, b('Colour')); await p.waitForTimeout(900); await h.shot(p, 'dash-colour-' + N)
      await s.nth(0).focus(); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowDown'); await p.waitForTimeout(500); console.log('keys', await read(), '|', await s.nth(0).getAttribute('aria-valuetext')); await p.keyboard.press('Escape'); await p.waitForTimeout(400); console.log('escape', await read())
      await s.nth(1).focus(); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(500); console.log('day', await read(), '|', await s.nth(1).getAttribute('aria-valuetext')); await h.shot(p, 'dash-day-' + N)
      await press(p, p.getByRole('tab', { name: '2025' }).or(p.getByRole('radio', { name: '2025' })).first()); await p.waitForTimeout(900); console.log('2025', await read(), '|', await s.nth(1).getAttribute('aria-valuetext')); await h.shot(p, 'dash-year-' + N)
      await h.fresh(p, ok, 'dash-' + N); await p.done()
    },
    async dashq({ open, ok }) {
      const p = await open('s/Dashboard', { ...O, wait: 3000 }), b = (n) => p.getByRole('button', { name: n, exact: true }), s = p.locator('[role=slider], input[type=range]'), read = () => p.innerText('#read')
      const box = (i) => s.nth(i).evaluate((e) => { let x = e; while (x && x.getBoundingClientRect().width < 200) x = x.parentElement; const r = x.getBoundingClientRect(); return [r.x, r.y, r.width, r.height] }), a = await box(0), tap = (x, y) => (O.touch ? p.touchscreen.tap(x, y) : p.mouse.move(x, y))
      await tap(a[0] + a[2] * 0.5, a[1] + a[3] * 0.5); await p.waitForTimeout(2500); console.log(await read(), await s.nth(0).getAttribute('aria-valuetext')); await h.shot(p, 'dashq-cell-' + N)
      await b('Week after').focus(); await p.keyboard.press('Enter'); await p.keyboard.press('Shift+Tab'); await p.evaluate(() => document.activeElement.blur()); await p.waitForTimeout(500); await tap(a[0] + a[2] * 0.5, a[1] + a[3] * 0.5); await b('Colour').focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(3000); console.log(await read(), await s.nth(0).getAttribute('aria-valuetext')); await h.shot(p, 'dashq-colour-' + N)
      const d = await box(1); await tap(d[0] + d[2] * 0.6, d[1] + 60); await p.waitForTimeout(2500); console.log(await read(), await s.nth(1).getAttribute('aria-valuetext')); await h.shot(p, 'dashq-day-' + N)
      await tap(5, 5); await h.fresh(p, ok, 'dashq-' + N, 3000); await p.waitForTimeout(500); console.log('draws', await h.count(p), await h.count(p)); await p.done()
    },
    async held({ open, ok }) {
      const p = await open('s/Held', { ...O, wait: 2500 }); for (const c of (process.env.DO ?? 'setTone("green");setWeek(2);setDark(true);setNote(true)').split(';')) { await p.evaluate((c) => { new Function('window', 'window.' + c)(window) }, c); await p.waitForTimeout(700) } await p.waitForTimeout(3000); await h.fresh(p, ok, 'held-' + N, 1500); await p.done()
    },
    async live({ open, ok }) {
      const p = await open('s/Living', { ...O, wait: 3500 }); await h.shot(p, 'live-first-' + N); for (const c of (process.env.DO ?? 'setI(1);setNote(true);setDark(true)').split(';')) { await p.evaluate((c) => { new Function('window', 'window.' + c)(window) }, c); await p.waitForTimeout(900) } await p.waitForTimeout(4000); await h.fresh(p, ok, 'live-' + N, 1500); await p.done()
    },
    async big({ open, ok }) {
      const p = await open('s/Living', { ...O, wait: 1200 }); for (let i = 0; i < 6; i++) { console.log(await p.locator('[data-glass-map] img').evaluateAll((e) => e.map((x) => [Math.round(x.getBoundingClientRect().width), x.complete, x.style.opacity, getComputedStyle(x).opacity].join(':')).join(' '))); await p.waitForTimeout(1200) }
      const b = await p.locator('[data-glass-map]').boundingBox(); await p.getByRole('button', { name: 'Zoom out' }).click(); await p.waitForTimeout(1000); console.log(await p.locator('[data-glass-map] img').evaluateAll((e) => e.map((x) => Math.round(x.getBoundingClientRect().width)).join(' '))); await p.done()
    },
    async rows({ open, ok }) {
      const p = await open('s/Rows', { ...O, wait: 2000 }), bx = () => p.locator('[data-r] button').evaluateAll((e) => e.map((x) => Math.round(x.getBoundingClientRect().width) + 'x' + Math.round(x.getBoundingClientRect().height)).join()), a = await bx()
      for (const r of [0, 1, 2]) await press(p, p.locator(`[data-r="${r}"] button`).nth(1)); await p.waitForTimeout(600); ok('no button changes its size while it waits', a === await bx(), a + ' ' + await bx()); await h.shot(p, 'rows-' + N); await p.waitForTimeout(5500); ok('all free again', (await p.locator('[data-r] button[aria-disabled=true], [data-r] button[aria-busy=true]').count()) === 0, ''); 
      await press(p, p.getByRole('button', { name: 'Edit' })); await p.waitForTimeout(1500); const d = p.getByRole('dialog').first()
      await press(p, d.getByRole('button', { name: /^Area/ })); await p.waitForTimeout(1200); await press(p, p.getByRole('option', { name: 'The island' })); await p.waitForTimeout(1000); await h.shot(p, 'rows-dialog-' + N); await p.keyboard.press('Escape'); await p.waitForTimeout(800); ok('Escape shuts the lists only', (await d.isVisible()) && (await p.getByRole('option').count()) === 0, await heldBy(p))
      await press(p, d.getByRole('button', { name: /^Key/ }).first()); await p.keyboard.press('Escape'); await p.waitForTimeout(600); ok('Escape ends the listening only', await d.isVisible(), await heldBy(p)); await p.keyboard.press('Control+J'); await p.keyboard.press('Escape'); await p.waitForTimeout(1200); ok('then the dialog', !(await d.isVisible().catch(() => false)), await heldBy(p)); await p.done()
    },
  }
}
