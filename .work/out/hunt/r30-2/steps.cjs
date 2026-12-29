const mid = async (l) => { await l.scrollIntoViewIfNeeded(); const b = await l.boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2, b] }
module.exports = {
  'flip-card': async ({ p, rest, shot, ok }) => {
    const [x, y] = await mid(p.locator('[data-flip-card]')); await p.mouse.click(x, y + 60); await rest(); await shot('back')
    await p.getByText('Tomorrow').last().click(); await rest(); await shot('select')
    await p.getByRole('option', { name: 'Next week' }).click(); await rest(); ok('did not turn', (await p.locator('[data-flip-side=back]').getAttribute('inert')) === null)
    await p.getByRole('button', { name: 'Turn over' }).click(); await rest(); await rest(); await shot('again')
  },
  'flow-diagram': async ({ p, rest, shot, ok }) => {
    await shot('rest'); const [x, y] = await mid(p.locator('[data-step="1"]')); await p.mouse.move(x, y, { steps: 3 }); await rest(); await shot('read'); await p.mouse.move(5, 5); await rest(); await shot('gone')
    await p.locator('[data-part] [role=slider]').focus(); await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown'); await rest(); await shot('keys')
    await p.locator('[data-part] [role=slider]').blur(); await rest()
  },
  'follow-button': async ({ p, rest, shot, ok }) => {
    await shot('rest'); await p.getByRole('button', { name: 'Follow Ana' }).click(); await rest(); await shot('pressed'); await p.mouse.move(5, 780); await p.getByRole('button', { name: 'Follow Bo' }).hover(); await rest(); await shot('undo')
    await p.getByRole('button', { name: 'Follow Ana' }).hover(); await rest(); await shot('undo 1'); ok('state', (await p.getByRole('button', { name: 'Follow Ana' }).getAttribute('aria-pressed')) === 'true')
  },
  'pricing-table': async ({ p, rest, shot, ok }) => {
    await shot('rest'); await p.getByText('Yearly').first().click(); await rest(); await p.getByRole('button', { name: /Choose Team/ }).click(); await rest(); await shot('asked'); await p.locator('[data-part] table').scrollIntoViewIfNeeded(); await rest(); await shot('foot')
  },
  'shopping-cart': async ({ p, rest, shot, ok }) => {
    await shot('rest'); await p.getByRole('button', { name: /Increase|Increment/i }).first().click(); await p.getByRole('button', { name: 'Remove Reading lamp' }).click(); await rest(); await rest(); await shot('less')
    await p.getByRole('button', { name: 'Check out' }).click(); await rest(); await shot('paid'); for (const n of ['Enamel mug', 'Field notebook']) { await p.getByRole('button', { name: 'Remove ' + n }).click({ timeout: 9000 }); await rest() } await rest(); await shot('empty')
  },
  'scroll-progress': async ({ p, rest, shot, ok, settle }) => {
    const box = p.locator('[data-box]'); await shot('top'); const [x, y] = await mid(box); await p.mouse.move(x, y); await p.mouse.wheel(0, 250); await rest(); await shot('middle'); await p.mouse.wheel(0, 2000); await rest(); await shot('end'); const v = await p.locator('[data-shown]').first().evaluate((e) => e.style.getPropertyValue('--glass-scroll-progress')).catch(() => 'none'); ok('full', +v > 0.99, v); await p.mouse.wheel(0, -3000); await rest(); await shot('back')
  },
  stopwatch: async ({ p, rest, shot, ok }) => {
    const b = (n) => p.getByRole('button', { name: n, exact: true }); await b('Start').click(); for (let i = 0; i < 3; i++) { await rest(); await b('Lap').click() } await rest(); await shot('runs'); await b('Stop').click(); await rest(); await shot('stopped'); await b('Reset').click(); await rest(); await shot('reset')
  },
  'word-cloud': async ({ p, rest, shot, ok }) => {
    await rest(); await shot('rest'); const [x, y] = await mid(p.locator('[data-word="1"]')); await p.mouse.move(x, y, { steps: 3 }); await rest(); await shot('read'); await p.mouse.move(5, 5); await rest(); await shot('gone'); await p.locator('[data-part] [role=slider]').focus(); await p.keyboard.press('ArrowRight'); await rest(); await shot('keys'); await p.locator('[data-part] [role=slider]').blur(); await rest()
  },
  footer: async ({ p, rest, shot, ok }) => {
    await shot('rest'); await p.getByRole('button', { name: 'Trips' }).click(); await rest(); await shot('open'); await p.getByText('English').last().click(); await rest(); await shot('select'); await p.getByRole('option', { name: 'Georgian' }).click(); await rest(); await shot('chosen')
  },
  'number-keypad': async ({ p, rest, shot, ok }) => {
    await shot('rest'); for (const n of '258') await p.locator(`[data-glass-key="${n}"]`).click(); await rest(); await shot('three'); await p.locator('[data-glass-key="0"]').click(); await rest(); await shot('four'); const c = JSON.stringify(await p.evaluate(() => window.calls)); ok('done once', (c.match(/done/g) || []).length === 1, c)
  },
  magnifier: async ({ p, rest, shot, ok }) => {
    await shot('rest'); const [x, y, b] = await mid(p.getByRole('button', { name: 'Magnify' })); await p.mouse.move(x, y, { steps: 3 }); await rest(); await shot('over'); await p.mouse.move(b.x + b.width - 30, b.y + 20, { steps: 3 }); await rest(); await shot('corner'); await p.mouse.move(5, 5); await rest(); await shot('gone')
  },
  'product-card': async ({ p, rest, shot, ok }) => {
    await shot('rest'); await p.getByText('Enamel mug').hover(); await rest(); await p.getByRole('button', { name: /Add to cart/ }).click(); await rest(); await shot('added'); await p.getByRole('button', { name: 'Keep' }).click(); await rest(); await shot('kept')
  },
  'virtual-keyboard': async ({ p, rest, shot, ok }) => {
    await p.getByLabel('Name').click(); await rest(); await shot('rest'); for (const n of ['Shift', 'a', 'n', 'a', '@', '.com']) { const l = p.locator(`[data-glass-key="${n}"],[data-glass-key="${n.toUpperCase()}"]`).first(); await l.click() } await rest(); await shot('typed'); const v = await p.getByLabel('Name').inputValue(); ok('written', v === 'Ana@.com', v); await p.locator('[data-glass-key="to:signs"]').click(); await rest(); await shot('signs')
  },
  'seat-picker': async ({ p, rest, shot, ok }) => {
    await shot('rest'); for (const n of ['A1', 'C5', 'C6']) { await p.locator(`[data-seat=${n}]`).click() } await rest(); await shot('picked'); const n = await p.locator('[data-seat][aria-checked=true]').count(); ok('three', n === 3, String(n)); await p.keyboard.press('ArrowUp'); await rest(); await shot('keys')
  },
}
