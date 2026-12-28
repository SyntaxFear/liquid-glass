// Country Picker: every country is found by what people write, and what is seen, said and sent is one country.
module.exports = async ({ open, ok, settle }) => {
  const at = (p, name = '') => p.locator(`input[role=combobox]${name && `[aria-label="${name}"]`}`)
  const rows = (p) => p.evaluate(() => [...document.querySelectorAll('[data-glass-popup][data-open] [role=option]')].map((r) => r.querySelector('.truncate')?.textContent))
  const heads = (p) => p.evaluate(() => [...document.querySelectorAll('[data-glass-popup][data-open] [role=group]')].map((g) => document.getElementById(g.getAttribute('aria-labelledby'))?.textContent))
  const lit = (p) => p.evaluate(() => document.querySelector('[data-glass-popup] [data-highlighted] .truncate')?.textContent)
  const said = (p, n = 'said') => p.evaluate((n) => JSON.stringify(window[n] ?? []), n)
  const shut = (p) => p.evaluate(() => !document.querySelector('[data-glass-popup][data-open]'))
  const flag = (p) => p.evaluate(() => [...document.querySelectorAll('span')].find((e) => !e.children.length && !e.closest('[data-glass-popup]') && /\p{RI}\p{RI}/u.test(e.textContent))?.textContent)

  const parts = [
    async (p) => {
      p = await open('country-picker/Basic', { nogl: true })
      await at(p).click(); await settle(p, 500)
      let r = await rows(p); ok('all of them, by name', r.length === 250 && r[0] === 'Afghanistan' && r.at(-1) === 'Zimbabwe' && r[1] === 'Åland Islands', `${r.length} ${r.slice(0, 3)}`)
      ok('no headings where none is suggested', (await heads(p)).length === 0)
      for (const [typed, first] of [['uk', 'United Kingdom'], ['holl', 'Netherlands'], ['jp', 'Japan'], ['USA', 'United States'], ['ivory', 'Côte d’Ivoire'], ['cote', 'Côte d’Ivoire'], ['aland', 'Åland Islands'], ['guinea', 'Guinea'], ['turk', 'Türkiye'], ['geo', 'Georgia'], ['kingdom', 'United Kingdom'], ['land is', 'Åland Islands'], ['trinidad and tobago', 'Trinidad & Tobago'], ['antigua and', 'Antigua & Barbuda'], ['bosnia and', 'Bosnia & Herzegovina'], ['sao tome and', 'São Tomé & Príncipe'], ["cote d'iv", 'Côte d’Ivoire'], ['saint lucia', 'St. Lucia'], ['st lucia', 'St. Lucia'], ['st. lucia', 'St. Lucia'], ['guinea bissau', 'Guinea-Bissau'], ['timor leste', 'Timor-Leste'], ['u.k.', 'United Kingdom'], ['u.s.a.', 'United States'], ['the netherlands', 'Netherlands'], ['the gambia', 'Gambia'], ['viet nam', 'Vietnam'], ['macau', 'Macao'], ['hong kong', 'Hong Kong'], ['ıtaly', 'Italy'], [' france ', 'France']]) {
        await at(p).fill(typed); await settle(p, 120); const l = await lit(p); ok(`“${typed}” → ${first}`, (l === first || (typed === 'turk' && /^T(ü|u)rk/.test(l))), `${l}; ${(await rows(p)).slice(0, 4)}`)
      }
      for (const word of ['saint lucia', 'st lucia', 'st. lucia', 'saint barth']) { const none = []; for (let i = 1; i <= word.length; i++) { await at(p).fill(word.slice(0, i)); await settle(p, 40); if (!(await rows(p)).length) none.push(word.slice(0, i)) } ok(`“${word}”, key by key: never none`, !none.length && /^St\. /.test(await lit(p)), none.join()) }
      await at(p).fill('land'); await settle(p, 120); r = await rows(p); ok('one that begins so before one that has it inside', r.length > 5 && !r.includes('Germany'), r.slice(0, 6).join())
      await at(p).fill('zzz'); await settle(p, 120); ok('nothing found is said', await p.getByText('No country found').isVisible())
      await at(p).fill('fran'); await p.keyboard.press('Enter'); await settle(p, 500)
      ok('Enter takes it', (await at(p).inputValue()) === 'France' && (await said(p)) === '["FR"]' && (await shut(p)), await said(p)); ok('its flag stands in the field', (await flag(p)) === '🇫🇷', await flag(p))
      const x = await p.evaluate(() => document.querySelector('input[role=combobox]').getBoundingClientRect().x)
      await p.keyboard.press('ArrowDown'); await settle(p, 500); ok('opened again it stands at France', (await lit(p)) === 'France' && await p.evaluate(() => { const a = document.querySelector('[data-highlighted]').getBoundingClientRect(), b = document.querySelector('[role=listbox]').getBoundingClientRect(); return a.top >= b.top - 1 && a.bottom <= b.bottom + 1 }), await lit(p))
      await p.keyboard.press('Escape'); await settle(p, 400); ok('Escape: shut, the same country, the focus stays', (await shut(p)) && (await at(p).inputValue()) === 'France' && await at(p).evaluate((e) => e === document.activeElement))
      await p.getByRole('button', { name: 'Clear' }).click(); await settle(p, 500); ok('cleared: null', (await said(p)) === '["FR",null]' && (await at(p).inputValue()) === '')
      ok('the words stand where they stood', Math.abs(x - (await p.evaluate(() => document.querySelector('input[role=combobox]').getBoundingClientRect().x))) < 1)
      await at(p).fill('spain'); await p.keyboard.press('Tab'); await settle(p, 400); ok('a whole name is taken as the field is left', (await said(p)) === '["FR",null,"ES"]', await said(p))
      await at(p).fill('xx'); await p.keyboard.press('Tab'); await settle(p, 400); ok('a half one goes back', (await at(p).inputValue()) === 'Spain')
      for (const [text, name] of [['uk', 'United Kingdom'], ['USA', 'United States'], ['fr', 'France'], ['Holland', 'Netherlands'], ['saint lucia', 'St. Lucia'], ['congo', 'St. Lucia']]) { await at(p).fill(text); await p.keyboard.press('Tab'); await settle(p, 300); ok(`“${text}”, then Tab: ${name}`, (await at(p).inputValue()) === name, await at(p).inputValue()) }
      // What the browser fills in: a name, or a code.
      await p.evaluate(() => document.activeElement.blur())
      for (const [text, name, code] of [['Italy', 'Italy', 'IT'], ['PT', 'Portugal', 'PT'], ['USA', 'United States', 'US'], ['Czech Republic', 'Czechia', 'CZ'], ['United States of America', 'United States', 'US'], ["Cote d'Ivoire", 'Côte d’Ivoire', 'CI'], ['Trinidad and Tobago', 'Trinidad & Tobago', 'TT']]) { await p.evaluate((t) => { const i = document.querySelector('input[role=combobox]'); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, t); i.dispatchEvent(new Event('input', { bubbles: true })) }, text); await settle(p, 300); ok(`filled in by the browser: ${text}`, (await at(p).inputValue()) === name && JSON.parse(await said(p)).at(-1) === code && (await shut(p)), await said(p)) }
      await p.done()
    },
    async (p) => {
      p = await open('country-picker/Chosen', { nogl: true })
      ok('begins at France', (await at(p).inputValue()) === 'France')
      await at(p).click(); await settle(p, 500); let r = await rows(p)
      ok('the suggested first, once, in your order', r[0] === 'Georgia' && /^T/.test(r[1]) && r.length === 250 && new Set(r).size === 250, `${r.length} ${r.slice(0, 3)}`)
      ok('two headings', (await heads(p)).join() === 'Suggested,All countries', (await heads(p)).join())
      await at(p).fill('uk'); await settle(p, 150); ok('found past the suggested', (await lit(p)) === 'United Kingdom', await lit(p))
      await at(p).fill('suggested'); await settle(p, 150); ok('a heading is no country', (await rows(p)).length === 0, (await rows(p)).length)
      await p.keyboard.press('Escape'); await settle(p, 300); await p.done()
      p = await open('country-picker/Empty', { nogl: true }); await at(p).click(); await settle(p, 400); ok('none at all: your words', await p.getByText('None to choose').isVisible()); await p.done()
      p = await open('country-picker/Basic', { nogl: true, lang: 'fr' }); { const none = []; await at(p).click(); for (const word of ['s', 'sa', 'sai', 'sain', 'saint', 'saint-m', 'saint-martin']) { await at(p).fill(word); await settle(p, 60); if (!(await rows(p)).some((r) => r.startsWith('Saint-Martin'))) none.push(word) } ok('in French, on the way to Saint-Martin', !none.length, none.join()) } await p.done()
      p = await open('country-picker/German', { nogl: true }); ok('in German', (await at(p).inputValue()) === 'Österreich')
      await at(p).click(); await settle(p, 400); r = await rows(p); ok('sorted as German has it', r[0] === 'Deutschland' && r.indexOf('Österreich') < r.indexOf('Polen') && r.indexOf('Ägypten') < r.indexOf('Belgien')); ok('your headings', (await heads(p)).join() === 'Oft gewählt,Alle Länder')
      await at(p).fill('germany'); await settle(p, 150); ok('found by its English name too', (await lit(p)) === 'Deutschland'); await at(p).fill('spanien'); await settle(p, 150); ok('and by its own', (await lit(p)) === 'Spanien'); await at(p).fill('Germany'); await p.keyboard.press('Tab'); await settle(p, 300); ok('its English name, then Tab', (await at(p).inputValue()) === 'Deutschland'); await p.done()
    },
    async (p) => {
      p = await open('country-picker/Odd', { nogl: true })
      ok('small letters are the same code', (await at(p, 'Small').inputValue()) === 'Georgia' && (await p.evaluate(() => document.querySelector('[name=small]').value)) === 'GE')
      ok('an empty text is none', (await at(p, 'Nothing').inputValue()) === '')
      ok('one that is not served any more still has its name', (await at(p, 'Not served').inputValue()) === 'France')
      await at(p, 'Not served').click(); await settle(p, 400); ok('and cannot be chosen', JSON.stringify(await rows(p)) === '["Germany","Italy","France"]' && await p.evaluate(() => document.querySelector('[data-open] [role=option]:last-child').getAttribute('aria-disabled') === 'true'), JSON.stringify(await rows(p))); await p.keyboard.press('Escape')
      ok('no country: its letters', (await at(p, 'No country').inputValue()) === 'QQ'); await p.done()
      p = await open('country-picker/Refusing', { nogl: true }); await at(p).fill('fran'); await p.keyboard.press('Enter'); await settle(p, 600)
      ok('refused: Germany stays, flag and name', (await at(p).inputValue()) === 'Germany' && (await flag(p)) === '🇩🇪' && (await said(p)) === '["FR"]'); await p.done()
      p = await open('country-picker/Late', { nogl: true }); await at(p).fill('fran'); await p.keyboard.press('Enter'); await settle(p, 600); ok('80 ms late: France', (await at(p).inputValue()) === 'France' && (await flag(p)) === '🇫🇷'); await p.done()
      p = await open('country-picker/Changing', { nogl: true })
      await p.evaluate(() => window.speak('de')); await settle(p, 200); ok('another language: the name goes along', (await at(p).inputValue()) === 'Frankreich', await at(p).inputValue())
      await at(p).click(); await settle(p, 400); await p.evaluate(() => window.only(['JP', 'FR'])); await settle(p, 200); ok('other countries while it is open', (await rows(p)).length === 2)
      await p.evaluate(() => window.only([])); await settle(p, 200); ok('its own gone from the list: it stays what is held', (await at(p).inputValue()) === 'Frankreich' && (await said(p)) === '[]', await said(p)); await p.done()
      p = await open('country-picker/Several', { nogl: true }); await at(p).fill('uk'); await p.keyboard.press('Enter'); await settle(p, 300); ok('in a Multi Select', (await said(p)) === '[["JP","GB"]]', await said(p)); await p.done()
    },
    async (p) => {
      p = await open('country-picker/InForm', { nogl: true })
      const save = p.getByRole('button', { name: 'Save' })
      await save.click(); await settle(p, 300); ok('required: not sent, and said', (await said(p, 'sent')) === '[]' && (await p.getByText('Choose one.').count()) > 0)
      await at(p).fill('jap'); await p.keyboard.press('Enter'); await settle(p, 300); ok('Enter in the list does not send the form', (await said(p, 'sent')) === '[]')
      await save.click(); await settle(p, 200); ok('sent once, as its code', (await said(p, 'sent')) === '[[["country","JP"]]]', await said(p, 'sent'))
      ok('the label names it', await p.getByLabel('Country', { exact: true }).evaluate((e) => e.matches('input[role=combobox]')))
      await p.getByRole('button', { name: 'Reset' }).click(); await settle(p, 300); ok('reset: empty', (await at(p).inputValue()) === '' && !(await flag(p))?.includes('🇯🇵'))
      await p.evaluate(() => window.off(true)); await settle(p, 200); ok('off by the fieldset', await at(p).isDisabled()); await p.done()
      p = await open('country-picker/Basic', { nogl: true, touch: true, width: 390 }); await at(p).tap(); await settle(p, 500); await p.getByRole('option', { name: 'Albania' }).tap(); await settle(p, 500); ok('a finger', (await at(p).inputValue()) === 'Albania'); await p.done()
      p = await open('country-picker/Basic', { nogl: true, in: 'Dialog' }); await at(p).click(); await settle(p, 400); await p.keyboard.press('Escape'); await settle(p, 400)
      ok('in a dialog the first Escape shuts the list alone', (await shut(p)) && await p.getByRole('dialog').isVisible()); await p.done()
      p = await open('country-picker/Basic', { wait: 1800 }); const ms = await p.evaluate(async () => { const t = performance.now(); document.querySelector('input[role=combobox]').focus(); document.querySelector('input[role=combobox]').click(); await new Promise((r) => requestAnimationFrame(() => setTimeout(r))); return performance.now() - t }); await settle(p, 1200); ok('with glass: it opens on all of them', (await rows(p)).length === 250, `${Math.round(ms)} ms`); console.log('opens in', Math.round(ms), 'ms'); await p.done()
    },
  ]
  await Promise.all([0, 1].map(async () => { for (let f; (f = parts.shift()); ) await f() }))
}
