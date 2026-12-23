const fs = require('fs')
module.exports = async ({ open, ok, settle }) => {
  const B = '[data-place] button'
  const at = (p, q = B) => p.evaluate((q) => { const b = document.querySelector(q), bar = document.querySelector('[data-place] [role=progressbar]:not([aria-hidden] *)'), word = [...b.querySelectorAll('span')].find((e) => /absolute inset-0/.test(e.className))?.lastElementChild; return { state: b.dataset.state, name: b.getAttribute('aria-label'), ring: !!b.querySelector('[role=progressbar]'), bar: bar?.getAttribute('aria-valuenow') ?? (bar ? 'unknown' : null), word: word?.querySelector('.t-reel') ? 'share' : (word?.querySelector('.sr-only')?.textContent ?? word?.textContent) } }, q)
  const says = (p) => p.evaluate(() => window.said ?? [])
  const status = (p) => p.locator('[data-place] [role=status]').first().textContent()
  const next = (p) => p.evaluate(() => document.querySelector('[data-next]').getBoundingClientRect().x)
  const till = (p, state) => p.waitForFunction((s) => document.querySelector('[data-place] button').dataset.state === s, state, { timeout: 4000 }).then(() => true, () => false)
  const saved = (p) => { const all = []; p.on('download', async (d) => all.push({ name: d.suggestedFilename(), text: await d.path().then((f) => fs.readFileSync(f, 'utf8'), String) })); return all }
  const answers = (p, how) => p.route('**/files/**', how)

  const yours = async () => {
    const p = await open('download-button/Yours', { nogl: true }), b = p.locator(B), files = saved(p), x = [await next(p)]
    ok('named by its label', (await b.ariaSnapshot()).trim() === '- button "Download"', await b.ariaSnapshot())
    await b.dblclick(); await settle(p, 350); let a = await at(p)
    ok('a double click starts it, once, and stops nothing', (await says(p)).join() === 'start' && a.state === 'pending', JSON.stringify([await says(p), a]))
    ok('how far is not known: the word, and a bar that says so', a.word === 'Downloading' && a.ring && a.bar === 'unknown' && a.name === 'Stop the download', JSON.stringify(a)); x.push(await next(p))
    for (const s of [0, 0.424, 1]) { await p.evaluate((s) => window.d.progress(s), s); await settle(p, 60); x.push(await next(p)) }
    await p.evaluate(() => window.d.progress(0.424)); await settle(p, 60); a = await at(p); ok('it says how far: 42', a.word === 'share' && a.bar === '42', JSON.stringify(a))
    for (const [s, is] of [[-1, '0'], [7, '100'], [NaN, 'unknown'], [null, 'unknown']]) { await p.evaluate((s) => window.d.progress(s), s); await settle(p, 40); ok(`told ${s}: ${is}`, (await at(p)).bar === is, (await at(p)).bar) }
    await p.evaluate(() => window.d.done(new Blob(['mine']))); await till(p, 'success'); await settle(p, 400); x.push(await next(p)); a = await at(p)
    ok('there: saved under its name, and said', files.length === 1 && files[0].name === 'own.txt' && files[0].text === 'mine' && a.word === 'Downloaded' && (await status(p)) === 'Downloaded' && (await says(p)).join() === 'start,there' && a.bar === null, JSON.stringify([files, a, await says(p)]))
    await b.click(); await settle(p, 300); ok('a press fetches it again', (await says(p)).filter((s) => s === 'start').length === 2 && (await at(p)).state === 'pending')
    const old = await p.evaluateHandle(() => window.d); await b.click(); await settle(p, 60); a = await at(p)
    ok('a press on the ring stops it: no error', a.state === 'idle' && a.word === 'Download' && (await old.evaluate((d) => d.signal.aborted)) && !(await says(p)).some((s) => /Error/.test(s)), JSON.stringify([a, await says(p)]))
    await b.click(); await settle(p, 300); await old.evaluate((d) => { d.progress(0.9); d.done(new Blob(['late'])) }); await settle(p, 200); a = await at(p)
    ok('what the stopped one still says is not heard', a.state === 'pending' && a.bar === 'unknown' && files.length === 1, JSON.stringify([a, files.length]))
    const shake = p.evaluate(async () => { const b = document.querySelector('[data-place] button'), out = []; const t = performance.now(); while (performance.now() - t < 500) { await new Promise(requestAnimationFrame); out.push(new DOMMatrix(getComputedStyle(b).transform).m41) } return out })
    await p.evaluate(() => window.d.fail(new Error('gone'))); const s = await shake; a = await at(p); x.push(await next(p))
    ok('it fails: shaken, said, and the next press tries again', a.state === 'failed' && a.word === 'Try again' && a.name === 'Download' && (await status(p)) === 'Try again' && Math.max(...s) > 0.8 && (await says(p)).at(-1) === 'Error: gone', JSON.stringify([a, await says(p)]))
    await b.click(); await settle(p, 60); ok('within a moment nothing says it runs', (await at(p)).state === 'idle'); await p.evaluate(() => window.d.done()); await settle(p, 100); ok('there at once: the check, no ring; nothing returned, nothing saved', (await at(p)).state === 'success' && files.length === 1)
    ok('nothing beside it moved in all that', new Set(x).size === 1, x); await p.done()
  }
  const link = async () => {
    const body = 'x'.repeat(5000)
    const one = async (name, how, check) => { const p = await open('download-button/Basic', { nogl: true, quiet: true }), files = saved(p); await p.evaluate(() => { const click = HTMLAnchorElement.prototype.click; HTMLAnchorElement.prototype.click = function () { window.asked = this.download; click.call(this) } }); await answers(p, how); await p.locator(B).click(); await p.waitForFunction(() => ['success', 'failed'].includes(document.querySelector('[data-place] button').dataset.state), null, { timeout: 5000 }).catch(() => {}); await settle(p, 400); const a = await at(p); ok(name, check(a, files, await says(p), await p.evaluate(() => window.asked)), JSON.stringify([a.state, files.map((f) => [f.name, f.text.length]), await says(p), await p.evaluate(() => window.asked)])); await p.done() }
    await one('an address: saved whole, under the end of it', (r) => r.fulfill({ body }), (a, f, s) => a.state === 'success' && f[0].name === 'map one.bin' && f[0].text === body && s.join() === 'there')
    await one('under the name the server says', (r) => r.fulfill({ body, headers: { 'content-disposition': 'attachment; filename="plain.txt"; filename*=UTF-8\'\'r%C3%A9sum%C3%A9.txt' } }), (a, f, s, asked) => asked === 'résumé.txt')
    await one('a 404 is no file', (r) => r.fulfill({ status: 404, body: 'no' }), (a, f, s) => a.state === 'failed' && !f.length && s.join() === 'Error: The server answered 404.')
    await one('no network', (r) => r.abort(), (a, f, s) => a.state === 'failed' && !f.length && /TypeError/.test(s.join()))
    await one('an empty file is a file', (r) => r.fulfill({ body: '' }), (a, f) => a.state === 'success' && f[0].text === '')
    // Piece by piece, with a length, with none, and with one that is not true.
    const p = await open('download-button/Basic', { nogl: true }), files = saved(p)
    await p.evaluate(() => { window.fetch = async (_, { signal }) => new Response(new ReadableStream({ start: (c) => { window.piece = (n) => c.enqueue(new Uint8Array(n)); window.end = () => c.close(); window.breaks = () => c.error(new TypeError('network error')); signal.addEventListener('abort', () => c.error(signal.reason)) } }), { headers: window.heads }) })
    const run = async (heads, pieces) => { await p.evaluate((h) => void (window.heads = h), heads); await p.locator(B).click(); await settle(p, 300); const out = []; for (const n of pieces) { await p.evaluate((n) => window.piece(n), n); await settle(p, 60); out.push((await at(p)).bar) } return out }
    let r = await run({ 'content-length': '1000' }, [250, 250]); ok('as it comes: 25, 50', r.join() === '25,50', r)
    await p.locator(B).click(); await settle(p, 80); ok('stopped half way: nothing saved, no error', (await at(p)).state === 'idle' && !files.length && !(await says(p)).length)
    r = await run({}, [250]); ok('no length: not known', r.join() === 'unknown', r); await p.evaluate(() => window.end()); await till(p, 'success'); ok('and still whole', (await at(p)).state === 'success')
    r = await run({ 'content-length': '300', 'content-encoding': 'gzip' }, [250, 250]); ok('packed on the way: not known', r.join() === 'unknown,unknown', r); await p.evaluate(() => window.breaks()); await till(p, 'failed'); await settle(p, 100); ok('it breaks off: failed, and nothing saved', (await at(p)).state === 'failed' && files.length === 1, files.length)
    r = await run({ 'content-length': '300' }, [200, 200]); ok('longer than it said: not known', r.join() === '66,unknown', r); await p.done()
    // Another site that lets no page read it: the browser's own.
    const q = await open('download-button/Far', { nogl: true, quiet: true }), opened = []
    await q.route('https://elsewhere.test/**', (r) => (r.request().resourceType() === 'fetch' ? r.abort() : r.fulfill({ body: 'x' })))
    await q.evaluate(() => { HTMLAnchorElement.prototype.click = function () { (window.links ??= []).push([this.href, this.target, this.rel]) } })
    await q.locator(B).click(); await settle(q, 500); opened.push(...(await q.evaluate(() => window.links ?? []))); ok('another site’s: handed to the browser, in a tab of its own', opened.join() === 'https://elsewhere.test/a.png,_blank,noopener' && (await at(q)).state === 'idle' && !(await says(q)).length, JSON.stringify([opened, await says(q)])); await q.done()
  }
  const keys = async () => {
    const p = await open('download-button/Yours', { nogl: true }); await p.keyboard.press('Tab'); await p.keyboard.press('Enter'); await settle(p, 300); const a = await at(p); await p.keyboard.press('Space'); await settle(p, 60)
    ok('Enter starts it and Space stops it; the focus stays', a.state === 'pending' && (await at(p)).state === 'idle' && (await p.evaluate(() => document.activeElement?.matches('[data-place] button')))); await p.done()
    const d = await open('download-button/InDialog', { nogl: true }); await d.locator('[role=dialog] button').first().click(); await settle(d, 300); await d.keyboard.press('Escape'); await d.locator('[role=dialog]').waitFor({ state: 'hidden', timeout: 5000 }).catch(() => {}); ok('Escape goes to the dialog around it', !(await d.locator('[role=dialog]:visible').count())); await d.done()
    const t = await open('download-button/Yours', { nogl: true, touch: true, width: 390 }); await t.locator(B).tap(); await settle(t, 300); const on = (await at(t)).state; await t.locator(B).tap(); await settle(t, 80); ok('a tap starts it, a tap stops it', on === 'pending' && (await at(t)).state === 'idle'); await t.done()
  }
  const rest = async () => {
    const f = await open('download-button/InForm', { nogl: true }); await f.locator('form button').first().click(); await settle(f, 60); ok('it sends no form', !(await says(f)).length); await f.locator('input').press('Enter'); ok('and it is none of its fields', (await says(f)).join() === 'q', await says(f)); await f.done()
    const d = await open('download-button/Off', { nogl: true }); for (const q of ['[data-at=off]', '[data-at=set]']) await d.locator(q).click({ force: true }).catch(() => {}); await settle(d, 60); ok('off: nothing starts', !(await says(d)).length); await d.done()
    const c = await open('download-button/Own', { nogl: true }); await c.evaluate(() => (window.stop = true)); await c.locator(B).click(); await settle(c, 60); await c.evaluate(() => (window.stop = false)); await settle(c, 500); await c.locator(B).click(); await settle(c, 60)
    ok('onClick, which can call it off', (await says(c)).join() === 'click,click,start', await says(c)); ok('your ref, id, style, class and name', await c.evaluate(() => { const b = window.ref.current; return b.id === 'own' && b.dataset.x === '1' && b.style.marginTop === '3px' && b.offsetWidth === 240 && b.getAttribute('aria-label') === 'Download the map' })); await c.done()
    const l = await open('download-button/Leaves', { nogl: true }); await l.locator(B).click(); await settle(l, 300); await l.evaluate(() => window.leave()); await settle(l, 100); ok('gone from the page: the work is told, and no error', (await says(l)).join() === 'abort', await says(l)); await l.done()
    const s = await open('download-button/Soft', { nogl: true }), x = [await next(s)]; await s.locator(B).click(); await settle(s, 300); x.push(await next(s)); await s.evaluate(() => window.d.done()); await settle(s, 100); const on = (await at(s)).state; await settle(s, 700); x.push(await next(s)); ok('soft: `resetAfter` puts the arrow back, and nothing moved', on === 'success' && (await at(s)).state === 'idle' && new Set(x).size === 1, [on, ...x]); await s.done()
    const g = await open('download-button/Again', { nogl: true })
    for (const v of ['glass', 'soft']) {
      const look = () => g.evaluate(async (v) => { const b = document.querySelector(`[data-at=${v}]`), svg = b.querySelector('.absolute svg'), seen = new Set(); for (let i = 0; i < 25; i++) { seen.add([b, svg].map((x) => x.getBoundingClientRect().x.toFixed(1) + x.getBoundingClientRect().width.toFixed(1)).join()); await new Promise((r) => setTimeout(r, 20)) } return { looks: seen.size, same: svg.isConnected } }, v)
      const m = await look(); await g.locator(`[data-at=${v}]`).click(); await settle(g, 900); const n = await look()
      ok(`${v}: a parent that draws itself again moves nothing, at rest and under way`, m.looks === 1 && m.same && n.looks === 1 && n.same, JSON.stringify([m, n]))
    }
    await g.done()
    const z = await open('download-button/Looks', { nogl: true }), h = await z.evaluate(() => [...document.querySelectorAll('[data-place] button')].slice(0, 18).map((b) => [b.offsetHeight, b.offsetWidth])); ok('sizes', [0, 6, 12].map((i) => h[i][0]).join() === '32,40,48' && [3, 9, 15].every((i) => h[i][0] === h[i][1]) && [5, 11, 17].map((i) => h[i].join('x')).join() === '28x28,32x32,40x40', JSON.stringify(h))
    await z.locator(B).first().click(); await settle(z, 900); ok('the ring is a ring of 20 px', await z.evaluate(() => { const r = document.querySelector('[data-place] button [role=progressbar] svg').getBoundingClientRect(); return r.width === 20 && r.height === 20 })); await z.done()
    const n = await open('download-button/Tinted', { nogl: true }); await n.locator(B).click(); await settle(n, 500); const ink = await n.evaluate(() => { const b = document.querySelector('[data-place] button'); return [getComputedStyle(b.querySelector('.bg-current')).backgroundColor, getComputedStyle([...b.querySelectorAll('[data-glass-spin] path')].at(-1)).stroke] }); ok('on a colour: the ring and its square are white, as the words', ink.every((c) => c === 'rgb(255, 255, 255)'), ink); await n.done()
    const de = await open('download-button/Yours', { nogl: true, lang: 'de', reduced: true }); await de.locator(B).click(); await settle(de, 300); await de.evaluate(() => window.d.progress(0.5)); await settle(de, 300); const t = await de.evaluate(() => [...document.querySelectorAll('[data-place] button span.invisible')].map((e) => e.textContent).join('|')); ok('in the page’s language', /100\s%/.test(t), t); await de.done()
  }
  const other = async () => {
    const p = await open('download-button/Other', { nogl: true, quiet: true }), files = saved(p); let hold; const held = new Promise((go) => (hold = go))
    await answers(p, async (r) => { const name = r.request().url().split('/').pop(); if (name === 'slow') await held; return name === 'bad' ? r.fulfill({ status: 404, body: '' }) : r.fulfill({ body: name }) })
    const b = p.locator(B), give = async (name) => { await p.evaluate((n) => window.file(n), name); await settle(p, 80) }
    await b.click(); await till(p, 'success'); await give('bad'); ok('given another file: nothing is said of the one before', (await at(p)).state === 'idle', (await at(p)).state)
    await b.click(); await till(p, 'failed'); await give('slow'); ok('nor of one that failed', (await at(p)).state === 'idle', (await at(p)).state)
    await b.click(); await settle(p, 350); await give('b'); ok('given another while it runs: it goes on', (await at(p)).state === 'pending', (await at(p)).state)
    hold(); await settle(p, 500); ok('and is saved, but not said to be the new one', files.at(-1).text === 'slow' && (await at(p)).state === 'idle', JSON.stringify([files, (await at(p)).state])); await p.done()
  }
  const jobs = [yours, link, rest, keys, other]
  await Promise.all([0, 1].map(async () => { for (let j; (j = jobs.shift()); ) await j() }))
}
