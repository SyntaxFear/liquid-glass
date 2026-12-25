// Battery: what it says, how far it is filled, in which colour, and the bolt.
module.exports = async ({ open, ok, settle }) => {
  const say = JSON.stringify
  const read = (p) => p.evaluate(() => { const m = document.querySelector('[role=meter]'), a = (n) => m.getAttribute('aria-' + n), c = m.querySelector('[data-battery-charge]'), b = [...m.querySelectorAll('svg > g path')].at(-1); return { now: a('valuenow'), max: a('valuemax'), text: a('valuetext'), name: a('label') ?? (a('labelledby') ?? '').split(' ').map((i) => document.getElementById(i)?.textContent).join(''), long: c && +(new DOMMatrix(getComputedStyle(c).transform).a * 40).toFixed(2), colour: c && getComputedStyle(c).fill, bolt: b && parseFloat(getComputedStyle(b).scale === 'none' ? 1 : getComputedStyle(b).scale), seen: m.innerText.replace(/\s+/g, ' ').trim(), bad: /NaN|undefined|Infinity/.test(m.outerHTML) } })
  const GREEN = 'rgb(52, 199, 89)', RED = 'rgb(255, 56, 60)'
  const parts = [
    async (p, r) => {
      p = await open('battery/Driven', { nogl: true })
      const use = async (o, ms = 900) => { await p.evaluate((o) => window.use('value' in o && o.value === 'NaN' ? { ...o, value: NaN } : o), o); await settle(p, ms); return read(p) }
      r = await read(p); ok('name, value, green, as long as it says', r.name === 'Phone' && r.text === '64%' && r.now === '64' && r.colour === GREEN && r.long === 25.6 && r.bolt === 0, say(r))
      r = await use({ value: 21 }); ok('21 is green', r.colour === GREEN && r.text === '21%', say(r)); r = await use({ value: 20 }); ok('20 is red, and said to be low', r.colour === RED && r.text === '20%, Low', say(r))
      r = await use({ charging: true }); ok('charging: a bolt, not red, and said', r.colour === GREEN && r.bolt === 1 && r.text === '20%, Charging', say(r)); r = await use({ charging: false }); ok('unplugged: red again, no bolt', r.colour === RED && r.bolt === 0, say(r))
      r = await use({ low: 10 }); ok('a limit of yours', r.colour === GREEN && r.text === '20%', say(r)); r = await use({ low: 0, value: 0 }); ok('`low={0}` is never red', r.colour === GREEN && r.text === '0%', say(r)); await use({ low: undefined })
      r = await use({ value: 1 }); ok('one of a hundred can be seen', r.long === 2.5, say(r)); r = await use({ value: 0 }); ok('nothing is nothing', r.long === 0 && r.text === '0%, Low', say(r)); r = await use({ value: 100 }); ok('full', r.long === 40, say(r))
      for (const [v, t, l] of [[140, '100%', 40], [-5, '0%, Low', 0]]) { r = await use({ value: v }); ok(`${v}: the end`, r.text === t && r.long === l && /^(0|100)$/.test(r.now), say(r)) }
      for (const v of [null, 'NaN']) { r = await use({ value: v }); ok(`${v}: a dash and "No data", not zero and not red`, r.text === 'No data' && /–/.test(r.seen) && !/0%/.test(r.seen) && r.long === 0 && !r.bad, say(r)) }
      r = await use({ value: 0.35, max: 1 }); ok('the browser\'s own level, up to 1', r.text === '35%' && r.long === 14 && r.max === '1', say(r)); r = await use({ value: 0.2 }); ok('low there is 0.2', r.colour === RED, say(r)); r = await use({ value: 3, max: 0 }); ok('no scale: no reading', r.text === 'No data' && !r.bad, say(r))
      await p.evaluate(() => window.use({ max: 5, value: 3, format: (v) => `${v} h left` })); await settle(p, 900); r = await read(p); ok('words of yours', r.text === '3 h left' && /3 h left/.test(r.seen), say(r)); await p.evaluate(() => window.use({ max: 100, format: undefined }))
      r = await use({ locale: 'ar-EG', value: 64, charging: true, chargingLabel: 'يشحن' }); ok('Arabic digits and words of yours', /٦٤/.test(r.text) && /يشحن/.test(r.text), say(r)); await use({ locale: undefined, charging: false, chargingLabel: undefined }, 50)
      r = await use({ showValue: false }); ok('without the figure it is still said', r.seen === 'Phone' && r.text === '64%', say(r)); await use({ showValue: true }, 50)
      for (let i = 0; i <= 50; i++) await p.evaluate((i) => window.use({ value: i * 2, charging: i % 2 === 0 }), i); r = await use({}, 900); ok('fifty quick ones end on the last', r.long === 40 && r.bolt === 1 && r.text === '100%, Charging', say(r))
      // The room it takes does not change with what it says of itself.
      const w = () => p.evaluate(() => document.querySelector('[role=meter] svg').getBoundingClientRect().width); const a = await w(); await use({ charging: false, value: 5 }, 100); ok('as large with a bolt as without', a === (await w()))
      ok('id, data, style, class and ref of the user arrive', await p.evaluate(() => { const m = document.getElementById('mine'); return m.getAttribute('role') === 'meter' && m.dataset.mine === '1' && m.style.marginTop === '7px' && m.className.includes('self-start') && window.ref === m }))
      await p.done()
    },
    async (p, r) => {
      p = await open('battery/Many', { nogl: true }); ok('two hundred, no canvas, no two masks alike', await p.evaluate(() => { const i = [...document.querySelectorAll('mask,clipPath')].map((m) => m.id); return document.querySelectorAll('[role=meter]').length === 200 && !document.querySelector('canvas') && new Set(i).size === i.length })); await p.done()
      p = await open('battery/Long', { nogl: true, width: 320 }); ok('a long name, 320 px: it wraps, and the battery and figure stay whole', await p.evaluate(() => { const m = document.querySelector('[role=meter]'); return document.documentElement.scrollWidth <= 320 && m.querySelector('svg').getBoundingClientRect().width === 44 && /42%/.test(m.innerText) })); await p.done()
      p = await open('battery/Driven', { nogl: true, dir: 'rtl' }); ok('right to left: the row turns, the battery does not', await p.evaluate(() => { const m = document.querySelector('[role=meter]'), s = m.querySelector('svg').getBoundingClientRect(), t = [...m.children].at(-1).getBoundingClientRect(); return t.left < s.left && getComputedStyle(m.querySelector('svg').parentElement).direction === 'ltr' })); await p.done()
      p = await open('battery/Driven', { nogl: true, reduced: true }); await p.evaluate(() => window.use({ value: 10, charging: true })); await settle(p, 40); r = await read(p); ok('reduced motion: there at once', r.long === 4 && r.bolt === 1, say(r)); await p.done()
    },
    async (p) => {
      // The glass one, as the eye has it: how many px along the middle are green, red or empty.
      const eye = async (p) => { const b = await p.locator('[role=meter] > span').first().boundingBox(); const shot = (await p.screenshot({ clip: { x: b.x, y: b.y + b.height * 0.14, width: 115, height: 3 } })).toString('base64'); return p.evaluate(async (s) => { const i = new Image(); i.src = 'data:image/png;base64,' + s; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(i, 0, 0); let green = 0, red = 0; for (let n = 0; n < i.width; n++) { const [r, g, b] = x.getImageData(n, 1, 1, 1).data; if (g - r > 60) green++; else if (r - g > 60 && r - b > 40) red++ } return { green, red } }, shot) }
      p = await open('battery/OnCard', { wait: 2500 }); ok('on dark glass in a light page the bolt goes with the track, not with the glass', await p.evaluate(() => { return new Promise((f) => setTimeout(() => f(getComputedStyle([...document.querySelectorAll('[role=meter]')].find((m) => /Watch/.test(m.innerText)).querySelectorAll('svg > g path')[[...document.querySelectorAll('[role=meter]')].find((m) => /Watch/.test(m.innerText)).querySelectorAll('svg > g path').length - 1]).fill), 100)) }) !== 'rgb(255, 255, 255)'); await p.done()
      p = await open('battery/Glass', { wait: 2500 }); let e = await eye(p); ok('in the tube: a fifth of it, red', e.red > 10 && e.red < 26 && e.green === 0, say(e))
      await p.evaluate(() => { window.set(70); window.plug(true) }); await settle(p, 1800); e = await eye(p); ok('then seven tenths, green', e.green > 52 && e.green < 82 && e.red === 0, say(e))
      const still = await p.evaluate(() => { let n = 0; const o = window.requestAnimationFrame; window.requestAnimationFrame = (f) => (n++, o(f)); return new Promise((r) => setTimeout(() => { window.requestAnimationFrame = o; r(n) }, 700)) }); ok('and then it rests, charging or not', still < 6, still); await p.done()
    },
  ]
  for (let i = 0; i < parts.length; i += 2) await Promise.all(parts.slice(i, i + 2).map((part) => part()))
}
