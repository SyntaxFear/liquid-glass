// Time Zone Picker: a zone is found by what people know of it, and its distance is that of the day that is meant.
module.exports = async ({ open, ok, settle }) => {
  const at = (p, name = '') => p.locator(`input[role=combobox]${name && `[aria-label="${name}"]`}`)
  const rows = (p) => p.evaluate(() => [...document.querySelectorAll('[data-glass-popup][data-open] [role=option]')].map((r) => r.innerText.replace(/\s*\n\s*/g, '|')))
  const heads = (p) => p.evaluate(() => [...document.querySelectorAll('[data-glass-popup][data-open] [role=group]')].map((g) => document.getElementById(g.getAttribute('aria-labelledby'))?.textContent))
  const lit = (p) => p.evaluate(() => document.querySelector('[data-glass-popup] [data-highlighted]')?.innerText.replace(/\s*\n\s*/g, '|') ?? '')
  const said = (p, n = 'said') => p.evaluate((n) => JSON.stringify(window[n] ?? []), n)
  const shut = (p) => p.evaluate(() => !document.querySelector('[data-glass-popup][data-open]'))
  const nogl = true, zone = 'Asia/Tbilisi'

  const parts = [
    async (p) => {
      p = await open('time-zone-picker/Basic', { nogl, zone })
      ok('nothing is asked for before it is used', (await rows(p)).length === 0)
      await at(p).click(); await settle(p, 700)
      let r = await rows(p); ok('all of them, yours first', r.length > 400 && r[0] === 'Tbilisi|Georgia Standard Time|GMT+4' && (await heads(p)).join() === 'Your time zone,All time zones', `${r.length} ${r.slice(0, 3)}; ${await heads(p)}`)
      ok('from west to east', /GMT-11$/.test(r[1]) && /GMT\+14$/.test(r.at(-1)), `${r[1]} … ${r.at(-1)}`); ok('yours is there once', r.filter((x) => x.startsWith('Tbilisi')).length === 1)
      for (const [typed, first] of [['berl', 'Berlin'], ['mumbai', 'Kolkata'], ['san fran', 'Los Angeles'], ['PST', 'Los Angeles'], ['est', 'New York'], ['ist', 'Kolkata'], ['cet', 'Amsterdam'], ['gmt', 'London'], ['msk', 'Moscow'], ['calcutta', 'Kolkata'], ['utc', 'UTC'], ['+4', 'Dubai'], ['+5', 'Karachi'], ['utc+5:30', 'Kolkata'], ['GMT -0330', 'St. John’s'], ['−3', 'Buenos Aires'], ['+5:45', 'Kathmandu'], ['Asia/Tok', 'Tokyo'], ['america/new_york', 'New York'], ['germany', 'Berlin'], ['georgia', 'Tbilisi'], ['kiev', 'Kyiv'], ['sao p', 'São Paulo'], ['central europ', 'Amsterdam'], ['new', 'New York'], ['knox', 'Knox, Indiana'], ["st. john's", 'St. John’s'], ['Tel-Aviv', 'Jerusalem'], ['new_york', 'New York'], ['Pacific Standard Time', 'Los Angeles'], ['Eastern Daylight Time', 'New York'], ['moscow time', 'Moscow'], ['british summer', 'London'], ['usa', 'Los Angeles'], ['uk', 'London'], ['england', 'London'], ['+530', 'Kolkata'], ['new delhi', 'Kolkata'], ['washington dc', 'New York'], ['cuiaba', 'Cuiabá']]) {
        await at(p).fill(typed); await settle(p, 120); const l = await lit(p); ok(`“${typed}” → ${first}`, l.startsWith(first + '|'), `${l}; ${(await rows(p)).slice(0, 4)}`)
      }
      await at(p).fill('+5'); await settle(p, 120); r = await rows(p); ok('“+5” has the half hours behind the hours', r.some((x) => x.endsWith('+5:30')) && r.every((x) => /\+5(:\d+)?$/.test(x)) && r.findIndex((x) => /:/.test(x)) > r.findLastIndex((x) => /\+5$/.test(x)), r.slice(-3).join())
      for (const word of ['utc+5:30', '-3:30', 'pacific standard time', 'central european summer time']) { const none = []; for (let i = 1; i <= word.length; i++) { await at(p).fill(word.slice(0, i)); await settle(p, 40); if (!(await rows(p)).length) none.push(word.slice(0, i)) } ok(`“${word}”, key by key: never none`, !none.length, none.join()) }
      await at(p).fill('your time'); await settle(p, 120); ok('a heading is no zone', (await rows(p)).length === 0)
      await at(p).fill('zzz'); await settle(p, 120); ok('nothing found is said', await p.getByText('No time zone found').isVisible())
      await at(p).fill('tokyo'); await p.keyboard.press('Enter'); await settle(p, 500); ok('Enter takes it', (await at(p).inputValue()) === 'Tokyo' && (await said(p)) === '["Asia/Tokyo"]' && (await shut(p)), await said(p))
      await p.keyboard.press('ArrowDown'); await settle(p, 500); ok('opened again it stands at Tokyo', (await lit(p)).startsWith('Tokyo') && await p.evaluate(() => { const a = document.querySelector('[data-highlighted]').getBoundingClientRect(), b = document.querySelector('[role=listbox]').getBoundingClientRect(); return a.top >= b.top - 1 && a.bottom <= b.bottom + 1 }), await lit(p))
      await p.keyboard.press('Escape'); await settle(p, 400); ok('Escape: shut, the same zone, the focus stays', (await shut(p)) && (await at(p).inputValue()) === 'Tokyo' && await at(p).evaluate((e) => e === document.activeElement))
      await p.getByRole('button', { name: 'Clear' }).click(); await settle(p, 500); ok('cleared: null', (await said(p)) === '["Asia/Tokyo",null]' && (await at(p).inputValue()) === '')
      await at(p).fill('paris'); await p.keyboard.press('Tab'); await settle(p, 400); ok('a whole name is taken as the field is left', JSON.parse(await said(p)).at(-1) === 'Europe/Paris', await said(p)); await at(p).fill('mumbai'); await p.keyboard.press('Tab'); await settle(p, 400); ok('another city of it too', JSON.parse(await said(p)).at(-1) === 'Asia/Kolkata', await said(p)); await at(p).fill('pst'); await p.keyboard.press('Tab'); await settle(p, 400); ok('letters that many share choose none', (await at(p).inputValue()) === 'Kolkata'); await p.done()
      // The first thing that is done is a press on the mark, or typing at once.
      p = await open('time-zone-picker/Basic', { nogl, zone }); await p.locator('[data-glass-pick]').click(); await settle(p, 700); ok('a press on the mark opens all', (await rows(p)).length > 400, (await rows(p)).length); await p.done()
      p = await open('time-zone-picker/Basic', { nogl, zone }); await p.keyboard.press('Tab'); await p.keyboard.type('tok'); await settle(p, 300); await p.keyboard.press('Enter'); await settle(p, 300); ok('typed at once', (await said(p)) === '["Asia/Tokyo"]', await said(p)); await p.done()
    },
    async (p) => {
      p = await open('time-zone-picker/Local', { nogl, zone }); const sent = () => p.evaluate(() => document.querySelector('[name=zone]').value)
      ok('begins at the visitor’s own, unsaid', (await at(p).inputValue()) === 'Tbilisi' && (await sent()) === 'Asia/Tbilisi' && (await said(p)) === '[]', await sent())
      await at(p).fill('tokyo'); await p.keyboard.press('Enter'); await settle(p, 300); await p.getByRole('button', { name: 'Reset' }).click(); await settle(p, 300); ok('a reset goes back to it', (await at(p).inputValue()) === 'Tbilisi' && (await sent()) === 'Asia/Tbilisi', await sent()); await p.done()
      p = await open('time-zone-picker/Local', { nogl, zone: 'Asia/Calcutta' }); await settle(p, 300); ok('an old name of the browser’s is the one of today', (await at(p).inputValue()) === 'Kolkata' && (await p.evaluate(() => document.querySelector('[name=zone]').value)) === 'Asia/Kolkata'); await p.done()
      p = await open('time-zone-picker/Summer', { nogl, zone }); await at(p).click(); await settle(p, 700); ok('in July: summer time, and it opens there', (await lit(p)) === 'Berlin|Central European Time|GMT+2' && (await heads(p)).length === 0, await lit(p)); await p.done()
      p = await open('time-zone-picker/Changing', { nogl, zone }); await at(p).click(); await settle(p, 700); const a = await lit(p); await p.evaluate(() => window.day('2026-07-15')); await settle(p, 400); ok('another day while it is open', a.endsWith('GMT+1') && (await rows(p)).find((x) => x.startsWith('Berlin|')).endsWith('GMT+2') && (await at(p).inputValue()) === 'Berlin', a); await p.done()
      p = await open('time-zone-picker/Empty', { nogl, zone }); await at(p).click(); await settle(p, 400); ok('none at all: your words', await p.getByText('None to choose').isVisible()); await p.done()
      p = await open('time-zone-picker/German', { nogl, zone }); await at(p).click(); await settle(p, 700); let r = await rows(p); ok('in German, the suggested once and in your order', r[0].startsWith('Vienna|Mitteleuropäische Zeit') && r[1].startsWith('Tbilisi|Georgische') && r.filter((x) => x.startsWith('Vienna')).length === 1 && (await heads(p)).join() === 'Oft gewählt,Alle Zeitzonen', r.slice(0, 3).join())
      await at(p).fill('deutschland'); await settle(p, 200); ok('a country in German too', (await lit(p)).startsWith('Berlin|'), await lit(p)); await at(p).fill('mitteleur'); await settle(p, 200); ok('a name in German is found', /Mitteleuro/.test(await lit(p)), await lit(p)); await p.done()
    },
    async (p) => {
      p = await open('time-zone-picker/Odd', { nogl, zone }); await settle(p, 300); const v = async (n) => at(p, n).inputValue()
      ok('an old name is the zone of today', (await v('Old')) === 'Kolkata' && (await p.evaluate(() => document.querySelector('[name=old]').value)) === 'Asia/Kolkata' && (await said(p, 'old')) === '[]', await v('Old')); ok('an alias too', (await v('Alias')) === 'New York', await v('Alias')); ok('Etc/UTC is UTC', (await v('Greenwich')) === 'UTC'); ok('an empty text is none', (await v('Nothing')) === '')
      ok('no zone: its words', (await v('No zone')) === 'Olympus Mons', await v('No zone')); ok('one that is not served has its name', (await v('Not served')) === 'Tokyo')
      await at(p, 'Not served').click(); await settle(p, 600); const r = await rows(p); ok('and cannot be chosen', r.length === 3 && r[0].startsWith('Rome') && r[1].startsWith('Kyiv') && await p.evaluate(() => document.querySelector('[data-open] [role=option][aria-disabled=true]').innerText.startsWith('Tokyo')), r.join()); await p.keyboard.press('Escape'); await settle(p, 300)
      await at(p, 'No zone').click(); await settle(p, 700); ok('a day that is none is today', (await rows(p)).length > 400); await p.done()
      p = await open('time-zone-picker/Stored', { nogl, zone }); await at(p).click(); await settle(p, 700); { const k = (await rows(p)).filter((x) => /^(Kolkata|New York)\|/.test(x)), on = await p.evaluate(() => [...document.querySelectorAll('[data-open] [role=option][aria-selected=true]')].map((e) => e.querySelector('.truncate').textContent).join()); ok('old names in a Multi Select: today’s cities, once, and chosen', k.length === 2 && on.includes('Kolkata') && on.includes('New York'), `${k}; ${on}`) }
      await at(p).fill('tokyo'); await p.keyboard.press('Enter'); await settle(p, 300); ok('and what is held stays as it was given', (await said(p)) === '[["Asia/Calcutta","US/Eastern","Asia/Tokyo"]]', await said(p)); await p.done()
      p = await open('time-zone-picker/Refusing', { nogl, zone }); await at(p).fill('paris'); await p.keyboard.press('Enter'); await settle(p, 600); ok('refused: Tokyo stays', (await at(p).inputValue()) === 'Tokyo' && (await said(p)) === '["Europe/Paris"]'); await p.done()
      p = await open('time-zone-picker/Late', { nogl, zone }); await at(p).fill('paris'); await p.keyboard.press('Enter'); await settle(p, 600); ok('80 ms late: Paris', (await at(p).inputValue()) === 'Paris'); await p.done()
      p = await open('time-zone-picker/Several', { nogl, zone }); await at(p).fill('mumbai'); await p.keyboard.press('Enter'); await settle(p, 300); ok('in a Multi Select', (await said(p)) === '[["Asia/Tokyo","Asia/Kolkata"]]', await said(p)); await p.done()
    },
    async (p) => {
      p = await open('time-zone-picker/InForm', { nogl, zone }); const save = p.getByRole('button', { name: 'Save' })
      await save.click(); await settle(p, 300); ok('required: not sent, and said', (await said(p, 'sent')) === '[]' && (await p.getByText('Choose one.').count()) > 0)
      await at(p).fill('london'); await p.keyboard.press('Enter'); await settle(p, 300); ok('Enter in the list does not send the form', (await said(p, 'sent')) === '[]')
      await save.click(); await settle(p, 200); ok('sent once, as its name', (await said(p, 'sent')) === '[[["zone","Europe/London"]]]', await said(p, 'sent'))
      await p.getByRole('button', { name: 'Reset' }).click(); await settle(p, 300); ok('reset: empty', (await at(p).inputValue()) === ''); await p.evaluate(() => window.off(true)); await settle(p, 200); ok('off by the fieldset', await at(p).isDisabled()); await p.done()
      p = await open('time-zone-picker/Basic', { nogl, zone, touch: true, width: 390 }); await at(p).tap(); await settle(p, 700); ok('no row wider than the list', await p.evaluate(() => { const l = document.querySelector('[role=listbox]'); return l.scrollWidth <= l.clientWidth })); await p.getByRole('option', { name: 'Honolulu' }).tap(); await settle(p, 500); ok('a finger', (await at(p).inputValue()) === 'Honolulu'); await p.done()
      p = await open('time-zone-picker/Basic', { nogl, zone, in: 'Dialog' }); await at(p).click(); await settle(p, 600); await p.keyboard.press('Escape'); await settle(p, 400); ok('in a dialog the first Escape shuts the list alone', (await shut(p)) && await p.getByRole('dialog').isVisible()); await p.done()
      p = await open('time-zone-picker/Basic', { zone, wait: 1800 }); const ms = await p.evaluate(async () => { const t = performance.now(); document.querySelector('input[role=combobox]').focus(); const f = performance.now() - t; document.querySelector('input[role=combobox]').click(); await new Promise((r) => requestAnimationFrame(() => setTimeout(r))); return [f, performance.now() - t].map(Math.round) }); await settle(p, 1200); ok('with glass: it opens on all of them', (await rows(p)).length > 400, ms); console.log('focus, open:', ms, 'ms')
      const key = await p.evaluate(async () => { const i = document.querySelector('input[role=combobox]'), t = performance.now(); i.focus(); document.execCommand('insertText', false, 'b'); await new Promise((r) => requestAnimationFrame(() => setTimeout(r))); return Math.round(performance.now() - t) }); console.log('first letter:', key, 'ms'); await p.done()
    },
  ]
  await Promise.all([0, 1].map(async () => { for (let f; (f = parts.shift()); ) await f() }))
}
