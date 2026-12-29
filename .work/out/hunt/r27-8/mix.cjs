module.exports = async ({ open, ok, settle }) => {
  // Fades: after every change the mask says what the box says.
  let p = await open('mix/Tabs', { nogl: true, width: 900 })
  const fades = () => p.evaluate(() => [...document.querySelectorAll('*')].filter((e) => e.style.maskImage || (e.scrollWidth > e.clientWidth + 2 && /auto|scroll/.test(getComputedStyle(e).overflowX))).map((e) => { const far = e.scrollWidth - e.clientWidth, m = e.style.maskImage, right = /calc\(100% - (\d+)px\)/.exec(m)?.[1]; return { far, left: e.scrollLeft, right: +(right ?? 0), want: Math.min(32, Math.max(0, far - e.scrollLeft)) } }))
  const right = async (say) => { await settle(p, 900); const f = await fades(); ok(say, f.every((x) => Math.abs(x.right - x.want) < 2), JSON.stringify(f)) }
  await right('at first'); await p.evaluate(() => window.cols(3)); await right('three columns'); await p.evaluate(() => window.cols(8)); await right('eight'); await p.evaluate(() => window.cols(5)); await right('five')
  await p.evaluate(async () => { for (let i = 0; i < 40; i++) { window.tabs((t) => (i % 3 ? t.slice(0, -1).length ? t.slice(0, -1) : t : [...t, { value: 'n' + i, label: 'New ' + i }, { value: 'm' + i, label: 'More ' + i }])); await new Promise((r) => setTimeout(r, 20)) } window.tab(null) }); await right('forty quick changes')
  await p.evaluate(() => { window.tabs(Array.from({ length: 12 }, (_, i) => ({ value: 'z' + i, label: 'Page ' + i }))); window.tab('z11') }); await right('twelve, at the end'); await p.evaluate(() => { window.tabs((t) => t.slice(0, 7)); window.tab('z6') }); await right('five go at once')
  // At rest nothing runs.
  const writes = await p.evaluate(async () => { let n = 0; const m = new MutationObserver((l) => (n += l.length)); m.observe(document.body, { subtree: true, attributes: true, childList: true }); await new Promise((r) => setTimeout(r, 700)); return n }); ok('at rest nothing changes', writes === 0, writes); await p.done()
  // Ring of the keys.
  for (const touch of [false, true]) {
    p = await open('mix/Keys', { nogl: true, height: 1500, touch, width: touch ? 390 : 1000 })
    const key = (k, i = 0) => p.locator(`[data-glass-key="${k}"]`).nth(i), press = (l) => (touch ? l.tap() : l.click())
    const ring = () => p.evaluate(() => { const e = document.activeElement; return e === document.body ? 'body' : `${e.dataset.glassKey ?? e.id} ${e.matches(':focus-visible')}` })
    for (const k of '1234') await press(key(k)); await settle(p, 600); ok(`${touch ? 'finger' : 'mouse'}: no ring after the pad comes back`, !/true/.test(await ring()), await ring())
    await p.keyboard.press('ArrowRight'); await settle(p, 60); ok('an arrow: the ring', /true/.test(await ring()), await ring()); await p.keyboard.type('5678', { delay: 30 }); await settle(p, 600); ok('typed: the ring is back', /true/.test(await ring()), await ring())
    await press(key('9')); await settle(p, 80); ok('pressed again: none', !/true/.test(await ring()), `${await ring()} ${await p.textContent('output')}`)
    await press(key('7', 1)); await press(key('+')).catch(() => {}); ok('calculator: none', !/true/.test(await ring()), await ring()); await p.done()
  }
  // Ask.
  p = await open('mix/Ask', { nogl: true }); const st = (i) => p.locator('button[data-state]').nth(i).evaluate((b) => `${b.dataset.state}|${b.nextElementSibling.textContent}`)
  const over = async (i, ms) => { await p.locator('button[data-state]').nth(i).click(); const seen = []; for (let t = 0; t < ms; t += 60) { const s = await st(i); if (seen.at(-1) !== s) seen.push(s); await settle(p, 60) } return seen.join(' > ') }
  for (const i of [0, 1, 2]) console.log('ask', i, await over(i, 3600)); await p.done()
  p = await open('mix/Items', { height: 700, width: 1200, nogl: true }); const bad = await p.evaluate(() => [...document.querySelectorAll('[data-glass-item-press]')].map((b) => { const row = b.closest('[data-glass-item-cut] > :last-child, [data-glass-item-row], .isolate') ?? b.parentElement, r = getComputedStyle(b, '::before').borderRadius; return [b.textContent, r, getComputedStyle(row).borderRadius] }).filter(([, a, b]) => a !== b)); ok('the press has the corners of its row', !bad.length, JSON.stringify(bad)); await p.keyboard.press('Tab'); await p.keyboard.press('Tab'); await p.keyboard.press('Tab'); await p.locator('text=Alone on a card').hover(); await p.screenshot({ path: __dirname + '/items.png' }); await p.done()
}
