module.exports = async ({ open }) => {
  const S = __dirname + '/'
  const p = await open('ev', { nogl: true })
  const f = () => p.evaluate(() => { const a = document.activeElement; const r = a.getBoundingClientRect(); const b = document.querySelector('[data-event-scroll]')?.getBoundingClientRect(); return { on: (a.getAttribute('aria-label') ?? a.textContent).slice(0, 60) + ' <' + a.tagName, seen: b && [Math.round(r.top - b.top), Math.round(b.bottom - r.bottom)] , live: [...document.querySelectorAll('[aria-live],[role=status]')].map((x) => x.textContent).filter(Boolean).slice(0, 3) } })
  const k = async (...ks) => { for (const x of ks) { await p.keyboard.press(x); await p.waitForTimeout(450); console.log(x, JSON.stringify(await f())) } }
  const evs = async () => console.log('  EV', JSON.stringify(await p.evaluate(() => window.ev.map((e) => e.value + ' ' + e.start.slice(5) + '>' + (e.end ?? '').slice(5)))))
  await p.locator('[data-stage]').screenshot({ path: S + 'ev-week.png' })
  await p.keyboard.press('Tab'); console.log(JSON.stringify(await f())); await k('Tab', 'ArrowRight', 'Tab', 'Tab')
  await k('ArrowRight', 'ArrowDown', 'ArrowDown', 'ArrowLeft'); 
  await p.evaluate(() => [...document.querySelectorAll('button')].find((b) => /Night shift/.test(b.textContent + b.getAttribute('aria-label')))?.focus()); console.log('night', JSON.stringify(await f()))
  await k('Space', 'ArrowDown', 'ArrowRight', 'Space'); await evs(); await k('Space', 'Shift+ArrowDown', 'Shift+ArrowDown', 'Escape'); await evs(); await k('Space', 'Shift+ArrowUp', 'Space'); await evs()
  await k('Enter', 'Escape'); await k('Home', 'End', 'PageDown', 'PageUp', 'ArrowDown')
  await p.evaluate(() => { const b = document.activeElement; }); await k('Enter'); await evs(); await k('Escape'); console.log(JSON.stringify(await f())); await p.locator('[data-stage]').screenshot({ path: S + 'ev-after.png' })
  for (const v of ['Month', 'Agenda', 'Day']) { await p.getByRole('radio', { name: v }).or(p.getByRole('tab', { name: v })).first().click(); await p.waitForTimeout(600); console.log('VIEW', v); await p.evaluate(() => [...document.querySelectorAll('button')].find((b) => /Trip|Stand-up/.test(b.textContent))?.focus()); await k('Space', 'ArrowRight', 'Space', 'ArrowRight', 'Enter', 'Escape'); await evs(); await p.locator('[data-stage]').screenshot({ path: S + `ev-${v}.png` }) }
}
