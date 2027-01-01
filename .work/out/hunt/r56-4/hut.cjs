const S = require('./step.cjs'), L = require('./lib.cjs'), PART = process.env.PART ?? 'a', PHONE = !!process.env.PHONE
module.exports = async ({ open, ok }) => {
  const p = await open('hut/App', { nogl: !process.env.GL, theme: process.env.DARK ? 'dark' : 'light', ...(PHONE ? { width: 390, height: 800, touch: true } : { width: 1280, height: 860 }) })
  const st = S(p, 'hu' + (PHONE ? 'p' : 'm') + PART), B = (name, x = true) => p.getByRole('button', { name, exact: x }), go = (l) => (PHONE ? l.tap() : l.click()), F = PHONE && await L.finger(p)
  const nav = async (n) => { if (PHONE) { await go(B('Toggle sidebar').first()); await p.waitForTimeout(700) } await go(p.getByRole('button', { name: n, exact: n !== 'Guests' }).first()) }
  if (PART === 'a') {
    await st('invoice fails', async () => { await p.waitForTimeout(700); await go(B('Invoice of Ines Duarte')) }, 2200)
    await st('again, stopped', async () => { await go(B('Invoice of Ines Duarte')); await p.waitForTimeout(500); await go(B('Stop the download')) }, 700)
    await st('check in', () => go(B('Check in')))
    await st('too early', () => go(B('Check in').last()))
    const c = p.getByRole('combobox')
    await st('name, country', async () => { await p.getByRole('textbox', { name: 'Name' }).fill('Ketevan'); await go(c); await c.pressSequentially('holl', { delay: 40 }) })
    await st('pick', () => go(p.getByRole('option').first()))
    await st('refused', () => go(B('Check in').last()), 1500)
    await st('another', async () => { await go(c); await c.fill('GE'); await p.waitForTimeout(300); await p.keyboard.press('Tab') })
    await st('in', () => go(B('Check in').last()), 1800)
    await st('open again', () => go(B('Check in')))
  }
  if (PART === 'b') {
    await st('works', () => nav('Works'), 1200)
    const g = p.getByRole('application').or(p.getByRole('slider', { name: 'Works' })).or(p.getByRole('listbox', { name: 'Works' })).first(); const b = await p.locator('[aria-label="Works"]').first().boundingBox(); console.log(JSON.stringify(b))
    const bar = async (t) => p.evaluate((t) => { const e = [...document.querySelectorAll('main *')].filter((x) => !x.children.length && x.textContent === t && x.checkVisibility()).map((x) => x.getBoundingClientRect()).filter((r) => r.width > 4 && r.height > 4); return e.map((r) => [r.x, r.y, r.width, r.height]) }, t); console.log(JSON.stringify(await bar('Water tank')))
    const at = async (row, x) => { const q = await p.locator('[aria-label="Works"]').first().boundingBox(); return [q.x + q.width * x, q.y + (row + 0.5) * 0 + row] }
    globalThis.at = at
    await st('press bar', async () => { const a = await at(+process.env.Y1 || 180, +process.env.X1 || 0.6); PHONE ? await p.touchscreen.tap(...a) : await p.mouse.click(...a) })
    await st('tick two', async () => { await go(p.getByRole('option', { name: 'Ana Beridze' })); await go(p.getByRole('option', { name: 'Omar Haddad' })) })
    await st('add', () => go(B('Add')))
    await st('filter and all', async () => { await p.getByRole('textbox', { name: /Filter/ }).or(p.getByRole('searchbox')).first().fill('li'); await p.waitForTimeout(300); await go(p.getByRole('checkbox').first()) })
    await st('add all shown', () => go(B('Add')))
    await st('one back by double', () => go(p.getByRole('option', { name: 'Mateo Silva' })).then(() => PHONE ? go(B('Remove')) : p.getByRole('option', { name: 'Mateo Silva' }).dblclick()))
    await st('save', () => go(B('Save')))
    await st('plan', () => go(B('Plan')), 900)
  }
  if (PART === 'c') {
    await st('crew', () => nav('Crew'), 1200)
    await st('mateo', () => go(p.getByRole('treeitem', { name: /Mateo/ }).getByText('Mateo Silva').first()), 1400)
    await st('moves', () => go(p.getByRole('tab', { name: 'Paths' }).or(p.getByRole('radio', { name: 'Paths' })).first()), 1200)
    await st('fold omar', () => go(p.getByRole('button', { name: /Omar/ }).or(p.getByRole('treeitem', { name: /Omar/ }).locator('button,[data-fold]')).first()), 1200)
    await st('yuki', () => go(p.getByText('Yuki Tanaka').first()), 1400)
    await st('moves while folded', async () => { await go(p.getByRole('treeitem', { name: /Lena/ }).getByText('Lena Vogt').first()) }, 1400)
  }
  if (PART === 'd') {
    const menu = async () => { if (PHONE) { await go(B('Toggle sidebar').first()); await p.waitForTimeout(700) } await go(p.getByRole('button', { name: /Ana Beridze|Lena Vogt/ }).last()); await p.waitForTimeout(800) }
    await st('papers from menu', async () => { await menu(); await go(p.getByRole('menuitem', { name: 'Papers' })); if (PHONE) { await p.waitForTimeout(700); await p.keyboard.press('Escape') } })
    await st('two at once', async () => { await go(B('Download Fire safety')); await go(B('Download Water, June')) }, 700)
    await st('menu while', menu, 300)
    await st('lena', () => go(p.getByRole('menuitemradio', { name: /Lena/ })), 1400)
    await st('locked, files go on', null, 2500)
    await st('open', async () => { const s = p.getByRole('dialog', { name: 'Locked' }).getByRole('slider'); if (PHONE) { const b = await s.boundingBox(); await F.drag([b.x + 28, b.y + b.height / 2], [b.x + b.width + 30, b.y + b.height / 2], { n: 14 }) } else { const b = await s.boundingBox(); await p.mouse.move(b.x + 28, b.y + b.height / 2); await p.mouse.down(); await p.mouse.move(b.x + b.width + 20, b.y + b.height / 2, { steps: 12 }); await p.mouse.up() } }, 1300)
    await st('wrong', () => p.keyboard.type('0000', { delay: 50 }), 1300)
    await st('right', () => p.keyboard.type('0000', { delay: 50 }), 1900)
    await st('works read only', () => nav('Works'), 1200)
    await st('stopwatch', () => go(B('Start')), 1300)
    await st('leave and back', async () => { await go(B('Stop')); await nav('Crew'); await p.waitForTimeout(500); await nav('Works') }, 1000)
  }
  if (PART === 'e') {
    await nav('Works'); await p.waitForTimeout(900)
    const row = (n) => p.evaluate((n) => { const e = [...document.querySelectorAll('[aria-label="Works"] *')].map((x) => [x, x.getBoundingClientRect()]); const c = e.filter(([x, r]) => r.height > 8 && r.height < 30 && r.width > 20 && getComputedStyle(x).position === 'absolute' && x.checkVisibility()).map(([x, r]) => [x.className.toString().slice(0, 40), Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)]); return c }, n)
    console.log(JSON.stringify(await row()))
    const q = await p.locator('[aria-label="Works"]').first().boundingBox()
    const Y = PHONE ? [q.y + 110, q.y + 110] : [q.y + 80, q.y + 80], X = PHONE ? q.x + q.width * 0.36 : q.x + 0.53 * q.width, D = PHONE ? 50 : 84
    await st('drag solar', async () => { if (PHONE) await F.drag([X, Y[0]], [X + D, Y[0]], { before: 600, rest: 300 }); else { await p.mouse.move(X, Y[0]); await p.mouse.down(); await p.mouse.move(X + D, Y[0], { steps: 10 }); await p.waitForTimeout(200); await p.mouse.up() } }, 1000)
    await st('undo', () => go(B('Undo')), 1000)
    await st('drag, esc', async () => { await p.mouse.move(X, Y[0]); await p.mouse.down(); await p.mouse.move(X + D, Y[0], { steps: 10 }); await p.keyboard.press('Escape'); await p.mouse.up() }, 900)
    await st('press it', () => PHONE ? p.touchscreen.tap(X, Y[0]) : p.mouse.click(X, Y[0]), 1000)
    await st('cancel', () => go(B('Cancel')), 900)
    await st('dark', () => p.evaluate(() => { document.documentElement.dataset.theme = 'dark' }), 900)
    await st('fold sidebar', () => go(B('Toggle sidebar').first()), 1000)
  }
  await p.done()
}
