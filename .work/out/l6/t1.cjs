const t = process.argv[2]
module.exports = async ({ open, ok }) => { let p
 const T0 = Date.now(), lap = (n) => console.log('---', n, ((Date.now() - T0) / 1000).toFixed(0) + 's')
 // chart
 for (const d of ['ch7', 'chlong', 'chbar']) for (const [w, dir] of [[390, 'ltr'], [390, 'rtl'], [900, 'ltr']]) { if (dir === 'rtl' && d !== 'ch7') continue
  p = await open(d, { nogl: true, width: w, dir }); const f = p.locator('[role=application],[tabindex="0"]').first(); await f.focus(); await p.keyboard.press('Home'); const o = []
  for (let i = 0; i < 7; i++) { await p.waitForTimeout(260); o.push(await p.evaluate(() => { const s = [...document.querySelectorAll('[data-glass-skip] .truncate')]; const c = s[0].closest('[data-glass-host]').getBoundingClientRect(), l = [...document.querySelectorAll('[data-glass-skip] [data-glass-host]')].find((e) => !e.contains(s[0])).getBoundingClientRect(); const cut = s.filter((e) => e.scrollWidth > e.clientWidth).length; const over = Math.min(c.right, l.right) - Math.max(c.left, l.left) > 0.5; return `${Math.round(c.width)}${cut ? 'cut' + cut : ''}${over ? 'OVER' : ''}${c.left < 0 || c.right > innerWidth ? 'OUT' : ''}` })); await p.keyboard.press('ArrowRight') } console.log(d, w, dir, o.join(' ')); await p.context().close() }
 lap('chart')
 // calendar
 const f = () => p.evaluate(() => (document.activeElement.getAttribute('aria-label') ?? document.activeElement.textContent.slice(0, 20)) + '<' + document.activeElement.tagName + ' ' + (document.activeElement.getAttribute('role') ?? '') + ' | ' + document.querySelector('h2').textContent.slice(0, 24))
 for (const [v, width] of [['Week', 900], ['Day', 900], ['Month', 900], ['Agenda', 900], ['Month', 500], ['Week', 500]]) { p = await open('late', { nogl: true, width }); if (v !== 'Week') { await p.getByText(v, { exact: true }).first().click(); await p.waitForTimeout(500) }
  await p.evaluate(() => [...document.querySelectorAll('button')].find((b) => /Lunch/.test(b.getAttribute('aria-label') ?? b.textContent))?.focus()); console.log(v, width, await f()); for (const k of ['End', 'Home', 'PageDown', 'PageDown', 'ArrowDown', 'PageUp', 'PageUp']) { await p.keyboard.press(k); await p.waitForTimeout(450); console.log('  ', k.padEnd(9), await f()) }
  await p.context().close() }
 p = await open('late', { nogl: true }); await p.evaluate(() => [...document.querySelectorAll('button')].find((b) => /Lunch/.test(b.getAttribute('aria-label')))?.focus()); await p.evaluate(() => window.setEv([])); await p.waitForTimeout(200); console.log('all taken', await f()); await p.evaluate(() => window.setEv([{ value: 'z', label: 'New one', start: '2026-10-27T09:00' }])); await p.waitForTimeout(200); console.log('one comes', await f()); await p.evaluate(() => { document.activeElement.blur() }); await p.waitForTimeout(50); await p.evaluate(() => window.setEv([])); await p.waitForTimeout(200); console.log('not focused, taken', await f()); await p.context().close()
 lap('calendar')
 // arabic
 p = await open('ar', { nogl: true, dir: 'rtl' }); console.log('ar', await p.evaluate(() => [...document.querySelectorAll('[data-c=ar] th[scope=row]')].map((t) => t.textContent + '/' + t.getAttribute('aria-label')).join(' '))); await p.context().close(); p = await open('leap', { nogl: true }); console.log('en', await p.evaluate(() => [...document.querySelectorAll('[data-c=leap] th[scope=row]')].map((t) => t.textContent).join(' '))); await p.context().close()
 // listbox
 for (const d of ['lb', 'lbg', 'lbm']) { p = await open(d, { nogl: true }); const s = async (n) => { await p.waitForTimeout(300); console.log(d, n, await p.evaluate(() => JSON.stringify([window.v, document.activeElement.textContent.slice(0, 10), document.activeElement.getAttribute('role'), document.querySelectorAll('[role=option][tabindex="0"]').length]))) }
  await p.locator('[role=option]').nth(3).click(); await s('press 3'); await p.evaluate(() => window.set((o) => o.filter((x) => x.value !== 'v3'))); await s('3 gone'); await p.keyboard.press('ArrowDown'); await s('down')
  await p.keyboard.press('End'); await s('end'); await p.evaluate(() => window.set((o) => o.slice(0, -2))); await s('last two gone'); await p.evaluate(() => window.set((o) => o.slice().reverse())); await s('reversed'); await p.evaluate(() => window.set((o) => o.map((x, i) => i < 2 ? { ...x, disabled: i === 1 } : x).slice(1))); await s('first gone, second off')
  await p.keyboard.press('Home'); await s('home'); await p.evaluate(() => window.set((o) => o.slice(1))); await s('first gone')
  await p.evaluate(() => document.activeElement.blur()); await p.waitForTimeout(50); await p.evaluate(() => window.set((o) => o.slice(1))); await s('blurred, first gone'); await p.context().close() }
 lap('list')
}
