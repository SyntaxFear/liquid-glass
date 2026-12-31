const S = __dirname + '/pic/'
module.exports = async ({ open, ok, settle }) => {
  const say = (n, v) => console.log(n, JSON.stringify(v))
  const log = (p) => p.evaluate(() => { const l = window.log ?? []; window.log = []; return l })
  const put = async (p, x) => { await p.evaluate((x) => window.set(x), x); await settle(p, 200) }
  const T = {
    async flip() {
      const p = await open('g7/Flip', { width: 700, height: 500, nogl: true }); const read = () => p.evaluate(() => { const f = document.querySelector('#f'), b = f.querySelector('button[aria-pressed]'), r = f.getBoundingClientRect(); return [f.getAttribute('role'), Math.round(r.width) + 'x' + Math.round(r.height), b && [b.getAttribute('aria-label'), b.getAttribute('aria-pressed'), Math.round(b.getBoundingClientRect().width)].join(), [...f.querySelectorAll('[data-flip-side]')].map((s) => s.dataset.flipSide + ':' + getComputedStyle(s).visibility + ':' + s.inert).join(' '), document.activeElement.id || document.activeElement.getAttribute('aria-label'), getComputedStyle(f).cursor] })
      const click = async (s, t = 1100) => { await p.locator(s).click({ force: true, timeout: 2000 }); await settle(p, t) }
      say('start', [await read(), await p.evaluate(() => [window.R.current.id, window.R.current.dataset.x])])
      await click('#t'); say('card', [await log(p), await read()]); await click('#u'); say('card back', [await log(p), await read()]); await click('#in'); await click('#a'); say('own', [await log(p), await read()])
      await click('#send', 1300); say('missing on back', [await log(p), await read()]); await p.locator('#b').fill('B'); await click('#send'); say('sent', await log(p))
      await p.locator('#f button[aria-pressed]').focus(); await p.keyboard.press('Enter'); await settle(p, 1100); say('Enter', [await log(p), await read()]); await p.keyboard.press('Space'); await settle(p, 100); await p.keyboard.press('Space'); await settle(p, 1100); say('Space twice', [await log(p), await read()])
      await put(p, { pressable: false }); await click('#t'); say('not pressable', [await log(p), await read()]); await click('#f button[aria-pressed]'); say('its button', [await log(p), await read()]); await click('#f button[aria-pressed]')
      await put(p, { controls: false, toggleLabel: 'Umdrehen' }); say('no controls', await read()); await p.locator('#f button[aria-pressed]').focus(); await p.keyboard.press('Tab'); await p.keyboard.press('Shift+Tab'); say('ring', [await read(), await p.evaluate(() => getComputedStyle(document.querySelector('#f')).outline)])
      await put(p, { controls: false, pressable: false }); say('neither', await read()); await put(p, { variant: 'bare', className: 'w-80 rounded-lg' }); say('bare', [await read(), await p.evaluate(() => { const f = document.querySelector('#f'); return [getComputedStyle(f).borderRadius, getComputedStyle(f).position, f.querySelectorAll('canvas').length] })]); await put(p, { flipped: true }); await settle(p, 1100); say('flipped', await read()); await click('#u'); say('refused', [await log(p), await read()]); await p.done()
      const q = await open('g7/Kept', { nogl: true, reduced: true }); await q.locator('#f').click(); await settle(q, 400); await q.evaluate(() => { window.refuse = 1 }); await q.locator('#f').click(); await settle(q, 400); say('kept', [await log(q), await q.evaluate(() => [...document.querySelectorAll('[data-flip-side]')].map((s) => getComputedStyle(s).visibility))]); await q.done()
    },
    async test() {
      const p = await open('g7/Test', { width: 500, height: 600, nogl: true }); let k = 0
      const read = () => p.evaluate(() => { const t = document.querySelector('#t'), w = t.querySelector('blockquote p'); return [t.offsetWidth + 'x' + t.offsetHeight, t.innerText.replace(/\s+/g, ' ').slice(0, 60) + '…' + t.innerText.replace(/\s+/g, ' ').slice(-50), getComputedStyle(w).fontSize, getComputedStyle(w, '::before').content, t.querySelector('blockquote').getAttribute('cite'), t.querySelector('[role=img]')?.getAttribute('aria-label') ?? null, t.querySelector('a')?.getAttribute('href') ?? null, t.querySelectorAll('img').length, [...t.querySelectorAll('button')].map((b) => b.innerText + b.getAttribute('aria-expanded')).join(), t.querySelectorAll('canvas').length, getComputedStyle(t).borderRadius] })
      const gif = 'data:image/gif;base64,R0lGODlhAQABAIAAAP8AAP///yH5BAAAAAAALAAAAAABAAEAAAICRAEAOw=='
      for (const x of [{}, { description: 'Baker', src: gif, rating: 5, href: 'https://example.com/x', trailing: '12 May' }, { avatar: null, rating: null, description: '', trailing: '' }, { avatar: 'AV', rating: 0 }, { rating: 4.5 }, { rating: 9 }, { lines: 2 }, { lines: 2, moreLabel: 'Mehr', lessLabel: 'Weniger' }, { lines: 9 }, { size: 'lg' }, { variant: 'plate', className: 'w-60 rounded-none' }, { variant: 'glass' }, { marks: false, title: 'x' }, { lang: 'de' }, { lang: 'fr' }]) { await put(p, { ...x, key: ++k }); await settle(p, 250); say(JSON.stringify(x).slice(0, 90), await read()); if (x.lines === 2) { await p.locator('#t button').click(); await settle(p, 600); say('  open', await read()) } }
      say('ref', await p.evaluate(() => [window.R.current.id, window.R.current.dataset.x])); await p.done()
    },
    async pics() { for (const n of (process.env.N ?? 'Flips,Tests').split(',')) for (const [w, h, theme] of [[1100, 900, 'light'], [390, 2200, 'dark']]) { const p = await open('g7/' + n, { width: w, height: h, theme, wait: 2500 }); await p.screenshot({ path: S + `${n}${w}.png` }); say('w', await p.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.scrollHeight])); await p.done() } },
  }
  for (const k of (process.env.ONLY ?? Object.keys(T).join()).split(',')) await T[k]()
}
