const S = __dirname + '/pic/'
module.exports = async ({ open, ok, settle }) => {
  const say = (n, v) => console.log(n, JSON.stringify(v))
  const log = (p) => p.evaluate(() => { const l = window.log ?? []; window.log = []; return l })
  const T = {
    async radar() {
      const p = await open('g5/Radar', { width: 800, height: 600, nogl: true })
      const read = () => p.evaluate(() => { const c = document.querySelector('#c'), s = c.querySelector('[role=slider]'); return { t: [...(c.querySelector('table')?.rows ?? [])].map((r) => [...r.cells].map((x) => x.textContent).join('|')), h: c.getBoundingClientRect().height, leg: [...c.querySelectorAll('ul li')].map((x) => x.textContent), vt: s?.getAttribute('aria-valuetext'), lab: s?.getAttribute('aria-label'), vis: [...c.querySelectorAll('[aria-hidden] > span')].map((x) => x.textContent).join('/'), paths: [...c.querySelectorAll('[data-mark]')].map((x) => (x.getAttribute('d') ?? '').length).join(), txt: c.innerText.slice(0, 40) } })
      say('', await read()); say('refs', await p.evaluate(() => [window.R.current?.id, window.R.current?.dataset.x]))
      await p.locator('[role=slider]').focus(); for (const k of ['ArrowRight', 'ArrowRight', 'ArrowLeft', 'End', 'Home', 'Escape']) { await p.keyboard.press(k); await settle(p, 80); say(k, [(await read()).vt, await log(p)]) }
      const b = await p.locator('[role=slider]').boundingBox(); await p.mouse.move(b.x + b.width / 2 + 40, b.y + b.height / 2 + 30); await settle(p, 200); say('mouse', await log(p)); await p.mouse.move(5, 590); say('out', await log(p))
      for (const x of ['{ active: 3 }', '{ active: null }', '{ height: 180, legend: false }', '{ legend: true, series: [{key:"faro"}] }', '{ xLabel: "Mark for", locale: "de" }', '{ format: (v) => v + "!" }', '{ format: { style: "percent" }, max: undefined }', '{ data: [] }', '{ data: [], empty: "Nichts" }', '{ data: D.slice(0, 1) }', '{ data: D.slice(0, 2) }', '{ min: -5 }', '{ min: 3 }', '{ x: (r) => r.of.length }', '{ className: "w-40" }', '{ data: D.map((d) => ({ ...d, lisbon: 0, porto: 0 })), max: undefined }', '{ max: 2 }']) { await p.evaluate((x) => set(x), x); await settle(p, 900); say(x, await read()) }
      await p.done()
    },
    async radarpic() { for (const [w, h, theme] of [[1200, 760, 'light'], [390, 2100, 'dark']]) { const p = await open('g5/Radars', { width: w, height: h, theme, wait: 4000 }); await p.screenshot({ path: S + `rc${w}.png` }); say('w', await p.evaluate(() => document.documentElement.scrollWidth)); await p.done() } },
    async tabs() {
      const p = await open('g5/Tabs', { width: 1100, height: 400, nogl: true })
      const read = () => p.evaluate(() => [[...document.querySelectorAll('#b [role=tab]')].map((e) => `${e.getAttribute('aria-label') ?? e.textContent.trim()}${e.getAttribute('aria-selected') === 'true' ? '*' : ''} ${Math.round(e.getBoundingClientRect().width)}`), [...document.querySelectorAll('[role=tabpanel]')].map((e) => [e.id, e.hidden, e.dataset.y].join()), document.activeElement.getAttribute('aria-label') ?? document.activeElement.textContent.trim().slice(0, 20), document.querySelector('#b').getBoundingClientRect().height, document.querySelector('#b [role=status]').textContent])
      say('', await read()); say('refs', await p.evaluate(() => [window.R.current.id, window.R.current.dataset.x, window.R.current.title, document.querySelector('#b [role=tablist]').getAttribute('aria-label')]))
      const tab = (n) => p.locator('#b [role=tab]').nth(n)
      await tab(2).click(); await p.locator('#p-map input').fill('kept'); say('click map', [await read(), await log(p)])
      await tab(1).click(); await tab(2).click(); say('kept', await p.locator('#p-map input').inputValue()); await log(p)
      await p.keyboard.press('Shift+ArrowLeft'); say('shift left', [await read(), await log(p)])
      await p.evaluate(() => { window.keep = 1 }); await p.keyboard.press('Delete'); await settle(p, 100); say('kept open', [await log(p), (await read())[0].length]); await p.evaluate(() => { window.keep = 0 }); await p.keyboard.press('Delete'); await settle(p, 300); say('closed', [await read(), await log(p)])
      await p.keyboard.press('End'); await p.keyboard.press('ArrowLeft'); await p.keyboard.press('Delete'); await settle(p, 100); say('not closable', [await read(), await log(p)])
      await tab(0).click({ button: 'middle' }); say('middle on pinned', await log(p)); await tab(2).click({ button: 'middle' }); await settle(p, 200); say('middle on load', [await read(), await log(p)])
      await p.locator('#b [data-glass-tabs-add]').click(); await settle(p, 300); say('add', [await read(), await log(p)])
      const a = await tab(1).boundingBox(), z = await tab(3).boundingBox(); await p.mouse.move(a.x + 40, a.y + 14); await p.mouse.down(); await p.mouse.move(a.x + 80, a.y + 14, { steps: 4 }); await p.mouse.move(z.x + z.width / 2 + 40, a.y + 14, { steps: 8 }); await settle(p, 200); await p.mouse.up(); await settle(p, 700); say('drag', [await read(), await log(p)])
      for (const x of [{ size: 'sm' }, { size: 'lg', variant: 'plain' }, { onAdd: null, sortable: false }, { labels: { add: 'Neu', close: 'Schließen', unsaved: 'ungesichert' }, className: 'w-80' }, { value: null }]) { await p.evaluate((x) => set(x), x); await settle(p, 400); say(JSON.stringify(x), [await read(), await p.evaluate(() => [...document.querySelectorAll('#b button.sr-only, #b [data-glass-tabs-add]')].map((e) => e.getAttribute('aria-label') ?? e.textContent))]) }
      await p.evaluate(() => { set({}); tabs([]) }); await settle(p, 300); say('none', await read()); await p.done()
      const q = await open('g5/Own', { nogl: true }); const tt = () => q.evaluate(() => [...document.querySelectorAll('[role=tab]')].map((e) => (e.textContent.trim() || 'P') + (e.getAttribute('aria-selected') === 'true' ? '*' : '')).join('/') + ' || ' + [...document.querySelectorAll('[role=tabpanel]')].map((e) => e.textContent).join()); say('own', await tt()); for (let i = 0; i < 5; i++) { await q.locator('#o [aria-selected=true]').focus(); await q.keyboard.press('Delete'); await settle(q, 120) } say('own', [await tt(), await log(q)]); await q.locator('#nul [role=tab]').first().click(); await q.keyboard.press('Shift+ArrowRight'); say('nul', [await tt(), await log(q)]); await q.done()
    },
    async tabspic() { for (const [w, h, theme] of [[1000, 520, 'light'], [390, 520, 'dark']]) { const p = await open('g5/Looks', { width: w, height: h, theme, wait: 2500 }); await p.screenshot({ path: S + `t${w}.png` }); say('w', await p.evaluate(() => document.documentElement.scrollWidth)); await p.done() } },
  }
  for (const k of (process.env.ONLY ?? Object.keys(T).join()).split(',')) await T[k]()
}
