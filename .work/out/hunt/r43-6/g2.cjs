const S = __dirname + '/pic/'
module.exports = async ({ open, ok, settle }) => {
  const say = (n, v) => console.log(n, JSON.stringify(v))
  const T = {
    async bento() {
      const p = await open('g2/Bento', { width: 1100, height: 1500, nogl: true })
      const read = () => p.evaluate(() => { const g = document.querySelector('#g').getBoundingClientRect(); return [...document.querySelectorAll('[id^=t]')].map((e) => { const b = e.getBoundingClientRect(); return [e.id, b.left - g.left, b.top - g.top, b.width, b.height].map((x) => (typeof x === 'number' ? Math.round(x) : x)).join(' ') }) })
      say('refs', await p.evaluate(() => [window.R.current.id, window.R.current.dataset.x, window.Q.current.id, window.Q.current.dataset.y, document.querySelector('#g').getAttribute('aria-label')]))
      for (const [x, w] of [[{}, 1000], [{}, 560], [{}, 400], [{ columns: 3 }, 1000], [{ columns: 3 }, 500], [{ columns: 2 }, 1000], [{ columns: 2, rowHeight: 100 }, 1000], [{ rowHeight: 0 }, 1000], [{ className: 'gap-8 max-w-lg' }, 1000], [{ variant: 'glass' }, 1000]]) { await p.evaluate(([x, w]) => { set(x); wide(w) }, [x, w]); await settle(p, 250); say(JSON.stringify(x) + w, await read()) }
      await p.evaluate(() => { set({}); wide(560); hide(true) }); await settle(p, 250); say('one gone 560', await read())
      await p.evaluate(() => tile({ across: 1, down: 3, title: undefined })); await settle(p, 250); say('t0 1x3', await read())
      await p.locator('#t7 a').click({ position: { x: 5, y: 5 } }); await p.locator('#t7 button').click(); await p.locator('#t0').click(); say('hits', await p.evaluate(() => [location.hash, window.btn, window.hit])); await p.done()
      const g = await open('g2/BentoTwice', { width: 1000, height: 1400, wait: 2500 }); await g.screenshot({ path: S + 'b1.png' }); await g.done()
      const h = await open('g2/BentoTwice', { width: 390, height: 1400, theme: 'dark', wait: 2500 }); await h.screenshot({ path: S + 'b2.png' }); say('w', await h.evaluate(() => document.documentElement.scrollWidth)); await h.done()
    },
    async mag() {
      const p = await open('g2/Mag', { width: 800, height: 700, wait: 1500 }); const b = await p.locator('#m').boundingBox(); let i = 0
      const shot = async (n) => { await settle(p, 1300); await p.screenshot({ path: S + `m${i++}.png`, clip: { x: b.x, y: b.y, width: b.width, height: b.height } }); say(n, await p.evaluate(() => { const h = document.querySelector('#m [aria-hidden]'), c = document.querySelector('#m button'); return [h.style.transform, h.style.opacity, h.dataset.glassReady, c.getAttribute('aria-label'), c.getAttribute('aria-pressed'), c.disabled] })) }
      await p.mouse.move(b.x + 200, b.y + 150); await p.mouse.move(b.x + 210, b.y + 160); await shot('over')
      for (const x of [{ zoom: 1 }, { zoom: 8 }, { size: 'sm' }, { size: 'lg', zoom: 3 }, { detail: 'F' }, { detail: 'F', zoom: 6, label: 'Vergrößern' }, { disabled: true }, {}]) { await p.evaluate((x) => set({ ...x, ...(x.detail ? { detail: window.F } : {}) }), x); await p.mouse.move(b.x + 211, b.y + 160); await p.mouse.move(b.x + 210, b.y + 160); await shot(JSON.stringify(x)) }
      await p.mouse.move(b.x + 100, b.y + 650); await settle(p, 800)
      for (const x of [{ rest: { x: 25, y: 75 } }, { rest: { x: 100, y: 0 } }, {}]) { await p.evaluate((x) => set(x), x); await shot(JSON.stringify(x)) }
      await p.locator('#m button').focus(); await p.keyboard.press('Enter'); await shot('enter'); await p.keyboard.press('Shift+ArrowRight'); await shot('shift right'); await p.keyboard.press('Escape'); await shot('esc')
      say('ref', await p.evaluate(() => [window.R.current.id, window.R.current.dataset.x, window.R.current.title])); await p.done()
    },
    async mags() { for (const [w, theme] of [[900, 'light'], [390, 'dark']]) { const p = await open('g2/Mags', { width: w, height: 1000, theme, wait: 3000 }); await p.screenshot({ path: S + `ms${w}.png` });
      await p.done() } },
  }
  for (const k of (process.env.ONLY ?? Object.keys(T).join()).split(',')) await T[k]()
}
