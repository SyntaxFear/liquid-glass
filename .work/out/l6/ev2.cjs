module.exports = async ({ open }) => {
  const S = __dirname + '/'
  for (const [scene, view, dir] of [['ev', 'week', 'ltr'], ['ev', 'Agenda', 'ltr'], ['ev', 'Day', 'ltr'], ['evsat', 'week', 'rtl']]) {
  const p = await open(scene, { nogl: true, dir }); console.log('====', scene, view)
  const f = () => p.evaluate(() => { const a = document.activeElement; const r = a.getBoundingClientRect(); const b = document.querySelector('[data-event-scroll]')?.getBoundingClientRect(); return JSON.stringify({ on: (a.getAttribute('aria-label') ?? a.textContent).slice(0, 70) + ' <' + a.tagName, seen: b && [Math.round(r.top - b.top), Math.round(b.bottom - r.bottom)], live: [...document.querySelectorAll('[role=status],[aria-live]')].map((x) => x.textContent).filter(Boolean).at(-1), ev: window.ev.map((e) => e.start.slice(5) + '>' + (e.end ?? '').slice(5)).join(' ') }) })
  const k = async (...ks) => { for (const x of ks) { await p.keyboard.press(x); await p.waitForTimeout(400); console.log(x.padEnd(16), await f()) } }
  if (view !== 'week') { await p.getByText(view, { exact: true }).first().click(); await p.waitForTimeout(700) }
  await p.evaluate(() => [...document.querySelectorAll('button[aria-label]')].find((b) => /Night shift/.test(b.getAttribute('aria-label')))?.focus()); console.log(await f()); await p.locator('[data-stage]').screenshot({ path: S + `ev-${scene}-${view}.png` })
  await k('Space', 'ArrowDown', 'ArrowRight', 'Shift+ArrowDown', 'Space', 'Space', 'Shift+ArrowUp', 'ArrowUp', 'Escape', 'ArrowDown', 'ArrowDown', 'ArrowUp', 'ArrowRight', 'Home', 'End', 'PageDown', 'PageUp', 'Enter', 'Escape', 'Tab')
  if (view === 'week') { await p.evaluate(() => [...document.querySelectorAll('button[aria-label]')].find((b) => /Trip/.test(b.getAttribute('aria-label')))?.focus()); await k('Space', 'ArrowRight', 'ArrowDown', 'Shift+ArrowRight', 'Space', 'Delete'); await p.locator('[data-stage]').screenshot({ path: S + `ev-${scene}-${view}-2.png` }) }
  }
}
