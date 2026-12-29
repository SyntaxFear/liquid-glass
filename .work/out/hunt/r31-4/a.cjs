const J = JSON.stringify
const O = (process.env.ONLY ?? 'conf,candle,like,mag,vk').split(',')
const foc = (p) => p.evaluate(() => { const a = document.activeElement; return a === document.body ? 'BODY' : `${a.tagName} ${(a.getAttribute('aria-label') || a.innerText || a.value || '').slice(0, 30)}` })
const log = (p) => p.evaluate(() => { const l = window.log ?? []; window.log = []; return l })
const B = (p, n) => p.getByRole('button', { name: n, exact: true }).first()
module.exports = async ({ open, ok, settle }) => {
  const run = async (n, fn, o = {}) => { const p = await open('a/' + n, { nogl: true, timeout: 5000, wait: 600, ...o }); try { await fn(p) } catch (e) { ok(n + ' ran', false, e.message.slice(0, 400)) } await p.done() }
  const paper = (p) => p.locator('[data-glass-confetti]').count()
  if (O.includes('conf')) {
    await run('Chores', async (p) => {
      ok('conf none at first', !(await paper(p))); await p.getByText('Plants').click(); await settle(p, 150); ok('thrown', await paper(p) === 1); await p.getByText('Plants').click(); await settle(p, 100); await p.getByText('Plants').click(); await settle(p, 200); ok('one canvas', await paper(p) === 1)
      await B(p, 'Tomorrow').click(); ok('press through', !(await p.getByRole('checkbox', { checked: true }).count())); await settle(p, 4200); ok('gone, told of each', !(await paper(p)) && (await log(p)).length === 2, '')
    })
    await run('Best', async (p) => { await B(p, 'Finish run').click(); await settle(p, 400); ok('sheet: paper', await paper(p) === 1); const at = await p.evaluate(() => { const c = document.querySelector('[data-glass-confetti]'), g = c.getContext('2d'), d = g.getImageData(0, 0, c.width, c.height).data; let n = 0, x = 0, y = 0; for (let i = 3; i < d.length; i += 4) if (d[i]) { n++; x += ((i - 3) / 4) % c.width; y += Math.floor((i - 3) / 4 / c.width) } return [n, x / n / c.width, y / n / c.height] }); ok('sheet: seen in the window', at[0] > 100, J(at)); await p.keyboard.press('Escape'); await settle(p, 900); ok('sheet shuts, focus back', /Finish/.test(await foc(p)), await foc(p)); await settle(p, 2800); ok('sheet: over', !(await paper(p))) }, { touch: true, width: 390 })
    await run('Best', async (p) => { await B(p, 'Finish run').click(); await settle(p, 300); ok('reduced: paper', await paper(p) === 1); await settle(p, 1500); ok('reduced: over', !(await paper(p))) }, { reduced: true })
    await run('Sent', async (p) => { await B(p, 'Subscribe').click(); await settle(p, 500); ok('sent', await paper(p) === 1 && await p.getByText('Thank you').isVisible()); await settle(p, 3700); ok('sent over', J(await log(p)) === '[["over"]]') })
  }
  if (O.includes('candle')) {
    for (const o of [{}, { touch: true, width: 390, theme: 'dark' }]) await run('Gold', async (p) => {
      const t = o.touch ? 'phone ' : 'desk ', h = () => p.locator('#head').innerText(), s = p.getByRole('slider', { name: 'Gold' }), bx = async () => p.locator('[data-line]').evaluate((e) => { const r = e.ownerSVGElement.getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height } })
      let b = await bx(); if (o.touch) await p.touchscreen.tap(b.x + b.width / 2, b.y + 60); else await p.mouse.move(b.x + b.width / 2, b.y + 60, { steps: 5 }); await settle(p, 300); const a = await h(), v = await s.getAttribute('aria-valuetext').catch((e) => e.message); console.log(t, a, v); await settle(p, 1500); ok(t + 'read stays while the price moves', a === await h(), a + await h())
      if (o.touch) await p.getByRole('tab', { name: 'Day' }).or(p.getByRole('radio', { name: 'Day' })).first().tap(); else await p.getByText('Day', { exact: true }).first().click()
      await settle(p, 900); console.log(t, 'day', await h()); await s.focus(); await p.keyboard.press('Home'); await settle(p, 200); console.log(t, await s.getAttribute('aria-valuetext')); await p.keyboard.press('ArrowRight'); await p.keyboard.press('Escape'); await settle(p, 200)
      await p.getByRole('combobox').first().click(); await settle(p, 600); await p.getByRole('option', { name: 'Yen' }).click(); await settle(p, 900); ok(t + 'yen', /¥/.test(await h()), await h())
      const wide = await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth]); ok(t + 'no wider', wide[0] <= wide[1], J(wide)); if (process.env.PIC) await p.screenshot({ path: process.env.PIC + `/gold${o.touch ? 'p' : ''}.png` })
    }, o)
    await run('Coins', async (p) => { console.log(await p.evaluate(() => [...document.querySelectorAll('svg text')].map((t) => t.textContent).join(' | '))); if (process.env.PIC) await p.screenshot({ path: process.env.PIC + '/coins.png' }) })
  }
  if (O.includes('like')) {
    await run('Recipes', async (p) => {
      const st = (n) => p.getByRole('button', { name: new RegExp('^' + n) }).evaluate((b) => b.getAttribute('aria-pressed') + ' ' + [...b.querySelectorAll('.sr-only')].map((e) => e.textContent).join(' '))
      await p.getByRole('button', { name: /^Soup/ }).click(); await settle(p, 80); ok('optimistic at once', await st('Soup') === 'true Soup 42 likes', await st('Soup')); for (const t of [300, 200, 500]) { await settle(p, t); ok('stays ' + t, await st('Soup') === 'true Soup 42 likes', await st('Soup')) }
      await p.getByRole('button', { name: /^Bread/ }).click(); await settle(p, 80); ok('bread at once', await st('Bread') === 'true Bread 42 likes', await st('Bread')); await settle(p, 1000); ok('bread back', await st('Bread') === 'false Bread 41 likes', await st('Bread'))
      await p.getByRole('button', { name: /^Soup/ }).click(); await settle(p, 1000); ok('off', await st('Soup') === 'false Soup 41 likes', await st('Soup')); ok('told', (await log(p)).length === 3)
      await p.getByRole('button', { name: /^Soup/ }).dblclick(); await settle(p, 1500); console.log('dbl', await st('Soup'), J(await log(p)))
    })
    await run('Photo', async (p) => { await p.locator('#pic').dblclick(); await settle(p, 700); const b = p.getByRole('button', { name: /Like the photo/ }); ok('photo liked', await b.getAttribute('aria-pressed') === 'true' && /1,000/.test(await b.textContent()), await b.textContent()); const x = (await b.boundingBox()).width; await b.click(); await settle(p, 700); ok('photo off', /999/.test(await b.textContent()) && await b.getAttribute('aria-pressed') === 'false'); console.log('w', x, (await b.boundingBox()).width); await p.getByText('999 people').click() })
  }
  if (O.includes('mag')) {
    const lens = (p) => p.evaluate(() => { const l = document.querySelector('[data-glass-fallback]'); return l ? [l.getBoundingClientRect().toJSON(), l.checkVisibility({ opacityProperty: true })] : null })
    await run('Stamp', async (p) => { const m = p.getByRole('button', { name: 'Magnify' }), b = await m.boundingBox(); await p.mouse.move(b.x + 200, b.y + 120, { steps: 6 }); await settle(p, 500); console.log('lens', J(await lens(p))); await B(p, 'Stamp 2').click(); await settle(p, 600); if (process.env.PIC) await p.screenshot({ path: process.env.PIC + '/stamp.png' }) })
    await run('Print', async (p) => { await B(p, 'Seat plan').click(); await settle(p, 800); const m = p.getByRole('button', { name: 'Magnify' }); await m.focus(); await p.keyboard.press('Enter'); await settle(p, 300); ok('put', await m.getAttribute('aria-pressed') === 'true'); for (let i = 0; i < 4; i++) await p.keyboard.press('ArrowRight'); await p.keyboard.press('Escape'); await settle(p, 400); ok('Escape: lens only', await m.getAttribute('aria-pressed') === 'false' && await m.isVisible()); await p.keyboard.press('Escape'); await settle(p, 700); ok('then dialog', !(await p.getByRole('dialog').count())) })
    if (process.env.PIC) for (const theme of ['light', 'dark']) await run('Stamp', async (p) => { const b = await p.getByRole('button', { name: 'Magnify' }).boundingBox(); await p.mouse.move(b.x + 180, b.y + 100, { steps: 6 }); await settle(p, 900); await p.screenshot({ path: process.env.PIC + `/stampgl-${theme}.png` }) }, { nogl: false, theme, width: 500, height: 560 })
  }
  if (O.includes('vk')) {
    const type = async (p, s) => { for (const c of s) await p.getByRole('group', { name: 'Keyboard' }).getByRole('button', { name: c === ' ' ? 'space' : c, exact: true }).click() }
    await run('Library', async (p) => {
      const st = async () => JSON.parse(await p.locator('#state').innerText())
      await p.getByLabel('Title', { exact: true }).click(); await type(p, 'emma'); await B(p, 'Clear title').click(); await type(p, 'dune'); ok('title after clear', (await st()).q === 'dune', J(await st()))
      await p.keyboard.press('Control+a'); await type(p, 'ab'); ok('over the selection', (await st()).q === 'ab', J(await st()))
      await p.getByRole('textbox', { name: 'Tags' }).or(p.getByRole('combobox', { name: 'Tags' })).first().click(); await type(p, 'sea,'); await type(p, 'sun'); await B(p, 'return').click(); await settle(p, 200); ok('tags', J((await st()).tags) === '["sea","sun"]', J(await st()) + J(await log(p)))
      const n = p.getByLabel('Copies').and(p.locator('input:not([type=hidden])')).first(); await n.click(); await p.keyboard.press('Control+a'); await B(p, '123').click(); await type(p, '12'); console.log('copies', await n.inputValue())
      await p.getByLabel('Note').click(); await B(p, 'ABC').click(); await type(p, 'ab cd efgh'); ok('note: capitals, eight', (await st()).note === 'AB CD EF', J(await st())); await B(p, 'return').click(); await settle(p, 100)
      await p.getByLabel('Card').click(); await type(p, 'xy'); await B(p, 'Show').click(); await type(p, 'z'); ok('card goes on at its end', await p.getByLabel('Card').inputValue() === 'xyz', await p.getByLabel('Card').inputValue()); await B(p, 'return').click(); await settle(p, 200); console.log('sent', J(await log(p)))
    })
    await run('Georgian', async (p) => { await p.getByLabel('Other').click(); await type(p, 'ასი'); ok('target', await p.locator('#v').innerText() === 'ასი' && await p.getByLabel('Other').inputValue() === '', await p.locator('#v').innerText()); await B(p, 'Shift').click(); console.log(await p.getByRole('group', { name: 'Keyboard' }).innerText().then((x) => x.replace(/\n/g, ' '))); await type(p, 'შა'); ok('shifted', await p.locator('#v').innerText() === 'ასიშა', await p.locator('#v').innerText()); await B(p, 'Delete').click(); await B(p, 'Delete').click(); await p.keyboard.press('Control+z'); console.log('undo', await p.locator('#v').innerText()) }, { touch: true, width: 390 })
    await run('Find', async (p) => { await p.getByRole('combobox').first().click(); await type(p, 'du'); await settle(p, 700); ok('found', await p.getByRole('option', { name: /Dune/ }).isVisible().catch(() => false)); await B(p, 'return').click(); await settle(p, 300); console.log('find', J(await log(p)), await foc(p)) })
    if (process.env.PIC) for (const theme of (process.env.T ?? 'light,dark').split(',')) await run('Glass', async (p) => { await settle(p, 800); await p.screenshot({ path: process.env.PIC + `/a-${theme}.png` }) }, { nogl: false, theme, width: 1280, height: 1000 })
  }
}
