const S = __dirname + '/pic/'; require('fs').mkdirSync(S, { recursive: true })
module.exports = async ({ open, ok, settle }) => {
  const say = (n, v) => console.log(n, JSON.stringify(v))
  const T = {
    async dock() {
      const p = await open('g1/Dock', { width: 1280, height: 900, nogl: true, quiet: true })
      say('names', await p.evaluate(() => [...document.querySelectorAll('#d1 [data-glass-dock-tile]')].map((e) => [e.id, e.tagName, e.getAttribute('aria-label'), e.className.includes('mine') || e.className.includes('link'), e.dataset.y, e.getAttribute('aria-disabled'), e.disabled, getComputedStyle(e).backgroundColor, Math.round(e.getBoundingClientRect().width)])))
      say('refs', await p.evaluate(() => [window.r.current?.id, window.b.current?.id, window.r.current.dataset.x, window.r.current.title]))
      say('sizes', await p.evaluate(() => ['d1', 'd2', 'd3', 'd4'].map((i) => { const t = document.querySelector(`#${i} [data-glass-dock-tile]`).getBoundingClientRect(), v = document.querySelector(`#${i} svg`).getBoundingClientRect(); return [t.width, t.height, v.width] })))
      say('sep', await p.evaluate(() => { const e = document.querySelector('#d1 [role=separator]'); const r = e.getBoundingClientRect(); return [r.width, r.height, getComputedStyle(e).backgroundColor, e.getAttribute('aria-orientation')] }))
      for (const i of ['mail', 'off', 'work', 'work', 'fail', 'help']) await p.locator('#' + i).click({ force: true })
      await settle(p, 100)
      say('log', await p.evaluate(() => [window.log.join('|'), location.hash, document.querySelector('#work').getAttribute('aria-busy')].map(String)).catch((e) => p.evaluate(() => [window.log, location.hash, document.querySelector('#work').getAttribute('aria-busy'), document.querySelector('#fail').getAttribute('aria-busy')])))
      await p.evaluate(() => { window.end(); window.no(new Error('x')) }); await settle(p, 900)
      say('after', await p.evaluate(() => [document.querySelector('#work').getAttribute('aria-busy'), document.querySelector('#fail').getAttribute('aria-busy')]))
      for (const n of [0, null, undefined, '', 1, 99, 100, 2.7, -3, 'x']) { await p.evaluate((n) => badge(n), n); await settle(p, 60); say('badge ' + n, await p.locator('#mail').evaluate((e) => [e.getAttribute('aria-label'), e.children.length])) }
      for (const x of [{ size: 'sm' }, { size: 'md' }, { magnify: false, surface: 'liquid', tempo: 'quick' }]) { await p.evaluate((x) => set(x), x); await settle(p, 200); say(JSON.stringify(x), await p.evaluate(() => [document.querySelector('#mail').getBoundingClientRect().width, document.querySelector('#d1 [role=toolbar]').dataset.glassTempo])) }
      await p.evaluate(() => empty(true)); await settle(p, 100); say('empty', await p.locator('#d1').isVisible())
      say('errs', p.errs); await p.done()
      const g = await open('g1/Dock', { width: 1280, height: 900 }); const big = async (id) => { const b = await g.locator(id).boundingBox(); await g.mouse.move(b.x + 20, b.y + 20); await g.mouse.move(b.x + 22, b.y + 22); await settle(g, 1500); return (await g.locator(id).boundingBox()).width }
      say('grow d1', await big('#fun')); await g.screenshot({ path: S + 'dock.png' }); say('no grow d3', await big('#d3 [aria-label="B, 100 new"]'))
      await g.evaluate(() => set({ magnify: false })); await settle(g, 200); say('magnify off later', await big('#fun')); await g.evaluate(() => set({ magnify: true })); say('on again', await big('#fun')); await g.done()
      const k = await open('g1/Dock', { width: 390, theme: 'dark', touch: true, shape: 2 }); await k.screenshot({ path: S + 'dockp.png' }); say('phone', await k.evaluate(() => [document.documentElement.scrollWidth, document.querySelector('#d4').getBoundingClientRect().width])); await k.done()
    },
    async dur() {
      const p = await open('g1/Other', { nogl: true, width: 900, height: 1500, lang: 'en' }); const log = () => p.evaluate(() => { const l = window.log ?? []; window.log = []; return l })
      const read = (id) => p.evaluate((id) => [...document.querySelectorAll(`#${id} [role=listbox]`)].map((l) => { const a = document.getElementById(l.getAttribute('aria-activedescendant')); return [l.getAttribute('aria-label'), l.querySelector('[aria-selected=true]')?.textContent ?? a?.textContent ?? null] }), id)
      await settle(p, 1200)
      for (const i of ['a', 'c', 'all', 'out', 'gap']) say(i, await read(i))
      const key = async (id, n, ...ks) => { await p.locator(`#${id} [role=listbox]`).nth(n).focus(); for (const k of ks) { await p.keyboard.press(k); await settle(p, 120) } await settle(p, 500); say(`${id}.${n} ${ks}`, [await log(), await read(id)]) }
      await key('a', 1, 'ArrowDown', 'ArrowDown', 'ArrowDown'); await key('a', 0, 'End'); await key('a', 0, 'Home')
      await key('c', 0, 'Enter'); await key('c', 0, 'End'); await key('c', 1, 'ArrowDown'); await key('c', 0, 'Home'); await key('c', 1, 'ArrowUp')
      await key('all', 0, 'ArrowDown'); await key('all', 3, 'ArrowUp'); await key('gap', 1, 'ArrowDown'); await key('out', 0, 'ArrowDown')
      await p.locator('text=Send').click(); await p.locator('text=o').first().click().catch(() => {}); await p.evaluate(() => document.querySelector('#other').requestSubmit()); say('sent', await log())
      await p.locator('text=Reset').click(); await settle(p, 300); say('reset', [await read('a'), await read('all'), await log()])
      for (const x of [{ disabled: true }, { readOnly: true }, { readOnly: false, locale: 'de' }, { locale: 'ka', units: ['days', 'hours'] }, { units: ['minutes'], step: 15, min: 0, max: 3600000 }, { value: 7 * 60000, onValueChange: undefined }, { value: 90 * 60000 }, { value: null }, { units: ['hours', 'minutes'], value: 100 * 3600000 }]) { const y = { ...x }; await p.evaluate((x) => set(x), y); await settle(p, 700); say(JSON.stringify(x), await read('a')); if (x.disabled || x.readOnly) { await key('a', 1, 'ArrowDown'); say('attrs', await p.evaluate(() => [document.querySelector('#a').outerHTML.slice(0, 400), new FormData(document.querySelector('#fo')).get('cook')])) } }
      say('ref', await p.evaluate(() => [window.r.current.id, window.r.current.dataset.x])); await p.done()
    },
    async sc() {
      const p = await open('g1/Page', { width: 1000, height: 700 }); const st = () => p.evaluate(() => { const e = document.querySelector('#sp'), r = e.getBoundingClientRect(); return [r.top, r.height, e.hasAttribute('data-shown'), e.style.getPropertyValue('--glass-scroll-progress'), e.dataset.x, getComputedStyle(e).position, getComputedStyle(e).zIndex] })
      const to = async (y) => { await p.evaluate((y) => scrollTo(0, y), y); await settle(p, 200); return [y, await st()] }
      for (const f of [undefined, '#art', 'ref', '#none', '#art']) { await p.evaluate((f) => from(f), f); await settle(p, 100); say('from ' + f, [await to(0), await to(600), await to(1250), await to(1900), await to(2800)]) }
      for (const c of ['rebeccapurple', 'oklch(0.7 0.2 150)', undefined]) { await p.evaluate((c) => col(c), c); await to(1400); await settle(p, 300); await p.screenshot({ path: S + `sc-${c ? c.slice(0, 3) : 'no'}.png`, clip: { x: 0, y: 40, width: 1000, height: 60 } }) }
      await p.done()
      const b = await open('g1/Box', { width: 390, theme: 'dark', shape: 2, touch: true }); await b.evaluate(() => { document.querySelector('#b1').scrollTop = 400; document.querySelector('#b2').scrollTop = 500 }); await settle(b, 500); say('box', await b.evaluate(() => ['s1', 's2'].map((i) => { const e = document.getElementById(i), r = e.getBoundingClientRect(); return [r.left, r.top, r.width, e.style.cssText, e.parentElement.getBoundingClientRect().top] }))); await b.screenshot({ path: S + 'box.png' }); await b.done()
    },
    async demos() { for (const d of ['DockDemos', 'DurDemos', 'ScDemos']) for (const [w, th] of [[1280, 'light'], [390, 'dark']]) { const p = await open('g1/' + d, { width: w, height: d === 'DurDemos' ? 1000 : 800, theme: th, wait: 2500 }); await p.screenshot({ path: S + `${d}-${w}.png` }); say(d, await p.evaluate(() => document.documentElement.scrollWidth)); await p.done() } },
  }
  for (const k of (process.env.ONLY ?? Object.keys(T).join()).split(',')) await T[k]()
}
