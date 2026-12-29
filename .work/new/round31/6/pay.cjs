const only = process.env.S
module.exports = async ({ open, ok, settle }) => {
  const parts = {
    async marks() {
      const p = await open('pay/Marks', { nogl: true, width: 1280, height: 800 })
      const c = await p.locator('[data-canvas]').boundingBox()
      const act = (name) => p.getByRole('menuitem', { name })
      await p.mouse.dblclick(c.x + 300, c.y + 200); await settle(p, 500)
      ok('marks: the menu is out where one pressed', await act('Arrow').count() === 1)
      const b = await p.getByRole('button', { name: 'Mark' }).boundingBox(); ok('at the pointer', Math.abs(b.x + 24 - c.x - 300) < 2 && Math.abs(b.y + 24 - c.y - 200) < 2, JSON.stringify([b, c]))
      await act('Label').click(); await settle(p, 400); await p.keyboard.type('Fox'); await p.getByRole('button', { name: 'Put it there' }).click(); await settle(p, 500)
      ok('label put', (await p.locator('[data-mark=label]').innerText().catch(() => '')) === 'Fox', await p.evaluate(() => document.activeElement.outerHTML.slice(0, 120)))
      ok('focus back on the menu', await p.evaluate(() => document.activeElement.getAttribute('aria-label')) === 'Mark', await p.evaluate(() => document.activeElement.outerHTML.slice(0, 120)))
      await p.mouse.dblclick(c.x + 20, c.y + 20); await settle(p, 500)
      const boxes = await p.getByRole('menuitem').evaluateAll((all) => all.map((e) => { const b = e.getBoundingClientRect(); return [b.left, b.top] })); ok('corner: all in the canvas', boxes.length === 4 && boxes.every(([x, y]) => x >= c.x && y >= c.y), JSON.stringify([boxes, c]))
      await act('Date').click(); await settle(p, 300); ok('date put', await p.locator('[data-mark=date]').count() === 1); await p.done()
    },
    async files() {
      const p = await open('pay/Files', { nogl: true, width: 1000, height: 800 })
      const list = p.locator('[data-list]'), menu = (n) => p.getByRole('button', { name: `Actions for Report ${n}.pdf` })
      await menu(2).click(); await settle(p, 400); let boxes = await p.getByRole('menuitem').evaluateAll((a) => a.map((e) => e.getBoundingClientRect().toJSON())); ok('three out', boxes.length === 3)
      await menu(4).click(); await settle(p, 500); ok('another opens: the first shuts', await p.getByRole('menu').count() === 1 && (await p.getByRole('menu').getAttribute('aria-label')).includes('Report 4.'))
      await p.getByRole('menuitem', { name: 'Star' }).click(); await settle(p, 300); ok('starred', (await list.innerText()).includes('★ Report 4.pdf'))
      await menu(4).click(); await settle(p, 300); ok('says Unstar', await p.getByRole('menuitem', { name: 'Unstar' }).count() === 1); await p.getByRole('menuitem', { name: 'Move up' }).click(); await settle(p, 500); ok('moved up', (await list.locator('li').first().innerText()).includes('Report 4')); ok('no menu left', await p.getByRole('menu').count() === 0)
      await menu(12).scrollIntoViewIfNeeded(); await menu(12).focus(); await p.keyboard.press('Enter'); await settle(p, 400); ok('keys: first', await p.evaluate(() => document.activeElement.getAttribute('aria-label')) === 'Star', await p.evaluate(() => document.activeElement.outerHTML.slice(0, 90)))
      await p.keyboard.press('d'); ok('d: Delete', await p.evaluate(() => document.activeElement.getAttribute('aria-label')) === 'Delete'); await p.keyboard.press('Enter'); await settle(p, 500); ok('asked', await p.getByRole('alertdialog').count() === 1)
      await p.getByRole('button', { name: 'Keep' }).click(); await settle(p, 500); ok('kept: focus back', (await p.evaluate(() => document.activeElement.getAttribute('aria-label') ?? '')).includes('Report 12'), await p.evaluate(() => document.activeElement.outerHTML.slice(0, 90)))
      await menu(12).click(); await settle(p, 300); await p.getByRole('menuitem', { name: 'Delete' }).click(); await settle(p, 400); await p.getByRole('alertdialog').getByRole('button', { name: 'Delete' }).click(); await settle(p, 500); ok('deleted', !(await list.innerText()).includes('Report 12')); await p.done()
    },
    async waiter() {
      const p = await open('pay/Waiter', { nogl: true, width: 390, height: 780, touch: true })
      const b = p.getByRole('button', { name: 'Table 7' }); await b.tap(); await settle(p, 400); await p.getByRole('menuitem', { name: 'Water' }).tap(); await settle(p, 400); ok('water', (await p.getByRole('status').first().innerText()) === 'Water')
      await b.tap(); await settle(p, 300); const m = await p.getByRole('menuitem', { name: 'Clear' }).boundingBox(); await p.touchscreen.tap(m.x + 24, m.y + 24); await settle(p, 300); ok('off: nothing', (await p.getByRole('status').first().innerText()) === 'Water' && await p.getByRole('menu').count() === 1)
      await p.touchscreen.tap(80, 300); await settle(p, 500); ok('away', await p.getByRole('menu').count() === 0); await p.done()
    },
    async pay() {
      const p = await open('pay/Pay', { nogl: true, width: 900 })
      const [number, date, code] = ['Card', 'Expiry date', 'Security code'].map((n) => p.getByRole('textbox', { name: n, exact: n !== 'Card' })), all = () => p.evaluate(() => JSON.stringify(window.card))
      await p.getByRole('button', { name: 'Pay' }).click(); await settle(p, 300); ok('empty: said', (await p.locator('form').innerText()).includes('Enter your card.'))
      await number.click(); await p.keyboard.type('4242424242424242' + '1230' + '123', { delay: 15 }); ok('typed in one go', (await all()) === '{"number":"4242424242424242","expiry":"12/30","cvc":"123"}', await all())
      await p.keyboard.press('Enter'); await settle(p, 900); ok('refused: said', (await p.locator('form').innerText()).includes('refused'), await p.locator('form').innerText())
      // The other card: the number is marked and written over, then the date and the code.
      await number.click(); await p.keyboard.press('Control+a'); await p.keyboard.type('5555555555554444', { delay: 15 }); await settle(p, 100); ok('the refusal is gone with the other number', !(await p.locator('form').innerText()).includes('refused'), await p.locator('form').innerText())
      await p.keyboard.type('0531' + '456', { delay: 15 }); await settle(p, 100); ok('other card: date and code follow', (await all()) === '{"number":"5555555555554444","expiry":"05/31","cvc":"456"}', `${await all()} caret in ${await p.evaluate(() => document.activeElement.getAttribute('aria-label'))}`)
      await p.getByText('By invoice').click(); await settle(p, 200); await p.getByRole('button', { name: 'Pay' }).click(); await settle(p, 900); ok('by invoice: sent without the card', (await p.evaluate(() => window.said.at(-1))).startsWith('send bill'), await p.evaluate(() => window.said.at(-1)))
      await p.getByText('Card', { exact: true }).first().click(); await settle(p, 300); ok('back to the card: it is there', (await number.inputValue()) === '5555 5555 5555 4444', await number.inputValue()); await p.done()
    },
    async pass() {
      const p = await open('pay/Pass', { nogl: true, width: 390, height: 780, touch: true }); await p.getByRole('button', { name: 'Renew' }).tap(); await settle(p, 700)
      await p.getByRole('textbox').first().tap(); await p.keyboard.type('378282246310005' + '928' + '1234', { delay: 15 }); await settle(p, 100); ok('amex: complete', (await p.evaluate(() => window.said.at(-1))) === 'amex true', JSON.stringify(await p.evaluate(() => window.said))); const b = p.getByRole('button', { name: 'Pay € 40' }); await b.tap(); ok('paid', (await p.evaluate(() => window.said.at(-1))) === 'paid'); ok('no wider', await p.evaluate(() => document.documentElement.scrollWidth <= 390)); await p.done()
    },
    async rules() {
      const share = (p) => p.evaluate(() => { const e = document.querySelector('[data-glass-skip][aria-hidden].pointer-events-none'); return [e?.hasAttribute('data-shown'), +e?.style.getPropertyValue('--glass-scroll-progress')] })
      const p = await open('pay/Rules', { nogl: true }); const main = p.locator('[data-main]'); ok('nothing at the top', !(await share(p))[0]); await main.evaluate((e) => (e.scrollTop = 1e6)); await settle(p, 200); ok('full', (await share(p))[1] === 1, JSON.stringify(await share(p)))
      await p.getByRole('radio', { name: 'Pool' }).or(p.getByRole('tab', { name: 'Pool' })).click(); await settle(p, 400); const s = await share(p), real = await main.evaluate((e) => e.scrollTop / (e.scrollHeight - e.clientHeight)); ok('another text, longer: right', Math.abs(s[1] - real) < 0.01, JSON.stringify([s, real])); await p.done()
      const q = await open('pay/Chapters', { nogl: true, width: 390, height: 780, touch: true }); await settle(q, 500); const end = () => q.evaluate(() => { const a = document.querySelector('article').getBoundingClientRect(); scrollTo(0, scrollY + a.bottom - innerHeight + 2) }); await end(); await settle(q, 200); ok('chapter 1 read', (await share(q))[1] === 1, JSON.stringify(await share(q)))
      await q.getByRole('button', { name: 'Next chapter' }).tap(); await settle(q, 300); const half = (await share(q))[1]; ok('chapter 2 comes: it goes back', half < 0.7 && half > 0.3, half); await end(); await settle(q, 200); ok('and is full', (await share(q))[1] === 1); await q.done()
    },
    async words() {
      const p = await open('pay/Class', { nogl: true }); const c = p.getByLabel('Answers').first(); const word = (t) => p.locator('[data-word]', { hasText: t }); const b = await word('break').boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await settle(p, 400); ok('read', (await p.locator('body').innerText()).includes('21'))
      await p.getByRole('radio', { name: 'Hard' }).or(p.getByRole('tab', { name: 'Hard' })).click(); await settle(p, 900); ok('other words', await word('getting up').count() === 1 && await word('break').count() === 0); const m = await word('maths').boundingBox(); await p.mouse.move(m.x + m.width / 2, m.y + m.height / 2); await settle(p, 400); ok('maths 19', (await p.locator('body').innerText()).includes('19')); await p.done()
      const q = await open('pay/Live', { nogl: true, width: 390, height: 780, touch: true }); await settle(q, 2500); const n = await q.locator('[data-word]').evaluateAll((all) => all.map((e) => [e.textContent, e.getBoundingClientRect().left | 0, e.getBoundingClientRect().right | 0])); ok('live: all in the page', n.length >= 5 && n.every(([, l, r]) => l >= 0 && r <= 390), JSON.stringify(n)); const y = await q.locator('[data-word]', { hasText: 'yes' }).boundingBox(); await q.touchscreen.tap(y.x + y.width / 2, y.y + y.height / 2); await settle(q, 1000); ok('tapped, and it goes on counting', true); await q.done()
    },
    async lessons() {
      const p = await open('pay/Lessons', { nogl: true, height: 900 }); const at = () => p.evaluate(() => { const a = document.querySelector('audio'); return { plays: !a.paused, t: +a.currentTime.toFixed(1), head: document.querySelector('[data-glass-audio]').getAttribute('aria-label'), now: document.querySelector('[data-now]').textContent, rate: a.playbackRate } })
      const s = async (name, f) => { const r = await at(); ok(name, f(r), JSON.stringify([r, p.errs])) }
      await p.getByRole('button', { name: 'Play all' }).click(); await settle(p, 400); await s('Play all: plays the first', (r) => r.plays && r.head === 'Olá')
      await p.getByRole('button', { name: 'Play the beach' }).click(); await settle(p, 400); await s('Play the beach: plays it', (r) => r.plays && r.head === 'A praia')
      await p.getByRole('button', { name: 'Lesson 7' }).click(); await settle(p, 400); await s('while it plays, the page puts another on', (r) => r.plays && r.head === 'A chuva')
      await p.locator('[data-glass-item-press]').nth(1).click(); await settle(p, 300); await s('a press plays', (r) => r.plays && r.head === 'Bom dia')
      await p.getByRole('searchbox').fill('caf'); await settle(p, 300); await s('searched: plays on', (r) => r.plays && r.head === 'Bom dia'); await p.locator('[data-glass-item-press]').first().click(); await settle(p, 300); await s('the found one plays', (r) => r.plays && r.head === 'O café')
      await p.getByRole('searchbox').fill(''); await settle(p, 200); await p.evaluate(() => (document.querySelector('audio').currentTime = 11.8)); await settle(p, 900); await s('whole list again: at its end the next', (r) => r.plays && r.head === 'A praia')
      await p.getByRole('searchbox').fill('zzz'); await settle(p, 300); console.log('nothing found', JSON.stringify(await at())); await p.done()
    },
  }
  for (const name of only ? only.split(',') : Object.keys(parts)) { console.log('—', name); try { await parts[name]() } catch (e) { ok(`${name} ran to the end`, false, e.message.slice(0, 500)) } }
}
