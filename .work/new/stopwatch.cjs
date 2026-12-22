// Stopwatch: the time on it is the time that went by, whatever happens to frames, tabs, parents and clocks.
module.exports = async ({ open, ok, settle }) => {
  const say = JSON.stringify
  const face = (p, n = 0) => p.evaluate((n) => { const t = document.querySelectorAll('[role=timer]')[n]; return t.querySelector('.t-reel') ? t.querySelector('.sr-only').textContent : t.textContent }, n)
  const ms = (text) => { const [a, ...r] = text.split(':').reverse(); return Math.round(+a * 1000) + (+r[0] || 0) * 60000 + (+r[1] || 0) * 3600000 }
  const read = async (p, n) => ms(await face(p, n))
  const rows = (p) => p.evaluate(() => [...document.querySelectorAll('ul[aria-label=Laps] > li')].map((l) => l.innerText.replace(/\s*\n\s*/g, ' ')))
  const log = (p, name) => p.evaluate((n) => window[n] ?? [], name)
  const press = (p, name, n = 0) => p.getByRole('button', { name, exact: true }).nth(n).click()
  const names = (p) => p.evaluate(() => [...document.querySelectorAll('[role=group] button')].map((b) => b.querySelector('[data-glass-swap]') ? b.textContent : b.innerText.trim()))
  const told = (p) => p.evaluate(() => [...document.querySelectorAll('[role=status]')].map((s) => s.textContent).join(''))

  const parts = [
    async (p, s) => {
      p = await open('stopwatch/Basic', { nogl: true })
      ok('nothing on it, Lap is off', (await face(p)) === '00:00.00' && (await p.getByRole('button', { name: 'Lap' }).getAttribute('aria-disabled')) === 'true', await face(p))
      await press(p, 'Start'); const t0 = Date.now(); await settle(p, 700)
      const off = Math.abs((await read(p)) - (Date.now() - t0)); ok('it runs with the clock', off < 250, String(off)); ok('the focus stays on the button', await p.evaluate(() => /Stop/.test(document.activeElement.textContent)))
      await press(p, 'Lap'); await settle(p, 300); await press(p, 'Lap'); await settle(p, 100); await press(p, 'Lap'); await settle(p, 400); await press(p, 'Stop'); await settle(p, 300)
      const [laps, ran, at] = [(await log(p, 'laps')).at(-1), await log(p, 'ran'), await read(p)], r = await rows(p)
      ok('three laps, told one after the other', laps.length === 3 && (await log(p, 'laps')).map((l) => l.length).join() === '1,2,3', say(laps))
      ok('the laps and the one that runs are the whole', Math.abs(laps.reduce((a, b) => a + b, 0) + ms(r[0].split(' ').at(-1)) - at) <= 30, say([laps, r[0], at]))
      ok('what is told at Stop is what stands there', ran.length === 2 && ran[1][0] === false && Math.floor(ran[1][1] / 10) * 10 === at, say([ran, at]))
      ok('the newest on top, the fastest and the slowest named', r.length === 4 && /^Lap 4 /.test(r[0]) && r.filter((x) => /Fastest/.test(x)).length === 1 && r.filter((x) => /Slowest/.test(x)).length === 1, say(r))
      ok('it is said how long it was', /^\d+\.?\d* seconds?$/.test(await told(p)), await told(p))
      await settle(p, 300); ok('stopped, it stands', (await read(p)) === at)
      await press(p, 'Start'); await settle(p, 300); ok('Start goes on from there', (await read(p)) >= at + 200 && (await read(p)) < at + 900, String((await read(p)) - at)); await press(p, 'Stop')
      await press(p, 'Reset'); await settle(p, 350); ok('Reset: nothing on it, no laps, told once', (await face(p)) === '00:00.00' && (await rows(p)).length === 0 && (await log(p, 'laps')).at(-1).length === 0 && (await log(p, 'reset')).length === 1, say([await face(p), await rows(p)]))
      ok('and the focus is not lost', await p.evaluate(() => /Lap|Reset/.test(document.activeElement.textContent)))
      await p.keyboard.press('Enter'); ok('Lap that is off does nothing', (await log(p, 'reset')).length === 1)
      await p.keyboard.press('Tab'); await p.keyboard.press('Space'); await settle(p, 200); ok('Tab and Space start it', (await read(p)) > 50); for (let i = 0; i < 3; i++) await p.keyboard.press('Enter'); await settle(p, 100); const x = await read(p); await settle(p, 200); ok('fast three times: stopped', (await read(p)) === x); await p.done()
      p = await open('stopwatch/Basic', { nogl: true, touch: true, width: 320, height: 600 }); await p.getByRole('button', { name: 'Start' }).tap(); await settle(p, 250); await p.getByRole('button', { name: 'Lap' }).tap(); s = await p.evaluate(() => ({ wide: document.documentElement.scrollWidth, high: Math.min(...[...document.querySelectorAll('[role=group] button')].map((b) => b.offsetHeight)) })); ok('with a finger on 320 px', s.wide <= 320 && s.high >= 44 && (await rows(p)).length === 2, say(s)); await p.done()
    },
    async (p, s) => {
      p = await open('stopwatch/Hours', { nogl: true }); await settle(p, 300)
      ok('past an hour, as wide as before, nothing cut', /^1:00:0\d\.\d\d$/.test(await face(p, 0)) && await p.evaluate(() => [...document.querySelectorAll('[role=timer]')].every((t) => { const r = document.createRange(); r.selectNodeContents(t); const b = r.getBoundingClientRect(), c = t.getBoundingClientRect(); return b.width <= c.width + 1 })), await face(p, 0))
      ok('a day and more', (await face(p, 1)) === '25:01:01.23', await face(p, 1)); ok('less than nothing, and no number: nothing', (await face(p, 2)) === '00:00.00' && (await face(p, 3)) === '00:00.00' && !/NaN|-/.test((await rows(p)).join()), say(await rows(p))); ok('one place, cut and not rounded', (await face(p, 4)) === '01:01.2', await face(p, 4))
      ok('sizes', (await p.evaluate(() => [...document.querySelectorAll('[role=timer]')].map((t) => parseFloat(getComputedStyle(t).fontSize)))).slice(2).join() === '56,48,48', say(await p.evaluate(() => [...document.querySelectorAll('[role=timer]')].map((t) => parseFloat(getComputedStyle(t).fontSize)))))
      await p.done()
      p = await open('stopwatch/Long', { nogl: true }); ok('123 hours: smaller, on the card', await p.evaluate(() => { const t = document.querySelector('[role=timer]'), r = document.createRange(); r.selectNodeContents(t); return r.getBoundingClientRect().width <= t.clientWidth + 1 && parseFloat(getComputedStyle(t).fontSize) > 24 }), await p.evaluate(() => getComputedStyle(document.querySelector('[role=timer]')).fontSize)); ok('long words are not laid over each other', await p.evaluate(() => { const b = [...document.querySelectorAll('[role=group] button')].map((x) => x.getBoundingClientRect()), g = document.querySelector('[role=group]').getBoundingClientRect(); return b.every((x) => x.left >= g.left && x.right <= g.right + 1) && [...document.querySelectorAll('li')].every((l) => l.scrollWidth <= l.clientWidth + 1) && /Fastest/.test(document.querySelector('ul[aria-label=Laps]').innerText) && getComputedStyle(document.querySelector('li span')).textOverflow !== 'ellipsis' })); await p.done()
      p = await open('stopwatch/Many', { nogl: true }); s = await p.evaluate(() => { const u = document.querySelector('ul[aria-label=Laps]'); return { n: u.children.length, h: u.offsetHeight } }); ok('200 laps scroll', s.n === 201 && s.h <= 205, say(s)); await p.done()
      p = await open('stopwatch/Speech', { nogl: true, dir: 'rtl' }); s = await face(p); ok('the language\'s digits and point, from left to right', s === '٠٢:١٤٫٣٧' && await p.evaluate(() => { const [a, b] = document.querySelectorAll('[role=timer] > span'); return a.getBoundingClientRect().left < b.getBoundingClientRect().left }), s); await p.done()
      p = await open('stopwatch/Seconds', { nogl: true }); ok('whole seconds', (await face(p)) === '00:08'); await press(p, 'Start'); await settle(p, 2300); ok('and they roll on', (await face(p)) === '00:10', await face(p)); await press(p, 'Stop'); await press(p, 'Reset'); await settle(p, 200); ok('and back to nothing', (await face(p)) === '00:00'); await p.done()
    },
    async (p, s) => {
      p = await open('stopwatch/Refusing', { nogl: true }); await press(p, 'Start'); await settle(p, 400); ok('a parent that refuses Start: it stands, and so do the words', (await face(p)) === '00:02.00' && (await log(p, 'ran')).length === 1 && (await p.getByRole('button', { name: 'Start' }).count()) === 1); await p.done()
      p = await open('stopwatch/RefusingStop', { nogl: true }); await press(p, 'Stop'); const a = await read(p); await settle(p, 400); ok('one that refuses Stop: it runs on', (await read(p)) > a + 200); await press(p, 'Lap'); await settle(p, 500); s = await rows(p); ok('and a lap that is refused is none', s.length === 2 && ms(s[0].split(' ').at(-1)) > 700, say(s)); await press(p, 'Lap'); s = (await log(p, 'laps')).at(-1); ok('the next lap is reckoned from what it kept', s.length === 2 && s[1] > 700, say(s)); await p.done()
      p = await open('stopwatch/Late', { nogl: true }); await press(p, 'Start'); await settle(p, 100); ok('late: until then it stands', (await read(p)) === 0); await settle(p, 500); ok('then it runs from the press', (await read(p)) > 450, String(await read(p)))
      await p.evaluate(async () => { const b = [...document.querySelectorAll('button')].find((x) => /Lap/.test(x.textContent)); for (let i = 0; i < 5; i++) { b.click(); await new Promise((r) => setTimeout(r, 20)) } }); await settle(p, 500); s = (await log(p, 'laps')).at(-1); ok('five quick laps, answered late: five', s.length === 5 && (await rows(p)).length === 6 && s.slice(1).every((x) => x >= 10 && x < 300), say(s))
      await press(p, 'Stop'); await settle(p, 600); s = (await log(p, 'ran')).at(-1)[1]; ok('Stop, answered late: the time of the press', Math.abs((await read(p)) - s) <= 10, `${await read(p)} ${s}`)
      await p.evaluate(() => run(true)); await settle(p, 3000); await p.evaluate(() => run(false)); await settle(p, 100); ok('run and stopped from outside', Math.abs((await read(p)) - s - 3000) < 400, `${(await read(p)) - s}`); await p.done()
    },
    async (p, s) => {
      p = await open('stopwatch/Off', { nogl: true }); ok('off: no button works', await p.evaluate(() => [...document.querySelector('[aria-label=Off]').querySelectorAll('button')].every((b) => b.disabled)))
      const far = await read(p, 2); await settle(p, 500); ok('nothing is written off the screen', (await read(p, 2)) === far, `${far} ${await read(p, 2)}`); await p.evaluate(() => scrollTo(0, 9999)); await settle(p, 200); const [near, far2] = [await read(p, 1), await read(p, 2)]; ok('and seen again, it has lost nothing', Math.abs(near - far2) < 600 && far2 > 600, `${near} ${far2}`)
      await p.evaluate(() => scrollTo(0, 0)); await settle(p, 100)
      ok('a clock set back takes nothing away', await p.evaluate(async () => { const t = document.querySelectorAll('[role=timer]')[1], n = (x) => +x.textContent.replace(/\D/g, ''), a = n(t), now = Date.now; Date.now = () => now() - 3600000; await new Promise((r) => setTimeout(r, 300)); const b = n(t); Date.now = now; return b >= a && b < a + 100 }))
      await p.evaluate(() => again()); await settle(p, 60); ok('a parent that renders again changes nothing', (await read(p, 1)) > 0); await p.evaluate(() => there(false)); await settle(p, 200); await p.done()
      p = await open('stopwatch/Off', { nogl: true }); const x = await p.evaluate(async () => { const real = window.requestAnimationFrame; let n = 0; window.requestAnimationFrame = (f) => (n++, real(f)); await new Promise((r) => setTimeout(r, 200)); const a = n; there(false); await new Promise((r) => setTimeout(r, 200)); const b = n; await new Promise((r) => setTimeout(r, 300)); return [a, n - b] }); ok('gone while it runs: no frame is asked for any more', x[0] > 2 && x[1] === 0, say(x)); await p.done()
      p = await open('stopwatch/Basic', { nogl: true, reduced: true }); await press(p, 'Start'); await settle(p, 400); ok('reduced motion: whole seconds only', (await p.evaluate(() => getComputedStyle(document.querySelectorAll('[role=timer] > span')[1]).visibility)) === 'hidden'); await press(p, 'Stop'); await settle(p, 100); ok('and the rest once it stops', (await read(p)) > 300 && (await p.evaluate(() => getComputedStyle(document.querySelectorAll('[role=timer] > span')[1]).visibility)) === 'visible'); await p.done()
      p = await open('stopwatch/Own', { nogl: true }); s = await p.evaluate(() => ({ w: root.offsetWidth, pad: getComputedStyle(root).paddingTop, id: root.id, mine: root.dataset.mine, title: root.title })); ok('own width, room, id, data-*, ref', s.w === 384 && s.pad === '32px' && s.id === 'mine' && s.mine === '1' && s.title === 'Mine', say(s)); await press(p, 'Go'); await settle(p, 100); ok('without laps: one button while it runs', (await p.locator('[role=group] button').count()) === 1); await press(p, 'Halt'); await press(p, 'Zero'); ok('own words', (await face(p)) === '00:00.00' && (await log(p, 'clicks')).length === 3); await p.done()
      p = await open('stopwatch/InForm', { nogl: true }); await press(p, 'Start'); await press(p, 'Lap'); await press(p, 'Stop'); ok('in a form it sends nothing', (await log(p, 'sent')).length === 0); await p.done()
    },
  ]
  for (let i = 0; i < parts.length; i += 2) await Promise.all(parts.slice(i, i + 2).map((part) => part()))
}
