// Duration Picker: what the wheels show, say and send is one length of time, however they are turned.
module.exports = async ({ open, ok, settle }) => {
  const say = JSON.stringify
  const M = 60000, H = 3600000
  /** What stands in the band of each wheel, what is read out, and what the form would get. */
  const now = (p, label) => p.evaluate((label) => {
    const root = label ? document.querySelector(`[data-wheels][aria-label="${label}"]`) : document.querySelector('[data-wheels]')
    const wheels = [...root.querySelectorAll('[data-wheel]')].map((w) => {
      const box = w.getBoundingClientRect(), mid = box.top + box.height / 2
      const row = [...w.querySelectorAll('[data-wheel-window] > span')].filter((r) => r.textContent && +r.style.opacity > 0).map((r) => [Math.abs(r.getBoundingClientRect().top + r.getBoundingClientRect().height / 2 - mid), r.textContent]).sort((a, b) => a[0] - b[0])[0]
      return { seen: row?.[0] < 1.5 ? row[1] : `~${row?.[1]}`, said: w.querySelector('[aria-selected=true]')?.textContent, unit: w.querySelector('[data-wheel-unit]')?.textContent, name: w.getAttribute('aria-label') }
    })
    const input = [...root.children].find((e) => e.tagName === 'INPUT')
    return { seen: wheels.map((x) => x.seen).join(':'), said: wheels.map((x) => x.said).join(', '), units: wheels.map((x) => x.unit).join(), names: wheels.map((x) => x.name).join(), value: input.value, sends: input.name }
  }, label)
  const log = (p, name) => p.evaluate((n) => window[n] ?? [], name)
  const wheel = (p, n = 0) => p.locator('[data-wheel]').nth(n)
  const tap = async (p, n, rows) => { const b = await wheel(p, n).boundingBox(); await p.mouse.click(b.x + b.width / 2, b.y + b.height / 2 + rows * 34) }
  const key = async (p, k, times = 1) => { for (let i = 0; i < times; i++) await p.keyboard.press(k); await settle(p, 1000) }

  const parts = [
    async (p, s) => {
      p = await open('duration-picker/Basic', { nogl: true }); s = await now(p); ok('it starts with its value', s.seen === '1:30' && s.value === String(90 * M) && s.said === '1 hr, 30 min', say(s)); ok('each wheel has its unit and its name', s.names === 'hours,minutes', s.names)
      await tap(p, 1, 1); await settle(p, 1000); s = await now(p); ok('a tap under the band: a minute more', s.seen === '1:31' && s.value === String(91 * M) && (await log(p, 'said')).join() === String(91 * M), say(s))
      await wheel(p, 0).focus(); await key(p, 'ArrowDown', 2); ok('the keys turn the hours', (await now(p)).seen === '3:31'); await p.keyboard.press('ArrowRight'); await key(p, 'End'); ok('End: 59 minutes', (await now(p)).seen === '3:59'); await key(p, 'ArrowDown'); s = await now(p); ok('the minutes go round, the hours stay', s.seen === '3:0' && s.value === String(3 * H), say(s))
      // Both at once: a second wheel is turned before the first one has landed.
      await p.evaluate(() => (window.said = [])); await tap(p, 0, 1); await tap(p, 1, 1); await settle(p, 1400); s = await now(p); ok('two wheels one right after the other: neither is lost', s.seen === '4:1' && s.value === String(4 * H + M), say([s, await log(p, 'said')])); await p.done()
      p = await open('duration-picker/Basic', { nogl: true, touch: true, width: 320, height: 640 }); const b = await wheel(p, 1).boundingBox(); await p.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2 - 34); await settle(p, 900); ok('a finger, 320 px', (await now(p)).seen === '1:29' && await p.evaluate(() => document.documentElement.scrollWidth) <= 320, (await now(p)).seen); await p.done()
      p = await open('duration-picker/Basic', { nogl: true, reduced: true }); await tap(p, 1, 1); await settle(p, 150); ok('reduced motion: there at once', (await now(p)).seen === '1:31', (await now(p)).seen); await p.done()
    },
    async (p, s) => {
      p = await open('duration-picker/Ends', { nogl: true }); await wheel(p, 0).focus(); await key(p, 'ArrowDown'); s = await now(p); ok('over the end: the minutes turn back to it', s.seen === '2:30' && s.value === String(150 * M) && (await log(p, 'said')).join() === String(150 * M), say([s, await log(p, 'said')])); await key(p, 'ArrowDown'); ok('no hour past it', (await now(p)).seen === '2:30')
      await key(p, 'Home'); s = await now(p); ok('no hours: half of one is enough', s.seen === '0:30', s.seen); await p.keyboard.press('ArrowRight'); await key(p, 'ArrowUp'); s = await now(p); ok('what is too short is passed over', +s.value >= 30 * M && s.seen === `0:${+s.value / M}`, say(s)); ok('and is said to be off', await p.evaluate(() => [...document.querySelectorAll('[data-wheel]')[1].querySelectorAll('[aria-disabled=true]')].length > 0)); await p.done()
      p = await open('duration-picker/Odd', { nogl: true }); ok('7 among fives has its row', (await now(p, 'a')).seen === '0:7'); await wheel(p, 1).focus(); await key(p, 'ArrowDown'); s = await now(p, 'a'); ok('on from it: 10', s.seen === '0:10' && s.value === String(10 * M), say(s)); await key(p, 'ArrowUp'); ok('and back', (await now(p, 'a')).seen === '0:7'); ok('30 hours', (await now(p, 'b')).seen === '30:0', (await now(p, 'b')).seen); ok('less than nothing: nothing', (await now(p, 'c')).value === '0'); ok('no number: none', (await now(p, 'd')).value === '' && !/NaN/.test(await p.evaluate(() => document.body.innerText))); ok('ends the wrong way round, a step of none: it stands', (await now(p, 'e')).seen === '0:9', say(await now(p, 'e'))); await p.done()
      p = await open('duration-picker/Units', { nogl: true, height: 1500 }); ok('the larger unit first', (await now(p, 'a')).seen === '2:5' && (await now(p, 'a')).units === 'min,sec', say(await now(p, 'a'))); ok('four wheels', (await now(p, 'b')).seen === '1:2:3:4', say(await now(p, 'b'))); ok('one wheel, up to max', (await now(p, 'c')).seen === '90', (await now(p, 'c')).seen); ok('hours and seconds', (await now(p, 'd')).seen === '1:90', (await now(p, 'd')).seen); ok('no unit: minutes', (await now(p, 'e')).seen === '5'); await p.done()
      p = await open('duration-picker/Speech', { nogl: true }); s = await now(p, 'ar'); ok('Arabic digits', /[٠-٩]/.test(s.seen), say(s)); s = await now(p, 'de'); ok('German units', /Std/.test(s.units) && s.names === 'Tage,Stunden,Minuten', say(s)); await p.done()
    },
    async (p, s) => {
      p = await open('duration-picker/Refusing', { nogl: true }); await tap(p, 1, 1); await settle(p, 1500); s = await now(p); ok('refused: it turns back', s.seen === '1:30' && s.value === String(90 * M) && (await log(p, 'said')).length === 1, say(s)); await p.done()
      p = await open('duration-picker/Late', { nogl: true }); await wheel(p, 0).focus(); await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowRight'); for (let i = 0; i < 5; i++) { await p.keyboard.press('ArrowDown'); await settle(p, 40) } await settle(p, 1500); s = await now(p); ok('answered 250 ms late: nothing is lost', s.seen === '2:5' && (await log(p, 'said')).at(-1) === 2 * H + 5 * M && (await log(p, 'said')).length === 7, say([s, await log(p, 'said')]))
      await p.evaluate(() => put(45 * 60000)); await settle(p, 1200); ok('another from outside', (await now(p)).seen === '0:45'); await p.evaluate(() => put(null)); await settle(p, 600); s = await now(p); ok('none from outside', s.value === '' && s.sends === '' && s.said === ', ', say(s)); await wheel(p, 0).focus(); await p.keyboard.press('ArrowDown'); await settle(p, 1200); s = await now(p); ok('turned from none: what stood there goes with it', s.seen === '1:45', say(s)); await p.evaluate(() => put(6 * 60000)); await settle(p, 1200); ok('and one again', (await now(p)).seen === '0:6', (await now(p)).seen); await p.done()
      p = await open('duration-picker/Off', { nogl: true }); await tap(p, 1, 1); await tap(p, 3, 1); await settle(p, 800); ok('off and only to be read: neither turns', (await log(p, 'said')).length === 0 && (await now(p, 'Off')).seen === '1:30' && (await now(p, 'Read')).seen === '1:30'); await p.done()
      p = await open('duration-picker/Own', { nogl: true }); s = await p.evaluate(() => ({ w: root.offsetWidth, id: root.id, mine: root.dataset.mine, title: root.title, ids: [...document.querySelectorAll('[id]')].map((e) => e.id).filter((x, i, a) => a.indexOf(x) !== i) })); ok('own width, id, data-*, ref', s.w === 384 && s.id === 'mine' && s.mine === '1' && s.title === 'Mine' && !s.ids.length, say(s)); await p.done()
    },
    async (p, s) => {
      p = await open('duration-picker/InForm', { nogl: true }); await settle(p, 100)
      s = await p.evaluate(() => { const g = document.querySelector('[data-wheels]'); const n = (e) => (e.getAttribute('aria-labelledby') ?? '').split(' ').map((id) => { const x = document.getElementById(id); return x?.getAttribute('aria-label') ?? x?.innerText }).join(' '); return [n(g), ...[...g.querySelectorAll('[data-wheel]')].map(n)] }); ok('the Field names them all, and each wheel keeps its own name', s.join() === 'Length,hours,minutes', s.join())
      await p.getByRole('button', { name: 'Save' }).click(); await settle(p, 400); ok('asked for before it is sent, the focus on the first wheel', (await log(p, 'sent')).length === 0 && /Say how long/.test(await p.evaluate(() => document.body.innerText)) && await p.evaluate(() => document.activeElement === document.querySelector('[data-wheel]')))
      await key(p, 'ArrowDown'); ok('the form hears of it once, by its name', (await log(p, 'changes')).join() === `length=${H}`, say(await log(p, 'changes'))); await settle(p, 300); ok('and the message goes', !(await p.evaluate(() => document.querySelector('[data-wheels]').getAttribute('aria-invalid'))))
      await p.getByRole('button', { name: 'Save' }).click(); await settle(p, 200); ok('sent: one field each', say((await log(p, 'sent')).at(-1)) === say([['length', String(H)], ['pause', String(5 * M)]]), say(await log(p, 'sent')))
      await p.getByRole('button', { name: 'Reset' }).click(); await settle(p, 1000); s = await now(p); ok('reset: none again', s.value === '' && s.said === ', ', say(s)); await wheel(p, 0).focus(); await p.keyboard.press('Enter'); await settle(p, 300); ok('Enter takes what stands there', (await now(p)).value === '0', say(await now(p)))
      await p.evaluate(() => shut(true)); await settle(p, 200); await p.evaluate(() => document.querySelector('form').requestSubmit()); await settle(p, 200); ok('in a fieldset that is off: nothing is sent, nothing turns', (await log(p, 'sent')).at(-1).length === 0, say((await log(p, 'sent')).at(-1))); await p.done()
    },
  ]
  for (let i = 0; i < parts.length; i += 2) await Promise.all(parts.slice(i, i + 2).map((part) => part()))
}
