const W = process.env.ONLY
module.exports = async ({ open, ok, settle }) => {
  const edges = async (p, loc, hit) => { const r = await loc.boundingBox(); for (const [n, x, y] of [['tl', 4, 4], ['tr', r.width - 4, 4], ['bl', 4, r.height - 4], ['br', r.width - 4, r.height - 4], ['mid', r.width / 2, r.height / 2]]) await hit(n, r.x + x, r.y + y) }
  if (!W || W === 'zone') for (const touch of [false, true]) {
    const p = await open('zlc/Zone', { nogl: true, touch, width: 390, height: 700 }), f = p.getByRole('combobox', { name: 'Time zone' }), tap = (x, y) => (touch ? p.touchscreen.tap(x, y) : p.mouse.click(x, y))
    console.log('start', await f.inputValue())
    const shell = p.locator('.w-72').first(); const r = await f.evaluateHandle((e) => { let x = e; while (x.offsetHeight < 38 || x.offsetWidth < 200) x = x.parentElement; return x })
    await edges(p, r.asElement(), async (n, x, y) => { await tap(x, y); await settle(p, 500); console.log(touch ? 'finger' : 'mouse', n, 'open', await p.getByRole('listbox').count(), 'focus', await p.evaluate(() => document.activeElement.getAttribute('aria-label') || document.activeElement.tagName), 'value', await f.inputValue(), JSON.stringify(await p.evaluate(() => { const s = window.said; window.said = []; return s }))); await p.keyboard.press('Escape'); await settle(p, 350); if (!(await f.inputValue())) { await p.getByRole('button', { name: 'Reset' }).click(); await settle(p, 200) } })
    await f.click(); await f.fill('mumbai'); await settle(p, 500); await p.keyboard.press('Enter'); await settle(p, 400)
    console.log('chosen', await f.inputValue()); await p.getByRole('button', { name: 'Save' }).click(); console.log(JSON.stringify(await p.evaluate(() => window.said)))
    await p.getByRole('button', { name: 'Reset' }).click(); await settle(p, 300); ok('reset elsewhere', (await f.inputValue()) === 'Los Angeles', await f.inputValue())
    await p.getByRole('button', { name: 'Save' }).click(); console.log(JSON.stringify(await p.evaluate(() => window.said.at(-1))))
    await f.click(); await f.fill('zzzz'); await settle(p, 500); await p.getByRole('link', { name: 'Ask us' }).click(); console.log('ask', JSON.stringify(await p.evaluate(() => window.said.at(-1))), p.url().slice(-5)); await p.screenshot({ path: __dirname + '/zone.png' }); await p.done()
  }
  if (!W || W === 'card') for (const [width, touch] of [[390, false], [390, true], [800, false]]) {
    const p = await open('zlc/Card', { nogl: true, touch, width, height: 500 }), tap = (x, y) => (touch ? p.touchscreen.tap(x, y) : p.mouse.click(x, y))
    const all = await p.getByRole('textbox').evaluateAll((e) => e.map((x) => [x.getAttribute('aria-label') || x.name || x.autocomplete, ...Object.values(x.getBoundingClientRect().toJSON()).slice(0, 4).map(Math.round)].join(' '))); console.log(width, all.join(' | '))
    const box = await p.getByRole('textbox').first().evaluateHandle((e) => { let x = e; while (x.offsetWidth < 300) x = x.parentElement; return x }); const r = await box.asElement().boundingBox(), out = []
    for (let y = 3; y < r.height; y += (r.height - 6) / 4) { const row = []; for (let x = 6; x < r.width; x += (r.width - 12) / 9) { await p.evaluate(() => document.activeElement.blur()); await tap(r.x + x, r.y + y); await settle(p, 40); row.push(await p.evaluate(() => (document.activeElement.autocomplete ?? document.activeElement.tagName).slice(-7))) } out.push(row.join(' ')) } console.log(out.join('\n')); await p.done()
  }
  if (!W || W === 'lyr') {
    for (const touch of [false, true]) { const p = await open('zlc/Lyr', { nogl: true, touch, width: 390, height: 500 }), tap = (x, y) => (touch ? p.touchscreen.tap(x, y) : p.mouse.click(x, y))
      for (const n of [1, 3, 4]) { const b = p.locator(`[data-line="${n}"] button`); await edges(p, b, async (k, x, y) => { const q = await b.boundingBox(); await tap(q.x + (k.includes('l') ? 6 : k === 'mid' ? q.width / 2 : q.width - 6), q.y + (k[0] === 't' ? 3 : k === 'mid' ? q.height / 2 : q.height - 3)); await settle(p, 450); const s = await p.evaluate(() => { const s = window.said; window.said = []; return JSON.stringify(s) }); ok(`${touch} line ${n} ${k}`, s === `[${n * 2}]`, s) }) }
      await p.done() }
    for (const n of ['LyrFlex', 'LyrMin']) { const p = await open('zlc/' + n, { nogl: true, width: 390, height: 500 }); console.log(n, await p.evaluate(() => [...document.querySelector('.flex.h-96').children].map((e) => e.offsetHeight + ' at ' + Math.round(e.getBoundingClientRect().top)).join(' | '))); await p.screenshot({ path: __dirname + `/${n}.png` }); await p.done() }
    const p = await open('zlc/LyrShow', { nogl: true, width: 390, height: 500 }); await p.getByText('later').click(); await p.getByText('show').click(); await settle(p, 600); ok('shown later stands at its line', await p.evaluate(() => { const l = document.querySelector('[data-sung]').getBoundingClientRect(), b = document.querySelector('ul').parentElement.getBoundingClientRect(); return l.top > 60 && l.bottom < 300 }), await p.evaluate(() => JSON.stringify(document.querySelector('[data-sung]').getBoundingClientRect()))); await p.done()
  }
}
